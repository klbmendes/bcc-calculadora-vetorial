import FormulaKatex from './FormulaKatex.js';
import { alternarSinal, dividirVetor } from '../utils/numeros.js';

/** O que pode aparecer num número digitado: dígitos, vírgula, ponto, sinais e expoente. */
const CARACTERES_DE_NUMERO = /^[0-9.,+\-−eE\s]*$/;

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
  emits: ['atualizar', 'colar'],
  setup(props, { emit }) {
    function trocarSinal() {
      emit('atualizar', alternarSinal(props.valor));
    }

    // Prevenção de erro: letras e símbolos que nunca formam um número não entram.
    function aoAntesDeDigitar(evento) {
      if (evento.inputType === 'insertText' && evento.data && !CARACTERES_DE_NUMERO.test(evento.data)) {
        evento.preventDefault();
      }
    }

    // Colar "(2; 3; 1)" num campo distribui os valores pelos componentes seguintes.
    function aoColar(evento) {
      const partes = dividirVetor(evento.clipboardData?.getData('text'));
      if (partes.length > 1) {
        evento.preventDefault();
        emit('colar', partes);
      }
    }

    // Enter avança para o próximo campo de número, como numa planilha.
    function aoConfirmar(evento) {
      const campos = [...document.querySelectorAll('.campo-numero input')];
      const proximo = campos[campos.indexOf(evento.target) + 1];
      if (proximo) {
        evento.preventDefault();
        proximo.focus();
      }
    }

    // Na fonte mono o hífen parece solto ("- 1"); ao sair do campo vira o menos tipográfico.
    function aoSair(evento) {
      const texto = evento.target.value;
      if (/^\s*-/.test(texto)) emit('atualizar', texto.replace(/^\s*-/, '−'));
    }

    return { trocarSinal, aoAntesDeDigitar, aoColar, aoConfirmar, aoSair };
  },
  template: `
    <span class="campo-numero">
      <input
        class="na-linha"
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
        @beforeinput="aoAntesDeDigitar"
        @paste="aoColar"
        @keydown.enter="aoConfirmar"
        @blur="aoSair"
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
