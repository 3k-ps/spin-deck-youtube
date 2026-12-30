/* Onde o player do YouTube fica: na vaga da capa, enquanto ela estiver à vista; senão, no canto da tela, acima de
   qualquer janela. Assim ele nunca toca escondido nem coberto, como o YouTube exige. */
import { Radio } from '../nucleo/radio.js';
import { Video } from '../nucleo/video.js';
import { $, computador, semMovimento } from './dom.js';

const telao = $('telao');
/* no canto da tela */
const PEQUENO = Video.duplo ? 200 : 244;
const ALTO = 200;
/* com 320 px ou mais, os controles do YouTube ganham o botão de configurações */
const LARGO = Video.controles ? 318 : 356;
document.body.classList.toggle('comBarra', Video.controles);
let visto = '';
let tipoVisto = '';

const px = (v) => v.toFixed(1) + 'px';

/* no chat em tela cheia do celular: faixa no topo */
function noTopo() {
  const y = window.visualViewport ? visualViewport.offsetTop : 0;
  return ['fixed', '0px', `calc(${y}px + env(safe-area-inset-top,0px))`, '100%', ALTO + 'px'];
}

function noCanto(aberta) {
  const L = document.documentElement.clientWidth;
  const w = aberta && !computador.matches ? Math.min(LARGO, L - 24) : PEQUENO;
  const x = aberta && !computador.matches ? (L - w) / 2 : L - w - (computador.matches ? 20 : 12);
  const pe = ALTO + (computador.matches ? 20 : 12);
  return ['fixed', px(x), `calc(100dvh - ${pe}px - env(safe-area-inset-bottom,0px))`, px(w), ALTO + 'px'];
}

const naVaga = (c) => ['absolute', px(c.left), px(c.top + scrollY), px(c.width), px(c.height)];

/* a mudança de lugar é um deslize: o player continua inteiro e à vista no caminho */
function desliza(antes) {
  const agora = telao.getBoundingClientRect();
  const x = antes.left + antes.width / 2 - agora.left - agora.width / 2;
  const y = antes.top + antes.height / 2 - agora.top - agora.height / 2;
  if (Math.abs(x) + Math.abs(y) < 8) return;
  telao.animate([{ translate: `${x}px ${y}px` }, { translate: '0 0' }], {
    duration: 480,
    easing: 'cubic-bezier(.16,1,.3,1)',
  });
}

/* chamada a cada quadro: só escreve quando o lugar muda */
export function poeTelao() {
  const c = $('cover').getBoundingClientRect();
  const aberta = !!document.querySelector('dialog[open]');
  const visivel = Math.max(0, Math.min(c.bottom, innerHeight) - Math.max(c.top, 0)) / c.height;
  let tipo = 'vaga';
  if ($('cheia').open && !computador.matches) tipo = 'topo';
  else if (aberta || visivel < (tipoVisto === 'canto' ? 0.72 : 0.6)) tipo = 'canto';

  let css;
  if (tipo === 'topo') css = noTopo();
  else if (tipo === 'canto') css = noCanto(aberta);
  else css = naVaga(c);
  const alto = !computador.matches && (tipo !== 'vaga' || c.bottom > innerHeight - 96);
  document.body.classList.toggle('avisoAlto', alto);

  const chave = css.join();
  if (chave === visto) return;
  const mudouTipo = tipoVisto && tipo !== tipoVisto && !semMovimento.matches;
  const antes = mudouTipo ? telao.getBoundingClientRect() : null;
  visto = chave;
  tipoVisto = tipo;
  ['position', 'left', 'top', 'width', 'height'].forEach((p, i) => (telao.style[p] = css[i]));
  if (antes) desliza(antes);
}

/* Tela cheia pedida pela página, já que o player não mostra os controles. Vale para os dois players, que ficam no mesmo
   elemento. O iPhone não deixa uma página fazer isso: lá vale o botão do próprio YouTube */
const podeCheia = !Video.controles && !!document.fullscreenEnabled && !!telao.requestFullscreen;
export const mostraTelaCheia = (tem) => {
  $('telaCheia').hidden = !podeCheia || !tem;
};
$('telaCheia').onclick = () => telao.requestFullscreen().catch(() => {});
document.addEventListener('fullscreenchange', () => Radio.cheia(document.fullscreenElement === telao));
