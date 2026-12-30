/* Desenha a imagem de compartilhamento (capa.jpg, 1200×630) de cada página. Rode depois de gera-paginas.mjs.
   Precisa do Playwright instalado na máquina: PLAYWRIGHT=/caminho/playwright node ferramentas/gera-capas.mjs [pasta] */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { ESTACOES, retrato, cenaMarca, coresDaCapa, legivel } from '../paginas/arte.mjs';
import { cenario } from '../paginas/cenarios.mjs';
import { desenho } from '../paginas/blog/desenhos.mjs';
import { TEMA_MARCA, TEMA_RADIO, linkFontes } from '../paginas/temas.mjs';
import { ANUNCIANTES } from '../js/dados/anunciantes.js';
import { POSTS } from '../paginas/blog/index.mjs';
import { RESULTADOS } from '../paginas/teste.mjs';
import { esc, nome } from '../paginas/modelos.mjs';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright');
const raiz = fileURLToPath(new URL('../', import.meta.url)),
  so = process.argv[2] || '';
const icone = readFileSync(`${raiz}icones/icone.svg`, 'utf8');
const marca = `<div class="m">${icone}<b>Spin Deck<i>.</i></b></div>`;
/* metade cor e nome, metade desenho; `t` é o tema (cores e letra) */
const capa = (t, sobre, titulo, sub, arte) =>
  `<div class="c" style="background:${t.bg};color:${t.ink}"><div class="t"><p class="s">${esc(sobre)}</p><h1 style="color:${t.titulo || t.ink};${t.fonte ? `font-family:'${t.fonte}';font-weight:${t.peso};letter-spacing:0;line-height:1.02` : ''}">${esc(titulo)}</h1><p>${esc(sub)}</p></div><div class="a">${arte}</div>${marca}</div>`;
const CLARO = { bg: '#e5e6f3', ink: '#111216' };
const mosaico = (xs) => `<div class="g">${xs.map((x) => `<span>${x}</span>`).join('')}</div>`;
const rostos = mosaico(ESTACOES.map(retrato)).replace('class="g"', 'class="g r"');

const capas = {
  'radios/': capa(
    CLARO,
    'As rádios',
    'Oito rádios, nenhum juízo.',
    'Do lo-fi aos anos 60',
    mosaico(ESTACOES.map(cenario)),
  ),
  'anunciantes/': capa(
    CLARO,
    'Os anunciantes',
    'Desculpe por eles.',
    '24 comerciais de empresas que não existem',
    mosaico(ANUNCIANTES.filter((_, i) => i % 3 === 0).map((a) => cenaMarca(a, 0.7))),
  ),
  'ranking/': capa(
    CLARO,
    'O ranking',
    'As dez mais. Por decreto.',
    'Uma seleção discutida aos gritos',
    rostos,
  ),
  'teste/': capa(CLARO, 'O teste', 'Qual rádio é você?', 'Oito perguntas, nenhum rigor científico', rostos),
  'blog/': capa(
    CLARO,
    'O blog',
    'Fatos reais, colunistas não.',
    'Curiosidades de música, com fonte',
    desenho(POSTS[0].slug),
  ),
};
for (const e of ESTACOES) {
  const t = TEMA_RADIO[e.id];
  capas[`radios/${e.slug}/`] = capa(t, `${e.f} FM`, nome(e.id), e.slogan, cenario(e));
  capas[`teste/${e.slug}/`] = capa(t, 'Eu sou', nome(e.id), RESULTADOS[e.id].frase, retrato(e));
}
for (const p of POSTS) {
  const e = ESTACOES.find((x) => x.id === p.radio),
    { bg, ink } = TEMA_RADIO[p.radio];
  capas[`blog/${p.slug}/`] = capa({ bg, ink }, `Por ${e.host}`, p.tituloCurto, '', desenho(p.slug));
}
for (const a of ANUNCIANTES) {
  const [daCapa, titulo] = coresDaCapa(a.arquivo),
    bg = TEMA_MARCA[a.slug].bg || daCapa;
  capas[`anunciantes/${a.slug}/`] = capa(
    { ...TEMA_MARCA[a.slug], bg, titulo, ink: legivel(bg, titulo) },
    'Anunciante fictício',
    a.marca,
    a.chamada,
    cenaMarca(a, 0.7),
  );
}
const css = `*{margin:0;box-sizing:border-box}svg{display:block;width:100%;height:100%}.c{position:relative;width:1200px;height:630px;overflow:hidden;font-family:'Plus Jakarta Sans'}
.t{position:absolute;left:60px;top:50px;bottom:120px;width:510px;display:flex;flex-direction:column;justify-content:center}h1{font-size:92px;line-height:.98;letter-spacing:-.05em;font-weight:800;text-wrap:balance}.t p{font-size:30px;line-height:1.3;letter-spacing:-.02em;margin-top:20px;font-weight:600;text-wrap:balance}.t .s{margin:0 0 14px;font-size:26px;font-weight:700}
.a{position:absolute;inset:0 0 0 auto;width:590px;overflow:hidden}.g{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(4,1fr);height:100%}.g span{overflow:hidden;min-height:0}.r svg{height:auto;margin-top:-16%}
.m{position:absolute;left:60px;bottom:42px;display:flex;align-items:center;gap:14px;font-size:32px;letter-spacing:-.045em}.m svg{width:52px;height:52px}.m b{font-weight:800}.m i{color:#e98325;font-style:normal}`;
const FONTES = linkFontes([...Object.values(TEMA_RADIO), ...Object.values(TEMA_MARCA)]).replace(
  /&/g,
  '&amp;',
);

const nav = await chromium.launch({ args: ['--no-sandbox'] });
const fila = Object.entries(capas).filter(([c]) => c.startsWith(so));
await Promise.all(
  [0, 1, 2, 3].map(async () => {
    const p = await nav.newPage({ viewport: { width: 1200, height: 630 }, ignoreHTTPSErrors: true });
    await p.setContent(
      `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800&display=swap"><link rel="stylesheet" href="${FONTES}"><style>${css}</style><div id="x"></div>`,
      { waitUntil: 'networkidle' },
    );
    for (let i; (i = fila.shift());) {
      await p.evaluate(async (h) => {
        const x = document.querySelector('#x');
        x.innerHTML = h;
        const h1 = x.querySelector('h1');
        await document.fonts.load(`${h1.style.fontWeight || 800} 40px ${getComputedStyle(h1).fontFamily}`);
        await document.fonts.ready;
        const t = h1;
        for (
          let n = 104;
          n > 48 &&
          (t.scrollWidth > t.clientWidth || t.parentElement.scrollHeight > t.parentElement.clientHeight);
          n -= 4
        )
          t.style.fontSize = `${n}px`;
      }, i[1]);
      await p.screenshot({ path: `${raiz}${i[0]}capa.jpg`, type: 'jpeg', quality: 82 });
    }
  }),
);
await nav.close();
console.log(`${Object.keys(capas).length} capas`);
