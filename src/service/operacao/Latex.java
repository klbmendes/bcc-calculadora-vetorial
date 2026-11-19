package service.operacao;

import java.math.BigDecimal;
import java.math.MathContext;
import java.math.RoundingMode;
import java.util.Arrays;
import java.util.stream.Collectors;

import model.Vetor;

/** Utilitários para montar as contas em LaTeX no padrão brasileiro (vírgula decimal). */
public final class Latex {

    private static final int CASAS_DECIMAIS = 4;
    /** A partir deste valor absoluto o número é escrito em notação científica. */
    private static final double LIMITE_NOTACAO_CIENTIFICA = 1e15;
    private static final String[] NOMES_VETORES = {"a", "b", "c", "d"};

    private Latex() {
    }

    /**
     * Formata um número: inteiros sem casas, decimais com até 4 casas e vírgula;
     * valores muito grandes em notação científica (1{,}2346 \times 10^{20}).
     */
    public static String numero(double valor) {
        if (!Double.isFinite(valor)) {
            throw new IllegalArgumentException("A conta passou do maior número que a calculadora representa "
                    + "(cerca de 1,8 × 10³⁰⁸). Use componentes menores.");
        }
        if (valor == 0) {
            return "0"; // evita "-0"
        }
        if (Math.abs(valor) >= LIMITE_NOTACAO_CIENTIFICA) {
            return notacaoCientifica(valor);
        }
        String texto = BigDecimal.valueOf(valor)
                .setScale(CASAS_DECIMAIS, RoundingMode.HALF_UP)
                .stripTrailingZeros()
                .toPlainString();
        return texto.replace(".", "{,}");
    }

    private static String notacaoCientifica(double valor) {
        // Arredonda antes de separar o expoente, para 9,99995e20 virar 1 × 10^21 e não 10 × 10^20.
        BigDecimal arredondado = BigDecimal.valueOf(valor).round(new MathContext(CASAS_DECIMAIS + 1));
        int expoente = arredondado.precision() - arredondado.scale() - 1;
        String mantissa = arredondado.movePointLeft(expoente).stripTrailingZeros().toPlainString();
        return mantissa.replace(".", "{,}") + " \\times 10^{" + expoente + "}";
    }

    /**
     * Formata um número que aparece como operando: negativos e números em notação
     * científica ficam entre parênteses (assim (1 \times 10^{16})^2 continua válido).
     */
    public static String operando(double valor) {
        String texto = numero(valor);
        boolean cientifico = Math.abs(valor) >= LIMITE_NOTACAO_CIENTIFICA;
        return valor < 0 || cientifico ? "(" + texto + ")" : texto;
    }

    /** " = " quando o número é exibido sem arredondamento, " \approx " caso contrário. */
    public static String relacao(double valor) {
        boolean exato = Math.abs(valor) < LIMITE_NOTACAO_CIENTIFICA
                && BigDecimal.valueOf(valor).stripTrailingZeros().scale() <= CASAS_DECIMAIS;
        return exato ? " = " : " \\approx ";
    }

    public static String nomeVetor(int indice) {
        return NOMES_VETORES[indice];
    }

    /** Índice do nome usado para o vetor resultado (logo após os vetores de entrada). */
    public static int indiceResultado(int quantidadeEntradas) {
        return quantidadeEntradas;
    }

    public static String vetor(int indice) {
        return "\\vec{" + nomeVetor(indice) + "}";
    }

    /** Componente i (base 0) do vetor, exibido com índice base 1: a_{1}. */
    public static String componente(int indiceVetor, int componente) {
        return nomeVetor(indiceVetor) + "_{" + (componente + 1) + "}";
    }

    public static String tupla(Vetor vetor) {
        return Arrays.stream(vetor.getValores())
                .mapToObj(Latex::numero)
                .collect(Collectors.joining(";\\ ", "\\left(", "\\right)"));
    }

    public static String raiz(String conteudo) {
        return "\\sqrt{" + conteudo + "}";
    }
}
