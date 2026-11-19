import { inject } from 'vue';
import Icone from './Icone.js';

/** Abre a ajuda (notação, operações e atalhos). Também abre com a tecla "?". */
export default {
  name: 'BotaoAjuda',
  components: { Icone },
  setup() {
    const ajuda = inject('ajuda');
    return { ajuda };
  },
  template: `
    <button type="button" class="botao botao--icone botao--discreto" aria-label="Ajuda e atalhos"
            title="Ajuda e atalhos (?)" aria-keyshortcuts="?" aria-haspopup="dialog" @click="ajuda.abrir">
      <Icone nome="ajuda" />
    </button>
  `,
};
