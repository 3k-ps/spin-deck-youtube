/* Player do YouTube de mentira, para testar a rádio sem internet. Imita o que o de verdade faz: relógio do anúncio em
   playerInfo, comandos ignorados durante o anúncio e getCurrentTime somando até 1 s por conta própria.
   ADS: segundos de anúncio. MODO: como o vídeo fica depois dele. DURACAO: código → segundos. */
window.LOG = [];
window.YT = {
  Player: class {
    constructor(el, o) {
      this.o = o;
      this.s = -1;
      this.t = 0;
      this.ad = 0;
      this.preso = 0;
      this.playerInfo = { currentTime: 0 };
      const f = document.createElement('iframe');
      f.style.cssText = 'width:100%;height:100%';
      el.replaceWith(f);
      this.r = setInterval(() => {
        const n = performance.now(),
          d = (n - (this.u || n)) / 1000;
        this.u = n;
        if (this.ad) {
          if (!this.adP) this.adT += d;
          this.info(this.adT);
          if (this.adT >= ADS) this.fimAd();
        } else if (this.s === 1 && !this.preso) {
          this.t += d;
          this.info(this.t);
          if (this.t >= DURACAO[this.id]) this.ev(0);
        }
      }, 250);
      setTimeout(() => o.events.onReady(), 100);
    }
    info(t) {
      this.playerInfo.currentTime = t;
      this.lu = Date.now();
    }
    ev(n) {
      if (this.s === n) return;
      this.s = n;
      this.info(this.ad ? this.adT : this.t);
      this.o.events.onStateChange({ data: n });
    }
    adEv(n) {
      if (window.COMEV) this.o.events.onAdStateChange?.({ data: n });
    }
    loadVideoById(v) {
      LOG.push('abre ' + v.videoId);
      window.P = this;
      this.ini(v, 1);
    }
    cueVideoById(v) {
      LOG.push('pronta ' + v.videoId);
      this.ini(v, 0);
    }
    ini(v, ja) {
      clearTimeout(this.k);
      this.id = v.videoId;
      this.t = v.startSeconds;
      this.ad = 0;
      this.preso = 0;
      this.fez = 0;
      this.viuAd = 0;
      this.s = -1;
      this.k = setTimeout(() => {
        if (!ja) return this.ev(5);
        this.go();
      }, 80);
    }
    go() {
      window.P = this;
      if (!this.viuAd && window.ADS) {
        this.viuAd = 1;
        this.ad = 1;
        this.adT = 0;
        this.adP = 0;
        LOG.push('anuncio');
        this.adEv(1);
        if (window.MODO === 'costurado') this.ev(1);
        else this.ev(3);
      } else {
        this.ev(3);
        this.k = setTimeout(() => this.ev(1), 150);
      }
    }
    fimAd() {
      this.ad = 0;
      this.adEv(0);
      LOG.push('fim');
      const m = MODO;
      this.preso = 1;
      if (m === 'livre' || m === 'costurado' || m === 'salto') {
        this.preso = 0;
        this.ev(3);
        setTimeout(() => {
          this.s = 0.5;
          this.ev(1);
        }, 150);
      } else if (m === 'estado1') {
        this.ev(1);
      } else if (m === 'estado3') {
        this.ev(3);
      } else if (m === 'estado-1') {
        this.s = 3;
        this.ev(-1);
      } else if (m === 'estado5') this.ev(5);
      else if (m === 'recusa') {
        this.ev(2);
        this.o.events.onAutoplayBlocked();
      }
    }
    playVideo() {
      LOG.push('play');
      if (this.ad) return;
      if (this.preso) {
        if (this.pausou) {
          this.preso = 0;
          this.pausou = 0;
          this.s = 3;
          setTimeout(() => this.ev(1), 150);
        }
        return;
      }
      if (this.s !== 1) {
        if (!this.viuAd) this.go();
        else setTimeout(() => this.ev(1), 60);
      }
    }
    pauseVideo() {
      LOG.push('pause');
      if (this.ad) return;
      if (this.preso) this.pausou = 1;
      setTimeout(() => {
        if (!this.ad && this.s !== 5 && this.s !== 0) this.ev(2);
      }, 30);
    }
    seekTo(s) {
      LOG.push('pula ' + Math.round(s));
      if (this.ad) return;
      this.t = s;
      this.info(s);
      if (MODO === 'salto' && !this.fez) {
        this.fez = 1;
        this.preso = 1;
        this.ev(3);
      }
    }
    setVolume(v) {
      this.v = v;
    }
    mute() {}
    unMute() {}
    getCurrentTime() {
      return this.playerInfo.currentTime + (this.s === 1 ? Math.min(1, (Date.now() - this.lu) / 1000) : 0);
    }
    getDuration() {
      return DURACAO[this.id] || 0;
    }
  },
};
onYouTubeIframeAPIReady();
