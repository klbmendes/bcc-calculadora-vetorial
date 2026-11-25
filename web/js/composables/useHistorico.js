import { ref } from 'vue';
import { ARMAZENAMENTO, INTERFACE } from '../config.js';
import { lerArmazenado, salvarArmazenado } from '../utils/armazenamento.js';
import { chaveDoHistorico } from '../utils/regras.js';

/** Histórico dos últimos cálculos bem-sucedidos, persistido no navegador. */
export function useHistorico() {
  const itens = ref(lerArmazenado(ARMAZENAMENTO.historico, []));

  // Só registra depois de uma pausa na digitação, para não guardar cada tecla.
  let temporizador = null;
  function registrar(item) {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => adicionar(item), INTERFACE.atrasoHistorico);
  }

  function adicionar(item) {
    const chave = chaveDoHistorico(item);
    const restantes = itens.value.filter((existente) => chaveDoHistorico(existente) !== chave);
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
