/* As músicas de cada rádio ficam em dados/musicas/<id>.json e são baixadas só quando fazem falta: primeiro a da rádio
   que vai tocar; as outras, com o aparelho livre, para a troca de estação ser imediata. */
import { CONFIG } from '../config.js';
import { ESTACOES } from '../dados/estacoes.js';
import { Programacao } from './programacao.js';

const prontas = new Map();
const pedidos = new Map();

/* o comercial vem do mp3 ou, quando tem código, do YouTube: aí toca no mesmo player das músicas e a janelinha não fecha */
const comercial = ([audio, artista, duracao, video]) => ({
  ad: true,
  chave: audio,
  audio,
  titulo: 'Intervalo comercial',
  artista,
  duracao,
  clipe: video ? { id: video, duracao } : null,
});

const musica = (m, n, radio) => ({ ...m, n, radio, chave: m.clipe.id });

async function baixa(estacao) {
  const r = await fetch(`dados/musicas/${estacao.id}.json?v=${CONFIG.versao}`);
  if (!r.ok) throw new Error(`músicas de ${estacao.id}: ${r.status}`);
  const { musicas } = await r.json();
  const p = new Programacao(
    estacao.id,
    musicas.map((m, n) => musica(m, n, estacao.id)),
    estacao.comerciais.map(comercial),
  );
  prontas.set(estacao.id, p);
  return p;
}

/* a programação, se já chegou */
export const programacao = (k) => prontas.get(ESTACOES[k].id) || null;

export function carrega(k) {
  const e = ESTACOES[k];
  if (!pedidos.has(e.id))
    pedidos.set(
      e.id,
      baixa(e).catch((erro) => {
        pedidos.delete(e.id);
        throw erro;
      }),
    );
  return pedidos.get(e.id);
}

export async function carregaTodas() {
  for (let k = 0; k < ESTACOES.length; k++) await carrega(k).catch(() => {});
}
