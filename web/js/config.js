// Configuração do frontend. Regras de negócio (operações, dimensões, exemplo)
// vêm da API em /api/catalogo; aqui ficam só ajustes de comportamento da interface.

export const API = Object.freeze({
  base: '/api',
  rotas: {
    catalogo: '/catalogo',
    operacao: (id) => `/operacoes/${encodeURIComponent(id)}`,
  },
});

/** Bibliotecas carregadas sob demanda (as que a tela precisa de cara ficam em index.html). */
export const BIBLIOTECAS = Object.freeze({
  plotly: 'https://cdn.jsdelivr.net/npm/plotly.js-dist-min@2.35.2/plotly.min.js',
});

export const INTERFACE = Object.freeze({
  /** Espera após a última digitação antes de recalcular (ms). */
  atrasoRecalculo: 250,
  /** Pausa na digitação antes de um cálculo entrar no histórico (ms). */
  atrasoHistorico: 1200,
  /** Quantidade de cálculos guardados no histórico. */
  limiteHistorico: 8,
  /** Casas decimais exibidas nos números formatados. */
  casasDecimais: 4,
  /** A partir deste valor absoluto os números aparecem em notação científica (igual ao Java). */
  limiteNotacaoCientifica: 1e15,
  /** Por quanto tempo o aviso "Desfazer" fica na tela depois de uma ação que apaga dados (ms). */
  duracaoDesfazer: 8000,
  /** Acima disso, o aviso de componentes descartados diz só quantos foram. */
  maximoListado: 4,
  /** Menor fração do tamanho da resposta antes de ela passar a rolar na horizontal. */
  escalaMinimaResposta: 0.6,
  /** Pausa na digitação antes de o leitor de tela anunciar a nova resposta (ms). */
  atrasoAnuncio: 900,
  locale: 'pt-BR',
});

export const ARMAZENAMENTO = Object.freeze({
  // A chave do tema também é lida por js/tema-inicial.js.
  tema: 'calculadora-vetorial:tema',
  historico: 'calculadora-vetorial:historico',
  sessao: 'calculadora-vetorial:sessao',
});

export const TEMAS = Object.freeze({
  /** Ordem em que o botão de tema percorre as escolhas. */
  ciclo: ['sistema', 'claro', 'escuro'],
  padrao: 'sistema',
  rotulos: { sistema: 'segue o sistema', claro: 'claro', escuro: 'escuro' },
});

/** Nomes dos tokens CSS usados pelo gráfico (os valores ficam em css/tokens.css). */
export const TOKENS_GRAFICO = Object.freeze({
  vetor: (indice) => `--vetor-${indice}`,
  resultado: '--resultado',
  marcaTexto: '--marca-texto-forte',
  opacidadeGrifo: '--opacidade-grifo-grafico',
  fundo: '--papel-grafico',
  grade: '--grade',
  gradeForte: '--grade-forte',
  tinta: '--tinta',
  tintaSuave: '--tinta-suave',
  fonte: '--fonte-ui',
});

export const GRAFICO = Object.freeze({
  /** Dimensões que podem ser desenhadas como setas. */
  dimensoesDesenhaveis: [2, 3],
  /** Folga ao redor dos vetores, em unidades do gráfico. */
  margemEixos: 1,
  /** Tamanho da ponta da seta 3D em relação ao maior vetor. */
  proporcaoPonta3d: 0.07,
  /** Quantidade aproximada de divisões da grade (normal e em telas estreitas). */
  divisoesGrade: 10,
  divisoesGradeCompacta: 5,
  /** Largura abaixo da qual o gráfico usa menos marcações nos eixos. */
  consultaCompacta: '(max-width: 30rem)',
  // Olhando de lado (x à direita, y em profundidade, z para cima): vetores com os três
  // componentes positivos ficam atravessados na tela, não apontando para a câmera.
  olhoCamera3d: { x: 0.82, y: -1.55, z: 0.75 },
  /** Traço da projeção de um componente (igual no 2D e no 3D). */
  projecao: { traco: 'dash', largura: 2.5 },
  tamanhoPonta2d: 22,
  /** Nas barras (n > 3) a faixa grifada cobre a coluna inteira, então fica mais suave. */
  fatorGrifoBarras: 0.6,
  /** Tempo do vetor "se desenhando" no 2D; mesmo tempo do grifo (--duracao-grifo). */
  duracaoDesenho: 520,
  consultaMovimentoReduzido: '(prefers-reduced-motion: reduce)',
  /** Toque com a página rolando: o gráfico fica parado até a pessoa pedir para explorá-lo. */
  consultaToqueComRolagem: '(pointer: coarse) and (max-width: 75rem)',
  /** Layout de três colunas fixas (a página não rola): só aqui a roda do mouse dá zoom. */
  consultaColunasFixas: '(min-width: 75.01rem)',
  espessuraVetor: 5,
  espessuraGrifo: 12,
  tracoGrifo: 3,
  nomesEixos: ['x', 'y', 'z'],
  /** Texto do gráfico (números dos eixos) e títulos dos eixos, em px: legíveis no fundo da sala. */
  tamanhoTexto: 15,
  /** Idioma registrado no Plotly para a barra de ferramentas (ver services/plotly.js). */
  locale: 'pt-br',
  tamanhoTituloEixo: 16,
  /** Construções geométricas (paralelogramo, projeção...): traço fino, para não competir com os vetores. */
  construcao: {
    traco: 'dash', tracoAuxiliar: 'dot', largura: 2, larguraSombra: 3.5, larguraFaixa: 11, opacidadeFaixa: 0.32,
    folgaReta: 1.15, raioAngulo: 0.3, passosArco: 24, ladoAnguloReto: 0.12, opacidadePlano: 0.14,
  },
  /** Navegação pelo teclado: fração da faixa por toque nas setas, fator de zoom e giro do 3D. */
  teclado: { deslocamento: 0.1, zoom: 1.25, giro: Math.PI / 18, elevacao: 0.2 },
});
