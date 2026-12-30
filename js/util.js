/* Funções pequenas, sem ligação com a página: rodam também no Node. */
export const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

const TROCAS = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
/* todo texto que entra em HTML passa por aqui */
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => TROCAS[c]);

/* 75 → 1:15 */
export const minutos = (s) => {
  s = Math.max(0, Math.floor(s || 0));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
};

/* 43260 → 12h01 */
export const horas = (s) => {
  const m = Math.round(s / 60);
  return m < 60 ? m + ' min' : Math.floor(m / 60) + 'h' + String(m % 60).padStart(2, '0');
};

export const limita = (n, a, b) => Math.min(b, Math.max(a, n));
export const espera = (ms) => new Promise((r) => setTimeout(r, ms));
export const sorteia = (lista) => lista[(Math.random() * lista.length) | 0];
