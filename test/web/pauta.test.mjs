import { test } from 'node:test';
import assert from 'node:assert/strict';
import { linhasNecessarias } from '../../web/js/utils/pauta.js';

test('uma conta da altura de uma linha ocupa uma linha, mesmo com 1px de arredondamento', () => {
  assert.equal(linhasNecessarias(32, 32), 1);
  assert.equal(linhasNecessarias(32.6, 32), 1);
  assert.equal(linhasNecessarias(10, 32), 1);
});

test('uma fração que passa da linha ocupa duas linhas inteiras', () => {
  assert.equal(linhasNecessarias(34, 32), 2);
  assert.equal(linhasNecessarias(64, 32), 2);
  assert.equal(linhasNecessarias(66, 32), 3);
});

test('sem altura de linha conhecida, conta como uma linha', () => {
  assert.equal(linhasNecessarias(50, 0), 1);
});
