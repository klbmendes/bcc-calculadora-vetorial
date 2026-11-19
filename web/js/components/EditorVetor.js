import { computed } from 'vue';
import FormulaKatex from './FormulaKatex.js';
import CampoNumero from './CampoNumero.js';

/**
 * Editor de um vetor: um campo por componente, na cor da "caneta" do vetor.
 * Aceita vírgula ou ponto decimal; campos inválidos ficam marcados.
 */
export default {
  name: 'EditorVetor',
  components: { FormulaKatex, CampoNumero },
  props: {
    nome: { type: String, required: true },
    indiceCor: { type: Number, required: true },
    valores: { type: Array, required: true },
    invalidos: { type: Array, required: true },
  },
  emits: ['atualizar'],
  setup(props) {
    const cor = computed(() => `var(--vetor-${props.indiceCor})`);
    const temErro = computed(() => props.invalidos.includes(true));
    const idErro = computed(() => `erro-vetor-${props.nome}`);
    return { cor, temErro, idErro };
  },
  template: `
    <fieldset class="editor-vetor" :style="{ '--cor-vetor': cor }">
      <legend class="editor-vetor__nome">
        <span class="editor-vetor__traco" aria-hidden="true"></span>
        <FormulaKatex :latex="'\\\\vec{' + nome + '}'" />
        <span class="visualmente-oculto">Vetor {{ nome }}</span>
      </legend>
      <div class="editor-vetor__campos">
        <label v-for="(valor, componente) in valores" :key="componente" class="editor-vetor__campo">
          <span class="editor-vetor__indice"><FormulaKatex :latex="nome + '_{' + (componente + 1) + '}'" /></span>
          <CampoNumero
            :valor="valor"
            :invalido="invalidos[componente]"
            :id-erro="idErro"
            :rotulo="'Componente ' + (componente + 1) + ' do vetor ' + nome"
            :rotulo-sinal="'Trocar o sinal do componente ' + (componente + 1) + ' do vetor ' + nome"
            @atualizar="(texto) => $emit('atualizar', componente, texto)"
          />
        </label>
      </div>
      <p v-if="temErro" :id="idErro" class="editor-vetor__erro">Digite um número em cada componente.</p>
    </fieldset>
  `,
};
