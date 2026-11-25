import { test } from 'node:test';
import assert from 'node:assert/strict';
import { construirFigura } from '../../web/js/graficos/figuras.js';

const CORES = {
  fundo: '#fff', grade: '#eee', gradeForte: '#ccc', tinta: '#111', tintaSuave: '#555',
  marcaTexto: '#ff0', opacidadeGrifo: 0.7, fonte: 'sans-serif',
};
const serie = (id, rotulo, valores) => ({ id, rotulo, valores, cor: '#123' });

function figura(dimensao, a, b, c, construcao) {
  return construirFigura({
    series: [serie('vetor-0', 'a', a), serie('vetor-1', 'b', b), serie('resultado', 'c', c)],
    destaque: { componente: null, ids: ['resultado'] },
    cores: CORES,
    dimensao,
    revisaoVista: 0,
    construcao,
  });
}

/** Traço que sai da origem e termina exatamente nas coordenadas do vetor. */
function setaAte(data, valores) {
  const eixos = ['x', 'y', 'z'].slice(0, valores.length);
  return data.find((traco) =>
    eixos.every((eixo) => Array.isArray(traco[eixo]) && traco[eixo].length === 2
      && traco[eixo][0] === 0 && traco[eixo][1] === valores[eixos.indexOf(eixo)]));
}

test('2D: cada seta vai da origem até o vetor, inclusive o resultado', () => {
  const { data } = figura(2, [2, 3], [4, 1], [6, 4], 'paralelogramo');
  for (const valores of [[2, 3], [4, 1], [6, 4]]) assert.ok(setaAte(data, valores), `seta até ${valores}`);
});

test('2D: o paralelogramo da soma fecha na ponta de a + b', () => {
  const { data } = figura(2, [2, 3], [4, 1], [6, 4], 'paralelogramo');
  const tracejadas = data.filter((traco) => traco.line?.dash && traco.line.dash !== 'solid');
  assert.equal(tracejadas.length, 2);
  for (const traco of tracejadas) assert.deepEqual([traco.x.at(-1), traco.y.at(-1)], [6, 4]);
});

test('2D: os eixos terminam em seta (anotações presas à borda e ao zero)', () => {
  const { layout } = figura(2, [2, 3], [4, 1], [6, 4], 'paralelogramo');
  assert.equal(layout.annotations.length, 2);
  assert.ok(layout.annotations.every((seta) => seta.showarrow));
});

test('2D: a escala é 1:1 e a faixa dos eixos contém a origem e todas as pontas', () => {
  const { layout } = figura(2, [2, 3], [-4, 1], [-2, 4], 'paralelogramo');
  assert.equal(layout.yaxis.scaleanchor, 'x');
  const [x0, x1] = layout.xaxis.range;
  const [y0, y1] = layout.yaxis.range;
  for (const [x, y] of [[0, 0], [2, 3], [-4, 1], [-2, 4]]) {
    assert.ok(x0 <= x && x <= x1 && y0 <= y && y <= y1, `(${x}, ${y}) fora da vista`);
  }
});

test('3D: cada seta vai da origem até o vetor', () => {
  const { data } = figura(3, [2, 3, 1], [4, 1, 2], [5, 0, -10], 'perpendicular');
  for (const valores of [[2, 3, 1], [4, 1, 2], [5, 0, -10]]) assert.ok(setaAte(data, valores), `seta até ${valores}`);
});

test('3D: chão em z = 0, eixos pela origem com números e sombra só de quem sai do chão', () => {
  const { data, layout } = figura(3, [2, 3, 1], [4, 1, 0], [6, 4, 1], 'paralelogramo');
  const chao = data.find((traco) => traco.type === 'mesh3d' && traco.z.every((z) => z === 0));
  assert.ok(chao, 'plano xy em z = 0');
  const textos = data.filter((traco) => traco.mode === 'text').map((traco) => traco.text[0]);
  for (const nome of ['x', 'y', 'z']) assert.ok(textos.includes(`<i>${nome}</i>`), `eixo ${nome}`);
  const numeros = data.filter((traco) => traco.mode === 'markers+text');
  assert.equal(numeros.length, 3);
  assert.ok(numeros.every((traco) => !traco.text.includes('0')), 'o 0 da origem não se repete');
  // b está no chão (z = 0): só a e c ganham a altura pontilhada.
  const alturas = data.filter((traco) => traco.line?.dash === 'dot' && traco.z?.[1] === 0 && traco.x?.[0] === traco.x?.[1]);
  assert.equal(alturas.length, 2);
  assert.equal(layout.scene.xaxis.showticklabels, false);
});

test('3D: a ponta de cada eixo fica dentro da faixa e depois da origem, mesmo com um eixo muito longo', () => {
  const { data, layout } = figura(3, [0.5, 0, 100], [0, 0.5, 0], [0.5, 0.5, 100], 'paralelogramo');
  const cones = data.filter((traco) => traco.type === 'cone' && traco.colorscale?.[0]?.[1] === '#555');
  assert.equal(cones.length, 3);
  const faixas = [layout.scene.xaxis.range, layout.scene.yaxis.range, layout.scene.zaxis.range];
  cones.forEach((cone, indice) => {
    const ponta = [cone.x[0], cone.y[0], cone.z[0]][indice];
    assert.ok(ponta >= 0 && ponta <= faixas[indice][1], `eixo ${indice}: ponta em ${ponta}`);
  });
});

test('dimensão 5: uma barra por componente com o valor de cada vetor', () => {
  const a = [2, -1, 3, 0, 1.5];
  const b = [1, 2, -2, 1, 0.5];
  const c = a.map((v, i) => v + b[i]);
  const { data } = figura(5, a, b, c);
  const barras = data.filter((traco) => traco.type === 'bar');
  for (const valores of [a, b, c]) assert.ok(barras.some((traco) => JSON.stringify(traco.y) === JSON.stringify(valores)));
});

test('resultado pendente fica na origem e não entra na construção', () => {
  const { data } = construirFigura({
    series: [serie('vetor-0', 'a', [2, 3]), serie('vetor-1', 'b', [4, 1]), { ...serie('resultado', 'c', [0, 0]), pendente: true }],
    destaque: { componente: null, ids: ['resultado'] }, cores: CORES, dimensao: 2, revisaoVista: 0, construcao: 'escala',
  });
  // escala usa c: com c pendente a reta só considera a, e nada fica infinito ou NaN.
  for (const traco of data) for (const valor of [...(traco.x ?? []), ...(traco.y ?? [])]) {
    assert.ok(valor === null || Number.isFinite(valor));
  }
});

test('grifo do passo ativo: projeção do componente no eixo (2D e 3D)', () => {
  const grifo2d = construirFigura({
    series: [serie('vetor-0', 'a', [2, 3]), serie('vetor-1', 'b', [4, 1]), serie('resultado', 'c', [6, 4])],
    destaque: { componente: 0, ids: ['resultado'] }, cores: CORES, dimensao: 2, revisaoVista: 0, construcao: 'paralelogramo',
  }).data.find((traco) => traco.line?.color === CORES.marcaTexto);
  assert.deepEqual([grifo2d.x, grifo2d.y], [[0, 6], [0, 0]]);
  const grifo3d = construirFigura({
    series: [serie('vetor-0', 'a', [2, 3, 1]), serie('vetor-1', 'b', [4, 1, 2]), serie('resultado', 'c', [6, 4, 3])],
    destaque: { componente: 2, ids: ['resultado'] }, cores: CORES, dimensao: 3, revisaoVista: 0, construcao: 'paralelogramo',
  }).data.find((traco) => traco.line?.color === CORES.marcaTexto);
  assert.deepEqual([grifo3d.x, grifo3d.y, grifo3d.z], [[0, 0], [0, 0], [0, 3]]);
});

test('vetor nulo no espaço não ganha ponta (cone sem direção)', () => {
  const { data } = figura(3, [0, 0, 0], [4, 1, 2], [0, 0, 0], 'paralelogramo');
  const pontas = data.filter((traco) => traco.type === 'cone' && traco.colorscale?.[0]?.[1] === '#123');
  assert.equal(pontas.length, 1, 'só b tem ponta');
});

test('tela estreita usa menos divisões na grade', () => {
  const normal = construirFigura({ series: [serie('vetor-0', 'a', [9, 9])], destaque: { componente: null, ids: [] }, cores: CORES, dimensao: 2, revisaoVista: 0 });
  const compacta = construirFigura({ series: [serie('vetor-0', 'a', [9, 9])], destaque: { componente: null, ids: [] }, cores: CORES, dimensao: 2, revisaoVista: 0, compacto: true });
  assert.ok(compacta.layout.xaxis.dtick > normal.layout.xaxis.dtick);
});

test('a vista inclui a construção, não só os vetores (subtração mostra −b)', () => {
  const { layout } = figura(2, [2, 3], [4, 1], [-2, 2], 'diferenca');
  assert.ok(layout.xaxis.range[0] <= -4 && layout.yaxis.range[0] <= -1);
});

test('produto misto: três setas e as nove arestas do paralelepípedo', () => {
  const { data } = construirFigura({
    series: [serie('vetor-0', 'a', [1, 2, 3]), serie('vetor-1', 'b', [4, -1, 2]), serie('vetor-2', 'c', [2, 0, 1])],
    destaque: { componente: null, ids: [] }, cores: CORES, dimensao: 3, revisaoVista: 0, construcao: 'paralelepipedo',
  });
  for (const valores of [[1, 2, 3], [4, -1, 2], [2, 0, 1]]) assert.ok(setaAte(data, valores), `seta até ${valores}`);
  const arestas = data.filter((traco) => traco.type === 'scatter3d' && traco.line?.dash === 'dash');
  assert.equal(arestas.length, 9);
});
