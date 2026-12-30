/* As ondas do player em quatro estilos: barras, pontos, onda e fitas, sempre no degradê da rádio. */
import { rep } from '../util.js';
import { media, niveis } from './ritmo.js';
import { $, surge } from './dom.js';

const ONDAS = [
  ['Barras', '<path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4"/>'],
  [
    'Pontos',
    '<path stroke-width="3" d="M5 12h.01M12 5h.01M12 12h.01M12 19h.01M19 12h.01M8.500 8.500h.01M8.500 15.500h.01M15.500 8.500h.01M15.500 15.500h.01"/>',
  ],
  [
    'Onda',
    '<path fill="currentColor" stroke-linejoin="round" d="M2 12c4 0 4-7 7-7s3 4 5 4 3-2 8 3c-5 5-6 3-8 3s-2 4-5 4-3-7-7-7z"/>',
  ],
  [
    'Fitas',
    '<path d="M2 12c4-11 6-11 10 0s6 11 10 0M2 12c4-5 6-5 10 0s6 5 10 0M2 12c4 8 6 8 10 0s6-8 10 0"/>',
  ],
];

$('wave').innerHTML = rep(36, (i) => `<i style="--i:${i}"></i>`);
const barras = [...$('wave').children];
$('wave').insertAdjacentHTML(
  'beforeend',
  '<svg viewBox="0 0 360 88" preserveAspectRatio="none"><linearGradient id="grau" gradientUnits="userSpaceOnUse" x1="0" x2="360">' +
    [1, 2, 3, 4].map((i) => `<stop offset="${(i - 1) / 3}" style="stop-color:var(--e${i})"/>`).join('') +
    '</linearGradient>' +
    rep(5, () => '<path/>') +
    '</svg>',
);
const tracos = [...$('wave').querySelectorAll('path')];

let onda = 0;
function poeOnda(n) {
  onda = ((n % 4) + 4) % 4;
  const [nome, i] = ONDAS[onda],
    b = $('estilo');
  $('wave').dataset.estilo = onda;
  b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg>`;
  b.title = 'Estilo da onda: ' + nome;
  b.setAttribute('aria-label', `Estilo da onda: ${nome}. Toque para trocar`);
  try {
    localStorage.setItem('onda', onda);
  } catch {}
}
$('estilo').onclick = () => {
  poeOnda(onda + 1);
  surge($('wave'), 0);
};
{
  let n = 0;
  try {
    n = +localStorage.getItem('onda') || 0;
  } catch {}
  poeOnda(n);
}
const curva = (p) =>
  p
    .map(([x, y], i) =>
      i
        ? `Q${p[i - 1][0].toFixed(1)} ${p[i - 1][1].toFixed(1)} ${((x + p[i - 1][0]) / 2).toFixed(1)} ${((y + p[i - 1][1]) / 2).toFixed(1)}`
        : `${x} ${y}`,
    )
    .join('') + `L${p.at(-1)[0]} ${p.at(-1)[1].toFixed(1)}`;

let fase = 0;
function linhas(dt) {
  const grave = media(0, 4),
    medio = media(4, 8),
    agudo = media(8, 12);
  fase += dt * (0.5 + (2.2 * (grave + medio)) / 2);
  if (onda === 2)
    [
      [grave, 1.5, 0.5],
      [medio, 2.5, -0.8],
      [agudo, 4.5, 1.2],
    ].forEach(([e, f, v], j) => {
      const lado = (s) =>
        Array.from({ length: 61 }, (_, i) => {
          const u = i / 60;
          return [
            u * 360,
            44 +
              s *
                (0.9 +
                  43 *
                    Math.min(1, e * 1.25) *
                    Math.sin(Math.PI * u) ** 1.5 *
                    Math.abs(Math.sin(Math.PI * f * (u - 0.5) + fase * v + (j ? 0 : Math.PI / 2))) ** 1.3),
          ];
        });
      tracos[j].setAttribute('d', 'M' + curva(lado(-1)) + 'L' + curva(lado(1).reverse()) + 'Z');
    });
  else
    tracos.forEach((c, j) => {
      const e = [grave, medio, (grave + medio) / 2, agudo, (medio + agudo) / 2][j] * 0.8 + grave * 0.2;
      c.setAttribute(
        'd',
        'M' +
          curva(
            Array.from({ length: 61 }, (_, i) => {
              const u = i / 60;
              return [
                u * 360,
                44 +
                  42 *
                    Math.min(1, e * 1.3) *
                    Math.sin(Math.PI * u) ** 1.2 *
                    Math.sin(u * (15 + j * 2.5) + j * 0.9 - fase * (2.2 + j * 0.35)),
              ];
            }),
          ),
      );
    });
}

/* um quadro da animação: `dt` em segundos */
export function desenhaOnda(dt) {
  if (onda > 1) {
    linhas(dt);
    return;
  }
  /* grave no centro, agudo nas pontas */
  barras.forEach((el, i) => {
    const d = (Math.floor(Math.abs(i - 17.5)) * 11) / 17;
    const b = d | 0;
    const v = niveis[b] + (niveis[Math.min(11, b + 1)] - niveis[b]) * (d - b);
    const h = Math.min(1, Math.max(0.08, v ** 0.85 * (1.05 - 0.3 * Math.sin(i * 2.4) ** 2)));
    const a = onda ? (2 * Math.round(h * 5) + 1) / 11 : h;
    el.style.clipPath = `inset(${50 - 50 * a}% 0 round ${onda ? 0 : 9}px)`;
  });
}
