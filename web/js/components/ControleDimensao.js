import { ref, computed, nextTick } from 'vue';

/** Escolha da dimensão (n) dos vetores, como um grupo segmentado dentro dos limites do catálogo. */
export default {
  name: 'ControleDimensao',
  props: {
    valor: { type: Number, required: true },
    minima: { type: Number, required: true },
    maxima: { type: Number, required: true },
    /** Dimensões que ganham destaque (ex.: as que podem ser desenhadas). */
    destacadas: { type: Array, default: () => [] },
  },
  emits: ['alterar'],
  setup(props, { emit }) {
    const grupo = ref(null);
    const opcoes = computed(() =>
      Array.from({ length: props.maxima - props.minima + 1 }, (_, i) => props.minima + i),
    );

    function navegar(evento) {
      const passo = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[evento.key];
      if (passo) {
        evento.preventDefault();
        emit('alterar', props.valor + passo);
        nextTick(() => grupo.value?.querySelector('[aria-checked="true"]')?.focus());
      }
    }

    return { grupo, opcoes, navegar };
  },
  template: `
    <div class="controle-dimensao">
      <div class="controle-dimensao__cabecalho">
        <span id="rotulo-dimensao" class="rotulo-secao">Dimensão</span>
        <span class="controle-dimensao__dica">componentes por vetor</span>
      </div>
      <div ref="grupo" class="controle-dimensao__opcoes" role="radiogroup" aria-labelledby="rotulo-dimensao" @keydown="navegar">
        <button
          v-for="n in opcoes"
          :key="n"
          type="button"
          role="radio"
          class="controle-dimensao__opcao"
          :title="destacadas.includes(n) ? 'Dimensão ' + n + ': vetores desenhados no gráfico' : undefined"
          :aria-checked="valor === n"
          :tabindex="valor === n ? 0 : -1"
          @click="$emit('alterar', n)"
        >{{ n }}</button>
      </div>
    </div>
  `,
};
