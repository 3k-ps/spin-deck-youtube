/* Resultado do quiz: muda o texto para quem acabou de responder e compartilha o link. */
const $ = (s) => document.querySelector(s);
if (new URLSearchParams(location.search).has('meu')) document.body.classList.add('meu');
const url = location.origin + location.pathname,
  b = $('#compartilhar');
b.addEventListener('click', async () => {
  try {
    if (navigator.share) await navigator.share({ title: document.title, text: b.dataset.texto, url });
    else {
      await navigator.clipboard.writeText(`${b.dataset.texto} ${url}`);
      b.textContent = 'Link copiado';
    }
  } catch (e) {
    if (e.name !== 'AbortError') b.textContent = 'Copie o endereço da página';
  }
});
