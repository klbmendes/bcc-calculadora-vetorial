package api;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.InvalidPathException;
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
        Path arquivo = resolver(troca.getRequestURI().getPath());
        if (arquivo == null || !Files.isRegularFile(arquivo)) {
            RespostaHttp.enviar(troca, RespostaHttp.NAO_ENCONTRADO, TIPOS.get("html"),
                    "<h1>404</h1>".getBytes());
            return;
        }
        RespostaHttp.enviar(troca, RespostaHttp.OK, tipoDe(arquivo), Files.readAllBytes(arquivo),
                RespostaHttp.REVALIDAR);
    }

    /**
     * Arquivo pedido dentro de web/, ou null quando o caminho sai da raiz ou não é
     * um caminho válido no sistema (no Windows, "/a<b" ou "/x:y" lançariam exceção
     * e a requisição ficaria sem resposta).
     */
    private Path resolver(String caminho) {
        Path arquivo;
        try {
            arquivo = raiz.resolve(caminho.substring(1)).normalize();
        } catch (InvalidPathException e) {
            return null;
        }
        if (!arquivo.startsWith(raiz)) {
            return null;
        }
        return Files.isDirectory(arquivo) ? arquivo.resolve(ARQUIVO_INDICE) : arquivo;
    }

    private static String tipoDe(Path arquivo) {
        String nome = arquivo.getFileName().toString();
        int ponto = nome.lastIndexOf('.');
        return ponto < 0 ? TIPO_PADRAO : TIPOS.getOrDefault(nome.substring(ponto + 1), TIPO_PADRAO);
    }
}
