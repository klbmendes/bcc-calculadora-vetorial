package service.operacao;

import java.util.ArrayList;
import java.util.List;

import model.Vetor;
import service.CalculadoraVetorial;

/**
 * Produto misto [a, b, c] = a · (b × c): um número cujo valor absoluto é o volume do
 * paralelepípedo formado pelos três vetores. O passo a passo faz os dois caminhos do
 * quadro: primeiro b × c e depois o produto escalar com a, e a conferência pelo
 * determinante (regra de Sarrus).
 */
public class OperacaoProdutoMisto extends OperacaoBase {

    public OperacaoProdutoMisto(CalculadoraVetorial calculadora) {
        super(calculadora, new Metadados(
                "produto-misto",
                "Produto misto",
                "[\\vec{a},\\ \\vec{b},\\ \\vec{c}]",
                "[\\vec{a},\\ \\vec{b},\\ \\vec{c}] = \\vec{a} \\cdot (\\vec{b} \\times \\vec{c})",
                "Produto escalar de $\\vec{a}$ com $\\vec{b} \\times \\vec{c}$; o resultado é um número e só existe em $\\mathbb{R}^3$.",
                3,
                false,
                TipoResultado.ESCALAR,
                TipoConstrucao.PARALELEPIPEDO,
                "Em valor absoluto, é o volume do paralelepípedo formado por $\\vec{a}$, $\\vec{b}$ e $\\vec{c}$; dá zero quando os três são coplanares."));
    }

    @Override
    public Integer dimensaoExigida() {
        return CalculadoraVetorial.DIMENSAO_PRODUTO_VETORIAL;
    }

    @Override
    protected ResultadoOperacao calcular(EntradaOperacao entrada) {
        Vetor a = entrada.vetor(0);
        Vetor b = entrada.vetor(1);
        Vetor c = entrada.vetor(2);
        if (a.dimensao() != 3 || b.dimensao() != 3 || c.dimensao() != 3) {
            throw new IllegalArgumentException("Produto misto exige três vetores de dimensão 3.");
        }
        Vetor cruz = calculadora.produtoVetorial(b, c);
        double resultado = calculadora.produtoEscalar(a, cruz);

        // Caminho 1: b × c componente a componente (uma conta curta por linha), depois o
        // produto escalar com a.
        List<Passo> passos = new ArrayList<>();
        for (int i = 0; i < 3; i++) {
            int j = (i + 1) % 3;
            int k = (i + 2) % 3;
            String conta = "(" + Latex.vetor(1) + " \\times " + Latex.vetor(2) + ")_{" + (i + 1) + "}"
                    + Latex.relacao(b.get(j), c.get(k), b.get(k), c.get(j))
                    + Latex.operando(b.get(j)) + " \\cdot " + Latex.operando(c.get(k)) + " - " + Latex.operando(b.get(k)) + " \\cdot " + Latex.operando(c.get(j))
                    + Latex.relacao(b.get(j), c.get(k), b.get(k), c.get(j), cruz.get(i)) + Latex.numero(cruz.get(i));
            passos.add(Passo.geral("Componente " + (i + 1) + " de b × c", conta));
        }
        String contaEscalar = Latex.operando(a.get(0)) + " \\cdot " + Latex.operando(cruz.get(0))
                + " + " + Latex.operando(a.get(1)) + " \\cdot " + Latex.operando(cruz.get(1))
                + " + " + Latex.operando(a.get(2)) + " \\cdot " + Latex.operando(cruz.get(2));

        // Caminho 2: regra de Sarrus, diagonais principais menos secundárias.
        double principais = a.get(0) * b.get(1) * c.get(2) + a.get(1) * b.get(2) * c.get(0) + a.get(2) * b.get(0) * c.get(1);
        double secundarias = a.get(2) * b.get(1) * c.get(0) + a.get(0) * b.get(2) * c.get(1) + a.get(1) * b.get(0) * c.get(2);
        String determinante = "\\det\\begin{pmatrix} "
                + linha(a) + " \\\\ " + linha(b) + " \\\\ " + linha(c) + " \\end{pmatrix}";

        double volume = Math.abs(resultado);
        String nome = "[" + Latex.vetor(0) + ",\\ " + Latex.vetor(1) + ",\\ " + Latex.vetor(2) + "]";
        passos.add(Passo.geral("Produto vetorial de b e c",
                Latex.vetor(1) + " \\times " + Latex.vetor(2) + Latex.relacao(cruz) + Latex.tupla(cruz)));
        passos.add(Passo.geral("Produto escalar de a com b × c",
                Latex.vetor(0) + " \\cdot (" + Latex.vetor(1) + " \\times " + Latex.vetor(2) + ")"
                        + Latex.relacao(a, cruz) + contaEscalar + Latex.relacao(resultado) + Latex.numero(resultado)));
        // Os produtos de três fatores do Sarrus podem estourar mesmo com o resultado finito
        // (b × c = 0 com componentes enormes): aí a conferência fica de fora.
        if (Double.isFinite(principais) && Double.isFinite(secundarias)) {
            passos.add(Passo.geral("Conferência pelo determinante (regra de Sarrus)",
                    determinante + Latex.relacao(principais, secundarias) + Latex.operando(principais) + " - " + Latex.operando(secundarias)
                            + Latex.relacao(resultado) + Latex.numero(resultado)));
        }
        passos.addAll(List.of(
                Passo.geral("Volume do paralelepípedo",
                        "V = |" + nome + "|" + Latex.relacao(volume) + Latex.numero(volume)),
                Passo.geral("Volume do tetraedro",
                        "\\tfrac{V}{6}" + Latex.relacao(volume / 6) + Latex.numero(volume / 6))));

        return ResultadoOperacao.deEscalar(resultado, nome + Latex.relacao(resultado) + Latex.numero(resultado), passos);
    }

    private static String linha(Vetor vetor) {
        return Latex.numero(vetor.get(0)) + " & " + Latex.numero(vetor.get(1)) + " & " + Latex.numero(vetor.get(2));
    }
}
