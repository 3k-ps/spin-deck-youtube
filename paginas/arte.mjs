/* Ponte entre as páginas e os dados e desenhos do player: tudo que os modelos usam da rádio entra por aqui. */
import { readFileSync } from 'node:fs';
import { ESTACOES } from '../js/dados/estacoes.js';
import { COMUNIDADE } from '../js/dados/comunidade.js';
import { CENAS } from '../js/paginas/cenas-anuncio.js';
import { capaCD } from '../js/arte/anunciantes.js';
import { cena as cenaBase } from '../js/arte/cenas.js';
import { retrato as retratoBase } from '../js/arte/locutores.js';
import { logo as logoBase } from '../js/arte/logos.js';

const FAIXAS = ESTACOES.flatMap((e) =>
  JSON.parse(readFileSync(new URL(`../dados/musicas/${e.id}.json`, import.meta.url), 'utf8')).musicas.map(
    (m) => ({ radio: e.id, ...m }),
  ),
);
const RECADOS = (e) => COMUNIDADE[e.id].recados;

/* cada desenho na página recebe ids próprios, para um gradiente não roubar a cor do outro */
let n = 0;
const isola = (svg) => {
  const s = `a${++n}`;
  return svg
    .replace(/\bid="([\w-]+)"/g, `id="$1${s}"`)
    .replace(/url\(#([\w-]+)\)/g, `url(#$1${s})`)
    .replace(/href="#([\w-]+)"/g, `href="#$1${s}"`);
};
export const zeraIds = () => {
  n = 0;
};
export { ESTACOES, FAIXAS, RECADOS };
export const logo = (e) => isola(logoBase(e).replace(/z\d+-/g, 'z-'));
export const cena = (e) => isola(cenaBase(e));
export const retrato = (e) =>
  isola(
    retratoBase(e)
      .replace(' class="retrato"', '')
      .replace(/oculos\d+/g, 'oculos'),
  );
export const capa = (arquivo) =>
  isola(`<svg viewBox="0 0 100 100" aria-hidden="true">${capaCD(arquivo)}</svg>`);
/* a cena do anunciante com o controle na posição t (0 a 1) */
export const cenaMarca = (a, t) => {
  const { min, max, passo } = a.simula,
    v = min + Math.round(((max - min) * t) / passo) * passo;
  return isola(
    `<svg viewBox="0 0 600 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${CENAS[a.slug]((v - min) / (max - min), v)}</svg>`,
  );
};
/* cor de fundo e do título da capa do comercial, lidas do próprio desenho */
export const coresDaCapa = (arquivo) => {
  const s = capaCD(arquivo);
  return [s.match(/fill="(#\w+)" d="M0 0h100v100H0z"/)[1], s.match(/<text[^>]*fill="(#\w+)"/)[1]];
};
const luz = (h) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(h.slice(i, i + 2), 16) / 255;
    return v <= 0.04 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contraste = (a, b) => {
  const [x, y] = [luz(a), luz(b)].sort((m, k) => k - m);
  return (x + 0.05) / (y + 0.05);
};
/* a cor pedida se der leitura sobre o fundo; senão, a primeira das reservas que der */
export const legivel = (fundo, ...cores) =>
  [...cores, '#111216', '#ffffff'].find((c) => contraste(c, fundo) >= 4.5) || '#111216';
