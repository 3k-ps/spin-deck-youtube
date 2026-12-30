/* Volume e mudo. */
import { CONFIG } from '../config.js';
import { limita } from '../util.js';
import { Radio } from '../nucleo/radio.js';
import { $ } from './dom.js';

let vol = CONFIG.player.volumeInicial;
let mudo = false;

/* o iPhone não deixa a página mudar o volume: ali fica só o botão de mudo, e o volume é o do aparelho */
$('console').classList.toggle('semvol', !Radio.temVolume);
function volume(v, m = false) {
  vol = limita(v, 0, 1);
  mudo = m;
  Radio.volume(vol, mudo);
  const p = Math.round(vol * 100);
  $('fill').style.width = $('thumb').style.left = p + '%';
  $('vnum').textContent = mudo ? '––' : p;
  $('mute').classList.toggle('m', mudo);
  $('mute').setAttribute('aria-pressed', mudo);
  $('mute').setAttribute('aria-label', mudo ? 'Ligar o som (M)' : 'Tirar o som (M)');
  $('waves').style.display = mudo ? 'none' : '';
  $('slider').setAttribute('aria-valuenow', mudo ? 0 : p);
}

const trilha = $('slider');
const arrasta = (e) => {
  const r = trilha.getBoundingClientRect();
  volume((e.clientX - r.left) / r.width);
};
trilha.onpointerdown = (e) => {
  trilha.setPointerCapture(e.pointerId);
  arrasta(e);
};
trilha.onpointermove = (e) => {
  if (trilha.hasPointerCapture(e.pointerId)) arrasta(e);
};
trilha.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    volume(vol - Math.sign(e.deltaY) * 0.04);
  },
  { passive: false },
);
$('mute').onclick = () => alternaMudo();
export const mexeVolume = (d) => volume(vol + d);
export const alternaMudo = () => volume(vol, !mudo);
volume(vol);
