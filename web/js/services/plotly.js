import { BIBLIOTECAS } from '../config.js';
import { carregarScript } from '../utils/carregarScript.js';

/** O Plotly é pesado: só ele espera a rede, o resto da interface não. */
export function carregarPlotly() {
  return carregarScript(BIBLIOTECAS.plotly).then(() => window.Plotly);
}
