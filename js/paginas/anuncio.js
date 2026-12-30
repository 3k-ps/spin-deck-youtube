/* Página de anunciante: toca o comercial, move a cena e recusa a venda. */
import { CENAS } from './cenas-anuncio.js';

const $ = (s) => document.querySelector(s);
const PLAY = 'M7 4.5v15l12.5-7.500z',
  PAUSA = 'M6 4.500h4v15H6zM14 4.500h4v15h-4z';

const som = $('#som'),
  bt = $('#tocar');
const pinta = () => {
  const on = !som.paused && !som.ended;
  bt.querySelector('path').setAttribute('d', on ? PAUSA : PLAY);
  bt.querySelector('span').textContent = on
    ? 'Pausar'
    : som.currentTime > 0 && !som.ended
      ? 'Continuar'
      : 'Ouvir o comercial';
};
bt.addEventListener('click', () => {
  if (som.paused)
    som.play().catch(() => {
      bt.querySelector('span').textContent = 'O áudio não abriu. Toque de novo';
    });
  else som.pause();
});
for (const e of ['play', 'pause', 'ended']) som.addEventListener(e, pinta);
som.addEventListener('timeupdate', () => {
  $('#andou').style.width = `${(som.currentTime / (som.duration || 25)) * 100}%`;
});

const dados = JSON.parse($('#simula-dados').textContent);
const regua = $('#regua'),
  valor = $('#valor'),
  saida = $('#saida'),
  cena = $('#cena'),
  min = +regua.min,
  max = +regua.max;
const desenha = (v) => {
  cena.innerHTML = CENAS[dados.cena]((v - min) / (max - min), Math.round(v));
  regua.style.setProperty('--p', `${((v - min) / (max - min)) * 100}%`);
};
const mostra = () => {
  const v = +regua.value,
    txt = dados.respostas.find(([ate]) => v <= ate)[1];
  const suf = v === 1 && dados.singular ? dados.singular : dados.sufixo || '';
  valor.textContent = `${dados.prefixo || ''}${v.toLocaleString('pt-BR')}${suf}`;
  if (saida.textContent !== txt) saida.textContent = txt;
  regua.setAttribute('aria-valuetext', valor.textContent);
};
/* a cena desliza até o valor escolhido em vez de pular; um desenho por quadro, no máximo */
const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
let agora = +regua.value,
  quadro = 0;
const anda = () => {
  const alvo = +regua.value,
    falta = alvo - agora;
  agora = parado || Math.abs(falta) < (max - min) / 400 ? alvo : agora + falta * 0.22;
  desenha(agora);
  quadro = agora === alvo ? 0 : requestAnimationFrame(anda);
};
regua.addEventListener('input', () => {
  mostra();
  if (!quadro) quadro = requestAnimationFrame(anda);
});
mostra();
desenha(agora);

/* os botões de contratar nunca contratam */
const NAO = [
  'O sistema caiu. Que sorte a sua.',
  'Tem certeza? A gente não teria.',
  'Seu bom senso bloqueou a compra.',
  'Nada disso existe. Aproveite.',
];
let k = 0;
document.querySelectorAll('.contratar').forEach((b) =>
  b.addEventListener('click', () => {
    b.textContent = NAO[k++ % NAO.length];
    b.classList.add('nao');
  }),
);
