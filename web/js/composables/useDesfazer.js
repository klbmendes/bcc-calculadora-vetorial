import { ref, onBeforeUnmount } from 'vue';
import { INTERFACE } from '../config.js';

/**
 * Desfazer de um passo: ações que apagam dados (zerar, carregar exemplo, limpar o
 * histórico...) oferecem um aviso "Desfazer" por alguns segundos, sem confirmação modal.
 */
export function useDesfazer() {
  /** { mensagem, desfazer } da última ação, ou null. */
  const aviso = ref(null);
  let temporizador = null;

  function dispensar() {
    clearTimeout(temporizador);
    aviso.value = null;
  }

  function oferecer(mensagem, desfazer) {
    clearTimeout(temporizador);
    aviso.value = { mensagem, desfazer };
    temporizador = setTimeout(dispensar, INTERFACE.duracaoDesfazer);
  }

  function desfazer() {
    const atual = aviso.value;
    dispensar();
    atual?.desfazer();
  }

  onBeforeUnmount(dispensar);

  return { aviso, oferecer, desfazer, dispensar };
}
