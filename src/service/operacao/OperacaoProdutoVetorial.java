package service.operacao;

import java.util.ArrayList;
import java.util.List;

import model.Vetor;
import service.CalculadoraVetorial;

public class OperacaoProdutoVetorial extends OperacaoBase {

    public OperacaoProdutoVetorial(CalculadoraVetorial calculadora) {
        super(calculadora, new Metadados(
                "produto-vetorial",
                "Produto vetorial",
                "\\vec{a} \\times \\vec{b}",
                "\\vec{a} \\times \\vec{b} = (a_2 b_3 - a_3 b_2;\\ a_3 b_1 - a_1 b_3;\\ a_1 b_2 - a_2 b_1)",
                "Vetor perpendicular a $\\vec{a}$ e a $\\vec{b}$; só existe em $\\mathbb{R}^3$.",
                2,
                false,
                TipoResultado.VETOR,
                TipoConstrucao.PERPENDICULAR,
                "Perpendicular ao plano de $\\vec{a}$ e $\\vec{b}$, com comprimento igual à área do paralelogramo que eles formam; o sentido segue a regra da mão direita."));
    }

    @Override
    public Integer dimensaoExigida() {
        return CalculadoraVetorial.DIMENSAO_PRODUTO_VETORIAL;
    }

    @Override
    protected ResultadoOperacao calcular(EntradaOperacao entrada) {
        Vetor a = entrada.vetor(0);
        Vetor b = entrada.vetor(1);
        Vetor resultado = calculadora.produtoVetorial(a, b);

        // Cada componente i usa os outros dois índices em ordem cíclica (i+1, i+2).
        int dimensao = resultado.dimensao();
        List<Passo> passos = new ArrayList<>();
        for (int i = 0; i < dimensao; i++) {
            int j = (i + 1) % dimensao;
            int k = (i + 2) % dimensao;
            String latex = Latex.componente(2, i) + " = "
                    + Latex.componente(0, j) + Latex.componente(1, k) + " - "
                    + Latex.componente(0, k) + Latex.componente(1, j)
                    + Latex.relacao(a.get(j), b.get(k), a.get(k), b.get(j))
                    + Latex.operando(a.get(j)) + " \\cdot " + Latex.operando(b.get(k))
                    + " - " + Latex.operando(a.get(k)) + " \\cdot " + Latex.operando(b.get(j))
                    + Latex.relacao(a.get(j), b.get(k), a.get(k), b.get(j), resultado.get(i)) + Latex.numero(resultado.get(i));
            passos.add(Passo.doComponente(i, "Componente " + (i + 1), latex));
        }

        String expressao = Latex.vetor(0) + " \\times " + Latex.vetor(1) + Latex.relacao(resultado) + Latex.tupla(resultado);
        return ResultadoOperacao.deVetor(resultado, expressao, passos);
    }
}
