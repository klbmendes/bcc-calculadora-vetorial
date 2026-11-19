import FormulaKatex from './FormulaKatex.js';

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
    function entrar(passo) {
      emit('destacar', passo.componente);
    }
    function sair() {
      emit('destacar', null);
    }
    return { entrar, sair };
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
        :aria-describedby="passo.componente !== null ? idDica : undefined"
        @mouseenter="entrar(passo)"
        @mouseleave="sair"
        @focus="entrar(passo)"
        @blur="sair"
      >
        <span class="passo-a-passo__numero" aria-hidden="true">{{ indice + 1 }}</span>
        <div class="passo-a-passo__conteudo">
          <span class="passo-a-passo__descricao">{{ passo.descricao }}</span>
          <span class="passo-a-passo__conta"><FormulaKatex :latex="passo.latex" /></span>
        </div>
      </li>
    </ol>
  `,
};
