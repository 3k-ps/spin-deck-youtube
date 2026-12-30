/* O card da estação (locução e grade do dia) e a ficha completa. */
import { esc } from '../util.js';
import { cena } from '../arte/cenas.js';
import { icone } from '../arte/icones.js';
import { retrato } from '../arte/locutores.js';
import { logo } from '../arte/logos.js';
import { $, estacao } from './dom.js';
import { abreJanela } from './janelas.js';

document
  .querySelectorAll('[data-ico]')
  .forEach((x) => x.insertAdjacentHTML('afterbegin', icone(x.dataset.ico)));

export function poeEstacao(e) {
  $('iname').textContent = e.name;
  /* em outra aba: sair daqui pararia a música */
  $('verPagina').href = `radios/${e.slug}/`;
  $('ifreq').textContent = e.f;
  $('islogan').textContent = e.slogan;
  $('idesc').textContent = e.desc;
  $('host').innerHTML = `${retrato(e)}<span><b>${esc(e.host)}</b>${esc(e.bio)}</span>`;
  const h = new Date().getHours(),
    horas = e.grid.map((g) => parseInt(g));
  let ja = horas.reduce((m, x, i) => (x <= h && (m < 0 || x > horas[m]) ? i : m), -1);
  if (ja < 0) ja = horas.indexOf(Math.max(...horas));
  $('grid').innerHTML = e.grid
    .map(
      (g, i) =>
        `<li${i === ja ? ' class="ja"' : ''}><b>${g.slice(0, 3)}</b><span>${g.slice(4)}</span>${i === ja ? '<em>Agora</em>' : ''}</li>`,
    )
    .join('');
}

export function abreFicha() {
  const e = estacao(),
    x = e.ficha,
    l = (i, t, c) => `<div><dt>${icone(i)}${t}</dt><dd>${c}</dd></div>`;
  /* a cena se repete aqui: os ids internos ganham outro nome para não colidir com os da vitrola */
  $('fbody').innerHTML =
    `<div class="fcapa">${cena(e)
      .replace(/id="(\w+)"/g, 'id="$1F"')
      .replace(/url\(#(\w+)\)/g, 'url(#$1F)')
      .replace(
        /href="#(\w+)"/g,
        'href="#$1F"',
      )}<span class="avatar">${logo(e)}</span><h3>${esc(e.name)}</h3><p class="freq">${esc(e.f)} FM · ${esc(e.genre)}</p><p>${esc(e.slogan)}</p></div>` +
    `<dl class="fcorpo"><div class="fhost">${retrato(e)}<div><small>No microfone</small><b>${esc(e.host)}</b><p>${esc(e.bio)}</p></div></div>` +
    l('estilo', 'Estilos', x.estilos.map((t) => `<span class="tag">${esc(t)}</span>`).join('')) +
    l('humor', 'Humor da casa', esc(e.mood)) +
    l('hora', 'Melhor horário para ouvir', esc(x.hora)) +
    l('povo', 'Quem escuta', esc(x.publico)) +
    l('sede', 'Estúdio', esc(x.sede)) +
    l('bula', 'Contraindicação', esc(x.bula)) +
    '</dl>';
  abreJanela($('ficha'));
  $('fbody').scrollTop = 0;
}
$('verFicha').onclick = abreFicha;
