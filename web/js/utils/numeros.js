import { INTERFACE } from '../config.js';

const formatador = new Intl.NumberFormat(INTERFACE.locale, {
  maximumFractionDigits: INTERFACE.casasDecimais,
});
const formatadorCientifico = new Intl.NumberFormat(INTERFACE.locale, {
  notation: 'scientific',
  maximumFractionDigits: INTERFACE.casasDecimais,
});

/**
 * Decimal com sinal e expoente opcionais. Number() sozinho aceitaria "0x10", "0b11"
 * e "Infinity", que o campo mostraria como digitados mas a conta leria como outro valor.
 */
const DECIMAL = /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;

/** Converte o texto digitado em número. Aceita vírgula ou ponto decimal e o menos tipográfico (−). */
export function lerNumero(texto) {
  const normalizado = String(texto ?? '')
    .replace(/\s/g, '')
    .replace(/[−–]/g, '-')
    .replace(',', '.');
  if (!DECIMAL.test(normalizado)) {
    return null;
  }
  const numero = Number(normalizado);
  return Number.isFinite(numero) ? numero : null;
}

/** Formata um número para exibição (pt-BR), sem "-0"; valores enormes em notação científica. */
export function formatarNumero(numero) {
  if (Math.abs(numero) >= INTERFACE.limiteNotacaoCientifica) {
    return formatadorCientifico.format(numero);
  }
  return formatador.format(Object.is(numero, -0) ? 0 : numero);
}

/** Troca o sinal do texto de um campo, sem mexer no resto do que foi digitado. */
export function alternarSinal(texto) {
  const valor = String(texto ?? '').trim();
  return /^[-−]/.test(valor) ? valor.slice(1) : `-${valor}`;
}

/** Converte um número de volta para o texto de um campo editável. */
export function numeroParaCampo(numero) {
  return formatarNumero(numero).replace(/\./g, '');
}

/** Tupla em LaTeX com vírgula decimal e ponto e vírgula entre componentes. */
export function latexTupla(valores) {
  const componentes = valores.map(latexNumero);
  return `\\left(${componentes.join(';\\ ')}\\right)`;
}

/** Número em LaTeX: vírgula decimal e, se for enorme, "× 10^n" no lugar do "E". */
function latexNumero(valor) {
  const [mantissa, expoente] = formatarNumero(valor).split('E');
  const texto = mantissa.replace(',', '{,}');
  return expoente === undefined ? texto : `${texto} \\times 10^{${expoente}}`;
}

const DIGITOS_SOBRESCRITOS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const DIGITOS_SUBSCRITOS = '₀₁₂₃₄₅₆₇₈₉';

/** Expoente em texto puro, para onde não cabe KaTeX (como um <option>): 3 → ³. */
export function sobrescrito(numero) {
  return String(numero).replace(/\d/g, (digito) => DIGITOS_SOBRESCRITOS[digito]);
}

/** Índice em texto puro, para avisos em texto (como "a₃"): 3 → ₃. */
export function subscrito(numero) {
  return String(numero).replace(/\d/g, (digito) => DIGITOS_SUBSCRITOS[digito]);
}

export function formatarTupla(valores) {
  return `(${valores.map(formatarNumero).join('; ')})`;
}

/**
 * Divide um vetor colado de uma vez: "(2; 3; 1)", "2, 3, 1", "2 3 1" ou colunas do Excel.
 * Com ";" ou ", " (vírgula seguida de espaço) separa por eles; senão, por espaços.
 * A vírgula sem espaço continua sendo a decimal ("2,5").
 */
export function dividirVetor(texto) {
  const limpo = String(texto ?? '').trim().replace(/^[([{]\s*|\s*[)\]}]$/g, '');
  if (limpo.includes(';')) return limpo.split(';').map((parte) => parte.trim()).filter(Boolean);
  if (/,\s/.test(limpo)) return limpo.split(/,\s+/).map((parte) => parte.trim()).filter(Boolean);
  return limpo.split(/\s+/).filter(Boolean);
}
