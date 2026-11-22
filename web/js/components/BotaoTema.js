import { computed } from 'vue';
import { useTema } from '../composables/useTema.js';
import { TEMAS } from '../config.js';

/** Alterna entre seguir o sistema, claro e escuro; a palavra diz a escolha atual. */
export default {
  name: 'BotaoTema',
  setup() {
    const { escolha, alternar } = useTema();
    const proxima = computed(() => TEMAS.ciclo[(TEMAS.ciclo.indexOf(escolha.value) + 1) % TEMAS.ciclo.length]);
    const rotulo = computed(
      () => `Tema: ${TEMAS.rotulos[escolha.value]}. Mudar para ${TEMAS.rotulos[proxima.value]}`,
    );
    const texto = computed(() => `tema ${TEMAS.rotulos[escolha.value]}`);
    return { texto, rotulo, alternar };
  },
  template: `
    <button type="button" class="link-acao" :aria-label="rotulo" @click="alternar">{{ texto }}</button>
  `,
};
