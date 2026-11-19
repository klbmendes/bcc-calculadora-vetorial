package service.operacao;

import java.util.List;

import model.Vetor;

/**
 * Resultado de uma operação: o valor (vetor ou escalar), a expressão final em
 * LaTeX e os passos que levaram até ele.
 */
public record ResultadoOperacao(
        TipoResultado tipo,
        Vetor vetor,
        Double escalar,
        String expressaoLatex,
        List<Passo> passos) {

    public ResultadoOperacao {
        passos = List.copyOf(passos);
    }

    public static ResultadoOperacao deVetor(Vetor vetor, String expressaoLatex, List<Passo> passos) {
        return new ResultadoOperacao(TipoResultado.VETOR, vetor, null, expressaoLatex, passos);
    }

    public static ResultadoOperacao deEscalar(double escalar, String expressaoLatex, List<Passo> passos) {
        return new ResultadoOperacao(TipoResultado.ESCALAR, null, escalar, expressaoLatex, passos);
    }
}
