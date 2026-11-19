package service.operacao;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

import model.Vetor;
import service.CalculadoraVetorial;

public class OperacaoProdutoEscalar extends OperacaoBase {

    public OperacaoProdutoEscalar(CalculadoraVetorial calculadora) {
        super(calculadora, new Metadados(
                "produto-escalar",
                "Produto escalar",
                "\\vec{a} \\cdot \\vec{b}",
                "\\vec{a} \\cdot \\vec{b} = a_1 b_1 + \\dots + a_n b_n",
                "Soma dos produtos dos componentes correspondentes; o resultado é um número.",
                2,
                false,
                TipoResultado.ESCALAR));
    }

    @Override
    protected ResultadoOperacao calcular(EntradaOperacao entrada) {
        Vetor a = entrada.vetor(0);
        Vetor b = entrada.vetor(1);
        double resultado = calculadora.produtoEscalar(a, b);

        List<Passo> passos = new ArrayList<>();
        double[] produtos = new double[a.dimensao()];
        for (int i = 0; i < a.dimensao(); i++) {
            produtos[i] = a.get(i) * b.get(i);
            String latex = Latex.componente(0, i) + Latex.componente(1, i)
                    + " = " + Latex.operando(a.get(i)) + " \\cdot " + Latex.operando(b.get(i))
                    + " = " + Latex.numero(produtos[i]);
            passos.add(Passo.doComponente(i, "Produto do componente " + (i + 1), latex));
        }

        String soma = IntStream.range(0, produtos.length)
                .mapToObj(i -> i == 0 ? Latex.numero(produtos[i]) : Latex.operando(produtos[i]))
                .collect(Collectors.joining(" + "));
        passos.add(Passo.geral("Soma dos produtos", soma + " = " + Latex.numero(resultado)));

        String expressao = Latex.vetor(0) + " \\cdot " + Latex.vetor(1) + " = " + Latex.numero(resultado);
        return ResultadoOperacao.deEscalar(resultado, expressao, passos);
    }
}
