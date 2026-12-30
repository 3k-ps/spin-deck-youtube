/* Os textos do rodapé: sobre, direitos e privacidade. */
import { ACERVO } from '../dados/acervo.js';
import { ESTACOES } from '../dados/estacoes.js';

const total = Object.values(ACERVO)
  .reduce((t, r) => t + r.musicas, 0)
  .toLocaleString('pt-BR');

export const TEXTOS = {
  sobre: [
    'Sobre o projeto',
    `<p>O Spin Deck é uma rádio online de humor. São ${ESTACOES.length} estações com nome, locutor, grade, ouvintes e anunciantes inventados, e ${total} músicas conhecidas, que tocam pelo player oficial do YouTube. Cada estação tem doze horas de programação antes de repetir.</p><p>Gire o spin, pare numa estação e deixe tocando. A programação segue o relógio: você entra no meio do que está no ar, e quem sintoniza a mesma estação na mesma hora ouve a mesma música. De tempos em tempos entra um comercial. Não adianta procurar o produto.</p><h3>O que é de verdade</h3><p>As músicas, os vídeos e os artistas. Tudo está listado nos créditos, com o link de cada um no YouTube.</p><h3>O que é de mentira</h3><p>O resto. As estações, os locutores, as marcas dos comerciais, os recados e as conversas do chat foram escritos para o projeto. Qualquer semelhança com uma rádio real é coincidência ou falta de verba.</p>`,
  ],
  licencas: [
    'Direitos das músicas',
    `<p>As ${total} músicas pertencem aos artistas e às gravadoras. Elas não ficam guardadas aqui: cada uma toca do canal indicado nos créditos, pelo player oficial do YouTube, com os anúncios e a contagem de visualizações dele.</p><p>Se o dono de um vídeo desligar a opção de tocar em outros sites, a rádio pula para a música seguinte.</p>`,
  ],
  privacidade: [
    '<p>O Spin Deck não pede cadastro e não tem anúncios próprios de verdade nem contador de visitas próprio.</p><h3>O chat</h3><p>É uma simulação. O que você escreve fica só na sua tela e some quando a página é fechada. Ninguém recebe.</p><h3>O que fica no aparelho</h3><p>Só o estilo de onda que você escolheu no player, para ele voltar igual na próxima visita.</p><h3>Quem mais participa</h3><p>As letras do site vêm do Google Fonts, os vídeos vêm do YouTube, e a página fica em um serviço de hospedagem. Esses serviços recebem o endereço de internet do seu aparelho para entregar os arquivos.</p><p>O player do YouTube pode mostrar anúncios e usar cookies, segundo a <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Política de Privacidade do Google</a>. Ao usar a rádio, valem também os <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener">Termos do YouTube</a>.</p>',
  ],
};
