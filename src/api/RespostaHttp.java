package api;

import java.io.IOException;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Map;

import com.sun.net.httpserver.HttpExchange;

/** Atalhos para responder requisições HTTP. */
public final class RespostaHttp {

    public static final int OK = 200;
    public static final int REQUISICAO_INVALIDA = 400;
    public static final int NAO_ENCONTRADO = 404;
    public static final int METODO_NAO_PERMITIDO = 405;
    public static final int ERRO_INTERNO = 500;

    private RespostaHttp() {
    }

    public static void json(HttpExchange troca, int status, Object corpo) throws IOException {
        enviar(troca, status, "application/json; charset=utf-8",
                Json.escrever(corpo).getBytes(StandardCharsets.UTF_8));
    }

    public static void erro(HttpExchange troca, int status, String mensagem) throws IOException {
        json(troca, status, Map.of("erro", mensagem));
    }

    /** Respostas da API: nunca guardadas em cache. */
    public static final String SEM_CACHE = "no-store";
    /** Arquivos estáticos: o navegador guarda, mas confere com o servidor antes de usar. */
    public static final String REVALIDAR = "no-cache";

    public static void enviar(HttpExchange troca, int status, String tipoConteudo, byte[] corpo)
            throws IOException {
        enviar(troca, status, tipoConteudo, corpo, SEM_CACHE);
    }

    public static void enviar(HttpExchange troca, int status, String tipoConteudo, byte[] corpo,
            String politicaCache) throws IOException {
        troca.getResponseHeaders().set("Content-Type", tipoConteudo);
        troca.getResponseHeaders().set("Cache-Control", politicaCache);
        troca.sendResponseHeaders(status, corpo.length == 0 ? -1 : corpo.length);
        try (OutputStream saida = troca.getResponseBody()) {
            saida.write(corpo);
        }
    }
}
