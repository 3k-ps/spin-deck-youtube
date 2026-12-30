/* Vitrola, vídeo e karaokê: três cenas para a mesma música.
   O player do YouTube é um só. Na vitrola ele fica no lugar da capa do disco; no vídeo, toma o palco. O karaokê ainda é
   só um convite: uma TV com o recado, com o player ao lado. Entrar nele não mexe na música. */
import { Radio } from '../nucleo/radio.js';
import { $ } from './dom.js';

const CENAS = ['vitrola', 'video', 'karaoke'];
const BOTOES = { vitrola: 'mAudio', video: 'mVideo', karaoke: 'mKaraoke' };
let cena = 'vitrola';

function mostra(nova) {
  if (nova === cena) return;
  cena = nova;
  for (const c of CENAS) $(BOTOES[c]).setAttribute('aria-pressed', c === cena);
  document.body.classList.toggle('video', cena === 'video');
  document.body.classList.toggle('karaoke', cena === 'karaoke');
  $('karaoke').hidden = cena !== 'karaoke';
  if (cena !== 'karaoke') Radio.modo(cena === 'vitrola');
}

for (const c of CENAS) $(BOTOES[c]).onclick = () => mostra(c);

/* com o dedo: arrastar para a esquerda traz a próxima cena, e para a direita a anterior, na ordem dos botões */
const palco = document.querySelector('.palco');
let toque = null;
palco.onpointerdown = (e) => {
  toque = e.isPrimary && !e.button ? { x: e.clientX, y: e.clientY } : null;
};
palco.onpointerup = (e) => {
  if (!toque) return;
  const x = e.clientX - toque.x;
  const y = e.clientY - toque.y;
  toque = null;
  if (Math.abs(x) < 50 || Math.abs(x) < Math.abs(y) * 1.5) return;
  const vizinha = CENAS[CENAS.indexOf(cena) + (x < 0 ? 1 : -1)];
  if (vizinha) mostra(vizinha);
};
palco.onpointercancel = () => {
  toque = null;
};
palco.ondragstart = (e) => e.preventDefault();
