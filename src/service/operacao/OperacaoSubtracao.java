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
                "Subtrai de $\\vec{a}$ os componentes correspondentes de $\\vec{b}$.",
                2,
                false,
                TipoResultado.VETOR,
                TipoConstrucao.DIFERENCA,
                "$\\vec{a} - \\vec{b}$ é $\\vec{a} + (-\\vec{b})$: inverta $\\vec{b}$ e ponha na ponta de $\\vec{a}$. O resultado é a seta que vai da ponta de $\\vec{b}$ até a ponta de $\\vec{a}$."), "-");
    }

    @Override
    protected Vetor aplicar(Vetor a, Vetor b) {
        return calculadora.subtrair(a, b);
    }
}
