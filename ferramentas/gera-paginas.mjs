/* Monta as páginas estáticas a partir de paginas/. Uso: node ferramentas/gera-paginas.mjs
   Refaz os index.html das pastas geradas; as imagens capa.jpg (ferramentas/gera-capas.mjs) são mantidas. */
import { mkdirSync, writeFileSync } from 'node:fs';
import { CONFIG } from '../paginas/config.mjs';
import { ESTACOES, FAIXAS, zeraIds } from '../paginas/arte.mjs';
import { RADIOS } from '../paginas/radios.mjs';
import { ANUNCIANTES } from '../js/dados/anunciantes.js';
import { POSTS } from '../paginas/blog/index.mjs';
import { RESULTADOS } from '../paginas/teste.mjs';
import { RANKING } from '../paginas/ranking.mjs';
import { zeraDesenhos } from '../paginas/blog/desenhos.mjs';
import { TEMA_MARCA } from '../paginas/temas.mjs';
import { CENAS } from '../js/paginas/cenas-anuncio.js';
import * as M from '../paginas/modelos.mjs';

const raiz = new URL('../', import.meta.url),
  erros = [],
  mapa = [];
const exige = (ok, msg) => {
  if (!ok) erros.push(msg);
};

/* confere os dados antes de escrever qualquer coisa */
for (const e of ESTACOES) {
  const t = RADIOS[e.id];
  exige(t && t.programas.length === e.grid.length, `${e.id}: um texto por programa da grade`);
  for (const c of e.comerciais)
    exige(
      ANUNCIANTES.some((a) => `comerciais/${a.arquivo}.mp3` === c[0]),
      `${c[0]}: comercial sem página de anunciante`,
    );
}
for (const a of ANUNCIANTES) exige(CENAS[a.slug] && TEMA_MARCA[a.slug], `${a.slug}: falta a cena ou o tema`);
for (const [id, t] of [
  ...RANKING.geral,
  ...Object.entries(RANKING.radios).flatMap(([r, ts]) => ts.map((x) => [r, x])),
])
  exige(
    FAIXAS.some((f) => f.radio === id && f.titulo === t),
    `ranking: "${t}" não está mais na programação de ${id}`,
  );
for (const x of [...Object.values(RADIOS), ...ANUNCIANTES, ...POSTS])
  exige(x.descricao.length <= 175, `${x.slug || x.titulo}: descrição longa demais`);
if (erros.length) {
  console.error(erros.join('\n'));
  process.exit(1);
}

const grava = (caminho, opcoes) => {
  zeraIds();
  zeraDesenhos();
  const r = '../'.repeat(caminho.split('/').filter(Boolean).length);
  const miolo = opcoes.miolo();
  mkdirSync(new URL(caminho, raiz), { recursive: true });
  writeFileSync(new URL(`${caminho}index.html`, raiz), M.pagina({ ...opcoes, r, caminho, miolo }));
  if (opcoes.indexar !== false) mapa.push(caminho);
};
const org = { '@type': 'Organization', name: CONFIG.nome, url: CONFIG.site };
const web = (caminho, nome, descricao, mais = {}) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: nome,
  description: descricao,
  url: CONFIG.site + caminho,
  inLanguage: 'pt-BR',
  isPartOf: { '@type': 'WebSite', name: CONFIG.nome, url: CONFIG.site },
  ...mais,
});
const indice = (caminho, titulo, descricao, miolo, mais = {}) =>
  grava(caminho, {
    titulo,
    descricao,
    miolo,
    ld: [web(caminho, titulo, descricao, { '@type': 'CollectionPage' }), M.trilha([[mais.nome, caminho]])],
    ...mais,
  });

indice(
  'radios/',
  'Rádios online de humor: conheça as 8 estações | Spin Deck',
  'Lo-fi, MPB, rock, eletrônica, rap, soul, jazz e anos 60 em oito rádios online de humor. Conheça os locutores, a grade e os anunciantes de cada uma.',
  M.radiosIndice,
  { nome: 'Rádios', tema: M.fontesDasRadios() },
);
for (const e of ESTACOES) {
  const t = RADIOS[e.id],
    c = `radios/${e.slug}/`;
  grava(c, {
    titulo: t.titulo,
    descricao: t.descricao,
    tema: M.temaRadio(e, true),
    estilo: 'paginas-radio',
    classe: `p-radio r-${e.id}`,
    miolo: () => M.radio(e),
    ld: [
      web(c, t.titulo, t.descricao),
      M.trilha([
        ['Rádios', 'radios/'],
        [M.nome(e.id), c],
      ]),
    ],
  });
}
indice(
  'anunciantes/',
  'Anunciantes fictícios e comerciais de humor | Spin Deck',
  'Do Sedã Ego ao Xarope Levanta Defunto: ouça os 24 comerciais de humor das rádios Spin Deck e conheça empresas que, por sorte, não existem.',
  M.anunciantesIndice,
  { nome: 'Anunciantes', js: 'filtro', tema: M.fontesDasMarcas() },
);
for (const a of ANUNCIANTES) {
  const c = `anunciantes/${a.slug}/`,
    titulo = `${a.marca}: ${a.chamada.replace(/\.$/, '')} | Spin Deck`,
    curto = titulo.length > 68 ? `${a.marca}: comercial de humor | Spin Deck` : titulo;
  grava(c, {
    titulo: curto,
    descricao: a.descricao,
    tema: M.temaMarca(a),
    estilo: 'paginas-anuncio',
    classe: 'p-anuncio',
    js: 'anuncio',
    miolo: () => M.anunciante(a),
    ld: [
      web(c, curto, a.descricao, {
        mainEntity: {
          '@type': 'AudioObject',
          name: `Comercial fictício: ${a.marca}`,
          description: a.chamada,
          contentUrl: `${CONFIG.site}comerciais/${a.arquivo}.mp3`,
          encodingFormat: 'audio/mpeg',
          genre: 'Humor',
          inLanguage: 'pt-BR',
          transcript: a.roteiro.map(([q, x]) => `${q}: ${x}`).join(' '),
          creator: org,
        },
      }),
      M.trilha([
        ['Anunciantes', 'anunciantes/'],
        [a.marca, c],
      ]),
    ],
  });
}
indice(
  'blog/',
  'Blog de música e humor | Spin Deck',
  'Curiosidades de música com fonte e sem compostura: Elvis censurado, BPM da faxina, letra errada, bossa nova e trilha para dirigir à noite.',
  M.blogIndice,
  { nome: 'Blog' },
);
for (const p of POSTS) {
  const c = `blog/${p.slug}/`,
    e = ESTACOES.find((x) => x.id === p.radio);
  grava(c, {
    titulo: p.titulo.length > 62 ? `${p.tituloCurto} | Spin Deck` : p.titulo,
    descricao: p.descricao,
    classe: 'p-post',
    tipo: 'article',
    miolo: () => M.post(p),
    ld: [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: p.titulo,
        description: p.descricao,
        datePublished: p.data,
        dateModified: p.revisado || p.data,
        inLanguage: 'pt-BR',
        image: `${CONFIG.site}${c}capa.jpg`,
        mainEntityOfPage: CONFIG.site + c,
        author: org,
        publisher: org,
        citation: p.fontes.map(([, u]) => u),
      },
      M.trilha([
        ['Blog', 'blog/'],
        [p.tituloCurto, c],
      ]),
    ],
  });
}
indice(
  'teste/',
  'Teste: qual rádio é você? | Spin Deck',
  'Oito perguntas para descobrir se você é lo-fi, rock, jazz, rap ou um caso de Rádio Naftalina. Faça o teste e compartilhe o resultado.',
  M.teste,
  { nome: 'Teste', js: 'teste', classe: 'p-teste' },
);
for (const e of ESTACOES) {
  const c = `teste/${e.slug}/`;
  /* páginas feitas para compartilhar: no Google, quem aparece é o teste */
  grava(c, {
    titulo: `Eu sou ${M.nome(e.id)}. Qual rádio é você?`,
    descricao: `${RESULTADOS[e.id].frase} Faça o teste da Spin Deck e descubra qual das oito rádios combina com você.`,
    tema: M.temaRadio(e),
    estilo: 'paginas-radio',
    classe: 'p-resultado',
    js: 'resultado',
    indexar: false,
    miolo: () => M.resultado(e),
  });
}
indice(
  'ranking/',
  'Ranking de músicas das rádios Spin Deck',
  'As dez músicas escolhidas pela redação da Spin Deck e as cinco de cada rádio, do jazz ao rap, com comentários dos locutores.',
  M.ranking,
  { nome: 'Ranking', js: 'filtro', tema: M.fontesDasRadios() },
);

writeFileSync(
  new URL('sitemap.xml', raiz),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', ...mapa].map((c) => `<url><loc>${CONFIG.site}${c}</loc><lastmod>${CONFIG.atualizado}</lastmod></url>`).join('\n')}\n</urlset>\n`,
);
console.log(`${mapa.length + ESTACOES.length} páginas geradas`);
