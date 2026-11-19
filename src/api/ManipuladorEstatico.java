package api;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Map;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;

/** Serve os arquivos do frontend (pasta web/), protegendo contra path traversal. */
public class ManipuladorEstatico implements HttpHandler {

    private static final String ARQUIVO_INDICE = "index.html";
    private static final String TIPO_PADRAO = "application/octet-stream";
    private static final Map<String, String> TIPOS = Map.of(
            "html", "text/html; charset=utf-8",
            "css", "text/css; charset=utf-8",
            "js", "text/javascript; charset=utf-8",
            "json", "application/json; charset=utf-8",
            "svg", "image/svg+xml",
            "png", "image/png",
            "ico", "image/x-icon",
            "woff2", "font/woff2");

    private final Path raiz;

    public ManipuladorEstatico(Path raiz) {
        this.raiz = raiz.toAbsolutePath().normalize();
    }

    @Override
    public void handle(HttpExchange troca) throws IOException {
        String caminho = troca.getRequestURI().getPath();
        Path arquivo = raiz.resolve(caminho.substring(1)).normalize();
        if (Files.isDirectory(arquivo)) {
            arquivo = arquivo.resolve(ARQUIVO_INDICE);
        }
        if (!arquivo.startsWith(raiz) || !Files.isRegularFile(arquivo)) {
            RespostaHttp.enviar(troca, RespostaHttp.NAO_ENCONTRADO, TIPOS.get("html"),
                    "<h1>404</h1>".getBytes());
            return;
        }
        RespostaHttp.enviar(troca, RespostaHttp.OK, tipoDe(arquivo), Files.readAllBytes(arquivo),
                RespostaHttp.REVALIDAR);
    }

    private static String tipoDe(Path arquivo) {
        String nome = arquivo.getFileName().toString();
        int ponto = nome.lastIndexOf('.');
        return ponto < 0 ? TIPO_PADRAO : TIPOS.getOrDefault(nome.substring(ponto + 1), TIPO_PADRAO);
    }
}
