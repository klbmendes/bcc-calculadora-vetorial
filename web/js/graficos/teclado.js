// Navegação do gráfico pelo teclado. Função pura: recebe a tecla e a vista atual
// (o _fullLayout do Plotly) e devolve o que passar para Plotly.relayout, ou null.

import { GRAFICO } from '../config.js';

const { deslocamento, zoom, giro, elevacao } = GRAFICO.teclado;

/** Teclas aceitas e o texto que as explica (lido também pelo leitor de tela). */
export const TECLAS_GRAFICO = {
  plano: 'Setas movem a vista; + e − aproximam e afastam; 0 centraliza.',
  espaco: 'Setas giram a vista; + e − aproximam e afastam; 0 centraliza.',
};

export function ajusteDaVista(tecla, layout) {
  if (layout.scene) {
    return ajusteDoEspaco(tecla, layout.scene.camera.eye);
  }
  if (layout.xaxis && layout.yaxis) {
    return ajusteDoPlano(tecla, layout.xaxis.range, layout.yaxis.range);
  }
  return null;
}

function ajusteDoPlano(tecla, [x0, x1], [y0, y1]) {
  const largura = x1 - x0;
  const altura = y1 - y0;
  const mover = (dx, dy) => ({
    'xaxis.range': [x0 + dx, x1 + dx],
    'yaxis.range': [y0 + dy, y1 + dy],
  });
  const escalar = (fator) => {
    const [cx, cy] = [(x0 + x1) / 2, (y0 + y1) / 2];
    return {
      'xaxis.range': [cx - (largura / 2) * fator, cx + (largura / 2) * fator],
      'yaxis.range': [cy - (altura / 2) * fator, cy + (altura / 2) * fator],
    };
  };

  switch (tecla) {
    case 'ArrowLeft': return mover(-largura * deslocamento, 0);
    case 'ArrowRight': return mover(largura * deslocamento, 0);
    case 'ArrowUp': return mover(0, altura * deslocamento);
    case 'ArrowDown': return mover(0, -altura * deslocamento);
    case '+': case '=': return escalar(1 / zoom);
    case '-': return escalar(zoom);
    default: return null;
  }
}

function ajusteDoEspaco(tecla, { x, y, z }) {
  const raio = Math.hypot(x, y);
  const angulo = Math.atan2(y, x);
  const girar = (delta) => ({
    'scene.camera.eye': { x: raio * Math.cos(angulo + delta), y: raio * Math.sin(angulo + delta), z },
  });
  const distancia = Math.hypot(x, y, z);
  const escalar = (fator) => ({ 'scene.camera.eye': { x: x * fator, y: y * fator, z: z * fator } });

  switch (tecla) {
    case 'ArrowLeft': return girar(-giro);
    case 'ArrowRight': return girar(giro);
    case 'ArrowUp': return { 'scene.camera.eye': { x, y, z: z + distancia * elevacao } };
    case 'ArrowDown': return { 'scene.camera.eye': { x, y, z: z - distancia * elevacao } };
    case '+': case '=': return escalar(1 / zoom);
    case '-': return escalar(zoom);
    default: return null;
  }
}
