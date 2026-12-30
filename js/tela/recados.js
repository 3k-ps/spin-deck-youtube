/* Recados dos ouvintes, coleção de selos e a troca entre recados e chat. */
import { esc } from '../util.js';
import { SELOS, avatar, iconeSelo, selos, selosDe } from '../arte/ouvintes.js';
import { COMUNIDADE } from '../dados/comunidade.js';
import { $, estacao, surge } from './dom.js';
import { abrePagina, topoPagina } from './pagina.js';
import { Chat } from './chat.js';

const recado =
  (e) =>
  ([u, q, t], i) =>
    `<li>${avatar(e, i)}<div><div class="quem"><b>${esc(u)}</b>${selos(selosDe(e, i), true)}</div><small>${esc(q)}</small><p>${esc(t)}</p></div></li>`;
const recadosDe = (e) => COMUNIDADE[e.id].recados;

/* cinco recados à vista; os demais abrem em página própria */
export function poeRecados(e) {
  $('recados').innerHTML = recadosDe(e).slice(0, 5).map(recado(e)).join('');
  $('maisRecados').textContent = `Ver todos os ${recadosDe(e).length} recados`;
}

export function pagRecados() {
  const e = estacao();
  abrePagina(
    'Recados dos ouvintes',
    topoPagina(e, e.name, `${recadosDe(e).length} recados que chegaram à redação`) +
      `<ul class="pgrade" id="mural">${recadosDe(e).map(recado(e)).join('')}</ul>` +
      `<section class="colecao"><h3>Coleção de selos</h3><p>São ${Object.keys(SELOS).length}. Nenhum dá desconto.</p><ul>${Object.entries(
        SELOS,
      )
        .map(([k, [t, d, c]], i) => {
          const [frase, como] = d.split('|');
          return `<li style="--s:${c}"><div class="figura"><span class="dot" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>${iconeSelo(k)}</div><div class="texto"><b>${t}</b><p>${frase}</p><small><strong>Como se ganha</strong>${como}</small></div></li>`;
        })
        .join('')}</ul></section>`,
  );
}

export function abaChat(sim) {
  $('pChat').hidden = !sim;
  $('pRecados').hidden = sim;
  $('cChat').setAttribute('aria-pressed', sim);
  $('cRecados').setAttribute('aria-pressed', !sim);
  Chat.abre(sim);
  surge($(sim ? 'pChat' : 'pRecados'), 12);
}

$('maisRecados').onclick = pagRecados;
$('cChat').onclick = () => abaChat(true);
$('cRecados').onclick = () => abaChat(false);
