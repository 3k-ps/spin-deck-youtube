/* Ranking só visual: ordem escolhida pela redação, com comentário dos locutores. Não há votos nem audiência por trás.
   Quando existirem números de verdade, troque `base` e a ordem passa a vir deles.
   `titulo` precisa existir em dados/musicas; o gerador avisa se alguma sair da programação. */
export const RANKING = {
  base: 'editorial',
  geral: [
    ['suvaco', 'September', 'Toquei uma vez e o condomínio inteiro lembrou que dia era.'],
    ['couvert', 'Águas de Março', 'O senhor tenta acompanhar a letra e tropeça na segunda lista.'],
    ['naftalina', 'Jailhouse Rock', 'Levantei da cadeira. Do caixão. Enfim, levantei.'],
    ['corre', 'AmarElo', 'Coloquei na planilha como despesa essencial.'],
    ['marginal', 'Blinding Lights', 'Farol alto, vidro aberto, nenhum lugar para ir.'],
    ['tetano', 'Smells Like Teen Spirit', 'QUATRO ACORDES E DOIS PONTOS NO SUPERCÍLIO!'],
    ['boleto', 'No Ordinary Love', 'Toca essa que eu esqueço quem me deve, meu bem.'],
    ['gratiluz', 'Trevo (Tu)', 'Chorei em dó maior. Cobrei em real.'],
    ['suvaco', 'Superstition', 'O quadril começou antes da bateria. O médico foi avisado.'],
    ['tetano', 'Anna Júlia', 'Todo mundo diz que enjoou. Todo mundo grita o nome.'],
  ],
  radios: {
    boleto: ['No Ordinary Love', 'Tadow', 'Best Part', 'Baby 95', 'Doo Wop (That Thing)'],
    gratiluz: ['Trevo (Tu)', 'Amei Te Ver', 'Three Little Birds', 'Ho Hey', 'Pra Você Guardei o Amor'],
    tetano: ['Smells Like Teen Spirit', 'Anna Júlia', 'Everlong', 'Máscara', 'Mulher de Fases'],
    marginal: ['Blinding Lights', 'Blue Monday', 'Take On Me', 'One More Time', 'Enjoy the Silence'],
    corre: ['AmarElo', 'Rap é Compromisso', 'Vida Loka, Pt. 2', 'Juicy', 'Qual É?'],
    suvaco: ['September', 'Superstition', 'Le Freak', 'Taj Mahal', 'Burguesinha'],
    couvert: ['Águas de Março', 'Take Five', 'Chega de Saudade', 'Feeling Good', 'So What'],
    naftalina: ['Jailhouse Rock', 'Johnny B. Goode', 'Banho de Lua', 'Twist and Shout', 'La Bamba'],
  },
};
