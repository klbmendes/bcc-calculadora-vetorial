import { BIBLIOTECAS, GRAFICO } from '../config.js';
import { carregarScript } from '../utils/carregarScript.js';

/** Rótulos da barra de ferramentas do Plotly em português (o pacote só traz inglês). */
const DICIONARIO_PT_BR = {
  Zoom: 'Aproximar por área',
  Pan: 'Mover',
  'Zoom in': 'Aproximar',
  'Zoom out': 'Afastar',
  'Reset axes': 'Restaurar eixos',
  Autoscale: 'Ajustar à figura',
  'Download plot as a png': 'Baixar o gráfico como PNG',
  'Orbital rotation': 'Girar em órbita',
  'Turntable rotation': 'Girar como toca-discos',
  'Reset camera to default': 'Restaurar a câmera',
  'Show closest data on hover': 'Mostrar o ponto mais próximo',
  'Compare data on hover': 'Comparar pontos',
  'Produced with Plotly.js': 'Feito com Plotly.js',
};

let preparado = null;

/** O Plotly é pesado: só ele espera a rede, o resto da interface não. */
export function carregarPlotly() {
  preparado ??= carregarScript(BIBLIOTECAS.plotly)
    .then(() => {
      window.Plotly.register({ moduleType: 'locale', name: GRAFICO.locale, dictionary: DICIONARIO_PT_BR, format: {} });
      return window.Plotly;
    })
    .catch((falha) => {
      preparado = null; // deixa tentar de novo
      throw falha;
    });
  return preparado;
}
