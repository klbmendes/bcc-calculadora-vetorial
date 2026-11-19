import { ref } from 'vue';
import FormulaKatex from './FormulaKatex.js';

/**
 * Escolha da operação, montada a partir do catálogo. É um grupo de opções (radiogroup):
 * escolher uma operação muda a tela inteira, não um painel. Operações que não valem na
 * dimensão atual continuam visíveis e clicáveis, com o motivo à vista.
 * Setas percorrem as opções; Alt+1…n escolhe pela posição.
 */
export default {
  name: 'SeletorOperacao',
  components: { FormulaKatex },
  props: {
    operacoes: { type: Array, required: true },
    selecionada: { type: String, required: true },
    disponivel: { type: Function, required: true },
  },
  emits: ['selecionar'],
  setup(props, { emit }) {
    const abas = ref([]);

    function navegar(evento, indiceAtual) {
      const passo = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[evento.key];
      if (!passo) {
        return;
      }
      evento.preventDefault();
      const total = props.operacoes.length;
      const proximo = (indiceAtual + passo + total) % total;
      emit('selecionar', props.operacoes[proximo].id);
      abas.value[proximo]?.focus();
    }

    return { abas, navegar };
  },
  template: `
    <div class="seletor-operacao" role="radiogroup" aria-label="Operação">
      <button
        v-for="(operacao, indice) in operacoes"
        :key="operacao.id"
        :ref="(el) => (abas[indice] = el)"
        type="button"
        role="radio"
        class="seletor-operacao__aba"
        :class="{ 'seletor-operacao__aba--indisponivel': !disponivel(operacao) }"
        :aria-checked="operacao.id === selecionada"
        :aria-keyshortcuts="'Alt+' + (indice + 1)"
        :tabindex="operacao.id === selecionada ? 0 : -1"
        @click="$emit('selecionar', operacao.id)"
        @keydown="navegar($event, indice)"
      >
        <span class="seletor-operacao__simbolo"><FormulaKatex :latex="operacao.simboloLatex" /></span>
        <span class="seletor-operacao__nome">{{ operacao.nome }}</span>
        <span v-if="!disponivel(operacao)" class="seletor-operacao__restricao">
          <span aria-hidden="true">só em <FormulaKatex :latex="'\\\\mathbb{R}^{' + operacao.dimensaoExigida + '}'" /></span>
          <span class="visualmente-oculto">(disponível apenas em dimensão {{ operacao.dimensaoExigida }})</span>
        </span>
      </button>
    </div>
  `,
};
