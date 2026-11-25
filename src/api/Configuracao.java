package api;

import java.io.IOException;
import java.io.Reader;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Arrays;
import java.util.Properties;

/**
 * Configuração do servidor lida de {@code config/app.properties}.
 * Qualquer chave pode ser sobrescrita na linha de comando com -Dchave=valor.
 */
public record Configuracao(
        String host,
        int porta,
        Path diretorioWeb,
        int dimensaoMinima,
        int dimensaoMaxima,
        int dimensaoPadrao,
        double[] exemploA,
        double[] exemploB,
        double[] exemploC,
        double exemploEscalar) {

    private static final Path ARQUIVO_PADRAO = Path.of("config", "app.properties");

    public static Configuracao carregar() throws IOException {
        Properties propriedades = new Properties();
        Path arquivo = Path.of(System.getProperty("config", ARQUIVO_PADRAO.toString()));
        if (Files.exists(arquivo)) {
            try (Reader leitor = Files.newBufferedReader(arquivo, StandardCharsets.UTF_8)) {
                propriedades.load(leitor);
            }
        }
        propriedades.putAll(System.getProperties());

        Configuracao configuracao = new Configuracao(
                texto(propriedades, "servidor.host"),
                inteiro(propriedades, "servidor.porta"),
                Path.of(texto(propriedades, "servidor.diretorioWeb")),
                inteiro(propriedades, "vetor.dimensaoMinima"),
                inteiro(propriedades, "vetor.dimensaoMaxima"),
                inteiro(propriedades, "vetor.dimensaoPadrao"),
                vetor(propriedades, "exemplo.a"),
                vetor(propriedades, "exemplo.b"),
                vetorOpcional(propriedades, "exemplo.c"),
                Double.parseDouble(texto(propriedades, "exemplo.escalar")));
        configuracao.validar();
        return configuracao;
    }

    private void validar() {
        if (dimensaoMinima < 1 || dimensaoMinima > dimensaoMaxima) {
            throw new IllegalStateException("Faixa de dimensão inválida em " + ARQUIVO_PADRAO);
        }
        if (dimensaoPadrao < dimensaoMinima || dimensaoPadrao > dimensaoMaxima) {
            throw new IllegalStateException("vetor.dimensaoPadrao fora da faixa permitida.");
        }
    }

    private static String texto(Properties propriedades, String chave) {
        String valor = propriedades.getProperty(chave);
        if (valor == null || valor.isBlank()) {
            throw new IllegalStateException("Configuração ausente: " + chave);
        }
        return valor.trim();
    }

    private static int inteiro(Properties propriedades, String chave) {
        return Integer.parseInt(texto(propriedades, chave));
    }

    /** Vetor que pode faltar no arquivo (vira vazio; a tela completa com zeros). */
    private static double[] vetorOpcional(Properties propriedades, String chave) {
        String valor = propriedades.getProperty(chave);
        return valor == null || valor.isBlank() ? new double[0] : vetor(propriedades, chave);
    }

    private static double[] vetor(Properties propriedades, String chave) {
        return Arrays.stream(texto(propriedades, chave).split(","))
                .map(String::trim)
                .mapToDouble(Double::parseDouble)
                .toArray();
    }
}
