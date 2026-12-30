/* Atalhos do teclado: setas trocam de estação, números vão direto, espaço toca e pausa, M tira o som. */
import { ESTACOES } from '../dados/estacoes.js';
import { Radio } from '../nucleo/radio.js';
import { $ } from './dom.js';
import { teclaNoDial } from './dial.js';
import { abreLab } from './lab.js';
import { alternaMudo, mexeVolume } from './volume.js';

const N = ESTACOES.length;
const PASSO = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 };

addEventListener('keydown', (e) => {
  const passo = PASSO[e.key];
  if (e.target.closest('input,textarea')) return;
  if ($('tuner').open) {
    teclaNoDial(e, passo);
    return;
  }
  if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
  if (passo) {
    e.preventDefault();
    if (e.target === $('slider')) mexeVolume(e.key === 'ArrowUp' || e.key === 'ArrowRight' ? 0.05 : -0.05);
    else Radio.sintoniza((Radio.tela.k + passo + N) % N);
  } else if (e.key >= '1' && e.key <= String(N)) Radio.sintoniza(+e.key - 1);
  else if (e.key === ' ' && !e.target.closest('button')) {
    e.preventDefault();
    if (!e.repeat) Radio.alterna();
  } else if (e.key.toLowerCase() === 'm') alternaMudo();
  else if (e.key === 'L' && e.shiftKey) abreLab();
});
