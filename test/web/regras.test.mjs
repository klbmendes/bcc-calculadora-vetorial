import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  limitarDimensao, redimensionar, componentesDescartados, quantidadeVetores, completarVetores,
  estadoDeExemplo, sessaoValida, estadoInicial, respostaDaOperacao, incompatibilidade, faltantes,
  descartadosParaAviso, chaveDoHistorico,
} from '../../web/js/utils/regras.js';

const LIMITES = { minima: 2, maxima: 8, padrao: 3 };
const CATALOGO = {
  dimensao: LIMITES,
  exemplo: { vetores: [[2, 3, 1], [4, 1, 2], [1, 0, 3]], escalar: 2 },
  operacoes: [
    { id: 'soma', nome: 'Soma', quantidadeVetores: 2, dimensaoExigida: null },
    { id: 'modulo', nome: 'Módulo', quantidadeVetores: 1, dimensaoExigida: null },
    { id: 'produto-vetorial', nome: 'Produto vetorial', quantidadeVetores: 2, dimensaoExigida: 3 },
    { id: 'produto-misto', nome: 'Produto misto', quantidadeVetores: 3, dimensaoExigida: 3 },
  ],
};
const NOMES = ['a', 'b', 'c'];

// ---------- dimensão ----------

test('limitarDimensao prende a dimensão ao intervalo do catálogo', () => {
  assert.equal(limitarDimensao(5, LIMITES), 5);
  assert.equal(limitarDimensao(1, LIMITES), 2);
  assert.equal(limitarDimensao(-3, LIMITES), 2);
  assert.equal(limitarDimensao(9, LIMITES), 8);
});

test('redimensionar corta o que sobra e completa com zero', () => {
  assert.deepEqual(redimensionar(['1', '2', '3'], 2), ['1', '2']);
  assert.deepEqual(redimensionar(['1'], 3), ['1', '0', '0']);
  assert.deepEqual(redimensionar([], 2), ['0', '0']);
});

test('componentesDescartados lista o que sai ao diminuir, com índice base 1', () => {
  const numeros = [[2, 3, 1], [4, 1, 0], [0, 0, 7]];
  assert.deepEqual(componentesDescartados(numeros, NOMES, 2, LIMITES), [
    { vetor: 'a', componente: 3 },
    { vetor: 'c', componente: 3 },
  ]);
});

test('componentesDescartados ignora zeros e campos inválidos (nada a perder)', () => {
  assert.deepEqual(componentesDescartados([[1, 2, 0], [1, 2, null]], NOMES, 2, LIMITES), []);
});

test('componentesDescartados não descarta nada ao aumentar a dimensão', () => {
  assert.deepEqual(componentesDescartados([[1, 2], [3, 4]], NOMES, 5, LIMITES), []);
});

test('regressão: na dimensão mínima, pedir uma a menos não acusa descarte', () => {
  // O controle emitia valor − 1 (dimensão 1), e o aviso dizia "a₂ e b₂ saíram da conta".
  assert.deepEqual(componentesDescartados([[2, 3], [4, 1]], NOMES, 1, LIMITES), []);
});

test('regressão: vetores que a operação atual não usa também contam no descarte', () => {
  // No módulo só a⃗ está ativo; o b₃ preenchido sumia sem oferecer Desfazer.
  assert.deepEqual(componentesDescartados([[2, 3, 0], [4, 1, 7]], NOMES, 2, LIMITES), [{ vetor: 'b', componente: 3 }]);
});

// ---------- vetores guardados ----------

test('quantidadeVetores é o máximo entre as operações', () => {
  assert.equal(quantidadeVetores(CATALOGO.operacoes), 3);
  assert.equal(quantidadeVetores([{ quantidadeVetores: 1 }]), 1);
});

test('completarVetores acrescenta vetores zerados até a quantidade, sem cortar os que existem', () => {
  assert.deepEqual(completarVetores([['1', '2']], 3, 2), [['1', '2'], ['0', '0'], ['0', '0']]);
  assert.deepEqual(completarVetores([['1'], ['2'], ['3']], 3, 1), [['1'], ['2'], ['3']]);
  assert.deepEqual(completarVetores([['1'], ['2'], ['3'], ['4']], 3, 1).length, 4);
});

test('estadoDeExemplo usa a primeira operação, a dimensão padrão e os vetores do catálogo', () => {
  const estado = estadoDeExemplo(CATALOGO);
  assert.equal(estado.operacaoId, 'soma');
  assert.equal(estado.dimensao, 3);
  assert.deepEqual(estado.campos, [['2', '3', '1'], ['4', '1', '2'], ['1', '0', '3']]);
  assert.equal(estado.campoEscalar, '2');
});

test('estadoDeExemplo completa com zeros quando o catálogo traz menos vetores de exemplo', () => {
  const estado = estadoDeExemplo({ ...CATALOGO, exemplo: { vetores: [[1, 2]], escalar: 1.5 } });
  assert.deepEqual(estado.campos, [['1', '2', '0'], ['0', '0', '0'], ['0', '0', '0']]);
  assert.equal(estado.campoEscalar, '1,5');
});

// ---------- sessão guardada ----------

const SESSAO = { operacaoId: 'soma', dimensao: 2, campos: [['1', '2'], ['3', '4'], ['0', '0']], campoEscalar: '2' };

test('sessaoValida aceita uma sessão que cabe no catálogo', () => {
  assert.equal(sessaoValida(SESSAO, CATALOGO), true);
});

test('sessaoValida recusa sessões quebradas ou de outra versão', () => {
  const casos = {
    nula: null,
    'sem campos': { ...SESSAO, campos: undefined },
    'operação que não existe mais': { ...SESSAO, operacaoId: 'divisao' },
    'dimensão abaixo do mínimo': { ...SESSAO, dimensao: 1, campos: [['1']] },
    'dimensão acima do máximo': { ...SESSAO, dimensao: 9 },
    'nenhum vetor': { ...SESSAO, campos: [] },
    'vetores demais': { ...SESSAO, campos: [['1', '2'], ['1', '2'], ['1', '2'], ['1', '2']] },
    'vetor do tamanho errado': { ...SESSAO, campos: [['1', '2', '3'], ['3', '4'], ['0', '0']] },
    'vetor que não é lista': { ...SESSAO, campos: ['12', ['3', '4']] },
  };
  for (const [nome, estado] of Object.entries(casos)) assert.equal(sessaoValida(estado, CATALOGO), false, nome);
});

test('regressão: sessão guardada antes do produto misto (dois vetores) reabre com o terceiro zerado', () => {
  const antiga = { ...SESSAO, campos: [['1', '2'], ['3', '4']] };
  assert.equal(sessaoValida(antiga, CATALOGO), true);
  assert.deepEqual(estadoInicial(antiga, CATALOGO).campos, [['1', '2'], ['3', '4'], ['0', '0']]);
});

test('estadoInicial cai no exemplo quando a sessão não serve', () => {
  assert.deepEqual(estadoInicial({ quebrada: true }, CATALOGO), estadoDeExemplo(CATALOGO));
  assert.deepEqual(estadoInicial(null, CATALOGO), estadoDeExemplo(CATALOGO));
});

// ---------- resposta, incompatibilidade e pendências ----------

test('regressão: a resposta da operação anterior não aparece sob o nome da nova', () => {
  const resposta = { operacao: 'soma', vetor: [6, 4] };
  assert.equal(respostaDaOperacao(resposta, 'soma'), resposta);
  assert.equal(respostaDaOperacao(resposta, 'multiplicacao-escalar'), null);
  assert.equal(respostaDaOperacao(null, 'soma'), null);
});

test('incompatibilidade só aparece quando a operação exige outra dimensão', () => {
  const vetorial = CATALOGO.operacoes[2];
  assert.equal(incompatibilidade(CATALOGO.operacoes[0], 2), null);
  assert.equal(incompatibilidade(vetorial, 3), null);
  assert.deepEqual(incompatibilidade(vetorial, 2), { dimensaoExigida: 3, mensagem: 'Produto vetorial só existe em dimensão 3.' });
});

test('faltantes lista, por vetor ativo, os componentes vazios ou inválidos em LaTeX', () => {
  const invalidos = [[false, true, false], [true, true, false], [true, true, true]];
  assert.deepEqual(faltantes(invalidos, [0, 1], NOMES), [['a_{2}'], ['b_{1}', 'b_{2}']]);
  assert.deepEqual(faltantes(invalidos, [0], NOMES), [['a_{2}']]);
  assert.deepEqual(faltantes([[false, false]], [0], NOMES), [[]]);
});

test('o aviso de descarte cita só os vetores que a operação mostra', () => {
  const descartados = [{ vetor: 'a', componente: 3 }, { vetor: 'b', componente: 3 }, { vetor: 'c', componente: 3 }];
  assert.deepEqual(descartadosParaAviso(descartados, ['a', 'b']), { itens: descartados.slice(0, 2), foraDaOperacao: false },
    'na soma, c₃ não aparece');
});

test('quando só um vetor fora da tela perde algo, o aviso diz que ele está fora da operação', () => {
  assert.deepEqual(descartadosParaAviso([{ vetor: 'b', componente: 3 }], ['a']),
    { itens: [{ vetor: 'b', componente: 3 }], foraDaOperacao: true });
  assert.deepEqual(descartadosParaAviso([], ['a']), { itens: [], foraDaOperacao: false });
});

test('regressão: o vetor escondido não duplica a conta no histórico', () => {
  const soma = { operacaoId: 'soma', quantidadeVetores: 2, campos: [['1', '2'], ['3', '4'], ['1', '0']], campoEscalar: '2' };
  assert.equal(chaveDoHistorico(soma), chaveDoHistorico({ ...soma, campos: [['1', '2'], ['3', '4'], ['9', '9']] }),
    'mudar o c não cria outra soma igual na lista');
  assert.notEqual(chaveDoHistorico(soma), chaveDoHistorico({ ...soma, campos: [['1', '2'], ['3', '5'], ['1', '0']] }));
  assert.notEqual(chaveDoHistorico(soma), chaveDoHistorico({ ...soma, operacaoId: 'subtracao' }));
});

test('regressão: conta guardada antes do produto misto (sem quantidade) é a mesma da atual', () => {
  const antiga = { operacaoId: 'soma', campos: [['1', '2'], ['3', '4']], campoEscalar: '2' };
  const nova = { ...antiga, quantidadeVetores: 2, campos: [['1', '2'], ['3', '4'], ['2', '0']] };
  assert.equal(chaveDoHistorico(antiga), chaveDoHistorico(nova));
  assert.equal(chaveDoHistorico({ ...antiga, campos: [['1', '2'], ['3', '4'], ['0', '0']] }), chaveDoHistorico(antiga));
});

test('estadoInicial mantém a dimensão da sessão e completa o escalar que falta', () => {
  const emR5 = { operacaoId: 'soma', dimensao: 5, campos: [['1', '2', '3', '4', '5'], ['0', '0', '0', '0', '1']] };
  const estado = estadoInicial(emR5, CATALOGO);
  assert.equal(estado.dimensao, 5);
  assert.deepEqual(estado.campos[2], ['0', '0', '0', '0', '0']);
  assert.equal(estado.campoEscalar, '2', 'sem escalar guardado, vale o do exemplo');
});
