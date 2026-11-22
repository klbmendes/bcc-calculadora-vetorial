import { API } from '../config.js';

export class ErroApi extends Error {
  constructor(mensagem, status) {
    super(mensagem);
    this.name = 'ErroApi';
    this.status = status;
  }
}

async function requisitar(rota, opcoes = {}) {
  let resposta;
  try {
    resposta = await fetch(API.base + rota, {
      headers: { 'Content-Type': 'application/json' },
      ...opcoes,
    });
  } catch {
    throw new ErroApi('Não foi possível falar com o servidor. Verifique se ele está rodando.', 0);
  }

  const corpo = await resposta.json().catch(() => null);
  if (!resposta.ok) {
    throw new ErroApi(corpo?.erro ?? `O servidor respondeu com erro ${resposta.status}.`, resposta.status);
  }
  return corpo;
}

export function buscarCatalogo() {
  return requisitar(API.rotas.catalogo);
}

export function executarOperacao(id, { vetores, escalar }, sinal) {
  return requisitar(API.rotas.operacao(id), {
    method: 'POST',
    body: JSON.stringify({ vetores, escalar }),
    signal: sinal,
  });
}
