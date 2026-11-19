import Icone from './Icone.js';

/** Mensagem de erro ou aviso, com espaço opcional para uma ação de recuperação. */
export default {
  name: 'AvisoMensagem',
  components: { Icone },
  props: {
    tipo: { type: String, default: 'erro', validator: (tipo) => ['erro', 'aviso'].includes(tipo) },
    titulo: { type: String, required: true },
  },
  template: `
    <div class="aviso" :class="'aviso--' + tipo" :role="tipo === 'erro' ? 'alert' : 'status'">
      <Icone nome="alerta" class="aviso__icone" />
      <div class="aviso__corpo">
        <p class="aviso__titulo">{{ titulo }}</p>
        <div v-if="$slots.default" class="aviso__texto"><slot /></div>
        <div v-if="$slots.acao" class="aviso__acao"><slot name="acao" /></div>
      </div>
    </div>
  `,
};
