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
    paralelepipedo: { a: [1, 2, 3], b: [4, -1, 2], terceiro: [2, 0, 1] },
  };
  for (const [tipo, vetores] of Object.entries(casos)) {
    const cheia = construir(tipo, vetores, CORES);
    const vazia = construir(tipo, {}, CORES);
    assert.equal(cheia.linhas.length, vazia.linhas.length, tipo);
  }
});

test('o paralelepípedo tem 9 arestas tracejadas que fecham em a + b + c', () => {
  const { linhas, planos } = construir('paralelepipedo', { a: [1, 2, 3], b: [4, -1, 2], terceiro: [2, 0, 1] }, CORES);
  assert.equal(linhas.length, 9);
  const fechamentos = linhas.filter((l) => JSON.stringify(l.pontos.at(-1)) === JSON.stringify([7, 1, 6]));
  assert.equal(fechamentos.length, 3);
  assert.equal(planos.length, 1);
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
  assert.match(arco.texto, /θ ≈ 42,3°/);
  assert.ok(arco.indiceTexto > 0 && arco.indiceTexto < arco.pontos.length - 1);
});

test('vetores ortogonais mostram θ ≈ 90°, sem casa decimal', () => {
  const { linhas } = construir('projecao', { a: [1, 2], b: [-2, 1] }, CORES);
  assert.equal(linhas[2].texto, 'θ ≈ 90°');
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

test('construções com vetores nulos não desenham nem dividem por zero', () => {
  const nulo = [0, 0];
  assert.deepEqual(construir('escala', { a: nulo, c: nulo }, CORES).linhas[0].pontos, []);
  assert.deepEqual(construir('projecao', { a: nulo, b: B }, CORES).linhas.map((l) => l.pontos), [[], [], []]);
  assert.deepEqual(construir('projecao', { a: A, b: nulo }, CORES).linhas.map((l) => l.pontos), [[], [], []]);
  const perpendicular = construir('perpendicular', { a: [2, 3, 1], b: [4, 1, 2], c: [0, 0, 0] }, CORES);
  assert.deepEqual(perpendicular.linhas[1].pontos, [], 'sem c não há esquadro');
  assert.equal(perpendicular.planos.length, 1, 'mas o plano de a e b continua');
  for (const valor of perpendicular.linhas.flatMap((l) => l.pontos.flat())) assert.ok(Number.isFinite(valor));
});

test('perpendicular e paralelepípedo só existem em 3D', () => {
  assert.deepEqual(construir('perpendicular', { a: A, b: B, c: [1, 1] }, CORES).planos, []);
  assert.ok(construir('paralelepipedo', { a: A, b: B, terceiro: [1, 1] }, CORES).linhas.every((l) => l.pontos.length === 0));
});

test('subtração: −b sai da origem e c liga a ponta de b à ponta de a', () => {
  const [menosB, bNaPontaDeA, c] = construir('diferenca', { a: A, b: B }, CORES).linhas;
  assert.deepEqual(menosB.pontos, [[0, 0], [-4, -1]]);
  assert.equal(menosB.texto, '−b');
  assert.deepEqual(bNaPontaDeA.pontos, [A, [-2, 2]]);
  assert.deepEqual(c.pontos, [B, A]);
});

test('escala: a reta passa da ponta do maior entre a e k·a', () => {
  const [reta] = construir('escala', { a: [1, 0], c: [-3, 0] }, CORES).linhas;
  const [inicio, fim] = reta.pontos;
  assert.ok(inicio[0] < -3 && fim[0] > 3, 'cobre k·a mesmo com k negativo');
});

test('catetos: caminho que anda um eixo por vez até a ponta', () => {
  const [caminho] = construir('catetos', { a: [2, 3, 1] }, CORES).linhas;
  assert.deepEqual(caminho.pontos, [[0, 0, 0], [2, 0, 0], [2, 3, 0], [2, 3, 1]]);
});

test('ângulo agudo e obtuso no arco da projeção', () => {
  assert.match(construir('projecao', { a: [1, 0], b: [1, 1] }, CORES).linhas[2].texto, /θ ≈ 45°/);
  assert.match(construir('projecao', { a: [1, 0], b: [-1, 1] }, CORES).linhas[2].texto, /θ ≈ 135°/);
});

test('teclado no plano: todas as teclas', () => {
  const layout = { xaxis: { range: [0, 10] }, yaxis: { range: [0, 10] } };
  assert.ok(ajusteDaVista('ArrowLeft', layout)['xaxis.range'][0] < 0);
  assert.ok(ajusteDaVista('ArrowUp', layout)['yaxis.range'][0] > 0);
  assert.ok(ajusteDaVista('ArrowDown', layout)['yaxis.range'][0] < 0);
  const perto = ajusteDaVista('+', layout)['xaxis.range'];
  const longe = ajusteDaVista('-', layout)['xaxis.range'];
  assert.ok(perto[1] - perto[0] < 10 && longe[1] - longe[0] > 10);
  assert.deepEqual(ajusteDaVista('=', layout), ajusteDaVista('+', layout), '= aproxima como +');
  const [x0, x1] = perto;
  assert.ok(Math.abs((x0 + x1) / 2 - 5) < 1e-9, 'o zoom mantém o centro');
});

test('teclado no espaço: girar mantém a distância, subir muda a altura e zoom aproxima', () => {
  const layout = { scene: { camera: { eye: { x: 1, y: 1, z: 1 } } } };
  const giro = ajusteDaVista('ArrowRight', layout)['scene.camera.eye'];
  assert.ok(Math.abs(Math.hypot(giro.x, giro.y) - Math.SQRT2) < 1e-9);
  assert.equal(giro.z, 1);
  assert.ok(ajusteDaVista('ArrowUp', layout)['scene.camera.eye'].z > 1);
  assert.ok(ajusteDaVista('ArrowDown', layout)['scene.camera.eye'].z < 1);
  assert.ok(ajusteDaVista('+', layout)['scene.camera.eye'].x < 1);
  assert.ok(ajusteDaVista('-', layout)['scene.camera.eye'].x > 1);
  assert.equal(ajusteDaVista('x', layout), null);
});

test('teclado sem eixos (barras) não faz nada', () => {
  assert.equal(ajusteDaVista('ArrowLeft', {}), null);
});
