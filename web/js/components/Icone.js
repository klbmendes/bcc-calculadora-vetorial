import { computed } from 'vue';

// Conjunto de ícones desenhados no mesmo traço (24px, 1.75 de espessura, pontas arredondadas).
const CAMINHOS = {
  centralizar: '<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
  alerta: '<path d="M12 3 2 20h20L12 3Z"/><path d="M12 10v4M12 17.5v.01"/>',
  mover: '<path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>',
  concluir: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  fechar: '<path d="M6 6l12 12M18 6 6 18"/>',
};

export default {
  name: 'Icone',
  props: {
    nome: { type: String, required: true, validator: (nome) => nome in CAMINHOS },
  },
  setup(props) {
    const conteudo = computed(() => CAMINHOS[props.nome]);
    return { conteudo };
  },
  template: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" v-html="conteudo"></svg>
  `,
};
