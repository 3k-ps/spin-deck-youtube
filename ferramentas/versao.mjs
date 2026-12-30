/* Marca uma versão nova: atualiza js/config.js e, no index.html, o mapa que dá a cada arquivo o endereço com ?v=.
   Sem isso, quem já visitou o site poderia misturar arquivos velhos e novos. Os módulos também ficam pré-carregados.
   Uso: node ferramentas/versao.mjs 19 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('../', import.meta.url));
const le = (f) => readFileSync(raiz + f, 'utf8');
const config = le('js/config.js');
const v = process.argv[2] || config.match(/versao: '(\w+)'/)[1];
writeFileSync(raiz + 'js/config.js', config.replace(/versao: '\w+'/, `versao: '${v}'`));

const PASTAS = ['js', 'js/nucleo', 'js/tela', 'js/arte', 'js/dados'];
/* fora do carregamento inicial: baixados quando fazem falta */
const DEPOIS = ['js/nucleo/pulso.js', 'js/dados/anunciantes.js'];
const modulos = PASTAS.flatMap((p) =>
  readdirSync(raiz + p)
    .filter((f) => f.endsWith('.js'))
    .map((f) => `${p}/${f}`),
);
const mapa = Object.fromEntries(modulos.map((m) => [`./${m}`, `./${m}?v=${v}`]));
const bloco = [
  '<!-- versão: gerado por ferramentas/versao.mjs -->',
  `<link rel="stylesheet" href="css/base.css?v=${v}">`,
  `<link rel="stylesheet" href="css/radio.css?v=${v}">`,
  `<script type="importmap">${JSON.stringify({ imports: mapa })}</script>`,
  ...modulos.filter((m) => !DEPOIS.includes(m)).map((m) => `<link rel="modulepreload" href="${m}?v=${v}">`),
  '<!-- /versão -->',
].join('\n');

const html = le('index.html')
  .replace(/<!-- versão:[\s\S]*?<!-- \/versão -->/, bloco)
  .replace(/src="js\/principal\.js[^"]*"/, `src="js/principal.js?v=${v}"`);
writeFileSync(raiz + 'index.html', html);
console.log(`versão ${v}, ${modulos.length} módulos`);
