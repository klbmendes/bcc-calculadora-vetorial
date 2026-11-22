import { ref, onMounted, onUpdated, nextTick } from 'vue';
import FormulaKatex from './FormulaKatex.js';
import { encaixarNaPauta } from '../utils/pauta.js';

let proximaLista = 0;

/**
 * Lista dos passos da conta. Passar o mouse (ou o foco do teclado) num passo
 * que se refere a um componente avisa o gráfico para grifar aquele componente.
 */
export default {
  name: 'PassoAPasso',
  components: { FormulaKatex },
  props: {
    passos: { type: Array, required: true },
    destacado: { type: Number, default: null },
    /** Id da dica que explica o destaque no gráfico, lida ao focar um passo. */
    idDica: { type: String, default: undefined },
  },
  emits: ['destacar'],
  setup(_, { emit }) {
    // Prefixo único por lista: o item focável é nomeado pela própria descrição e conta.
    const prefixo = `passo-${++proximaLista}`;
    const idDe = (indice, parte) => `${prefixo}-${indice}-${parte}`;
    function entrar(passo) {
      emit('destacar', passo.componente);
    }
    function sair() {
      emit('destacar', null);
    }
    // Contas com fração ocupam mais de uma linha: a altura é arredondada para a pauta.
    const contas = ref([]);
    async function encaixar() {
      await nextTick();
      requestAnimationFrame(() => contas.value.forEach(encaixarNaPauta));
    }
    onMounted(() => {
      encaixar();
      document.fonts?.ready.then(encaixar);
    });
    onUpdated(encaixar);

    return { idDe, entrar, sair, contas };
  },
  template: `
    <ol class="passo-a-passo">
      <li
        v-for="(passo, indice) in passos"
        :key="indice"
        class="passo-a-passo__item"
        :class="{
          'passo-a-passo__item--ligado': passo.componente !== null,
          'passo-a-passo__item--ativo': passo.componente !== null && passo.componente === destacado,
        }"
        :tabindex="passo.componente !== null ? 0 : undefined"
        :aria-labelledby="passo.componente !== null ? idDe(indice, 'descricao') + ' ' + idDe(indice, 'conta') : undefined"
        :aria-describedby="passo.componente !== null ? idDica : undefined"
        @mouseenter="entrar(passo)"
        @mouseleave="sair"
        @focus="entrar(passo)"
        @blur="sair"
      >
        <span class="passo-a-passo__numero" aria-hidden="true">({{ indice + 1 }})</span>
        <div class="passo-a-passo__conteudo">
          <span :id="idDe(indice, 'descricao')" class="passo-a-passo__descricao">{{ passo.descricao }}</span>
          <span :ref="(el) => (contas[indice] = el)" :id="idDe(indice, 'conta')" class="passo-a-passo__conta" tabindex="-1"><FormulaKatex :latex="passo.latex" /></span>
        </div>
      </li>
    </ol>
  `,
};
