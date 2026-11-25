// Regras da calculadora que não dependem do Vue: funções puras, testadas em
// test/web/regras.test.mjs. O useCalculadora só liga estas regras ao estado reativo.

import { lerNumero, numeroParaCampo } from './numeros.js';

/** A dimensão pedida, presa ao intervalo do catálogo. */
export function limitarDimensao(nova, { minima, maxima }) {
  return Math.min(maxima, Math.max(minima, nova));
}

/** O vetor com `tamanho` componentes: corta os que sobram e completa com '0'. */
export function redimensionar(vetor, tamanho) {
  return Array.from({ length: tamanho }, (_, indice) => vetor[indice] ?? '0');
}

/**
 * Componentes preenchidos (diferentes de zero) que somem ao ir para a dimensão
 * `nova`, em todos os vetores, inclusive os que a operação atual não usa.
 * @param {(number|null)[][]} numeros  componentes já lidos (null quando inválidos)
 * @returns {{ vetor: string, componente: number }[]}  componente com índice base 1
 */
export function componentesDescartados(numeros, nomes, nova, limites) {
  const limitada = limitarDimensao(nova, limites);
  return numeros.flatMap((vetor, indice) =>
    vetor
      .slice(limitada)
      .map((valor, deslocamento) => (valor ? { vetor: nomes[indice], componente: limitada + deslocamento + 1 } : null))
      .filter(Boolean),
  );
}

/**
 * O que o aviso de "saíram da conta" cita: os componentes dos vetores que a operação
 * mostra. Quando só vetores fora da tela perdem algo, cita esses e marca `foraDaOperacao`,
 * para o aviso dizer de onde vieram (o Desfazer restaura todos de qualquer jeito).
 * @returns {{ itens: { vetor: string, componente: number }[], foraDaOperacao: boolean }}
 */
export function descartadosParaAviso(descartados, nomesVisiveis) {
  const visiveis = descartados.filter(({ vetor }) => nomesVisiveis.includes(vetor));
  return visiveis.length || !descartados.length
    ? { itens: visiveis, foraDaOperacao: false }
    : { itens: descartados, foraDaOperacao: true };
}

/**
 * Chave que identifica uma conta no histórico: só os vetores que a operação usa
 * (`quantidadeVetores`, guardada no item). Um vetor escondido, como o c da soma, não
 * separa duas contas que aparecem iguais na lista. Contas guardadas antes disso não
 * têm a quantidade: valem os vetores até o último que não é todo zero.
 */
export function chaveDoHistorico(item) {
  const campos = [...item.campos];
  if (Number.isInteger(item.quantidadeVetores)) {
    campos.length = Math.min(campos.length, item.quantidadeVetores);
  } else {
    while (campos.length && campos.at(-1).every((valor) => lerNumero(valor) === 0)) campos.pop();
  }
  return JSON.stringify([item.operacaoId, campos, item.campoEscalar]);
}

/** Quantos vetores a tela precisa guardar: o máximo entre as operações do catálogo. */
export function quantidadeVetores(operacoes) {
  return Math.max(...operacoes.map((item) => item.quantidadeVetores));
}

/**
 * Uma conta guardada antes de existir uma operação com mais vetores (como o produto
 * misto) tem menos vetores do que a tela usa hoje: os que faltam entram zerados.
 */
export function completarVetores(lista, quantidade, tamanho) {
  const faltam = Math.max(0, quantidade - lista.length);
  return [...lista, ...Array.from({ length: faltam }, () => Array(tamanho).fill('0'))];
}

/** Estado inicial com os vetores de exemplo do catálogo. */
export function estadoDeExemplo(catalogo) {
  const { exemplo, dimensao: limites } = catalogo;
  return {
    operacaoId: catalogo.operacoes[0].id,
    dimensao: limites.padrao,
    campos: Array.from({ length: quantidadeVetores(catalogo.operacoes) }, (_, indice) =>
      redimensionar((exemplo.vetores[indice] ?? []).map(numeroParaCampo), limites.padrao),
    ),
    campoEscalar: numeroParaCampo(exemplo.escalar),
  };
}

/** Uma sessão guardada só é reaberta se ainda couber no catálogo atual. */
export function sessaoValida(estado, catalogo) {
  if (!estado || !Array.isArray(estado.campos)) {
    return false;
  }
  const { minima, maxima } = catalogo.dimensao;
  return (
    catalogo.operacoes.some((item) => item.id === estado.operacaoId) &&
    estado.dimensao >= minima &&
    estado.dimensao <= maxima &&
    estado.campos.length >= 1 &&
    estado.campos.length <= quantidadeVetores(catalogo.operacoes) &&
    estado.campos.every((vetor) => Array.isArray(vetor) && vetor.length === estado.dimensao)
  );
}

/** O estado de partida: a sessão guardada (completada) ou o exemplo do catálogo. */
export function estadoInicial(sessao, catalogo) {
  if (!sessaoValida(sessao, catalogo)) {
    return estadoDeExemplo(catalogo);
  }
  return {
    ...sessao,
    campos: completarVetores(sessao.campos, quantidadeVetores(catalogo.operacoes), sessao.dimensao),
    // Sessões antigas podem não ter o escalar: vale o do exemplo.
    campoEscalar: typeof sessao.campoEscalar === 'string' ? sessao.campoEscalar : estadoDeExemplo(catalogo).campoEscalar,
  };
}

/**
 * A resposta só vale para a operação que a pediu: ao trocar de operação, a anterior
 * não aparece sob o nome da nova enquanto o recálculo não chega.
 */
export function respostaDaOperacao(resposta, operacaoId) {
  return resposta?.operacao === operacaoId ? resposta : null;
}

/** Quando a operação exige outra dimensão (ex.: produto vetorial só em ℝ³), o motivo. */
export function incompatibilidade(operacao, dimensao) {
  const exigida = operacao.dimensaoExigida;
  if (exigida == null || exigida === dimensao) {
    return null;
  }
  return { dimensaoExigida: exigida, mensagem: `${operacao.nome} só existe em dimensão ${exigida}.` };
}

/** Por vetor ativo, os componentes que faltam (ou não são número), em LaTeX: a_{2}. */
export function faltantes(camposInvalidos, ativos, nomes) {
  return ativos.map((indice) =>
    camposInvalidos[indice]
      .map((invalido, componente) => (invalido ? `${nomes[indice]}_{${componente + 1}}` : null))
      .filter(Boolean),
  );
}
