import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import api.Json;
import model.Vetor;
import service.CalculadoraVetorial;
import service.operacao.EntradaOperacao;
import service.operacao.Latex;
import service.operacao.Operacao;
import service.operacao.RegistroOperacoes;
import service.operacao.ResultadoOperacao;

/**
 * Testes do backend sem dependências: roda com o próprio JDK, sobre as classes em bin/.
 * Uso: java -cp bin test/java/TestesBackend.java   (ou npm test, que compila antes)
 */
public class TestesBackend {

    private static final List<String> falhas = new ArrayList<>();
    private static int total;
    private static final RegistroOperacoes REGISTRO = RegistroOperacoes.padrao(new CalculadoraVetorial());

    public static void main(String[] args) {
        // Cada grupo roda isolado: uma exceção vira falha com o nome do grupo, e os seguintes continuam.
        rodar("relacaoUsaAproximadoQuandoArredonda", TestesBackend::relacaoUsaAproximadoQuandoArredonda);
        rodar("operacoesUsamIgualSoQuandoExato", TestesBackend::operacoesUsamIgualSoQuandoExato);
        rodar("produtoEscalarTerminaComOAngulo", TestesBackend::produtoEscalarTerminaComOAngulo);
        rodar("operacoesBatemComContaIndependente", TestesBackend::operacoesBatemComContaIndependente);
        rodar("jsonLeEntradaValida", TestesBackend::jsonLeEntradaValida);
        rodar("jsonRecusaAninhamentoProfundo", TestesBackend::jsonRecusaAninhamentoProfundo);
        rodar("jsonAceitaAteOLimiteDeProfundidade", TestesBackend::jsonAceitaAteOLimiteDeProfundidade);
        rodar("jsonRecusaConteudoAposOFim", TestesBackend::jsonRecusaConteudoAposOFim);

        System.out.println((total - falhas.size()) + "/" + total + " testes do backend passaram");
        if (!falhas.isEmpty()) {
            falhas.forEach(falha -> System.out.println("FALHOU: " + falha));
            System.exit(1);
        }
    }

    // ---------- Latex ----------

    static void relacaoUsaAproximadoQuandoArredonda() {
        verificar("relacao de valor exato", Latex.relacao(2.5).equals(" = "));
        verificar("relacao com 5 casas", Latex.relacao(0.12345).equals(" \\approx "));
        verificar("relacao com um operando arredondado", Latex.relacao(1, 0.12345, 2).equals(" \\approx "));
        verificar("relacao de vetor exato", Latex.relacao(new Vetor(new double[] {6, 4})).equals(" = "));
        verificar("soma com parcela arredondada",
                Latex.relacao(new double[] {0.12345, 0.87655}, 1).equals(" \\approx "));
        verificar("soma exata", Latex.relacao(new double[] {8, 3}, 11).equals(" = "));
    }

    // ---------- operações ----------

    static void operacoesUsamIgualSoQuandoExato() {
        ResultadoOperacao soma = executar("soma", vetores(new double[] {2, 3}, new double[] {4, 1}), null);
        verificarContem("soma exata usa =", soma.expressaoLatex(), " = \\left(6;\\ 4\\right)");

        ResultadoOperacao escalar = executar("produto-escalar",
                vetores(new double[] {0.12345, 0}, new double[] {0.1, 0}), null);
        verificarContem("produto escalar arredondado usa ≈", escalar.expressaoLatex(), "\\approx 0{,}0123");
        verificar("passo com operando arredondado usa ≈",
                escalar.passos().get(0).latex().startsWith("a_{1}b_{1} \\approx 0{,}1235"));

        ResultadoOperacao modulo = executar("modulo", vetores(new double[] {3, 4}), null);
        verificar("módulo exato usa =", modulo.expressaoLatex().endsWith(" = 5"));
    }

    static void produtoEscalarTerminaComOAngulo() {
        ResultadoOperacao resultado = executar("produto-escalar", vetores(new double[] {2, 3}, new double[] {4, 1}), null);
        String ultimo = resultado.passos().get(resultado.passos().size() - 1).latex();
        verificar("último passo é o ângulo de 42°", ultimo.contains("42^\\circ"));

        ResultadoOperacao nulo = executar("produto-escalar", vetores(new double[] {0, 0}, new double[] {4, 1}), null);
        verificar("vetor nulo não tem passo de ângulo",
                nulo.passos().stream().noneMatch(passo -> passo.latex().contains("\\theta")));
    }

    /**
     * Cada operação conferida contra a conta feita aqui, à mão, em todas as dimensões
     * de 2 a 8 (o produto vetorial só em 3), com inteiros, decimais e negativos.
     */
    static void operacoesBatemComContaIndependente() {
        double k = -1.5;
        for (int n = 2; n <= 8; n++) {
            double[] a = new double[n];
            double[] b = new double[n];
            for (int i = 0; i < n; i++) {
                a[i] = (i + 1) * (i % 2 == 0 ? 1.25 : -2);
                b[i] = 3 - i * 0.5;
            }
            double[] soma = new double[n];
            double[] diferenca = new double[n];
            double[] escalado = new double[n];
            double produto = 0;
            double quadrados = 0;
            for (int i = 0; i < n; i++) {
                soma[i] = a[i] + b[i];
                diferenca[i] = a[i] - b[i];
                escalado[i] = k * a[i];
                produto += a[i] * b[i];
                quadrados += a[i] * a[i];
            }
            String dim = " em dimensão " + n;
            verificarVetor("soma" + dim, executar("soma", vetores(a, b), null), soma);
            verificarVetor("subtração" + dim, executar("subtracao", vetores(a, b), null), diferenca);
            verificarVetor("escalar" + dim, executar("multiplicacao-escalar", vetores(a), k), escalado);
            verificarNumero("produto escalar" + dim, executar("produto-escalar", vetores(a, b), null), produto);
            verificarNumero("módulo" + dim, executar("modulo", vetores(a), null), Math.sqrt(quadrados));
        }

        double[] u = {2, 3, 1};
        double[] v = {4, 1, 2};
        double[] cruz = {u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]};
        ResultadoOperacao vetorial = executar("produto-vetorial", vetores(u, v), null);
        verificarVetor("produto vetorial", vetorial, cruz);
        double[] c = vetorial.vetor().getValores();
        verificar("produto vetorial é perpendicular a a e a b",
                Math.abs(c[0] * u[0] + c[1] * u[1] + c[2] * u[2]) < 1e-9
                        && Math.abs(c[0] * v[0] + c[1] * v[1] + c[2] * v[2]) < 1e-9);
    }

    private static void verificarVetor(String nome, ResultadoOperacao resultado, double[] esperado) {
        double[] obtido = resultado.vetor().getValores();
        boolean igual = obtido.length == esperado.length;
        for (int i = 0; igual && i < esperado.length; i++) {
            igual = Math.abs(obtido[i] - esperado[i]) < 1e-9;
        }
        verificar(nome + " (veio " + java.util.Arrays.toString(obtido) + ", esperado "
                + java.util.Arrays.toString(esperado) + ")", igual);
    }

    private static void verificarNumero(String nome, ResultadoOperacao resultado, double esperado) {
        verificar(nome + " (veio " + resultado.escalar() + ", esperado " + esperado + ")",
                Math.abs(resultado.escalar() - esperado) < 1e-9);
    }

    // ---------- Json ----------

    static void jsonLeEntradaValida() {
        Object lido = Json.ler("{\"vetores\": [[2, 3.5], [-1, 0]], \"escalar\": null}");
        verificar("json lê objeto com listas", lido instanceof Map<?, ?> mapa && mapa.get("vetores") instanceof List<?>);
    }

    static void jsonRecusaAninhamentoProfundo() {
        String profundo = "[".repeat(100_000) + "]".repeat(100_000);
        verificar("json recusa aninhamento profundo com erro tratável",
                lancaIllegalArgument(() -> Json.ler(profundo)));
    }

    static void jsonAceitaAteOLimiteDeProfundidade() {
        verificar("json aceita 32 níveis", !lancaIllegalArgument(() -> Json.ler("[".repeat(32) + "]".repeat(32))));
        verificar("json recusa 33 níveis", lancaIllegalArgument(() -> Json.ler("[".repeat(33) + "]".repeat(33))));
    }

    static void jsonRecusaConteudoAposOFim() {
        verificar("json recusa lixo após o fim", lancaIllegalArgument(() -> Json.ler("{} x")));
    }

    // ---------- auxiliares ----------

    private static ResultadoOperacao executar(String id, List<Vetor> vetores, Double escalar) {
        Operacao operacao = REGISTRO.buscar(id).orElseThrow();
        return operacao.executar(new EntradaOperacao(vetores, escalar));
    }

    private static List<Vetor> vetores(double[]... valores) {
        return java.util.Arrays.stream(valores).map(Vetor::new).toList();
    }

    private static boolean lancaIllegalArgument(Runnable acao) {
        try {
            acao.run();
            return false;
        } catch (IllegalArgumentException e) {
            return true;
        }
    }

    private static void rodar(String grupo, Runnable testes) {
        try {
            testes.run();
        } catch (RuntimeException | StackOverflowError e) {
            total++;
            falhas.add(grupo + " lançou " + e);
        }
    }

    /** Compara textos e, na falha, mostra o que veio. */
    private static void verificarContem(String nome, String texto, String trecho) {
        verificar(nome + " (veio: " + texto + ")", texto.contains(trecho));
    }

    private static void verificar(String nome, boolean condicao) {
        total++;
        if (!condicao) {
            falhas.add(nome);
        }
    }
}
