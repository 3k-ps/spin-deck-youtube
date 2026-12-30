/* O dial: a roda com as estações. No computador fica aberto à esquerda; no celular abre em tela própria. */
import { logo } from '../arte/logos.js';
import { ESTACOES } from '../dados/estacoes.js';
import { Radio } from '../nucleo/radio.js';
import { clique } from '../nucleo/sons.js';
import { $, computador, noAr, semMovimento } from './dom.js';
import { abreJanela } from './janelas.js';
import { acende } from './ligar.js';

const N = ESTACOES.length;
/* o spin mostra 5 posições: com menos de 6 rádios, cada uma aparece em mais de uma vaga da roda */
const VAGAS = N * Math.ceil(6 / N);
const itens = Array.from({ length: VAGAS }, (_, i) => {
  const e = ESTACOES[i % N];
  const b = document.createElement('div');
  b.className = 'item';
  b.dataset.i = i % N;
  b.vaga = i;
  b.innerHTML = `<div class="knob">${logo(e)}</div><span><b>${e.name}</b><small>${e.genre}</small></span><button class="go">Ouvir</button>`;
  $('wheel').append(b);
  return b;
});

const mod = (n) => ((n % N) + N) % N;
const wh = $('wheel');
/* computador: linha fina que acompanha a curva do spin, com uma seta em cada ponta */
const trilho = document.createElement('div');
trilho.id = 'trilho';
trilho.setAttribute('aria-hidden', 'true');
trilho.innerHTML =
  '<svg aria-hidden="true"><mask id="vao" maskUnits="userSpaceOnUse" x="-20" y="-50" width="400" height="1400"><path fill="#fff" d="M-20-50h400v1400H-20z"/>' +
  '<circle/>'.repeat(VAGAS) +
  '</mask><g mask="url(#vao)"><path/></g></svg>';
const vaos = [...trilho.querySelectorAll('circle')],
  SOBRA = 22;
let meio = 0,
  raio = 0,
  pontas = [];
function poeTrilho(h) {
  const it = passo - 12;
  meio = h / 2 + SOBRA;
  raio = it / 2 + 1;
  const X = (d) => 18 + it / 2 + curva * d * d,
    f = Math.min(alcance + 0.08, (h / 2 + 4) / passo),
    p = [];
  for (let i = 0; i <= 40; i++) {
    const d = f * (i / 20 - 1);
    p.push(X(d).toFixed(1) + ' ' + (meio + d * passo).toFixed(1));
  }
  /* a ponta da seta faz parte da mesma linha: nasce exatamente onde o arco termina e segue a inclinação dele */
  const g = Math.atan2(passo, 2 * curva * f),
    asa = 9,
    seta = (s) => {
      const x = X(f),
        y = meio + s * f * passo,
        r = (k) =>
          `${(x - asa * Math.cos(g + k * 0.62)).toFixed(1)} ${(y - s * asa * Math.sin(g + k * 0.62)).toFixed(1)}`;
      return `M${r(-1)}L${x.toFixed(1)} ${y.toFixed(1)}L${r(1)}`;
    };
  pontas = [-1, 1].map((s) => [X(f), meio + s * f * passo]);
  trilho.querySelector('g path').setAttribute('d', 'M' + p.join('L') + seta(-1) + seta(1));
  trilho.firstChild.setAttribute('height', h + 2 * SOBRA);
}

/* até que distância do centro uma rádio aparece: 2,6 mostra 5 rádios; 3,6 mostra 7. A curva se abre junto, com o mesmo desenho */
const CINCO = 2.6,
  SETE = 3.6;
let alcance = CINCO,
  curva = 15,
  passo = 118,
  pos = 0,
  alvo = 0,
  mao = null,
  girando = 0,
  dente = 0;
function arruma() {
  const abre = CINCO / alcance;
  itens.forEach((e, i) => {
    const d = naRoda(i - pos),
      a = Math.abs(d);
    e.style.transform = `translate(${Math.min(170, curva * d * d)}px,${d * passo + Math.sign(d) * Math.min(1, a) * 4}px) rotate(${d * 10 * abre}deg) scale(${1 - a * 0.07 * abre})`;
    e.style.opacity = Math.max(0, Math.min(1 - a * 0.2 * abre, (alcance - a) * 1.8));
    e.style.visibility = a > alcance - 0.02 ? 'hidden' : '';
    e.style.zIndex = 9 - Math.round(a);
    e.classList.toggle('sel', a < 0.4);
    const v = vaos[i];
    v.setAttribute('cx', 18 + raio + Math.min(170, curva * d * d));
    v.setAttribute('cy', meio + d * passo + Math.sign(d) * Math.min(1, a) * 4);
    v.setAttribute('r', Math.max(0, (raio - 2) * (1 - a * 0.07 * abre) * Math.min(1, (alcance - a) * 4)));
  });
  const n = Math.round(pos);
  if (n !== dente) {
    dente = n;
    clique();
  }
}
/* distância até o centro, dando a volta na roda */
const naRoda = (n) => ((((n + VAGAS / 2) % VAGAS) + VAGAS) % VAGAS) - VAGAS / 2;
/* computador: o spin vai do título até o fim da tela, com a página no topo ou rolada */
function alturaDaRoda() {
  const s = $('topo').parentNode.getBoundingClientRect().top;
  const acima = wh.getBoundingClientRect().top - s;
  return Math.round(Math.max(410, Math.min(1080, innerHeight - Math.max(12, s) - acima - 34)));
}
let altura = 0;
const mede = () => {
  const pc = computador.matches;
  if (pc) wh.style.setProperty('--roda', alturaDaRoda() + 'px');
  const h = wh.clientHeight;
  if (!h) return;
  altura = h;
  alcance = pc && innerHeight >= 900 && VAGAS > 7 ? SETE : CINCO;
  curva = 15 * (CINCO / alcance) ** 2;
  passo = Math.max(66, Math.min(pc ? 150 : 116, h / (2 * alcance - 0.05)));
  wh.style.setProperty('--item', passo - 12 + 'px');
  poeTrilho(h);
};
addEventListener('resize', mede);
addEventListener(
  'scroll',
  () => {
    if (computador.matches && alturaDaRoda() !== altura) mede();
  },
  { passive: true },
);
let giroEm = 0;
function gira(t) {
  if (!$('tuner').open && !computador.matches) {
    girando = 0;
    return;
  }
  const dt = Math.min(0.1, Math.max(0, (t - giroEm) / 1000));
  giroEm = t;
  if (!mao) {
    pos += (alvo - pos) * (semMovimento.matches ? 1 : 1 - Math.exp(-9 * dt));
    if (Math.abs(alvo - pos) < 0.008) {
      pos = alvo;
      if (mod(alvo) !== Radio.tela.k) Radio.sintoniza(mod(alvo));
    }
  }
  arruma();
  girando = requestAnimationFrame(gira);
}
const liga = () => {
  mede();
  alvo = Radio.tela.k;
  pos = alvo - 1.5;
  dente = Math.round(pos);
  arruma();
  if (!girando) girando = requestAnimationFrame(gira);
};

/* leva a roda até a estação k, pelo caminho mais curto */
export function miraNa(k) {
  alvo += mod(k - alvo + N / 2) - N / 2;
}

/* o botão de cada estação. Computador: "No ar" é só um indicador, sem clique. Celular: no lugar dele, o que volta para a tela */
export function marcaNoAr(on) {
  itens.forEach((x, i) => {
    const g = x.querySelector('.go');
    let t = 'Ouvir';
    if (on && i % N === Radio.tela.k) t = computador.matches ? 'No ar' : 'Continuar ouvindo';
    if (g.textContent === t) return;
    g.textContent = t;
    g.disabled = t === 'No ar';
    g.classList.toggle('volta', t === 'Continuar ouvindo');
  });
}

/* sintoniza a estação k e garante que ela toque */
export function ouve(k) {
  Radio.sintoniza(k);
  if (!noAr()) Radio.toca();
}

$('change').onclick = () => {
  abreJanela($('tuner'));
  liga();
};

/* computador: dial aberto à esquerda e player acima do toca-discos; celular: player e seletor em tela cheia */
export function arrumaLugar() {
  if (computador.matches) {
    if ($('tuner').open) $('tuner').close();
    document.querySelector('main>section:last-child').prepend($('console'));
    $('arc').append(trilho, wh);
    liga();
  } else {
    $('arc').prepend($('console'));
    $('tuner').append(trilho, wh);
  }
}

/* as setas são só desenho: um toque nelas não pode cair na rádio vizinha */
const naSeta = (e) => {
  const r = trilho.getBoundingClientRect();
  return pontas.some(([x, y]) => Math.hypot(e.clientX - r.x - x, e.clientY - r.y - y) < 22);
};
wh.onpointerdown = (e) => {
  wh.setPointerCapture(e.pointerId);
  mao = {
    y: e.clientY,
    p: pos,
    item: e.target.closest('.item'),
    go: e.target.closest('.go'),
    last: e.clientY,
    t: e.timeStamp,
    v: 0,
    moveu: false,
    seta: naSeta(e),
  };
};
wh.onpointermove = (e) => {
  if (!mao) return;
  const dt = Math.max(1, e.timeStamp - mao.t);
  mao.v = (e.clientY - mao.last) / dt;
  mao.last = e.clientY;
  mao.t = e.timeStamp;
  if (Math.abs(e.clientY - mao.y) > 6) mao.moveu = true;
  pos = mao.p - (e.clientY - mao.y) / passo;
};
wh.onpointerup = wh.onpointercancel = (e) => {
  if (!mao) return;
  if (mao.seta && !mao.moveu) {
    mao = null;
    return;
  }
  if (e.type === 'pointerup') acende();
  if (mao.moveu)
    alvo = Math.round(pos - (e.timeStamp - mao.t < 90 ? Math.max(-2, Math.min(2, mao.v)) * 1.1 : 0));
  else if (mao.go && e.type === 'pointerup') {
    const g = mao.go;
    mao = null;
    ouvir(g);
    return;
  } else {
    const d = mao.item ? Math.round(naRoda(mao.item.vaga - pos)) : 0;
    if (mao.item && !d && $('tuner').open && e.type === 'pointerup') {
      mao = null;
      if (!noAr()) Radio.toca();
      $('tuner').close();
      return;
    }
    alvo = Math.round(pos + d);
  }
  mao = null;
  /* celular: soltou o dedo na rádio, ela já toca por trás; o spin só fecha quando a pessoa toca no botão ou no card do meio */
  if ($('tuner').open && e.type === 'pointerup') ouve(mod(alvo));
};

function ouvir(g) {
  ouve(+g.parentNode.dataset.i);
  if ($('tuner').open) $('tuner').close();
}
/* pelo teclado; com o dedo ou o mouse, quem resolve é o pointerup */
wh.onclick = (e) => {
  const g = e.target.closest('.go');
  if (g && !e.detail) ouvir(g);
};

/* setas do teclado e Enter, com o dial do celular aberto */
export function teclaNoDial(e, passos) {
  if (passos) {
    e.preventDefault();
    alvo += passos;
  } else if (e.key === 'Enter' && !e.target.closest('.go')) {
    e.preventDefault();
    ouve(mod(alvo));
  }
}
