import model.Vetor;
import service.CalculadoraVetorial;

public class App {
    public static void main(String[] args) throws Exception {
 // Criando os vetores
        Vetor vetorA = new Vetor(new double[]{2, 3, 1});
        Vetor vetorB = new Vetor(new double[]{4, 1, 2});

        // Criando a calculadora
        CalculadoraVetorial calculadora = new CalculadoraVetorial();

        // Testando soma
        Vetor soma = calculadora.somar(vetorA, vetorB);

        // Testando subtração
        Vetor subtracao = calculadora.subtrair(vetorA, vetorB);

        // Testando multiplicação por escalar
        Vetor multiplicacao = calculadora.multiplicar(vetorA, 2);

        // Testando produto escalar
        double produtoEscalar =
                calculadora.produtoEscalar(vetorA, vetorB);

        // Testando módulo
        double modulo =
                calculadora.modulo(vetorA);

        // Testando produto vetorial
        Vetor produtoVetorial =
                calculadora.produtoVetorial(vetorA, vetorB);

        // Exibindo os resultados
        System.out.println("Vetor A: " + vetorA);
        System.out.println("Vetor B: " + vetorB);

        System.out.println("\n--- RESULTADOS ---");

        System.out.println("A + B = " + soma);
        System.out.println("A - B = " + subtracao);
        System.out.println("2 * A = " + multiplicacao);
        System.out.println("A · B = " + produtoEscalar);
        System.out.println("|A| = " + modulo);
        System.out.println("A × B = " + produtoVetorial);
    }
    
}
