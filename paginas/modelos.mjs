/* Modelos em HTML. Cada função devolve o miolo de uma página; `pagina` põe cabeça, menu e rodapé. */
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { CONFIG } from './config.mjs';
import {
  ESTACOES,
  FAIXAS,
  RECADOS,
  logo,
  cenaMarca,
  retrato,
  coresDaCapa,
  legivel,
  contraste,
} from './arte.mjs';
import { TEMA_MARCA, TEMA_RADIO, linkFontes } from './temas.mjs';
import { cenario } from './cenarios.mjs';
import { desenho } from './blog/desenhos.mjs';
import { RADIOS } from './radios.mjs';
import { ANUNCIANTES } from '../js/dados/anunciantes.js';
import { POSTS } from './blog/index.mjs';
import { PERGUNTAS, RESULTADOS } from './teste.mjs';
import { RANKING } from './ranking.mjs';

export const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const lista = (xs, f) => xs.map(f).join('');
const estacao = (id) => ESTACOES.find((e) => e.id === id);
const slug = (id) => estacao(id).slug;
/* nomes das rádios em caixa de título, para frases corridas */
const NOMES = {
  boleto: 'Boleto Beats',
  gratiluz: 'Gratiluz FM',
  tetano: 'Rádio Tétano',
  marginal: 'Marginal FM',
  corre: 'Corre FM',
  suvaco: 'Suvaco Soul',
  couvert: 'Couvert FM',
  naftalina: 'Rádio Naftalina',
};
export const nome = (id) => NOMES[id];
const NO_SINTONIA = [...ESTACOES].sort((a, b) => a.f - b.f);
const dataBR = (d) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
const minutos = (p) => Math.max(1, Math.round(p.corpo.replace(/<[^>]+>/g, ' ').split(/\s+/).length / 200));

const ICO = {
  tocar: '<path d="M7 4.5v15l12.500-7.500z" fill="currentColor" stroke="none"/>',
  seta: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  estilo:
    '<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>',
  humor: '<circle cx="12" cy="12" r="9"/><path d="M8.500 14.500c2 2 5 2 7 0M9 9.500v.5M15 9.500v.5"/>',
  hora: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>',
  povo: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 5a3.500 3.500 0 0 1 0 6.500M18 14.500c2 .8 3.500 2.500 3.500 5.500"/>',
  sede: '<path d="M12 21c4-5 7-8 7-11.500a7 7 0 0 0-14 0C5 13 8 16 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
  bula: '<path d="M12 4l9 16H3zM12 10v4.500M12 17v.3"/>',
};
const ico = (n) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICO[n]}</svg>`;
const ouvir = (r, id, texto = 'Ouvir agora') =>
  `<a class="bt escuro" href="${r}?radio=${slug(id)}">${ico('tocar')}<span>${texto}</span></a>`;
const migalhas = (r, itens) =>
  `<nav class="migalhas" aria-label="Você está em"><ol><li><a href="${r}">Início</a></li>${lista(itens, ([t, h]) => (h ? `<li><a href="${r}${h}">${esc(t)}</a></li>` : `<li aria-current="page">${esc(t)}</li>`))}</ol></nav>`;
const disco = (e) => `<span class="lp" style="--c:${e.cor}"><span>${logo(e)}</span></span>`;
/* onde o contraste é justo, o texto secundário usa a cor cheia */
const apoio = (bg, ink) => (contraste(bg, ink) < 7.5 ? ';--mute:var(--ink);--texto:var(--ink)' : '');
const varsRadio = (id) => {
  const t = TEMA_RADIO[id];
  return `--bg:${t.bg};--ink:${t.ink};--a:${t.a};--at:${t.at};--papel:${t.papel};--pt:${t.pt};--nf:'${t.fonte}';--np:${t.peso};--k:${t.k}${apoio(t.bg, t.ink)}`;
};
/* a letra da própria página vem inteira; a das marcas citadas, só com os caracteres dos nomes */
const vizinhas = (as) =>
  linkFontes(
    as.map((a) => TEMA_MARCA[a.slug]),
    as.map((a) => a.marca).join(''),
  );
export const temaRadio = (e, comMarcas) => ({
  bg: TEMA_RADIO[e.id].bg,
  vars: varsRadio(e.id),
  fontes: [
    linkFontes([TEMA_RADIO[e.id]]),
    ...(comMarcas ? [vizinhas(ANUNCIANTES.filter((a) => a.radio === e.id))] : []),
  ],
});
export const temaMarca = (a) => ({
  bg: TEMA_MARCA[a.slug].bg || coresDaCapa(a.arquivo)[0],
  vars: varsMarca(a),
  fontes: [
    linkFontes([TEMA_MARCA[a.slug]]),
    vizinhas(ANUNCIANTES.filter((x) => x.radio === a.radio && x !== a)),
  ],
});
export const fontesDasRadios = () => ({
  fontes: [linkFontes(Object.values(TEMA_RADIO), Object.values(NOMES).join(''))],
});
export const fontesDasMarcas = () => ({
  fontes: [linkFontes(Object.values(TEMA_MARCA), ANUNCIANTES.map((a) => a.marca).join(''))],
});
/* anúncio em miniatura: a cena da marca, nas cores e na letra dela */
const varsMarca = (a) => {
  const T = TEMA_MARCA[a.slug],
    [capa, t] = coresDaCapa(a.arquivo),
    f = T.bg || capa;
  return `--bg:${f};--t:${t};--ink:${legivel(f, t)};--nf:'${T.fonte}';--np:${T.peso};--k:${T.k}${apoio(f, legivel(f, t))}`;
};
const cartaz = (r, a, nivel = 'h3') =>
  `<li data-radio="${a.radio}" style="${varsMarca(a)}"><a href="${r}anunciantes/${a.slug}/"><span class="tela">${cenaMarca(a, 0.7)}</span><span class="diz"><${nivel} class="nome">${esc(a.marca)}</${nivel}><small>${esc(a.ramo)}</small></span></a></li>`;
const cartaoPost = (r, p, nivel = 'h3') => {
  const e = estacao(p.radio);
  return `<li style="${varsRadio(p.radio)}"><a class="post" href="${r}blog/${p.slug}/"><span class="tela">${desenho(p.slug)}</span><span class="diz"><small>${esc(p.selo)}</small><${nivel}>${esc(p.tituloCurto)}</${nivel}><span class="res">${esc(p.resumo)}</span><small class="quem"><span class="avatar">${retrato(e)}</span>${esc(e.host)}, ${minutos(p)} min</small></span></a></li>`;
};
/* a régua de sintonia: as oito rádios na ordem da frequência */
const sintonia = (r, atual, base = 'radios/') =>
  `<nav class="dial" aria-label="Todas as rádios"><ul>${lista(NO_SINTONIA, (e) => `<li><a href="${r}${base}${slug(e.id)}/"${e.id === atual ? ' aria-current="page"' : ''} style="--c:${e.cor}"><span class="avatar">${logo(e)}</span><b class="dot">${e.f}</b><span class="so-leitor">${nome(e.id)}</span></a></li>`)}</ul></nav>`;

const MENU = [
  ['radios/', 'Rádios'],
  ['anunciantes/', 'Anunciantes'],
  ['ranking/', 'Ranking'],
  ['teste/', 'Teste'],
  ['blog/', 'Blog'],
];

/* muda sozinha quando um estilo ou script muda, para o navegador não juntar página nova com estilo velho */
const pasta = (d) =>
  readdirSync(new URL(`../${d}/`, import.meta.url))
    .filter((f) => /\.(css|js)$/.test(f))
    .sort();
const versao = `?v=${['css', 'js/paginas']
  .flatMap((d) => pasta(d).map((f) => readFileSync(new URL(`../${d}/${f}`, import.meta.url))))
  .reduce((h, b) => h.update(b), createHash('sha1'))
  .digest('hex')
  .slice(0, 8)}`;

/* ---------- moldura ---------- */
export function pagina({
  r,
  caminho,
  titulo,
  descricao,
  miolo,
  classe = '',
  tema,
  estilo = 'paginas',
  ld = [],
  js,
  tipo = 'website',
  indexar = true,
  canonica = caminho,
}) {
  const url = CONFIG.site + canonica,
    noindex = !CONFIG.indexar || !indexar;
  const secao = caminho.split('/')[0] + '/';
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="${tema?.bg || '#E5E6F3'}">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descricao)}">
<link rel="canonical" href="${url}">${noindex ? '\n<meta name="robots" content="noindex">' : ''}
<meta property="og:type" content="${tipo}"><meta property="og:site_name" content="${CONFIG.nome}"><meta property="og:locale" content="pt_BR">
<meta property="og:title" content="${esc(titulo)}"><meta property="og:description" content="${esc(descricao)}"><meta property="og:url" content="${CONFIG.site + caminho}">
<meta property="og:image" content="${CONFIG.site + caminho}capa.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="${r}icones/icone.svg"><link rel="icon" type="image/png" sizes="48x48" href="${r}icones/icone-48.png"><link rel="apple-touch-icon" href="${r}icones/icone-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Doto:wght@900&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,500&display=swap">
${lista(
  tema?.fontes || [],
  (f) => `<link rel="stylesheet" href="${esc(f)}">
`,
)}<link rel="stylesheet" href="${r}css/base.css${versao}"><link rel="stylesheet" href="${r}css/paginas.css${versao}">${estilo === 'paginas' ? '' : `<link rel="stylesheet" href="${r}css/${estilo}.css${versao}">`}
${lista(ld, (x) => `<script type="application/ld+json">${JSON.stringify(x).replace(/</g, '\\u003c')}</script>\n`)}</head>
<body class="pg ${tema?.vars ? 'tema ' : ''}${classe}"${tema?.vars ? ` style="${tema.vars}"` : ''}>
<a class="pula" href="#conteudo">Pular para o conteúdo</a>
<header class="topo"><a class="marca" href="${r}" aria-label="Spin Deck, página inicial"><img src="${r}icones/icone.svg" width="42" height="42" alt=""><span>Spin Deck<i></i></span></a>
<nav aria-label="Principal"><ul>${lista(MENU, ([h, t]) => `<li><a href="${r}${h}"${h === secao ? ' aria-current="true"' : ''}>${t}</a></li>`)}</ul></nav>
<a class="bt escuro ouve" href="${r}">${ico('tocar')}<span>Ouvir</span></a></header>
<main id="conteudo">
${miolo}
</main>
<footer class="rodape"><div class="rtopo"><a class="marca" href="${r}"><img src="${r}icones/icone.svg" width="34" height="34" alt=""><span>Spin Deck<i></i></span></a><p>Rádios de mentira,<br>músicas de verdade.</p></div>
<nav class="rmenu" aria-label="Rodapé"><div class="largo"><h2>Rádios</h2><ul>${lista(ESTACOES, (e) => `<li><a href="${r}radios/${slug(e.id)}/"><i style="background:${e.cor}"></i>${nome(e.id)}</a></li>`)}</ul></div>
<div><h2>Explorar</h2><ul>${lista(MENU.slice(1), ([h, t]) => `<li><a href="${r}${h}">${t === 'Teste' ? 'Qual rádio é você?' : t}</a></li>`)}</ul></div>
<div><h2>Spin Deck</h2><ul><li><a href="${r}">Ouvir a rádio</a></li><li><a href="${r}radios/">Todas as rádios</a></li></ul></div></nav>
<p class="rfim">Spin Deck, 2026. Rádios, locutores, anunciantes e ouvintes são fictícios. As músicas são de verdade e tocam pelo YouTube.</p></footer>
${js ? `<script type="module" src="${r}js/paginas/${js}.js${versao}"></script>\n` : ''}</body>
</html>
`;
}
export const trilha = (itens) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Início', ''], ...itens].map(([t, h], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: t,
    item: CONFIG.site + h,
  })),
});

/* ---------- rádios ---------- */
/* o objeto de cada rádio: a grade e a ficha técnica contadas do jeito da casa */
const OBJETO = {
  boleto: (
    e,
    g,
    F,
  ) => `<div class="boleto"><div class="b-topo"><b>Boleto Beats</b><b>092-1</b><span class="b-num">09210.23005 12190.047001 33070.120019 1 0000</span></div>
<dl class="b-campos"><div class="b2"><dt>Local de pagamento</dt><dd>${esc(F.sede)}</dd></div><div><dt>Vencimento</dt><dd class="forte">Hoje, às 19h</dd></div>
<div class="b2"><dt>Pagador</dt><dd>${esc(F.publico)}</dd></div><div><dt>Espécie</dt><dd>${esc(F.estilos.join(', '))}</dd></div>
<div class="b2"><dt>Melhor horário para compensar</dt><dd>${esc(F.hora)}</dd></div><div><dt>Humor do caixa</dt><dd>${esc(e.mood)}</dd></div></dl>
<h3 class="b-inst">Instruções ao ouvinte</h3><ol class="b-grade">${lista(g, ([h, n, x]) => `<li><b>${h}</b><div><h4>${esc(n)}</h4><p>${esc(x)}</p></div></li>`)}</ol>
<p class="b-aviso">${esc(F.bula)}</p><div class="barras" aria-hidden="true"></div></div>`,
  gratiluz: (
    e,
    g,
    F,
  ) => `<ol class="cartas">${lista(g, ([h, n, x], i) => `<li><span class="c-num">${['I', 'II', 'III', 'IV'][i]}</span>${CARTAS[i]}<b>${h}</b><h3>${esc(n)}</h3><p>${esc(x)}</p></li>`)}</ol>
<dl class="leitura"><div><dt>O seu momento</dt><dd>${esc(F.hora)}</dd></div><div><dt>A sua casa</dt><dd>${esc(F.sede)}</dd></div><div><dt>A sua gente</dt><dd>${esc(F.publico)}</dd></div><div><dt>O seu alerta</dt><dd>${esc(F.bula)}</dd></div></dl>`,
  tetano: (
    e,
    g,
    F,
  ) => `<div class="mural"><ol class="lambe">${lista(g, ([h, n, x]) => `<li><b>${h}</b><h3>${esc(n)}</h3><p>${esc(x)}</p></li>`)}</ol>
<dl class="fitas"><div><dt>Onde</dt><dd>${esc(F.sede)}</dd></div><div><dt>Quando</dt><dd>${esc(F.hora)}</dd></div><div><dt>Quem vai</dt><dd>${esc(F.publico)}</dd></div><div><dt>Cuidado</dt><dd>${esc(F.bula)}</dd></div></dl></div>`,
  marginal: (
    e,
    g,
    F,
  ) => `<div class="pista"><ol>${lista(g, ([h, n, x]) => `<li><div class="placa"><b>${h}</b><h3>${esc(n)}</h3>${ico('seta')}</div><p>${esc(x)}</p></li>`)}</ol></div>
<dl class="pedagio"><div><dt>Praça</dt><dd>${esc(F.sede)}</dd></div><div><dt>Horário</dt><dd>${esc(F.hora)}</dd></div><div><dt>Fluxo</dt><dd>${esc(F.publico)}</dd></div><div><dt>Atenção</dt><dd>${esc(F.bula)}</dd></div></dl>`,
  corre: (
    e,
    g,
    F,
  ) => `<div class="planilha"><div class="p-barra" aria-hidden="true"><span>fx</span><i>=SE(dinheiro&gt;0;"dormir";"correr")</i></div><table><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th></tr></thead><tbody>
<tr class="p-cab"><th>1</th><td>Hora</td><td>Programa</td><td>Observação</td><td>Pago</td></tr>
${lista(g, ([h, n, x], i) => `<tr><th>${i + 2}</th><td><b>${h}</b></td><td><h3>${esc(n)}</h3></td><td>${esc(x)}</td><td class="p-erro">${['#REF!', 'mês que vem', '#VALOR!', '0,00'][i]}</td></tr>`)}
${lista(
  [
    ['Sede', F.sede],
    ['Equipe', F.publico],
    ['Pico', F.hora],
    ['Risco', F.bula],
  ],
  ([k, v], i) => `<tr class="p-ficha"><th>${i + 6}</th><td>${k}</td><td colspan="3">${esc(v)}</td></tr>`,
)}</tbody></table><div class="p-abas" aria-hidden="true"><span>Grade</span><span>Dívidas</span><span>Sonhos (oculta)</span></div></div>`,
  suvaco: (
    e,
    g,
    F,
  ) => `<ol class="arcos">${lista(g, ([h, n, x], i) => `<li style="--n:${i}"><b>${h}</b><h3>${esc(n)}</h3><p>${esc(x)}</p></li>`)}</ol>
<dl class="convite"><div><dt>Local</dt><dd>${esc(F.sede)}</dd></div><div><dt>Hora</dt><dd>${esc(F.hora)}</dd></div><div><dt>Confirmados</dt><dd>${esc(F.publico)}</dd></div><div><dt>Traje</dt><dd>${esc(F.bula)}</dd></div></dl>`,
  couvert: (
    e,
    g,
    F,
  ) => `<div class="carta"><p class="ca-topo">${esc(F.sede)}</p><h3 class="ca-tit">Sugestões da casa</h3><ol>${lista(g, ([h, n, x]) => `<li><h4><span>${esc(n)}</span><i></i><b>${h}</b></h4><p>${esc(x)}</p></li>`)}</ol>
<h3 class="ca-tit">Observações do maître</h3><p>${esc(F.hora)}</p><p>${esc(F.publico)}</p><p>${esc(F.bula)}</p><p class="ca-fim"><span>Couvert artístico</span><i></i><b>já incluso</b></p></div>`,
  naftalina: (
    e,
    g,
    F,
  ) => `<div class="jornal"><header><p>Edição da tarde</p><h3>O Mofo Ilustrado</h3><p>Ano 1938, número 1</p></header><div class="j-corpo"><div class="j-foto"><span>${retrato(e)}</span><p>O Comendador, instantes antes ou depois.</p></div>
<div class="j-lista"><h4>Programma dos bailes</h4><ol>${lista(g, ([h, n, x]) => `<li><b>${h}</b><div><h5>${esc(n)}</h5><p>${esc(x)}</p></div></li>`)}</ol></div>
<div class="j-class"><h4>Classificados</h4><p><b>Procura-se.</b> ${esc(F.publico)}</p><p><b>Aluga-se.</b> ${esc(F.sede)}</p><p><b>Hora do baile.</b> ${esc(F.hora)}</p><p><b>Aviso da Saúde.</b> ${esc(F.bula)}</p></div></div></div>`,
};
const TITULO_OBJETO = {
  boleto: 'A grade, com código de barras',
  gratiluz: 'As cartas do seu dia',
  tetano: 'Hoje tem. Se tiver luz.',
  marginal: 'Próximas saídas',
  corre: 'Grade_final_v7_agora_vai',
  suvaco: 'O baile, hora por hora',
  couvert: 'Queira ver o cardápio',
  naftalina: 'Saiu no jornal',
};
const raios = (n, r1, r2) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2,
      f = (r) => `${(100 + Math.cos(a) * r).toFixed(1)} ${(80 + Math.sin(a) * r).toFixed(1)}`;
    return `M${f(r1)}L${f(r2)}`;
  }).join('');
const CARTAS = [
  `<svg viewBox="0 0 200 150" aria-hidden="true"><path fill="#f0bd4f" d="M0 0h200v150H0z"/><circle cx="100" cy="80" r="34" fill="#fff6e0"/><path stroke="#fff6e0" stroke-width="6" stroke-linecap="round" d="${raios(16, 46, 66)}"/><path fill="#b5622a" d="M0 112q50-22 100 0t100 0v38H0z"/><path fill="none" stroke="#4a2712" stroke-width="4" stroke-linecap="round" d="M86 78q5 5 10 0M106 78q5 5 10 0M94 92q7 6 14 0"/></svg>`,
  `<svg viewBox="0 0 200 150" aria-hidden="true"><path fill="#86b98c" d="M0 0h200v150H0z"/><path fill="#8a4f24" d="M106 12l12 3-14 62-12-3z"/><path fill="#d98f45" d="M96 62c22-4 30 12 22 26 14 14 8 44-24 46-34 0-40-32-20-46-8-14 0-24 22-26z"/><circle cx="96" cy="94" r="12" fill="#4a2712"/><path stroke="#fff6e0" stroke-width="2" d="M108 16L90 116M114 17L97 117"/><path fill="none" stroke="#fff6e0" stroke-width="5" stroke-linecap="round" d="M36 66q14 14 0 28M52 58q20 22 0 44M164 66q-14 14 0 28M148 58q-20 22 0 44"/></svg>`,
  `<svg viewBox="0 0 200 150" aria-hidden="true"><path fill="#b5622a" d="M0 0h200v150H0z"/><circle cx="100" cy="96" r="46" fill="#f0bd4f"/><path fill="#2f8791" d="M0 98h200v52H0z"/><path stroke="#f0bd4f" stroke-width="5" stroke-linecap="round" d="M66 110h68M78 122h44M88 134h24"/><path fill="none" stroke="#fff6e0" stroke-width="6" d="M20 150V74M60 150V74M140 150V74M180 150V74M0 74h200"/></svg>`,
  `<svg viewBox="0 0 200 150" aria-hidden="true"><path fill="#2f5560" d="M0 0h200v150H0z"/><path fill="#fff6e0" d="M118 26a50 50 0 1 0 20 82 42 42 0 1 1-20-82z"/><path fill="none" stroke="#4a2712" stroke-width="4" stroke-linecap="round" d="M68 74q6 6 12 0"/><path fill="#f0bd4f" d="M150 34l4 10 10 4-10 4-4 10-4-10-10-4 10-4zM166 88l3 7 7 3-7 3-3 7-3-7-7-3 7-3zM30 30l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></svg>`,
];
export function radio(e) {
  const r = '../../',
    t = RADIOS[e.id],
    conta = {};
  FAIXAS.filter((f) => f.radio === e.id).forEach((f) => {
    conta[f.artista] = (conta[f.artista] || 0) + 1;
  });
  const artistas = Object.entries(conta)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([a]) => a);
  const grade = e.grid.map((g, i) => {
      const [, h, n] = g.match(/^(\S+) (.*)$/);
      return [h, n, t.programas[i]];
    }),
    post = POSTS.find((p) => p.radio === e.id);
  return `<section class="cenario"><div class="janela">${cenario(e)}</div><div class="letreiro">${migalhas(r, [['Rádios', 'radios/'], [nome(e.id)]])}
<h1 class="nome">${nome(e.id)}</h1><p class="slogan">${esc(e.slogan)}</p><p class="linha"><b class="dot">${e.f}</b><span>${esc(e.genre)}</span></p>
<div class="acoes">${ouvir(r, e.id)}<a class="bt" href="#anunciantes">Quem paga a conta</a></div></div></section>
<section class="fala"><span class="rosto">${retrato(e)}</span><div><blockquote class="nome">${esc(t.frase)}</blockquote><h2>${esc(e.host)}</h2><p>${esc(t.locutor)}</p></div></section>
<section class="objeto o-${e.id}"><h2 class="nome">${TITULO_OBJETO[e.id]}</h2>${OBJETO[e.id](e, grade, e.ficha)}</section>
<section class="origem"><div><h2 class="nome">Como tudo começou</h2><p>${esc(t.historia)}</p></div><div><h2 class="nome">O que toca</h2><p>${esc(t.toca)}</p><p class="artistas">${lista(artistas, (a) => `<span>${esc(a)}</span> `)}</p></div></section>
<section id="anunciantes"><h2 class="nome">Quem paga a conta</h2><ul class="cartazes tres">${lista(
    ANUNCIANTES.filter((a) => a.radio === e.id),
    (a) => cartaz(r, a),
  )}</ul></section>
<section class="vozes"><h2 class="nome">Recados na linha</h2><ul>${lista(RECADOS(e).slice(0, 3), ([q, tag, x]) => `<li><p>${esc(x)}</p><small><b>@${esc(q.replace(/^@/, ''))}</b> ${esc(tag)}</small></li>`)}</ul></section>
${post ? `<section class="coluna"><a href="${r}blog/${post.slug}/"><span class="tela">${desenho(post.slug)}</span><span><small>${esc(e.host)} escreveu no blog</small><b class="nome">${esc(post.tituloCurto)}</b></span>${ico('seta')}</a></section>` : ''}
<section class="outras"><h2 class="so-leitor">Mudar de rádio</h2>${sintonia(r, e.id)}</section>`;
}
export const radiosIndice = () => {
  const r = '../';
  return `${migalhas(r, [['Rádios']])}<div class="abertura"><h1>Oito rádios, <span>nenhum juízo.</span></h1><p>Escolha pela música ou pelo tipo de crise.</p></div>
<ul class="radios">${lista(NO_SINTONIA, (e) => {
    const t = TEMA_RADIO[e.id];
    return `<li style="--bg:${t.bg};--ink:${t.ink};--nf:'${t.fonte}';--np:${t.peso};--k:${t.k}"><a href="${slug(e.id)}/"><span class="tela">${cenario(e)}</span><span class="diz"><b class="dot">${e.f}</b><h2 class="nome">${nome(e.id)}</h2><small>${esc(e.genre)}</small><span>${esc(e.slogan)}</span></span></a></li>`;
  })}</ul>
<section class="chamada"><div><h2>Não sabe qual escolher?</h2><p>O teste decide por você. Depois a culpa é dele.</p></div><a class="bt escuro" href="${r}teste/"><span>Qual rádio é você?</span></a></section>`;
};

/* ---------- anunciantes ---------- */
export function anunciante(a) {
  const r = '../../',
    e = estacao(a.radio),
    T = TEMA_MARCA[a.slug],
    outros = ANUNCIANTES.filter((x) => x.radio === a.radio && x !== a),
    s = a.simula;
  const singular = {
    ' latas': ' lata',
    ' taças': ' taça',
    ' colheres': ' colher',
    ' anos': ' ano',
    ' dias': ' dia',
    ' pessoas': ' pessoa',
    ' músicas': ' música',
    ' dentes': ' dente',
    ' visitas': ' visita',
  }[s.sufixo];
  return `${migalhas(r, [['Anunciantes', 'anunciantes/'], [a.marca]])}
<section class="reclame t-${T.topo}"><div class="diz"><p class="ramo">${esc(a.ramo)}</p><h1 class="nome">${esc(a.marca)}</h1><p class="slogan">${esc(a.chamada)}</p>
<div class="acoes"><button class="bt escuro" id="tocar" type="button"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M7 4.5v15l12.500-7.500z"/></svg><span>Ouvir o comercial</span></button><span class="trilho" aria-hidden="true"><i id="andou"></i></span></div>
<audio id="som" preload="none" src="${r}comerciais/${a.arquivo}.mp3"></audio></div>
<div class="palco"><div class="tela">${cenaMarca(a, (s.inicio - s.min) / (s.max - s.min)).replace('<svg ', '<svg id="cena" ')}</div>
<div class="mesa"><label for="regua">${esc(s.pergunta)}</label><output class="nome" id="valor" for="regua"></output><input id="regua" type="range" min="${s.min}" max="${s.max}" step="${s.passo}" value="${s.inicio}"><p id="saida" aria-live="polite"></p></div></div></section>
<script type="application/json" id="simula-dados">${JSON.stringify({ cena: a.slug, prefixo: s.prefixo, sufixo: s.sufixo, singular, respostas: s.respostas }).replace(/</g, '\\u003c')}</script>
<section class="oferta m-${T.objeto}"><div class="papel"${T.carimbo ? ` data-carimbo="${T.carimbo}"` : ''}><header><h2 class="nome">${esc(T.titulo)}</h2><p>${esc(T.nota)}</p></header>
<ul class="planos">${lista(a.planos, ([k, p, v]) => `<li><h3>${esc(k)}</h3><p class="preco">${esc(p)}</p><p class="det">${esc(v)}</p><button class="contratar" type="button">Quero este</button></li>`)}</ul>
<dl class="miudezas">${lista(a.ficha, ([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)}</dl></div></section>
${a.serio ? `<p class="serio">${esc(a.serio)}</p>` : ''}
<section class="vozes"><h2 class="nome">Quem comprou, conta</h2><ul>${lista(a.avaliacoes, ([q, n, x]) => `<li><span class="notas" role="img" aria-label="Nota ${n} de 5">${'<i></i>'.repeat(n)}${'<i class="v"></i>'.repeat(5 - n)}</span><p>${esc(x)}</p><small><b>${esc(q)}</b></small></li>`)}</ul></section>
<section class="sobre"><p class="lead">${esc(a.intro)}</p><details><summary>Ler o comercial</summary><div class="roteiro">${lista(a.roteiro, ([q, x]) => `<p><b>${esc(q)}</b>${esc(x)}</p>`)}</div></details></section>
<section class="onde"><h2 class="so-leitor">Onde este comercial toca</h2><div class="toca-em"><span class="avatar">${logo(e)}</span><p>Toca na <a href="${r}radios/${slug(e.id)}/">${nome(e.id)}</a>, com ${esc(e.host)}.</p>${ouvir(r, e.id, 'Ouvir a rádio')}</div><ul class="cartazes dois">${lista(outros, (x) => cartaz(r, x))}</ul></section>
<p class="letras">${esc(a.letras)} ${esc(a.marca)} é uma marca inventada pela Spin Deck: nada aqui está à venda, e preços, clientes e avaliações são fictícios. Vozes sintéticas. <a href="${r}anunciantes/">Ver os 24 anunciantes</a></p>`;
}
const filtros = (todas) =>
  `<div class="filtros" role="group" aria-label="Filtrar por rádio"><button type="button" data-filtro="" aria-pressed="true">${todas}</button>${lista(ESTACOES, (e) => `<button type="button" data-filtro="${e.id}" aria-pressed="false" style="--c:${e.cor}"><i></i>${nome(e.id)}</button>`)}</div>`;
export const anunciantesIndice = () => {
  const r = '../';
  return `${migalhas(r, [['Anunciantes']])}<div class="abertura"><h1>Nossos anunciantes. <span>Desculpe por eles.</span></h1><p>Vinte e quatro empresas inventadas. Todas têm comercial, nenhuma tem alvará.</p></div>
${filtros('Todos')}<ul class="cartazes todos">${lista(
    ESTACOES.flatMap((e) => ANUNCIANTES.filter((a) => a.radio === e.id)),
    (a) => cartaz(r, a, 'h2'),
  )}</ul>
<p class="letras">Todas as marcas desta página são inventadas. Os comerciais são quadros de humor da Spin Deck, com vozes sintéticas.</p>`;
};

/* ---------- blog ---------- */
export function post(p) {
  const r = '../../',
    e = estacao(p.radio),
    outros = POSTS.filter((x) => x !== p).slice(0, 3);
  return `<article class="artigo"><header style="${varsRadio(p.radio)}"><div class="diz">${migalhas(r, [['Blog', 'blog/'], [p.tituloCurto]])}<h1>${esc(p.titulo)}</h1><div class="autor"><span class="avatar">${retrato(e)}</span><p><b>${esc(e.host)}</b><small>Colunista fictício da ${nome(e.id)} · <time datetime="${p.data}">${dataBR(p.data)}</time> · ${minutos(p)} min</small></p></div></div><div class="tela">${desenho(p.slug)}</div></header>
<div class="prosa" style="--c:${e.cor}">${p.corpo}
<aside class="fontes"><h2>Fontes</h2><p>A piada é nossa. Os fatos, conferidos aqui:</p><ul>${lista(p.fontes, ([t, u]) => `<li><a href="${esc(u)}" rel="noopener" target="_blank">${esc(t)}</a></li>`)}</ul></aside></div></article>
<section class="toca-em faixa-radio" style="${varsRadio(p.radio)}"><span class="avatar">${logo(e)}</span><p>Leia ouvindo a <a href="${r}radios/${slug(e.id)}/">${nome(e.id)}</a>.</p>${ouvir(r, e.id)}</section>
<section><h2>Continue lendo</h2><ul class="posts">${lista(outros, (x) => cartaoPost(r, x))}</ul></section>`;
}
export const blogIndice = () =>
  `${migalhas('../', [['Blog']])}<div class="abertura"><h1>O blog da Spin Deck. <span>Fatos reais, colunistas não.</span></h1></div><ul class="posts capa">${lista(POSTS, (p) => cartaoPost('../', p, 'h2'))}</ul>`;

/* ---------- teste ---------- */
export const teste = () => {
  const r = '../';
  const cores = NO_SINTONIA.map((e) => varsRadio(e.id));
  return `<section class="teste" id="abertura"><div class="fatias" aria-hidden="true">${lista(NO_SINTONIA, (e) => `<span>${retrato(e)}</span>`)}</div><h1>Qual rádio é você?</h1><p>Oito perguntas sobre o seu gosto, o seu sono e a sua situação financeira.</p><button class="bt escuro" id="comecar" type="button"><span>Começar o teste</span></button><p class="miudo">Leva um minuto. Nada do que você responde é guardado.</p><noscript><p>O teste precisa de JavaScript. Você também pode escolher direto uma das rádios abaixo.</p></noscript></section>
<section class="teste" id="quiz" hidden><div class="passo"><span id="passo"></span><button id="voltar" type="button">Voltar</button></div><div class="casas" aria-hidden="true">${'<i></i>'.repeat(PERGUNTAS.length)}</div><h2 id="pergunta" tabindex="-1"></h2><div id="opcoes"></div></section>
<script type="application/json" id="perguntas">${JSON.stringify({ perguntas: PERGUNTAS, cores, slugs: Object.fromEntries(ESTACOES.map((e) => [e.id, slug(e.id)])) }).replace(/</g, '\\u003c')}</script>
<section class="outras"><h2>Os oito resultados possíveis</h2>${sintonia(r, null, 'teste/')}</section>`;
};
export function resultado(e) {
  const r = '../../',
    x = RESULTADOS[e.id],
    par = estacao(x.par);
  return `<section class="cenario final"><div class="janela">${cenario(e)}</div><div class="letreiro"><p class="linha"><span class="se-meu">Resultado do teste: você é</span><span class="se-outro">Tem gente que é</span></p><h1 class="nome">${nome(e.id)}</h1><p class="slogan">${esc(x.frase)}</p>
<div class="acoes">${ouvir(r, e.id, 'Ouvir a minha rádio')}<button class="bt" id="compartilhar" type="button" data-texto="Fiz o teste da Spin Deck e sou ${nome(e.id)}: ${esc(x.frase)} E você?">Compartilhar</button><a class="bt" href="${r}teste/"><span class="se-meu">Refazer o teste</span><span class="se-outro">Fazer o teste</span></a></div></div></section>
<section class="laudo"><p class="lead">${esc(x.texto)}</p><dl><div><dt>Ponto forte</dt><dd>${esc(x.forte)}</dd></div><div><dt>Ponto fraco</dt><dd>${esc(x.fraco)}</dd></div><div><dt>Combina com</dt><dd><a href="${r}teste/${slug(par.id)}/">${nome(par.id)}</a>, para desespero dos vizinhos</dd></div><div><dt>Quem recebe você</dt><dd>${esc(e.host)}, na <a href="${r}radios/${slug(e.id)}/">página da rádio</a></dd></div></dl></section>`;
}

/* ---------- ranking ---------- */
export const ranking = () => {
  const r = '../',
    artista = (id, t) => FAIXAS.find((f) => f.radio === id && f.titulo === t)?.artista || '';
  const item = ([id, t, c], i) => {
    const e = estacao(id);
    return `<li style="${varsRadio(id)}"><b class="pos dot">${i + 1}</b>${disco(e)}<div class="qual"><h2>${esc(t)}</h2><p>${esc(artista(id, t))}</p></div><blockquote><span class="avatar">${retrato(e)}</span><p>${esc(c)} <small>${esc(e.host)}</small></p></blockquote><a class="ir" href="${r}?radio=${slug(id)}" aria-label="Ouvir a ${nome(id)}">${ico('tocar')}</a></li>`;
  };
  return `${migalhas(r, [['Ranking']])}<div class="abertura"><h1>As dez mais. <span>Por decreto.</span></h1><p>A ordem é da nossa redação, discutida aos gritos pelos locutores. Ainda não há votos nem contagem de audiência.</p></div>
<ol class="parada">${lista(RANKING.geral, item)}</ol>
<section><h2>As cinco de cada rádio</h2>${filtros('Todas')}<ul class="tops">${lista(ESTACOES, (e) => `<li data-radio="${e.id}" style="${varsRadio(e.id)}"><h3 class="nome"><a href="${r}radios/${slug(e.id)}/">${nome(e.id)}</a></h3><ol>${lista(RANKING.radios[e.id], (t) => `<li><b>${esc(t)}</b><small>${esc(artista(e.id, t))}</small></li>`)}</ol><span class="canto" aria-hidden="true">${logo(e)}</span></li>`)}</ul></section>
<p class="letras">As músicas citadas fazem parte da programação das rádios. Os comentários são de personagens inventados e não têm ligação com os artistas.</p>`;
};
