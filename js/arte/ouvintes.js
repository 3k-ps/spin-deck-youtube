/* Avatares e selos dos ouvintes inventados. */
import { ESTACOES } from '../dados/estacoes.js';

/* avatar ilustrado de ouvinte, nas cores da rádio */
const PELE = ['#f1c9a5', '#8d5a3b', '#d79f74', '#5f3b28', '#e8b48c'];
const CABELO = [
  '<path d="M28 44c-3-30 47-30 44 0-8-9-14-13-22-13s-14 4-22 13z"/>',
  '<path d="M26 66c-6-52 54-52 48 0l-8-2c2-20-4-28-16-28s-18 8-16 28z"/>',
  '<circle cx="50" cy="17" r="9"/><path d="M29 42c0-24 42-24 42 0-12-10-30-10-42 0z"/>',
  '<circle cx="33" cy="33" r="11"/><circle cx="46" cy="25" r="12"/><circle cx="60" cy="27" r="12"/><circle cx="69" cy="37" r="9"/>',
  '<path d="M27 36c2-19 44-19 46 0zM60 33h24v5H60z"/>',
];
const EXTRA = [
  '<path d="M35 47h12v7H35zM53 47h12v7H53zM47 50h6"/>',
  '',
  '<path d="M27 50a23 23 0 0 1 46 0M24 46v12M76 46v12" stroke-width="6"/>',
  '<path d="M42 65c5-4 11-4 16 0"/>',
  '',
];
export function avatar(e, i) {
  const [a, b, c] = e.pal,
    f = [b, c, a][i % 3],
    r = [c, a, b][i % 3],
    escuro = ['#242321', '#4d2a12', '#111216', '#3a2f4a', '#7a3b1c'][i % 5],
    pele = PELE[(i + ((i / 5) | 0) * 2 + ESTACOES.indexOf(e)) % 5];
  return `<svg class="av" viewBox="0 0 100 100" aria-hidden="true"><path fill="${f}" d="M0 0h100v100H0z"/><path fill="${r}" d="M14 100c0-22 16-28 36-28s36 6 36 28z"/><path fill="${pele}" d="M43 62h14v14a7 7 0 0 1-14 0z"/><circle cx="50" cy="49" r="20" fill="${pele}"/><g fill="${escuro}">${CABELO[i % 5]}</g><g fill="#111216"><circle cx="42" cy="51" r="2.200"/><circle cx="58" cy="51" r="2.200"/></g><path d="M44 60h12" stroke="#111216" stroke-width="2.200" stroke-linecap="round"/><g fill="none" stroke="#111216" stroke-width="2.500" stroke-linecap="round">${EXTRA[(i + ((i / 5) | 0) * 3) % 5]}</g></svg>`;
}
/* selos: a ideia é a dos chats de transmissão, com as honrarias que o Spin Deck pode pagar */
export const SELOS = {
  locucao: [
    'No microfone',
    'Tem a chave do estúdio e o único fone que funciona.|Passando no concurso. Ainda não abrimos concurso.',
    '#e8402b',
    '<path d="M8 1.500a2.700 2.700 0 0 0-2.700 2.700v3.600a2.700 2.700 0 0 0 5.400 0V4.200A2.700 2.700 0 0 0 8 1.500z"/><path fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" d="M3 7.800a5 5 0 0 0 10 0M8 12.800v2"/>',
  ],
  mod: [
    'Moderação',
    'Abaixa o volume dos outros, nunca o próprio.|Reclamando do volume três vezes no mesmo dia.',
    '#1f7a5c',
    '<path d="M8 1l6 2.200v4.300c0 3.700-2.400 6.200-6 7.500-3.600-1.300-6-3.800-6-7.500V3.200z"/><path stroke="var(--fundo,var(--s))" stroke-width="1.700" stroke-linecap="round" d="M5.300 7v2M8 5v6M10.700 7v2"/>',
  ],
  first: [
    'First',
    'Chegou antes da vinheta e faz questão de contar.|Acordando antes de quem apresenta.',
    '#e98325',
    '<path d="M9.900 1.500v13H6.700V5.700L4 7V4.200l3.700-2.700z"/>',
  ],
  demo: [
    'Desde a fita demo',
    'Ouvia a rádio quando ela ainda era ruim de propósito.|Guardando a fita. E achando onde tocar.',
    '#6a4fc0',
    '<path fill-rule="evenodd" d="M2.500 3h11A1.500 1.500 0 0 1 15 4.500v7a1.500 1.500 0 0 1-1.500 1.500h-11A1.500 1.500 0 0 1 1 11.500v-7A1.500 1.500 0 0 1 2.500 3zm2.300 3.200a1.800 1.800 0 1 0 0 3.600 1.800 1.800 0 0 0 0-3.600zm6.400 0a1.800 1.800 0 1 0 0 3.600 1.800 1.800 0 0 0 0-3.600z"/>',
  ],
  carne: [
    'Carnê em dia',
    'Pagou a assinatura. A assinatura não existe.|Pagando. Depois a gente explica.',
    '#d13d7a',
    '<path d="M8 1.200l2 4.400 4.800.5-3.600 3.200 1 4.700L8 11.600 3.800 14l1-4.700L1.200 6.100 6 5.600z"/>',
  ],
  vip: [
    'VIP',
    'Lugar marcado na antessala, ao lado do bebedouro.|Conhecendo alguém que conhece alguém.',
    '#111216',
    '<path fill="#f0bd4f" d="M1.500 4.500L5 7l3-5 3 5 3.500-2.500-1.300 8.500H2.800z"/>',
  ],
  coruja: [
    'Turno da madrugada',
    'Dorme de dia. Diz que é por escolha.|Mandando recado entre duas e cinco da manhã.',
    '#2c4a9e',
    '<path d="M9.500 1.300A6.900 6.900 0 1 0 14.700 10 5.900 5.900 0 0 1 9.500 1.300z"/>',
  ],
  pede: [
    'Pede música',
    'Pede sempre a mesma. A resposta também é a mesma.|Pedindo de novo.',
    '#0f7fa8',
    '<path d="M6 2.700l8-1.500v9.300a2.400 2.400 0 1 1-1.800-2.300V4.700L7.800 5.500v6.800A2.400 2.400 0 1 1 6 10z"/>',
  ],
  estreia: [
    'Estreia',
    'Primeira vez no chat. Seja gentil.|Escrevendo no chat. É o seu, aliás.',
    '#4f9a55',
    '<path d="M7.200 14.500V9.300C3.500 9.400 1.500 7 1.500 3.500 5 3.300 7.300 4.800 8 7.300c.6-3 2.900-4.800 6.500-4.800 0 4-2 6.500-5.700 6.600v5.400z"/>',
  ],
};
const DISTRIBUI = [
  ['first'],
  ['mod', 'demo'],
  ['pede'],
  [],
  ['vip', 'carne'],
  ['coruja'],
  ['carne'],
  ['mod'],
  [],
  ['demo', 'coruja'],
  ['carne', 'pede'],
  ['pede'],
];
/* cada ouvinte tem sempre os mesmos selos, no recado e no chat; a distribuição muda de rádio para rádio */
export const selosDe = (e, i) => DISTRIBUI[(i + ESTACOES.indexOf(e) * 5) % DISTRIBUI.length];
export const iconeSelo = (k) => `<i><svg viewBox="0 0 16 16" aria-hidden="true">${SELOS[k][3]}</svg></i>`;
const selo = (k, nome) => {
  const [t, d, c] = SELOS[k];
  return `<span class="selo${nome ? ' nome' : ''}" style="--s:${c}" title="${t}: ${d.split('|')[0]}"${nome ? '' : ` role="img" aria-label="Selo: ${t}"`}>${iconeSelo(k)}${nome ? `<span>${t}</span>` : ''}</span>`;
};
export const selos = (l, nome) =>
  l.length ? `<span class="selos">${l.map((k) => selo(k, nome)).join('')}</span>` : '';
