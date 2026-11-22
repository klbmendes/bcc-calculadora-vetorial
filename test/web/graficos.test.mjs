import { test } from 'node:test';
import assert from 'node:assert/strict';
import { construir } from '../../web/js/graficos/construcoes.js';
import { ajusteDaVista } from '../../web/js/graficos/teclado.js';

const CORES = { a: 'A', b: 'B', c: 'C', guia: 'G' };
const A = [2, 3];
const B = [4, 1];

test('cada construção emite o mesmo número de linhas com e sem vetores (a animação depende disso)', () => {
  const casos = {
    paralelogramo: { a: A, b: B },
    diferenca: { a: A, b: B },
    escala: { a: A, c: [4, 6] },
    projecao: { a: A, b: B },
    catetos: { a: A },
    perpendicular: { a: [2, 3, 1], b: [4, 1, 2], c: [5, 0, -10] },
  };
  for (const [tipo, vetores] of Object.entries(casos)) {
    const cheia = construir(tipo, vetores, CORES);
    const vazia = construir(tipo, {}, CORES);
    assert.equal(cheia.linhas.length, vazia.linhas.length, tipo);
  }
});

test('o paralelogramo leva b até a ponta de a e a até a ponta de b', () => {
  const { linhas } = construir('paralelogramo', { a: A, b: B }, CORES);
  assert.deepEqual(linhas[0].pontos, [A, [6, 4]]);
  assert.deepEqual(linhas[1].pontos, [B, [6, 4]]);
});

test('a projeção cai sobre a, e o θ fica no meio do arco, fora das pontas', () => {
  const { linhas } = construir('projecao', { a: A, b: B }, CORES);
  const [faixa, queda, arco] = linhas;
  const p = faixa.pontos[1];
  // p é múltiplo de a: p × a = 0
  assert.ok(Math.abs(p[0] * A[1] - p[1] * A[0]) < 1e-9);
  assert.equal(queda.indiceTexto, 1);
  assert.match(arco.texto, /θ ≈ 42°/);
  assert.ok(arco.indiceTexto > 0 && arco.indiceTexto < arco.pontos.length - 1);
});

test('vetores colineares não desenham arco de ângulo', () => {
  const { linhas } = construir('projecao', { a: [1, 1], b: [2, 2] }, CORES);
  assert.deepEqual(linhas[2].pontos, []);
});

test('tipo desconhecido não desenha nada', () => {
  assert.deepEqual(construir('inexistente', { a: A }, CORES), { linhas: [], planos: [] });
});

test('teclado: setas movem o plano; tecla sem ação devolve null', () => {
  const layout = { xaxis: { range: [0, 10] }, yaxis: { range: [0, 10] } };
  const direita = ajusteDaVista('ArrowRight', layout);
  assert.ok(direita['xaxis.range'][0] > 0);
  assert.deepEqual(direita['yaxis.range'], [0, 10]);
  assert.equal(ajusteDaVista('q', layout), null);
});
