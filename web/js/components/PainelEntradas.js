import { inject } from 'vue';
import ControleDimensao from './ControleDimensao.js';
import SeletorOperacao from './SeletorOperacao.js';
import EditorVetor from './EditorVetor.js';
import CampoEscalar from './CampoEscalar.js';
import { GRAFICO } from '../config.js';

/**
 * A conta escrita na folha: dimensão, operação (no sinal da conta), os vetores em
 * coluna, o escalar quando a operação pede e as ações como palavras sublinhadas.
 */
export default {
  name: 'PainelEntradas',
  components: { ControleDimensao, SeletorOperacao, EditorVetor, CampoEscalar },
  setup() {
    const calc = inject('calculadora');
    return { calc, dimensoesDesenhaveis: GRAFICO.dimensoesDesenhaveis };
  },
  template: `
    <section class="area-entradas painel-entradas folha" aria-labelledby="titulo-entradas">
      <h2 id="titulo-entradas" class="visualmente-oculto">Conta e vetores</h2>

      <ControleDimensao
        :valor="calc.dimensao.value"
        :minima="calc.limitesDimensao.value.minima"
        :maxima="calc.limitesDimensao.value.maxima"
        :destacadas="dimensoesDesenhaveis"
        @alterar="calc.definirDimensao"
      />

      <SeletorOperacao
        :operacoes="calc.operacoes.value"
        :selecionada="calc.operacao.value.id"
        :disponivel="calc.operacaoDisponivel"
        @selecionar="calc.selecionarOperacao"
      />

      <div class="painel-entradas__vetores">
        <EditorVetor
          v-for="indice in calc.vetoresAtivos.value"
          :key="indice"
          :nome="calc.nomesVetores.value[indice]"
          :indice-cor="indice"
          :valores="calc.campos.value[indice]"
          :invalidos="calc.camposInvalidos.value[indice]"
          @atualizar="(componente, valor) => calc.atualizarCampo(indice, componente, valor)"
        />
      </div>

      <CampoEscalar
        v-if="calc.operacao.value.usaEscalar"
        :valor="calc.campoEscalar.value"
        :invalido="calc.escalarInvalido.value"
        @atualizar="(valor) => (calc.campoEscalar.value = valor)"
      />

      <p class="painel-entradas__acoes">
        <button v-if="calc.vetoresAtivos.value.length > 1" type="button" class="link-acao" @click="calc.trocarVetores">
          trocar {{ calc.nomesVetores.value[0] }} e {{ calc.nomesVetores.value[1] }}
        </button>
        <button type="button" class="link-acao" @click="calc.zerar">apagar</button>
        <button type="button" class="link-acao" @click="calc.carregarExemplo">usar exemplo</button>
      </p>
    </section>
  `,
};
