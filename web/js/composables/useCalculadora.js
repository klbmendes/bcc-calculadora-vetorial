import { ref, computed, watch, onBeforeUnmount } from 'vue';
import { executarOperacao, ErroApi } from '../services/api.js';
import { ARMAZENAMENTO, INTERFACE } from '../config.js';
import { lerNumero } from '../utils/numeros.js';
import * as regras from '../utils/regras.js';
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
  const estadoInicial = regras.estadoInicial(sessao, catalogo);

  const operacaoId = ref(estadoInicial.operacaoId);
  const dimensao = ref(estadoInicial.dimensao);
  const campos = ref(estadoInicial.campos);
  const campoEscalar = ref(estadoInicial.campoEscalar);

  const ultimaResposta = ref(null);
  const resultado = computed(() => regras.respostaDaOperacao(ultimaResposta.value, operacaoId.value));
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

  const incompatibilidade = computed(() => regras.incompatibilidade(operacao.value, dimensao.value));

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

  function componentesDescartados(nova) {
    return regras.componentesDescartados(numeros.value, nomesVetores.value, nova, limitesDimensao.value);
  }

  function definirDimensao(nova) {
    const limitada = regras.limitarDimensao(nova, limitesDimensao.value);
    if (limitada === dimensao.value) {
      return;
    }
    dimensao.value = limitada;
    campos.value = campos.value.map((vetor) => regras.redimensionar(vetor, limitada));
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
    const exemplo = regras.estadoDeExemplo(catalogo);
    dimensao.value = exemplo.dimensao;
    campos.value = exemplo.campos;
    campoEscalar.value = exemplo.campoEscalar;
  }

  function restaurar(item) {
    operacaoId.value = item.operacaoId;
    dimensao.value = item.dimensao;
    campos.value = regras.completarVetores(
      item.campos.map((vetor) => [...vetor]), regras.quantidadeVetores(catalogo.operacoes), item.dimensao,
    );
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
  const faltantes = computed(() => regras.faltantes(camposInvalidos.value, vetoresAtivos.value, nomesVetores.value));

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
      quantidadeVetores: operacao.value.quantidadeVetores,
      expressaoLatex: resposta.expressaoLatex,
      registradoEm: Date.now(),
    };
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
