import { computed } from 'vue';
import FormulaKatex from './FormulaKatex.js';
import CampoNumero from './CampoNumero.js';

/**
 * Um vetor escrito em coluna, como no quadro: "a⃗ =" e os componentes entre
 * parênteses, um por linha da pauta. Cada campo é só o traço da caneta do vetor.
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
      <legend class="visualmente-oculto">Vetor {{ nome }}</legend>
      <div class="editor-vetor__linha">
        <span class="editor-vetor__nome" aria-hidden="true"><FormulaKatex :latex="'\\\\vec{' + nome + '} ='" /></span>
        <span class="editor-vetor__coluna">
          <CampoNumero
            v-for="(valor, componente) in valores"
            :key="componente"
            :valor="valor"
            :invalido="invalidos[componente]"
            :id-erro="idErro"
            :rotulo="'Componente ' + (componente + 1) + ' do vetor ' + nome"
            :rotulo-sinal="'Trocar o sinal do componente ' + (componente + 1) + ' do vetor ' + nome"
            @atualizar="(texto) => $emit('atualizar', componente, texto)"
            @colar="(partes) => colar(componente, partes)"
          />
        </span>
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
