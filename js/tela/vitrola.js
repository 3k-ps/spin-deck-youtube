/* O toca-discos: o disco e a capa da música, e a troca de rádio (a agulha sai, o disco vira e a agulha volta). */
import { espera } from '../util.js';
import { capaAd, capaFaixa, capaRadio } from '../arte/capas.js';
import { cena } from '../arte/cenas.js';
import { ESTACOES } from '../dados/estacoes.js';
import { Radio } from '../nucleo/radio.js';
import { $, semMovimento, surge } from './dom.js';

let discoRadio = -1,
  viraDisco = false,
  trocaN = 0;

function poeDisco() {
  const t = Radio.tela,
    e = ESTACOES[t.k],
    ad = !!t.item.ad;
  viraDisco = false;
  if (discoRadio !== t.k) {
    $('cena').innerHTML = cena(e);
    surge($('cena'), 0);
    if (ad) $('label').innerHTML = capaRadio(e);
  }
  discoRadio = t.k;
  if (!ad) {
    $('art').innerHTML = capaFaixa(e, t.item);
    $('label').innerHTML = capaFaixa(e, t.item);
    if (!document.body.classList.contains('troca')) surge($('art'), 14);
  }
  if (ad) $('adart').innerHTML = capaAd(e, t.item);
  $('adart').style.opacity = ad ? 1 : 0;
}
async function trocaDisco() {
  viraDisco = true;
  /* no celular o spin cobre a tela: a troca começa quando ele fecha */
  if ($('tuner').open) return;
  const n = ++trocaN,
    corpo = document.body.classList,
    fim = () => corpo.remove('troca');
  if (semMovimento.matches || document.hidden || corpo.contains('video') || corpo.contains('karaoke')) {
    fim();
    return poeDisco();
  }
  const disco = $('vira');
  disco.getAnimations().forEach((a) => a instanceof CSSTransition || a.cancel());
  corpo.add('troca');
  await espera(420);
  if (n !== trocaN) return;
  const sai = { duration: 300, easing: 'cubic-bezier(.55,0,.85,.4)', fill: 'forwards' },
    volta = { duration: 520, easing: 'cubic-bezier(.16,1,.3,1)' };
  const a = disco.animate(
    [{ transform: 'none' }, { transform: 'translateY(-7%) scale(1.07) rotateY(90deg)' }],
    sai,
  );
  await espera(300);
  if (n !== trocaN) return;
  poeDisco();
  a.cancel();
  disco.animate([{ transform: 'translateY(-7%) scale(1.07) rotateY(-90deg)' }, { transform: 'none' }], volta);
  await espera(430);
  if (n === trocaN) fim();
}
/* chamada quando muda o que está no ar */
export function atualizaDisco() {
  if (discoRadio !== Radio.tela.k && discoRadio >= 0) trocaDisco();
  else if (!viraDisco) poeDisco();
}
$('tuner').addEventListener('close', () => {
  if (viraDisco) trocaDisco();
});
