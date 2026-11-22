package service;
import model.Vetor;

public class CalculadoraVetorial {

    public static final int DIMENSAO_PRODUTO_VETORIAL = 3;

    public Vetor somar(Vetor a, Vetor b) {

        verificarDimensao(a, b);

        double[] resultado = new double[a.dimensao()];

        for (int i = 0; i < a.dimensao(); i++) {
            resultado[i] = a.get(i) + b.get(i);
        }

        return new Vetor(resultado);
    }

    public Vetor subtrair(Vetor a, Vetor b) {

        verificarDimensao(a, b);

        double[] resultado = new double[a.dimensao()];

        for (int i = 0; i < a.dimensao(); i++) {
            resultado[i] = a.get(i) - b.get(i);
        }

        return new Vetor(resultado);
    }

    public Vetor multiplicar(Vetor vetor, double escalar) {

        double[] resultado = new double[vetor.dimensao()];

        for (int i = 0; i < vetor.dimensao(); i++) {
            resultado[i] = vetor.get(i) * escalar;
        }

        return new Vetor(resultado);
    }

    public double produtoEscalar(Vetor a, Vetor b) {

        verificarDimensao(a, b);

        double resultado = 0;

        for (int i = 0; i < a.dimensao(); i++) {
            resultado += a.get(i) * b.get(i);
        }

        return resultado;
    }

    public double modulo(Vetor vetor) {

        double soma = 0;

        for (int i = 0; i < vetor.dimensao(); i++) {
            soma += vetor.get(i) * vetor.get(i);
        }

        return Math.sqrt(soma);
    }

    public Vetor produtoVetorial(Vetor a, Vetor b) {

        if (a.dimensao() != DIMENSAO_PRODUTO_VETORIAL
                || b.dimensao() != DIMENSAO_PRODUTO_VETORIAL) {
            throw new IllegalArgumentException(
                "Produto vetorial exige vetores de dimensão "
                + DIMENSAO_PRODUTO_VETORIAL + "."
            );
        }

        double x = a.get(1) * b.get(2)
                - a.get(2) * b.get(1);

        double y = a.get(2) * b.get(0)
                - a.get(0) * b.get(2);

        double z = a.get(0) * b.get(1)
                - a.get(1) * b.get(0);

        return new Vetor(new double[]{x, y, z});
    }

    private void verificarDimensao(Vetor a, Vetor b) {

        if (a.dimensao() != b.dimensao()) {
            throw new IllegalArgumentException(
                "Os vetores devem possuir a mesma dimensão."
            );
        }
    }
}