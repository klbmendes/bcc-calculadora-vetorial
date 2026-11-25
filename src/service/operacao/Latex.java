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

    /**
     * " = " quando todos os números envolvidos são exibidos sem arredondamento,
     * " \approx " caso contrário. Passe os valores que aparecem dos dois lados:
     * em "0,1235 + 0,8766 = 1", os operandos arredondados já tornam a igualdade falsa.
     */
    public static String relacao(double... valores) {
        return Arrays.stream(valores).allMatch(Latex::exibidoSemArredondar) ? " = " : " \\approx ";
    }

    /** Relação de uma conta cujos números exibidos são os componentes destes vetores. */
    public static String relacao(Vetor... vetores) {
        return relacao(Arrays.stream(vetores).flatMapToDouble(vetor -> Arrays.stream(vetor.getValores())).toArray());
    }

    /** Relação de uma soma de parcelas exibidas com o total: "8 + 3 = 11". */
    public static String relacao(double[] parcelas, double total) {
        return exibidoSemArredondar(total) ? relacao(parcelas) : " \\approx ";
    }

    private static boolean exibidoSemArredondar(double valor) {
        return Math.abs(valor) < LIMITE_NOTACAO_CIENTIFICA
                && BigDecimal.valueOf(valor).stripTrailingZeros().scale() <= CASAS_DECIMAIS;
    }

    public static String nomeVetor(int indice) {
        return NOMES_VETORES[indice];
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
