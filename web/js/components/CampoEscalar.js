import FormulaKatex from './FormulaKatex.js';
import CampoNumero from './CampoNumero.js';

export default {
  name: 'CampoEscalar',
  components: { FormulaKatex, CampoNumero },
  props: {
    valor: { type: String, required: true },
    invalido: { type: Boolean, default: false },
  },
  emits: ['atualizar'],
  template: `
    <label class="campo-escalar">
      <span class="campo-escalar__rotulo">Escalar <FormulaKatex latex="k" /></span>
      <CampoNumero
        :valor="valor"
        :invalido="invalido"
        id-erro="erro-escalar"
        rotulo-sinal="Trocar o sinal do escalar k"
        @atualizar="(texto) => $emit('atualizar', texto)"
      />
      <span v-if="invalido" id="erro-escalar" class="campo-escalar__erro">Digite um número para k.</span>
    </label>
  `,
};
