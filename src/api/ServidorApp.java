package api;

import java.net.InetSocketAddress;
import java.util.concurrent.Executors;

import com.sun.net.httpserver.HttpServer;

import service.CalculadoraVetorial;
import service.operacao.RegistroOperacoes;

/** Ponto de entrada da versão web: sobe a API e serve o frontend. */
public class ServidorApp {

    public static void main(String[] args) throws Exception {
        Configuracao configuracao = Configuracao.carregar();
        RegistroOperacoes registro = RegistroOperacoes.padrao(new CalculadoraVetorial());

        HttpServer servidor = HttpServer.create(new InetSocketAddress(configuracao.host(), configuracao.porta()), 0);
        servidor.createContext("/api/", new ControladorApi(registro, configuracao));
        servidor.createContext("/", new ManipuladorEstatico(configuracao.diretorioWeb()));
        servidor.setExecutor(Executors.newVirtualThreadPerTaskExecutor());
        servidor.start();

        System.out.println("Calculadora Vetorial em http://" + configuracao.host() + ":" + configuracao.porta());
    }
}
