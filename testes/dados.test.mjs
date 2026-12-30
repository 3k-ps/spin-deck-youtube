/* Confere os dados e a programação sem abrir o navegador: npm test */
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { ACERVO } from '../js/dados/acervo.js';
import { COMUNIDADE } from '../js/dados/comunidade.js';
import { ESTACOES } from '../js/dados/estacoes.js';
import { Programacao } from '../js/nucleo/programacao.js';

const raiz = new URL('../', import.meta.url);
const existe = (f) => existsSync(new URL(f, raiz));
const le = (id) => JSON.parse(readFileSync(new URL(`dados/musicas/${id}.json`, raiz))).musicas;
const listas = Object.fromEntries(ESTACOES.map((e) => [e.id, le(e.id)]));
const comerciais = (e) =>
  e.comerciais.map(([audio, artista, duracao]) => ({ ad: true, audio, artista, duracao }));
const HORA = 3600;

test('cada estação tem 12 horas ou mais de música', () => {
  for (const { id } of ESTACOES) {
    const total = listas[id].reduce((t, m) => t + m.duracao, 0);
    assert.ok(total >= 12 * HORA, `${id}: ${(total / HORA).toFixed(2)} h`);
  }
});

test('toda música tem os campos certos e um clipe', () => {
  for (const { id } of ESTACOES)
    for (const m of listas[id]) {
      assert.ok(m.titulo && m.artista && m.canal, `${id}: ${m.titulo}`);
      for (const v of [m.clipe, m.capa].filter(Boolean)) {
        assert.match(v.id, /^[\w-]{11}$/);
        assert.ok(v.duracao + 0.6 >= m.duracao, `${m.titulo}: a programação passa do fim do vídeo`);
      }
      assert.ok(m.clipe, `${id}: ${m.titulo} sem clipe`);
      assert.notEqual(m.formato, '1', `${id}: ${m.titulo} só tem a capa`);
    }
});

test('nenhum vídeo se repete', () => {
  const ids = Object.values(listas).flatMap((l) =>
    l.flatMap((m) => [m.clipe.id, m.capa?.id].filter(Boolean)),
  );
  assert.equal(new Set(ids).size, ids.length);
});

test('a contagem do acervo está em dia', () => {
  for (const { id } of ESTACOES)
    assert.equal(ACERVO[id].musicas, listas[id].length, 'rode: node ferramentas/acervo.mjs');
});

test('cada estação está completa', () => {
  for (const e of ESTACOES) {
    assert.ok(COMUNIDADE[e.id]?.recados.length >= 5, e.id);
    for (const [audio] of e.comerciais) {
      assert.ok(existe(audio), audio);
      const nome = audio.split('/').pop().replace('.mp3', '');
      assert.ok(existe(`dados/ritmo/${nome}.txt`), `ritmo de ${nome}`);
    }
  }
});

test('a programação é igual para todos e o relógio acha o item certo', () => {
  const e = ESTACOES[2];
  const [a, b] = [0, 1].map(() => new Programacao(e.id, listas[e.id], comerciais(e)));
  const agora = Date.UTC(2026, 11, 30, 12);
  for (let i = 0; i < 400; i++) {
    const quando = agora + i * 97_000;
    const x = a.vivo(quando);
    const y = b.vivo(quando);
    assert.equal(x.n, y.n);
    assert.equal(x.item.titulo, y.item.titulo);
    const comeca = a.comecaEm(x.n);
    assert.ok(comeca <= quando + 1 && quando <= a.comecaEm(x.n + 1) + 1);
    assert.ok(Math.abs((quando - comeca) / 1000 - x.pos) < 0.01);
  }
});

test('duas músicas e um comercial, sem repetir a música em seguida', () => {
  const e = ESTACOES[7];
  const p = new Programacao(e.id, listas[e.id], comerciais(e));
  let musicas = 0;
  let ultima = null;
  for (let n = p.vivo(Date.UTC(2027, 0, 5)).n, fim = n + 900; n < fim; n++) {
    const x = p.vaga(n);
    if (x.ad) {
      if (ultima) assert.ok(musicas <= 2);
      musicas = 0;
      continue;
    }
    assert.notEqual(x, ultima);
    ultima = x;
    musicas++;
  }
});
