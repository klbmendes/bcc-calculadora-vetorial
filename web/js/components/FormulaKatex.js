import { ref, watchEffect, onMounted } from 'vue';

/** Renderiza uma expressão LaTeX com KaTeX. Se o KaTeX não carregar, mostra o texto puro. */
export default {
  name: 'FormulaKatex',
  props: {
    latex: { type: String, required: true },
    bloco: { type: Boolean, default: false },
  },
  setup(props) {
    const alvo = ref(null);

    function renderizar() {
      if (!alvo.value) {
        return;
      }
      if (!window.katex) {
        alvo.value.textContent = props.latex;
        return;
      }
      window.katex.render(props.latex, alvo.value, {
        displayMode: props.bloco,
        throwOnError: false,
        output: 'htmlAndMathml',
      });
    }

    onMounted(() => watchEffect(renderizar));

    return { alvo };
  },
  template: `<span ref="alvo" class="formula" :class="{ 'formula--bloco': bloco }"></span>`,
};
