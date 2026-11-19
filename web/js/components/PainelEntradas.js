import { inject } from 'vue';
import ControleDimensao from './ControleDimensao.js';
import EditorVetor from './EditorVetor.js';
import CampoEscalar from './CampoEscalar.js';
import Icone from './Icone.js';
import { GRAFICO } from '../config.js';

/** Coluna de entradas: dimensão, vetores que a operação usa, escalar (quando pedido) e atalhos. */
export default {
  name: 'PainelEntradas',
  components: { ControleDimensao, EditorVetor, CampoEscalar, Icone },
  setup() {
    const calc = inject('calculadora');
    return { calc, dimensoesDesenhaveis: GRAFICO.dimensoesDesenhaveis };
  },
  template: `
    <section class="area-entradas painel-entradas" aria-labelledby="titulo-entradas">
      <h2 id="titulo-entradas" class="visualmente-oculto">Entradas</h2>

      <ControleDimensao
        :valor="calc.dimensao.value"
        :minima="calc.limitesDimensao.value.minima"
        :maxima="calc.limitesDimensao.value.maxima"
        :destacadas="dimensoesDesenhaveis"
        @alterar="calc.definirDimensao"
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

        <CampoEscalar
          v-if="calc.operacao.value.usaEscalar"
          :valor="calc.campoEscalar.value"
          :invalido="calc.escalarInvalido.value"
          @atualizar="(valor) => (calc.campoEscalar.value = valor)"
        />
      </div>

      <div class="painel-entradas__acoes">
        <button v-if="calc.vetoresAtivos.value.length > 1" type="button" class="botao" @click="calc.trocarVetores">
          <Icone nome="trocar" /> Trocar
        </button>
        <button type="button" class="botao" @click="calc.zerar">
          <Icone nome="zerar" /> Zerar
        </button>
        <button type="button" class="botao" @click="calc.carregarExemplo">
          <Icone nome="exemplo" /> Exemplo
        </button>
      </div>
    </section>
  `,
};
