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
                TipoResultado.ESCALAR,
                TipoConstrucao.PROJECAO,
                "Mede quanto $\\vec{b}$ anda na direção de $\\vec{a}$: $\\lVert\\vec{a}\\rVert$ vezes a sombra (projeção) de $\\vec{b}$ sobre $\\vec{a}$, ou $\\lVert\\vec{a}\\rVert\\,\\lVert\\vec{b}\\rVert\\cos\\theta$. Dá zero quando os vetores são perpendiculares."));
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
                    + Latex.relacao(a.get(i), b.get(i)) + Latex.operando(a.get(i)) + " \\cdot " + Latex.operando(b.get(i))
                    + Latex.relacao(a.get(i), b.get(i), produtos[i]) + Latex.numero(produtos[i]);
            passos.add(Passo.doComponente(i, "Produto do componente " + (i + 1), latex));
        }

        String soma = IntStream.range(0, produtos.length)
                .mapToObj(i -> i == 0 ? Latex.numero(produtos[i]) : Latex.operando(produtos[i]))
                .collect(Collectors.joining(" + "));
        passos.add(Passo.geral("Soma dos produtos", soma + Latex.relacao(produtos, resultado) + Latex.numero(resultado)));
        passos.addAll(passosDoAngulo(a, b, resultado));

        String expressao = Latex.vetor(0) + " \\cdot " + Latex.vetor(1) + Latex.relacao(resultado) + Latex.numero(resultado);
        return ResultadoOperacao.deEscalar(resultado, expressao, passos);
    }

    /**
     * O ângulo que o gráfico desenha também vira conta: cos θ = a·b / (|a| |b|).
     * Sem passos quando um dos vetores é nulo (não há ângulo definido).
     */
    private List<Passo> passosDoAngulo(Vetor a, Vetor b, double produto) {
        double moduloA = calculadora.modulo(a);
        double moduloB = calculadora.modulo(b);
        if (moduloA == 0 || moduloB == 0) {
            return List.of();
        }
        double cosseno = Math.max(-1, Math.min(1, produto / (moduloA * moduloB)));
        // Uma casa decimal, como nas contas feitas à mão (62,2°).
        double graus = Math.round(Math.toDegrees(Math.acos(cosseno)) * 10) / 10.0;
        String normas = "\\lVert " + Latex.vetor(0) + " \\rVert\\,\\lVert " + Latex.vetor(1) + " \\rVert";
        String fracao = "\\frac{" + Latex.vetor(0) + " \\cdot " + Latex.vetor(1) + "}{" + normas + "}"
                + Latex.relacao(produto, moduloA, moduloB)
                + "\\frac{" + Latex.numero(produto) + "}{" + Latex.numero(moduloA) + " \\cdot " + Latex.numero(moduloB) + "}";
        return List.of(
                Passo.geral("Cosseno do ângulo entre os vetores",
                        "\\cos\\theta = " + fracao + Latex.relacao(produto, moduloA, moduloB, cosseno) + Latex.numero(cosseno)),
                Passo.geral("Ângulo, o mesmo θ do gráfico",
                        "\\theta" + Latex.relacao(cosseno) + "\\arccos(" + Latex.numero(cosseno) + ") \\approx " + Latex.numero(graus) + "^\\circ"));
    }
}
