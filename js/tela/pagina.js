/* A página inteira que abre por cima da rádio: lista de músicas, recados e textos do rodapé usam esta mesma. */
import { esc } from '../util.js';
import { logo } from '../arte/logos.js';
import { $ } from './dom.js';
import { abreJanela } from './janelas.js';

export function abrePagina(titulo, html) {
  $('ptitulo').textContent = titulo;
  $('pbody').innerHTML = html;
  if (!$('pagina').open) abreJanela($('pagina'));
  $('pbody').scrollTop = 0;
}

export const topoPagina = (e, titulo, texto, dica = '') =>
  `<div class="ptopo"><span class="avatar">${logo(e)}</span><div><h3>${esc(titulo)}</h3><p>${esc(texto)}</p>${dica ? `<p>${esc(dica)}</p>` : ''}</div></div>`;
