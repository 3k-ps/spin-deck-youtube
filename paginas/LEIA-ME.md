# Páginas da Spin Deck

As pastas `radios/`, `anunciantes/`, `blog/`, `teste/` e `ranking/` são **geradas**. Não edite os `index.html`: mude os textos aqui e gere de novo.

| Para mudar | Edite |
| --- | --- |
| Texto de uma rádio | `paginas/radios.mjs` (nome, grade, ficha e locutor ficam em `js/dados/estacoes.js`) |
| Anunciante | `js/dados/anunciantes.js` |
| Post do blog | um arquivo por post em `paginas/blog/`, listado em `paginas/blog/index.mjs` |
| Perguntas e resultados do teste | `paginas/teste.mjs` |
| Ranking | `paginas/ranking.mjs` |
| Endereço do site e liberação para o Google | `paginas/config.mjs` |
| Cores, letra e objeto de cada rádio e marca | `paginas/temas.mjs` |
| Desenho do estúdio de cada rádio | `paginas/cenarios.mjs` |
| Cena de cada anunciante, que reage ao controle | `js/paginas/cenas-anuncio.js` |
| Desenho de cada post | `paginas/blog/desenhos.mjs` |
| Estrutura das páginas | `paginas/modelos.mjs` |
| Visual | `css/paginas.css` (base), `css/paginas-radio.css`, `css/paginas-anuncio.css` |

```
node ferramentas/gera-paginas.mjs      # monta as páginas e o sitemap.xml
node ferramentas/gera-capas.mjs        # imagens de compartilhamento (precisa do Playwright)
node ferramentas/confere-paginas.mjs   # links, ids, títulos e descrições
```

Rode o gerador sempre que a lista de músicas mudar: ele para e avisa se uma música do ranking saiu da programação ou se um comercial ficou sem página.

## No lançamento

1. Troque `site` e passe `indexar` para `true` em `config.mjs`.
2. Gere as páginas e as capas de novo e envie o `sitemap.xml` ao Google Search Console.

O ranking é uma seleção da redação, sem votos nem audiência. Não coloque números ali enquanto eles não existirem.
