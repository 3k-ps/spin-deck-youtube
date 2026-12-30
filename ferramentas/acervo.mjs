/* Conta as músicas e o tempo de cada estação e escreve js/dados/acervo.js.
   Rode depois de mexer em dados/musicas: node ferramentas/acervo.mjs */
import { readFileSync, writeFileSync } from 'node:fs';
import { ESTACOES } from '../js/dados/estacoes.js';

const raiz = new URL('../', import.meta.url);
const linhas = ESTACOES.map(({ id }) => {
  const { musicas } = JSON.parse(readFileSync(new URL(`dados/musicas/${id}.json`, raiz)));
  const segundos = Math.round(musicas.reduce((t, m) => t + m.duracao, 0));
  return `  ${id}: { musicas: ${musicas.length}, segundos: ${segundos} },`;
});
writeFileSync(
  new URL('js/dados/acervo.js', raiz),
  `/* Gerado por ferramentas/acervo.mjs a partir de dados/musicas. Não edite à mão. */
export const ACERVO = {
${linhas.join('\n')}
};
`,
);
