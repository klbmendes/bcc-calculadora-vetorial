import BotaoTema from './BotaoTema.js';
import BotaoAjuda from './BotaoAjuda.js';

/** Barra do topo: identidade à esquerda, navegação no centro (slot), tema à direita. */
export default {
  name: 'BarraSuperior',
  components: { BotaoTema, BotaoAjuda },
  props: {
    titulo: { type: String, required: true },
    subtitulo: { type: String, default: '' },
  },
  template: `
    <header class="barra-superior">
      <div class="barra-superior__marca">
        <img src="assets/icone.svg" alt="" width="28" height="28">
        <div>
          <h1 class="barra-superior__titulo">{{ titulo }}</h1>
          <p v-if="subtitulo" class="barra-superior__subtitulo">{{ subtitulo }}</p>
        </div>
      </div>
      <div class="barra-superior__navegacao">
        <slot />
      </div>
      <div class="barra-superior__acoes">
        <BotaoAjuda />
        <BotaoTema />
      </div>
    </header>
  `,
};
