import FormulaKatex from './FormulaKatex.js';
import { sobrescrito } from '../utils/numeros.js';

/** Contas anteriores, escritas na folha; tocar numa conta reabre as entradas dela. */
export default {
  name: 'HistoricoCalculos',
  components: { FormulaKatex },
  props: {
    itens: { type: Array, required: true },
  },
  emits: ['restaurar', 'limpar'],
  setup() {
    return { sobrescrito };
  },
  template: `
    <section class="historico folha folha--sem-margem" aria-labelledby="titulo-historico">
      <header class="historico__cabecalho">
        <h2 id="titulo-historico" class="rotulo-secao">Contas anteriores</h2>
        <button v-if="itens.length" type="button" class="link-acao" @click="$emit('limpar')">limpar</button>
      </header>
      <p v-if="!itens.length" class="historico__vazio">As contas que você fizer ficam aqui para reabrir depois.</p>
      <ol v-else class="historico__lista">
        <li v-for="item in itens" :key="item.registradoEm">
          <button type="button" class="historico__item" @click="$emit('restaurar', item)">
            <span class="historico__operacao">{{ item.operacaoNome }}, ℝ{{ sobrescrito(item.dimensao) }}</span>
            <span class="historico__expressao"><FormulaKatex :latex="item.expressaoLatex" /></span>
          </button>
        </li>
      </ol>
    </section>
  `,
};
