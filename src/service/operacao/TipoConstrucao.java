package service.operacao;

/**
 * Construção geométrica que explica a operação no gráfico. A interface desenha
 * a construção indicada aqui; uma operação nova escolhe uma das existentes.
 */
public enum TipoConstrucao {
    /** b transladado até a ponta de a (regra do paralelogramo). */
    PARALELOGRAMO("paralelogramo"),
    /** −b na ponta de a e a seta da ponta de b até a ponta de a. */
    DIFERENCA("diferenca"),
    /** a e k·a sobre a mesma reta. */
    ESCALA("escala"),
    /** Projeção de b sobre a e o ângulo entre os dois. */
    PROJECAO("projecao"),
    /** Catetos formados pelos componentes (Pitágoras). */
    CATETOS("catetos"),
    /** Plano de a e b e o ângulo reto do resultado com esse plano. */
    PERPENDICULAR("perpendicular"),
    /** Produto misto: o paralelepípedo formado pelos três vetores. */
    PARALELEPIPEDO("paralelepipedo");

    private final String chave;

    TipoConstrucao(String chave) {
        this.chave = chave;
    }

    public String chave() {
        return chave;
    }
}
