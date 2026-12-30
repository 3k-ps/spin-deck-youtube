/* Ranking só visual: ordem escolhida pela redação, com comentário dos locutores. Não há votos nem audiência por trás.
   Quando existirem números de verdade, troque `base` e a ordem passa a vir deles.
   `titulo` precisa existir em dados/musicas; o gerador avisa se alguma sair da programação. */
export const RANKING = {
  base: 'editorial',
  geral: [
    ['suvaco', 'September', 'Toquei uma vez e o condomínio inteiro lembrou que dia era.'],
    ['couvert', 'Águas de Março', 'O senhor tenta acompanhar a letra e tropeça na segunda lista.'],
    ['naftalina', 'Jailhouse Rock', 'Levantei da cadeira. Do caixão. Enfim, levantei.'],
    ['corre', 'Levanta e Anda', 'Coloquei na planilha como despesa essencial.'],
    ['marginal', 'Blinding Lights', 'Farol alto, vidro aberto, nenhum lugar para ir.'],
    ['tetano', 'Everlong', 'QUATRO ACORDES E DOIS PONTOS NO SUPERCÍLIO!'],
    ['boleto', 'No Ordinary Love', 'Toca essa que eu esqueço quem me deve, meu bem.'],
    ['gratiluz', 'Trevo (Tu)', 'Chorei em dó maior. Cobrei em real.'],
    ['suvaco', 'Respect', 'O quadril começou antes da bateria. O médico foi avisado.'],
    ['tetano', 'Anna Júlia', 'Todo mundo diz que enjoou. Todo mundo grita o nome.'],
  ],
  radios: {
    boleto: ['No Ordinary Love', 'Tadow', 'Leave the Door Open', 'Baby 95', 'Doo Wop (That Thing)'],
    gratiluz: ['Trevo (Tu)', 'Amei Te Ver', 'Three Little Birds', 'Ho Hey', 'Pra Você Guardei o Amor'],
    tetano: ['Heart-Shaped Box', 'Anna Júlia', 'Everlong', 'Máscara', 'Mulher de Fases'],
    marginal: ['Blinding Lights', 'Tainted Love', 'Take On Me', 'One More Time', 'Enjoy the Silence'],
    corre: ['Levanta e Anda', 'Mun-Rá', 'Vida Loka, Pt. 2', 'Juicy', 'Qual É?'],
    suvaco: ['September', 'Respect', 'Dancing Queen', 'Taj Mahal', 'Burguesinha'],
    couvert: ['Águas de Março', 'Take Five', 'The Girl from Ipanema', 'Feeling Good', 'So What'],
    naftalina: ['Jailhouse Rock', 'Johnny B. Goode', 'Festa de Arromba', 'Twist and Shout', 'Be-Bop-A-Lula'],
  },
};
