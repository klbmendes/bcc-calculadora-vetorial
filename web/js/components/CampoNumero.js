import FormulaKatex from './FormulaKatex.js';
import { alternarSinal } from '../utils/numeros.js';

/**
 * Campo de um número digitado. Em telas de toque ganha um botão ± ao lado,
 * porque o teclado decimal do iPhone não tem a tecla de menos.
 */
export default {
  name: 'CampoNumero',
  components: { FormulaKatex },
  props: {
    valor: { type: String, required: true },
    invalido: { type: Boolean, default: false },
    /** Nome acessível do campo, quando o rótulo visível não basta. */
    rotulo: { type: String, default: undefined },
    /** Id da mensagem de erro, ligada só enquanto o campo está inválido. */
    idErro: { type: String, default: undefined },
    rotuloSinal: { type: String, required: true },
  },
  emits: ['atualizar'],
  setup(props, { emit }) {
    function trocarSinal() {
      emit('atualizar', alternarSinal(props.valor));
    }
    return { trocarSinal };
  },
  template: `
    <span class="campo-numero">
      <input
        :value="valor"
        type="text"
        inputmode="decimal"
        autocomplete="off"
        spellcheck="false"
        :aria-invalid="invalido"
        :aria-describedby="invalido ? idErro : undefined"
        :aria-label="rotulo"
        @input="$emit('atualizar', $event.target.value)"
        @focus="$event.target.select()"
      >
      <button
        type="button"
        class="campo-numero__sinal"
        tabindex="-1"
        :aria-label="rotuloSinal"
        @mousedown.prevent
        @click="trocarSinal"
      ><FormulaKatex latex="\\pm" /></button>
    </span>
  `,
};
