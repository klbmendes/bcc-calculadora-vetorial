import { inject } from 'vue';

/** Abre a ajuda (notação, operações e atalhos). Também abre com a tecla "?". */
export default {
  name: 'BotaoAjuda',
  setup() {
    const ajuda = inject('ajuda');
    return { ajuda };
  },
  template: `
    <button type="button" class="link-acao" aria-keyshortcuts="?" aria-haspopup="dialog" @click="ajuda.abrir">
      ajuda<span class="barra-superior__extra"> e atalhos</span>
    </button>
  `,
};
