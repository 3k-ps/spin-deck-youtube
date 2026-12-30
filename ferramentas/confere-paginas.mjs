/* Confere as páginas geradas: links internos, ids repetidos, títulos e descrições únicos, um h1 por página. Uso: node ferramentas/confere-paginas.mjs */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, posix } from 'node:path';

const raiz = fileURLToPath(new URL('../', import.meta.url)),
  erros = [],
  vistos = {};
const paginas = ['radios', 'anunciantes', 'blog', 'teste', 'ranking'].flatMap((d) =>
  readdirSync(join(raiz, d), { recursive: true })
    .filter((f) => f.endsWith('index.html'))
    .map((f) => posix.join(d, f)),
);
for (const f of paginas) {
  const h = readFileSync(join(raiz, f), 'utf8'),
    falha = (m) => erros.push(`${f}: ${m}`),
    pega = (re) => h.match(re)?.[1] || '';
  const ids = [...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  ids.filter((x, i) => ids.indexOf(x) !== i).forEach((x) => falha(`id repetido ${x}`));
  if ((h.match(/<h1/g) || []).length !== 1) falha('precisa de um h1, e só um');
  for (const [k, v] of [
    ['título', pega(/<title>(.*?)<\/title>/)],
    ['descrição', pega(/name="description" content="(.*?)"/)],
  ]) {
    if (!v) falha(`sem ${k}`);
    if (vistos[k + v]) falha(`${k} igual a ${vistos[k + v]}`);
    vistos[k + v] = f;
  }
  if (/undefined|\[object|NaN/.test(h)) falha('texto quebrado');
  if (/—/.test(h.replace(/<script[\s\S]*?<\/script>/g, ''))) falha('travessão no texto');
  for (const [, bruto] of h.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^https?:/.test(bruto)) continue;
    const [u, ancora] = bruto.split('#'),
      limpo = u.split('?')[0];
    if (!u) {
      if (ancora && !ids.includes(ancora)) falha(`âncora #${ancora} não existe`);
      continue;
    }
    const alvo = posix.join(posix.dirname(f), limpo);
    if (!existsSync(join(raiz, alvo, limpo.endsWith('/') ? 'index.html' : '')))
      falha(`link quebrado ${bruto}`);
  }
  for (const [, j] of h.matchAll(/<script type="application\/(?:ld\+)?json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(j);
    } catch {
      falha('JSON inválido');
    }
  }
  if (!existsSync(join(raiz, posix.dirname(f), 'capa.jpg'))) falha('sem capa.jpg');
}
console.log(erros.length ? erros.join('\n') : `${paginas.length} páginas conferidas, nenhum problema`);
process.exit(erros.length ? 1 : 0);
