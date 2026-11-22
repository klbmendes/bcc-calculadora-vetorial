import { computed } from 'vue';
import { sobrescrito } from '../utils/numeros.js';

/**
 * Dimensão dos vetores escrita na folha: "vetores em ℝ²", com a lista ao tocar.
 * É um <select> nativo (teclado, leitor de tela e celular de graça), agrupado entre
 * as dimensões que viram desenho e as que viram barras, para a fronteira ficar à vista.
 */
export default {
  name: 'ControleDimensao',
  props: {
    valor: { type: Number, required: true },
    minima: { type: Number, required: true },
    maxima: { type: Number, required: true },
    /** Dimensões que viram desenho; as outras viram barras por componente. */
    destacadas: { type: Array, default: () => [] },
  },
  emits: ['alterar'],
  setup(props) {
    const opcoes = computed(() =>
      Array.from({ length: props.maxima - props.minima + 1 }, (_, i) => props.minima + i),
    );
    const grupos = computed(() => [
      { rotulo: 'viram desenho', dimensoes: opcoes.value.filter((n) => props.destacadas.includes(n)) },
      { rotulo: 'viram barras por componente', dimensoes: opcoes.value.filter((n) => !props.destacadas.includes(n)) },
    ].filter((grupo) => grupo.dimensoes.length));

    const nome = (n) => `ℝ${sobrescrito(n)}`;
    return { grupos, nome };
  },
  template: `
    <p class="controle-dimensao">
      <label for="escolha-dimensao">vetores em</label>
      <span class="controle-dimensao__escolha">
        <select id="escolha-dimensao" class="na-linha na-linha--pontilhado" :value="valor" @change="$emit('alterar', Number($event.target.value))">
          <optgroup v-for="grupo in grupos" :key="grupo.rotulo" :label="grupo.rotulo">
            <option v-for="n in grupo.dimensoes" :key="n" :value="n">{{ nome(n) }}</option>
          </optgroup>
        </select>
      </span>
    </p>
  `,
};
