// Construções geométricas que explicam cada operação no gráfico (paralelogramo da
// soma, −b da subtração, projeção do produto escalar...). Funções puras: recebem
// os vetores e devolvem linhas e planos abstratos, que figuras.js desenha em 2D ou 3D.
//
// Cada construção devolve SEMPRE o mesmo número de linhas (vazias quando não se
// aplicam): o Plotly só anima a transição quando a quantidade de traços não muda.

import { GRAFICO } from '../config.js';
import { formatarNumero } from '../utils/numeros.js';

/**
 * @typedef {{ pontos: number[][], cor: string, traco: string, largura: number, texto?: string,
 *   posicaoTexto?: string, opacidade: number, abaixo: boolean }} Linha
 * @typedef {{ vertices: number[][], cor: string }} Plano
 * @typedef {{ linhas: Linha[], planos: Plano[] }} Construcao
 */

const VAZIA = { linhas: [], planos: [] };

/**
 * @param {string|undefined} tipo  chave vinda do catálogo (TipoConstrucao no Java)
 * @param {{ a?: number[], b?: number[], c?: number[], terceiro?: number[] }} vetores  valores já prontos
 *   (c é o resultado; terceiro é a terceira entrada, usada pelo produto misto)
 * @param {{ a: string, b: string, c: string, guia: string }} cores
 */
export function construir(tipo, vetores, cores) {
  const desenho = CONSTRUCOES[tipo];
  return desenho ? desenho(vetores, cores) : VAZIA;
}

const { construcao: estilo } = GRAFICO;

const linha = (pontos, cor, opcoes = {}) => ({
  pontos,
  cor,
  traco: opcoes.traco ?? estilo.traco,
  largura: opcoes.largura ?? estilo.largura,
  texto: opcoes.texto,
  /** Em qual ponto o texto aparece (padrão: o último). */
  indiceTexto: opcoes.indiceTexto,
  posicaoTexto: opcoes.posicaoTexto,
  opacidade: opcoes.opacidade ?? 1,
  /** Desenhada por baixo dos vetores (ex.: a sombra da projeção, que cai sobre a). */
  abaixo: opcoes.abaixo ?? false,
});

const CONSTRUCOES = {
  /** b transladado até a ponta de a, e a até a ponta de b: o paralelogramo. */
  paralelogramo({ a, b }, cores) {
    if (!a || !b) return { linhas: [linha([], cores.b), linha([], cores.a)], planos: [] };
    const soma = somar(a, b);
    return {
      linhas: [linha([a, soma], cores.b), linha([b, soma], cores.a)],
      planos: [],
    };
  },

  /** −b, o mesmo −b na ponta de a, e c ligando a ponta de b à ponta de a. */
  diferenca({ a, b }, cores) {
    if (!a || !b) {
      return { linhas: [linha([], cores.b), linha([], cores.b), linha([], cores.c)], planos: [] };
    }
    const menosB = escalar(b, -1);
    return {
      linhas: [
        linha([origem(b), menosB], cores.b, { traco: estilo.tracoAuxiliar, texto: '−b' }),
        linha([a, somar(a, menosB)], cores.b),
        linha([b, a], cores.c),
      ],
      planos: [],
    };
  },

  /** A reta de a: k·a cai sempre sobre ela. */
  escala({ a, c }, cores) {
    if (!a || norma(a) === 0) return { linhas: [linha([], cores.guia)], planos: [] };
    const alcance = Math.max(norma(a), c ? norma(c) : 0) * estilo.folgaReta;
    const direcao = escalar(a, 1 / norma(a));
    return {
      linhas: [linha([escalar(direcao, -alcance), escalar(direcao, alcance)], cores.guia, { traco: estilo.tracoAuxiliar })],
      planos: [],
    };
  },

  /** A sombra de b sobre a, a queda perpendicular e o ângulo θ entre os dois. */
  projecao({ a, b }, cores) {
    const vazias = { linhas: [linha([], cores.b), linha([], cores.b), linha([], cores.guia)], planos: [] };
    if (!a || !b || norma(a) === 0 || norma(b) === 0) return vazias;
    const p = escalar(a, produtoEscalar(a, b) / produtoEscalar(a, a));
    return {
      linhas: [
        linha([origem(a), p], cores.b, {
          traco: 'solid', largura: estilo.larguraFaixa, opacidade: estilo.opacidadeFaixa,
          abaixo: true,
        }),
        // "proj" no meio da queda, longe das setas de a e de b, que ficam nas pontas.
        linha([b, pontoMedio(b, p), p], cores.b, { texto: 'proj', indiceTexto: 1, posicaoTexto: paraFora(pontoMedio(b, p)) }),
        arcoDoAngulo(a, b, cores.guia),
      ],
      planos: [],
    };
  },

  /** Os catetos formados pelos componentes: o módulo é a hipotenusa. */
  catetos({ a }, cores) {
    if (!a) return { linhas: [linha([], cores.guia)], planos: [] };
    const caminho = [origem(a)];
    for (let i = 0; i < a.length; i++) {
      caminho.push(a.map((valor, j) => (j <= i ? valor : 0)));
    }
    return { linhas: [linha(caminho, cores.guia)], planos: [] };
  },

  /** O paralelepípedo de a, b e o terceiro vetor (volume = |[a, b, c]|), com a base de a e b sombreada. */
  paralelepipedo({ a, b, terceiro }, cores) {
    if (!a || !b || !terceiro || a.length !== 3) {
      return { linhas: Array.from({ length: 9 }, () => linha([], cores.guia)), planos: [] };
    }
    return {
      linhas: arestasDoParalelepipedo(a, b, terceiro).map((pontos) => linha(pontos, cores.guia)),
      planos: [{ vertices: [origem(a), a, somar(a, b), b], cor: cores.guia }],
    };
  },

  /** O plano de a e b (área = |c|) e o ângulo reto entre c e esse plano. */
  perpendicular({ a, b, c }, cores) {
    const vazias = { linhas: [linha([], cores.guia), linha([], cores.guia)], planos: [] };
    if (!a || !b || a.length !== 3) return vazias;
    const soma = somar(a, b);
    const contorno = linha([a, soma, b], cores.guia);
    if (!c || norma(c) === 0 || norma(a) === 0) {
      return { linhas: [contorno, linha([], cores.guia)], planos: [{ vertices: [origem(a), a, soma, b], cor: cores.guia }] };
    }
    const lado = Math.min(norma(a), norma(c)) * estilo.ladoAnguloReto;
    const ua = escalar(a, lado / norma(a));
    const uc = escalar(c, lado / norma(c));
    return {
      linhas: [contorno, linha([ua, somar(ua, uc), uc], cores.guia, { traco: 'solid', largura: estilo.larguraSombra })],
      planos: [{ vertices: [origem(a), a, soma, b], cor: cores.guia }],
    };
  },
};

/** As 9 arestas do paralelepípedo que não são os próprios vetores a, b e o terceiro. */
function arestasDoParalelepipedo(a, b, w) {
  const ab = somar(a, b);
  const aw = somar(a, w);
  const bw = somar(b, w);
  const abw = somar(ab, w);
  return [[a, ab], [a, aw], [b, ab], [b, bw], [w, aw], [w, bw], [ab, abw], [aw, abw], [bw, abw]];
}

/** Arco entre a e b, no plano dos dois, com o valor de θ em graus. */
function arcoDoAngulo(a, b, cor) {
  const ua = escalar(a, 1 / norma(a));
  const perpendicular = somar(b, escalar(ua, -produtoEscalar(b, ua)));
  if (norma(perpendicular) < 1e-9) return linha([], cor); // colineares: não há ângulo para desenhar
  const uw = escalar(perpendicular, 1 / norma(perpendicular));
  const theta = Math.acos(Math.max(-1, Math.min(1, produtoEscalar(a, b) / (norma(a) * norma(b)))));
  const raio = Math.min(norma(a), norma(b)) * estilo.raioAngulo;
  const pontos = Array.from({ length: estilo.passosArco + 1 }, (_, i) => {
    const t = (theta * i) / estilo.passosArco;
    return somar(escalar(ua, raio * Math.cos(t)), escalar(uw, raio * Math.sin(t)));
  });
  // O valor fica no meio do arco, empurrado para fora: nas pontas ele cairia sobre a ou b.
  const meio = Math.floor(estilo.passosArco / 2);
  return linha(pontos, cor, {
    traco: 'solid',
    texto: `θ ≈ ${formatarNumero(Math.round((theta * 1800) / Math.PI) / 10)}°`,
    indiceTexto: meio,
    posicaoTexto: paraFora(pontos[meio]),
  });
}

// ---------- álgebra mínima ----------

const origem = (v) => v.map(() => 0);
const somar = (u, v) => u.map((valor, i) => valor + v[i]);
const escalar = (v, k) => v.map((valor) => valor * k);
const produtoEscalar = (u, v) => u.reduce((total, valor, i) => total + valor * v[i], 0);
const norma = (v) => Math.hypot(...v);
const pontoMedio = (u, v) => escalar(somar(u, v), 0.5);

/** Posição do texto que o afasta da origem (pelo sinal das duas primeiras coordenadas). */
const paraFora = (ponto) => `${ponto[1] >= 0 ? 'top' : 'bottom'} ${ponto[0] >= 0 ? 'right' : 'left'}`;
