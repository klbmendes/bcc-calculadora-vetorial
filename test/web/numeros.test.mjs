import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  lerNumero, formatarNumero, alternarSinal, dividirVetor, latexTupla, sobrescrito, subscrito, formatarTupla, numeroParaCampo,
} from '../../web/js/utils/numeros.js';

test('sobrescrito e subscrito escrevem expoente e índice em texto', () => {
  assert.equal(sobrescrito(2), '²');
  assert.equal(sobrescrito(10), '¹⁰');
  assert.equal(subscrito(3), '₃');
  assert.equal(subscrito(12), '₁₂');
});

test('lerNumero aceita vírgula, ponto, menos tipográfico e expoente', () => {
  assert.equal(lerNumero('-1,5'), -1.5);
  assert.equal(lerNumero('2.25'), 2.25);
  assert.equal(lerNumero('−2'), -2);
  assert.equal(lerNumero('–3'), -3);
  assert.equal(lerNumero('.5'), 0.5);
  assert.equal(lerNumero('5.'), 5);
  assert.equal(lerNumero('+3'), 3);
  assert.equal(lerNumero('1,2E15'), 1.2e15);
  assert.equal(lerNumero(' 4 '), 4);
});

test('lerNumero recusa vazio, sinais soltos e o que Number() aceitaria por engano', () => {
  for (const texto of ['', '-', '.', 'x', '1.2.3', '0x10', '0b11', '0o7', 'Infinity', '1e400', null, undefined]) {
    assert.equal(lerNumero(texto), null, JSON.stringify(texto));
  }
});

test('formatarNumero usa vírgula, não mostra -0 e passa para notação científica no limite', () => {
  assert.equal(formatarNumero(2.5), '2,5');
  assert.equal(formatarNumero(-0), '0');
  assert.equal(formatarNumero(1 / 3), '0,3333');
  assert.match(formatarNumero(1.5e20), /E20$/);
});

test('alternarSinal troca só o sinal', () => {
  assert.equal(alternarSinal('2,5'), '-2,5');
  assert.equal(alternarSinal('-2,5'), '2,5');
  assert.equal(alternarSinal('−7'), '7');
});

test('dividirVetor separa por ";", por ", " ou por espaços, sem quebrar a vírgula decimal', () => {
  assert.deepEqual(dividirVetor('(2; 3; 1)'), ['2', '3', '1']);
  assert.deepEqual(dividirVetor('2, 3, 1'), ['2', '3', '1']);
  assert.deepEqual(dividirVetor('2,5 3 1'), ['2,5', '3', '1']);
  assert.deepEqual(dividirVetor('[1,5; -2]'), ['1,5', '-2']);
  assert.deepEqual(dividirVetor('2\t3\t1'), ['2', '3', '1']);
});

test('latexTupla usa {,} decimal e ponto e vírgula', () => {
  assert.equal(latexTupla([2.5, -1]), '\\left(2{,}5;\\ -1\\right)');
});

test('lerNumero: bordas de sinal, espaço e vírgula', () => {
  assert.equal(lerNumero('-0'), -0);
  assert.equal(lerNumero(' - 2 '), -2);
  assert.equal(lerNumero('1,5e2'), 150);
  assert.equal(lerNumero('1e-3'), 0.001);
  assert.equal(lerNumero('0007'), 7);
  assert.equal(lerNumero('1,2,3'), null, 'duas vírgulas não formam número');
  assert.equal(lerNumero('1,2.3'), null);
  assert.equal(lerNumero('e5'), null);
  assert.equal(lerNumero('1e'), null);
  assert.equal(lerNumero('--1'), null);
  assert.equal(lerNumero('+-1'), null);
  assert.equal(lerNumero(5), 5, 'aceita número já convertido');
});

test('formatarNumero: limite da notação científica e negativos', () => {
  assert.equal(formatarNumero(-2.5), '-2,5');
  assert.equal(formatarNumero(999_999_999_999_999), '999.999.999.999.999');
  assert.match(formatarNumero(1e15), /E15$/);
  assert.match(formatarNumero(-3e18), /^-3E18$/);
  assert.equal(formatarNumero(0.00001), '0', 'abaixo de 4 casas arredonda para 0');
});

test('formatarTupla e numeroParaCampo', () => {
  assert.equal(formatarTupla([1, -2.5, 0]), '(1; -2,5; 0)');
  assert.equal(numeroParaCampo(1234.5), '1234,5', 'sem separador de milhar no campo');
  assert.equal(numeroParaCampo(-0), '0');
});

test('latexTupla escreve números enormes com × 10^n', () => {
  assert.equal(latexTupla([2e20, 1]), '\\left(2 \\times 10^{20};\\ 1\\right)');
});

test('alternarSinal: vazio, espaços e zero', () => {
  assert.equal(alternarSinal(''), '-');
  assert.equal(alternarSinal('  3 '), '-3');
  assert.equal(alternarSinal('-'), '');
});

test('dividirVetor: vazios, só parênteses e separadores sobrando', () => {
  assert.deepEqual(dividirVetor(''), []);
  assert.deepEqual(dividirVetor(null), []);
  assert.deepEqual(dividirVetor('()'), []);
  assert.deepEqual(dividirVetor('7'), ['7']);
  assert.deepEqual(dividirVetor('(1; 2;)'), ['1', '2']);
  assert.deepEqual(dividirVetor('{1; −2; 3}'), ['1', '−2', '3']);
  assert.deepEqual(dividirVetor('1,5'), ['1,5'], 'vírgula sem espaço é decimal');
});
