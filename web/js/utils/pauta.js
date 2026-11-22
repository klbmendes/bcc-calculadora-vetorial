/**
 * Arredonda a altura de um elemento da folha para um número inteiro de linhas da
 * pauta. Uma fórmula com fração passa da altura de uma linha; sem o arredondamento,
 * tudo o que vem depois dela deixaria de cair sobre as linhas.
 * A linha é o line-height do próprio elemento (a folha usa line-height: var(--linha)).
 */
export function encaixarNaPauta(elemento) {
  if (!elemento) return;
  elemento.style.minHeight = '';
  const linha = Number.parseFloat(getComputedStyle(elemento).lineHeight);
  if (!linha) return;
  const linhas = Math.max(1, Math.ceil((elemento.offsetHeight - 1) / linha));
  elemento.style.minHeight = `${linhas * linha}px`;
}
