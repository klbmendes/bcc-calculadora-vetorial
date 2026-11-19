package service.operacao;

import model.Vetor;
import service.CalculadoraVetorial;

public class OperacaoSubtracao extends OperacaoComponenteAComponente {

    public OperacaoSubtracao(CalculadoraVetorial calculadora) {
        super(calculadora, new Metadados(
                "subtracao",
                "Subtração",
                "\\vec{a} - \\vec{b}",
                "\\vec{a} -\\vec{b} = (a_1 - b_1;\\ \\dots;\\ a_n - b_n)",
                "Subtrai de A os componentes correspondentes de B.",
                2,
                false,
                TipoResultado.VETOR), "-");
    }

    @Override
    protected Vetor aplicar(Vetor a, Vetor b) {
        return calculadora.subtrair(a, b);
    }
}
