import { provide, ref, onMounted, onBeforeUnmount } from 'vue';
import BarraSuperior from './BarraSuperior.js';
import PainelEntradas from './PainelEntradas.js';
import AreaGrafico from './AreaGrafico.js';
import PainelResultado from './PainelResultado.js';
import HistoricoCalculos from './HistoricoCalculos.js';
import AvisoDesfazer from './AvisoDesfazer.js';
import PainelAjuda from './PainelAjuda.js';
import { useCalculadora } from '../composables/useCalculadora.js';
import { useHistorico } from '../composables/useHistorico.js';
import { useDesfazer } from '../composables/useDesfazer.js';
import { subscrito } from '../utils/numeros.js';
import { descartadosParaAviso } from '../utils/regras.js';
import { INTERFACE } from '../config.js';

/** Elementos onde o teclado é do usuário (Ctrl+Z desfaz a digitação, não a ação). */
const EDITAVEIS = 'input, textarea, [contenteditable="true"]';

const juntarComE = (itens) => (itens.length > 1 ? `${itens.slice(0, -1).join(', ')} e ${itens.at(-1)}` : itens[0]);

/**
 * Tela principal. Cria o estado da calculadora e o compartilha com as áreas via
 * provide/inject; aqui também ficam o desfazer, os atalhos de teclado e a ajuda.
 */
export default {
  name: 'TelaCalculadora',
  components: {
    BarraSuperior, PainelEntradas, AreaGrafico, PainelResultado, HistoricoCalculos,
    AvisoDesfazer, PainelAjuda,
  },
  props: {
    catalogo: { type: Object, required: true },
  },
  setup(props) {
    const historico = useHistorico();
    const nucleo = useCalculadora(props.catalogo, { aoCalcular: historico.registrar });
    const desfazer = useDesfazer();

    /** Envolve uma ação que apaga dados: guarda o estado antes e oferece "Desfazer". */
    function protegida(mensagem, acao) {
      return (...argumentos) => {
        const antes = nucleo.instantaneo();
        acao(...argumentos);
        desfazer.oferecer(mensagem, () => nucleo.restaurar(antes));
      };
    }

    const calc = {
      ...nucleo,
      zerar: protegida('Campos apagados.', nucleo.zerar),
      carregarExemplo: protegida('Exemplo carregado.', nucleo.carregarExemplo),
      trocarVetores: protegida('Vetores trocados.', nucleo.trocarVetores),
      restaurar: protegida('Cálculo do histórico reaberto.', nucleo.restaurar),
      definirDimensao,
    };

    /** Diminuir a dimensão descarta os últimos componentes: se havia algo neles, oferece desfazer. */
    function definirDimensao(nova) {
      const visiveis = nucleo.vetoresAtivos.value.map((indice) => nucleo.nomesVetores.value[indice]);
      const aviso = descartadosParaAviso(nucleo.componentesDescartados(nova), visiveis);
      const descartados = aviso.itens.map(({ vetor, componente }) => `${vetor}${subscrito(componente)}`);
      if (!descartados.length) {
        nucleo.definirDimensao(nova);
        return;
      }
      const quais = descartados.length > INTERFACE.maximoListado ? `${descartados.length} componentes` : juntarComE(descartados);
      const onde = aviso.foraDaOperacao ? ', fora desta operação,' : '';
      protegida(`Dimensão ${nova}: ${quais}${onde} ${descartados.length > 1 ? 'saíram' : 'saiu'} da conta.`, nucleo.definirDimensao)(nova);
    }

    function limparHistorico() {
      const antes = historico.itens.value;
      historico.limpar();
      desfazer.oferecer('Histórico limpo.', () => historico.definirItens(antes));
    }

    const ajudaAberta = ref(false);
    provide('calculadora', calc);
    provide('ajuda', { aberta: ajudaAberta, abrir: () => (ajudaAberta.value = true) });

    // Atalhos: Alt+1…n escolhe a operação, Ctrl+Z desfaz a última ação, "?" abre a ajuda.
    function aoTeclar(evento) {
      const editando = evento.target.closest?.(EDITAVEIS);
      if (evento.altKey && /^[1-9]$/.test(evento.key)) {
        const operacao = calc.operacoes.value[Number(evento.key) - 1];
        if (operacao) {
          evento.preventDefault();
          calc.selecionarOperacao(operacao.id);
        }
      } else if ((evento.ctrlKey || evento.metaKey) && evento.key.toLowerCase() === 'z' && !editando && desfazer.aviso.value) {
        evento.preventDefault();
        desfazer.desfazer();
      } else if (evento.key === '?' && !editando) {
        evento.preventDefault();
        ajudaAberta.value = true;
      }
    }

    onMounted(() => window.addEventListener('keydown', aoTeclar));
    onBeforeUnmount(() => window.removeEventListener('keydown', aoTeclar));

    return { calc, historico, desfazer, limparHistorico, ajudaAberta };
  },
  template: `
    <div class="app">
      <BarraSuperior titulo="Calculadora Vetorial" subtitulo="álgebra linear" />

      <main id="area-trabalho" class="area-trabalho">
        <PainelEntradas />
        <AreaGrafico />
        <div class="area-resultado">
          <PainelResultado />
          <HistoricoCalculos
            :itens="historico.itens.value"
            @restaurar="calc.restaurar"
            @limpar="limparHistorico"
          />
        </div>
      </main>
      <AvisoDesfazer :aviso="desfazer.aviso.value" @desfazer="desfazer.desfazer" @dispensar="desfazer.dispensar" />
      <PainelAjuda v-model:aberto="ajudaAberta" />
    </div>
  `,
};
