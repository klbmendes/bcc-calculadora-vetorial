import { provide } from 'vue';
import BarraSuperior from './BarraSuperior.js';
import SeletorOperacao from './SeletorOperacao.js';
import PainelEntradas from './PainelEntradas.js';
import AreaGrafico from './AreaGrafico.js';
import PainelResultado from './PainelResultado.js';
import HistoricoCalculos from './HistoricoCalculos.js';
import { useCalculadora } from '../composables/useCalculadora.js';
import { useHistorico } from '../composables/useHistorico.js';

/** Tela principal. Cria o estado da calculadora e o compartilha com as áreas via provide/inject. */
export default {
  name: 'TelaCalculadora',
  components: { BarraSuperior, SeletorOperacao, PainelEntradas, AreaGrafico, PainelResultado, HistoricoCalculos },
  props: {
    catalogo: { type: Object, required: true },
  },
  setup(props) {
    const historico = useHistorico();
    const calc = useCalculadora(props.catalogo, { aoCalcular: historico.registrar });

    provide('calculadora', calc);

    return { calc, historico };
  },
  template: `
    <div class="app">
      <BarraSuperior titulo="Calculadora Vetorial" subtitulo="Álgebra Linear">
        <SeletorOperacao
          :operacoes="calc.operacoes.value"
          :selecionada="calc.operacao.value.id"
          :disponivel="calc.operacaoDisponivel"
          @selecionar="calc.selecionarOperacao"
        />
      </BarraSuperior>
      <main id="area-trabalho" class="area-trabalho">
        <PainelEntradas />
        <AreaGrafico />
        <div class="area-resultado">
          <PainelResultado />
          <HistoricoCalculos
            :itens="historico.itens.value"
            @restaurar="calc.restaurar"
            @limpar="historico.limpar"
          />
        </div>
      </main>
    </div>
  `,
};
