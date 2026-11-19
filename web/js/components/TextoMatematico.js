import { computed } from 'vue';
import FormulaKatex from './FormulaKatex.js';

/**
 * Texto corrido com notação matemática entre cifrões, como vem do catálogo:
 * "Coloque $\vec{b}$ na ponta de $\vec{a}$". Os trechos entre $…$ viram KaTeX,
 * para a frase usar a mesma notação dos campos e da conta.
 */
export default {
  name: 'TextoMatematico',
  components: { FormulaKatex },
  props: {
    texto: { type: String, required: true },
  },
  setup(props) {
    // Em "a $x$ b".split('$'), as posições ímpares são as fórmulas.
    const trechos = computed(() =>
      props.texto
        .split('$')
        .map((conteudo, indice) => ({ conteudo, formula: indice % 2 === 1 }))
        .filter((trecho) => trecho.conteudo),
    );
    return { trechos };
  },
  template: `
    <span class="texto-matematico"><template v-for="(trecho, indice) in trechos" :key="indice"><FormulaKatex
      v-if="trecho.formula" :latex="trecho.conteudo" /><template v-else>{{ trecho.conteudo }}</template></template></span>
  `,
};
