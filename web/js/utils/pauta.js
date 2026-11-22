/**
 * Quantas linhas da pauta cabem um conteúdo desta altura (mínimo uma). Tolera 1px
 * de arredondamento do navegador: 32,4px numa pauta de 32px continua sendo uma linha.
 */
export function linhasNecessarias(altura, linha) {
  if (!linha) return 1;
  return Math.max(1, Math.ceil((altura - 1) / linha));
}

/**
 * Arredonda a altura de um elemento da folha para um número inteiro de linhas da
 * pauta. Uma fórmula com fração passa da altura de uma linha; sem o arredondamento,
 * tudo o que vem depois dela deixaria de cair sobre as linhas.
 * A linha é o line-height do próprio elemento (a folha usa line-height: var(--linha)).
 * Usa clientHeight, que não conta a barra de rolagem horizontal de uma conta longa.
 */
export function encaixarNaPauta(elemento) {
  if (!elemento) return;
  elemento.style.minHeight = '';
  const linha = Number.parseFloat(getComputedStyle(elemento).lineHeight);
  if (!linha) return;
  elemento.style.minHeight = `${linhasNecessarias(elemento.clientHeight, linha) * linha}px`;
}
