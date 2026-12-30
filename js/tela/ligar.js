/* Ao abrir, a rádio tenta tocar sozinha. Se o navegador barrar o som sem um toque, o primeiro toque ou tecla
   em qualquer lugar da página liga. */
import { Radio } from '../nucleo/radio.js';
import { $, noAr } from './dom.js';

const TECLAS_MUDAS = ['Tab', 'Escape', 'Shift', 'Control', 'Alt', 'Meta'];
const pedeToque = () => {
  if (!noAr()) $('ligar').hidden = false;
};

export function acende() {
  if (!$('ligar').hidden && !noAr()) Radio.toca();
}

document.addEventListener('click', acende);
addEventListener('keydown', (e) => {
  if (!TECLAS_MUDAS.includes(e.key) && !e.target.closest('button,a,input')) acende();
});
Radio.aoBarrar(pedeToque);
export const ligaSozinha = () => Radio.tentaSozinha().catch(pedeToque);
