package service.operacao;

import java.util.ArrayList;
import java.util.List;

import model.Vetor;
import service.CalculadoraVetorial;

/**
 * Operações entre dois vetores feitas componente a componente (soma e
 * subtração): o passo a passo mostra c_i = a_i op b_i para cada i.
 */
public abstract class OperacaoComponenteAComponente extends OperacaoBase {

    private final String operadorLatex;

    protected OperacaoComponenteAComponente(
            CalculadoraVetorial calculadora, Metadados metadados, String operadorLatex) {
        super(calculadora, metadados);
        this.operadorLatex = operadorLatex;
    }

    protected abstract Vetor aplicar(Vetor a, Vetor b);

    @Override
    protected ResultadoOperacao calcular(EntradaOperacao entrada) {
        Vetor a = entrada.vetor(0);
        Vetor b = entrada.vetor(1);
        Vetor resultado = aplicar(a, b);

        List<Passo> passos = new ArrayList<>();
        for (int i = 0; i < resultado.dimensao(); i++) {
            String latex = Latex.componente(2, i) + " = "
                    + Latex.componente(0, i) + " " + operadorLatex + " " + Latex.componente(1, i)
                    + Latex.relacao(a.get(i), b.get(i))
                    + Latex.numero(a.get(i)) + " " + operadorLatex + " " + Latex.operando(b.get(i))
                    + Latex.relacao(a.get(i), b.get(i), resultado.get(i)) + Latex.numero(resultado.get(i));
            passos.add(Passo.doComponente(i, "Componente " + (i + 1), latex));
        }

        String expressao = Latex.vetor(0) + " " + operadorLatex + " " + Latex.vetor(1)
                + Latex.relacao(resultado) + Latex.tupla(resultado);
        return ResultadoOperacao.deVetor(resultado, expressao, passos);
    }
}
