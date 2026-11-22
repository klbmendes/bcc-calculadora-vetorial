import { ref, onMounted, onBeforeUnmount } from 'vue';

/** Estado reativo de uma media query (ex.: '(max-width: 30rem)'). */
export function useConsultaMidia(consulta) {
  const lista = window.matchMedia(consulta);
  const corresponde = ref(lista.matches);
  const aoMudar = (evento) => {
    corresponde.value = evento.matches;
  };

  onMounted(() => lista.addEventListener('change', aoMudar));
  onBeforeUnmount(() => lista.removeEventListener('change', aoMudar));

  return corresponde;
}
