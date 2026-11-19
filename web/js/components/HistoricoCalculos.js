import FormulaKatex from './FormulaKatex.js';
import Icone from './Icone.js';

/** Últimos cálculos; clicar num item restaura as entradas daquele cálculo. */
export default {
  name: 'HistoricoCalculos',
  components: { FormulaKatex, Icone },
  props: {
    itens: { type: Array, required: true },
  },
  emits: ['restaurar', 'limpar'],
  template: `
    <section class="historico" aria-labelledby="titulo-historico">
      <header class="historico__cabecalho">
        <h2 id="titulo-historico" class="rotulo-secao">Histórico</h2>
        <button v-if="itens.length" type="button" class="botao botao--discreto historico__limpar" @click="$emit('limpar')">
          <Icone nome="lixeira" /> Limpar
        </button>
      </header>
      <p v-if="!itens.length" class="historico__vazio">Os cálculos que você fizer aparecem aqui para reabrir depois.</p>
      <ol v-else class="historico__lista">
        <li v-for="item in itens" :key="item.registradoEm">
          <button type="button" class="historico__item" @click="$emit('restaurar', item)">
            <span class="historico__operacao">{{ item.operacaoNome }} · dimensão {{ item.dimensao }}</span>
            <span class="historico__expressao"><FormulaKatex :latex="item.expressaoLatex" /></span>
          </button>
        </li>
      </ol>
    </section>
  `,
};
