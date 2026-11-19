/** Lê o valor atual de um token CSS (custom property) do documento. */
export function lerToken(nome) {
  return getComputedStyle(document.documentElement).getPropertyValue(nome).trim();
}
