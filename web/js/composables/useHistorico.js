import { ref } from 'vue';
import { ARMAZENAMENTO, INTERFACE } from '../config.js';
import { lerArmazenado, salvarArmazenado } from '../utils/armazenamento.js';

/** Histórico dos últimos cálculos bem-sucedidos, persistido no navegador. */
export function useHistorico() {
  const itens = ref(lerArmazenado(ARMAZENAMENTO.historico, []));

  function chaveDe(item) {
    return JSON.stringify([item.operacaoId, item.campos, item.campoEscalar]);
  }

  // Só registra depois de uma pausa na digitação, para não guardar cada tecla.
  let temporizador = null;
  function registrar(item) {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => adicionar(item), INTERFACE.atrasoHistorico);
  }

  function adicionar(item) {
    const chave = chaveDe(item);
    const restantes = itens.value.filter((existente) => chaveDe(existente) !== chave);
    itens.value = [item, ...restantes].slice(0, INTERFACE.limiteHistorico);
    salvarArmazenado(ARMAZENAMENTO.historico, itens.value);
  }

  function limpar() {
    itens.value = [];
    salvarArmazenado(ARMAZENAMENTO.historico, []);
  }

  /** Volta a lista a um estado anterior (usado para desfazer "Limpar"). */
  function definirItens(lista) {
    itens.value = lista;
    salvarArmazenado(ARMAZENAMENTO.historico, lista);
  }

  return { itens, registrar, limpar, definirItens };
}
