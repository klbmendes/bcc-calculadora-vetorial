import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lerNumero, formatarNumero, alternarSinal, dividirVetor, latexTupla, sobrescrito, subscrito } from '../../web/js/utils/numeros.js';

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
