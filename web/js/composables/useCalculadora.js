import { ref, computed, watch, onBeforeUnmount } from 'vue';
import { executarOperacao, ErroApi } from '../services/api.js';
import { ARMAZENAMENTO, INTERFACE } from '../config.js';
import { lerNumero, numeroParaCampo } from '../utils/numeros.js';
import { lerArmazenado, salvarArmazenado } from '../utils/armazenamento.js';

/**
 * Estado e regras da calculadora. Tudo o que depende do domínio (operações,
 * limites de dimensão, valores de exemplo) vem do catálogo da API.
 */
export function useCalculadora(catalogo, { aoCalcular } = {}) {
  const operacoes = computed(() => catalogo.operacoes);
  const nomesVetores = computed(() => catalogo.nomes.vetores);
  const nomeResultado = computed(() => catalogo.nomes.resultado);
  const limitesDimensao = computed(() => catalogo.dimensao);

  const sessao = lerArmazenado(ARMAZENAMENTO.sessao, null);
  const estadoInicial = sessaoValida(sessao) ? sessao : estadoDeExemplo();

  const operacaoId = ref(estadoInicial.operacaoId);
  const dimensao = ref(estadoInicial.dimensao);
  const campos = ref(estadoInicial.campos);
  const campoEscalar = ref(estadoInicial.campoEscalar);

  const ultimaResposta = ref(null);
  // Ao trocar de operação, a resposta anterior não aparece sob o nome da nova enquanto
  // o recálculo não chega: só vale a resposta da operação selecionada.
  const resultado = computed(() =>
    ultimaResposta.value?.operacao === operacaoId.value ? ultimaResposta.value : null,
  );
  const erro = ref(null);
  const carregando = ref(false);
  const componenteDestacado = ref(null);

  const operacao = computed(
    () => operacoes.value.find((item) => item.id === operacaoId.value) ?? operacoes.value[0],
  );

  /** Índices dos vetores que a operação atual usa. */
  const vetoresAtivos = computed(() =>
    Array.from({ length: operacao.value.quantidadeVetores }, (_, indice) => indice),
  );

  const numeros = computed(() => campos.value.map((vetor) => vetor.map(lerNumero)));
  const escalar = computed(() => lerNumero(campoEscalar.value));

  const camposInvalidos = computed(() =>
    numeros.value.map((vetor) => vetor.map((valor) => valor === null)),
  );

  const escalarInvalido = computed(() => operacao.value.usaEscalar && escalar.value === null);

  const entradaCompleta = computed(
    () =>
      vetoresAtivos.value.every((indice) => !camposInvalidos.value[indice].includes(true)) &&
      !escalarInvalido.value,
  );

  /** Mensagem quando a operação exige outra dimensão (ex.: produto vetorial só em R³). */
  const incompatibilidade = computed(() => {
    const exigida = operacao.value.dimensaoExigida;
    if (exigida == null || exigida === dimensao.value) {
      return null;
    }
    return { dimensaoExigida: exigida, mensagem: `${operacao.value.nome} só existe em dimensão ${exigida}.` };
  });

  /** Vetores numéricos prontos para desenhar (null nos que estão incompletos). */
  const vetoresDesenhaveis = computed(() =>
    vetoresAtivos.value.map((indice) =>
      camposInvalidos.value[indice].includes(true) ? null : numeros.value[indice],
    ),
  );

  function operacaoDisponivel(item) {
    return item.dimensaoExigida == null || item.dimensaoExigida === dimensao.value;
  }

  function selecionarOperacao(id) {
    operacaoId.value = id;
    componenteDestacado.value = null;
  }

  function limitarDimensao(nova) {
    const { minima, maxima } = limitesDimensao.value;
    return Math.min(maxima, Math.max(minima, nova));
  }

  /**
   * Componentes preenchidos (diferentes de zero) que somem ao ir para a dimensão
   * `nova`, em todos os vetores, inclusive os que a operação atual não usa.
   * @returns {{ vetor: string, componente: number }[]}  componente com índice base 1
   */
  function componentesDescartados(nova) {
    const limitada = limitarDimensao(nova);
    return numeros.value.flatMap((vetor, indice) =>
      vetor
        .slice(limitada)
        .map((valor, deslocamento) => (valor ? { vetor: nomesVetores.value[indice], componente: limitada + deslocamento + 1 } : null))
        .filter(Boolean),
    );
  }

  function definirDimensao(nova) {
    const limitada = limitarDimensao(nova);
    if (limitada === dimensao.value) {
      return;
    }
    dimensao.value = limitada;
    campos.value = campos.value.map((vetor) => redimensionar(vetor, limitada));
    componenteDestacado.value = null;
  }

  function atualizarCampo(indiceVetor, componente, valor) {
    campos.value[indiceVetor][componente] = valor;
  }

  function trocarVetores() {
    const [primeiro, segundo, ...resto] = campos.value;
    campos.value = [segundo, primeiro, ...resto];
  }

  function zerar() {
    campos.value = campos.value.map((vetor) => vetor.map(() => '0'));
  }

  function carregarExemplo() {
    const exemplo = estadoDeExemplo();
    dimensao.value = exemplo.dimensao;
    campos.value = exemplo.campos;
    campoEscalar.value = exemplo.campoEscalar;
  }

  function restaurar(item) {
    operacaoId.value = item.operacaoId;
    dimensao.value = item.dimensao;
    campos.value = item.campos.map((vetor) => [...vetor]);
    campoEscalar.value = item.campoEscalar;
  }

  // ---------- recálculo automático ----------

  let temporizador = null;
  let controlador = null;

  async function calcular() {
    controlador?.abort();
    if (!entradaCompleta.value || incompatibilidade.value) {
      ultimaResposta.value = null;
      erro.value = null;
      carregando.value = false;
      return;
    }

    controlador = new AbortController();
    const sinal = controlador.signal;
    const entrada = {
      vetores: vetoresAtivos.value.map((indice) => numeros.value[indice]),
      escalar: operacao.value.usaEscalar ? escalar.value : null,
    };

    carregando.value = true;
    try {
      const resposta = await executarOperacao(operacao.value.id, entrada, sinal);
      ultimaResposta.value = resposta;
      erro.value = null;
      aoCalcular?.(fotografia(resposta));
    } catch (falha) {
      if (sinal.aborted) {
        return;
      }
      ultimaResposta.value = null;
      erro.value = falha instanceof ErroApi
        ? falha.message
        : 'O cálculo não terminou. Tente de novo; se continuar, reinicie o programa Java.';
    } finally {
      if (!sinal.aborted) {
        carregando.value = false;
      }
    }
  }

  watch(
    [operacaoId, dimensao, campos, campoEscalar],
    () => {
      salvarArmazenado(ARMAZENAMENTO.sessao, estadoAtual());
      clearTimeout(temporizador);
      temporizador = setTimeout(calcular, INTERFACE.atrasoRecalculo);
    },
    { deep: true },
  );

  onBeforeUnmount(() => {
    clearTimeout(temporizador);
    controlador?.abort();
  });

  calcular();

  // ---------- auxiliares ----------

  /** Cópia do estado editável, para desfazer uma ação. */
  function instantaneo() {
    return JSON.parse(JSON.stringify(estadoAtual()));
  }

  /** Por vetor ativo, os componentes que faltam (ou não são número), em LaTeX: a_{2}. */
  const faltantes = computed(() =>
    vetoresAtivos.value.map((indice) =>
      camposInvalidos.value[indice]
        .map((invalido, componente) => (invalido ? `${nomesVetores.value[indice]}_{${componente + 1}}` : null))
        .filter(Boolean),
    ),
  );

  /** Tudo o que falta para calcular, em LaTeX: a_{2}, b_{1}, k. */
  const pendencias = computed(() => [...faltantes.value.flat(), ...(escalarInvalido.value ? ['k'] : [])]);

  function estadoAtual() {
    return {
      operacaoId: operacaoId.value,
      dimensao: dimensao.value,
      campos: campos.value,
      campoEscalar: campoEscalar.value,
    };
  }

  function fotografia(resposta) {
    return {
      // Cópia profunda sem os proxies reativos do Vue.
      ...JSON.parse(JSON.stringify(estadoAtual())),
      operacaoNome: operacao.value.nome,
      expressaoLatex: resposta.expressaoLatex,
      registradoEm: Date.now(),
    };
  }

  function estadoDeExemplo() {
    const { exemplo, dimensao: limites } = catalogo;
    const quantidade = Math.max(...catalogo.operacoes.map((item) => item.quantidadeVetores));
    return {
      operacaoId: catalogo.operacoes[0].id,
      dimensao: limites.padrao,
      campos: Array.from({ length: quantidade }, (_, indice) =>
        redimensionar((exemplo.vetores[indice] ?? []).map(numeroParaCampo), limites.padrao),
      ),
      campoEscalar: numeroParaCampo(exemplo.escalar),
    };
  }

  function sessaoValida(estado) {
    if (!estado || !Array.isArray(estado.campos)) {
      return false;
    }
    const { minima, maxima } = catalogo.dimensao;
    const quantidade = Math.max(...catalogo.operacoes.map((item) => item.quantidadeVetores));
    return (
      catalogo.operacoes.some((item) => item.id === estado.operacaoId) &&
      estado.dimensao >= minima &&
      estado.dimensao <= maxima &&
      estado.campos.length === quantidade &&
      estado.campos.every((vetor) => Array.isArray(vetor) && vetor.length === estado.dimensao)
    );
  }

  return {
    operacoes,
    nomesVetores,
    nomeResultado,
    limitesDimensao,
    entradaCompleta,
    operacao,
    operacaoId,
    dimensao,
    campos,
    campoEscalar,
    vetoresAtivos,
    camposInvalidos,
    escalarInvalido,
    incompatibilidade,
    vetoresDesenhaveis,
    resultado,
    erro,
    carregando,
    componenteDestacado,
    operacaoDisponivel,
    selecionarOperacao,
    definirDimensao,
    componentesDescartados,
    atualizarCampo,
    trocarVetores,
    zerar,
    carregarExemplo,
    restaurar,
    instantaneo,
    faltantes,
    pendencias,
    recalcular: calcular,
  };
}

function redimensionar(vetor, tamanho) {
  return Array.from({ length: tamanho }, (_, indice) => vetor[indice] ?? '0');
}
