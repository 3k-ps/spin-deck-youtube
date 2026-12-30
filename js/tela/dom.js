/* Atalhos para a página, usados por todas as partes da tela. */
import { ESTACOES } from '../dados/estacoes.js';
import { Radio } from '../nucleo/radio.js';

export const $ = (id) => document.getElementById(id);
export const semMovimento = matchMedia('(prefers-reduced-motion: reduce)');
export const computador = matchMedia('(min-width:769px)');
export const dedo = matchMedia('(pointer:coarse)');

/* a estação sintonizada */
export const estacao = () => ESTACOES[Radio.tela.k];
export const noAr = () => Radio.tela.tocando;

/* entrada suave: aparece subindo `y` pixels */
export const surge = (el, y, atraso = 0) =>
  semMovimento.matches ||
  el.animate(
    [
      { opacity: 0, translate: `0 ${y}px` },
      { opacity: 1, translate: '0 0' },
    ],
    { duration: 600, delay: atraso, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' },
  );
