import { createApp } from 'vue';
import App from './components/App.js';
import { carregarPlotly } from './services/plotly.js';

// Começa a baixar o Plotly já, em paralelo com a montagem; o gráfico espera por ele.
carregarPlotly().catch(() => {});

createApp(App).mount('#app');
