/* A hora da rádio vem do servidor do site, para um aparelho com o relógio errado não ouvir fora de ponto.
   O cabeçalho Date só tem segundos inteiros: cruzando algumas respostas, a margem cai para uma fração disso.
   Sem resposta, vale o relógio do aparelho. */
import { espera } from '../util.js';

const AMOSTRAS = 5;
const VALIDADE = 10 * 60 * 1000;
let desvio = 0;
let medido = 0;
let adiantado = 0;

export const hora = () => Date.now() + desvio + adiantado;
export const desvioDoRelogio = () => desvio;
export const relogioVencido = () => Date.now() - medido > VALIDADE;

/* só para o Lab: adianta o ao vivo inteiro */
export const adiantaRelogio = (ms) => {
  adiantado += ms;
};

/* devolve quantos ms o relógio da rádio mudou */
export async function acertaRelogio() {
  medido = Date.now();
  let de = -Infinity;
  let ate = Infinity;
  try {
    for (let i = 0; i < AMOSTRAS; i++) {
      const ida = Date.now();
      const r = await fetch('site.webmanifest?hora=' + ida, {
        method: 'HEAD',
        cache: 'no-store',
        signal: AbortSignal.timeout(4000),
      });
      const volta = Date.now();
      const servidor = Date.parse(r.headers.get('date'));
      if (!r.ok || !servidor) return 0;
      de = Math.max(de, servidor - volta);
      ate = Math.min(ate, servidor + 1000 - ida);
      await espera(230);
    }
  } catch {
    return 0;
  }
  if (de > ate) return 0;
  /* relógio certo, ou quase: fica como está */
  const novo = Math.abs((de + ate) / 2) < 700 ? 0 : Math.round((de + ate) / 2);
  const mudou = Math.abs(novo - desvio);
  desvio = novo;
  return mudou;
}
