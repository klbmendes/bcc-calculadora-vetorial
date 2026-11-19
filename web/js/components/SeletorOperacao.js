import { ref } from 'vue';
import FormulaKatex from './FormulaKatex.js';

/**
 * Abas de operação, montadas a partir do catálogo. Operações que não valem na
 * dimensão atual continuam visíveis, mas desabilitadas e com o motivo no título.
 * Setas do teclado navegam entre as abas (padrão WAI-ARIA de tablist).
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

    function motivo(operacao) {
      return props.disponivel(operacao)
        ? operacao.descricao
        : `Disponível apenas em dimensão ${operacao.dimensaoExigida}.`;
    }

    function navegar(evento, indiceAtual) {
      const passo = { ArrowRight: 1, ArrowLeft: -1 }[evento.key];
      if (!passo) {
        return;
      }
      evento.preventDefault();
      const total = props.operacoes.length;
      const proximo = (indiceAtual + passo + total) % total;
      emit('selecionar', props.operacoes[proximo].id);
      abas.value[proximo]?.focus();
    }

    return { abas, motivo, navegar };
  },
  template: `
    <div class="seletor-operacao" role="tablist" aria-label="Operação">
      <button
        v-for="(operacao, indice) in operacoes"
        :key="operacao.id"
        :ref="(el) => (abas[indice] = el)"
        type="button"
        role="tab"
        class="seletor-operacao__aba"
        :class="{ 'seletor-operacao__aba--indisponivel': !disponivel(operacao) }"
        :aria-selected="operacao.id === selecionada"
        aria-controls="area-trabalho"
        :tabindex="operacao.id === selecionada ? 0 : -1"
        :title="motivo(operacao)"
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
