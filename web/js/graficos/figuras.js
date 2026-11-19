// Montagem das figuras do Plotly a partir das séries de vetores.
// Funções puras: recebem dados e cores já resolvidas, devolvem { data, layout }.

import { GRAFICO } from '../config.js';
import { formatarNumero, formatarTupla } from '../utils/numeros.js';

/**
 * @typedef {{ id: string, rotulo: string, valores: number[], cor: string }} Serie
 * @typedef {{ componente: number|null, ids: string[] }} Destaque
 */

export function construirFigura({ series, destaque, cores, dimensao, revisaoVista, compacto = false, animar = false }) {
  if (dimensao === 2) {
    return figura2d(series, destaque, cores, revisaoVista, compacto, animar);
  }
  if (dimensao === 3) {
    return figura3d(series, destaque, cores, revisaoVista, compacto);
  }
  return figuraComponentes(series, destaque, cores, dimensao, revisaoVista);
}

// ---------- 2D ----------

function figura2d(series, destaque, cores, revisaoVista, compacto, animar) {
  const limites = limitesDosEixos(series, 2);
  const passo = passoDaGrade(maiorExtensao(limites), compacto);
  const data = [];

  for (const serie of seriesDestacadas(series, destaque)) {
    data.push(...grifoNoEixo2d(serie, destaque.componente, cores));
  }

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

  const eixo = (nome, indice) => ({
    range: limites[indice],
    dtick: passo,
    gridcolor: cores.gradeForte,
    minor: { dtick: passo / 2, gridcolor: cores.grade, showgrid: true },
    zerolinecolor: cores.tintaSuave,
    zerolinewidth: 1.5,
    showline: false,
    ticks: '',
    title: { text: nome, font: { size: 14, color: cores.tintaSuave } },
    tickfont: { color: cores.tintaSuave },
    fixedrange: false,
  });

  return {
    data,
    layout: {
      ...layoutBase(cores, revisaoVista),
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

function figura3d(series, destaque, cores, revisaoVista, compacto) {
  const limites = limitesDosEixos(series, 3);
  const extensoes = limites.map(([minimo, maximo]) => maximo - minimo);
  const maior = Math.max(...extensoes);
  const passo = passoDaGrade(maior, compacto);
  const data = [];

  for (const serie of seriesDestacadas(series, destaque)) {
    data.push(...grifoNoEixo3d(serie, destaque.componente, cores));
  }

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
          text: [`<b>${serie.rotulo}</b>`],
          textfont: { color: serie.cor, size: 17, family: cores.fonte },
        },
      );
    }
  }

  const eixo = (nome, indice) => ({
    range: limites[indice],
    dtick: passo,
    gridcolor: cores.gradeForte,
    zerolinecolor: cores.tintaSuave,
    showbackground: true,
    backgroundcolor: cores.fundo,
    title: { text: nome, font: { size: 14, color: cores.tintaSuave } },
    tickfont: { color: cores.tintaSuave },
    showspikes: false,
  });

  const [nomeX, nomeY, nomeZ] = GRAFICO.nomesEixos;
  return {
    data,
    layout: {
      ...layoutBase(cores, revisaoVista),
      // Folga no topo para a última marcação do eixo z não ser cortada.
      margin: { l: 0, r: 0, t: 32, b: 0 },
      scene: {
        xaxis: eixo(nomeX, 0),
        yaxis: eixo(nomeY, 1),
        zaxis: eixo(nomeZ, 2),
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
        title: { text: 'componente', font: { size: 14, color: cores.tintaSuave } },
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

// ---------- auxiliares ----------

function layoutBase(cores, revisaoVista) {
  return {
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: cores.fundo,
    font: { family: cores.fonte, color: cores.tinta, size: 13 },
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
