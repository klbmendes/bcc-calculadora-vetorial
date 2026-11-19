import FormulaKatex from './FormulaKatex.js';

/**
 * A resposta da operação, grifada com marca-texto. O grifo é redesenhado
 * (da esquerda para a direita) sempre que a resposta muda.
 */
export default {
  name: 'RespostaGrifada',
  components: { FormulaKatex },
  props: {
    latex: { type: String, required: true },
  },
  template: `
    <p class="resposta">
      <span :key="latex" class="resposta__grifo"><FormulaKatex :latex="latex" /></span>
    </p>
  `,
};
