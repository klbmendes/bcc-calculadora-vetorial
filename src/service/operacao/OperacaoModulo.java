package service.operacao;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

import model.Vetor;
import service.CalculadoraVetorial;

public class OperacaoModulo extends OperacaoBase {

    public OperacaoModulo(CalculadoraVetorial calculadora) {
        super(calculadora, new Metadados(
                "modulo",
                "Módulo",
                "\\lVert\\vec{a}\\rVert",
                "\\lVert\\vec{a}\\rVert = \\sqrt{a_1^2 + \\dots + a_n^2}",
                "Comprimento de $\\vec{a}$: raiz da soma dos quadrados dos componentes.",
                1,
                false,
                TipoResultado.ESCALAR,
                TipoConstrucao.CATETOS,
                "É o comprimento da seta $\\vec{a}$: pelo teorema de Pitágoras, a hipotenusa dos catetos formados pelos componentes."));
    }

    @Override
    protected ResultadoOperacao calcular(EntradaOperacao entrada) {
        Vetor a = entrada.vetor(0);
        double resultado = calculadora.modulo(a);

        List<Passo> passos = new ArrayList<>();
        double[] quadrados = new double[a.dimensao()];
        for (int i = 0; i < a.dimensao(); i++) {
            quadrados[i] = a.get(i) * a.get(i);
            String latex = Latex.componente(0, i) + "^2" + Latex.relacao(a.get(i)) + Latex.operando(a.get(i)) + "^2"
                    + Latex.relacao(a.get(i), quadrados[i]) + Latex.numero(quadrados[i]);
            passos.add(Passo.doComponente(i, "Quadrado do componente " + (i + 1), latex));
        }

        double somaQuadrados = IntStream.range(0, quadrados.length).mapToDouble(i -> quadrados[i]).sum();
        String soma = IntStream.range(0, quadrados.length)
                .mapToObj(i -> Latex.numero(quadrados[i]))
                .collect(Collectors.joining(" + "));
        passos.add(Passo.geral("Soma dos quadrados", soma + Latex.relacao(quadrados, somaQuadrados) + Latex.numero(somaQuadrados)));
        passos.add(Passo.geral("Raiz quadrada",
                Latex.raiz(Latex.numero(somaQuadrados)) + Latex.relacao(somaQuadrados, resultado) + Latex.numero(resultado)));

        String expressao = "\\lVert" + Latex.vetor(0) + "\\rVert" + Latex.relacao(resultado) + Latex.numero(resultado);
        return ResultadoOperacao.deEscalar(resultado, expressao, passos);
    }
}
