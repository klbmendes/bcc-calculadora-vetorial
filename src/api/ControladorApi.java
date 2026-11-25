package api;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;

import model.Vetor;
import service.operacao.EntradaOperacao;
import service.operacao.Latex;
import service.operacao.Operacao;
import service.operacao.Passo;
import service.operacao.RegistroOperacoes;
import service.operacao.ResultadoOperacao;
import service.operacao.TipoResultado;

/**
 * Rotas da API:
 * <ul>
 *   <li>GET  /api/catalogo          — operações disponíveis e limites de dimensão</li>
 *   <li>POST /api/operacoes/{id}    — executa a operação com {"vetores": [[..]], "escalar": k}</li>
 * </ul>
 */
public class ControladorApi implements HttpHandler {

    private static final String ROTA_CATALOGO = "/api/catalogo";
    private static final String PREFIXO_OPERACOES = "/api/operacoes/";

    private final RegistroOperacoes registro;
    private final Configuracao configuracao;

    public ControladorApi(RegistroOperacoes registro, Configuracao configuracao) {
        this.registro = registro;
        this.configuracao = configuracao;
    }

    @Override
    public void handle(HttpExchange troca) throws IOException {
        String caminho = troca.getRequestURI().getPath();
        String metodo = troca.getRequestMethod();
        try {
            if (caminho.equals(ROTA_CATALOGO)) {
                exigirMetodo(metodo, "GET");
                RespostaHttp.json(troca, RespostaHttp.OK, catalogo());
            } else if (caminho.startsWith(PREFIXO_OPERACOES)) {
                exigirMetodo(metodo, "POST");
                String id = caminho.substring(PREFIXO_OPERACOES.length());
                executar(troca, id);
            } else {
                RespostaHttp.erro(troca, RespostaHttp.NAO_ENCONTRADO, "Rota não encontrada: " + caminho);
            }
        } catch (MetodoNaoPermitido e) {
            RespostaHttp.erro(troca, RespostaHttp.METODO_NAO_PERMITIDO, e.getMessage());
        } catch (IllegalArgumentException e) {
            RespostaHttp.erro(troca, RespostaHttp.REQUISICAO_INVALIDA, e.getMessage());
        } catch (RuntimeException e) {
            e.printStackTrace();
            RespostaHttp.erro(troca, RespostaHttp.ERRO_INTERNO, "Erro interno ao processar a requisição.");
        }
    }

    private Map<String, Object> catalogo() {
        List<Object> operacoes = new ArrayList<>();
        for (Operacao operacao : registro.todas()) {
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("id", operacao.id());
            item.put("nome", operacao.nome());
            item.put("simboloLatex", operacao.simboloLatex());
            item.put("formulaLatex", operacao.formulaLatex());
            item.put("descricao", operacao.descricao());
            item.put("quantidadeVetores", operacao.quantidadeVetores());
            item.put("usaEscalar", operacao.usaEscalar());
            item.put("tipoResultado", operacao.tipoResultado().chave());
            item.put("dimensaoExigida", operacao.dimensaoExigida());
            item.put("construcao", operacao.construcao().chave());
            item.put("explicacao", operacao.explicacao());
            operacoes.add(item);
        }

        Map<String, Object> dimensao = new LinkedHashMap<>();
        dimensao.put("minima", configuracao.dimensaoMinima());
        dimensao.put("maxima", configuracao.dimensaoMaxima());
        dimensao.put("padrao", configuracao.dimensaoPadrao());

        Map<String, Object> exemplo = new LinkedHashMap<>();
        exemplo.put("vetores", List.of(configuracao.exemploA(), configuracao.exemploB(), configuracao.exemploC()));
        exemplo.put("escalar", configuracao.exemploEscalar());

        int maximoVetores = registro.todas().stream().mapToInt(Operacao::quantidadeVetores).max().orElse(0);
        List<String> nomesVetores = new ArrayList<>();
        for (int i = 0; i < maximoVetores; i++) {
            nomesVetores.add(Latex.nomeVetor(i));
        }
        Map<String, Object> nomes = new LinkedHashMap<>();
        nomes.put("vetores", nomesVetores);
        // O resultado vetorial leva o nome seguinte ao das entradas das operações que o
        // produzem (a, b → c); o produto misto usa c como entrada, mas devolve um número.
        int entradasComResultadoVetorial = registro.todas().stream()
                .filter(operacao -> operacao.tipoResultado() == TipoResultado.VETOR)
                .mapToInt(Operacao::quantidadeVetores).max().orElse(maximoVetores);
        nomes.put("resultado", Latex.nomeVetor(entradasComResultadoVetorial));

        Map<String, Object> resposta = new LinkedHashMap<>();
        resposta.put("nomes", nomes);
        resposta.put("dimensao", dimensao);
        resposta.put("exemplo", exemplo);
        resposta.put("operacoes", operacoes);
        return resposta;
    }

    private void executar(HttpExchange troca, String id) throws IOException {
        Operacao operacao = registro.buscar(id).orElse(null);
        if (operacao == null) {
            RespostaHttp.erro(troca, RespostaHttp.NAO_ENCONTRADO, "Operação desconhecida: " + id);
            return;
        }
        EntradaOperacao entrada = lerEntrada(troca);
        ResultadoOperacao resultado = operacao.executar(entrada);
        RespostaHttp.json(troca, RespostaHttp.OK, serializar(operacao, resultado));
    }

    private EntradaOperacao lerEntrada(HttpExchange troca) throws IOException {
        String corpo;
        try (InputStream entrada = troca.getRequestBody()) {
            corpo = new String(entrada.readAllBytes(), StandardCharsets.UTF_8);
        }
        if (!(Json.ler(corpo) instanceof Map<?, ?> json)) {
            throw new IllegalArgumentException("O corpo da requisição deve ser um objeto JSON.");
        }

        List<Vetor> vetores = new ArrayList<>();
        if (json.get("vetores") instanceof List<?> listaVetores) {
            for (Object item : listaVetores) {
                vetores.add(lerVetor(item));
            }
        }
        Double escalar = json.get("escalar") instanceof Double numero ? numero : null;
        return new EntradaOperacao(vetores, escalar);
    }

    private Vetor lerVetor(Object item) {
        if (!(item instanceof List<?> componentes)) {
            throw new IllegalArgumentException("Cada vetor deve ser uma lista de números.");
        }
        if (componentes.size() < configuracao.dimensaoMinima()
                || componentes.size() > configuracao.dimensaoMaxima()) {
            throw new IllegalArgumentException("A dimensão deve ficar entre "
                    + configuracao.dimensaoMinima() + " e " + configuracao.dimensaoMaxima() + ".");
        }
        double[] valores = new double[componentes.size()];
        for (int i = 0; i < valores.length; i++) {
            if (!(componentes.get(i) instanceof Double numero)) {
                throw new IllegalArgumentException("O componente " + (i + 1) + " não é um número válido.");
            }
            valores[i] = numero;
        }
        return new Vetor(valores);
    }

    private Map<String, Object> serializar(Operacao operacao, ResultadoOperacao resultado) {
        List<Object> passos = new ArrayList<>();
        for (Passo passo : resultado.passos()) {
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("descricao", passo.descricao());
            item.put("latex", passo.latex());
            item.put("componente", passo.componente());
            passos.add(item);
        }

        Map<String, Object> resposta = new LinkedHashMap<>();
        resposta.put("operacao", operacao.id());
        resposta.put("tipo", resultado.tipo().chave());
        resposta.put("vetor", resultado.vetor() == null ? null : resultado.vetor().getValores());
        resposta.put("escalar", resultado.escalar());
        resposta.put("expressaoLatex", resultado.expressaoLatex());
        resposta.put("passos", passos);
        return resposta;
    }

    private static void exigirMetodo(String recebido, String esperado) {
        if (!recebido.equalsIgnoreCase(esperado)) {
            throw new MetodoNaoPermitido("Use " + esperado + " nesta rota.");
        }
    }

    private static final class MetodoNaoPermitido extends RuntimeException {
        MetodoNaoPermitido(String mensagem) {
            super(mensagem);
        }
    }
}
