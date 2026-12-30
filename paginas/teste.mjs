/* Quiz "Qual rádio é você?". Cada opção soma um ponto para duas rádios; cada rádio aparece uma vez por pergunta. */
export const PERGUNTAS = [
  [
    'O despertador tocou. E agora?',
    [
      ['Desligo sem abrir os olhos. Ele que me cobre depois.', ['boleto', 'couvert']],
      ['Já estava de pé. Eu é que acordei o despertador.', ['corre', 'naftalina']],
      ['Ainda não dormi. Isso conta como manhã?', ['marginal', 'suvaco']],
      ['Respiro, agradeço e jogo o celular na parede.', ['gratiluz', 'tetano']],
    ],
  ],
  [
    'Chegou uma cobrança no seu nome. Você:',
    [
      ['Agradece à energia que se manifestou em débito.', ['gratiluz', 'suvaco']],
      ['Grita. Depois procura o boleto.', ['tetano', 'corre']],
      ['Guarda na gaveta, junto com as outras. Elas se fazem companhia.', ['boleto', 'naftalina']],
      ['Paga os dez por cento e discute o resto.', ['couvert', 'marginal']],
    ],
  ],
  [
    'Em uma festa, onde você está?',
    [
      ['Na pista, desde antes de ligarem o som.', ['suvaco', 'tetano']],
      ['Na varanda, tendo uma conversa profunda com a planta.', ['gratiluz', 'marginal']],
      ['Sentado, comentando a música e o salgadinho.', ['couvert', 'naftalina']],
      ['Fui embora sem avisar. Amanhã acordo cedo.', ['boleto', 'corre']],
    ],
  ],
  [
    'Qual objeto define a sua casa?',
    [
      ['Uma extensão ligada em outra extensão.', ['tetano', 'corre']],
      ['Uma taça que ninguém pode usar.', ['couvert', 'suvaco']],
      ['Um baú que range sozinho.', ['naftalina', 'marginal']],
      ['Uma manta no sofá, comigo embaixo.', ['boleto', 'gratiluz']],
    ],
  ],
  [
    'Seu ex mandou "oi". Você responde:',
    [
      ['Nada. Entro no carro e dirijo até outro estado.', ['marginal', 'corre']],
      ['Com um áudio de onze minutos, cantado.', ['tetano', 'suvaco']],
      ['"Que a sua jornada seja leve." E bloqueio.', ['gratiluz', 'couvert']],
      ['"Oi." Três semanas depois.', ['boleto', 'naftalina']],
    ],
  ],
  [
    'Qual é o seu maior talento?',
    [
      ['Fazer uma apresentação inteira no ônibus.', ['corre', 'boleto']],
      ['Girar a taça sem molhar ninguém.', ['couvert', 'gratiluz']],
      ['Dançar com um joelho só.', ['suvaco', 'naftalina']],
      ['Consertar coisas que depois pegam fogo.', ['tetano', 'marginal']],
    ],
  ],
  [
    'Escolha um jantar.',
    [
      ['Coxinha de posto, à meia-luz.', ['marginal', 'suvaco']],
      ['O que sobrou do almoço do que sobrou do jantar.', ['corre', 'boleto']],
      ['Uma ervilha, se for bem apresentada.', ['couvert', 'gratiluz']],
      ['Canja. E o rádio ligado na cozinha.', ['naftalina', 'tetano']],
    ],
  ],
  [
    'Como você quer ser lembrado?',
    [
      ['Pelo volume.', ['tetano', 'suvaco']],
      ['Pela elegância, ainda que parcelada.', ['couvert', 'marginal']],
      ['Eu não quero ser lembrado. Quero dormir.', ['boleto', 'corre']],
      ['Eu pretendo continuar aparecendo.', ['naftalina', 'gratiluz']],
    ],
  ],
];

export const RESULTADOS = {
  boleto: {
    frase: 'Você relaxa com uma competência assustadora.',
    texto:
      'O mundo está pegando fogo e você perguntou se dava para baixar um pouco a luz. Não é preguiça, é gestão de energia. Seus problemas sabem onde você mora, mas têm vergonha de acordar você.',
    forte: 'Dormir em qualquer superfície',
    fraco: 'Abrir envelope',
    par: 'corre',
  },
  gratiluz: {
    frase: 'Você está em paz. Os outros que lutem.',
    texto:
      'Você tem uma planta com nome, um chá para cada assunto e uma calma que irrita no elevador. Perdoa rápido, cancela mais rápido ainda e chama as duas coisas de fluir.',
    forte: 'Responder "gratidão" e encerrar o assunto',
    fraco: 'Grupo do condomínio',
    par: 'tetano',
  },
  tetano: {
    frase: 'Você é um refrão com pernas.',
    texto:
      'Você não entra num lugar, você estreia. Fala alto, ama alto e conserta tomada com fita isolante e fé. Seus amigos reclamam do barulho e somem quando ele para.',
    forte: 'Cantar errado com convicção',
    fraco: 'Contas de luz e curativos',
    par: 'suvaco',
  },
  marginal: {
    frase: 'Você olha pela janela até do lado de fora.',
    texto:
      'Você transforma ida ao mercado em cena de filme. Responde pouco, sente muito e sempre dá mais uma volta no quarteirão. Todo mundo acha você misterioso. Você só não achou vaga.',
    forte: 'Silêncio com trilha sonora',
    fraco: 'Baliza',
    par: 'couvert',
  },
  corre: {
    frase: 'Você descansa em movimento.',
    texto:
      'Você tem três planos, duas agendas e um pão de queijo no bolso. Resolve a vida de todo mundo no caminho e a sua no semáforo. Se parar para respirar, cobra hora extra.',
    forte: 'Fazer caber',
    fraco: 'Férias',
    par: 'boleto',
  },
  suvaco: {
    frase: 'Você já estava dançando antes da pergunta.',
    texto:
      'Você cumprimenta com o ombro e pede licença com o quadril. Onde chega, a temperatura sobe dois graus e a mesa de centro vai para o corredor. Seu joelho pediu demissão, mas você não aceitou.',
    forte: 'Puxar o trenzinho',
    fraco: 'Camisa clara',
    par: 'tetano',
  },
  couvert: {
    frase: 'Você tem opinião até sobre o silêncio.',
    texto:
      'Você sabe o nome do contrabaixista e faz questão de que os outros saibam que sabe. Gosta do que é bom, do que é raro e do que demora. A conta também demora, mas chega.',
    forte: 'Levantar uma sobrancelha',
    fraco: 'Fila do cachorro-quente',
    par: 'marginal',
  },
  naftalina: {
    frase: 'Você nasceu com saudade.',
    texto:
      'Você guarda fita de presente, conta história com nome e sobrenome e acha que hoje em dia ninguém mais sabe dançar. Tem razão nas três. O seu passado liga, e você atende.',
    forte: 'Memória para mágoas e receitas',
    fraco: 'Atualização do aplicativo',
    par: 'gratiluz',
  },
};
