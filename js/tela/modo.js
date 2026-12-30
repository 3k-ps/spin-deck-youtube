/* Vitrola, vídeo e karaokê.
   O player do YouTube é um só. Na vitrola ele fica pequeno, no lugar da capa do disco; no vídeo, toma o palco.
   O karaokê ainda é só um convite: abre um recado abaixo do player e não mexe na música. */
import { Radio } from '../nucleo/radio.js';
import { $, surge } from './dom.js';

let video = false;

function modo(sim) {
  convite(false);
  if (sim === video) return;
  video = sim;
  document.body.classList.toggle('video', sim);
  $('mVideo').setAttribute('aria-pressed', sim);
  $('mAudio').setAttribute('aria-pressed', !sim);
  Radio.modo(!sim);
}

function convite(abre) {
  if ($('karaoke').hidden === !abre) return;
  $('karaoke').hidden = !abre;
  $('mKaraoke').setAttribute('aria-expanded', abre);
  if (abre) surge($('karaoke'), 12);
}

$('mVideo').onclick = () => modo(true);
$('mAudio').onclick = () => modo(false);
$('mKaraoke').onclick = () => convite($('karaoke').hidden);

/* com o dedo: arrastar para a esquerda traz o vídeo, e para a direita traz a vitrola de volta, na ordem dos botões */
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
  if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y) * 1.5) modo(x < 0);
};
palco.onpointercancel = () => {
  toque = null;
};
palco.ondragstart = (e) => e.preventDefault();
