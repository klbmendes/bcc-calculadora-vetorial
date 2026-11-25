// Montagem das figuras do Plotly a partir das séries de vetores.
// Funções puras: recebem dados e cores já resolvidas, devolvem { data, layout }.

import { GRAFICO } from '../config.js';
import { formatarNumero, formatarTupla } from '../utils/numeros.js';
import { construir } from './construcoes.js';

/**
 * @typedef {{ id: string, rotulo: string, valores: number[], cor: string }} Serie
 * @typedef {{ componente: number|null, ids: string[] }} Destaque
 */

export function construirFigura({
  series, destaque, cores, dimensao, revisaoVista, construcao, compacto = false, animar = false,
}) {
  if (dimensao === 2 || dimensao === 3) {
    const geometria = construcaoDasSeries(construcao, series, cores);
    return dimensao === 2
      ? figura2d(series, destaque, cores, revisaoVista, compacto, animar, geometria)
      : figura3d(series, destaque, cores, revisaoVista, compacto, geometria);
  }
  return figuraComponentes(series, destaque, cores, dimensao, revisaoVista);
}

// ---------- 2D ----------

function figura2d(series, destaque, cores, revisaoVista, compacto, animar, geometria) {
  const limites = limitesDosEixos([...series, ...pontosDaConstrucao(geometria)], 2);
  const passo = passoDaGrade(maiorExtensao(limites), compacto);
  const data = [];

  for (const serie of seriesDestacadas(series, destaque)) {
    data.push(...grifoNoEixo2d(serie, destaque.componente, cores));
  }
  data.push(...geometria.linhas.filter((l) => l.abaixo).map((l) => traco2d(l, cores)));

  // Seta, ponta e rótulo num único traço: assim o Plotly anima o vetor inteiro
  // (da origem até a ponta) quando os valores mudam.
  for (const serie of series) {
    const [x, y] = serie.valores;
    const nulo = x === 0 && y === 0;
    data.push({
      type: 'scatter',
      mode: 'lines+markers+text',
      x: [0, x],
      y: [0, y],
      line: { color: serie.cor, width: GRAFICO.espessuraVetor },
      marker: {
        symbol: ['circle', 'arrow'],
        size: [0, nulo ? 0 : GRAFICO.tamanhoPonta2d],
        angleref: 'previous',
        color: serie.cor,
        line: { color: serie.cor, width: 1 },
        opacity: 1,
      },
      text: ['', nulo ? '' : `<b>${serie.rotulo}</b>`],
      textposition: `${y >= 0 ? 'top' : 'bottom'} ${x >= 0 ? 'right' : 'left'}`,
      textfont: { color: serie.cor, size: 17, family: cores.fonte },
      hovertemplate: `${serie.rotulo} = ${formatarTupla(serie.valores)}<extra></extra>`,
    });
  }

  // A construção vem depois dos vetores: os índices dos vetores não mudam e a animação continua.
  data.push(...geometria.linhas.filter((l) => !l.abaixo).map((l) => traco2d(l, cores)));

  const eixo = (nome, indice) => ({
    range: limites[indice],
    dtick: passo,
    gridcolor: cores.gradeForte,
    minor: { dtick: passo / 2, gridcolor: cores.grade, showgrid: true },
    zerolinecolor: cores.tintaSuave,
    zerolinewidth: 1.5,
    showline: false,
    ticks: '',
    title: { text: nome, font: { size: GRAFICO.tamanhoTituloEixo, color: cores.tintaSuave } },
    tickfont: { color: cores.tintaSuave },
    fixedrange: false,
  });

  // Setas na ponta dos eixos, como no caderno: presas à borda do desenho e à linha do zero.
  const setasDosEixos = [
    { x: 1, xref: 'paper', y: 0, yref: 'y', ax: -18, ay: 0 },
    { x: 0, xref: 'x', y: 1, yref: 'paper', ax: 0, ay: 18 },
  ].map((seta) => ({
    ...seta, text: '', showarrow: true, arrowhead: 2, arrowsize: 1.1, arrowwidth: 1.5, arrowcolor: cores.tintaSuave,
  }));

  return {
    data,
    layout: {
      ...layoutBase(cores, revisaoVista),
      annotations: setasDosEixos,
      xaxis: eixo(GRAFICO.nomesEixos[0], 0),
      yaxis: { ...eixo(GRAFICO.nomesEixos[1], 1), scaleanchor: 'x', scaleratio: 1 },
      dragmode: 'pan',
      transition: { duration: animar ? GRAFICO.duracaoDesenho : 0, easing: 'cubic-out' },
    },
  };
}

function grifoNoEixo2d(serie, componente, cores) {
  if (componente == null || componente > 1) {
    return [];
  }
  const ponta = serie.valores.slice(0, 2);
  const projecao = ponta.map((valor, indice) => (indice === componente ? valor : 0));
  return [
    {
      type: 'scatter', mode: 'lines', hoverinfo: 'skip',
      x: [0, projecao[0]], y: [0, projecao[1]],
      line: { color: cores.marcaTexto, width: GRAFICO.espessuraGrifo },
      opacity: cores.opacidadeGrifo,
    },
    {
      // Traço sólido no meio da faixa: o grifo continua nítido mesmo com a faixa suave.
      type: 'scatter', mode: 'lines', hoverinfo: 'skip',
      x: [0, projecao[0]], y: [0, projecao[1]],
      line: { color: cores.marcaTexto, width: GRAFICO.tracoGrifo },
    },
    {
      type: 'scatter', mode: 'lines', hoverinfo: 'skip',
      x: [ponta[0], projecao[0]], y: [ponta[1], projecao[1]],
      line: { color: serie.cor, width: GRAFICO.projecao.largura, dash: GRAFICO.projecao.traco },
    },
  ];
}

// ---------- 3D ----------

function figura3d(series, destaque, cores, revisaoVista, compacto, geometria) {
  const limites = limitesDosEixos([...series, ...pontosDaConstrucao(geometria)], 3);
  const extensoes = limites.map(([minimo, maximo]) => maximo - minimo);
  const maior = Math.max(...extensoes);
  const passo = passoDaGrade(maior, compacto);
  const data = [];

  // Referência que a caixa sozinha não dá, como no livro: o chão quadriculado em z = 0,
  // os três eixos saindo da origem com os números ao longo deles e, para cada vetor,
  // a sombra no chão com a altura pontilhada até a ponta.
  data.push(...chaoQuadriculado(limites, passo, cores), ...eixosPelaOrigem(limites, maior, passo, cores));
  for (const serie of series) data.push(...sombraNoChao(serie, cores));

  for (const serie of seriesDestacadas(series, destaque)) {
    data.push(...grifoNoEixo3d(serie, destaque.componente, cores));
  }
  data.push(...geometria.linhas.filter((l) => l.abaixo).map((l) => traco3d(l, cores)));

  for (const serie of series) {
    const [x, y, z] = serie.valores;
    const norma = Math.hypot(x, y, z);
    data.push({
      type: 'scatter3d',
      mode: 'lines',
      x: [0, x], y: [0, y], z: [0, z],
      line: { color: serie.cor, width: GRAFICO.espessuraVetor + 2 },
      hovertemplate: `${serie.rotulo} = ${formatarTupla(serie.valores)}<extra></extra>`,
    });
    if (norma > 0) {
      data.push(
        {
          type: 'cone',
          x: [x], y: [y], z: [z],
          u: [x / norma], v: [y / norma], w: [z / norma],
          anchor: 'tip', sizemode: 'absolute', sizeref: maior * GRAFICO.proporcaoPonta3d,
          colorscale: [[0, serie.cor], [1, serie.cor]], showscale: false, hoverinfo: 'skip',
        },
        {
          type: 'scatter3d', mode: 'text', hoverinfo: 'skip',
          x: [x * 1.12], y: [y * 1.12], z: [z * 1.12],
          // No espaço a ponta diz as coordenadas: ler (6; 4; 3) numa perspectiva é difícil.
          text: [`<b>${serie.rotulo}</b> ${formatarTupla(serie.valores)}`],
          textfont: { color: serie.cor, size: 17, family: cores.fonte },
        },
      );
    }
  }

  data.push(...geometria.planos.map((plano) => plano3d(plano)));
  data.push(...geometria.linhas.filter((l) => !l.abaixo).map((l) => traco3d(l, cores)));

  // A caixa some (sem paredes, grade nem números nas bordas): a referência é o chão
  // quadriculado e os eixos pela origem, com nome e números neles mesmos.
  const eixo = (indice) => ({
    range: limites[indice],
    showgrid: false,
    zeroline: false,
    showbackground: false,
    showticklabels: false,
    title: { text: '' },
    showspikes: false,
  });

  return {
    data,
    layout: {
      ...layoutBase(cores, revisaoVista),
      // Folga no topo para a última marcação do eixo z não ser cortada.
      margin: { l: 0, r: 0, t: 32, b: 0 },
      scene: {
        xaxis: eixo(0),
        yaxis: eixo(1),
        zaxis: eixo(2),
        // Escala igual nos três eixos: cada lado da caixa é proporcional à sua extensão.
        aspectmode: 'manual',
        aspectratio: { x: extensoes[0] / maior, y: extensoes[1] / maior, z: extensoes[2] / maior },
        bgcolor: cores.fundo,
        camera: { eye: GRAFICO.olhoCamera3d },
        uirevision: revisaoVista,
      },
    },
  };
}

/** Múltiplos do passo dentro da faixa [minimo, maximo]. */
const marcas = (minimo, maximo, passo) => {
  const lista = [];
  for (let valor = Math.ceil(minimo / passo) * passo; valor <= maximo + 1e-9; valor += passo) lista.push(Number(valor.toFixed(10)));
  return lista;
};

/**
 * O chão do espaço: o plano xy em z = 0, levemente tingido, com o quadriculado no
 * mesmo passo dos números dos eixos. É onde caem as sombras dos vetores.
 */
function chaoQuadriculado(limites, passo, cores) {
  const [[x0, x1], [y0, y1]] = limites;
  // Uma linha por marca, num único traço: null separa os segmentos.
  const grade = { x: [], y: [], z: [] };
  for (const x of marcas(x0, x1, passo)) {
    grade.x.push(x, x, null); grade.y.push(y0, y1, null); grade.z.push(0, 0, null);
  }
  for (const y of marcas(y0, y1, passo)) {
    grade.x.push(x0, x1, null); grade.y.push(y, y, null); grade.z.push(0, 0, null);
  }
  return [
    {
      type: 'mesh3d', hoverinfo: 'skip', showscale: false,
      x: [x0, x1, x1, x0], y: [y0, y0, y1, y1], z: [0, 0, 0, 0],
      i: [0, 0], j: [1, 2], k: [2, 3],
      color: cores.gradeForte, opacity: 0.2, flatshading: true,
    },
    {
      type: 'scatter3d', mode: 'lines', hoverinfo: 'skip', ...grade,
      line: { color: cores.gradeForte, width: 1 },
    },
  ];
}

/**
 * Os eixos x, y e z como linhas pela origem, com seta e nome na ponta positiva e os
 * números ao longo de cada um (no mesmo passo do chão), como no livro.
 */
function eixosPelaOrigem(limites, maior, passo, cores) {
  const posicaoDosNumeros = ['bottom center', 'bottom center', 'middle left'];
  return GRAFICO.nomesEixos.flatMap((nome, indice) => {
    const [minimo, maximo] = limites[indice];
    const ponto = (valor) => [0, 1, 2].map((eixo) => (eixo === indice ? valor : 0));
    const [x0, y0, z0] = ponto(minimo);
    // Tudo dentro da faixa do eixo (o Plotly corta o que passa dela) e a ponta nunca
    // antes da origem, mesmo quando outro eixo é muito mais longo que este.
    const [x1, y1, z1] = ponto(Math.max(0, maximo - (maximo - minimo) * 0.08));
    const direcao = ponto(1);
    const rotulo = ponto(maximo);
    return [
      {
        type: 'scatter3d', mode: 'lines', hoverinfo: 'skip',
        x: [x0, x1], y: [y0, y1], z: [z0, z1],
        line: { color: cores.tintaSuave, width: 3 },
      },
      {
        type: 'cone', hoverinfo: 'skip', showscale: false,
        x: [x1], y: [y1], z: [z1], u: [direcao[0]], v: [direcao[1]], w: [direcao[2]],
        anchor: 'tip', sizemode: 'absolute', sizeref: maior * GRAFICO.proporcaoPonta3d * 0.6,
        colorscale: [[0, cores.tintaSuave], [1, cores.tintaSuave]],
      },
      {
        type: 'scatter3d', mode: 'text', hoverinfo: 'skip',
        x: [rotulo[0]], y: [rotulo[1]], z: [rotulo[2]],
        text: [`<i>${nome}</i>`],
        textfont: { color: cores.tinta, size: GRAFICO.tamanhoTituloEixo, family: cores.fonte },
      },
      numerosDoEixo(indice, marcas(minimo, maximo - passo / 2, passo).filter((valor) => valor !== 0), posicaoDosNumeros[indice], cores),
    ];
  });
}

/** Números de um eixo, escritos sobre ele (o 0 da origem fica de fora, para não repetir). */
function numerosDoEixo(indice, valores, posicao, cores) {
  const coordenada = (eixo) => valores.map((valor) => (eixo === indice ? valor : 0));
  return {
    type: 'scatter3d', mode: 'markers+text', hoverinfo: 'skip',
    x: coordenada(0), y: coordenada(1), z: coordenada(2),
    marker: { size: 2, color: cores.tintaSuave },
    text: valores.map(formatarNumero), textposition: posicao,
    textfont: { color: cores.tintaSuave, size: GRAFICO.tamanhoTexto - 2, family: cores.fonte },
  };
}

/**
 * Sombra do vetor no chão (da origem até (x, y, 0)) e a altura pontilhada da ponta
 * até a sombra: é o que deixa ver se o vetor sobe ou desce e quanto. Um vetor no
 * próprio chão (z = 0) ou sobre o eixo z (x = y = 0) não ganha sombra: ela
 * coincidiria com ele ou teria comprimento zero.
 */
function sombraNoChao(serie, cores) {
  const [x, y, z] = serie.valores;
  if (z === 0 || (x === 0 && y === 0)) return [];
  return [
    {
      type: 'scatter3d', mode: 'lines', hoverinfo: 'skip',
      x: [0, x], y: [0, y], z: [0, 0],
      line: { color: serie.cor, width: 2 }, opacity: 0.35,
    },
    {
      type: 'scatter3d', mode: 'lines', hoverinfo: 'skip',
      x: [x, x], y: [y, y], z: [z, 0],
      line: { color: cores.tintaSuave, width: 2, dash: 'dot' },
    },
  ];
}

function grifoNoEixo3d(serie, componente, cores) {
  if (componente == null || componente > 2) {
    return [];
  }
  const ponta = serie.valores;
  const projecao = ponta.map((valor, indice) => (indice === componente ? valor : 0));
  return [
    {
      type: 'scatter3d', mode: 'lines', hoverinfo: 'skip',
      x: [0, projecao[0]], y: [0, projecao[1]], z: [0, projecao[2]],
      line: { color: cores.marcaTexto, width: GRAFICO.espessuraGrifo + 4 },
      opacity: cores.opacidadeGrifo,
    },
    {
      type: 'scatter3d', mode: 'lines', hoverinfo: 'skip',
      x: [0, projecao[0]], y: [0, projecao[1]], z: [0, projecao[2]],
      line: { color: cores.marcaTexto, width: GRAFICO.tracoGrifo },
    },
    {
      type: 'scatter3d', mode: 'lines', hoverinfo: 'skip',
      x: [ponta[0], projecao[0]], y: [ponta[1], projecao[1]], z: [ponta[2], projecao[2]],
      line: { color: serie.cor, width: GRAFICO.projecao.largura, dash: GRAFICO.projecao.traco },
    },
  ];
}

// ---------- n > 3: barras por componente ----------

function figuraComponentes(series, destaque, cores, dimensao, revisaoVista) {
  const indices = Array.from({ length: dimensao }, (_, i) => i + 1);
  const data = series.map((serie) => ({
    type: 'bar',
    name: serie.rotulo,
    x: indices,
    y: serie.valores,
    marker: { color: serie.cor },
    hovertemplate: `${serie.rotulo}<sub>%{x}</sub> = %{customdata}<extra></extra>`,
    customdata: serie.valores.map(formatarNumero),
  }));

  const shapes = destaque.componente == null ? [] : [{
    type: 'rect', layer: 'below', xref: 'x', yref: 'paper',
    x0: destaque.componente + 0.5, x1: destaque.componente + 1.5, y0: 0, y1: 1,
    fillcolor: cores.marcaTexto, opacity: cores.opacidadeGrifo * GRAFICO.fatorGrifoBarras, line: { width: 0 },
  }, {
    // Base da coluna grifada em traço sólido, o mesmo gesto do grifo.
    type: 'line', layer: 'above', xref: 'x', yref: 'paper',
    x0: destaque.componente + 0.5, x1: destaque.componente + 1.5, y0: 0, y1: 0,
    line: { color: cores.marcaTexto, width: GRAFICO.tracoGrifo },
  }];

  return {
    data,
    layout: {
      ...layoutBase(cores, revisaoVista),
      barmode: 'group',
      bargap: 0.28,
      shapes,
      xaxis: {
        tickvals: indices,
        ticktext: indices.map(String),
        title: { text: 'componente', font: { size: GRAFICO.tamanhoTituloEixo, color: cores.tintaSuave } },
        tickfont: { color: cores.tintaSuave },
        showgrid: false,
        zeroline: false,
      },
      yaxis: {
        gridcolor: cores.grade,
        zerolinecolor: cores.tintaSuave,
        zerolinewidth: 1.5,
        tickfont: { color: cores.tintaSuave },
      },
    },
  };
}

// ---------- construção geométrica ----------

/**
 * Liga as séries (a, b, o terceiro vetor de entrada e o resultado) à construção da
 * operação escolhida. O terceiro vetor só existe no produto misto, cujo resultado é um número.
 */
function construcaoDasSeries(tipo, series, cores) {
  const pronta = (id) => series.find((serie) => serie.id === id && !serie.pendente);
  const [a, b, terceiro, c] = ['vetor-0', 'vetor-1', 'vetor-2', 'resultado'].map(pronta);
  return construir(
    tipo,
    { a: a?.valores, b: b?.valores, c: c?.valores, terceiro: terceiro?.valores },
    { a: a?.cor ?? cores.tintaSuave, b: b?.cor ?? cores.tintaSuave, c: c?.cor ?? cores.tintaSuave, guia: cores.tintaSuave },
  );
}

function pontosDaConstrucao(geometria) {
  return [...geometria.linhas.flatMap((l) => l.pontos), ...geometria.planos.flatMap((p) => p.vertices)]
    .map((valores) => ({ valores }));
}

const coordenada = (pontos, eixo) => pontos.map((p) => p[eixo]);
/** O texto vai num só ponto da linha: o indicado pela construção ou, por padrão, a ponta. */
const textoNaPonta = (l) => {
  const onde = l.indiceTexto ?? l.pontos.length - 1;
  return l.pontos.map((_, i) => (l.texto && i === onde ? l.texto : ''));
};

function traco2d(l, cores) {
  return {
    type: 'scatter', mode: l.texto ? 'lines+text' : 'lines', hoverinfo: 'skip',
    x: coordenada(l.pontos, 0), y: coordenada(l.pontos, 1),
    line: { color: l.cor, width: l.largura, dash: l.traco },
    opacity: l.opacidade,
    text: textoNaPonta(l), textposition: l.posicaoTexto ?? 'top center',
    textfont: { color: l.cor, size: GRAFICO.tamanhoTexto, family: cores.fonte },
  };
}

function traco3d(l, cores) {
  return {
    type: 'scatter3d', mode: l.texto ? 'lines+text' : 'lines', hoverinfo: 'skip',
    x: coordenada(l.pontos, 0), y: coordenada(l.pontos, 1), z: coordenada(l.pontos, 2),
    line: { color: l.cor, width: l.largura + 1, dash: l.traco },
    opacity: l.opacidade,
    text: textoNaPonta(l), textposition: l.posicaoTexto ?? 'top center',
    textfont: { color: l.cor, size: GRAFICO.tamanhoTexto, family: cores.fonte },
  };
}

function plano3d(plano) {
  const [x, y, z] = [0, 1, 2].map((eixo) => coordenada(plano.vertices, eixo));
  return {
    type: 'mesh3d', x, y, z, i: [0, 0], j: [1, 2], k: [2, 3],
    color: plano.cor, opacity: GRAFICO.construcao.opacidadePlano, flatshading: true, hoverinfo: 'skip',
  };
}

// ---------- auxiliares ----------

function layoutBase(cores, revisaoVista) {
  return {
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: cores.fundo,
    font: { family: cores.fonte, color: cores.tinta, size: GRAFICO.tamanhoTexto },
    margin: { l: 52, r: 20, t: 20, b: 48 },
    showlegend: false,
    hovermode: 'closest',
    hoverlabel: { font: { family: cores.fonte, size: 14 } },
    uirevision: revisaoVista,
  };
}

function seriesDestacadas(series, destaque) {
  return series.filter((serie) => destaque.ids.includes(serie.id));
}

/**
 * Faixa de cada eixo: sempre inclui a origem e os vetores, com uma folga.
 * Assim, vetores todos positivos ocupam o gráfico em vez de um só quadrante.
 */
function limitesDosEixos(series, dimensao) {
  return Array.from({ length: dimensao }, (_, eixo) => {
    const valores = series.map((serie) => serie.valores[eixo]);
    const minimo = Math.min(0, ...valores);
    const maximo = Math.max(0, ...valores);
    return [Math.floor(minimo - GRAFICO.margemEixos), Math.ceil(maximo + GRAFICO.margemEixos)];
  });
}

function maiorExtensao(limites) {
  return Math.max(...limites.map(([minimo, maximo]) => maximo - minimo));
}

/** Espaçamento "redondo" da grade para que o papel quadriculado não fique denso demais. */
function passoDaGrade(extensao, compacto) {
  const alvo = extensao / (compacto ? GRAFICO.divisoesGradeCompacta : GRAFICO.divisoesGrade);
  const potencia = 10 ** Math.floor(Math.log10(alvo));
  const fator = [1, 2, 5, 10].find((f) => f * potencia >= alvo);
  return Math.max(1, fator * potencia);
}
