/* Rodapé: redes, atalhos para as estações e páginas de texto. */
import { CONFIG } from '../config.js';
import { esc } from '../util.js';
import { ESTACOES } from '../dados/estacoes.js';
import { Radio } from '../nucleo/radio.js';
import { $, semMovimento } from './dom.js';
import { abreCreditos } from './creditos.js';
import { ouve } from './dial.js';
import { abreFicha } from './estacao.js';
import { abreFita } from './fita.js';
import { avisa } from './janelas.js';
import { abrePagina } from './pagina.js';
import { abaChat, pagRecados } from './recados.js';
import { TEXTOS } from './textos.js';

const rolagem = () => (semMovimento.matches ? 'auto' : 'smooth');

/* o endereço de cada rede fica em config.js: sem ele, o botão avisa que o perfil ainda vem */
const ICONES = [
  [
    'Instagram',
    '<g fill="none" stroke="currentColor" stroke-width="2"><rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="17" cy="7" r="1.300"/>',
  ],
  [
    'TikTok',
    '<path d="M16 2.500c.3 2.700 1.900 4.400 4.500 4.600v3.300a8 8 0 0 1-4.500-1.400v6.300a6.200 6.200 0 1 1-6.200-6.200l1 .1v3.500a2.800 2.800 0 1 0 1.900 2.600V2.500z"/>',
  ],
  [
    'YouTube',
    '<path fill-rule="evenodd" d="M21.800 7.300a2.700 2.700 0 0 0-1.900-1.900C18.200 5 12 5 12 5s-6.200 0-7.900.4a2.700 2.700 0 0 0-1.900 1.900C1.800 9 1.800 12 1.800 12s0 3 .4 4.700c.2 1 1 1.700 1.900 1.900 1.700.4 7.900.4 7.900.4s6.200 0 7.900-.4a2.700 2.700 0 0 0 1.900-1.900c.4-1.700.4-4.700.4-4.700s0-3-.4-4.700zM10 15.200V8.800l5.400 3.200z"/>',
  ],
  [
    'GitHub',
    '<path d="M12 2a10 10 0 0 0-3.200 19.500c.5.100.7-.2.7-.500v-1.700c-2.800.6-3.400-1.300-3.400-1.300-.5-1.200-1.100-1.500-1.100-1.500-.9-.6.100-.6.100-.6 1 .1 1.500 1 1.500 1 .9 1.500 2.400 1.100 2.900.8.100-.6.400-1.100.6-1.300-2.200-.3-4.600-1.100-4.600-5a4 4 0 0 1 1-2.700c-.1-.3-.4-1.300.1-2.700 0 0 .8-.3 2.700 1a9.500 9.500 0 0 1 5 0c1.900-1.300 2.700-1 2.700-1 .5 1.400.2 2.400.1 2.700a4 4 0 0 1 1 2.700c0 3.900-2.300 4.700-4.600 5 .4.300.7.900.7 1.900v2.800c0 .3.200.6.700.500A10 10 0 0 0 12 2z"/>',
  ],
];

$('redes').innerHTML = ICONES.map(([nome, icone]) => {
  const url = CONFIG.redes[nome];
  const s = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${icone}</svg>`;
  return `<li>${url ? `<a href="${esc(url)}" target="_blank" rel="noopener" aria-label="${nome}" title="${nome}">${s}</a>` : `<button data-rede="${nome}" aria-label="${nome}, em breve" title="${nome}, em breve">${s}</button>`}</li>`;
}).join('');
$('redes').onclick = (e) => {
  const b = e.target.closest('[data-rede]');
  if (b) avisa(`O ${b.dataset.rede} do Spin Deck chega em breve.`);
};

$('rRadios').innerHTML = ESTACOES.map(
  (e, k) => `<li><button data-radio="${k}"><i style="--c:${e.cor}"></i>${esc(e.name)}</button></li>`,
).join('');
const sobe = () => scrollTo({ top: 0, behavior: rolagem() });
$('rRadios').onclick = (e) => {
  const b = e.target.closest('[data-radio]');
  if (!b) return;
  ouve(+b.dataset.radio);
  sobe();
};
$('aoTopo').onclick = sobe;

/* marca a estação sintonizada */
export function poeRodape() {
  document.querySelectorAll('[data-radio]').forEach((b) => {
    if (+b.dataset.radio === Radio.tela.k) b.setAttribute('aria-current', 'true');
    else b.removeAttribute('aria-current');
  });
}

const DESTINOS = {
  musicas: abreFita,
  recados: pagRecados,
  ficha: abreFicha,
  creditos: abreCreditos,
  chat() {
    abaChat(true);
    $('comunidade').scrollIntoView({ behavior: rolagem(), block: 'center' });
  },
};
document.querySelector('footer').addEventListener('click', (ev) => {
  const k = ev.target.closest('[data-ir]')?.dataset.ir;
  if (!k) return;
  if (DESTINOS[k]) {
    DESTINOS[k]();
    return;
  }
  const [titulo, html] = TEXTOS[k];
  abrePagina(titulo, `<div class="ptexto">${html}</div>`);
});
