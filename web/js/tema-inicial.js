// Executado de forma síncrona no <head>: grava o tema efetivo em data-tema antes da
// primeira pintura. A escolha salva pode ser 'claro', 'escuro' ou 'sistema'.
// A chave precisa ser a mesma de js/config.js (ARMAZENAMENTO.tema).
(function () {
  var escolha = null;
  try {
    escolha = JSON.parse(localStorage.getItem('calculadora-vetorial:tema'));
  } catch (e) {
    // Armazenamento indisponível: segue o tema do sistema.
  }
  var sistemaEscuro = window.matchMedia('(prefers-color-scheme: dark)').matches;
  var efetivo = escolha === 'claro' || escolha === 'escuro' ? escolha : sistemaEscuro ? 'escuro' : 'claro';
  document.documentElement.dataset.tema = efetivo;
})();
