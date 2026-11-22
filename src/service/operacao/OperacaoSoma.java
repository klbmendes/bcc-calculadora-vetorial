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
                "Soma os componentes correspondentes de $\\vec{a}$ e $\\vec{b}$.",
                2,
                false,
                TipoResultado.VETOR,
                TipoConstrucao.PARALELOGRAMO,
                "Coloque $\\vec{b}$ na ponta de $\\vec{a}$: a soma vai da origem até a nova ponta. É a diagonal do paralelogramo formado por $\\vec{a}$ e $\\vec{b}$."), "+");
    }

    @Override
    protected Vetor aplicar(Vetor a, Vetor b) {
        return calculadora.somar(a, b);
    }
}
