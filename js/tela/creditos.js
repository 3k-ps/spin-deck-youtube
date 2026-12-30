/* Créditos: as músicas de cada estação, com o canal e o link de cada uma, e as vozes dos comerciais. */
import { esc, horas } from '../util.js';
import { ACERVO } from '../dados/acervo.js';
import { ESTACOES } from '../dados/estacoes.js';
import { VOZES } from '../dados/vozes.js';
import { carrega } from '../nucleo/catalogo.js';
import { $ } from './dom.js';
import { abreJanela } from './janelas.js';

const link = (url, texto) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(texto)}</a>`;

const musica = (f) =>
  `<li><b>${esc(f.titulo)}</b><small>${esc(f.artista)} · canal ${esc(f.canal)}</small><div>${link('https://www.youtube.com/watch?v=' + f.clipe.id, 'Ver no YouTube')}</div></li>`;

const voz = (v) =>
  `<li><b>${esc(v.radio)}</b><small>${esc(v.voz)}</small><div>${v.links.map(([t, u]) => link(u, t)).join('')}</div></li>`;

const estacao = (e, k) =>
  `<details data-k="${k}"><summary>${e.name}<small>${ACERVO[e.id].musicas} músicas · ${horas(ACERVO[e.id].segundos)}</small></summary><ul></ul></details>`;

const ABERTURA =
  '<p>As músicas e os vídeos pertencem aos artistas e às gravadoras e tocam direto do YouTube, pelo player oficial. O Spin Deck não guarda cópia deles. As capas são ilustrações da própria rádio. Rádios, locutores, anunciantes e recados de ouvintes são fictícios.</p>';
const COMERCIAIS = `<h3>Comerciais</h3><p>Anunciantes fictícios, com vozes sintéticas em português do Brasil. O fundo musical dos comerciais novos usa trechos, com volume reduzido, de músicas com licença Creative Commons, listadas com link e licença nos créditos do <a href="https://3k-ps.github.io/spin-deck/" target="_blank" rel="noopener">Spin Deck original</a>: Chillin Hard e Dream Culture (Kevin MacLeod), Green Leaves e Nice And Easy (Jason Shaw), No.02 (Room For A Ghost), One Knife (Every Now and Every Then), Neon Laser Horizon, Ethernight Club e Dances and Dames (Kevin MacLeod), Good Kids Inst e Phases (HoliznaRAPS), Steak Fingers (C. Scott), Fender Funk, Chi Town Funk (Mr Smith), Sunny Side Groove (Veslair music), Take Four, Cool Struttin’ (Geoff Harvey - Purple Planet Music), DarxieLand, Vivacity e In Your Arms (Kevin MacLeod).</p>`;

export function abreCreditos() {
  $('cbody').innerHTML =
    ABERTURA + ESTACOES.map(estacao).join('') + `${COMERCIAIS}<ul>${VOZES.map(voz).join('')}</ul>`;
  /* a lista de cada estação só é montada quando alguém abre */
  $('cbody')
    .querySelectorAll('details')
    .forEach((d) =>
      d.addEventListener('toggle', async () => {
        const ul = d.querySelector('ul');
        if (!d.open || ul.children.length) return;
        const p = await carrega(+d.dataset.k).catch(() => null);
        ul.innerHTML = p ? p.musicas.map(musica).join('') : '<li>A lista não chegou. Tente de novo.</li>';
      }),
    );
  abreJanela($('credits'));
  $('cbody').parentNode.scrollTop = 0;
}
