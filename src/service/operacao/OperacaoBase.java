package service.operacao;

import service.CalculadoraVetorial;

/**
 * Base comum das operações: guarda os metadados, valida a entrada e delega a
 * conta para a {@link CalculadoraVetorial}. As subclasses só montam o cálculo
 * e o passo a passo.
 */
public abstract class OperacaoBase implements Operacao {

    protected final CalculadoraVetorial calculadora;

    private final String id;
    private final String nome;
    private final String simboloLatex;
    private final String formulaLatex;
    private final String descricao;
    private final int quantidadeVetores;
    private final boolean usaEscalar;
    private final TipoResultado tipoResultado;
    private final TipoConstrucao construcao;
    private final String explicacao;

    protected OperacaoBase(CalculadoraVetorial calculadora, Metadados metadados) {
        this.calculadora = calculadora;
        this.id = metadados.id();
        this.nome = metadados.nome();
        this.simboloLatex = metadados.simboloLatex();
        this.formulaLatex = metadados.formulaLatex();
        this.descricao = metadados.descricao();
        this.quantidadeVetores = metadados.quantidadeVetores();
        this.usaEscalar = metadados.usaEscalar();
        this.tipoResultado = metadados.tipoResultado();
        this.construcao = metadados.construcao();
        this.explicacao = metadados.explicacao();
    }

    /** Metadados de apresentação de uma operação. */
    protected record Metadados(
            String id,
            String nome,
            String simboloLatex,
            String formulaLatex,
            String descricao,
            int quantidadeVetores,
            boolean usaEscalar,
            TipoResultado tipoResultado,
            TipoConstrucao construcao,
            String explicacao) {
    }

    @Override
    public final ResultadoOperacao executar(EntradaOperacao entrada) {
        validar(entrada);
        return calcular(entrada);
    }

    protected abstract ResultadoOperacao calcular(EntradaOperacao entrada);

    private void validar(EntradaOperacao entrada) {
        if (entrada.vetores().size() != quantidadeVetores) {
            throw new IllegalArgumentException(
                nome + " precisa de " + quantidadeVetores
                + (quantidadeVetores == 1 ? " vetor." : " vetores.")
            );
        }
        if (usaEscalar && entrada.escalar() == null) {
            throw new IllegalArgumentException(nome + " precisa de um escalar k.");
        }
    }

    @Override
    public String id() {
        return id;
    }

    @Override
    public String nome() {
        return nome;
    }

    @Override
    public String simboloLatex() {
        return simboloLatex;
    }

    @Override
    public String formulaLatex() {
        return formulaLatex;
    }

    @Override
    public String descricao() {
        return descricao;
    }

    @Override
    public int quantidadeVetores() {
        return quantidadeVetores;
    }

    @Override
    public boolean usaEscalar() {
        return usaEscalar;
    }

    @Override
    public TipoResultado tipoResultado() {
        return tipoResultado;
    }

    @Override
    public TipoConstrucao construcao() {
        return construcao;
    }

    @Override
    public String explicacao() {
        return explicacao;
    }

    @Override
    public Integer dimensaoExigida() {
        return null;
    }
}
