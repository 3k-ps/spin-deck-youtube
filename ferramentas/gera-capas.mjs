/* Desenha a imagem de compartilhamento (capa.jpg, 1200×630) de cada página. Rode depois de gera-paginas.mjs.
   Precisa do Playwright instalado na máquina: PLAYWRIGHT=/caminho/playwright node ferramentas/gera-capas.mjs [pasta] */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { ESTACOES, logo, cena, retrato, capa, coresDaCapa, legivel } from '../paginas/arte.mjs';
import { ANUNCIANTES } from '../js/dados/anunciantes.js';
import { POSTS } from '../paginas/blog/index.mjs';
import { RESULTADOS } from '../paginas/teste.mjs';
import { esc, nome } from '../paginas/modelos.mjs';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright');
const raiz = fileURLToPath(new URL('../', import.meta.url)),
  so = process.argv[2] || '';
const icone = readFileSync(`${raiz}icones/icone.svg`, 'utf8');
const marca = `<div class="m">${icone}<b>Spin Deck<i>.</i></b></div>`;
const claro = (e, sobre, titulo, sub, arte) =>
  `<div class="c">${e ? `<div class="f">${cena(e)}</div>` : ''}<div class="t"><p class="s">${esc(sobre)}</p><h1>${esc(titulo)}</h1><p>${esc(sub)}</p></div>${arte}${marca}</div>`;
const bola = (svg) => `<div class="b">${svg}</div>`;
const roda = `<div class="r">${ESTACOES.map((e) => `<span>${logo(e)}</span>`).join('')}</div>`;

const capas = {
  'radios/': claro(
    null,
    'As rádios',
    'Oito rádios, nenhum juízo.',
    'Lo-fi, MPB, rock, eletrônica, rap, soul, jazz e anos 60',
    roda,
  ),
  'anunciantes/': claro(
    null,
    'Os anunciantes',
    'Desculpe por eles.',
    '24 comerciais de empresas que não existem',
    roda,
  ),
  'ranking/': claro(null, 'O ranking', 'As dez mais. Por decreto.', 'Uma seleção discutida aos gritos', roda),
  'teste/': claro(null, 'O teste', 'Qual rádio é você?', 'Oito perguntas, nenhum rigor científico', roda),
  'blog/': claro(null, 'O blog', 'Fatos reais, colunistas não.', 'Curiosidades de música, com fonte', roda),
};
for (const e of ESTACOES) {
  capas[`radios/${e.slug}/`] = claro(e, `${e.f} FM`, nome(e.id), e.slogan, bola(logo(e)));
  capas[`teste/${e.slug}/`] = claro(e, 'Eu sou', nome(e.id), RESULTADOS[e.id].frase, bola(logo(e)));
}
for (const p of POSTS) {
  const e = ESTACOES.find((x) => x.id === p.radio);
  capas[`blog/${p.slug}/`] = claro(e, `Por ${e.host}`, p.tituloCurto, '', bola(retrato(e)));
}
for (const a of ANUNCIANTES) {
  const [f, t] = coresDaCapa(a.arquivo);
  capas[`anunciantes/${a.slug}/`] =
    `<div class="c" style="background:${f};color:${legivel(f, t)}"><div class="t"><p class="s">Anunciante fictício</p><h1 style="color:${t}">${esc(a.marca)}</h1><p>${esc(a.chamada)}</p></div><div class="cd">${capa(a.arquivo)}</div></div>`;
}
const css = `*{margin:0;box-sizing:border-box}svg{display:block;width:100%;height:100%}.c{position:relative;width:1200px;height:630px;overflow:hidden;background:#e5e6f3;color:#111216;font-family:'Plus Jakarta Sans'}
.f{position:absolute;inset:0 0 0 34%}.f:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#e5e6f3 3%,#e5e6f3a6 40%,#e5e6f300)}.t{position:absolute;left:72px;top:64px;bottom:110px;width:640px;display:flex;flex-direction:column;justify-content:center}h1{font-size:88px;line-height:.98;letter-spacing:-.05em;font-weight:800;text-wrap:balance}.t p{font-size:32px;line-height:1.3;letter-spacing:-.02em;margin-top:22px;font-weight:500;text-wrap:balance}.t .s{margin:0 0 14px;font-weight:700;opacity:.75}
.m{position:absolute;left:72px;bottom:44px;display:flex;align-items:center;gap:14px;font-size:32px;letter-spacing:-.045em}.m svg{width:52px;height:52px}.m b{font-weight:800}.m i{color:#e98325;font-style:normal}
.b,.cd{position:absolute;right:76px;top:125px;width:380px;height:380px;overflow:hidden}.b{border-radius:50%;box-shadow:0 0 0 12px #fff,0 40px 60px -26px #23264a99}.cd{transform:rotate(4deg);border-radius:8px 14px 14px 8px;box-shadow:0 0 0 1px #ffffff33,0 40px 60px -20px #0009}
.r{position:absolute;right:56px;top:75px;width:410px;display:grid;grid-template-columns:repeat(2,1fr);gap:18px 30px;transform:rotate(-8deg) scale(1.05)}.r span{width:150px;height:150px;border-radius:50%;overflow:hidden;box-shadow:0 0 0 6px #fff,0 18px 30px -14px #23264a99}.r span:nth-child(even){translate:0 40px}.r{top:-30px}`;

const nav = await chromium.launch({ args: ['--no-sandbox'] });
const fila = Object.entries(capas).filter(([c]) => c.startsWith(so));
await Promise.all(
  [0, 1, 2, 3].map(async () => {
    const p = await nav.newPage({ viewport: { width: 1200, height: 630 }, ignoreHTTPSErrors: true });
    await p.setContent(
      `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800&display=swap"><style>${css}</style><div id="x"></div>`,
      { waitUntil: 'networkidle' },
    );
    for (let i; (i = fila.shift());) {
      await p.evaluate(async (h) => {
        const x = document.querySelector('#x');
        x.innerHTML = h;
        await document.fonts.ready;
        const t = x.querySelector('h1');
        for (
          let n = 88;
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
