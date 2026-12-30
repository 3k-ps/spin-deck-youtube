/* Página de anunciante: toca o comercial, move o simulador e recusa a venda. */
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
  document.body.classList.toggle('tocando', on);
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
  carro = $('#carro');
const mostra = () => {
  const v = +regua.value,
    txt = dados.respostas.find(([ate]) => v <= ate)[1];
  const suf = v === 1 && dados.singular ? dados.singular : dados.sufixo || '';
  valor.textContent = `${dados.prefixo || ''}${v.toLocaleString('pt-BR')}${suf}`;
  if (saida.textContent !== txt) saida.textContent = txt;
  regua.setAttribute('aria-valuetext', valor.textContent);
  regua.style.setProperty('--p', `${((v - regua.min) / (regua.max - regua.min)) * 100}%`);
  if (carro) desenha(v);
};
/* só no Sedã Ego: o carro estica com o controle */
function desenha(v) {
  const L = carro.clientWidth,
    H = carro.clientHeight,
    W = (L / H) * 170,
    m = Math.max(0, W - 330) * (v / 100),
    x = (W - 300 - m) / 2,
    y = 90;
  carro.setAttribute('viewBox', `0 0 ${W} 170`);
  const roda = (c) =>
    `<circle cx="${c}" cy="${y + 36}" r="29" fill="#15142f"/><circle cx="${c}" cy="${y + 36}" r="18" fill="#e8ebf2"/><circle cx="${c}" cy="${y + 36}" r="5" fill="#15142f"/>`;
  const nc = Math.floor(m / 118),
    colunas = Array.from(
      { length: nc },
      (_, i) =>
        `<path stroke="#c9cddb" stroke-width="6" d="M${x + 142 + (m * (i + 1)) / (nc + 1)} ${y - 66}v35"/>`,
    ).join('');
  carro.innerHTML = `<ellipse cx="${x + 150 + m / 2}" cy="${y + 66}" rx="${150 + m / 2}" ry="8" fill="#15142f" opacity=".5"/>
  <path fill="#d5d9e5" d="M${x + 6} ${y + 40}c-6-20-4-38 6-44 20-9 46-11 64-13l34-38c5-6 11-9 20-9h${m + 58}c10 0 17 3 24 9l34 35c26 3 42 9 48 20 5 10 5 26 1 40z"/>
  <path fill="#28306b" d="M${x + 92} ${y - 33}l25-28c4-4 8-6 14-6h12v34zM${x + m + 142} ${y - 67}h40c8 0 13 2 18 7l27 27h-85z${m > 2 ? `M${x + 142} ${y - 64}h${m}v31h-${m}z` : ''}"/>${colunas}
  <path stroke="#fff" stroke-width="3" d="M${x + 24} ${y - 3}h${238 + m}"/><path stroke="#c9cddb" stroke-width="6" d="M${x + 143} ${y - 68}v36"/>
  <path fill="#ef4a3c" d="M${x + 7} ${y + 4}h15v12H${x + 4}z"/><path fill="#fff6dc" d="M${x + 272 + m} ${y + 4}h20l5 13h-25z"/>${roda(x + 66)}${roda(x + 236 + m)}`;
}
regua.addEventListener('input', mostra);
if (carro) new ResizeObserver(mostra).observe(carro);
mostra();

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
