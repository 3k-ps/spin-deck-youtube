/* "Nesta fita": a música no ar, as próximas e, em página própria, a lista inteira da estação. */
import { esc, horas, minutos } from '../util.js';
import { icone } from '../arte/icones.js';
import { programacao } from '../nucleo/catalogo.js';
import { Radio } from '../nucleo/radio.js';
import { $, estacao } from './dom.js';
import { avisa } from './janelas.js';
import { abrePagina, topoPagina } from './pagina.js';

const NO_CARD = 5;
const ondinha = '<em aria-hidden="true"><i></i><i></i><i></i></em>';
const musicas = () => programacao(Radio.tela.k)?.musicas || [];
const resumo = (l) => `${l.length} músicas · ${horas(l.reduce((t, f) => t + f.duracao, 0))}`;

/* uma linha da lista; sem música, é a linha dos comerciais */
const linha = (f, numero) => `<li><button>
  <span class="num" aria-hidden="true">${f ? String(numero).padStart(2, '0') : icone('comercial')}</span>${ondinha}
  <span class="nome"><b>${f ? esc(f.titulo) : 'Intervalo'}</b><small>${f ? esc(f.artista) : 'Comerciais da rádio'}</small></span>
  ${f ? `<time>${minutos(f.duracao)}</time>` : ''}</button></li>`;

const toca = (f) => (f ? Radio.escolhe(f) : Radio.comercial());

/* preenche uma lista e liga cada botão à música dele */
function poeLista(ol, lista, aoTocar) {
  ol.innerHTML = lista.map((f, i) => linha(f, i + 1)).join('');
  ol.querySelectorAll('button').forEach((b, i) => {
    b.item = lista[i];
    b.onclick = () => aoTocar(b);
  });
}

export function poeFita(item) {
  const todas = musicas();
  const proximas = Radio.proximas.filter((f) => f !== item);
  const lista = [...(item.ad || item.vazio ? [] : [item]), ...proximas].slice(0, NO_CARD);
  $('fitaInfo').textContent = todas.length ? resumo(todas) : '';
  $('verTudo').hidden = !todas.length;
  $('verTudo').textContent = `Ver as ${todas.length} músicas`;
  /* tocar numa linha abre a lista já com aquela faixa tocando; na que está no ar, só abre a lista */
  poeLista($('tracks'), [...lista, null], (b) => {
    const ja = b.classList.contains('sel');
    abreFita();
    if (!ja) toca(b.item);
    $('lista').querySelector('.sel')?.scrollIntoView({ block: 'center' });
  });
  marca(item);
}

export function abreFita() {
  const e = estacao();
  const todas = musicas();
  abrePagina(
    'Nesta fita',
    topoPagina(
      e,
      e.name,
      resumo(todas),
      'Toque em uma música para ouvir. Ao fechar a página, a rádio volta ao vivo.',
    ) + `<ol class="pgrade faixas" id="lista" style="--cor:${e.cor}"></ol>`,
  );
  poeLista($('lista'), [...todas, null], (b) =>
    b.classList.contains('sel') ? Radio.alterna() : toca(b.item),
  );
  marca(Radio.tela.item);
}

/* destaca a música que está no ar */
export function marca(item) {
  document.querySelectorAll('.faixas button').forEach((b) => {
    const s = item.ad ? !b.item : b.item === item;
    b.classList.toggle('sel', s);
    b.setAttribute('aria-pressed', s);
  });
}

$('verTudo').onclick = abreFita;
/* a faixa escolhida vale enquanto a página está aberta */
$('pagina').addEventListener('close', () => {
  if (Radio.aoVivo()) avisa('De volta ao vivo');
});
