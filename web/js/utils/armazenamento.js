// Acesso ao localStorage tolerante a falhas (janela anônima, armazenamento bloqueado).

export function lerArmazenado(chave, padrao) {
  try {
    const bruto = localStorage.getItem(chave);
    return bruto === null ? padrao : JSON.parse(bruto);
  } catch {
    return padrao;
  }
}

export function salvarArmazenado(chave, valor) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
  } catch {
    // Sem armazenamento: o app continua funcionando, só não lembra entre visitas.
  }
}
