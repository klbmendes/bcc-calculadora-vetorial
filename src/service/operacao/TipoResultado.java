package service.operacao;

public enum TipoResultado {
    VETOR,
    ESCALAR;

    public String chave() {
        return name().toLowerCase();
    }
}
