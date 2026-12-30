/* O ritmo que move as ondas: 12 faixas de som, do grave ao agudo.
   Nos comerciais ele já vem medido do próprio áudio (dados/ritmo/), 20 vezes por segundo. A página não pode ler o som do
   YouTube: nas músicas, é um desenho no andamento de cada rádio. */
const LETRAS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const VALOR = Object.fromEntries([...LETRAS].map((c, i) => [c, i / 63]));
const BPM = {
  boleto: 82,
  gratiluz: 96,
  tetano: 120,
  marginal: 118,
  corre: 90,
  suvaco: 112,
  couvert: 104,
  naftalina: 150,
};

export const niveis = new Float32Array(12);
/* média das faixas a até b */
export const media = (a, b) => {
  let s = 0;
  for (let i = a; i < b; i++) s += niveis[i];
  return s / (b - a);
};

const medidos = new Map();
export function pedeRitmo(item) {
  if (!item?.audio || medidos.has(item.audio)) return;
  medidos.set(item.audio, '');
  const nome = item.audio
    .split('/')
    .pop()
    .replace(/\.\w+$/, '');
  fetch(`dados/ritmo/${nome}.txt`)
    .then((r) => (r.ok ? r.text() : ''))
    .then((t) => medidos.set(item.audio, t.trim()))
    .catch(() => medidos.delete(item.audio));
}

function ritmoInventado(item, s) {
  const b = (s * (BPM[item.radio] || 100)) / 60,
    f = b % 1,
    n = b | 0,
    semente = item.chave.charCodeAt(1) + item.chave.charCodeAt(3),
    r = (i, j) => {
      const x = Math.sin(i * 127.1 + j * 311.7 + semente) * 43758.5453;
      return x - Math.floor(x);
    };
  for (let i = 0; i < 12; i++) {
    const meio = (b * 2) | 0,
      g = (b * 2) % 1,
      bate =
        i < 4
          ? Math.exp(-3.2 * f) * (n % 2 ? 0.75 : 1)
          : i < 8
            ? Math.exp((-2.6 * ((b + 1) % 2)) / 1.2) * 0.55 + r(meio, i) * 0.5 * Math.exp(-2 * g)
            : r((b * 4) | 0, i) * 0.6 * Math.exp(-2.4 * ((b * 4) % 1));
    niveis[i] += (Math.min(1, 0.14 + bate * (0.62 + 0.3 * r(n >> 2, i))) - niveis[i]) * 0.35;
  }
}

let relTempo = -1;
let relEm = 0;
/* `x` é Radio.tela; `t`, a hora do quadro */
export function leRitmo(x, on, t) {
  pedeRitmo(x.item);
  /* o relógio do áudio anda aos saltos em alguns celulares; entre um salto e outro, o tempo é estimado */
  if (x.tempo !== relTempo) {
    relTempo = x.tempo;
    relEm = t;
  }
  const r = medidos.get(x.item.audio);
  if (on && !r && !x.item.ad) {
    ritmoInventado(x.item, x.tempo + Math.min(0.3, (t - relEm) / 1000));
    return;
  }
  if (!on || !r) {
    for (let b = 0; b < 12; b++) niveis[b] *= 0.86;
    return;
  }
  const q = (x.tempo + Math.min(0.3, (t - relEm) / 1000)) * 20,
    n = r.length / 12,
    a = Math.min(n - 1, q | 0),
    p = Math.min(n - 1, a + 1),
    m = q - (q | 0);
  for (let b = 0; b < 12; b++) niveis[b] = VALOR[r[a * 12 + b]] * (1 - m) + VALOR[r[p * 12 + b]] * m;
}
