import { ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue';
import FormulaKatex from './FormulaKatex.js';

/**
 * Escolha da operação no próprio sinal da conta, como no caderno: o botão mostra a
 * conta da operação atual (a·b, vinda do catálogo) e abre a lista de operações logo
 * abaixo. Operações que não valem na dimensão atual continuam na lista, com o motivo.
 * Na lista, setas percorrem, Enter ou espaço escolhem e Esc fecha; Alt+1…n vale de
 * qualquer lugar da tela (TelaCalculadora).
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
    const aberta = ref(false);
    const raiz = ref(null);
    const botao = ref(null);
    const opcoes = ref([]);

    const indiceAtual = computed(() => Math.max(0, props.operacoes.findIndex((op) => op.id === props.selecionada)));
    const atual = computed(() => props.operacoes[indiceAtual.value]);

    async function abrir() {
      aberta.value = true;
      await nextTick();
      opcoes.value[indiceAtual.value]?.focus();
    }

    function fechar(devolverFoco = true) {
      aberta.value = false;
      if (devolverFoco) botao.value?.focus();
    }

    function escolher(operacao) {
      emit('selecionar', operacao.id);
      fechar();
    }

    function navegar(evento, indice) {
      const total = props.operacoes.length;
      const destino = {
        ArrowDown: (indice + 1) % total,
        ArrowUp: (indice - 1 + total) % total,
        Home: 0,
        End: total - 1,
      }[evento.key];
      if (destino !== undefined) {
        evento.preventDefault();
        opcoes.value[destino]?.focus();
      } else if (evento.key === 'Enter' || evento.key === ' ') {
        evento.preventDefault();
        escolher(props.operacoes[indice]);
      } else if (evento.key === 'Escape') {
        evento.preventDefault();
        fechar();
      } else if (evento.key === 'Tab') {
        fechar(false);
      }
    }

    // Tocar fora da lista fecha sem escolher.
    function aoTocarFora(evento) {
      if (aberta.value && !raiz.value?.contains(evento.target)) fechar(false);
    }
    onMounted(() => document.addEventListener('pointerdown', aoTocarFora));
    onBeforeUnmount(() => document.removeEventListener('pointerdown', aoTocarFora));

    const latexRestricao = (operacao) => `\\text{só em }\\mathbb{R}^{${operacao.dimensaoExigida}}`;

    return { aberta, raiz, botao, opcoes, atual, abrir, fechar, escolher, navegar, latexRestricao };
  },
  template: `
    <div ref="raiz" class="seletor-operacao">
      <button
        ref="botao"
        type="button"
        class="seletor-operacao__conta na-linha na-linha--pontilhado"
        aria-haspopup="listbox"
        :aria-expanded="aberta"
        aria-controls="lista-operacoes"
        :aria-label="'Operação: ' + atual.nome + (disponivel(atual) ? '' : ', disponível apenas em dimensão ' + atual.dimensaoExigida) + '. Trocar a operação'"
        @click="aberta ? fechar() : abrir()"
        @keydown.down.prevent="abrir"
      ><FormulaKatex :latex="atual.simboloLatex" /></button>
      <p class="seletor-operacao__nome" aria-hidden="true">
        {{ atual.nome }}<template v-if="!disponivel(atual)">, <FormulaKatex :latex="latexRestricao(atual)" /></template>
      </p>

      <ul v-show="aberta" id="lista-operacoes" class="seletor-operacao__lista" role="listbox" aria-label="Operação">
        <li
          v-for="(operacao, indice) in operacoes"
          :key="operacao.id"
          :ref="(el) => (opcoes[indice] = el)"
          role="option"
          tabindex="-1"
          class="seletor-operacao__opcao"
          :class="{ 'seletor-operacao__opcao--indisponivel': !disponivel(operacao) }"
          :aria-selected="operacao.id === selecionada"
          :aria-keyshortcuts="'Alt+' + (indice + 1)"
          @click="escolher(operacao)"
          @keydown="navegar($event, indice)"
        >
          <span class="seletor-operacao__simbolo" aria-hidden="true"><FormulaKatex :latex="operacao.simboloLatex" /></span>
          <span class="seletor-operacao__rotulo">{{ operacao.nome }}</span>
          <span v-if="!disponivel(operacao)" class="seletor-operacao__restricao">
            <span aria-hidden="true"><FormulaKatex :latex="latexRestricao(operacao)" /></span>
            <span class="visualmente-oculto">(disponível apenas em dimensão {{ operacao.dimensaoExigida }})</span>
          </span>
        </li>
      </ul>
    </div>
  `,
};
