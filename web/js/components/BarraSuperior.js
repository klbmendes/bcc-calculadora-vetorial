import BotaoTema from './BotaoTema.js';
import BotaoAjuda from './BotaoAjuda.js';

/** Cabeçalho da folha: o nome do app à esquerda, ajuda e tema como palavras à direita. */
export default {
  name: 'BarraSuperior',
  components: { BotaoTema, BotaoAjuda },
  props: {
    titulo: { type: String, required: true },
    subtitulo: { type: String, default: '' },
  },
  template: `
    <header class="barra-superior">
      <h1 class="barra-superior__marca">
        <span class="barra-superior__titulo">{{ titulo }}</span>
        <span v-if="subtitulo" class="barra-superior__subtitulo">{{ subtitulo }}</span>
      </h1>
      <div class="barra-superior__acoes">
        <BotaoAjuda />
        <BotaoTema />
      </div>
    </header>
  `,
};
