package service.operacao;

import java.util.List;

import model.Vetor;

public record EntradaOperacao(List<Vetor> vetores, Double escalar) {

    public EntradaOperacao {
        vetores = vetores == null ? List.of() : List.copyOf(vetores);
    }

    public Vetor vetor(int indice) {
        return vetores.get(indice);
    }
}
