import { ref, watch, onMounted, onBeforeUnmount } from 'vue';
import { carregarPlotly } from '../services/plotly.js';
import { ajusteDaVista } from '../graficos/teclado.js';
import { GRAFICO } from '../config.js';

// Sem "responsive": o ResizeObserver abaixo já acompanha o contêiner (inclusive a janela).
const CONFIG_PLOTLY = Object.freeze({
  displaylogo: false,
  locale: GRAFICO.locale,
  scrollZoom: true,
  modeBarButtonsToRemove: ['select2d', 'lasso2d', 'autoScale2d', 'toggleSpikelines', 'resetCameraLastSave3d'],
});

/**
 * Envolve o Plotly: espera a biblioteca chegar, desenha a figura recebida e
 * acompanha o tamanho do contêiner. Enquanto o Plotly carrega (ou se falhar),
 * mostra um aviso no lugar da figura; o resto da tela segue funcionando.
 */
export default {
  name: 'GraficoPlotly',
  props: {
    figura: { type: Object, required: true },
    /** Ajustes de interação que dependem do contexto (ex.: { scrollZoom }). */
    opcoes: { type: Object, default: () => ({}) },
    rotulo: { type: String, required: true },
    /** Explicação das teclas de navegação, mostrada quando o gráfico recebe foco. */
    teclas: { type: String, required: true },
  },
  emits: ['centralizar'],
  setup(props, { emit }) {
    const alvo = ref(null);
    /** 'carregando' | 'pronto' | 'falhou' */
    const estado = ref('carregando');
    let observador = null;

    // O Plotly só anima entre figuras do mesmo tipo: de 2D para 3D (ou para barras) a
    // transição quebra por dentro, então o gráfico é recriado do zero.
    let tipoAtual = null;
    // Promessa do último desenho: só se limpa o gráfico depois que a animação termina,
    // senão o Plotly continua a transição num elemento já desmontado.
    let ultimoDesenho = Promise.resolve();
    /** Recriações na fila (2D → 3D → 2D rápido enfileira duas). */
    let recriacoes = 0;
    const tipoDaFigura = (figura) => (figura.layout.scene ? 'espaco' : figura.data.some((t) => t.type === 'bar') ? 'barras' : 'plano');

    function desenhar() {
      if (estado.value !== 'pronto' || !alvo.value) return;
      const elemento = alvo.value;
      const config = () => ({ ...CONFIG_PLOTLY, ...props.opcoes });
      const tipo = tipoDaFigura(props.figura);
      if (tipo === tipoAtual) {
        // Enquanto o gráfico é recriado, ele já vai sair com a figura mais recente.
        if (recriacoes) return;
        // Atualizações seguidas (digitação) não esperam: o Plotly interrompe a animação anterior.
        ultimoDesenho = window.Plotly.react(elemento, props.figura.data, props.figura.layout, config())
          .then(tornarBarraAcessivel);
        return;
      }
      tipoAtual = tipo;
      recriacoes += 1;
      ultimoDesenho = ultimoDesenho
        .catch(() => {})
        .then(() => {
          window.Plotly.purge(elemento);
          return window.Plotly.newPlot(elemento, props.figura.data, props.figura.layout, config());
        })
        .then(tornarBarraAcessivel, (falha) => {
          tipoAtual = null; // o próximo desenho tenta recriar de novo
          throw falha;
        })
        .finally(() => (recriacoes -= 1));
    }

    // A barra do Plotly usa links sem nome e sem foco: viram botões nomeados,
    // alcançáveis por Tab e acionados por Enter ou espaço.
    function tornarBarraAcessivel() {
      alvo.value?.querySelectorAll('.modebar-btn:not([data-acessivel])').forEach((botao) => {
        botao.setAttribute('role', 'button');
        botao.setAttribute('aria-label', botao.dataset.title ?? '');
        botao.setAttribute('tabindex', '0');
        botao.dataset.acessivel = '';
        botao.addEventListener('keydown', (evento) => {
          if (evento.key === 'Enter' || evento.key === ' ') {
            evento.preventDefault();
            botao.click();
          }
        });
      });
    }

    async function preparar() {
      estado.value = 'carregando';
      try {
        await carregarPlotly();
        estado.value = 'pronto';
        desenhar();
      } catch {
        estado.value = 'falhou';
      }
    }

    // Teclado: setas movem (2D) ou giram (3D), + e − aproximam, 0 centraliza.
    function aoTeclar(evento) {
      if (estado.value !== 'pronto' || evento.altKey || evento.ctrlKey || evento.metaKey) return;
      if (evento.key === '0') {
        evento.preventDefault();
        emit('centralizar');
        return;
      }
      const ajuste = ajusteDaVista(evento.key, alvo.value._fullLayout);
      if (ajuste) {
        evento.preventDefault();
        window.Plotly.relayout(alvo.value, ajuste);
      }
    }

    onMounted(() => {
      observador = new ResizeObserver(() => {
        if (estado.value === 'pronto') window.Plotly.Plots.resize(alvo.value);
      });
      observador.observe(alvo.value);
      preparar();
    });

    watch(() => [props.figura, props.opcoes], desenhar);

    onBeforeUnmount(() => {
      observador?.disconnect();
      if (estado.value !== 'pronto') return;
      const elemento = alvo.value;
      ultimoDesenho.catch(() => {}).then(() => window.Plotly.purge(elemento));
    });

    return { alvo, estado, preparar, aoTeclar };
  },
  template: `
    <div ref="alvo" class="grafico-plotly" tabindex="0" role="group" aria-roledescription="gráfico"
         :aria-label="rotulo" aria-describedby="teclas-grafico" @keydown="aoTeclar"></div>
    <p id="teclas-grafico" class="grafico-plotly__teclas">{{ teclas }}</p>
    <p v-if="estado === 'carregando'" class="painel-grafico__vazio" role="status">Preparando o gráfico…</p>
    <div v-else-if="estado === 'falhou'" class="painel-grafico__vazio painel-grafico__falha" role="alert">
      <p>Não foi possível carregar o gráfico. A conta e o passo a passo continuam funcionando.</p>
      <button type="button" class="botao" @click="preparar">Tentar de novo</button>
    </div>
  `,
};
