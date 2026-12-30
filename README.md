# Spin Deck

Rádio online de humor com oito estações ao vivo. As músicas são de verdade e tocam pelo player oficial do YouTube; locutores, ouvintes e anunciantes são inventados.

No ar em <https://3k-ps.github.io/spin-deck-youtube/>. É independente do [Spin Deck original](https://github.com/3k-ps/spin-deck).

O site é estático: HTML, CSS e módulos JavaScript, sem etapa de build e sem dependências. Para ver no computador, abra a pasta por um servidor (`python3 -m http.server`), porque direto do disco o YouTube recusa o player.

## Onde fica cada coisa

| Pasta | O que tem |
| --- | --- |
| `index.html` | A página da rádio |
| `js/config.js` | Ajustes gerais: ritmo dos comerciais, volume, redes, segundo plano |
| `js/nucleo/` | A rádio: programação, relógio, player do YouTube, comerciais |
| `js/tela/` | A interface, um arquivo por parte da tela |
| `js/arte/` | Desenhos: logos, cenários, capas, locutores, ouvintes, ícones |
| `js/dados/` | Textos: estações, recados e chat, anunciantes, vozes |
| `dados/musicas/` | As músicas de cada estação, em JSON |
| `dados/ritmo/` | O ritmo medido de cada comercial, que move as ondas |
| `css/` | `base.css` (cores, letras, botões, rodapé), `radio.css` (player) e `paginas.css` |
| `paginas/` | Textos e modelos das páginas geradas (veja `paginas/LEIA-ME.md`) |
| `radios/`, `anunciantes/`, `blog/`, `teste/`, `ranking/` | Páginas geradas: não edite à mão |
| `ferramentas/`, `testes/`, `docs/` | Scripts, testes e documentação |

O funcionamento por dentro está em [docs/arquitetura.md](docs/arquitetura.md), e o plano de segurança e do admin, em [docs/seguranca-e-admin.md](docs/seguranca-e-admin.md).

## Tarefas comuns

**Incluir ou trocar uma música.** Edite `dados/musicas/<estação>.json`. `clipe` é o vídeo do modo Vídeo e `capa` é a versão oficial com a capa do álbum, da Vitrola. `duracao` é a menor das duas, em segundos. Confira se os dois vídeos tocam no Brasil fora do YouTube.

**Pôr um comercial em vídeo.** Em `js/dados/estacoes.js`, acrescente o código do YouTube como quarto item do comercial.

**Publicar.**

```
node ferramentas/acervo.mjs           # recontagem das músicas
node ferramentas/gera-paginas.mjs     # páginas e sitemap
node ferramentas/versao.mjs 19        # número novo de versão
npm test                              # dados e programação
node testes/navegador/radio.mjs       # a rádio no navegador (precisa do Playwright)
```

Depois, envie para o branch `main`: o GitHub Pages publica sozinho em cerca de um minuto.

## Regras do YouTube que a página segue

- O player tem pelo menos 200 × 200 px, fica à vista e nada passa por cima dele, nem na troca de estação.
- No celular, com a página escondida ou a tela bloqueada, nenhum vídeo novo começa.
- Os anúncios do YouTube não são alterados nem bloqueados.
- Ponto de atenção: no computador a rádio segue com a aba em segundo plano (`segundoPlanoNoComputador`, em `js/config.js`). A regra do YouTube pede o player na aba que a pessoa está vendo; `false` desliga.

Fontes: [Required Minimum Functionality](https://developers.google.com/youtube/terms/required-minimum-functionality) e [Developer Policies](https://developers.google.com/youtube/terms/developer-policies).

## Direitos

As músicas e os vídeos pertencem aos artistas e às gravadoras, e nenhum arquivo deles está aqui. Os comerciais são fictícios, com vozes sintéticas. A voz Dii, da Boleto Beats, não permite uso comercial; veja os créditos no site.
