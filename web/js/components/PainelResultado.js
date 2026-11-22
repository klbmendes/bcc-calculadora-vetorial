import { inject, ref, watch, onBeforeUnmount } from 'vue';
import FormulaKatex from './FormulaKatex.js';
import RespostaGrifada from './RespostaGrifada.js';
import PassoAPasso from './PassoAPasso.js';
import AvisoMensagem from './AvisoMensagem.js';
import TextoMatematico from './TextoMatematico.js';
import { INTERFACE } from '../config.js';
import { formatarNumero, formatarTupla } from '../utils/numeros.js';

/** A conta: a operação, a resposta grifada e o passo a passo. */
export default {
  name: 'PainelResultado',
  components: { FormulaKatex, RespostaGrifada, PassoAPasso, AvisoMensagem, TextoMatematico },
  setup() {
    const calc = inject('calculadora');

    // O leitor de tela ouve a resposta uma vez, quando a digitação para,
    // e não a cada recálculo intermediário.
    const anuncio = ref('');
    let espera = null;
    watch(calc.resultado, (resultado) => {
      clearTimeout(espera);
      if (!resultado) return;
      espera = setTimeout(() => {
        const valor = resultado.tipo === 'vetor' ? formatarTupla(resultado.vetor) : formatarNumero(resultado.escalar);
        anuncio.value = `${calc.operacao.value.nome}: ${valor}`;
      }, INTERFACE.atrasoAnuncio);
    });
    onBeforeUnmount(() => clearTimeout(espera));

    return { calc, anuncio };
  },
  template: `
    <section class="painel-resultado folha folha--sem-margem" :aria-busy="calc.carregando.value" aria-labelledby="titulo-operacao">
      <p class="visualmente-oculto" aria-live="polite" aria-atomic="true">{{ anuncio }}</p>
      <h2 id="titulo-operacao" class="visualmente-oculto">Solução: {{ calc.operacao.value.nome }}</h2>
      <header class="painel-resultado__operacao">
        <p class="painel-resultado__descricao">
          <b>Solução.</b> <TextoMatematico :texto="calc.operacao.value.descricao" />
        </p>
        <p class="painel-resultado__formula">Em geral, <FormulaKatex :latex="calc.operacao.value.formulaLatex" />.</p>
      </header>

      <div class="painel-resultado__resposta" :class="{ 'painel-resultado__resposta--atualizando': calc.carregando.value }">
        <AvisoMensagem v-if="calc.incompatibilidade.value" tipo="aviso" :titulo="calc.incompatibilidade.value.mensagem">
          Os vetores agora têm dimensão {{ calc.dimensao.value }}.
          <template #acao>
            <button type="button" class="botao" @click="calc.definirDimensao(calc.incompatibilidade.value.dimensaoExigida)">
              Usar dimensão {{ calc.incompatibilidade.value.dimensaoExigida }}
            </button>
          </template>
        </AvisoMensagem>

        <AvisoMensagem v-else-if="calc.erro.value" tipo="erro" titulo="Não foi possível calcular">
          {{ calc.erro.value }}
          <template #acao>
            <button type="button" class="botao" @click="calc.recalcular">Tentar de novo</button>
          </template>
        </AvisoMensagem>

        <p v-else-if="!calc.entradaCompleta.value" class="painel-resultado__pendente">
          Para ver a solução, complete
          <FormulaKatex :latex="calc.pendencias.value.join(',\\\\ ')" />.
        </p>

        <template v-else-if="calc.resultado.value">
          <div class="painel-resultado__passos">
            <h3 class="visualmente-oculto">Passo a passo</h3>
            <PassoAPasso
              :passos="calc.resultado.value.passos"
              :destacado="calc.componenteDestacado.value"
              id-dica="dica-passos"
              @destacar="(componente) => (calc.componenteDestacado.value = componente)"
            />
            <p id="dica-passos" class="painel-resultado__dica">
              <span class="so-ponteiro">Passe o mouse</span><span class="so-toque">Toque</span>
              numa conta para ver o componente no gráfico.
            </p>
          </div>

          <RespostaGrifada :latex="calc.resultado.value.expressaoLatex" />
        </template>

        <div v-else class="painel-resultado__calculando" role="status">
          <span class="painel-resultado__esqueleto painel-resultado__esqueleto--resposta"></span>
          <span class="painel-resultado__esqueleto"></span>
          <span class="painel-resultado__esqueleto"></span>
          <span class="visualmente-oculto">Calculando…</span>
        </div>
      </div>
    </section>
  `,
};
