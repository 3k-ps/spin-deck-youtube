/* Janelas e avisos.
   showModal() poria a janela por cima do player do YouTube, e isso não é permitido: aqui ela abre sobre um véu, abaixo dele. */
import { $ } from './dom.js';

let focoAntes = null;
export function abreJanela(d) {
  if (d.open) return;
  focoAntes = document.activeElement;
  d.show();
  $('veu').hidden = false;
  document.querySelectorAll('header,main,footer').forEach((x) => (x.inert = true));
  document.documentElement.classList.add('janela');
}
document.querySelectorAll('dialog').forEach((d) => {
  d.setAttribute('aria-modal', 'true');
  d.addEventListener('close', () => {
    if (document.querySelector('dialog[open]')) return;
    $('veu').hidden = true;
    document.querySelectorAll('header,main,footer').forEach((x) => (x.inert = false));
    document.documentElement.classList.remove('janela');
    if (focoAntes) focoAntes.focus({ preventScroll: true });
  });
});
export const fechaJanelas = () => document.querySelectorAll('dialog[open]').forEach((d) => d.close());
$('veu').onclick = fechaJanelas;
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') fechaJanelas();
});
document.querySelectorAll('[data-close]').forEach((b) => (b.onclick = () => b.closest('dialog').close()));
/* a faixa do sistema acompanha a tela que está aberta */

const faixa = document.querySelector('meta[name=theme-color]'),
  pintaFaixa = () => {
    faixa.content =
      $('tuner').open && innerWidth <= 500
        ? '#f3f6fd'
        : document.querySelector('.pag[open]') || ($('cheia').open && innerWidth <= 768)
          ? '#F9FAFC'
          : '#E5E6F3';
  };
['tuner', 'ficha', 'credits', 'pagina', 'cheia'].forEach((i) =>
  new MutationObserver(pintaFaixa).observe($(i), { attributeFilter: ['open'] }),
);

let avisoFim = 0;
/* recado curto no pé da tela */
export function avisa(texto) {
  $('aviso').textContent = texto;
  $('aviso').classList.add('ver');
  clearTimeout(avisoFim);
  avisoFim = setTimeout(() => $('aviso').classList.remove('ver'), 2800);
}
