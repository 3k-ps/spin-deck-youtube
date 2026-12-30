/* Filtro por rádio na lista de anunciantes e no ranking. Sem JavaScript, tudo aparece. */
const botoes = [...document.querySelectorAll('[data-filtro]')],
  itens = [...document.querySelectorAll('[data-radio]')];
const aplica = (r) => {
  botoes.forEach((b) => b.setAttribute('aria-pressed', b.dataset.filtro === r));
  itens.forEach((x) => {
    x.hidden = r !== '' && x.dataset.radio !== r;
  });
};
botoes.forEach((b) => b.addEventListener('click', () => aplica(b.dataset.filtro)));
