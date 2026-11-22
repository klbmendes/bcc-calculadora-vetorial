package service.operacao;

import java.util.ArrayList;
import java.util.List;

import model.Vetor;
import service.CalculadoraVetorial;

public class OperacaoMultiplicacaoEscalar extends OperacaoBase {

    public OperacaoMultiplicacaoEscalar(CalculadoraVetorial calculadora) {
        super(calculadora, new Metadados(
                "multiplicacao-escalar",
                "Multiplicação por escalar",
                "k\\,\\vec{a}",
                "k\\,\\vec{a} = (k\\,a_1;\\ \\dots;\\ k\\,a_n)",
                "Multiplica cada componente de $\\vec{a}$ pelo escalar $k$.",
                1,
                true,
                TipoResultado.VETOR,
                TipoConstrucao.ESCALA,
                "$k\\,\\vec{a}$ fica na mesma reta de $\\vec{a}$: estica quando $|k| > 1$, encolhe quando $|k| < 1$ e inverte o sentido quando $k < 0$."));
    }

    @Override
    protected ResultadoOperacao calcular(EntradaOperacao entrada) {
        Vetor a = entrada.vetor(0);
        double k = entrada.escalar();
        Vetor resultado = calculadora.multiplicar(a, k);

        List<Passo> passos = new ArrayList<>();
        for (int i = 0; i < resultado.dimensao(); i++) {
            String latex = Latex.componente(2, i) + " = k \\cdot " + Latex.componente(0, i)
                    + Latex.relacao(k, a.get(i)) + Latex.operando(k) + " \\cdot " + Latex.operando(a.get(i))
                    + Latex.relacao(k, a.get(i), resultado.get(i)) + Latex.numero(resultado.get(i));
            passos.add(Passo.doComponente(i, "Componente " + (i + 1), latex));
        }

        String expressao = Latex.operando(k) + "\\," + Latex.vetor(0) + Latex.relacao(resultado) + Latex.tupla(resultado);
        return ResultadoOperacao.deVetor(resultado, expressao, passos);
    }
}
