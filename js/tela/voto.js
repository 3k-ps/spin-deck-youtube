/* Gostei e não gostei. Só visual por enquanto: o voto vale para esta visita, volta marcado quando a música volta
   e não é enviado a ninguém. */
import { MAO } from '../arte/icones.js';
import { Radio } from '../nucleo/radio.js';
import { $, estacao, semMovimento } from './dom.js';

const votos = new Map(),
  botoesVoto = [...document.querySelectorAll('[data-voto]')];

botoesVoto.forEach((b) => {
  b.innerHTML = MAO;
  b.onclick = () => {
    const item = Radio.tela.item,
      v = b.dataset.voto;
    if (item.ad || item.vazio) return;
    const novo = votos.get(item.chave) !== v;
    novo ? votos.set(item.chave, v) : votos.delete(item.chave);
    poeVoto(item);
    if (!novo || semMovimento.matches) return;
    const m = b.firstChild,
      y = v === 'sim' ? '' : ' scaleY(-1)';
    m.animate(
      v === 'sim'
        ? [
            { transform: 'none' },
            { transform: 'rotate(-22deg) scale(1.3)', offset: 0.35 },
            { transform: 'rotate(6deg) scale(.95)', offset: 0.7 },
            { transform: 'none' },
          ]
        : [
            { transform: 'none' + y },
            { transform: 'translateY(5px) rotate(14deg)' + y, offset: 0.35 },
            { transform: 'translateY(-1px) rotate(-4deg)' + y, offset: 0.7 },
            { transform: 'none' + y },
          ].map((k) => ({ ...k, transform: k.transform.replace('none ', '') })),
      { duration: 520, easing: 'ease-out' },
    );
    if (v === 'sim')
      [...estacao().espectro, ...estacao().espectro].forEach((c, i, l) => {
        const p = document.createElement('i'),
          a = (i / l.length) * 2 * Math.PI - 1.2;
        p.style.background = c;
        b.append(p);
        p.animate(
          [
            { transform: 'scale(.4)', opacity: 1, easing: 'cubic-bezier(.16,1,.3,1)' },
            {
              transform: `translate(${Math.cos(a) * 40}px,${Math.sin(a) * 40}px) scale(1)`,
              opacity: 1,
              offset: 0.6,
            },
            { transform: `translate(${Math.cos(a) * 48}px,${Math.sin(a) * 48}px) scale(0)`, opacity: 0 },
          ],
          { duration: 750 },
        ).onfinish = () => p.remove();
      });
  };
});
export function poeVoto(item) {
  $('voto').classList.toggle('ad', !!(item.ad || item.vazio));
  botoesVoto.forEach((b) => {
    b.disabled = !!(item.ad || item.vazio);
    b.setAttribute('aria-pressed', !item.ad && votos.get(item.chave) === b.dataset.voto);
  });
}
