# Spin Deck · teste com YouTube

Cópia de teste do [Spin Deck](https://github.com/3k-ps/spin-deck), com músicas conhecidas tocadas pelo player oficial do YouTube. É independente do site original: apagar este repositório não muda nada lá.

O site é formado só por arquivos estáticos: abra `index.html` por um servidor web. Aberto direto do disco, o YouTube recusa o player.

## Como funciona

- `faixas.js`: cinco músicas por rádio, com o código e a duração de cada vídeo. A duração alimenta a programação ao vivo, então mude as duas coisas juntas. `arte` é a versão oficial só com a capa do álbum, usada na Vitrola.
- `video.js`: o player do YouTube, que muda de tamanho entre Vitrola e Vídeo. No computador, um segundo player parado carrega a música seguinte.
- `player.js`: a programação pelo relógio e os comerciais.

## Regras do YouTube que a página segue

- O player tem pelo menos 200 × 200 px, fica à vista e nada passa por cima dele.
- Com a página escondida ou a tela bloqueada, nenhum vídeo novo começa.
- Os anúncios do YouTube não são alterados nem bloqueados.

Fontes: [Required Minimum Functionality](https://developers.google.com/youtube/terms/required-minimum-functionality) e [Developer Policies](https://developers.google.com/youtube/terms/developer-policies).

## Direitos

As músicas e os vídeos pertencem aos artistas e às gravadoras, e nenhum arquivo deles está aqui. Os comerciais são fictícios, com vozes sintéticas. Parte dessas vozes não permite uso comercial; veja os créditos no site.
