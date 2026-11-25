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
        rodar("produtoMistoDoSeminario", TestesBackend::produtoMistoDoSeminario);
        rodar("jsonLeEntradaValida", TestesBackend::jsonLeEntradaValida);
        rodar("jsonRecusaAninhamentoProfundo", TestesBackend::jsonRecusaAninhamentoProfundo);
        rodar("jsonAceitaAteOLimiteDeProfundidade", TestesBackend::jsonAceitaAteOLimiteDeProfundidade);
        rodar("jsonRecusaConteudoAposOFim", TestesBackend::jsonRecusaConteudoAposOFim);
        rodar("latexFormataNumeros", TestesBackend::latexFormataNumeros);
        rodar("operacoesRecusamEntradasInvalidas", TestesBackend::operacoesRecusamEntradasInvalidas);
        rodar("operacoesEmCasosDeBorda", TestesBackend::operacoesEmCasosDeBorda);
        rodar("jsonLeTodosOsTiposDeValor", TestesBackend::jsonLeTodosOsTiposDeValor);
        rodar("jsonRecusaEntradasMalFormadas", TestesBackend::jsonRecusaEntradasMalFormadas);
        rodar("jsonEscreveComEscapes", TestesBackend::jsonEscreveComEscapes);
        rodar("configuracaoRecusaArquivosInvalidos", () -> semExcecaoVerificada(TestesBackend::configuracaoRecusaArquivosInvalidos));
        rodar("apiHttpDePontaAPonta", () -> semExcecaoVerificada(TestesBackend::apiHttpDePontaAPonta));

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
        verificarContem("último passo é o ângulo de 42,3°", ultimo, "42{,}3^\\circ");

        ResultadoOperacao ortogonais = executar("produto-escalar", vetores(new double[] {1, 2}, new double[] {-2, 1}), null);
        String anguloReto = ortogonais.passos().get(ortogonais.passos().size() - 1).latex();
        verificarContem("ortogonais dão 90° sem casa decimal", anguloReto, "\\approx 90^\\circ");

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

    /** Os números do seminário: u = (1, 2, 3), v = (4, −1, 2), w = (2, 0, 1). */
    static void produtoMistoDoSeminario() {
        double[] u = {1, 2, 3};
        double[] v = {4, -1, 2};
        double[] w = {2, 0, 1};
        ResultadoOperacao misto = executar("produto-misto", vetores(u, v, w), null);
        verificarNumero("[u, v, w] = 5", misto, 5);
        verificarContem("b × c = (−1; 0; 2)", passo(misto, "Produto vetorial de b e c"), "\\left(-1;\\ 0;\\ 2\\right)");
        verificarContem("Sarrus: 7 − 2", passo(misto, "Conferência pelo determinante (regra de Sarrus)"), "7 - 2");
        verificarContem("volume do tetraedro 5/6", passo(misto, "Volume do tetraedro"), "0{,}8333");

        verificarNumero("misto com vetor nulo é 0", executar("produto-misto", vetores(u, v, new double[] {0, 0, 0}), null), 0);
        verificarNumero("misto com decimais (cubo de lado 0,5)",
                executar("produto-misto", vetores(new double[] {0.5, 0, 0}, new double[] {0, 0.5, 0}, new double[] {0, 0, 0.5}), null), 0.125);
        verificarMensagem("misto em R⁴ diz que é o misto que exige R³",
                () -> executar("produto-misto", vetores(new double[] {1, 2, 3, 4}, new double[] {1, 2, 3, 4}, new double[] {1, 2, 3, 4}), null),
                "Produto misto exige");
        verificarMensagem("misto com dimensões misturadas é recusado",
                () -> executar("produto-misto", vetores(new double[] {1, 2}, v, new double[] {2, 0, 1}), null), "Produto misto exige");
        verificarMensagem("misto com c em R² é recusado",
                () -> executar("produto-misto", vetores(u, v, new double[] {2, 0}), null), "Produto misto exige");

        // b × c = 0 com componentes enormes: o resultado é finito (0), mas o Sarrus estouraria.
        ResultadoOperacao enorme = executar("produto-misto",
                vetores(new double[] {1e10, 0, 0}, new double[] {0, 1e150, 1e150}, new double[] {0, 1e150, 1e150}), null);
        verificarNumero("regressão: misto finito com números enormes não vira erro de estouro", enorme, 0);
        verificar("sem o passo de Sarrus quando as diagonais estouram",
                enorme.passos().stream().noneMatch(p -> p.descricao().contains("Sarrus")));

        ResultadoOperacao coplanares = executar("produto-misto", vetores(u, v, new double[] {5, 1, 5}), null);
        verificarNumero("vetores coplanares dão 0 (w = u + v)", coplanares, 0);

        ResultadoOperacao vetorial = executar("produto-vetorial", vetores(u, v), null);
        verificarVetor("u × v do seminário", vetorial, new double[] {7, 10, -9});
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

    // ---------- Latex: formatação dos números ----------

    static void latexFormataNumeros() {
        verificarIgual("inteiro sem casas", Latex.numero(5), "5");
        verificarIgual("decimal com vírgula", Latex.numero(2.5), "2{,}5");
        verificarIgual("arredonda em 4 casas", Latex.numero(1.0 / 3), "0{,}3333");
        verificarIgual("arredonda para cima na 5ª casa", Latex.numero(0.12345), "0{,}1235");
        verificarIgual("zero negativo vira 0", Latex.numero(-0.0), "0");
        verificarIgual("negativo", Latex.numero(-1.5), "-1{,}5");
        verificarIgual("abaixo do limite fica por extenso", Latex.numero(999_999_999_999_999.0), "999999999999999");
        verificarIgual("a partir de 10^15 vira notação científica", Latex.numero(1e15), "1 \\times 10^{15}");
        verificarIgual("notação científica arredonda a mantissa", Latex.numero(1.23456789e20), "1{,}2346 \\times 10^{20}");
        verificarIgual("arredondamento que sobe o expoente", Latex.numero(9.99995e20), "1 \\times 10^{21}");
        verificarIgual("operando negativo entre parênteses", Latex.operando(-2), "(-2)");
        verificarIgual("operando positivo sem parênteses", Latex.operando(2), "2");
        verificarIgual("operando científico entre parênteses", Latex.operando(2e16), "(2 \\times 10^{16})");
        verificarIgual("tupla", Latex.tupla(new Vetor(new double[] {1, -2.5})), "\\left(1;\\ -2{,}5\\right)");
        verificar("infinito é recusado com mensagem", lancaIllegalArgument(() -> Latex.numero(Double.POSITIVE_INFINITY)));
        verificar("NaN é recusado", lancaIllegalArgument(() -> Latex.numero(Double.NaN)));
    }

    // ---------- operações: caminhos de erro ----------

    static void operacoesRecusamEntradasInvalidas() {
        double[] a2 = {1, 2};
        double[] b2 = {3, 4};
        double[] a3 = {1, 2, 3};
        verificar("soma com um vetor só", lancaIllegalArgument(() -> executar("soma", vetores(a2), null)));
        verificar("soma com três vetores", lancaIllegalArgument(() -> executar("soma", vetores(a2, b2, a2), null)));
        verificar("soma sem vetores", lancaIllegalArgument(() -> executar("soma", List.of(), null)));
        verificar("soma de dimensões diferentes", lancaIllegalArgument(() -> executar("soma", vetores(a2, a3), null)));
        verificar("subtração de dimensões diferentes", lancaIllegalArgument(() -> executar("subtracao", vetores(a3, a2), null)));
        verificar("produto escalar de dimensões diferentes", lancaIllegalArgument(() -> executar("produto-escalar", vetores(a2, a3), null)));
        verificar("escalar sem k", lancaIllegalArgument(() -> executar("multiplicacao-escalar", vetores(a2), null)));
        verificar("produto vetorial em R²", lancaIllegalArgument(() -> executar("produto-vetorial", vetores(a2, b2), null)));
        verificar("produto vetorial em R⁴", lancaIllegalArgument(() -> executar("produto-vetorial", vetores(new double[] {1, 2, 3, 4}, new double[] {1, 2, 3, 4}), null)));
        verificar("produto misto em R²", lancaIllegalArgument(() -> executar("produto-misto", vetores(a2, b2, a2), null)));
        verificar("produto misto com dois vetores", lancaIllegalArgument(() -> executar("produto-misto", vetores(a3, a3), null)));
        verificar("vetor vazio é recusado", lancaIllegalArgument(() -> new Vetor(new double[0])));
        verificar("estouro numérico vira erro com mensagem, não infinito na tela",
                lancaIllegalArgument(() -> executar("soma", vetores(new double[] {1e308, 0}, new double[] {1e308, 0}), null)));
        verificar("só o produto vetorial e o misto exigem R³",
                REGISTRO.todas().stream().filter(op -> op.dimensaoExigida() != null).map(Operacao::id).toList()
                        .equals(List.of("produto-vetorial", "produto-misto")));
    }

    // ---------- operações: bordas matemáticas ----------

    static void operacoesEmCasosDeBorda() {
        double[] u = {1, 2, 3};
        double[] v = {4, -1, 2};
        verificarVetor("k = 0 dá o vetor nulo", executar("multiplicacao-escalar", vetores(u), 0.0), new double[] {0, 0, 0});
        verificarVetor("k = −1 inverte o sentido", executar("multiplicacao-escalar", vetores(u), -1.0), new double[] {-1, -2, -3});
        verificarNumero("módulo do vetor nulo é 0", executar("modulo", vetores(new double[] {0, 0, 0}), null), 0);
        verificarNumero("módulo de (3; 4) é exato", executar("modulo", vetores(new double[] {3, 4}), null), 5);
        verificarVetor("a − a é o vetor nulo", executar("subtracao", vetores(u, u), null), new double[] {0, 0, 0});
        verificarVetor("paralelos: u × 2u = 0", executar("produto-vetorial", vetores(u, new double[] {2, 4, 6}), null), new double[] {0, 0, 0});
        verificarVetor("v × u = −(u × v)", executar("produto-vetorial", vetores(v, u), null), new double[] {-7, -10, 9});
        verificarNumero("misto com vetor repetido é 0", executar("produto-misto", vetores(u, v, u), null), 0);
        verificarNumero("misto da base canônica é 1",
                executar("produto-misto", vetores(new double[] {1, 0, 0}, new double[] {0, 1, 0}, new double[] {0, 0, 1}), null), 1);
        verificarNumero("trocar dois vetores troca o sinal do misto",
                executar("produto-misto", vetores(v, u, new double[] {2, 0, 1}), null), -5);

        String mesmoSentido = ultimoPasso(executar("produto-escalar", vetores(new double[] {1, 1}, new double[] {2, 2}), null));
        verificarContem("mesmo sentido: θ = 0°", mesmoSentido, "\\approx 0^\\circ");
        String opostos = ultimoPasso(executar("produto-escalar", vetores(new double[] {1, 1}, new double[] {-2, -2}), null));
        verificarContem("sentidos opostos: θ = 180°", opostos, "\\approx 180^\\circ");
        String seminario = ultimoPasso(executar("produto-escalar", vetores(u, v), null));
        verificarContem("ângulo do seminário: 62,2°", seminario, "62{,}2^\\circ");
    }

    // ---------- Json: valores, escapes e erros ----------

    static void jsonLeTodosOsTiposDeValor() {
        Object lido = Json.ler(" {\"n\": -1.5e2, \"i\": 3, \"t\": true, \"f\": false, \"z\": null, \"s\": \"a\\\"b\\n\\u00e9\", \"l\": []} ");
        if (!(lido instanceof Map<?, ?> mapa)) {
            verificar("json lê objeto", false);
            return;
        }
        verificar("número com expoente negativo", Double.valueOf(-150).equals(mapa.get("n")));
        verificar("inteiro vira Double", Double.valueOf(3).equals(mapa.get("i")));
        verificar("true e false", Boolean.TRUE.equals(mapa.get("t")) && Boolean.FALSE.equals(mapa.get("f")));
        verificar("null presente", mapa.containsKey("z") && mapa.get("z") == null);
        verificar("escapes de aspas, linha e unicode", "a\"b\né".equals(mapa.get("s")));
        verificar("lista vazia", mapa.get("l") instanceof List<?> l && l.isEmpty());
    }

    static void jsonRecusaEntradasMalFormadas() {
        for (String ruim : List.of("", "{", "[1, 2", "{\"a\": }", "{\"a\" 1}", "\"sem fim", "tru", "nul", "-", "1.2.3",
                "\"\\u12\"", "{a: 1}", "[1,]x")) {
            verificar("json recusa " + ruim, lancaIllegalArgument(() -> Json.ler(ruim)));
        }
    }

    static void jsonEscreveComEscapes() {
        String escrito = Json.escrever(Map.of("t", "a\"b\\c\n"));
        verificarIgual("escapa aspas, barra e linha", escrito, "{\"t\":\"a\\\"b\\\\c\\n\"}");
        verificarIgual("inteiros saem sem .0, com null e booleano", Json.escrever(java.util.Arrays.asList(1.0, null, true)), "[1,null,true]");
        verificar("ida e volta preserva o texto", "é \"x\"".equals(((Map<?, ?>) Json.ler(Json.escrever(Map.of("s", "é \"x\"")))).get("s")));
    }

    // ---------- Configuração ----------

    static void configuracaoRecusaArquivosInvalidos() throws Exception {
        String valido = "servidor.host=127.0.0.1\nservidor.porta=8080\nservidor.diretorioWeb=web\n"
                + "vetor.dimensaoMinima=2\nvetor.dimensaoMaxima=8\nvetor.dimensaoPadrao=3\n"
                + "exemplo.a=2, 3, 1\nexemplo.b=4, 1, 2\nexemplo.c=1, 0, 3\nexemplo.escalar=2\n";
        verificar("arquivo completo carrega", configuracao(valido) instanceof api.Configuracao c && c.host().equals("127.0.0.1"));
        verificar("sem servidor.host é recusado",
                lancaIllegalState(() -> configuracao(valido.replace("servidor.host=127.0.0.1\n", ""))));
        verificar("mínima maior que máxima é recusada",
                lancaIllegalState(() -> configuracao(valido.replace("vetor.dimensaoMinima=2", "vetor.dimensaoMinima=9"))));
        verificar("padrão fora da faixa é recusado",
                lancaIllegalState(() -> configuracao(valido.replace("vetor.dimensaoPadrao=3", "vetor.dimensaoPadrao=12"))));
        verificar("sem exemplo.c (arquivo antigo) carrega, com o terceiro vetor vazio",
                configuracao(valido.replace("exemplo.c=1, 0, 3\n", "")) instanceof api.Configuracao c && c.exemploC().length == 0);
        verificar("exemplo malformado é recusado",
                lancaNumberFormat(() -> configuracao(valido.replace("exemplo.a=2, 3, 1", "exemplo.a=2, x, 1"))));
        verificar("mínima abaixo de 1 é recusada",
                lancaIllegalState(() -> configuracao(valido.replace("vetor.dimensaoMinima=2", "vetor.dimensaoMinima=0"))));
    }

    private static Object configuracao(String conteudo) {
        try {
            java.nio.file.Path arquivo = java.nio.file.Files.createTempFile("app", ".properties");
            java.nio.file.Files.writeString(arquivo, conteudo);
            // A configuração também lê -Dchave=valor: tira as chaves do app enquanto testa,
            // para um -Dservidor.host=... na JVM não mascarar o arquivo do teste.
            java.util.Properties guardadas = new java.util.Properties();
            for (String chave : System.getProperties().stringPropertyNames()) {
                if (chave.equals("config") || chave.startsWith("servidor.") || chave.startsWith("vetor.") || chave.startsWith("exemplo.")) {
                    guardadas.setProperty(chave, System.getProperty(chave));
                    System.clearProperty(chave);
                }
            }
            System.setProperty("config", arquivo.toString());
            try {
                return api.Configuracao.carregar();
            } finally {
                System.clearProperty("config");
                guardadas.forEach((chave, valor) -> System.setProperty((String) chave, (String) valor));
                java.nio.file.Files.deleteIfExists(arquivo);
            }
        } catch (java.io.IOException e) {
            throw new java.io.UncheckedIOException(e);
        }
    }

    // ---------- HTTP: rotas, erros e regressões, num servidor de verdade ----------

    static void apiHttpDePontaAPonta() throws Exception {
        api.Configuracao configuracao = new api.Configuracao("127.0.0.1", 0, pastaWeb(), 2, 8, 3,
                new double[] {2, 3, 1}, new double[] {4, 1, 2}, new double[] {1, 0, 3}, 2);
        com.sun.net.httpserver.HttpServer servidor = com.sun.net.httpserver.HttpServer.create(new java.net.InetSocketAddress("127.0.0.1", 0), 0);
        servidor.createContext("/api/", new api.ControladorApi(REGISTRO, configuracao));
        servidor.createContext("/", new api.ManipuladorEstatico(configuracao.diretorioWeb()));
        servidor.start();
        String base = "http://127.0.0.1:" + servidor.getAddress().getPort();
        try {
            Resposta catalogo = http(base, "GET", "/api/catalogo", null);
            verificar("catálogo responde 200", catalogo.status() == 200);
            verificarContem("catálogo lista o produto misto", catalogo.corpo(), "\"produto-misto\"");
            verificarContem("regressão: o resultado continua se chamando c com o misto", catalogo.corpo(), "\"resultado\":\"c\"");
            verificarContem("exemplo traz três vetores", catalogo.corpo(), "[1,0,3]");

            Resposta soma = http(base, "POST", "/api/operacoes/soma", "{\"vetores\":[[1,2,3],[4,-1,2]]}");
            verificar("soma responde 200", soma.status() == 200);
            verificarContem("soma do seminário", soma.corpo(), "\"vetor\":[5,1,5]");
            Resposta misto = http(base, "POST", "/api/operacoes/produto-misto", "{\"vetores\":[[1,2,3],[4,-1,2],[2,0,1]]}");
            verificarContem("misto do seminário pela API", misto.corpo(), "\"escalar\":5,");
            Resposta escalar = http(base, "POST", "/api/operacoes/multiplicacao-escalar", "{\"vetores\":[[1,2]],\"escalar\":2}");
            verificarContem("escalar inteiro no JSON funciona", escalar.corpo(), "\"vetor\":[2,4]");

            verificar("operação desconhecida dá 404", http(base, "POST", "/api/operacoes/divisao", "{}").status() == 404);
            verificar("rota desconhecida dá 404", http(base, "GET", "/api/nada", null).status() == 404);
            verificar("GET numa operação dá 405", http(base, "GET", "/api/operacoes/soma", null).status() == 405);
            verificar("POST no catálogo dá 405", http(base, "POST", "/api/catalogo", "{}").status() == 405);
            verificar("JSON inválido dá 400", http(base, "POST", "/api/operacoes/soma", "{vetores").status() == 400);
            verificar("corpo que não é objeto dá 400", http(base, "POST", "/api/operacoes/soma", "[1,2]").status() == 400);
            verificar("componente que não é número dá 400", http(base, "POST", "/api/operacoes/soma", "{\"vetores\":[[1,\"x\"],[1,2]]}").status() == 400);
            verificar("vetor que não é lista dá 400", http(base, "POST", "/api/operacoes/soma", "{\"vetores\":[1,2]}").status() == 400);
            verificar("dimensão acima do máximo dá 400", http(base, "POST", "/api/operacoes/soma", "{\"vetores\":[[1,2,3,4,5,6,7,8,9],[1,2,3,4,5,6,7,8,9]]}").status() == 400);
            verificar("dimensão abaixo do mínimo dá 400", http(base, "POST", "/api/operacoes/soma", "{\"vetores\":[[1],[2]]}").status() == 400);
            verificar("sem vetores dá 400", http(base, "POST", "/api/operacoes/soma", "{}").status() == 400);
            verificar("estouro numérico dá 400 com mensagem", http(base, "POST", "/api/operacoes/soma", "{\"vetores\":[[1e308,0],[1e308,0]]}").status() == 400);
            verificar("regressão: JSON muito aninhado dá 400, não trava",
                    http(base, "POST", "/api/operacoes/soma", "{\"vetores\":" + "[".repeat(50_000) + "]".repeat(50_000) + "}").status() == 400);

            Resposta pagina = http(base, "GET", "/", null);
            verificar("página inicial dá 200 em HTML", pagina.status() == 200 && pagina.tipo().startsWith("text/html"));
            verificar("script com tipo JavaScript", http(base, "GET", "/js/main.js", null).tipo().startsWith("text/javascript"));
            verificar("arquivo inexistente dá 404", http(base, "GET", "/nada.js", null).status() == 404);
            verificar("regressão: sair da pasta web dá 404", http(base, "GET", "/../config/app.properties", null).status() == 404);
            verificar("regressão: barra invertida codificada não sai da pasta", http(base, "GET", "/..%5Cconfig%5Capp.properties", null).status() == 404);
            verificar("regressão: caminho inválido no Windows dá 404, não trava", http(base, "GET", "/a%3Cb", null).status() == 404);
        } finally {
            servidor.stop(0);
        }

        // Um app.properties sem exemplo.c: o catálogo manda o terceiro vetor vazio (a tela completa com zeros).
        api.Configuracao semTerceiro = new api.Configuracao("127.0.0.1", 0, pastaWeb(), 2, 8, 3,
                new double[] {2, 3, 1}, new double[] {4, 1, 2}, new double[0], 2);
        com.sun.net.httpserver.HttpServer outro = com.sun.net.httpserver.HttpServer.create(new java.net.InetSocketAddress("127.0.0.1", 0), 0);
        outro.createContext("/api/", new api.ControladorApi(REGISTRO, semTerceiro));
        outro.start();
        try {
            Resposta catalogo = http("http://127.0.0.1:" + outro.getAddress().getPort(), "GET", "/api/catalogo", null);
            verificarContem("sem exemplo.c o catálogo manda o terceiro vetor vazio", catalogo.corpo(), "[[2,3,1],[4,1,2],[]]");
        } finally {
            outro.stop(0);
        }
    }

    private record Resposta(int status, String corpo, String tipo) {}

    /** A pasta web/ do projeto, subindo a partir do diretório atual (o teste roda de qualquer lugar dentro dele). */
    private static java.nio.file.Path pastaWeb() {
        for (java.nio.file.Path pasta = java.nio.file.Path.of("").toAbsolutePath(); pasta != null; pasta = pasta.getParent()) {
            if (java.nio.file.Files.exists(pasta.resolve("web/index.html"))) {
                return pasta.resolve("web");
            }
        }
        throw new IllegalStateException("Pasta web/ não encontrada: rode os testes de dentro do projeto.");
    }

    private static String passo(ResultadoOperacao resultado, String descricao) {
        return resultado.passos().stream().filter(p -> p.descricao().equals(descricao)).findFirst()
                .map(service.operacao.Passo::latex).orElse("(passo \"" + descricao + "\" ausente)");
    }

    private static void verificarMensagem(String nome, Runnable acao, String trecho) {
        try {
            acao.run();
            verificar(nome + " (não lançou)", false);
        } catch (IllegalArgumentException e) {
            verificarContem(nome, String.valueOf(e.getMessage()), trecho);
        }
    }

    private static boolean lancaNumberFormat(Runnable acao) {
        try {
            acao.run();
            return false;
        } catch (NumberFormatException e) {
            return true;
        }
    }

    private static Resposta http(String base, String metodo, String caminho, String corpo) {
        try {
            java.net.http.HttpClient cliente = java.net.http.HttpClient.newHttpClient();
            java.net.http.HttpRequest.Builder pedido = java.net.http.HttpRequest.newBuilder(java.net.URI.create(base + caminho))
                    .timeout(java.time.Duration.ofSeconds(10))
                    .method(metodo, corpo == null ? java.net.http.HttpRequest.BodyPublishers.noBody()
                            : java.net.http.HttpRequest.BodyPublishers.ofString(corpo));
            java.net.http.HttpResponse<String> resposta = cliente.send(pedido.build(), java.net.http.HttpResponse.BodyHandlers.ofString());
            return new Resposta(resposta.statusCode(), resposta.body(), resposta.headers().firstValue("Content-Type").orElse(""));
        } catch (java.io.IOException | InterruptedException e) {
            throw new IllegalStateException("requisição " + metodo + " " + caminho + " falhou: " + e, e);
        }
    }

    private static String ultimoPasso(ResultadoOperacao resultado) {
        return resultado.passos().get(resultado.passos().size() - 1).latex();
    }

    private static boolean lancaIllegalState(Runnable acao) {
        try {
            acao.run();
            return false;
        } catch (IllegalStateException e) {
            return true;
        }
    }

    private static void verificarIgual(String nome, String obtido, String esperado) {
        verificar(nome + " (veio: " + obtido + ", esperado: " + esperado + ")", esperado.equals(obtido));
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

    private interface Teste {
        void executar() throws Exception;
    }

    private static void semExcecaoVerificada(Teste teste) {
        try {
            teste.executar();
        } catch (Exception e) {
            throw new IllegalStateException(e);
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
