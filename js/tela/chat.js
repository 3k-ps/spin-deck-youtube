/* Chat simulado. Nada sai do aparelho: as mensagens vêm de js/dados/comunidade.js e somem ao fechar a página. */
import { PAUSA, PLAY } from '../arte/icones.js';
import { logo } from '../arte/logos.js';
import { avatar, selos, selosDe } from '../arte/ouvintes.js';
import { COMUNIDADE } from '../dados/comunidade.js';
import { ESTACOES } from '../dados/estacoes.js';
import { Radio } from '../nucleo/radio.js';
import { sorteia } from '../util.js';
import { $, surge } from './dom.js';
import { abreJanela } from './janelas.js';

export const Chat = (() => {
  const LIMITE = 60,
    sala = $('sala'),
    campo = $('fala'),
    estados = new Map();
  let k = -1,
    aberto = false,
    relogioMsg = 0,
    visto = '',
    noFim = true,
    serio = false;
  const cheia = $('cheia'),
    miolo = $('miolo'),
    casa = miolo.parentNode;

  const agora = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  /* cada lista roda inteira, embaralhada, antes de repetir */
  function tira(s, tipo) {
    const f = (s.filas[tipo] ||= []);
    if (!f.length)
      f.push(
        ...COMUNIDADE[s.e.id].chat[tipo]
          .map((x) => [Math.random(), x])
          .sort((a, b) => a[0] - b[0])
          .map((x) => x[1]),
      );
    return f.pop();
  }
  function estado(i) {
    if (!estados.has(i)) {
      const s = { e: ESTACOES[i], filas: {}, msgs: [], ultimo: -1, espera: [] };
      estados.set(i, s);
      for (let n = 0; n < 5; n++) s.msgs.push(ouvinte(s, tira(s, 'papo')));
    }
    return estados.get(i);
  }
  function ouvinte(s, texto) {
    let i;
    do i = (Math.random() * COMUNIDADE[s.e.id].recados.length) | 0;
    while (i === s.ultimo);
    s.ultimo = i;
    return { i, nome: COMUNIDADE[s.e.id].recados[i][0], texto, hora: agora() };
  }
  const locucao = (s, texto) => ({ dona: true, nome: s.e.host, texto, hora: agora() });
  function bolha(s, m) {
    const d = document.createElement('div');
    d.className = 'msg' + (m.eu ? ' eu' : m.dona ? ' dona' : m.nota ? ' nota' : '');
    if (m.nota) {
      d.textContent = m.texto;
      return d;
    }
    d.innerHTML = (m.eu ? '' : m.dona ? logo(s.e) : avatar(s.e, m.i)) + '<div><b></b><p></p></div>';
    const b = d.querySelector('b'),
      p = d.querySelector('p');
    b.textContent = m.nome;
    const meus = m.eu ? ['estreia'] : m.dona ? ['locucao'] : selosDe(s.e, m.i);
    if (meus.length) b.insertAdjacentHTML('afterbegin', selos(meus));
    if (m.dona) {
      const l = document.createElement('em');
      l.textContent = 'Locução';
      b.append(l);
    }
    const h = document.createElement('time');
    h.textContent = m.hora;
    b.append(h);
    p.textContent = m.texto;
    return d;
  }
  const desce = () => {
    sala.scrollTop = sala.scrollHeight;
    noFim = true;
    $('novas').hidden = true;
  };
  function entra(s, m) {
    if (serio && !m.eu && !m.nota) return;
    s.msgs.push(m);
    if (s.msgs.length > LIMITE) s.msgs.shift();
    if (s !== estados.get(k) || !aberto) return;
    const cola = noFim || m.eu,
      b = bolha(s, m);
    sala.append(b);
    if (sala.children.length > LIMITE && cola) sala.firstChild.remove();
    surge(b, 10);
    cola ? desce() : ($('novas').hidden = false);
  }
  function desenha() {
    const s = estado(k);
    sala.replaceChildren(...s.msgs.map((m) => bolha(s, m)));
    desce();
  }
  function musica() {
    const t = Radio.tela,
      s = estado(k),
      x = t.item;
    if (!t.tocando || x.vazio) return null;
    return x.ad
      ? ouvinte(s, tira(s, 'ad').replaceAll('{a}', x.artista))
      : ouvinte(s, tira(s, 'som').replaceAll('{m}', x.titulo).replaceAll('{a}', x.artista));
  }
  function proxima() {
    clearTimeout(relogioMsg);
    if (!aberto || document.hidden) return;
    relogioMsg = setTimeout(
      () => {
        const s = estado(k),
          r = Math.random();
        entra(
          s,
          r < 0.12 ? locucao(s, tira(s, 'dona')) : (r < 0.24 && musica()) || ouvinte(s, tira(s, 'papo')),
        );
        proxima();
      },
      3200 + Math.random() * 4800,
    );
  }
  function responde(s, texto) {
    const t = texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
    /* assunto sério não recebe piada: daqui em diante os ouvintes inventados ficam quietos */
    if (
      /suicid|me matar|tirar minha vida|quero morrer|vontade de morrer|nao quero mais viver|me cortar/.test(t)
    ) {
      clearTimeout(relogioMsg);
      s.espera.forEach(clearTimeout);
      s.espera = [];
      serio = true;
      entra(s, {
        nota: true,
        texto:
          'Este chat é simulado e ninguém aqui consegue ler você. Se estiver difícil, ligue 188 (CVV): é grátis e atende 24 horas. Em perigo imediato, ligue 192.',
      });
      return;
    }
    const x = Radio.tela.item,
      v = '@você';
    let fala = null;
    if (/^(oi|ola|opa|eai|e ai|salve|bom dia|boa tarde|boa noite)\b/.test(t))
      fala = locucao(
        s,
        `${sorteia(['Olá', 'Chegou gente', 'Bem-vindo ao chat'])}, ${v}. ${s.e.slogan}`.replace(
          'Bem-vindo ao chat',
          'Que bom ter companhia',
        ),
      );
    else if (/(que|qual).*(musica|som)|quem (canta|toca)|nome da musica/.test(t))
      fala = locucao(
        s,
        x.ad ? `${v}, agora é comercial. A música volta já.` : `${v}, essa é “${x.titulo}”, de ${x.artista}.`,
      );
    else if (/comercial|anuncio|propaganda/.test(t))
      fala = locucao(s, `${v}, o comercial paga a luz. A luz ainda não sabe.`);
    else if (/tchau|fui|ate mais|ate logo/.test(t)) fala = locucao(s, `Até mais, ${v}. O rádio fica ligado.`);
    const manda = (m, ms) => s.espera.push(setTimeout(() => entra(s, m()), ms));
    manda(() => fala || ouvinte(s, tira(s, 'volta').replace('{v}', v)), 1400 + Math.random() * 1200);
    if (Math.random() < 0.35)
      manda(() => ouvinte(s, tira(s, 'volta').replace('{v}', v)), 3600 + Math.random() * 1500);
  }
  sala.addEventListener(
    'scroll',
    () => {
      noFim = !cheia.open || sala.scrollHeight - sala.scrollTop - sala.clientHeight < 40;
      if (noFim) $('novas').hidden = true;
    },
    { passive: true },
  );
  $('novas').onclick = desce;
  $('escreve').onsubmit = (ev) => {
    ev.preventDefault();
    const texto = campo.value.trim();
    if (!texto) return;
    campo.value = '';
    const s = estado(k);
    entra(s, { eu: true, nome: 'Você', texto, hora: agora() });
    proxima();
    responde(s, texto);
  };
  /* ---------- tela cheia: só nela o chat rola. As mensagens e o campo mudam de lugar, a conversa é a mesma ---------- */
  let ondeEstava = 0;
  /* o teclado do celular encolhe a área visível: a tela cheia acompanha e o campo fica sempre acima dele */
  function ajusta() {
    const v = window.visualViewport;
    if (!cheia.open || !v) return;
    const cola = noFim;
    cheia.style.setProperty('--alto', v.height + 'px');
    cheia.style.setProperty('--topo', v.offsetTop + 'px');
    cheia.classList.toggle('teclado', innerHeight - v.height > 120);
    if (cola) desce();
  }
  function expande(escrever) {
    if (cheia.open) return;
    ondeEstava = scrollY;
    const b = document.body.style;
    b.position = 'fixed';
    b.width = '100%';
    b.top = -ondeEstava + 'px';
    cheia.append(miolo);
    abreJanela(cheia);
    sala.tabIndex = 0;
    ajusta();
    desce();
    /* no iPhone o teclado só abre se o foco vier dentro do próprio toque */
    if (escrever) campo.focus({ preventScroll: true });
  }
  cheia.addEventListener('close', () => {
    campo.blur();
    casa.append(miolo);
    sala.removeAttribute('tabindex');
    const b = document.body.style;
    b.position = b.width = b.top = '';
    scrollTo({ top: ondeEstava, behavior: 'instant' });
    desce();
    $('expande').focus({ preventScroll: true });
  });
  $('expande').onclick = () => expande(false);
  sala.addEventListener('click', () => {
    if (!cheia.open && !String(getSelection())) expande(false);
  });
  $('tocaFala').onclick = () => expande(true);
  /* enviar não fecha o teclado */
  $('escreve')
    .querySelector('button')
    .addEventListener('pointerdown', (ev) => ev.preventDefault());
  $('cheiaPlay').onclick = Radio.alterna;
  if (window.visualViewport) {
    visualViewport.addEventListener('resize', ajusta);
    visualViewport.addEventListener('scroll', ajusta);
  }
  function barra() {
    const t = Radio.tela,
      b = $('cheiaPlay'),
      e = ESTACOES[k],
      m = t.item.ad ? 'Intervalo comercial' : t.item.titulo + ', de ' + t.item.artista;
    if (b.on !== t.tocando) {
      b.on = t.tocando;
      b.innerHTML = t.tocando ? PAUSA : PLAY;
      b.setAttribute('aria-label', t.tocando ? 'Pausar' : 'Tocar');
    }
    if ($('cheiaNome').textContent !== e.name) {
      $('cheiaNome').textContent = e.name;
      $('cheiaLogo').innerHTML = logo(e);
    }
    if ($('cheiaMusica').textContent !== m) $('cheiaMusica').textContent = m;
  }
  document.addEventListener('visibilitychange', proxima);
  return {
    abre(sim) {
      aberto = sim;
      if (sim) desenha();
      proxima();
    },
    /* chamado a cada mudança da rádio: troca de sala e comenta a música nova */
    segue(i, chave) {
      if (i !== k) {
        k = i;
        visto = chave;
        $('salaNome').textContent = ESTACOES[i].name;
        if (aberto) {
          desenha();
          surge(sala, 12);
          proxima();
        }
        barra();
        return;
      }
      barra();
      if (chave === visto) return;
      visto = chave;
      if (!aberto || document.hidden) return;
      const s = estado(k);
      s.espera.push(
        setTimeout(() => {
          const m = s === estados.get(k) && musica();
          if (m) entra(s, m);
        }, 1800),
      );
    },
  };
})();
