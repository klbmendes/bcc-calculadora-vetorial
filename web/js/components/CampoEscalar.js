import FormulaKatex from './FormulaKatex.js';
import CampoNumero from './CampoNumero.js';

/** O escalar escrito na folha: "k =" e o traço do campo. */
export default {
  name: 'CampoEscalar',
  components: { FormulaKatex, CampoNumero },
  props: {
    valor: { type: String, required: true },
    invalido: { type: Boolean, default: false },
  },
  emits: ['atualizar'],
  template: `
    <div class="campo-escalar">
      <p class="campo-escalar__linha">
        <span aria-hidden="true"><FormulaKatex latex="k =" /></span>
        <CampoNumero
          :valor="valor"
          :invalido="invalido"
          rotulo="Escalar k"
          id-erro="erro-escalar"
          rotulo-sinal="Trocar o sinal do escalar k"
          @atualizar="(texto) => $emit('atualizar', texto)"
        />
      </p>
      <p v-if="invalido" id="erro-escalar" class="campo-escalar__erro">Digite um número para k.</p>
    </div>
  `,
};
