/* Modelos em HTML. Cada função devolve o miolo de uma página; `pagina` põe cabeça, menu e rodapé. */
import { CONFIG } from './config.mjs';
import { ESTACOES, FAIXAS, RECADOS, logo, cena, retrato, capa, coresDaCapa, legivel } from './arte.mjs';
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
const cartaoAnuncio = (r, a, nivel = 'h3') => {
  const [f] = coresDaCapa(a.arquivo);
  return `<li data-radio="${a.radio}"><a class="cd" href="${r}anunciantes/${a.slug}/" style="--f:${f}"><span class="caixa">${capa(a.arquivo)}</span><${nivel}>${esc(a.marca)}</${nivel}><p>${esc(a.ramo)}</p></a></li>`;
};
const cartaoPost = (r, p, nivel = 'h3') => {
  const e = estacao(p.radio);
  return `<li><a class="post" href="${r}blog/${p.slug}/" style="--c:${e.cor}"><span class="quadro">${cena(e)}<span class="avatar">${retrato(e)}</span></span><span class="selo">${esc(p.selo)}</span><${nivel}>${esc(p.tituloCurto)}</${nivel}><p>${esc(p.resumo)}</p><small>${esc(e.host)} · ${minutos(p)} min</small></a></li>`;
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

/* ---------- moldura ---------- */
export function pagina({
  r,
  caminho,
  titulo,
  descricao,
  miolo,
  classe = '',
  cor,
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
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#E5E6F3">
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
<link rel="stylesheet" href="${r}css/base.css"><link rel="stylesheet" href="${r}css/paginas.css">
${lista(ld, (x) => `<script type="application/ld+json">${JSON.stringify(x).replace(/</g, '\\u003c')}</script>\n`)}</head>
<body class="pg ${classe}"${cor ? ` style="--c:${cor}"` : ''}>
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
${js ? `<script type="module" src="${r}js/paginas/${js}.js"></script>\n` : ''}</body>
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
export function radio(e) {
  const r = '../../',
    t = RADIOS[e.id],
    anuncios = ANUNCIANTES.filter((a) => a.radio === e.id);
  const conta = {};
  FAIXAS.filter((f) => f.radio === e.id).forEach((f) => {
    conta[f.artista] = (conta[f.artista] || 0) + 1;
  });
  const artistas = Object.entries(conta)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 14)
    .map(([a]) => a);
  const F = e.ficha,
    posts = [...POSTS].sort((a, b) => t.blog.includes(b.slug) - t.blog.includes(a.slug)).slice(0, 3);
  return `${migalhas(r, [['Rádios', 'radios/'], [nome(e.id)]])}
<section class="heroi"><div class="fundo">${cena(e)}</div><div class="dentro"><span class="avatar grande">${logo(e)}</span>
<p class="freq dot" aria-hidden="true">${e.f}</p><h1>${nome(e.id)}</h1><p class="slogan">${esc(e.slogan)}</p><p class="linha">${esc(e.f)} FM · ${esc(e.genre)}</p>
<div class="acoes">${ouvir(r, e.id)}<a class="bt" href="#anunciantes">Ver os anunciantes</a></div></div></section>
${sintonia(r, e.id)}
<section class="duas"><div><h2>Como tudo começou</h2><p class="guia">${esc(t.chamada)}</p></div><div class="prosa">${lista(t.historia, (p) => `<p>${esc(p)}</p>`)}</div></section>
<section class="locutor cartao"><span class="retrato">${retrato(e)}</span><div><p class="miudo">No microfone</p><h2>${esc(e.host)}</h2><p>${esc(t.locutor)}</p><blockquote>“${esc(t.frase)}”</blockquote></div></section>
<section class="duas"><div><h2>O que toca</h2></div><div class="prosa"><p>${esc(t.toca)}</p><h3>Entre os artistas da programação</h3><ul class="etiquetas">${lista(artistas, (a) => `<li>${esc(a)}</li>`)}</ul></div></section>
<section><h2>Grade do dia</h2><ol class="grade">${lista(e.grid, (g, i) => {
    const [, h, n] = g.match(/^(\S+) (.*)$/);
    return `<li><b class="dot">${h}</b><h3>${esc(n)}</h3><p>${esc(t.programas[i])}</p></li>`;
  })}</ol></section>
<section><h2>Ficha técnica</h2><dl class="ficha">${lista(
    [
      ['estilo', 'Estilos', F.estilos.join(', ')],
      ['humor', 'Humor da casa', e.mood],
      ['hora', 'Melhor horário para ouvir', F.hora],
      ['povo', 'Quem escuta, segundo a própria rádio', F.publico],
      ['sede', 'Sede', F.sede],
      ['bula', 'Contraindicações', F.bula],
    ],
    ([i, k, v]) => `<div><dt>${ico(i)}${k}</dt><dd>${esc(v)}</dd></div>`,
  )}</dl></section>
<section id="anunciantes"><h2>Quem paga a conta da ${nome(e.id)}</h2><p class="guia">Três empresas que não existem e insistem em anunciar.</p><ul class="cds tres">${lista(anuncios, (a) => cartaoAnuncio(r, a))}</ul></section>
<section><h2>Recados dos ouvintes</h2><ul class="recados">${lista(RECADOS(e).slice(0, 3), ([q, tag, x]) => `<li><p>${esc(x)}</p><small><b>@${esc(q.replace(/^@/, ''))}</b> ${esc(tag)}</small></li>`)}</ul></section>
<section class="duas"><div><h2>Perguntas frequentes</h2></div><div class="perguntas">${lista([...t.perguntas, ['A rádio existe de verdade?', `A ${nome(e.id)} é uma das oito estações da Spin Deck, uma rádio online de humor. O locutor, os anunciantes e os recados são inventados. As músicas são reais e tocam pelo YouTube, de graça.`]], ([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`)}</div></section>
<section><h2>No blog</h2><ul class="posts">${lista(posts, (p) => cartaoPost(r, p))}</ul></section>
<section class="chamada cartao"><div><h2>Será que você é ${nome(e.id)}?</h2><p>Oito perguntas, nenhum rigor científico.</p></div><a class="bt escuro" href="${r}teste/"><span>Fazer o teste</span></a></section>`;
}
export const radiosIndice = () => {
  const r = '../';
  return `${migalhas(r, [['Rádios']])}<div class="abertura"><h1>Oito rádios, <span>nenhum juízo.</span></h1><p>Cada estação tem um gênero, um locutor com problemas e três anunciantes que não deviam estar soltos. Escolha pela música ou pelo tipo de crise.</p></div>
<ul class="radios">${lista(NO_SINTONIA, (e) => `<li><a href="${slug(e.id)}/" style="--c:${e.cor}"><span class="quadro">${cena(e)}</span><span class="avatar">${logo(e)}</span><b class="dot">${e.f}</b><h2>${nome(e.id)}</h2><p class="genero">${esc(e.genre)}</p><p>${esc(e.slogan)}</p></a></li>`)}</ul>
<section class="chamada cartao"><div><h2>Não sabe qual escolher?</h2><p>O teste decide por você. Depois a culpa é dele.</p></div><a class="bt escuro" href="${r}teste/"><span>Qual rádio é você?</span></a></section>`;
};

/* ---------- anunciantes ---------- */
export function anunciante(a) {
  const r = '../../',
    e = estacao(a.radio),
    [f, t] = coresDaCapa(a.arquivo),
    txt = legivel(f, t),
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
<section class="reclame" style="--f:${f};--t:${t};--x:${txt}"><div><p class="ramo">${esc(a.ramo)}</p><h1>${esc(a.marca)}</h1><p class="slogan">${esc(a.chamada)}</p>
<div class="acoes"><button class="bt" id="tocar" type="button"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M7 4.5v15l12.500-7.500z"/></svg><span>Ouvir o comercial</span></button><span class="trilho" aria-hidden="true"><i id="andou"></i></span></div>
<audio id="som" preload="none" src="${r}comerciais/${a.arquivo}.mp3"></audio><p class="aviso">Anunciante fictício. Nada aqui está à venda.</p></div>
<div class="caixa">${capa(a.arquivo)}</div></section>
<section class="duas"><p class="lead">${esc(a.intro)}</p><div class="simula cartao"><label for="regua">${esc(s.pergunta)}</label>${s.tipo === 'carro' ? '<svg id="carro" aria-hidden="true"></svg>' : ''}<output class="dot" id="valor" for="regua"></output><input id="regua" type="range" min="${s.min}" max="${s.max}" step="${s.passo}" value="${s.inicio}"><p id="saida" aria-live="polite"></p></div></section>
<script type="application/json" id="simula-dados">${JSON.stringify({ prefixo: s.prefixo, sufixo: s.sufixo, singular, respostas: s.respostas }).replace(/</g, '\\u003c')}</script>
<section><h2>Como funciona</h2><ol class="passos">${lista(a.passos, ([k, v]) => `<li><h3>${esc(k)}</h3><p>${esc(v)}</p></li>`)}</ol></section>
<section class="duas"><div><h2>Ficha técnica</h2><p class="guia">Dados fornecidos pelo fabricante, que saiu correndo.</p></div><dl class="tabela">${lista(a.ficha, ([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)}</dl></section>
<section><h2>Escolha a sua versão</h2><ul class="planos">${lista(a.planos, ([k, p, v]) => `<li><h3>${esc(k)}</h3><p class="preco">${esc(p)}</p><p>${esc(v)}</p><button class="bt contratar" type="button">Quero este</button></li>`)}</ul></section>
<section><h2>O que dizem os clientes</h2><ul class="recados">${lista(a.avaliacoes, ([q, n, x]) => `<li><span class="notas" role="img" aria-label="Nota ${n} de 5">${'<i></i>'.repeat(n)}${'<i class="v"></i>'.repeat(5 - n)}</span><p>${esc(x)}</p><small><b>${esc(q)}</b></small></li>`)}</ul></section>
${a.serio ? `<p class="serio">${esc(a.serio)}</p>` : ''}
<section class="duas"><div><h2>O comercial, por escrito</h2><p class="guia">Para ler em voz alta no elevador.</p></div><div class="roteiro">${lista(a.roteiro, ([q, x]) => `<p><b>${esc(q)}</b>${esc(x)}</p>`)}</div></section>
<section class="chamada cartao"><span class="avatar">${logo(e)}</span><div><h2>Você ouviu na ${nome(e.id)}</h2><p>${esc(e.genre)}, com ${esc(e.host)} e comerciais como este.</p></div><div class="acoes">${ouvir(r, e.id, 'Ouvir a rádio')}<a class="bt" href="${r}radios/${slug(e.id)}/">Conhecer a rádio</a></div></section>
<section><h2>Também anunciam na ${nome(e.id)}</h2><ul class="cds dois">${lista(outros, (x) => cartaoAnuncio(r, x))}<li><a class="cd todos" href="${r}anunciantes/"><span class="caixa"><b class="dot">24</b></span><h3>Ver todos os anunciantes</h3><p>Oito rádios, nenhuma empresa séria</p></a></li></ul></section>
<p class="letras">${esc(a.letras)} ${esc(a.marca)} é uma marca inventada pela Spin Deck, rádio online de humor. Preços, clientes e avaliações são fictícios. Vozes sintéticas. Qualquer semelhança com empresas reais é constrangedora para elas.</p>`;
}
const filtros = (todas) =>
  `<div class="filtros" role="group" aria-label="Filtrar por rádio"><button type="button" data-filtro="" aria-pressed="true">${todas}</button>${lista(ESTACOES, (e) => `<button type="button" data-filtro="${e.id}" aria-pressed="false" style="--c:${e.cor}"><i></i>${nome(e.id)}</button>`)}</div>`;
export const anunciantesIndice = () => {
  const r = '../';
  return `${migalhas(r, [['Anunciantes']])}<div class="abertura"><h1>Nossos anunciantes. <span>Desculpe por eles.</span></h1><p>Vinte e quatro empresas inventadas pagam a conta das oito rádios. Ouça o comercial, use o simulador e agradeça por nada disso existir.</p></div>
${filtros('Todos')}<ul class="cds">${lista(
    ESTACOES.flatMap((e) => ANUNCIANTES.filter((a) => a.radio === e.id)),
    (a) => cartaoAnuncio(r, a, 'h2'),
  )}</ul>
<p class="letras">Todas as marcas desta página são inventadas. Os comerciais são quadros de humor da Spin Deck, com vozes sintéticas.</p>`;
};

/* ---------- blog ---------- */
export function post(p) {
  const r = '../../',
    e = estacao(p.radio),
    outros = POSTS.filter((x) => x !== p).slice(0, 3);
  return `${migalhas(r, [['Blog', 'blog/'], [p.tituloCurto]])}
<article class="artigo"><header><p class="selo">${esc(p.selo)}</p><h1>${esc(p.titulo)}</h1><div class="autor"><span class="avatar">${retrato(e)}</span><p><b>${esc(e.host)}</b><small>Colunista fictício da ${nome(e.id)} · <time datetime="${p.data}">${dataBR(p.data)}</time> · ${minutos(p)} min de leitura</small></p></div></header>
<div class="faixa">${cena(e)}</div><div class="prosa">${p.corpo}
<aside class="fontes"><h2>Fontes</h2><p>A piada é nossa. Os fatos, conferidos aqui:</p><ul>${lista(p.fontes, ([t, u]) => `<li><a href="${esc(u)}" rel="noopener" target="_blank">${esc(t)}</a></li>`)}</ul></aside></div></article>
<section class="chamada cartao"><span class="avatar">${logo(e)}</span><div><h2>Leia ouvindo</h2><p>${nome(e.id)}: ${esc(e.genre)}.</p></div><div class="acoes">${ouvir(r, e.id)}<a class="bt" href="${r}radios/${slug(e.id)}/">Conhecer a rádio</a></div></section>
<section><h2>Continue lendo</h2><ul class="posts tres">${lista(outros, (x) => cartaoPost(r, x))}</ul></section>`;
}
export const blogIndice = () =>
  `${migalhas('../', [['Blog']])}<div class="abertura"><h1>O blog da Spin Deck. <span>Fatos reais, colunistas não.</span></h1><p>Curiosidades de música contadas pelos locutores das nossas rádios. As histórias têm fonte. Os locutores, não.</p></div><ul class="posts capa">${lista(POSTS, (p) => cartaoPost('../', p, 'h2'))}</ul>`;

/* ---------- teste ---------- */
export const teste = () => {
  const r = '../';
  return `${migalhas(r, [['Teste']])}
<section class="quizcaixa cartao" id="abertura"><div class="roda" aria-hidden="true">${lista(NO_SINTONIA, (e, i) => `<span class="avatar">${logo(e)}</span>`)}</div><h1>Qual rádio é você?</h1><p>Oito perguntas para descobrir qual das nossas estações combina com o seu gosto, o seu sono e a sua situação financeira.</p><button class="bt escuro" id="comecar" type="button"><span>Começar o teste</span></button><p class="miudo">Leva um minuto. Nada do que você responde é guardado.</p><noscript><p>O teste precisa de JavaScript. Você também pode escolher direto uma das rádios abaixo.</p></noscript></section>
<section class="quizcaixa cartao" id="quiz" hidden><div class="passo"><span id="passo"></span><button id="voltar" type="button">Voltar</button></div><div class="trilho"><i id="progresso"></i></div><h2 id="pergunta" tabindex="-1"></h2><div id="opcoes"></div></section>
<script type="application/json" id="perguntas">${JSON.stringify({ perguntas: PERGUNTAS, slugs: Object.fromEntries(ESTACOES.map((e) => [e.id, slug(e.id)])) }).replace(/</g, '\\u003c')}</script>
<section><h2>Os oito resultados possíveis</h2><p class="guia">Olhar antes é trapaça, mas a Seguradora Talvez não se importa.</p>${sintonia(r, null, 'teste/')}</section>`;
};
export function resultado(e) {
  const r = '../../',
    x = RESULTADOS[e.id],
    par = estacao(x.par);
  return `${migalhas(r, [['Teste', 'teste/'], [nome(e.id)]])}
<section class="heroi final"><div class="fundo">${cena(e)}</div><div class="dentro"><span class="avatar grande">${logo(e)}</span><p class="linha"><span class="se-meu">Resultado do teste: você é</span><span class="se-outro">Tem gente que é</span></p><h1>${nome(e.id)}</h1><p class="slogan">${esc(x.frase)}</p></div></section>
<section class="cartao veredito"><p class="lead">${esc(x.texto)}</p><dl class="tabela"><div><dt>Ponto forte</dt><dd>${esc(x.forte)}</dd></div><div><dt>Ponto fraco</dt><dd>${esc(x.fraco)}</dd></div><div><dt>Combina com</dt><dd><a href="${r}teste/${slug(par.id)}/">${nome(par.id)}</a>, para desespero dos vizinhos</dd></div><div><dt>Sua trilha</dt><dd>${esc(e.genre)}</dd></div></dl>
<div class="acoes">${ouvir(r, e.id, 'Ouvir a minha rádio')}<button class="bt" id="compartilhar" type="button" data-texto="Fiz o teste da Spin Deck e sou ${nome(e.id)}: ${esc(x.frase)} E você?">Compartilhar</button><a class="bt" href="${r}teste/"><span class="se-meu">Refazer o teste</span><span class="se-outro">Fazer o teste</span></a></div></section>
<section class="chamada cartao"><span class="avatar">${retrato(e)}</span><div><h2>${esc(e.host)} quer conhecer você</h2><p>${esc(e.bio)}</p></div><a class="bt" href="${r}radios/${slug(e.id)}/">Conhecer a rádio</a></section>`;
}

/* ---------- ranking ---------- */
export const ranking = () => {
  const r = '../',
    artista = (id, t) => FAIXAS.find((f) => f.radio === id && f.titulo === t)?.artista || '';
  return `${migalhas(r, [['Ranking']])}<div class="abertura"><h1>As dez mais. <span>Por decreto.</span></h1><p>A ordem abaixo foi decidida pela nossa redação e discutida aos gritos pelos locutores. Ainda não há votos nem contagem de audiência: quando houver, os números entram aqui.</p></div>
<ol class="parada">${lista(RANKING.geral, ([id, t, c], i) => {
    const e = estacao(id);
    return `<li style="--c:${e.cor}"><b class="dot">${String(i + 1).padStart(2, '0')}</b>${disco(e)}<div class="faixa-info"><h2>${esc(t)}</h2><p>${esc(artista(id, t))}</p></div><blockquote><span class="avatar">${retrato(e)}</span><p>“${esc(c)}” <small>${esc(e.host)}</small></p></blockquote><a class="ir" href="${r}?radio=${slug(id)}" aria-label="Ouvir a ${nome(id)}">${ico('tocar')}</a></li>`;
  })}</ol>
<section><h2>As cinco de cada rádio</h2>${filtros('Todas')}<ul class="tops">${lista(ESTACOES, (e) => `<li data-radio="${e.id}" class="cartao" style="--c:${e.cor}"><h3><span class="avatar">${logo(e)}</span><a href="${r}radios/${slug(e.id)}/">${nome(e.id)}</a></h3><ol>${lista(RANKING.radios[e.id], (t) => `<li><b>${esc(t)}</b><small>${esc(artista(e.id, t))}</small></li>`)}</ol></li>`)}</ul></section>
<p class="letras">As músicas citadas fazem parte da programação das rádios. Os comentários são de personagens inventados e não têm ligação com os artistas.</p>`;
};
