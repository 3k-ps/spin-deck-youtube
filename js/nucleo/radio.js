/* A rádio ao vivo: junta a programação, o relógio, o player do YouTube e os comerciais em áudio.
   Quem abre a página ou troca de estação entra no meio do que está no ar. A tela é avisada por `aoMudar`
   e lê tudo em `Radio.tela`; nenhum outro arquivo mexe no que está tocando. */
import { CONFIG } from '../config.js';
import { ESTACOES } from '../dados/estacoes.js';
import { carrega, programacao } from './catalogo.js';
import { acertaRelogio, adiantaRelogio, desvioDoRelogio, hora, relogioVencido } from './relogio.js';
import { chiado, ligaSons, volumeSons } from './sons.js';
import { Video } from './video.js';

/* segundos de atraso aceitos ao entrar num item e, depois, enquanto ele toca */
const ATRASO = 2.5;
const TOLERA = 3.5;
/* ms de espera até desistir de um comercial e de um vídeo. O vídeo espera mais, porque pode ter anúncio na frente */
const ESPERA_AUDIO = 20000;
const ESPERA_VIDEO = 240000;
const SILENCIO =
  'data:audio/wav;base64,UklGRjQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YRAAAAAAAAAAAAAAAAAAAAAAAAAA';

/* o iPhone não deixa a página mudar o volume */
const iOS =
  /iP(hone|ad|od)/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const temVolume = !iOS;
const emSegundoPlano = Video.duplo && CONFIG.player.segundoPlanoNoComputador;
/* a página fora de vista a ponto de a rádio ter que parar */
const escondida = () => document.hidden && !emSegundoPlano;

let onde = null; /* onde o player do YouTube mora na página */
let cur = 0; /* estação sintonizada */
let n = -1; /* número, na programação, do item que toca; -1 quando ainda não há um */
let prox = -1;
let estado = 'parado';
let item = null;
let avulsa = null; /* música escolhida na lista, fora da programação */
let tempoAvulsa = 0;
let mostrado = null;
let erros = 0;
let vol = CONFIG.player.volumeInicial;
let mudo = false;

/* andamento do item que toca */
let desde = 0;
let tocou = false;
let anuncio = false;
let andouEm = 0;
let demora = 0.6; /* quanto o vídeo costuma levar para abrir, em segundos */
let acertou = 0;
let calado = false;
let sobeEm = 0;

/* insistência quando o player para sozinho */
let empurrou = 0;
let cutucadas = 0;
let religando = 0;

/* vitrola ou vídeo */
let comCapa = true;
let tocaCapa = false;
let trocando = 0;

/* página escondida, tela cheia e janelinha flutuante */
let voltou = 0;
let sumiu = 0;
let mudouTela = 0;
let usouCheia = false;
let emCheia = false;
let flutua = false;
let dormindo = false;

let somLiberado = false;
let vigia = 0;
let confere = 0;
let adianta = 0;
let avisaTela = () => {};
let pedeToque = () => {};

const ruins = new Set(); /* vídeos que o YouTube recusou nesta visita */
const som = new Audio();
som.preload = 'auto';
som.playsInline = true;

const diario = [];
function anota(...x) {
  diario.push([new Date().toLocaleTimeString('pt-BR'), ...x].join(' '));
  if (diario.length > 150) diario.shift();
}

const tocando = () => estado === 'tocando';
const ehVideo = (x) => !!x.clipe;
/* na vitrola toca a versão oficial com a capa do álbum, quando a música tem uma; no modo vídeo, o clipe */
const usaCapa = (x) => comCapa && !!x.capa && !ruins.has(x.capa.id);
const codigo = (x) => (usaCapa(x) ? x.capa.id : x.clipe.id);
const prog = () => programacao(cur);
const naGrade = () => !avulsa && n >= 0 && !!prog();
/* o segundo do item em que a rádio está agora */
const noAoVivo = () => (hora() - prog().comecaEm(n)) / 1000;
const tempo = () => {
  if (!item) return 0;
  return ehVideo(item) ? Video.tempo : som.currentTime;
};
const atraso = () => (item && naGrade() ? noAoVivo() - tempo() : 0);

/* enquanto as músicas da estação não chegam */
const sintonizando = (k) => ({
  vazio: true,
  chave: 'sintonizando-' + ESTACOES[k].id,
  titulo: 'Sintonizando…',
  artista: ESTACOES[k].name,
  duracao: 0,
});

/* na janelinha e na tela cheia só o vídeo está à vista: um comercial em áudio pararia tudo, então ele fica de fora */
const semAudio = () => flutua || emCheia;
const pula = (x) => ruins.has(x.chave) || (semAudio() && !ehVideo(x));

/* o que está no ar, sem os vídeos recusados e sem entrar nos últimos segundos de uma música */
function noArAgora() {
  const p = prog();
  const v = p.vivo(hora());
  let k = 0;
  const noFim = !v.item.ad && v.pos > v.item.duracao - 3;
  while ((pula(p.vaga(v.n + k)) || (!k && noFim)) && k < 40) k++;
  return k ? { n: v.n + k, item: p.vaga(v.n + k), pos: 0 } : v;
}

/* ---------- o que toca ---------- */
function vigiar() {
  clearTimeout(vigia);
  const x = item;
  vigia = setTimeout(
    () => {
      if (x !== item || !tocando() || escondida()) return;
      if (ehVideo(x) ? Video.estado !== 1 : som.readyState < 3) falhou();
    },
    ehVideo(x) ? ESPERA_VIDEO : ESPERA_AUDIO,
  );
}

function entra(x, inicio) {
  item = x;
  clearTimeout(confere);
  clearTimeout(adianta);
  desde = Date.now();
  tocou = anuncio = calado = false;
  sobeEm = acertou = empurrou = religando = cutucadas = trocando = 0;
  anota('entra', x.titulo, x.artista, 'em', inicio.toFixed(0) + 's');
  if (ehVideo(x)) {
    tocaCapa = usaCapa(x);
    som.pause();
    avisaTela();
    Video.abre(codigo(x), inicio);
  } else {
    tocaCapa = false;
    Video.pausa();
    engatilha(0);
    som.src = x.audio;
    som.muted = mudo;
    if (temVolume) som.volume = vol;
    if (inicio) som.currentTime = inicio;
    som.play().catch((e) => {
      if (x === item && tocando() && e.name === 'NotAllowedError') barrado();
    });
    avisaTela();
  }
  vigiar();
}

/* deixa o próximo vídeo engatilhado, sem tocar: durante um comercial, a música seguinte; parada, a que está no ar */
function engatilha(s) {
  if (tocando() && !Video.duplo) return;
  let x = null;
  if (!tocando()) x = avulsa || prog()?.vivo(hora()).item;
  else if (naGrade()) x = prog().vaga(prox);
  if (x && ehVideo(x) && !escondida() && !ruins.has(x.chave))
    Video.deixaPronta(codigo(x), Math.max(0, Math.min(s, x.duracao - 5)));
}

/* com a música andando, prepara o item seguinte */
function aquece() {
  clearTimeout(adianta);
  const agora = item;
  adianta = setTimeout(() => {
    if (item !== agora || !tocando() || !naGrade() || escondida()) return;
    const x = prog().vaga(prox);
    if (ehVideo(x)) {
      if (!ruins.has(x.chave)) Video.deixaPronta(codigo(x), 0, true);
    } else if (!x.baixado) {
      x.baixado = true;
      fetch(x.audio)
        .then((r) => r.blob())
        .catch(() => {
          x.baixado = false;
        });
    }
  }, 5000);
}

function deixaNoPonto() {
  if (tocando() || avulsa || item || !Video.pronto || !prog()) return;
  engatilha(prog().vivo(hora()).pos);
}

function barrado() {
  if (escondida()) dormindo = true;
  flutua = false;
  estado = 'parado';
  clearTimeout(vigia);
  avisaTela();
  pedeToque();
}

function falhou() {
  if (!item) return;
  /* a versão com a capa não abriu: tenta o clipe antes de pular a música */
  if (ehVideo(item) && tocaCapa && tocando()) {
    const t = tempo();
    ruins.add(item.capa.id);
    anota('capa falhou, vai o clipe');
    entra(item, t);
    return;
  }
  ruins.add(item.chave);
  anota('falhou', item.titulo);
  if (++erros > 6) {
    pausa();
    erros = 0;
    ruins.clear();
    avisaTela('Os vídeos não abriram. Confira a internet e toque de novo.');
    return;
  }
  if (tocando()) passa();
}

/* vai para o item seguinte. Se o relógio já passou do começo dele, entra direto no ponto ao vivo */
function passa() {
  if (!tocando()) return;
  /* página fora de vista: o YouTube não permite começar outro vídeo. A rádio volta quando a página voltar */
  if (escondida() && !flutua) {
    dormindo = true;
    item = null;
    avisaTela();
    return;
  }
  if (naGrade()) {
    const p = prog();
    let k = prox;
    while (pula(p.vaga(k)) && k < prox + 40) k++;
    /* terminou bem antes da hora, porque alguém arrastou o tempo: volta para o que está no ar */
    if (!semAudio() && p.comecaEm(k) - hora() > 8000) {
      const v = p.vivo(hora());
      if (v.item !== item || (ehVideo(item) && v.pos < Video.duracao - 9)) {
        aoPonto();
        return;
      }
    }
    if ((hora() - p.comecaEm(k)) / 1000 < ATRASO) {
      n = k;
      prox = k + 1;
      entra(p.vaga(k), 0);
      return;
    }
  }
  avulsa = null;
  aoPonto();
}

/* entra no que está no ar. Sem as músicas da estação, espera elas chegarem */
function aoPonto() {
  if (!prog()) {
    const k = cur;
    item = null;
    avisaTela();
    carrega(k).then(
      () => {
        if (k === cur && tocando() && !item) aoPonto();
      },
      () => {
        if (k !== cur || !tocando()) return;
        estado = 'parado';
        avisaTela('As músicas não chegaram. Confira a internet e toque de novo.');
      },
    );
    return;
  }
  const v = noArAgora();
  n = v.n;
  prox = v.n + 1;
  entra(v.item, v.pos > 2 ? v.pos + (v.item.ad ? 0 : demora) : 0);
}

/* ---------- vitrola e vídeo ----------
   São duas versões oficiais da mesma música. O pedido de quem ouve fica em `comCapa`, e o acompanhamento confere sem parar
   se o que toca é a versão pedida: se um anúncio ou uma falha atrasou a troca, ela acontece assim que der. */
function trocaVersao() {
  const x = item;
  const novo = codigo(x);
  clearTimeout(adianta);
  trocando = Date.now();
  anota('troca para', comCapa ? 'vitrola' : 'vídeo');
  const noPonto = () => (naGrade() ? noAoVivo() : Video.tempo);
  const semBuraco = Video.emenda(
    novo,
    noPonto,
    () => {
      desde = Date.now();
      tocou = false;
      trocando = 0;
      tocaCapa = !!x.capa && novo === x.capa.id;
      vigiar();
      avisaTela();
    },
    (p) => {
      if (item === x && tocando()) entra(x, p);
    },
  );
  if (!semBuraco) entra(x, noPonto() + demora);
}

function confereVersao(agora) {
  if (!Video.pronto || !item || !ehVideo(item) || escondida() || flutua) return;
  if (codigo(item) === Video.codigo) return;
  if (trocando && agora - trocando < 14000) return;
  /* com um anúncio na tela, trocar de vídeo traria outro: espera a música começar */
  if (!tocou && (Video.anuncio || Video.viuAnuncio)) return;
  trocaVersao();
}

/* ---------- ao vivo ----------
   O relógio manda. Um anúncio do YouTube ou uma internet lenta atrasa a música. Assim que ela começa a andar, vai para o
   ponto em que a rádio está, com o som subindo do zero para o acerto não soar como um pulo. Durante o anúncio nada é
   mexido: ele precisa correr inteiro ou ser pulado por quem ouve. */

/* Janelinha flutuante: a página fica escondida e o vídeo segue à vista. A página não recebe aviso disso, então vale o
   conjunto: a pessoa passou pela tela cheia, saiu da página, e o vídeo continua andando. Fechou a janelinha, o aparelho
   pausa e a rádio dorme. Escondida, a página só acompanha: um pause e play daqui fecharia a janelinha. */
function viraJanelinha(agora) {
  if (!usouCheia || !sumiu || agora - sumiu <= 2500 || agora - Video.mexeu >= 1500) return false;
  flutua = true;
  anota('janelinha flutuante');
  return true;
}

function comecou(agora) {
  tocou = true;
  clearTimeout(vigia);
  aquece();
  const d = (agora - desde) / 1000;
  if (d < 5) demora = demora * 0.6 + Math.max(0.2, d - 0.35) * 0.4;
  anota('começou', d.toFixed(1) + 's depois,', atraso().toFixed(1) + 's atrás do ao vivo');
}

/* leva a música a outro ponto com o som em zero; ele sobe quando ela volta a andar */
function acertaEm(s, agora) {
  acertou = agora;
  calado = true;
  Video.suaviza(0);
  Video.vai(s);
}

/* mexeram no tempo da música pelo player, como nos botões de 10 segundos do YouTube: a rádio é ao vivo, então volta */
function desfazPulo(agora) {
  const s = Video.saltou();
  if (s < 0) return false;
  const vivo = noAoVivo();
  /* na tela cheia a música pode estar adiantada de propósito: ali volta para onde estava */
  const alvo = semAudio() || vivo < 0 ? s : vivo;
  if (Math.abs(alvo - Video.tempo) < 2) return false;
  anota('mexeram no tempo, volta para', alvo.toFixed(0) + 's');
  acertaEm(Math.min(alvo + 0.3, item.duracao - 3), agora);
  return true;
}

/* chamada várias vezes por segundo enquanto há um vídeo no ar */
function acompanha() {
  if (!tocando() || !item || !ehVideo(item)) return;
  const agora = Date.now();
  const anda = Video.anda();
  if (escondida() && !flutua && !viraJanelinha(agora)) return;
  confereVersao(agora);
  if (!anda) {
    const preso = Video.estado !== 2 && agora - desde > 4000 && agora - andouEm > 3500;
    if (preso && !anuncio) {
      anuncio = true;
      anota('esperando o YouTube, estado', Video.estado);
      avisaTela();
    }
    if (!escondida()) acorda(agora);
    return;
  }
  andouEm = agora;
  cutucadas = 0;
  if (!tocou) comecou(agora);
  if (anuncio) {
    anuncio = false;
    avisaTela();
  }
  if (naGrade() && !escondida() && desfazPulo(agora)) return;
  const falta = Video.duracao - Video.tempo;
  /* sai antes do último segundo, para a tela de recomendações do YouTube não aparecer */
  if (Video.duracao > 30 && falta < CONFIG.player.segundosAntesDoFim) {
    passa();
    return;
  }
  if (!naGrade()) return;
  const resta = (prog().comecaEm(prox) - hora()) / 1000;
  if (resta <= 0.3 && falta > 0.8) {
    anota('fim na programação');
    passa();
    return;
  }
  const d = atraso();
  /* na janelinha e na tela cheia, uma música adiantada fica como está: ela volta ao ao vivo na próxima troca */
  const fora = d > TOLERA || (d < -8 && !semAudio());
  if (!escondida() && fora && resta > 6 && agora - acertou > 5000) {
    /* pulou comerciais e ficou à frente: se esta música ainda nem começou no ao vivo, volta para a que está no ar */
    if (noAoVivo() < 0) {
      anota('adiantada, volta ao ao vivo');
      aoPonto();
      return;
    }
    anota('acerta o ao vivo, estava', d.toFixed(1) + 's atrás');
    acertaEm(noAoVivo() + 0.3, agora);
    return;
  }
  if (calado) {
    calado = false;
    sobeEm = agora;
  }
  const desce = resta < 3 && falta > resta + 1 ? Math.max(0, resta / 3) : 1;
  const sobe = sobeEm ? Math.min(1, (agora - sobeEm) / 700) : 1;
  Video.suaviza(Math.round(Math.min(desce, sobe) * 20) / 20);
}

/* ---------- quando o player para sozinho ----------
   Acontece em geral logo depois do anúncio ou na troca de vídeo. A rádio faz o pause e play que a pessoa faria, já no
   ponto ao vivo; se não bastar, abre o vídeo de novo; se ainda assim não andar, passa para a próxima música.
   Enquanto qualquer coisa anda no player, o anúncio incluído, nada é mexido. */
const ABRE_DE_NOVO = 5;
const DESISTE = 9;

function acorda(agora) {
  if (Video.anuncio && agora - Video.mexeu < 15000) return;
  if (navigator.onLine === false) return;
  const quieto = agora - Math.max(Video.mexeu, desde, empurrou, acertou);
  let limite = 5000;
  if (cutucadas) limite = Math.min(9000, 2500 + cutucadas * 1000);
  else if (Video.viuAnuncio || Video.estado === 5 || Video.estado === 2) limite = 1200;
  else if (calado) limite = 2500;
  if (quieto <= limite) return;
  if (cutucadas >= DESISTE) falhou();
  else religa();
}

function religa() {
  empurrou = Date.now();
  cutucadas++;
  religando = empurrou + 1500;
  const p = Math.max(0, naGrade() ? Math.min(noAoVivo() + 0.5, item.duracao - 3) : Video.tempo);
  anota('religa sozinho, vez', cutucadas, 'estado', Video.estado, 'para', p.toFixed(0) + 's');
  if (cutucadas === ABRE_DE_NOVO) Video.reabre(p);
  else Video.religa(p);
}

/* ---------- avisos dos dois players ---------- */
som.addEventListener('ended', () => {
  if (tocando() && item && !ehVideo(item)) passa();
});
som.addEventListener('error', () => {
  if (tocando() && item && !ehVideo(item)) falhou();
});
som.addEventListener('playing', () => {
  if (!item || ehVideo(item)) return;
  erros = 0;
  avisaTela();
});

const comVideo = () => tocando() && item && ehVideo(item);

const OUVE = {
  pronto: deixaNoPonto,
  fora() {
    if (!tocando()) return;
    pausa();
    avisaTela('O YouTube não abriu aqui. Confira a internet ou o bloqueador de anúncios e toque de novo.');
  },
  erro() {
    if (comVideo()) falhou();
  },
  barrado() {
    if (!tocando()) return;
    /* escondida, insistir com pause e play fecharia a janelinha: espera a pessoa voltar */
    if (escondida()) {
      dormindo = true;
      return;
    }
    /* depois do anúncio o aparelho pode recusar o play da música. Quem já tocou na página não precisa tocar de novo */
    const ativo = navigator.userActivation ? navigator.userActivation.hasBeenActive : tocou;
    if (!ativo || cutucadas >= 3) {
      barrado();
      return;
    }
    if (Date.now() - empurrou > 800)
      setTimeout(() => {
        if (comVideo() && !Video.anda() && Date.now() - empurrou > 800) religa();
      }, 400);
  },
  cheia(sim) {
    mudouTela = Date.now();
    emCheia = sim;
    if (sim) usouCheia = true;
  },
  estado(x) {
    clearTimeout(confere);
    if (x === 1) videoTocou();
    else if (x === 0) videoAcabou();
    else if (x === 2 && comVideo()) confere = setTimeout(videoPausou, 450);
    else avisaTela();
  },
};

function videoTocou() {
  if (document.hidden) dormindo = false;
  if (item && ehVideo(item)) {
    erros = 0;
    clearTimeout(vigia);
    estado = 'tocando';
  } else if (tocando()) {
    if (item) Video.pausa();
  } else if (!item) {
    /* play dado no botão do próprio YouTube, com a rádio ainda desligada */
    toca();
    return;
  }
  avisaTela();
}

function videoAcabou() {
  if (!item || !ehVideo(item)) return;
  /* fim de verdade, e não o fim de um anúncio */
  if (Video.duracao > 0 && Video.duracao - Video.tempo < 8) passa();
}

/* pausa feita no próprio vídeo ou pelo aparelho. No fim da música o YouTube também avisa uma pausa, por isso a espera */
function videoPausou() {
  if (Video.estado !== 2 || !comVideo()) return;
  /* ao abrir a janelinha o aparelho pausa por um instante: só dorme se a pausa durar */
  if (escondida()) {
    confere = setTimeout(() => {
      if (Video.estado !== 2 || !comVideo()) return;
      if (!document.hidden) toca();
      /* pode ser só o anúncio do YouTube entrando: se o vídeo andar, a rádio segue; se a pessoa voltar, ela retoma */
      else if (!Video.anuncio) dormindo = true;
    }, 2500);
    return;
  }
  /* o iPhone pausa o vídeo sozinho ao sair da tela cheia */
  if (Date.now() - mudouTela < 1800 && cutucadas < 6) religa();
  /* parou porque a pessoa saiu da página: não foi um pedido de pausa */
  else if (Date.now() - voltou < 2500) toca();
  /* antes de a música começar, ou no meio de um religa, quem cuida é o acompanhamento */
  else if (tocou && !calado && Date.now() >= religando) pausa();
}

Video.aoOuvir((que, x) => {
  anota('YouTube', que, x ?? '');
  OUVE[que]?.(x);
});

/* ---------- comandos ---------- */
function toca() {
  ligaSons();
  estado = 'tocando';
  erros = 0;
  dormindo = false;
  if (!Video.pronto) Video.prepara(onde);
  /* o iPhone só libera o som dos comerciais se ele começar dentro de um toque */
  if (!somLiberado) {
    somLiberado = true;
    som.src = SILENCIO;
    som.play().catch(() => {
      somLiberado = false;
    });
  }
  if (avulsa) entra(avulsa, tempoAvulsa);
  else aoPonto();
}

function pausa() {
  if (!tocando()) return;
  if (avulsa) tempoAvulsa = tempo();
  estado = 'parado';
  trocando = 0;
  clearTimeout(vigia);
  clearTimeout(confere);
  som.pause();
  Video.pausa();
  avisaTela();
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    sumiu = Date.now();
    return;
  }
  sumiu = 0;
  flutua = false;
  voltou = Date.now();
  if (dormindo || (comVideo() && Video.estado === 2)) toca();
  if (relogioVencido()) acerta();
});

async function acerta() {
  const mudou = await acertaRelogio();
  if (mudou) anota('relógio do aparelho corrigido em', (desvioDoRelogio() / 1000).toFixed(1) + 's');
  if (mudou > 2500 && tocando() && naGrade() && item && (tocou || item.ad)) aoPonto();
}

/* parada, a rádio segue no ar: a tela acompanha a programação */
function acompanhaParada() {
  if (tocando() || avulsa || !prog()) return;
  const x = prog().vivo(hora()).item;
  if (x !== mostrado) {
    mostrado = x;
    avisaTela();
  }
  deixaNoPonto();
}

function ligaPulso() {
  setInterval(acompanha, 120);
  setInterval(acompanhaParada, 500);
  if (!emSegundoPlano || !window.Worker) return;
  const w = new Worker(new URL('./pulso.js', import.meta.url));
  w.onmessage = () => {
    if (document.hidden) acompanha();
  };
}

export const Radio = {
  temVolume,

  /* `lugar` é o elemento onde o player do YouTube é criado */
  comeca(lugar) {
    onde = lugar;
    Video.prepara(onde);
    ligaPulso();
    acerta();
  },
  aoMudar(f) {
    avisaTela = f;
  },
  aoBarrar(f) {
    pedeToque = f;
  },

  toca,
  pausa,
  alterna: () => (tocando() ? pausa() : toca()),
  proxima: () => (tocando() ? passa() : toca()),

  /* tenta tocar assim que a página abre; o navegador pode exigir um toque antes */
  async tentaSozinha() {
    await new Audio(SILENCIO).play();
    if (!tocando()) toca();
  },

  sintoniza(k) {
    if (k === cur) return;
    avulsa = null;
    cur = k;
    item = null;
    n = prox = -1;
    if (tocando()) {
      som.pause();
      if (!prog()) Video.pausa();
      chiado();
      toca();
      return;
    }
    if (!prog())
      carrega(k)
        .then(() => k === cur && avisaTela())
        .catch(() => {});
    avisaTela();
  },

  /* vitrola (versão com a capa do álbum) ou vídeo (clipe), de onde a música estiver */
  modo(vitrola) {
    if (vitrola === comCapa) return;
    comCapa = vitrola;
    if (!item || !ehVideo(item)) {
      if (tocando()) engatilha(0);
      return;
    }
    if (!tocando()) {
      if (avulsa) engatilha(tempoAvulsa);
      else item = null;
      return;
    }
    /* voltou atrás antes de a outra versão entrar */
    if (codigo(item) === Video.codigo) {
      Video.desiste();
      trocando = 0;
      aquece();
      return;
    }
    trocando = 0;
    confereVersao(Date.now());
  },

  /* toca uma faixa escolhida na lista, do começo, no lugar da programação */
  escolhe(x) {
    avulsa = x;
    tempoAvulsa = 0;
    ruins.delete(x.chave);
    toca();
  },
  comercial() {
    const l = prog()?.comerciais;
    if (l) this.escolhe(l[(Math.random() * l.length) | 0]);
  },
  /* larga a faixa escolhida e volta para o que está no ar; se a rádio estava parada, continua parada */
  aoVivo() {
    if (!avulsa) return false;
    avulsa = null;
    if (tocando()) toca();
    else {
      item = null;
      avisaTela();
    }
    return true;
  },

  /* a tela cheia aberta pela página; a do próprio player avisa sozinha */
  cheia: (sim) => OUVE.cheia(sim),

  volume(v, m) {
    vol = v;
    mudo = m;
    volumeSons(v, m);
    som.muted = m;
    if (temVolume) som.volume = v;
    Video.volume(v, m);
  },

  /* o que mostrar: tocando, o que se ouve; parada, o que está no ar */
  get tela() {
    const on = tocando() && !!item;
    const v = on || avulsa || !prog() ? null : prog().vivo(hora());
    const x = avulsa || (on ? item : v ? v.item : sintonizando(cur));
    const video = ehVideo(x);
    const d = on ? (video ? Video.duracao : som.duration) : 0;
    let segundos = v ? v.pos : tempoAvulsa;
    if (on) segundos = tempo();
    let forma = '';
    if (video && x.ad) forma = '16/9';
    else if (video) forma = (on ? tocaCapa : usaCapa(x)) ? '1' : x.formato || '16/9';
    return {
      k: cur,
      item: x,
      tocando: tocando(),
      carregando: tocando() && (!on || (video ? Video.estado !== 1 : som.readyState < 3)),
      escolhida: !!avulsa,
      tempo: segundos,
      duracao: avulsa && isFinite(d) && d > 1 ? d : x.duracao,
      anuncio: on && anuncio,
      forma,
      link: x.ad || x.vazio ? '' : 'https://www.youtube.com/watch?v=' + (on ? Video.codigo : codigo(x)),
    };
  },
  /* o mesmo link, já no segundo em que a rádio está */
  linkNoPonto() {
    const t = this.tela;
    if (!t.link) return '';
    const s = naGrade() && item ? noAoVivo() : t.tempo;
    return `${t.link}&t=${Math.max(0, Math.floor(s))}s`;
  },

  get posicao() {
    return tocando() && naGrade() ? n : prog() ? prog().vivo(hora()).n : 0;
  },
  /* as próximas músicas da programação */
  get proximas() {
    const p = prog();
    const l = [];
    if (!p) return l;
    const de = this.posicao;
    for (let i = de + 1; l.length < 4 && i < de + 20; i++) {
      const x = p.vaga(i);
      if (!x.ad && !l.includes(x)) l.push(x);
    }
    return l;
  },
  /* quantas músicas faltam até o comercial */
  get falta() {
    const p = prog();
    if (!p) return 0;
    let q = 0;
    while (!p.vaga(this.posicao + 1 + q).ad) q++;
    return q;
  },

  /* ferramentas do Lab e dos testes */
  lab: {
    get diario() {
      return diario.join('\n');
    },
    /* adianta também o relógio da rádio, para o ao vivo não puxar a música de volta */
    fim() {
      const t = Radio.tela;
      if (!item) return;
      const f = Math.max(0, t.duracao - 6);
      if (!avulsa) adiantaRelogio(Math.max(0, f - t.tempo) * 1000);
      if (ehVideo(item)) Video.vai(f);
      else som.currentTime = f;
    },
    /* se a música está na frente do ao vivo, adianta o relógio até ela */
    noPonto() {
      adiantaRelogio(Math.max(0, -atraso()) * 1000);
    },
    falha: falhou,
    get resumo() {
      return { item, n, prox, atraso: atraso(), falta: Radio.falta, cutucadas, dormindo, flutua };
    },
  },
};
