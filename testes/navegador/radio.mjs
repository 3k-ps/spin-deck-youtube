/* Testes da rádio num navegador de verdade, com o YouTube simulado. Precisa do Playwright:
     node testes/navegador/radio.mjs [filtro] */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname } from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const raiz = new URL('../../', import.meta.url);
const TIPOS = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
};
const IDS = ['boleto', 'gratiluz', 'tetano', 'marginal', 'corre', 'suvaco', 'couvert', 'naftalina'];

const servidor = createServer(async (req, res) => {
  const caminho = decodeURIComponent(req.url.split('?')[0]).replace(/\/$/, '/index.html').slice(1);
  try {
    const corpo = await readFile(new URL(caminho, raiz));
    res.writeHead(200, { 'content-type': TIPOS[extname(caminho)] || 'application/octet-stream' }).end(corpo);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((ok) => servidor.listen(0, '127.0.0.1', ok));
const endereco = `http://127.0.0.1:${servidor.address().port}/`;

const duracao = {};
for (const id of IDS) {
  const { musicas } = JSON.parse(await readFile(new URL(`dados/musicas/${id}.json`, raiz)));
  for (const m of musicas) for (const v of [m.clipe, m.capa]) if (v) duracao[v.id] = v.duracao;
}
const falso = await readFile(new URL('youtube-falso.js', import.meta.url), 'utf8');
const navegador = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });

const TELAS = {
  computador: { viewport: { width: 1280, height: 900 } },
  iphone: {
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1',
  },
  pequeno: { viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true },
};

async function abre(tela, { anuncio = 0, modo = 'livre', demoraDados = 0 } = {}) {
  const contexto = await navegador.newContext(TELAS[tela]);
  const p = await contexto.newPage();
  p.erros = [];
  p.on('pageerror', (e) => p.erros.push(String(e.stack || e).slice(0, 300)));
  await p.addInitScript(
    ([ads, m, d]) => {
      Object.assign(window, { ADS: ads, MODO: m, DURACAO: d });
      let escondida = false;
      Object.defineProperty(document, 'hidden', { get: () => escondida });
      window.esconde = (sim) => {
        escondida = sim;
        document.dispatchEvent(new Event('visibilitychange'));
      };
    },
    [anuncio, modo, duracao],
  );
  await p.route(/^https:/, (r) =>
    r.request().url().includes('iframe_api')
      ? r.fulfill({ body: falso, contentType: 'text/javascript' })
      : r.abort(),
  );
  if (demoraDados)
    await p.route('**/dados/musicas/*.json', async (r) => {
      await new Promise((ok) => setTimeout(ok, demoraDados));
      await r.continue();
    });
  await p.goto(endereco + '?radio=radio-tetano');
  await p.waitForFunction(() => window.spinDeck?.Radio.tela.item.chave);
  return p;
}

const tela = (p) =>
  p.evaluate(() => {
    const { Radio, Video } = spinDeck;
    const t = Radio.tela;
    return {
      titulo: t.item.titulo,
      ad: !!t.item.ad,
      tocando: t.tocando,
      carregando: t.carregando,
      tempo: t.tempo,
      clipe: t.item.clipe?.id,
      capa: t.item.capa?.id,
      codigo: Video.codigo,
      ...Radio.lab.resumo,
      item: undefined,
    };
  });
const ate = async (p, f, ms, arg) =>
  p.waitForFunction(f, arg, { timeout: ms, polling: 100 }).then(
    () => true,
    () => false,
  );
/* deixa no ar uma música que tem as duas versões, começando do meio */
const comDuasVersoes = (p) =>
  p.evaluate(async () => {
    const { Radio } = spinDeck;
    for (let i = 0; i < 60; i++) {
      const t = Radio.tela;
      if (t.item.capa && t.item.duracao - t.tempo > 60) {
        Radio.lab.noPonto();
        return true;
      }
      Radio.lab.fim();
      Radio.proxima();
      await new Promise((ok) => setTimeout(ok, 60));
    }
    return false;
  });
const noArComVersao = (qual) => `(() => { const { Radio, Video } = spinDeck, t = Radio.tela;
  return t.tocando && !t.carregando && t.item[${JSON.stringify(qual)}] && Video.codigo === t.item[${JSON.stringify(qual)}].id })()`;

/* o player nunca pode ficar coberto nem menor que 200 × 200 */
const exposto = (p) =>
  p.evaluate(() => {
    const e = document.querySelector('#telao');
    if (getComputedStyle(e).visibility === 'hidden') return '';
    const r = e.getBoundingClientRect();
    if (r.width < 200 || r.height < 200) return `pequeno: ${r.width}×${r.height}`;
    for (let i = 0.03; i < 1; i += 0.13)
      for (let j = 0.03; j < 1; j += 0.13) {
        const x = r.x + r.width * i;
        const y = r.y + r.height * j;
        if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) continue;
        const cima = document.elementFromPoint(x, y);
        if (cima?.tagName !== 'IFRAME') return `coberto por ${cima?.id || cima?.className || cima?.tagName}`;
      }
    return '';
  });

const TESTES = {
  async 'abre tocando'(t) {
    const p = await abre(t);
    return [await ate(p, () => spinDeck.Radio.tela.tocando && !spinDeck.Radio.tela.carregando, 6000), p];
  },
  async 'troca vitrola e vídeo'(t) {
    const p = await abre(t);
    await comDuasVersoes(p);
    const a = await ate(p, noArComVersao('capa'), 8000);
    await p.click('#mVideo');
    const b = await ate(p, noArComVersao('clipe'), 6000);
    await p.click('#mAudio');
    const c = await ate(p, noArComVersao('capa'), 6000);
    return [a && b && c, p, [a, b, c]];
  },
  async 'troca durante o anúncio'(t) {
    const p = await abre(t, { anuncio: 5 });
    await comDuasVersoes(p);
    await p.waitForTimeout(1500);
    await p.click('#mVideo');
    return [await ate(p, noArComVersao('clipe'), 20000), p];
  },
  async 'cliques seguidos'(t) {
    const p = await abre(t);
    await comDuasVersoes(p);
    for (let i = 0; i < 9; i++) {
      await p.click(i % 2 ? '#mAudio' : '#mVideo');
      await p.waitForTimeout(90 + i * 45);
    }
    return [await ate(p, noArComVersao('clipe'), 9000), p];
  },
  async 'controles do YouTube só no iPhone'(t) {
    const p = await abre(t);
    await ate(p, () => window.P, 6000);
    const [controles, largura] = await p.evaluate(() => {
      document.querySelector('#mVideo').click();
      document.body.classList.add('amplo');
      return [P.o.playerVars.controls, document.querySelector('#cover').offsetWidth];
    });
    return [controles === (t === 'iphone' ? 1 : 0) && (!controles || largura < 320), p, [controles, largura]];
  },
  async 'karaokê não mexe na música'(t) {
    const p = await abre(t);
    await comDuasVersoes(p);
    await ate(p, noArComVersao('capa'), 8000);
    const antes = await p.evaluate(() => LOG.length);
    await p.click('#mKaraoke');
    await p.waitForTimeout(1200);
    const ok = await p.evaluate(
      (n) =>
        document.querySelector('.tv').offsetHeight > 0 && LOG.length === n && spinDeck.Radio.tela.tocando,
      antes,
    );
    return [ok, p];
  },
  async 'mexer no tempo volta ao ao vivo'(t) {
    const p = await abre(t);
    await comDuasVersoes(p);
    await ate(p, noArComVersao('capa'), 8000);
    await p.waitForTimeout(3500);
    const abertos = await p.evaluate(() => LOG.filter((x) => x.startsWith('abre')).length);
    const ruins = [];
    /* o fim do vídeo por último: ali a volta não pode esperar */
    for (const quanto of ['10', '-10', '-10', 'DURACAO[P.id] - P.t - 2', 'DURACAO[P.id] - P.t']) {
      await p.evaluate((q) => {
        P.t = Math.max(0, P.t + eval(q));
        P.info(P.t);
      }, quanto);
      await p.waitForTimeout(2200);
      const atraso = await p.evaluate(() => spinDeck.Radio.lab.resumo.atraso);
      if (Math.abs(atraso) > 2) ruins.push(`${quanto}: ${atraso.toFixed(1)}s`);
      await p.waitForTimeout(3000);
    }
    const reabriu = (await p.evaluate(() => LOG.filter((x) => x.startsWith('abre')).length)) - abertos;
    const voltas = await p.evaluate(() => spinDeck.Radio.lab.diario.split('mexeram no tempo').length - 1);
    return [!ruins.length && !reabriu && voltas >= 1, p, [ruins, reabriu, voltas]];
  },
  async 'página escondida no fim da música'(t) {
    const p = await abre(t);
    await comDuasVersoes(p);
    await ate(p, noArComVersao('capa'), 8000);
    const antes = (await tela(p)).titulo;
    const abertos = () => p.evaluate(() => LOG.filter((x) => x.startsWith('abre')).length);
    const eram = await abertos();
    await p.evaluate(() => {
      esconde(true);
      spinDeck.Radio.lab.fim();
    });
    if (t === 'computador')
      return [
        await ate(
          p,
          (a) => spinDeck.Radio.tela.item.titulo !== a && !spinDeck.Radio.tela.carregando,
          14000,
          antes,
        ),
        p,
      ];
    /* no celular nada novo começa escondido; ao voltar, a rádio retoma sozinha */
    await p.waitForTimeout(8000);
    const quieto = (await abertos()) === eram;
    await p.evaluate(() => esconde(false));
    return [quieto && (await ate(p, () => !spinDeck.Radio.tela.carregando, 6000)), p, quieto];
  },
  async 'vídeo que trava depois do anúncio'(t) {
    const p = await abre(t, { anuncio: 3, modo: 'estado-1' });
    await comDuasVersoes(p);
    return [await ate(p, () => spinDeck.Video.anda(), 16000), p];
  },
  async 'sai antes da tela de recomendações'(t) {
    const p = await abre(t);
    await comDuasVersoes(p);
    await ate(p, noArComVersao('capa'), 8000);
    await p.evaluate(() => {
      window.maior = 0;
      const id = spinDeck.Video.codigo;
      setInterval(() => {
        if (spinDeck.Video.codigo === id) maior = Math.max(maior, spinDeck.Video.tempo - DURACAO[id]);
      }, 50);
      window.maior = -99;
      spinDeck.Radio.lab.fim();
    });
    await p.waitForTimeout(8000);
    const sobra = await p.evaluate(() => maior);
    return [sobra < -0.5, p, sobra];
  },
  async 'troca de estação com dados lentos'(t) {
    const p = await abre(t, { demoraDados: 1500 });
    await p.evaluate(() => spinDeck.Radio.sintoniza(5));
    return [await ate(p, () => spinDeck.Radio.tela.k === 5 && !spinDeck.Radio.tela.carregando, 9000), p];
  },
  async 'player à vista em todas as telas'(t) {
    const p = await abre(t);
    await comDuasVersoes(p);
    await ate(p, noArComVersao('capa'), 8000);
    const ruins = [];
    const confere = async (nome) => {
      await p.waitForTimeout(750);
      const x = await exposto(p);
      if (x) ruins.push(`${nome}: ${x}`);
    };
    await confere('vitrola');
    await p.click('#mVideo');
    await confere('vídeo');
    await p.click('#mKaraoke');
    await confere('karaokê');
    await p.click('#mVideo');
    await p.evaluate(() => scrollTo(0, 1500));
    await confere('rolado');
    await p.evaluate(() => scrollTo(0, 0));
    await p.click('#mAudio');
    if (t !== 'computador') {
      await p.click('#change');
      await p.waitForTimeout(120);
      await confere('trocando de estação');
      await p.evaluate(() => document.querySelector('#tuner').close());
      await confere('de volta');
    }
    for (const botao of ['#verTudo', '#verFicha', '#maisRecados', '[data-ir=creditos]']) {
      await p.evaluate((b) => document.querySelector(b).click(), botao);
      await confere(botao);
      await p.keyboard.press('Escape');
    }
    const larga = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    if (larga) ruins.push('a página rola para o lado');
    return [!ruins.length, p, ruins];
  },
};

const filtro = process.argv[2] || '';
let falhas = 0;
const casos = Object.entries(TESTES)
  .filter(([n]) => n.includes(filtro))
  .flatMap(([n, f]) => Object.keys(TELAS).map((t) => [n, t, f]));
const roda = async () => {
  for (let c; (c = casos.shift());) {
    const [nome, t, f] = c;
    const [ok, p, extra] = await f(t).catch((e) => [false, null, String(e).slice(0, 300)]);
    const certo = ok && !p?.erros.length;
    if (!certo) falhas++;
    console.log(certo ? 'ok    ' : 'FALHOU', t.padEnd(10), nome);
    if (!certo) {
      console.log(extra ?? '', p?.erros.join('\n') || '');
      if (p)
        console.log(
          await tela(p).catch(String),
          await p.evaluate(() => spinDeck.Radio.lab.diario.split('\n').slice(-14).join('\n')).catch(String),
        );
    }
    await p?.context().close();
  }
};
await Promise.all([roda(), roda(), roda(), roda()]);
await navegador.close();
servidor.close();
console.log(falhas ? `${falhas} falharam` : 'tudo certo');
process.exit(falhas ? 1 : 0);
