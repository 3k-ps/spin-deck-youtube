/* O player do YouTube: na vitrola fica pequeno, no lugar da capa do disco,
   e no modo vídeo ocupa a largura do card.
   Regras do YouTube: player oficial, pelo menos 200 × 200 px, à vista, sem nada por cima e com os anúncios dele intocados.
   No computador há um segundo player, de reserva: ele fica guardado e parado enquanto carrega a música seguinte, e os dois trocam
   de lugar quando ela entra. Só o que está à vista toca. No celular é um só, porque o aparelho pode exigir um toque em cada player. */
import { CONFIG } from '../config.js';

export const Video = (() => {
  const DUPLO = matchMedia('(pointer:fine)').matches;
  const CONTROLES = CONFIG.player.controlesNoIPhone && /iPhone|iPod/.test(navigator.userAgent);
  let caixa = null,
    a = null,
    b = null,
    abrindo = null,
    abrindoB = null,
    quer = null,
    vez = 0,
    vol = 0.7,
    mudo = false,
    baixa = 1,
    ouve = () => {};
  const api = () =>
    new Promise((ok, nao) => {
      if (window.YT && YT.Player) return ok();
      const s = document.createElement('script'),
        t = setTimeout(nao, 15000);
      window.onYouTubeIframeAPIReady = () => {
        clearTimeout(t);
        ok();
      };
      s.onerror = () => {
        clearTimeout(t);
        nao();
      };
      s.src = 'https://www.youtube.com/iframe_api';
      document.head.append(s);
    });
  /* cada vaga é um player: `id` é o que toca nela, `pronta` é o que está engatilhado */
  const cria = () =>
    api().then(
      () =>
        new Promise((ok, nao) => {
          const v = {
              p: null,
              el: document.createElement('div'),
              id: '',
              pronta: '',
              estado: -1,
              comecou: false,
              inicio: 0,
              cru: -1,
              base: 0,
              mexeu: 0,
              passos: 0,
              anuncio: false,
              viu: false,
              avisou: 0,
              pediu: 0,
              salto: null,
            },
            alvo = document.createElement('div'),
            t = setTimeout(() => {
              v.el.remove();
              nao();
            }, 20000);
          v.el.className = 'vaga';
          v.el.append(alvo);
          caixa.append(v.el);
          if (a) v.el.classList.add('reserva');
          const diz = (...x) => {
            if (v === a) ouve(...x);
          };
          const x = new YT.Player(alvo, {
            width: '100%',
            height: '100%',
            playerVars: {
              playsinline: 1,
              controls: CONTROLES ? 1 : 0,
              disablekb: 1,
              rel: 0,
              origin: location.origin,
            },
            events: {
              onReady() {
                clearTimeout(t);
                v.p = x;
                poeVolume(v);
                ok(v);
              },
              onStateChange(e) {
                v.estado = e.data;
                if (v.estado === 1) v.comecou = true;
                diz('estado', v.estado);
              },
              /* aviso do próprio player do YouTube, fora da documentação: 1 e 3 com o anúncio correndo, 2 em pausa, 0 e -1 no fim.
      Se um dia ele sumir, a rádio ainda percebe o travamento pelo relógio do vídeo */
              onAdStateChange(e) {
                const x = e.data;
                v.mexeu = v.avisou = Date.now();
                v.anuncio = x === 1 || x === 2 || x === 3;
                if (v.anuncio) v.viu = true;
                diz('anuncio', x);
              },
              /* entrou ou saiu da tela cheia. Também é um aviso fora da documentação */
              onFullscreenChange(e) {
                diz('cheia', !!(e.data && e.data.fullscreen));
              },
              onError(e) {
                if (v !== a) v.pronta = '';
                diz('erro', e.data);
              },
              onAutoplayBlocked() {
                diz('barrado');
              },
            },
          });
        }),
    );
  const poeVolume = (v) => {
    if (!v || !v.p) return;
    v.p.setVolume(Math.round(vol * 100 * (v === a ? baixa : 1)));
    mudo ? v.p.mute() : v.p.unMute();
  };
  function pula(v, s) {
    v.pediu = Date.now();
    v.salto = null;
    v.p.seekTo(s, true);
  }
  const perto = (v, novo, s, d) => !!v && v.pronta === novo && Math.abs(v.inicio - s) < d;
  const zera = (v) => {
    v.cru = -1;
    v.mexeu = v.passos = 0;
    v.anuncio = v.viu = false;
    v.pediu = Date.now();
    v.salto = null;
    if (baixa < 1) {
      baixa = 1;
      poeVolume(v);
    }
  };
  function carrega(v, novo, s) {
    zera(v);
    v.pronta = '';
    v.id = novo;
    v.comecou = false;
    v.estado = -1;
    v.inicio = s;
    v.p.loadVideoById({ videoId: novo, startSeconds: s });
  }
  function engatilha(v, novo, s) {
    if (perto(v, novo, s, 15)) return;
    v.id = '';
    v.pronta = novo;
    v.comecou = false;
    v.estado = -1;
    v.inicio = s;
    v.p.cueVideoById({ videoId: novo, startSeconds: s });
  }
  function solta(v) {
    zera(v);
    v.id = v.pronta;
    v.pronta = '';
    v.comecou = false;
    v.estado = -1;
    v.p.playVideo();
  }
  function troca() {
    const v = a;
    a = b;
    b = v;
    a.el.classList.remove('reserva');
    b.el.classList.add('reserva');
    if (b.id && b.estado !== 0) b.p.pauseVideo();
    b.id = '';
  }
  return {
    aoOuvir(f) {
      ouve = f;
    },
    prepara(onde) {
      caixa = onde;
      return (abrindo ||= cria().then(
        (v) => {
          a = v;
          if (quer) {
            const q = quer;
            quer = null;
            this[q[2] ? 'deixaPronta' : 'abre'](q[0], q[1]);
          } else ouve('pronto');
        },
        () => {
          abrindo = null;
          ouve('fora');
        },
      ));
    },
    abre(novo, s = 0) {
      vez++;
      if (!a) {
        quer = [novo, s];
        return;
      }
      /* a mesma música só muda de ponto: abrir de novo traria outro anúncio do YouTube */
      if (novo === a.id && a.comecou && (a.estado !== 0 || s < a.p.getDuration() - 5)) {
        if (Math.abs(a.p.getCurrentTime() - s) > 2) pula(a, s);
        a.p.playVideo();
        return;
      }
      /* ainda abrindo, ou com um anúncio na tela: recomeçar traria outro anúncio */
      if (novo === a.id && a.estado !== 0) {
        a.p.playVideo();
        return;
      }
      /* já estava engatilhada, e quase no ponto: é só dar play */
      if (perto(a, novo, s, 20)) return solta(a);
      if (perto(b, novo, s, 20)) {
        troca();
        return solta(a);
      }
      carrega(a, novo, s);
    },
    /* deixa a música engatilhada, sem tocar: o player já busca os dados dela, e o play sai mais rápido.
     Se há música no ar, quem prepara a próxima é o player de reserva */
    deixaPronta(novo, s = 0, noAr = false) {
      vez++;
      if (!a) {
        quer = [novo, s, true];
        return;
      }
      if (!noAr) {
        if (!perto(b, novo, s, 15)) engatilha(a, novo, s);
        return;
      }
      if (!DUPLO) return;
      if (b) return engatilha(b, novo, s);
      abrindoB ||= cria().then(
        (v) => {
          b = v;
          engatilha(b, novo, s);
        },
        () => {},
      );
    },
    /* passa para outra versão da mesma música sem buraco: a atual segue tocando enquanto a reserva prepara a nova, engatilhada
     um pouco à frente; quando a rádio chega nesse ponto, as duas trocam de lugar. `ponto` diz onde a rádio está. Devolve false se não há reserva */
    emenda(novo, ponto, trocou, falhou) {
      if (!DUPLO || !a || a.estado !== 1) return false;
      const n = ++vez,
        limite = Date.now() + 12000;
      let s = 0;
      const passo = () => {
        if (n !== vez) return;
        const t = ponto();
        if (b && !s) {
          s = t + 1.6;
          b.pronta = '';
          engatilha(b, novo, s);
        } else if ((b && b.pronta !== novo) || Date.now() > limite) return falhou(t);
        else if (b && b.estado === 5 && t >= s - 0.25) {
          troca();
          solta(a);
          trocou();
          return;
        }
        setTimeout(passo, 60);
      };
      if (!b)
        abrindoB ||= cria().then(
          (v) => {
            b = v;
          },
          () => {},
        );
      passo();
      return true;
    },
    desiste() {
      vez++;
    },
    /* último recurso: abre de novo o mesmo vídeo, no ponto dado */
    reabre(s) {
      if (!a || !a.id) return;
      vez++;
      carrega(a, a.id, s);
    },
    /* o mesmo que pausar e dar play à mão: para, vai ao ponto da rádio e toca. Não recarrega o vídeo, então não traz outro anúncio.
     Só com o play não basta: o player pode achar que já está tocando e ignorar o pedido */
    religa(s) {
      if (!a || !a.id) return;
      const v = a,
        n = vez,
        id = v.id;
      v.inicio = Math.min(v.inicio, s);
      v.p.pauseVideo();
      setTimeout(() => {
        if (n !== vez || v !== a || v.id !== id) return;
        if (v.comecou || v.viu) pula(v, s);
        v.p.playVideo();
      }, 250);
    },
    pausa() {
      vez++;
      quer = null;
      if (a && a.id && a.estado !== 0) a.p.pauseVideo();
    },
    vai(s) {
      if (a) {
        a.inicio = Math.min(a.inicio, s);
        pula(a, s);
      }
    },
    volume(v, m) {
      vol = v;
      mudo = m;
      poeVolume(a);
      poeVolume(b);
    },
    /* baixa o som aos poucos no fim da música, de 1 a 0 */
    suaviza(f) {
      if (a && f !== baixa) {
        baixa = f;
        poeVolume(a);
      }
    },
    /* a música está mesmo andando? Chamar várias vezes por segundo.
     getCurrentTime() soma até 1 s por conta própria mesmo com o vídeo travado, por isso vale o último tempo que o player mandou */
    anda() {
      if (!a) return false;
      const info = a.p.playerInfo,
        t = (info && typeof info.currentTime === 'number' ? info.currentTime : a.p.getCurrentTime()) || 0,
        ja = Date.now();
      if (t !== a.cru) {
        const d = a.cru < 0 ? -1 : t - a.cru;
        const passou = (ja - a.mexeu) / 1000;
        /* o tempo pulou sem a rádio pedir: alguém mexeu no player. Guarda onde a música deveria estar */
        if (a.comecou && a.cru >= 0 && a.mexeu && ja - a.pediu > 3000 && (d < -2 || d > passou + 3))
          a.salto ||= { em: ja, de: a.cru + Math.min(passou, 2) };
        a.cru = t;
        if (d > 0 && d < 2) {
          a.mexeu = ja;
          /* andou antes de a música começar: é o relógio de um anúncio */
          if ((a.estado !== 1 || t < a.inicio - 2) && ++a.passos > 3) a.viu = true;
        } else a.base = t;
      }
      if (a.estado !== 1 || a.anuncio) {
        a.base = t;
        return false;
      }
      return t - a.base > 0.2 && ja - a.mexeu < 1300 && t >= a.inicio - 2;
    },
    /* O ponto em que a música deveria estar, se alguém mexeu no tempo pelo player; senão, -1. Espera um instante para não
       confundir com o relógio de um anúncio, que também faz o tempo pular */
    saltou() {
      const ja = Date.now();
      if (!a?.salto) return -1;
      if (a.anuncio || ja - a.avisou < 3000) a.salto = null;
      if (!a.salto) return -1;
      /* perto do fim não dá para esperar: a música acabaria */
      if (ja - a.salto.em < 600 && a.p.getDuration() - a.cru > 3) return -1;
      const s = a.salto.de + (ja - a.salto.em) / 1000;
      a.salto = null;
      return s;
    },
    /* última vez que qualquer coisa andou no player, anúncio incluído */
    get mexeu() {
      return a ? a.mexeu : 0;
    },
    /* o anúncio está na tela; e se já passou um neste vídeo */
    get anuncio() {
      return !!a && a.anuncio;
    },
    get viuAnuncio() {
      return !!a && a.viu;
    },
    duplo: DUPLO,
    controles: CONTROLES,
    get codigo() {
      return a ? a.id || a.pronta : '';
    },
    get tempo() {
      if (!a) return 0;
      return a.comecou ? a.p.getCurrentTime() || 0 : a.inicio;
    },
    get duracao() {
      return a && a.comecou ? a.p.getDuration() || 0 : 0;
    },
    get estado() {
      return a ? a.estado : -1;
    },
    get pronto() {
      return !!a;
    },
  };
})();
