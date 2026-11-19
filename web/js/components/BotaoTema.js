import { computed } from 'vue';
import Icone from './Icone.js';
import { useTema } from '../composables/useTema.js';
import { TEMAS } from '../config.js';

/** Alterna entre seguir o sistema, claro e escuro. O ícone mostra a escolha atual. */
export default {
  name: 'BotaoTema',
  components: { Icone },
  setup() {
    const { escolha, alternar } = useTema();
    const proxima = computed(() => TEMAS.ciclo[(TEMAS.ciclo.indexOf(escolha.value) + 1) % TEMAS.ciclo.length]);
    const rotulo = computed(
      () => `Tema: ${TEMAS.rotulos[escolha.value]}. Mudar para ${TEMAS.rotulos[proxima.value]}`,
    );
    const icone = computed(() => TEMAS.icones[escolha.value]);
    return { icone, rotulo, alternar };
  },
  template: `
    <button type="button" class="botao botao--icone botao--discreto" :aria-label="rotulo" :title="rotulo"
            @click="alternar">
      <Icone :nome="icone" />
    </button>
  `,
};
