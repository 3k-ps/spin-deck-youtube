/* A tela acompanha a rádio de duas formas: `pinta` roda quando algo muda (música, estação, play);
   `quadro` roda a cada quadro da animação (disco, agulha, ondas, tempo). */
import { minutos } from '../util.js';
import { PAUSA, PLAY } from '../arte/icones.js';
import { logo } from '../arte/logos.js';
import { Radio } from '../nucleo/radio.js';
import { $, dedo, estacao, semMovimento, surge } from './dom.js';
import { Chat } from './chat.js';
import { marcaNoAr, miraNa } from './dial.js';
import { poeEstacao } from './estacao.js';
import { marca, poeFita } from './fita.js';
import { pintaLab } from './lab.js';
import { desenhaOnda } from './onda.js';
import { leRitmo, media, pedeRitmo } from './ritmo.js';
import { poeRecados } from './recados.js';
import { poeRodape } from './rodape.js';
import { mostraTelaCheia, poeTelao } from './telao.js';
import { atualizaDisco } from './vitrola.js';
import { poeVoto } from './voto.js';

const corpo = document.body;
let itemVisto = '';
let radioVista = -1;
let vez = 0;

function poeRadio(k) {
  const e = estacao();
  radioVista = k;
  miraNa(k);
  for (const id of ['wave', 'karaoke'])
    e.espectro.forEach((c, i) => $(id).style.setProperty('--e' + (i + 1), c));
  $('cdisc').innerHTML = logo(e);
  $('console').style.setProperty('--cor', e.cor);
  $('tracks').style.setProperty('--cor', e.cor);
  $('cname').textContent = e.name;
  $('cmeta').textContent = e.genre;
  poeEstacao(e);
  poeRecados(e);
  poeRodape();
  surge($('cname'), 20, 60);
  surge($('cmeta'), 14, 120);
  surge($('ouvindo'), 14, 160);
}

function poeItem(item) {
  atualizaDisco();
  const { ouvindo } = estacao();
  $('quem').textContent = ouvindo[vez++ % ouvindo.length];
  $('title').textContent = item.titulo;
  $('sub').textContent = item.artista;
  poeVoto(item);
  poeFita(item);
  surge($('title'), 10);
}

function poePlay(on) {
  if ($('play').on === on) return;
  $('play').on = on;
  $('play').innerHTML = on ? PAUSA : PLAY;
  $('play').setAttribute('aria-label', on ? 'Pausar' : 'Tocar');
}

/* no intervalo, o link leva à página do anunciante. A lista só é baixada no primeiro comercial */
async function poeAnunciante(item) {
  const a = $('verAnunciante');
  a.hidden = true;
  if (!item.ad) return;
  const { paginaDoComercial } = await import('../dados/anunciantes.js').catch(() => ({}));
  const pagina = paginaDoComercial?.(item.audio);
  if (!pagina || Radio.tela.item !== item) return;
  a.href = pagina;
  a.hidden = false;
}

function textoDoComercial(item) {
  if (item.vazio) return '';
  if (item.ad) return 'No ar: intervalo comercial';
  const r = Radio.falta;
  if (!r) return 'Comercial logo depois desta música';
  return `Comercial em ${r} ${r === 1 ? 'música' : 'músicas'}`;
}

export function pinta(recado = '') {
  const t = Radio.tela;
  const { item, tocando } = t;
  corpo.classList.toggle('playing', tocando);
  /* comercial em áudio: o player do YouTube sai de cena. Em vídeo, ele continua */
  corpo.classList.toggle('intervalo', !!item.ad && !item.clipe);
  corpo.style.setProperty('--forma', t.forma || '16/9');
  corpo.classList.toggle('amplo', !t.forma || t.forma === '16/9');
  if (tocando) $('ligar').hidden = true;
  poePlay(tocando);

  if (t.k !== radioVista) poeRadio(t.k);
  marcaNoAr(tocando);
  const chave = t.k + '|' + item.chave;
  if (chave !== itemVisto) {
    itemVisto = chave;
    poeItem(item);
    poeAnunciante(item);
  } else marca(item);
  pedeRitmo(item);
  pedeRitmo(Radio.proximas[0]);
  Chat.segue(t.k, chave);

  $('note').textContent = recado;
  $('espera').hidden = !t.anuncio;
  $('verYT').hidden = !t.link;
  mostraTelaCheia(tocando && !!item.clipe);
  if (t.link) $('verYT').href = t.link;
  $('inext').textContent = textoDoComercial(item);
}

/* no celular o link abre o app do YouTube no ponto da rádio: é lá que o Premium do ouvinte libera segundo plano e tela bloqueada */
if (dedo.matches) $('verYT').textContent = 'Continuar no app do YouTube';
$('verYT').addEventListener('click', () => {
  const link = Radio.linkNoPonto();
  if (link) $('verYT').href = link;
});
$('play').onclick = () => Radio.alterna();

/* ---------- a cada quadro ---------- */
const rolos = [...document.querySelectorAll('.reel circle')];
let antes = 0;
let velocidade = 0;
let angulo = 0;
let brilho = 0;
let andandoEm = 0;

function giraDisco(dt, on) {
  const gira = on && !semMovimento.matches && !corpo.classList.contains('troca');
  let pega = 1.4;
  if (gira) pega = 2.5;
  else if (on) pega = 5;
  velocidade += ((gira ? 200 : 0) - velocidade) * Math.min(1, dt * pega);
  if (velocidade < 0.01) return;
  angulo = (angulo + velocidade * dt) % 360;
  const giro = `rotate(${angulo}deg)`;
  $('vinyl').style.transform = giro;
  $('pontos').style.transform = giro;
  $('sheen').style.transform = `rotate(${Math.sin((angulo * Math.PI) / 180) * 7}deg)`;
  rolos.forEach((r) => (r.style.transform = giro));
}

/* luz na cor da rádio atrás do player, que cresce com o grave */
function acendeLuz(dt, on) {
  const meta = on ? 0.1 + media(0, 4) * 0.3 : 0;
  brilho += (meta - brilho) * Math.min(1, dt * (meta > brilho ? 12 : 3));
  $('luz').style.opacity = brilho.toFixed(3);
  if (!semMovimento.matches) $('luz').style.transform = `scale(${(0.92 + brilho * 0.4).toFixed(3)})`;
}

function poeTempo(t) {
  const p = t.duracao ? Math.min(1, t.tempo / t.duracao) : 0;
  $('now').textContent = minutos(t.tempo);
  $('total').textContent = minutos(t.duracao);
  $('bar').style.width = p * 100 + '%';
  $('arm').style.setProperty('--sulco', p.toFixed(3));
}

export function quadro(agora) {
  const dt = Math.min(0.05, (agora - antes) / 1000);
  antes = agora;
  const t = Radio.tela;
  const on = t.tocando && !t.carregando;
  giraDisco(dt, on);
  leRitmo(t, on, agora);
  acendeLuz(dt, on);
  desenhaOnda(dt);
  if (!t.carregando) andandoEm = agora;
  $('play').classList.toggle('espera', agora - andandoEm > 350);
  poeTempo(t);
  pintaLab();
  poeTelao();
  requestAnimationFrame(quadro);
}
