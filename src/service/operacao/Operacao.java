package service.operacao;

/**
 * Contrato de uma operação vetorial exposta pela calculadora.
 * Os metadados descrevem a operação para a interface; executar() faz a conta
 * e devolve o resultado junto com o passo a passo.
 */
public interface Operacao {

    String id();

    String nome();

    /** Símbolo da operação em LaTeX, usado nos botões da interface. */
    String simboloLatex();

    /** Fórmula geral da operação em LaTeX. */
    String formulaLatex();

    String descricao();

    int quantidadeVetores();

    boolean usaEscalar();

    TipoResultado tipoResultado();

    /** Construção geométrica que o gráfico desenha para explicar a operação. */
    TipoConstrucao construcao();

    /** O que a operação significa geometricamente, em uma ou duas frases. */
    String explicacao();

    /** Dimensão obrigatória dos vetores, ou null quando qualquer dimensão serve. */
    Integer dimensaoExigida();

    ResultadoOperacao executar(EntradaOperacao entrada);
}
