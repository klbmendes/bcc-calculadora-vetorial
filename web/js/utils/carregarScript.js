const carregamentos = new Map();

/**
 * Carrega um script clássico uma única vez. A promessa resolve quando ele termina
 * de executar; numa falha o registro é desfeito para permitir nova tentativa.
 */
export function carregarScript(url) {
  if (!carregamentos.has(url)) {
    const carregamento = new Promise((resolver, rejeitar) => {
      const script = document.createElement('script');
      script.src = url;
      script.async = true;
      script.onload = () => resolver();
      script.onerror = () => {
        carregamentos.delete(url);
        script.remove();
        rejeitar(new Error(`Não foi possível carregar ${url}`));
      };
      document.head.append(script);
    });
    carregamentos.set(url, carregamento);
  }
  return carregamentos.get(url);
}
