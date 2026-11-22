package api;

import java.util.ArrayList;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Leitor e escritor de JSON mínimo, sem dependências externas.
 * Objetos viram {@code Map<String, Object>}, arrays viram {@code List<Object>},
 * números viram {@code Double}.
 */
public final class Json {

    /** Bem acima do que a API usa (objeto → lista de vetores → vetor = 3 níveis). */
    private static final int PROFUNDIDADE_MAXIMA = 32;

    private final String texto;
    private int posicao;
    private int profundidade;

    private Json(String texto) {
        this.texto = texto;
    }

    public static Object ler(String texto) {
        Json leitor = new Json(texto);
        leitor.pularEspacos();
        Object valor = leitor.lerValor();
        leitor.pularEspacos();
        if (leitor.posicao != texto.length()) {
            throw leitor.erro("conteúdo inesperado após o fim do JSON");
        }
        return valor;
    }

    public static String escrever(Object valor) {
        StringBuilder saida = new StringBuilder();
        escrever(valor, saida);
        return saida.toString();
    }

    // ---------- escrita ----------

    private static void escrever(Object valor, StringBuilder saida) {
        if (valor == null) {
            saida.append("null");
        } else if (valor instanceof String texto) {
            escreverTexto(texto, saida);
        } else if (valor instanceof Double numero) {
            escreverNumero(numero, saida);
        } else if (valor instanceof Number || valor instanceof Boolean) {
            saida.append(valor);
        } else if (valor instanceof Map<?, ?> mapa) {
            saida.append('{');
            Iterator<? extends Map.Entry<?, ?>> it = mapa.entrySet().iterator();
            while (it.hasNext()) {
                Map.Entry<?, ?> entrada = it.next();
                escreverTexto(String.valueOf(entrada.getKey()), saida);
                saida.append(':');
                escrever(entrada.getValue(), saida);
                if (it.hasNext()) {
                    saida.append(',');
                }
            }
            saida.append('}');
        } else if (valor instanceof Iterable<?> lista) {
            saida.append('[');
            Iterator<?> it = lista.iterator();
            while (it.hasNext()) {
                escrever(it.next(), saida);
                if (it.hasNext()) {
                    saida.append(',');
                }
            }
            saida.append(']');
        } else if (valor instanceof double[] numeros) {
            List<Double> lista = new ArrayList<>();
            for (double numero : numeros) {
                lista.add(numero);
            }
            escrever(lista, saida);
        } else {
            throw new IllegalArgumentException("Tipo não suportado em JSON: " + valor.getClass());
        }
    }

    private static void escreverNumero(double numero, StringBuilder saida) {
        if (Double.isNaN(numero) || Double.isInfinite(numero)) {
            saida.append("null");
        } else if (numero == Math.rint(numero) && Math.abs(numero) < 1e15) {
            saida.append((long) numero);
        } else {
            saida.append(numero);
        }
    }

    private static void escreverTexto(String texto, StringBuilder saida) {
        saida.append('"');
        for (char c : texto.toCharArray()) {
            switch (c) {
                case '"' -> saida.append("\\\"");
                case '\\' -> saida.append("\\\\");
                case '\n' -> saida.append("\\n");
                case '\r' -> saida.append("\\r");
                case '\t' -> saida.append("\\t");
                default -> {
                    if (c < 0x20) {
                        saida.append(String.format("\\u%04x", (int) c));
                    } else {
                        saida.append(c);
                    }
                }
            }
        }
        saida.append('"');
    }

    // ---------- leitura ----------

    private Object lerValor() {
        if (posicao >= texto.length()) {
            throw erro("fim inesperado");
        }
        char c = texto.charAt(posicao);
        return switch (c) {
            case '{', '[' -> lerAninhado(c);
            case '"' -> lerTexto();
            case 't' -> lerLiteral("true", Boolean.TRUE);
            case 'f' -> lerLiteral("false", Boolean.FALSE);
            case 'n' -> lerLiteral("null", null);
            default -> lerNumero();
        };
    }

    /**
     * Objeto ou lista, com limite de profundidade: sem ele, "[[[[…" com milhares de
     * níveis estoura a pilha (StackOverflowError) e a requisição fica sem resposta.
     */
    private Object lerAninhado(char abertura) {
        if (++profundidade > PROFUNDIDADE_MAXIMA) {
            throw erro("aninhamento acima de " + PROFUNDIDADE_MAXIMA + " níveis");
        }
        Object valor = abertura == '{' ? lerObjeto() : lerLista();
        profundidade--;
        return valor;
    }

    private Map<String, Object> lerObjeto() {
        Map<String, Object> objeto = new LinkedHashMap<>();
        esperar('{');
        pularEspacos();
        if (consumir('}')) {
            return objeto;
        }
        do {
            pularEspacos();
            String chave = lerTexto();
            pularEspacos();
            esperar(':');
            pularEspacos();
            objeto.put(chave, lerValor());
            pularEspacos();
        } while (consumir(','));
        esperar('}');
        return objeto;
    }

    private List<Object> lerLista() {
        List<Object> lista = new ArrayList<>();
        esperar('[');
        pularEspacos();
        if (consumir(']')) {
            return lista;
        }
        do {
            pularEspacos();
            lista.add(lerValor());
            pularEspacos();
        } while (consumir(','));
        esperar(']');
        return lista;
    }

    private String lerTexto() {
        esperar('"');
        StringBuilder saida = new StringBuilder();
        while (posicao < texto.length()) {
            char c = texto.charAt(posicao++);
            if (c == '"') {
                return saida.toString();
            }
            if (c != '\\') {
                saida.append(c);
                continue;
            }
            if (posicao >= texto.length()) {
                break;
            }
            char escape = texto.charAt(posicao++);
            switch (escape) {
                case 'n' -> saida.append('\n');
                case 'r' -> saida.append('\r');
                case 't' -> saida.append('\t');
                case 'b' -> saida.append('\b');
                case 'f' -> saida.append('\f');
                case 'u' -> {
                    if (posicao + 4 > texto.length()) {
                        throw erro("escape unicode incompleto");
                    }
                    saida.append((char) Integer.parseInt(texto.substring(posicao, posicao + 4), 16));
                    posicao += 4;
                }
                default -> saida.append(escape);
            }
        }
        throw erro("texto sem aspas de fechamento");
    }

    private Double lerNumero() {
        int inicio = posicao;
        while (posicao < texto.length() && "+-0123456789.eE".indexOf(texto.charAt(posicao)) >= 0) {
            posicao++;
        }
        if (inicio == posicao) {
            throw erro("valor inválido");
        }
        try {
            return Double.parseDouble(texto.substring(inicio, posicao));
        } catch (NumberFormatException e) {
            throw erro("número inválido");
        }
    }

    private Object lerLiteral(String literal, Object valor) {
        if (!texto.startsWith(literal, posicao)) {
            throw erro("valor inválido");
        }
        posicao += literal.length();
        return valor;
    }

    private void pularEspacos() {
        while (posicao < texto.length() && Character.isWhitespace(texto.charAt(posicao))) {
            posicao++;
        }
    }

    private boolean consumir(char esperado) {
        if (posicao < texto.length() && texto.charAt(posicao) == esperado) {
            posicao++;
            return true;
        }
        return false;
    }

    private void esperar(char esperado) {
        if (!consumir(esperado)) {
            throw erro("esperava '" + esperado + "'");
        }
    }

    private IllegalArgumentException erro(String mensagem) {
        return new IllegalArgumentException("JSON inválido na posição " + posicao + ": " + mensagem);
    }
}
