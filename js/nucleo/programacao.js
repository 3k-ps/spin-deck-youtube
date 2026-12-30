/* A programação de uma rádio. É a mesma em todos os aparelhos: o sorteio parte do nome da rádio e do número da volta,
   e não do acaso. Uma volta passa por todas as músicas algumas vezes, sempre em outra ordem, com um comercial a cada
   duas, e tem duração constante. Assim o relógio basta para dizer o que está no ar e em que segundo. */
import { CONFIG } from '../config.js';

const { musicasPorComercial, folgaMusica, folgaComercial, inicio } = CONFIG.programacao;

function semente(texto) {
  let h = 2166136261;
  for (const c of texto) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let x = Math.imul(h ^ (h >>> 15), 1 | h);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

function embaralha(lista, sorte) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = (sorte() * (i + 1)) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* evita dois seguidos do mesmo artista */
function separa(a) {
  const r = [];
  while (a.length) {
    const u = r[r.length - 1];
    const i = a.findIndex((f) => !u || f.artista !== u.artista);
    r.push(a.splice(Math.max(0, i), 1)[0]);
  }
  return r;
}

export class Programacao {
  #voltas = new Map();

  constructor(id, musicas, comerciais) {
    this.id = id;
    this.musicas = musicas;
    this.comerciais = comerciais;
    const g = this.#grade(0);
    /* a duração da volta não muda, então dá para achar a volta certa só com uma divisão */
    this.tamanho = g.itens.length;
    this.total = g.total;
  }

  #passada(volta, p) {
    return separa(embaralha(this.musicas, semente(`${this.id}|${volta}|${p}`)));
  }

  #monta(volta) {
    const passadas = musicasPorComercial * this.comerciais.length;
    const itens = [];
    let antes = this.#passada(volta - 1, passadas - 1);
    let j = 0;
    for (let p = 0; p < passadas; p++) {
      const l = this.#passada(volta, p);
      /* a passada nova não começa pela música que acabou de tocar */
      if (l.length > 2 && l[0] === antes[antes.length - 1]) l.splice(l.length >> 1, 0, l.shift());
      for (const f of l) {
        itens.push(f);
        if (++j % musicasPorComercial === 0)
          itens.push(this.comerciais[(j / musicasPorComercial - 1) % this.comerciais.length]);
      }
      antes = l;
    }
    let total = 0;
    const comeca = itens.map((x) => {
      const c = total;
      total += x.duracao + (x.ad ? folgaComercial : folgaMusica);
      return c;
    });
    return { itens, comeca, total };
  }

  #grade(volta) {
    if (!this.#voltas.has(volta)) {
      if (this.#voltas.size > 2) this.#voltas.delete(this.#voltas.keys().next().value);
      this.#voltas.set(volta, this.#monta(volta));
    }
    return this.#voltas.get(volta);
  }

  /* o item de número n, contado desde o marco zero */
  vaga(n) {
    return this.#grade(Math.floor(n / this.tamanho)).itens[n % this.tamanho];
  }

  /* a hora, em ms, em que o item n entra no ar */
  comecaEm(n) {
    const volta = Math.floor(n / this.tamanho);
    return inicio + 1000 * (volta * this.total + this.#grade(volta).comeca[n % this.tamanho]);
  }

  /* o que está no ar no instante `quando`: número na programação, item e segundo */
  vivo(quando) {
    const t = (quando - inicio) / 1000;
    const volta = Math.floor(t / this.total);
    const g = this.#grade(volta);
    const x = t - volta * this.total;
    let a = 0;
    let b = g.itens.length - 1;
    while (a < b) {
      const m = (a + b + 1) >> 1;
      if (g.comeca[m] <= x) a = m;
      else b = m - 1;
    }
    return { n: volta * this.tamanho + a, item: g.itens[a], pos: x - g.comeca[a] };
  }
}
