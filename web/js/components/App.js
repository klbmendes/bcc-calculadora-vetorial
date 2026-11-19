import { ref, onMounted } from 'vue';
import TelaCalculadora from './TelaCalculadora.js';
import AvisoMensagem from './AvisoMensagem.js';
import { buscarCatalogo, ErroApi } from '../services/api.js';

/** Raiz: carrega o catálogo da API e só então monta a calculadora. */
export default {
  name: 'App',
  components: { TelaCalculadora, AvisoMensagem },
  setup() {
    const catalogo = ref(null);
    const erro = ref(null);

    async function carregar() {
      erro.value = null;
      try {
        catalogo.value = await buscarCatalogo();
      } catch (falha) {
        erro.value = falha instanceof ErroApi ? falha.message : 'Não foi possível iniciar a calculadora.';
      }
    }

    onMounted(carregar);

    return { catalogo, erro, carregar };
  },
  template: `
    <TelaCalculadora v-if="catalogo" :catalogo="catalogo" />
    <div v-else class="tela-inicial">
      <AvisoMensagem v-if="erro" tipo="erro" titulo="A calculadora não abriu">
        {{ erro }}
        <template #acao>
          <button type="button" class="botao" @click="carregar">Tentar de novo</button>
        </template>
      </AvisoMensagem>
      <p v-else class="tela-inicial__carregando" role="status">Carregando operações…</p>
    </div>
  `,
};
