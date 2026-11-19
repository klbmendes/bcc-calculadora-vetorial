import Icone from './Icone.js';

/** Aviso não modal no pé da tela: diz o que aconteceu e oferece "Desfazer" (também Ctrl+Z). */
export default {
  name: 'AvisoDesfazer',
  components: { Icone },
  props: {
    aviso: { type: Object, default: null },
  },
  emits: ['desfazer', 'dispensar'],
  template: `
    <div class="aviso-desfazer" role="status" aria-live="polite">
      <div v-if="aviso" class="aviso-desfazer__caixa">
        <span>{{ aviso.mensagem }}</span>
        <button type="button" class="aviso-desfazer__acao" aria-keyshortcuts="Control+Z" @click="$emit('desfazer')">
          Desfazer
        </button>
        <button type="button" class="aviso-desfazer__fechar" aria-label="Fechar aviso" @click="$emit('dispensar')">
          <Icone nome="fechar" />
        </button>
      </div>
    </div>
  `,
};
