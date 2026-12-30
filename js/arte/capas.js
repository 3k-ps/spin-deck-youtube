/* Capas ilustradas: a de cada rádio, a de cada música e a de cada comercial. */
import { esc, rep } from '../util.js';
import { capaCD } from './anunciantes.js';

const svg = (b) =>
  `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${b}</svg>`;
const motivo = (e) => e.motif.replace(/="([ABC])"/g, (_, x) => `="${e.pal['ABC'.indexOf(x)]}"`);
/* cor do rótulo: a da rádio se der leitura; senão, preto ou branco */
const luz = (h) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(h.slice(i, i + 2), 16) / 255;
    return v <= 0.04 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contraste = (a, b) => {
  const [x, y] = [luz(a), luz(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};
const corTexto = (p) =>
  [p[1], p[2], '#111216', '#ffffff'].find((c) => contraste(c, p[0]) >= 4.5) || '#111216';
const rotulo = (t, e) =>
  `<path fill="${e.pal[0]}" d="M0 86h100v14H0z"/><text x="6" y="95" fill="${corTexto(e.pal)}" font-weight="800" font-size="${Math.min(7, 150 / t.length)}" font-family="Plus Jakarta Sans,sans-serif">${esc(t)}</text>`;
export const capaRadio = (e) =>
  svg(`<path fill="${e.pal[0]}" d="M0 0h100v100H0z"/>${motivo(e)}${rotulo(e.name, e)}`);
export function capaFaixa(e, item) {
  const i = item.n || 0,
    g = (i >> 2) % 3,
    p = e.pal,
    [a, b, c] = g === 0 ? p : g === 1 ? [p[2], p[0], p[1]] : [p[1], p[2], p[0]],
    v = { ...e, pal: [a, b, c] },
    m = motivo(v);
  const corpo = [
    `<g transform="translate(50 46) scale(1.45) translate(-50 -46)">${m}</g>`,
    `<path fill="${c}" d="M0 0h100v100H0z"/><circle cx="50" cy="44" r="38" fill="${a}"/><g transform="translate(50 44) scale(.62) translate(-50 -46)">${m}</g>`,
    rep(4, (j) => `<g transform="translate(${(j % 2) * 50} ${(j >> 1) * 43}) scale(.5 .43)">${m}</g>`),
    `<path fill="${b}" d="M0 0h30v100H0z"/><g transform="translate(22 6) scale(.8)">${m}</g>`,
  ][i % 4];
  return svg(`<path fill="${a}" d="M0 0h100v100H0z"/>${corpo}${rotulo(item.titulo, v)}`);
}

/* cada comercial tem a própria capa de CD; um comercial de teste, sem capa, usa a genérica */
export const capaAd = (e, item) =>
  svg(
    capaCD((item && item.audio) || e.comerciais[0][0]) ||
      `<path fill="${e.pal[1]}" d="M0 0h100v100H0z"/><path fill="${e.pal[0]}" d="M20 42h12l22-16v44L32 54H20z"/><path fill="none" stroke="${e.pal[0]}" stroke-width="5" stroke-linecap="round" d="M64 38c5 5 5 15 0 20M73 30c10 10 10 26 0 36"/>`,
  );
