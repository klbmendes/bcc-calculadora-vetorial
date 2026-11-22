package service.operacao;

/**
 * Um passo da resolução.
 *
 * @param descricao  texto curto explicando o passo
 * @param latex      a conta do passo em LaTeX
 * @param componente índice (base 0) do componente a que o passo se refere,
 *                   ou null quando o passo envolve o vetor inteiro
 */
public record Passo(String descricao, String latex, Integer componente) {

    public static Passo doComponente(int componente, String descricao, String latex) {
        return new Passo(descricao, latex, componente);
    }

    public static Passo geral(String descricao, String latex) {
        return new Passo(descricao, latex, null);
    }
}
