import { ref, computed, watch, inject, onMounted } from 'vue';
import FormulaKatex from './FormulaKatex.js';
import Icone from './Icone.js';
import TextoMatematico from './TextoMatematico.js';

/** Atalhos de teclado mostrados na ajuda. As teclas reais ficam nos componentes que as tratam. */
const ATALHOS_FIXOS = [
  { teclas: ['↑', '↓'], acao: 'Percorrem a lista de operações e a de dimensões' },
  { teclas: ['Enter'], acao: 'Vai para o próximo campo' },
  { teclas: ['Ctrl', 'Z'], acao: 'Desfaz apagar, usar exemplo, trocar, reabrir uma conta, limpar as contas ou diminuir a dimensão' },
  { teclas: ['Setas'], acao: 'No gráfico: move a vista (2D) ou gira (3D)' },
  { teclas: ['+', '−'], acao: 'No gráfico: aproxima e afasta' },
  { teclas: ['0'], acao: 'No gráfico: centraliza a vista' },
  { teclas: ['?'], acao: 'Abre esta ajuda' },
];

/** Ajuda: como usar, notação, o que cada operação significa (do catálogo) e atalhos. */
export default {
  name: 'PainelAjuda',
  components: { FormulaKatex, Icone, TextoMatematico },
  props: {
    aberto: { type: Boolean, default: false },
  },
  emits: ['update:aberto'],
  setup(props, { emit }) {
    const calc = inject('calculadora');
    const dialogo = ref(null);

    function sincronizar(aberto) {
      const elemento = dialogo.value;
      if (!elemento) return;
      if (aberto && !elemento.open) elemento.showModal();
      if (!aberto && elemento.open) elemento.close();
    }

    onMounted(() => sincronizar(props.aberto));
    watch(() => props.aberto, sincronizar);

    // Aberta pela tecla "?", o foco estava no corpo da página; ao fechar, volta ao botão de ajuda.
    function fechar() {
      emit('update:aberto', false);
      requestAnimationFrame(() => {
        if (document.activeElement === document.body) document.querySelector('[aria-keyshortcuts="?"]')?.focus();
      });
    }

    // O intervalo de Alt+n acompanha o catálogo: com mais operações, a ajuda se atualiza sozinha.
    const atalhos = computed(() => [
      { teclas: ['Alt', `1…${calc.operacoes.value.length}`], acao: 'Escolhe a operação pela posição na lista' },
      ...ATALHOS_FIXOS,
    ]);

    return { calc, dialogo, fechar, atalhos };
  },
  template: `
    <dialog ref="dialogo" class="ajuda" aria-labelledby="titulo-ajuda" @close="fechar" @cancel="fechar">
      <header class="ajuda__cabecalho">
        <h2 id="titulo-ajuda" class="ajuda__titulo">Como usar a calculadora</h2>
        <button type="button" class="botao botao--icone botao--discreto" aria-label="Fechar a ajuda" @click="fechar">
          <Icone nome="fechar" />
        </button>
      </header>

      <div class="ajuda__corpo">
        <section class="ajuda__secao">
          <h3 class="rotulo-secao">Em três passos</h3>
          <ol class="ajuda__passos">
            <li>Escolha a dimensão e toque no sinal da conta para trocar a operação.</li>
            <li>Digite os componentes; a conta é refeita a cada mudança.</li>
            <li>Passe o mouse (ou o foco) numa conta da solução para ver no gráfico o componente que ela calcula.</li>
          </ol>
        </section>

        <section class="ajuda__secao">
          <h3 class="rotulo-secao">Notação</h3>
          <dl class="ajuda__lista">
            <div><dt><FormulaKatex latex="\\vec{a},\\ \\vec{b}" /></dt><dd>Vetores de entrada; cada um tem a sua cor de caneta.</dd></div>
            <div><dt><FormulaKatex latex="\\vec{c}" /></dt><dd>O resultado, sempre em vermelho.</dd></div>
            <div><dt><FormulaKatex latex="\\mathbb{R}^{n}" /></dt><dd>Vetores com n componentes; 2 e 3 viram desenho, acima disso, barras.</dd></div>
            <div><dt><FormulaKatex latex="(2;\\ 3{,}5)" /></dt><dd>Componentes separados por ponto e vírgula, porque a vírgula é a decimal.</dd></div>
          </dl>
        </section>

        <section class="ajuda__secao">
          <h3 class="rotulo-secao">O que cada operação mostra</h3>
          <dl class="ajuda__lista ajuda__lista--operacoes">
            <div v-for="operacao in calc.operacoes.value" :key="operacao.id">
              <dt><FormulaKatex :latex="operacao.simboloLatex" /> <span>{{ operacao.nome }}</span></dt>
              <dd><TextoMatematico :texto="operacao.explicacao" /></dd>
            </div>
          </dl>
        </section>

        <section class="ajuda__secao">
          <h3 class="rotulo-secao">Teclado</h3>
          <dl class="ajuda__lista ajuda__lista--atalhos">
            <div v-for="atalho in atalhos" :key="atalho.acao">
              <dt><kbd v-for="tecla in atalho.teclas" :key="tecla">{{ tecla }}</kbd></dt>
              <dd>{{ atalho.acao }}</dd>
            </div>
          </dl>
        </section>

        <section class="ajuda__secao">
          <h3 class="rotulo-secao">Na sala de aula</h3>
          <p>Em projetor, prefira o tema claro: o escuro perde contraste com a luz da sala.</p>
        </section>
      </div>
    </dialog>
  `,
};
