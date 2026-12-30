/* Relógio em segundo plano. Os navegadores atrasam os temporizadores de uma aba escondida, mas não os de um worker:
   é ele que mantém a conferência do player em dia no computador. */
setInterval(() => postMessage(0), 1000);
