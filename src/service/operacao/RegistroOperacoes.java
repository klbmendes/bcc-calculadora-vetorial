package service.operacao;

import java.util.Collection;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import service.CalculadoraVetorial;

/**
 * Catálogo das operações disponíveis. Para adicionar uma operação basta
 * registrá-la aqui: a API e a interface passam a exibi-la automaticamente.
 */
public class RegistroOperacoes {

    private final Map<String, Operacao> operacoes = new LinkedHashMap<>();

    public RegistroOperacoes(List<Operacao> operacoes) {
        operacoes.forEach(this::registrar);
    }

    public static RegistroOperacoes padrao(CalculadoraVetorial calculadora) {
        return new RegistroOperacoes(List.of(
                new OperacaoSoma(calculadora),
                new OperacaoSubtracao(calculadora),
                new OperacaoMultiplicacaoEscalar(calculadora),
                new OperacaoProdutoEscalar(calculadora),
                new OperacaoModulo(calculadora),
                new OperacaoProdutoVetorial(calculadora),
                new OperacaoProdutoMisto(calculadora)
        ));
    }

    private void registrar(Operacao operacao) {
        if (operacoes.putIfAbsent(operacao.id(), operacao) != null) {
            throw new IllegalStateException("Operação duplicada: " + operacao.id());
        }
    }

    public Collection<Operacao> todas() {
        return operacoes.values();
    }

    public Optional<Operacao> buscar(String id) {
        return Optional.ofNullable(operacoes.get(id));
    }
}
