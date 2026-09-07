package model;
public class Vetor {

    private double[] valores;

    public Vetor(double[] valores) {
        if (valores == null || valores.length == 0) {
            throw new IllegalArgumentException(
                "O vetor não pode ser vazio."
            );
        }

        this.valores = valores.clone();
    }

    public int dimensao() {
        return valores.length;
    }

    public double get(int indice) {
        return valores[indice];
    }

    public double[] getValores() {
        return valores.clone();
    }

    @Override
    public String toString() {
        StringBuilder resultado = new StringBuilder("(");

        for (int i = 0; i < valores.length; i++) {
            resultado.append(valores[i]);

            if (i < valores.length - 1) {
                resultado.append(", ");
            }
        }

        resultado.append(")");

        return resultado.toString();
    }
}