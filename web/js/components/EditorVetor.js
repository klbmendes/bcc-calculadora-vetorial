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
  setup(props, { emit }) {
    const cor = computed(() => `var(--vetor-${props.indiceCor})`);
    const temErro = computed(() => props.invalidos.includes(true));
    const idErro = computed(() => `erro-vetor-${props.nome}`);

    /** Diagnóstico por componente: os que estão vazios e os que não são número. */
    const problemas = computed(() => {
      const vazios = [];
      const naoNumeros = [];
      props.invalidos.forEach((invalido, componente) => {
        if (!invalido) return;
        const nome = `${props.nome}_{${componente + 1}}`;
        (String(props.valores[componente]).trim() === '' ? vazios : naoNumeros).push(nome);
      });
      return { vazios, naoNumeros };
    });
    const listar = (nomes) => nomes.join(',\\ ');

    function colar(componente, partes) {
      partes.slice(0, props.valores.length - componente).forEach((parte, deslocamento) => {
        emit('atualizar', componente + deslocamento, parte);
      });
    }

    return { cor, temErro, idErro, problemas, listar, colar };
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
            @colar="(partes) => colar(componente, partes)"
          />
        </label>
      </div>
      <p v-if="temErro" :id="idErro" class="editor-vetor__erro">
        <span v-if="problemas.naoNumeros.length">
          <FormulaKatex :latex="listar(problemas.naoNumeros)" />
          {{ problemas.naoNumeros.length > 1 ? 'não são números' : 'não é um número' }}:
          use dígitos e vírgula ou ponto, como −1,5.
        </span>
        <span v-if="problemas.vazios.length">
          Preencha <FormulaKatex :latex="listar(problemas.vazios)" />.
        </span>
      </p>
    </fieldset>
  `,
};
