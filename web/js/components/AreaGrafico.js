import { ref, computed, inject, watch, nextTick } from 'vue';
import GraficoPlotly from './GraficoPlotly.js';
import FormulaKatex from './FormulaKatex.js';
import Icone from './Icone.js';
import TextoMatematico from './TextoMatematico.js';
import { construirFigura } from '../graficos/figuras.js';
import { TECLAS_GRAFICO } from '../graficos/teclado.js';
import { useTema } from '../composables/useTema.js';
import { useConsultaMidia } from '../composables/useConsultaMidia.js';
import { GRAFICO, TOKENS_GRAFICO } from '../config.js';
import { lerToken } from '../utils/tokens.js';
import { formatarTupla, latexTupla, lerNumero } from '../utils/numeros.js';

const ID_RESULTADO = 'resultado';

/** Área do gráfico: legenda, figura 2D/3D (ou barras por componente em n > 3) e dicas de uso. */
export default {
  name: 'AreaGrafico',
  components: { GraficoPlotly, FormulaKatex, Icone, TextoMatematico },
  setup() {
    const calc = inject('calculadora');
    const { temaEfetivo } = useTema();
    const revisaoVista = ref(0);
    const compacto = useConsultaMidia(GRAFICO.consultaCompacta);
    const movimentoReduzido = useConsultaMidia(GRAFICO.consultaMovimentoReduzido);
    const toqueComRolagem = useConsultaMidia(GRAFICO.consultaToqueComRolagem);
    const colunasFixas = useConsultaMidia(GRAFICO.consultaColunasFixas);

    // No toque, arrastar o gráfico roubaria a rolagem da página: um botão cobre a
    // figura (e deixa a página rolar) até a pessoa tocar em "Explorar o gráfico";
    // "Concluir" devolve a rolagem.
    const explorando = ref(false);
    watch(toqueComRolagem, (ativo) => {
      if (!ativo) explorando.value = false;
    });
    // O botão clicado some na troca de modo; o foco vai para o botão que aparece.
    const botaoExplorar = ref(null);
    const botaoConcluir = ref(null);
    async function alternarExploracao(ativar) {
      explorando.value = ativar;
      await nextTick();
      (ativar ? botaoConcluir : botaoExplorar).value?.focus();
    }
    const opcoesPlotly = computed(() => ({
      scrollZoom: colunasFixas.value,
      // A barra só aparece quando dá para tocá-la (fora do modo explorar ela fica coberta).
      displayModeBar: toqueComRolagem.value ? explorando.value : 'hover',
    }));

    const desenhavel = computed(() => GRAFICO.dimensoesDesenhaveis.includes(calc.dimensao.value));
    const tresD = computed(() => calc.dimensao.value === 3);

    const series = computed(() => {
      temaEfetivo.value; // as cores dependem do tema
      const lista = calc.vetoresAtivos.value
        .map((indice, posicao) => ({
          id: `vetor-${indice}`,
          rotulo: calc.nomesVetores.value[indice],
          valores: calc.vetoresDesenhaveis.value[posicao],
          cor: lerToken(TOKENS_GRAFICO.vetor(indice)),
          token: TOKENS_GRAFICO.vetor(indice),
        }))
        .filter((serie) => serie.valores !== null);

      // Em operações com resultado vetorial o traço do resultado sempre existe: enquanto
      // a resposta não chega ele fica na origem, e depois "se desenha" até a ponta.
      if (calc.operacao.value.tipoResultado === 'vetor') {
        const resultado = calc.resultado.value;
        const pronto = resultado?.tipo === 'vetor' && resultado.vetor.length === calc.dimensao.value;
        lista.push({
          id: ID_RESULTADO,
          rotulo: calc.nomeResultado.value,
          valores: pronto ? resultado.vetor : Array(calc.dimensao.value).fill(0),
          pendente: !pronto,
          cor: lerToken(TOKENS_GRAFICO.resultado),
          token: TOKENS_GRAFICO.resultado,
        });
      }
      return lista;
    });

    const seriesProntas = computed(() => series.value.filter((serie) => !serie.pendente));

    /** Vetores ainda incompletos: continuam na legenda, esmaecidos, dizendo o que falta. */
    const vetoresIncompletos = computed(() =>
      calc.vetoresAtivos.value
        .filter((_, posicao) => calc.vetoresDesenhaveis.value[posicao] === null)
        .map((indice) => {
          const nome = calc.nomesVetores.value[indice];
          const faltam = calc.campos.value[indice]
            .map((campo, componente) => (lerNumero(campo) === null ? `${nome}_{${componente + 1}}` : null))
            .filter(Boolean);
          return {
            id: `vetor-${indice}`,
            token: TOKENS_GRAFICO.vetor(indice),
            latex: `\\vec{${nome}}\\colon\\ \\text{falta }${faltam.join(',\\ ')}`,
          };
        }),
    );

    /** O resultado na legenda diz de onde veio: c = a + b = (…). */
    function latexDaLegenda(serie) {
      const valor = latexTupla(serie.valores);
      return serie.id === ID_RESULTADO
        ? `\\vec{${serie.rotulo}} = ${calc.operacao.value.simboloLatex} = ${valor}`
        : `\\vec{${serie.rotulo}} = ${valor}`;
    }

    /** O resultado que não pode existir nesta dimensão também fica na legenda, com o motivo. */
    const resultadoIndisponivel = computed(() => {
      const restricao = calc.incompatibilidade.value;
      if (!restricao || calc.operacao.value.tipoResultado !== 'vetor') return null;
      return {
        token: TOKENS_GRAFICO.resultado,
        latex: `\\vec{${calc.nomeResultado.value}}\\colon\\ \\text{só em }\\mathbb{R}^{${restricao.dimensaoExigida}}`,
      };
    });

    /** Explicação da construção desenhada (vem do catálogo); só quando ela está de fato no gráfico. */
    const explicacaoDaConstrucao = computed(() =>
      desenhavel.value && seriesProntas.value.length && !vetoresIncompletos.value.length && !calc.incompatibilidade.value
        ? calc.operacao.value.explicacao
        : null,
    );

    // No celular o gráfico fica abaixo da conta: ao tocar num passo, ele vem para a vista
    // para mostrar o componente grifado.
    const secao = ref(null);
    watch(calc.componenteDestacado, (componente) => {
      if (componente === null || !toqueComRolagem.value) return;
      secao.value?.scrollIntoView({ block: 'nearest', behavior: movimentoReduzido.value ? 'auto' : 'smooth' });
    });

    /** No resultado vetorial, grifa o componente do resultado; no escalar, o das entradas. */
    const destaque = computed(() => {
      const componente = calc.componenteDestacado.value;
      const temResultadoVetorial = seriesProntas.value.some((serie) => serie.id === ID_RESULTADO);
      const ids = temResultadoVetorial
        ? [ID_RESULTADO]
        : seriesProntas.value.map((serie) => serie.id);
      return { componente, ids };
    });

    const cores = computed(() => {
      temaEfetivo.value;
      return {
        fundo: lerToken(TOKENS_GRAFICO.fundo),
        grade: lerToken(TOKENS_GRAFICO.grade),
        gradeForte: lerToken(TOKENS_GRAFICO.gradeForte),
        tinta: lerToken(TOKENS_GRAFICO.tinta),
        tintaSuave: lerToken(TOKENS_GRAFICO.tintaSuave),
        marcaTexto: lerToken(TOKENS_GRAFICO.marcaTexto),
        opacidadeGrifo: Number.parseFloat(lerToken(TOKENS_GRAFICO.opacidadeGrifo)),
        fonte: lerToken(TOKENS_GRAFICO.fonte),
      };
    });

    const figura = computed(() =>
      construirFigura({
        series: series.value,
        destaque: destaque.value,
        cores: cores.value,
        dimensao: calc.dimensao.value,
        revisaoVista: revisaoVista.value,
        construcao: calc.operacao.value.construcao,
        compacto: compacto.value,
        animar: !movimentoReduzido.value,
      }),
    );

    const titulo = computed(() => {
      if (calc.dimensao.value === 2) return 'Plano';
      if (calc.dimensao.value === 3) return 'Espaço';
      return 'Componentes';
    });

    const dica = computed(() => {
      if (!desenhavel.value) {
        return `Vetores em dimensão ${calc.dimensao.value} não cabem num desenho; as barras mostram cada componente.`;
      }
      if (!seriesProntas.value.length) {
        return null; // nada desenhado: não há gesto para ensinar
      }
      const gesto = tresD.value ? 'Arraste para girar' : 'Arraste para mover';
      const teclado = 'pelo teclado: setas, + e − e 0';
      if (toqueComRolagem.value) {
        return explorando.value
          ? `${gesto} · toque em Concluir para voltar a rolar a página`
          : `Toque em Explorar o gráfico para ${tresD.value ? 'girar' : 'mover'} e aproximar`;
      }
      if (colunasFixas.value) return `${gesto} · role para aproximar · ${teclado}`;
      return `${gesto} · aproxime pela barra de ferramentas · ${teclado}`;
    });

    const rotuloAcessivel = computed(
      () => `${titulo.value}: ` + seriesProntas.value.map((s) => `${s.rotulo} = ${formatarTupla(s.valores)}`).join(', '),
    );

    function centralizar() {
      revisaoVista.value += 1;
    }

    return {
      calc, secao, seriesProntas, vetoresIncompletos, resultadoIndisponivel, latexDaLegenda, explicacaoDaConstrucao, figura, titulo, dica, desenhavel, rotuloAcessivel, centralizar, latexTupla,
      toqueComRolagem, explorando, opcoesPlotly, TECLAS_GRAFICO, tresD, botaoExplorar, botaoConcluir, alternarExploracao,
    };
  },
  template: `
    <section ref="secao" class="area-grafico painel-grafico" aria-labelledby="titulo-grafico">
      <header class="painel-grafico__cabecalho">
        <h2 id="titulo-grafico" class="painel-grafico__titulo">
          {{ titulo }} <FormulaKatex :latex="'\\\\mathbb{R}^{' + calc.dimensao.value + '}'" />
        </h2>
        <ul class="painel-grafico__legenda" aria-label="Legenda">
          <li v-for="serie in seriesProntas" :key="serie.id" :style="{ '--cor-serie': 'var(' + serie.token + ')' }">
            <span class="painel-grafico__amostra" aria-hidden="true"></span>
            <FormulaKatex :latex="latexDaLegenda(serie)" />
          </li>
          <li v-for="vetor in vetoresIncompletos" :key="vetor.id" class="painel-grafico__pendente"
              :style="{ '--cor-serie': 'var(' + vetor.token + ')' }">
            <span class="painel-grafico__amostra" aria-hidden="true"></span>
            <FormulaKatex :latex="vetor.latex" />
          </li>
          <li v-if="resultadoIndisponivel" class="painel-grafico__pendente"
              :style="{ '--cor-serie': 'var(' + resultadoIndisponivel.token + ')' }">
            <span class="painel-grafico__amostra" aria-hidden="true"></span>
            <FormulaKatex :latex="resultadoIndisponivel.latex" />
          </li>
        </ul>
        <p v-if="explicacaoDaConstrucao" class="painel-grafico__construcao">
          <span class="painel-grafico__amostra-construcao" aria-hidden="true"></span>
          <TextoMatematico :texto="explicacaoDaConstrucao" />
        </p>
        <button v-if="desenhavel" type="button" class="botao botao--icone botao--discreto"
                aria-label="Centralizar a vista" title="Centralizar a vista" @click="centralizar">
          <Icone nome="centralizar" />
        </button>
      </header>

      <div class="painel-grafico__tela" :class="{ 'painel-grafico__tela--explorando': explorando }">
        <GraficoPlotly v-if="seriesProntas.length" :figura="figura" :opcoes="opcoesPlotly" :rotulo="rotuloAcessivel"
                       :teclas="tresD ? TECLAS_GRAFICO.espaco : TECLAS_GRAFICO.plano" @centralizar="centralizar" />
        <p v-else class="painel-grafico__vazio">Preencha os vetores para vê-los aqui.</p>

        <template v-if="toqueComRolagem && seriesProntas.length">
          <button v-if="!explorando" ref="botaoExplorar" type="button" class="painel-grafico__explorar" @click="alternarExploracao(true)">
            <span class="painel-grafico__selo"><Icone nome="mover" /> Explorar o gráfico</span>
          </button>
          <button v-else ref="botaoConcluir" type="button" class="botao painel-grafico__concluir" @click="alternarExploracao(false)">
            <Icone nome="concluir" /> Concluir
          </button>
        </template>
      </div>

      <footer v-if="dica" class="painel-grafico__rodape">{{ dica }}</footer>
    </section>
  `,
};
