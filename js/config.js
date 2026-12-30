/* Ajustes gerais da rádio. O que muda o comportamento do site fica aqui, e não espalhado pelo código. */
export const CONFIG = {
  /* aparece no registro do player (#lab) */
  versao: '21',

  programacao: {
    /* quantas músicas tocam entre um comercial e outro */
    musicasPorComercial: 2,
    /* segundos somados a cada item: cobrem o tempo de o vídeo abrir */
    folgaMusica: 1.5,
    folgaComercial: 0.8,
    /* marco zero do ao vivo: todos os aparelhos contam o tempo a partir daqui */
    inicio: Date.UTC(2026, 0, 1),
  },

  player: {
    volumeInicial: 0.3,
    /* O player não mostra os controles do YouTube, porque a barra de tempo tira a música do ponto ao vivo. No iPhone eles
       aparecem: é do botão de tela cheia deles que sai a janelinha flutuante, e o YouTube não mostra o botão sem a barra.
       Quem mexe no tempo é levado de volta ao ponto. */
    controlesNoIPhone: true,
    /* a música seguinte entra um pouco antes de o vídeo acabar: a tela de recomendações do YouTube não chega a aparecer */
    segundosAntesDoFim: 1.2,
    /* No computador a rádio continua com a aba em segundo plano, como uma lista de reprodução do próprio YouTube.
       Em celulares, nunca: ali o vídeo só começa com a página à vista. `false` faz o computador parar também. */
    segundoPlanoNoComputador: true,
  },

  redes: { Instagram: '', TikTok: '', YouTube: '', GitHub: 'https://github.com/3k-ps/spin-deck-youtube' },
};
