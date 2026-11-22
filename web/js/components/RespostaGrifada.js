import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue';
import FormulaKatex from './FormulaKatex.js';
import { INTERFACE } from '../config.js';

/**
 * A resposta da operação, grifada com marca-texto. O grifo é redesenhado
 * (da esquerda para a direita) sempre que a resposta muda. "Copiar LaTeX" leva a
 * conta para um relatório sem redigitar.
 */
export default {
  name: 'RespostaGrifada',
  components: { FormulaKatex },
  props: {
    latex: { type: String, required: true },
  },
  setup(props) {
    // Resposta longa (produto vetorial, dimensão 8): diminui a fonte até caber na coluna.
    const linha = ref(null);
    async function ajustar() {
      await nextTick();
      await new Promise((pronto) => requestAnimationFrame(pronto)); // KaTeX do filho já desenhado
      const elemento = linha.value;
      if (!elemento) return;
      // O rótulo "Resposta." não encolhe com a conta: algumas passadas até caber.
      let escala = 1;
      elemento.style.setProperty('--ajuste', '1');
      for (let passada = 0; passada < 4 && elemento.scrollWidth > elemento.clientWidth; passada++) {
        escala = Math.max(INTERFACE.escalaMinimaResposta, Math.floor(escala * (elemento.clientWidth / elemento.scrollWidth) * 100) / 100);
        elemento.style.setProperty('--ajuste', String(escala));
        if (escala === INTERFACE.escalaMinimaResposta) break;
      }
    }
    let observador = null;
    onMounted(() => {
      observador = new ResizeObserver(() => ajustar());
      observador.observe(linha.value);
      document.fonts?.ready.then(ajustar); // a largura muda quando as fontes do KaTeX chegam
    });
    onBeforeUnmount(() => observador?.disconnect());
    watch(() => props.latex, ajustar, { flush: 'post' });

    /** 'parado' | 'copiado' | 'falhou' */
    const copia = ref('parado');
    let temporizador = null;

    async function copiar() {
      try {
        await navigator.clipboard.writeText(props.latex);
        copia.value = 'copiado';
      } catch {
        copia.value = 'falhou';
      }
      clearTimeout(temporizador);
      temporizador = setTimeout(() => (copia.value = 'parado'), 2000);
    }

    return { linha, copia, copiar };
  },
  template: `
    <div class="resposta-grifada">
      <p ref="linha" class="resposta">
        <span class="resposta__rotulo">Resposta.</span>
        <span :key="latex" class="resposta__grifo"><FormulaKatex :latex="latex" /></span>
      </p>
      <p>
        <button type="button" class="link-acao" @click="copiar">
          <span aria-live="polite">{{ copia === 'copiado' ? 'LaTeX copiado' : copia === 'falhou' ? 'não foi possível copiar' : 'copiar LaTeX' }}</span>
        </button>
      </p>
    </div>
  `,
};
