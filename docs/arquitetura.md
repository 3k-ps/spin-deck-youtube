# Como a rádio funciona

## O caminho de uma música

1. `nucleo/catalogo.js` baixa as músicas da estação e monta uma `Programacao`.
2. `nucleo/programacao.js` embaralha as músicas a partir do nome da estação, sempre do mesmo jeito em todos os aparelhos. Com a hora, diz qual item está no ar e em que segundo.
3. `nucleo/radio.js` toca esse item: música no `nucleo/video.js` (YouTube), comercial em áudio num `<audio>`.
4. A tela é avisada por `Radio.aoMudar` e lê tudo em `Radio.tela`. Ela nunca mexe direto no que toca: só chama `Radio.toca`, `pausa`, `sintoniza`, `modo`, `escolhe`.

`nucleo` não conhece a página, e `dados` e `arte` rodam também no Node. É isso que permite gerar as páginas por script e trocar os JSON por uma API no futuro, mudando só o `catalogo.js`.

## Decisões que não aparecem no código à primeira vista

- **Vitrola e Vídeo são dois vídeos diferentes** da mesma música. A escolha fica em `comCapa`, e o acompanhamento confere sem parar se o que toca é a versão pedida. Um clique durante um anúncio não se perde: a troca acontece quando o anúncio acaba, porque trocar antes traria outro.
- **No computador há dois players.** Um toca e o outro, parado, prepara a música seguinte. No celular é um só, porque o aparelho pode exigir um toque em cada um.
- **O player é um só elemento, `#telao`,** posicionado por cima da vaga da capa (`tela/telao.js`). Mudar o iframe de lugar no HTML recarregaria o vídeo.
- **As janelas usam `show()`, e não `showModal()`,** porque a segunda ficaria por cima do player.
- **Quando o player para sozinho,** a rádio dá pause e play, depois abre o vídeo de novo e, em último caso, passa para a próxima música. Enquanto um anúncio anda, nada é mexido.
- **Com a aba escondida no computador,** quem mantém a conferência em dia é um worker (`nucleo/pulso.js`), porque os temporizadores da página ficam lentos.
- **A música sai 1,2 s antes do fim do vídeo,** para a tela de recomendações do YouTube não aparecer.
- **O player não mostra os controles do YouTube,** porque a barra de tempo tira a música do ao vivo. A exceção é o iPhone (`controlesNoIPhone`, em `js/config.js`): a janelinha flutuante sai do botão de tela cheia do YouTube, e no player deles o botão e a barra são ligados pelo mesmo parâmetro (`controls`).
- **Quem mexe no tempo volta ao ponto.** `Video.saltou` percebe o pulo e `desfazPulo` leva a música de volta. Vale também para os botões de 10 segundos, que o YouTube mostra no celular mesmo sem os controles.
- **Medidas do YouTube no iPhone:** abaixo de 240 px de largura some o botão de tela cheia; a partir de 320 px aparece o de configurações. Por isso a Vitrola tem 244 px e o Vídeo, 318 px.

## Quando algo der errado

Abra o site com `#lab` no fim do endereço e use "Copiar registro do player": ele traz os últimos 150 acontecimentos.
