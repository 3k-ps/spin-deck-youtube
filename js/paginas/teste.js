/* Quiz: uma pergunta por vez; no fim, vai para a página do resultado. As respostas não saem do navegador. */
const $ = (s) => document.querySelector(s);
const { perguntas, slugs, cores } = JSON.parse($('#perguntas').textContent);
const caixa = $('#quiz'),
  respostas = [];
let i = 0;
/* cada pergunta acontece nas cores de uma rádio */
const veste = (c) => {
  document.body.classList.toggle('tema', !!c);
  document.body.style.cssText = c || '';
};

const mostra = (foco) => {
  const [q, opcoes] = perguntas[i];
  $('#passo').textContent = `Pergunta ${i + 1} de ${perguntas.length}`;
  document.querySelectorAll('.casas i').forEach((c, k) => c.classList.toggle('foi', k <= i));
  veste(cores[i % cores.length]);
  $('#pergunta').textContent = q;
  $('#opcoes').replaceChildren(
    ...opcoes.map(([t], k) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = t;
      b.setAttribute('aria-pressed', respostas[i] === k);
      b.addEventListener('click', () => responde(k));
      return b;
    }),
  );
  $('#voltar').hidden = i === 0;
  if (foco) $('#pergunta').focus();
};
const responde = (k) => {
  respostas[i] = k;
  if (++i < perguntas.length) {
    mostra(true);
    return;
  }
  i--;
  const pontos = {};
  perguntas.forEach(([, o], p) =>
    o[respostas[p]][1].forEach((r, peso) => {
      pontos[r] = (pontos[r] || 0) + (peso ? 1 : 1.25);
    }),
  );
  const melhor = Math.max(...Object.values(pontos)),
    empate = Object.keys(pontos).filter((r) => pontos[r] === melhor);
  /* empate: vale a rádio que apareceu na resposta mais recente */
  const ordem = perguntas
    .map(([, o], p) => o[respostas[p]][1])
    .reverse()
    .flat();
  location.href = `${slugs[ordem.find((r) => empate.includes(r))]}/?meu`;
};
$('#comecar').addEventListener('click', () => {
  $('#abertura').hidden = true;
  caixa.hidden = false;
  mostra(true);
});
$('#voltar').addEventListener('click', () => {
  i--;
  mostra(true);
});
/* ao voltar da página do resultado, recomeça do zero */
addEventListener('pageshow', (e) => {
  if (e.persisted) {
    i = 0;
    respostas.length = 0;
    caixa.hidden = true;
    veste();
    $('#abertura').hidden = false;
  }
});
