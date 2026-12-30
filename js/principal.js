/* Ponto de partida: sorteia uma estação, liga a tela à rádio e põe no ar. */
import { ESTACOES } from './dados/estacoes.js';
import { carrega, carregaTodas } from './nucleo/catalogo.js';
import { Radio } from './nucleo/radio.js';
import { Video } from './nucleo/video.js';
import { $, computador } from './tela/dom.js';
import { arrumaLugar } from './tela/dial.js';
import { ligaSozinha } from './tela/ligar.js';
import './tela/modo.js';
import { pinta, quadro } from './tela/pintura.js';
import './tela/teclado.js';

/* ./?radio=<slug> abre direto numa estação; sem isso, a rádio é sorteada */
const pedida = new URLSearchParams(location.search).get('radio');
const achada = ESTACOES.findIndex((e) => e.slug === pedida || e.id === pedida);
const primeira = achada >= 0 ? achada : (Math.random() * ESTACOES.length) | 0;

Radio.aoMudar(pinta);
Radio.sintoniza(primeira);
pinta();
arrumaLugar();
computador.addEventListener('change', () => {
  arrumaLugar();
  pinta();
});
Radio.comeca($('telao'));
requestAnimationFrame(quadro);
ligaSozinha();

/* as outras estações chegam depois, para a troca ser imediata */
carrega(primeira)
  .then(() => pinta())
  .catch(() => {})
  .finally(() => setTimeout(carregaTodas, 2500));

/* acesso pelo console e pelos testes */
window.spinDeck = { Radio, Video };
