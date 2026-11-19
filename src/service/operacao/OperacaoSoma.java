package service.operacao;

import model.Vetor;
import service.CalculadoraVetorial;

public class OperacaoSoma extends OperacaoComponenteAComponente {

    public OperacaoSoma(CalculadoraVetorial calculadora) {
        super(calculadora, new Metadados(
                "soma",
                "Soma",
                "\\vec{a} + \\vec{b}",
                "\\vec{a} +\\vec{b} = (a_1 + b_1;\\ \\dots;\\ a_n + b_n)",
                "Soma os componentes correspondentes dos dois vetores.",
                2,
                false,
                TipoResultado.VETOR), "+");
    }

    @Override
    protected Vetor aplicar(Vetor a, Vetor b) {
        return calculadora.somar(a, b);
    }
}
