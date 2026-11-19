import { ref, computed, watchEffect } from 'vue';
import { ARMAZENAMENTO, TEMAS } from '../config.js';
import { lerArmazenado, salvarArmazenado } from '../utils/armazenamento.js';

const consultaEscuro = window.matchMedia('(prefers-color-scheme: dark)');

// Estado compartilhado por todos os componentes (módulo carregado uma vez).
const escolhaSalva = lerArmazenado(ARMAZENAMENTO.tema, TEMAS.padrao);
const escolha = ref(TEMAS.ciclo.includes(escolhaSalva) ? escolhaSalva : TEMAS.padrao);
const sistemaEscuro = ref(consultaEscuro.matches);
consultaEscuro.addEventListener('change', (evento) => {
  sistemaEscuro.value = evento.matches;
});

const temaEfetivo = computed(() => {
  if (escolha.value === 'sistema') {
    return sistemaEscuro.value ? 'escuro' : 'claro';
  }
  return escolha.value;
});

// O <html> sempre recebe o tema efetivo; o CSS só conhece data-tema.
watchEffect(() => {
  document.documentElement.dataset.tema = temaEfetivo.value;
});

/** Tema da interface com três escolhas: seguir o sistema, claro ou escuro. */
export function useTema() {
  function alternar() {
    const indice = TEMAS.ciclo.indexOf(escolha.value);
    escolha.value = TEMAS.ciclo[(indice + 1) % TEMAS.ciclo.length];
    salvarArmazenado(ARMAZENAMENTO.tema, escolha.value);
  }

  return { escolha, temaEfetivo, alternar };
}
