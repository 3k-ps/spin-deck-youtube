/* Anunciantes fictícios da rádio. Usado pelas páginas de anunciantes e, no player, para ligar o comercial à página.
   `arquivo` é o mesmo nome do comercial em estacoes.js, sem pasta nem extensão. */
export const ANUNCIANTES = [
  /* ---------- Boleto Beats ---------- */
  {
    slug: 'ja-vai',
    radio: 'boleto',
    arquivo: 'boleto-beats',
    marca: 'Já Vai',
    ramo: 'Aplicativo de entregas',
    descricao:
      'Já Vai, o aplicativo de entregas que promete. Conheça as taxas, os planos e o entregador que está na esquina desde terça. Anunciante fictício da Boleto Beats.',
    chamada: 'O aplicativo que promete. E só.',
    intro:
      'Bateu fome de madrugada? Peça no Já Vai. O pedido sai quentinho do restaurante, conhece a cidade, faz amizades e chega com saudade de casa.',
    passos: [
      ['Escolha o prato', 'A foto é de outro restaurante, mas a intenção é a mesma.'],
      ['Acompanhe no mapa', 'A motinho anda, para, atravessa um rio. É só o desenho.'],
      ['Desça para buscar', 'O portão é o ponto de encontro oficial de quem já desistiu.'],
    ],
    ficha: [
      ['Tempo de entrega', 'De 30 minutos a uma lembrança'],
      ['Área atendida', 'A esquina'],
      ['Temperatura na chegada', 'Ambiente, com esperança'],
      ['Atendimento', '"Só um momento, por favor"'],
    ],
    planos: [
      ['Já Vai', 'taxa de entrega', 'O pedido sai. É tudo o que podemos garantir.'],
      ['Já Vai Mesmo', '+ taxa de chuva', 'Vale também em dia de sol, por precaução.'],
      ['Tô Chegando', '+ taxa de esperança', 'O entregador manda áudio.'],
    ],
    simula: {
      pergunta: 'Há quanto tempo você está esperando?',
      min: 5,
      max: 180,
      passo: 5,
      inicio: 30,
      sufixo: ' min',
      respostas: [
        [20, 'Seu pedido foi confirmado. O restaurante ainda não sabe.'],
        [45, 'Está na esquina.'],
        [90, 'Continua na esquina. É uma esquina muito boa.'],
        [140, 'O entregador constituiu família na esquina.'],
        [180, 'Já vai fazer aniversário. Leve um bolo quando descer.'],
      ],
    },
    avaliacoes: [
      ['Pediu um lanche em maio', 5, 'Chegou frio, mas chegou diferente. Amadureceu no caminho.'],
      ['Mora na esquina', 1, 'Nunca vi ninguém aqui.'],
      ['Só queria a sobremesa', 3, 'Veio a sobremesa de outra pessoa. Era melhor que a minha.'],
    ],
    letras: 'Imagens meramente otimistas. A previsão de entrega é uma opinião.',
    roteiro: [
      [
        'Locutor',
        'Bateu fome de madrugada? Peça no Já Vai, o aplicativo que promete. E só promete. O seu pedido sai quentinho do restaurante e chega com saudade de casa.',
      ],
      ['Entregador', 'Tô na esquina, chefe.'],
      [
        'Locutor',
        'Ele não está na esquina. Ele nunca esteve na esquina. Já Vai: taxa de entrega, taxa de chuva e taxa de esperança.',
      ],
    ],
  },
  {
    slug: 'vai-que-da',
    radio: 'boleto',
    arquivo: 'boleto-vaiqueda-3',
    marca: 'Vai Que Dá',
    ramo: 'Aplicativo de apostas',
    descricao:
      'Vai Que Dá, a sátira do aplicativo de apostas que multiplica seu dinheiro por zero. Faça as contas no simulador. Anunciante fictício da Boleto Beats.',
    chamada: 'Multiplica o seu dinheiro. Por zero.',
    intro:
      'Acabou o salário no dia cinco e o mês ainda tem vinte e cinco? Entre com o décimo terceiro e saia devendo o décimo quarto. É matemática, só que contra você.',
    passos: [
      ['Aposte pouco', 'Dez reais, só para ver como é. Todo mundo começa vendo como é.'],
      ['Recupere o prejuízo', 'Com um prejuízo maior, que dá mais vontade de recuperar.'],
      ['Explique em casa', 'Essa etapa não tem tutorial.'],
    ],
    ficha: [
      ['Aposta mínima', 'R$ 10'],
      ['Aposta máxima', 'A casa da sua mãe'],
      ['Chance de ganhar', 'Existe, na propaganda'],
      ['Saque', 'Em análise, como o seu casamento'],
    ],
    planos: [
      ['Curioso', 'R$ 10', 'Você perde e acha graça.'],
      ['Agora Recupera', 'o salário', 'Você perde e acha um padrão.'],
      ['Vai Que Dá', 'a geladeira', 'Você perde e acha um advogado.'],
    ],
    simula: {
      pergunta: 'Quanto você quer apostar?',
      min: 10,
      max: 5000,
      passo: 10,
      inicio: 200,
      prefixo: 'R$ ',
      respostas: [
        [100, 'Retorno estimado: R$ 0. Mas foi divertido, né?'],
        [600, 'Retorno estimado: R$ 0 e uma teoria sobre horários bons.'],
        [2000, 'Retorno estimado: R$ 0. A geladeira pediu para conversar.'],
        [4000, 'Retorno estimado: R$ 0. Sua esposa também calculou.'],
        [5000, 'Retorno estimado: R$ 0. Sua mãe já está embalando a louça.'],
      ],
    },
    avaliacoes: [
      ['Quase ganhou', 5, 'Quase ganhei quarenta vezes. Isso é praticamente uma carreira.'],
      ['Ex-dono de moto', 2, 'O aplicativo é rápido. A moto foi embora em segundos.'],
      ['A mãe', 1, 'Meu filho, volta para casa. Ah, não. Não tem mais casa.'],
    ],
    letras: 'Este aplicativo não existe e aqui não se aposta nada.',
    serio:
      'Falando sério: aposta de verdade vicia. Se o jogo está fazendo mal a você ou a alguém próximo, os Jogadores Anônimos têm grupos gratuitos no Brasil, e o SUS atende pelo CAPS da sua cidade.',
    roteiro: [
      [
        'Locutor',
        'Acabou o salário no dia cinco? Joga no Vai Que Dá, o aplicativo que multiplica o seu dinheiro por zero. Você entra com o décimo terceiro e sai devendo o décimo quarto.',
      ],
      ['Apostador', 'Só mais uma, agora eu recupero!'],
      [
        'Locutor',
        'Ele não vai recuperar. Nem o dinheiro, nem a esposa, nem a geladeira. Vai Que Dá: aposta mínima, dez reais. Aposta máxima, a casa da sua mãe.',
      ],
    ],
  },
  {
    slug: 'credito-respira',
    radio: 'boleto',
    arquivo: 'boleto-respira-3',
    marca: 'Crédito Respira',
    ramo: 'Empréstimo pessoal, muito pessoal',
    descricao:
      'Crédito Respira junta todas as suas dívidas numa só, com alguém que sabe onde você mora. Simule e desista. Anunciante fictício da Boleto Beats.',
    chamada: 'Aproveite que respirar ainda é de graça.',
    intro:
      'Está devendo para todo mundo? Com o Crédito Respira você passa a dever para um só. A diferença é que esse sabe onde você mora, a que horas sai e o nome do cachorro.',
    passos: [
      ['Peça agora', 'O dinheiro cai na hora.'],
      ['Relaxe por um instante', 'O juro cai em cima.'],
      ['Chegue ao fim do mês', 'Quem cai é você.'],
    ],
    ficha: [
      ['Taxa de juros', 'Sim'],
      ['Documentos', 'RG, comprovante de residência e um exame de sangue'],
      ['Garantia', 'O rim, já aprovado na análise'],
      ['Prazo', 'Até o fim. O seu.'],
    ],
    planos: [
      ['Fôlego Curto', 'R$ 500', 'Resolve o problema de hoje e contrata o de amanhã.'],
      ['Nó na Garganta', 'R$ 5 mil', 'Inclui ligações às sete da manhã, com nome e sobrenome.'],
      ['Último Suspiro', 'o que tiver', 'Fala direto com o gerente. Ele está na sua calçada.'],
    ],
    simula: {
      pergunta: 'Em quantas parcelas você quer pagar?',
      min: 1,
      max: 120,
      passo: 1,
      inicio: 12,
      sufixo: 'x',
      respostas: [
        [1, 'À vista? Nosso sistema não reconhece essa palavra.'],
        [12, 'Aprovado. Você paga duas vezes o valor e fica devendo um favor.'],
        [48, 'Aprovado. Seu filho mais velho já pode assinar?'],
        [90, 'Aprovado. A dívida terá idade para dirigir.'],
        [120, 'Aprovado. Nossos netos vão se conhecer na cobrança.'],
      ],
    },
    avaliacoes: [
      ['Dorme de tênis', 4, 'Atendimento muito presente. Presente até demais.'],
      ['Tem um rim', 3, 'Rápido e sem burocracia. A cicatriz ficou discreta.'],
      ['Mudou de cidade', 5, 'Mandaram um cartão de boas-vindas no endereço novo.'],
    ],
    letras: 'Crédito sujeito a aprovação e a visita. Leia o contrato sentado.',
    roteiro: [
      [
        'Locutor',
        'Está devendo para todo mundo? Com o Crédito Respira, você passa a dever para um só. Mas esse sabe onde você mora. O dinheiro cai na hora, o juro cai em cima e, no fim do mês, você cai duro.',
      ],
      ['Cliente', 'Moço, e se eu não conseguir pagar?'],
      ['Atendente', 'Sem problema, senhor. O seu rim já foi aprovado na análise.'],
      ['Locutor', 'Crédito Respira. Aproveita que respirar ainda é de graça.'],
    ],
  },
  /* ---------- Gratiluz FM ---------- */
  {
    slug: 'retiro-vazio-pleno',
    radio: 'gratiluz',
    arquivo: 'gratiluz-fm',
    marca: 'Retiro Vazio Pleno',
    ramo: 'Retiro espiritual com maquininha',
    descricao:
      'Sete dias em silêncio, dormindo no chão, por R$ 12 mil. Conheça o Retiro Vazio Pleno e seus pacotes de desapego. Anunciante fictício da Gratiluz FM.',
    chamada: 'Desapegue do seu dinheiro. Nós já nos apegamos.',
    intro:
      'Respire fundo e aproveite: é a última coisa grátis desta página. São sete dias em silêncio, dormindo no chão, longe de tudo o que faz mal, como comida.',
    passos: [
      ['Entregue o celular', 'Depois do Pix. Primeiro o Pix.'],
      ['Silencie a mente', 'E a boca, principalmente se for para falar do almoço.'],
      ['Volte transformado', 'Mais leve. Cerca de oito quilos.'],
    ],
    ficha: [
      ['Duração', '7 dias, sensação térmica de 40'],
      ['Acomodação', 'Chão, com vista para o teto'],
      ['Refeições', 'Uma ideia de lentilha'],
      ['Investimento', 'R$ 12 mil, porque "preço" é uma palavra densa'],
    ],
    planos: [
      ['Vazio', 'R$ 12 mil', 'Chão compartilhado e silêncio coletivo.'],
      ['Vazio Pleno', 'R$ 18 mil', 'Chão individual. O vazio é o mesmo.'],
      ['Pleno Mesmo', 'R$ 25 mil', 'Tem travesseiro, mas a gente julga.'],
    ],
    simula: {
      pergunta: 'Há quantos dias você está em silêncio?',
      min: 0,
      max: 7,
      passo: 1,
      inicio: 2,
      sufixo: ' dias',
      respostas: [
        [0, 'Você ainda está falando. Sentimos daqui.'],
        [2, 'Você começou a ouvir o próprio estômago. É o mestre interior.'],
        [4, 'Você perdoou seu pai, seu chefe e uma cadeira.'],
        [6, 'Você viu Deus. Ele perguntou do reembolso.'],
        [7, 'Parabéns, acabou. A diária extra foi debitada em silêncio.'],
      ],
    },
    avaliacoes: [
      ['Voltou com outro nome', 5, 'Encontrei a mim mesmo. Estava com fome.'],
      ['Roncou no segundo dia', 2, 'Fui advertida por fazer barulho dormindo. Por bilhete.'],
      ['Contador', 1, 'Tentei declarar no imposto de renda como perda total.'],
    ],
    letras: 'Não devolvemos valores. Devolvemos perguntas.',
    roteiro: [
      [
        'Mestra',
        'Respire fundo. Aproveite, é a última coisa grátis deste anúncio. No Retiro Vazio Pleno você passa sete dias calado, dormindo no chão, por apenas doze mil reais.',
      ],
      ['Aluno', 'Mestra, eu tô com fome.'],
      [
        'Mestra',
        'Isso não é fome, meu amor. É o seu ego pedindo arroz. Vazio Pleno: desapegue do seu dinheiro. Nós já nos apegamos.',
      ],
    ],
  },
  {
    slug: 'metodo-abundancia',
    radio: 'gratiluz',
    arquivo: 'gratiluz-abundancia-3',
    marca: 'Método Abundância',
    ramo: 'Curso de prosperidade',
    descricao:
      'O curso que deixou uma pessoa rica em 30 dias: a professora. Conheça os módulos do Método Abundância. Anunciante fictício da Gratiluz FM.',
    chamada: 'O universo conspira e eu mando o boleto.',
    intro:
      'Feche os olhos. Sinta paz. Agora digite a sua senha. O Método Abundância já deixou uma pessoa rica em trinta dias, e a professora agradece a sua energia.',
    passos: [
      ['Visualize a riqueza', 'De olhos fechados, para não ver o extrato.'],
      ['Repita a frase do dia', '"Eu mereço", em voz alta, na fila do banco.'],
      ['Indique três amigos', 'Eles também merecem. E a professora merece três vezes.'],
    ],
    ficha: [
      ['Carga horária', '40 horas, sendo 39 de depoimento'],
      ['Certificado', 'Em papel perolado'],
      ['Pré-requisito', 'Limite no cartão'],
      ['Aluna mais rica', 'A professora'],
    ],
    planos: [
      ['Semente', '12x de R$ 97', 'Você planta. Ela colhe.'],
      ['Colheita', '12x de R$ 497', 'Acesso ao grupo onde todos dizem que está funcionando.'],
      ['Mentoria do Universo', '"me chama no direct"', 'O preço só é revelado a quem não vai perguntar.'],
    ],
    simula: {
      pergunta: 'Quanto você acredita no método?',
      min: 0,
      max: 100,
      passo: 5,
      inicio: 50,
      sufixo: '%',
      respostas: [
        [10, 'É por isso que não dá certo. Compre o módulo de crenças limitantes.'],
        [40, 'O universo percebeu a sua dúvida e cobrou juros.'],
        [70, 'Quase lá. Só falta o módulo que explica o que falta.'],
        [95, 'A abundância chegou. Na conta dela.'],
        [100, 'Você está pronto para vender este curso.'],
      ],
    },
    avaliacoes: [
      ['Manifestou tempo livre', 5, 'Perdi o emprego na aula 3 e ganhei uma palavra bonita para isso.'],
      ['Quadro dos sonhos na parede', 3, 'Colei uma lancha no quadro. Agora devo uma lancha.'],
      ['A professora', 5, 'Mudou a minha vida.'],
    ],
    letras: 'Resultados individuais. De um indivíduo.',
    roteiro: [
      [
        'Mestra',
        'Feche os olhos. Sinta paz. Agora digite a sua senha. Chegou o Método Abundância, o curso que deixa uma pessoa rica em trinta dias. No caso, a professora.',
      ],
      ['Aluna', 'Mestra, eu perdi o emprego.'],
      [
        'Mestra',
        'Você não perdeu o emprego, meu amor. Você manifestou tempo livre. Método Abundância: o universo conspira e eu mando o boleto.',
      ],
    ],
  },
  {
    slug: 'plano-luz-interior',
    radio: 'gratiluz',
    arquivo: 'gratiluz-luz-3',
    marca: 'Plano de Saúde Luz Interior',
    ramo: 'Plano de saúde sem saúde',
    descricao:
      'Sem médico, sem exame e sem hospital, mas o chá de camomila é à vontade. Veja a cobertura do Plano Luz Interior. Anunciante fictício da Gratiluz FM.',
    chamada: 'Viu uma luz no fim do túnel? É o nosso caixa.',
    intro:
      'Está sentindo dor? Agradeça. É o seu corpo pedindo um plano mais caro. No Luz Interior não tem médico, não tem exame e não tem hospital, o que acabou com as filas.',
    passos: [
      ['Ligue para a central', 'Uma gravação vai perguntar o que você sente. E por que insiste em sentir.'],
      ['Receba o diagnóstico', 'É emocional. É sempre emocional.'],
      ['Tome o chá', 'Camomila à vontade, inclusive para fraturas.'],
    ],
    ficha: [
      ['Rede credenciada', 'Uma senhora com um cristal'],
      ['Carência', 'Afetiva'],
      ['Cobre internação', 'Cobre com um lencinho'],
      ['Emergência', 'Respire e retorne na segunda'],
    ],
    planos: [
      ['Vela', 'R$ 390/mês', 'Uma luz simbólica no seu nome.'],
      ['Lamparina', 'R$ 890/mês', 'Inclui chá e um tapinha nas costas.'],
      ['Farol', 'R$ 1.990/mês', 'O tapinha é de um médico formado. Em Direito.'],
    ],
    simula: {
      pergunta: 'De zero a dez, quanto dói?',
      min: 0,
      max: 10,
      passo: 1,
      inicio: 4,
      respostas: [
        [0, 'Suspeito. Vamos reajustar por prevenção.'],
        [3, 'Chá de camomila.'],
        [6, 'Chá de camomila, olhando para o horizonte.'],
        [9, 'Chá de camomila duplo. A sua perna só escolheu outro caminho.'],
        [10, 'Está vendo a luz? Pode vir, aceitamos débito.'],
      ],
    },
    avaliacoes: [
      ['Perna em outro caminho', 2, 'Pedi um raio X. Me mandaram um raio de sol.'],
      ['Hidratado', 4, 'Nunca tomei tanto chá. Nunca fui tanto ao banheiro.'],
      ['Gestante', 1, 'Disseram que o bebê viria quando se sentisse chamado.'],
    ],
    letras:
      'Reajuste anual conforme a lua. Plano inventado: se algo doer de verdade, procure um médico de verdade.',
    roteiro: [
      [
        'Mestra',
        'Está sentindo dor? Agradeça. É o seu corpo pedindo um plano mais caro. No Plano de Saúde Luz Interior não tem médico, não tem exame e não tem hospital. Mas o chazinho de camomila é à vontade.',
      ],
      ['Cliente', 'Mestra, eu quebrei a perna.'],
      [
        'Mestra',
        'A sua perna não quebrou, querido. Ela só escolheu outro caminho. Luz Interior: se aparecer uma luz no fim do túnel, pode ir. É o nosso caixa.',
      ],
    ],
  },
  /* ---------- Rádio Tétano ---------- */
  {
    slug: 'energetico-coice',
    radio: 'tetano',
    arquivo: 'radio-tetano',
    marca: 'Energético Coice',
    ramo: 'Bebida energética e obras',
    descricao:
      'Energético Coice, o tapa que vem de dentro. Uma lata reforma a casa, duas reformam a do vizinho. Meça a sua dose. Anunciante fictício da Rádio Tétano.',
    chamada: 'O tapa que vem de dentro.',
    intro:
      'Está com sono? Está com preguiça? Toma um Coice. Com uma latinha, você reforma a casa. Com duas, a casa era do vizinho.',
    passos: [
      ['Abra a lata', 'Longe do rosto, de metais e de quem você ama.'],
      ['Beba de uma vez', 'Se parar para pensar, não bebe.'],
      ['Afaste os móveis', 'Eles não têm culpa.'],
    ],
    ficha: [
      ['Sabor', 'Pilha com notas de arrependimento'],
      ['Cafeína', 'Medida em cavalos'],
      ['Duração do efeito', 'Até terça'],
      ['Contraindicado para', 'Quem tem paz de espírito'],
    ],
    planos: [
      ['Coice Mansinho', '269 ml', 'Você arruma a gaveta de cabos.'],
      ['Coice', '473 ml', 'Você troca o piso às três da manhã.'],
      ['Coice de Mula', '2 litros', 'Você discute com o prédio. E ganha.'],
    ],
    simula: {
      pergunta: 'Quantas latas você tomou?',
      min: 0,
      max: 8,
      passo: 1,
      inicio: 1,
      sufixo: ' latas',
      respostas: [
        [0, 'Você ainda pisca. Que saudade disso.'],
        [1, 'Você reformou a casa.'],
        [2, 'A casa era do vizinho.'],
        [5, 'Você consegue ouvir as cores. A azul está desafinada.'],
        [8, 'Você chegou ontem. Avise a si mesmo.'],
      ],
    },
    avaliacoes: [
      ['Pedreiro acidental', 5, 'Tomei para ver um filme. Construí o cinema.'],
      ['Médico', 4, 'Derrete colher. Tomei outra.'],
      ['Vizinho', 1, 'Eu tinha uma parede.'],
    ],
    letras: 'Não deixe ao alcance de crianças, idosos e furadeiras.',
    roteiro: [
      [
        'Locutor',
        'Tá com sono? Tá com preguiça? Toma Coice, o energético que te dá um tapa por dentro. Uma latinha, você reforma a casa. Duas latinhas, a casa era do vizinho.',
      ],
      ['Médico', 'Como médico, preciso avisar que isso derrete colher.'],
      [
        'Locutor',
        'Fica quieto, doutor, toma também! Energético Coice. Proibido para quem tem paz de espírito.',
      ],
    ],
  },
  {
    slug: 'academia-ruptura',
    radio: 'tetano',
    arquivo: 'tetano-ruptura-3',
    marca: 'Academia Ruptura',
    ramo: 'Musculação e ortopedia',
    descricao:
      'Academia Ruptura, a única que te deixa rasgado por dentro. Veja planos, treinos e o que você perde em cada mês. Anunciante fictício da Rádio Tétano.',
    chamada: 'O corpo dos seus sonhos, na cama do hospital.',
    intro:
      'Está se sentindo fraco? Está se sentindo mole? Vem para a Ruptura, a única academia que te deixa rasgado por dentro. O aquecimento é a assinatura do contrato.',
    passos: [
      ['Primeiro mês', 'Você perde a vergonha.'],
      ['Segundo mês', 'Você perde o joelho.'],
      ['Terceiro mês', 'Você perde o prazo para cancelar.'],
    ],
    ficha: [
      ['Aparelhos', 'Dois. Um está em manutenção, o outro está em alguém'],
      ['Professor', 'Formado em gritar'],
      ['Estacionamento', 'Vaga para ambulância'],
      ['Cancelamento', 'Pessoalmente, no alto da escada'],
    ],
    planos: [
      ['Distensão', 'R$ 89/mês', 'Acesso livre e saída carregada.'],
      ['Hérnia', 'R$ 129/mês', 'Com acompanhamento: alguém filma.'],
      ['Ruptura Total', 'R$ 199/mês', 'Inclui toalha, gesso e autógrafos.'],
    ],
    simula: {
      pergunta: 'Quanto você quer levantar?',
      min: 0,
      max: 300,
      passo: 5,
      inicio: 40,
      sufixo: ' kg',
      respostas: [
        [0, 'Levantar da cama também conta. Mais ou menos.'],
        [40, 'O professor bocejou.'],
        [100, 'Você ouviu um estalo. Foi o banco. Vamos dizer que foi o banco.'],
        [200, 'Hoje era dia de perna. Agora é dia de braço.'],
        [300, 'O peso subiu. Você ficou. Bonito de ver.'],
      ],
    },
    avaliacoes: [
      ['Treina deitado', 5, 'Não sinto as pernas. O professor disse que é evolução.'],
      ['Fisioterapeuta da rua', 5, 'Graças à Ruptura, comprei minha segunda casa.'],
      ['Tentou cancelar', 1, 'O setor de cancelamento é no quinto andar e o elevador é o treino.'],
    ],
    letras: 'Consulte um médico antes, durante e principalmente depois.',
    roteiro: [
      [
        'Locutor',
        'Tá se sentindo fraco? Tá se sentindo mole? Vem pra Academia Ruptura, a única que te deixa rasgado por dentro. No primeiro mês, você perde a vergonha. No segundo mês, você perde o joelho.',
      ],
      ['Aluno', 'Professor, eu não estou sentindo as pernas!'],
      ['Professor', 'Ótimo! Então hoje é dia de braço!'],
      ['Locutor', 'Academia Ruptura: o corpo dos seus sonhos, na cama do hospital.'],
    ],
  },
  {
    slug: 'doutor-alicate',
    radio: 'tetano',
    arquivo: 'tetano-alicate-3',
    marca: 'Doutor Alicate',
    ramo: 'Odontologia de impacto',
    descricao:
      'Doutor Alicate arranca primeiro e pergunta depois. Um dente por R$ 50, a boca inteira por R$ 80, com balde. Anunciante fictício da Rádio Tétano.',
    chamada: 'Sorria enquanto ainda dá.',
    intro:
      'Está com dor de dente e sem dinheiro? Corre para o Doutor Alicate, o dentista que arranca primeiro e pergunta depois. Quase sempre pergunta "era esse?".',
    passos: [
      ['Sente na cadeira', 'É de praia, mas reclina.'],
      ['Aponte o dente', 'É uma sugestão. O doutor é aberto a sugestões.'],
      ['Leve o balde', 'Brinde na boca completa.'],
    ],
    ficha: [
      ['Anestesia', 'Rádio alto'],
      ['Formação', 'Mecânica, com especialização em caminhão'],
      ['Um dente', 'R$ 50'],
      ['Boca inteira', 'R$ 80, e você ainda leva o balde'],
    ],
    planos: [
      ['Avulso', 'R$ 50', 'Um dente. Não garantimos qual.'],
      ['Meia Boca', 'R$ 65', 'O nome descreve o serviço.'],
      ['Boca Inteira', 'R$ 80', 'Sai mais barato e nunca mais dói.'],
    ],
    simula: {
      pergunta: 'Quantos dentes você ainda tem?',
      min: 0,
      max: 32,
      passo: 1,
      inicio: 28,
      sufixo: ' dentes',
      respostas: [
        [0, 'Cliente fidelidade! A sopa é por nossa conta.'],
        [8, 'O doutor está terminando. Aguente firme com os que restam.'],
        [20, 'Já dá para assobiar em duas notas.'],
        [31, 'Qual dói? Não importa, a gente chega nele.'],
        [32, 'O doutor viu você entrar e estalou os dedos.'],
      ],
    },
    avaliacoes: [
      ['Fala xerto', 4, 'Muito atenxioso. Recomendo a todox.'],
      ['Não era esse', 2, 'No quinto ele acertou. Tem que valorizar a persistência.'],
      ['Usa o balde até hoje', 5, 'Balde excelente.'],
    ],
    letras: 'Consultas com hora marcada e lugar aproximado.',
    roteiro: [
      [
        'Locutor',
        'Tá com dor de dente? Tá sem dinheiro? Corre pro Doutor Alicate, o dentista que arranca primeiro e pergunta depois! Um dente é cinquenta reais. A boca inteira sai por oitenta, e você ainda leva o balde.',
      ],
      ['Paciente', 'Doutor, não é esse dente!'],
      ['Doutor Alicate', 'Calma, campeão, eu chego nele.'],
      ['Locutor', 'Doutor Alicate: sorria enquanto ainda dá.'],
    ],
  },
  /* ---------- Marginal FM ---------- */
  {
    slug: 'seda-ego',
    radio: 'marginal',
    arquivo: 'marginal-fm',
    marca: 'Sedã Ego',
    ramo: 'Automóveis e aparências',
    descricao:
      'Sedã Ego, o carro que já sai da loja com o nome sujo. Estique o carro, compare as versões e impressione quem não gosta de você. Anunciante fictício da Marginal FM.',
    chamada: 'Impressione quem não gosta de você.',
    intro:
      'Chegou o Sedã Ego, o único carro que já sai da loja com o nome sujo. Acelera em quatro segundos e passa os próximos quatro anos na oficina, onde também chama muita atenção.',
    passos: [
      ['Escolha a cor', 'Preto. As outras são para quem é feliz.'],
      ['Assine o contrato', 'Sessenta vezes a mesma assinatura e um suspiro.'],
      ['Passe devagar', 'Na frente da casa da pessoa. Ela mudou, mas passe.'],
    ],
    ficha: [
      ['0 a 100', '4 segundos'],
      ['100 a oficina', '9 segundos'],
      ['Porta-malas', 'Cabe o orgulho, se for dobrado'],
      ['Dono', 'O banco'],
    ],
    planos: [
      ['Ego', '60x sem pensar', 'Rodas grandes, conversa pequena.'],
      ['Ego Ferido', '72x com entrada', 'Liga o pisca-alerta quando alguém ultrapassa.'],
      ['Alter Ego', '84x em outro nome', 'Tem teto solar, para gritar melhor.'],
    ],
    simula: {
      tipo: 'carro',
      pergunta: 'De que tamanho está o seu ego hoje?',
      min: 0,
      max: 100,
      passo: 1,
      inicio: 35,
      sufixo: '%',
      respostas: [
        [10, 'Cabe na vaga. Cabe até no bolso.'],
        [40, 'Já dá para estacionar em duas vagas sem pedir desculpa.'],
        [70, 'O manobrista chamou outro manobrista.'],
        [95, 'Você ainda está na garagem e o capô já chegou.'],
        [100, 'O carro tem CEP. A parcela também.'],
      ],
    },
    avaliacoes: [
      ['Dono do carro, segundo ele', 5, 'Meu vizinho olhou. Valeu cada uma das 60 parcelas.'],
      ['Esposa', 2, 'O carro é do banco. O desespero é nosso.'],
      ['Vizinho', 3, 'Eu estava olhando o guincho.'],
    ],
    letras: 'Foto ilustrativa. Vida ilustrativa.',
    roteiro: [
      [
        'Locutor',
        'Chegou o novo Sedã Ego, o único carro que já sai da loja com o nome sujo. Vai de zero a cem em quatro segundos e passa os próximos quatro anos na oficina.',
      ],
      ['Esposa', 'Amor, esse carro aqui é nosso?'],
      ['Vendedor', 'Não, senhora, é do banco. Só o desespero é de vocês.'],
      ['Locutor', 'Compre um Sedã Ego. Impressione quem não gosta de você.'],
    ],
  },
  {
    slug: 'seguradora-talvez',
    radio: 'marginal',
    arquivo: 'marginal-talvez-3',
    marca: 'Seguradora Talvez',
    ramo: 'Seguros, dependendo',
    descricao:
      'Cobertura completa contra roubo, incêndio e batida, exceto em caso de roubo, incêndio ou batida. Conheça a Seguradora Talvez. Anunciante fictício da Marginal FM.',
    chamada: 'Se precisar, ligue. A gente adora ouvir tocar.',
    intro:
      'Bateu o carro? A Seguradora Talvez está com você. Talvez. São quarenta anos ao lado do cliente, do outro lado da linha, em silêncio.',
    passos: [
      ['Sofra o sinistro', 'Escolha um que não esteja na lista. A lista é secreta.'],
      ['Ligue para a central', 'A música de espera é ótima e tem três atos.'],
      ['Aguarde o perito', 'Ele vai olhar o carro e dizer "nossa".'],
    ],
    ficha: [
      ['Cobre', 'Roubo, incêndio e batida'],
      ['Exceto', 'Roubo, incêndio e batida'],
      ['Guincho', 'Um amigo com corda'],
      ['Tempo de espera', 'Uma sinfonia'],
    ],
    planos: [
      ['Quem Sabe', 'R$ 99/mês', 'Cobre o carro parado, desligado e na sua imaginação.'],
      ['Provavelmente', 'R$ 189/mês', 'Atende o telefone. Não fala.'],
      ['Quase Certo', 'R$ 299/mês', 'Diz "vamos verificar" com uma voz muito boa.'],
    ],
    simula: {
      pergunta: 'Há quantos minutos você está na linha?',
      min: 0,
      max: 240,
      passo: 5,
      inicio: 15,
      sufixo: ' min',
      respostas: [
        [5, 'Sua ligação é muito importante para nós. Por isso não vamos estragar atendendo.'],
        [40, 'Digite 1 para continuar esperando. Digite 2 para esperar.'],
        [100, 'Você é o próximo. Todos são o próximo.'],
        [200, 'O atendente se aposentou. Teve bolo.'],
        [240, 'Seu carro foi encontrado por outra pessoa, que está gostando muito.'],
      ],
    },
    avaliacoes: [
      ['Levaram o carro', 3, 'Disseram que era um problema a menos. E era.'],
      ['Está na linha desde março', 4, 'A música de espera cresceu em mim.'],
      ['Bateu parado', 1, 'Negaram porque o poste tinha intenção.'],
    ],
    letras: 'Esta cláusula anula a anterior e desconfia da próxima.',
    roteiro: [
      [
        'Locutor',
        'Bateu o carro? A Seguradora Talvez está com você. Talvez. Cobertura completa contra roubo, incêndio e batida, exceto em caso de roubo, incêndio ou batida.',
      ],
      ['Cliente', 'Moço, levaram o meu carro!'],
      ['Atendente', 'Que ótimo, senhora! Um problema a menos.'],
      ['Locutor', 'Seguradora Talvez. Se precisar, ligue. A gente adora ouvir tocar.'],
    ],
  },
  {
    slug: 'residencial-sufoco',
    radio: 'marginal',
    arquivo: 'marginal-sufoco-3',
    marca: 'Residencial Sufoco',
    ramo: 'Imóveis compactados',
    descricao:
      'Doze metros quadrados de puro luxo, com o quarto do bebê na gaveta. Visite o decorado do Residencial Sufoco. Anunciante fictício da Marginal FM.',
    chamada: '35 anos pagando para ter onde cair morto.',
    intro:
      'Quarenta anos na cara e ainda mora com a mãe? Da cama, você frita um ovo. Do vaso, você abre a porta. Da janela, você vê o vizinho chorando pela mesma parcela.',
    passos: [
      ['Visite o decorado', 'Um de cada vez. O corretor espera na escada.'],
      ['Escolha a planta', 'Uma suculenta. Só cabe suculenta.'],
      ['Receba as chaves', 'Deixe uma do lado de fora, para o ar entrar.'],
    ],
    ficha: [
      ['Área total', '12 m², contando o pé-direito'],
      ['Quarto do bebê', 'A gaveta, com vista para a pia'],
      ['Varanda', 'Ponha a mão para fora'],
      ['Financiamento', '35 anos'],
    ],
    planos: [
      ['Studio', '12 m²', 'Sala, quarto e cozinha no mesmo pensamento.'],
      ['Studio Compacto', '8 m²', 'Você dorme em pé, como os cavalos e os vencedores.'],
      ['Studio Conceito', '4 m²', 'O morador é decorativo.'],
    ],
    simula: {
      pergunta: 'Quantas pessoas vão morar?',
      min: 1,
      max: 6,
      passo: 1,
      inicio: 2,
      sufixo: ' pessoas',
      respostas: [
        [1, 'Perfeito, desde que não traga os sapatos.'],
        [2, 'Um inspira enquanto o outro expira.'],
        [3, 'O bebê fica na gaveta de cima. A de baixo é a despensa.'],
        [5, 'Empilhem por idade.'],
        [6, 'Parabéns, vocês são uma parede estrutural.'],
      ],
    },
    avaliacoes: [
      ['Mora na cozinha e no quarto', 4, 'Virei na cama e lavei a louça.'],
      ['Vizinho de janela', 5, 'Choramos juntos toda sexta. Virou amizade.'],
      ['Trouxe um sofá', 1, 'Agora moro no corredor. O sofá está bem.'],
    ],
    letras: 'Móveis do decorado feitos em escala. Corretor também.',
    roteiro: [
      [
        'Locutor',
        'Quarenta anos na cara e ainda mora com a mãe? Chegou o Residencial Sufoco, doze metros quadrados de puro luxo. Da cama, você frita um ovo. Do vaso, você abre a porta. E, da janela, você vê o vizinho chorando pela mesma parcela.',
      ],
      ['Cliente', 'Moço, e onde fica o quarto do bebê?'],
      ['Corretor', 'É aquela gaveta, senhora. Com vista pra pia.'],
      [
        'Locutor',
        'Residencial Sufoco: trinta e cinco anos pagando pra, finalmente, ter um lugar pra cair morto.',
      ],
    ],
  },
  /* ---------- Corre FM ---------- */
  {
    slug: 'se-vira',
    radio: 'corre',
    arquivo: 'corre-sevira',
    marca: 'Se Vira',
    ramo: 'Aplicativo de trabalho por conta própria e risco',
    descricao:
      'Se Vira, o aplicativo em que o patrão não tem nem rosto. Você entra com a moto, a gasolina e a coluna. Anunciante fictício da Corre FM.',
    chamada: 'O futuro do trabalho, sem o trabalho de ter futuro.',
    intro:
      'Cansou de ter patrão? Seja parceiro do Se Vira, o aplicativo em que o patrão não tem nem rosto. Você entra com a moto, com a gasolina e com a coluna. A gente entra com a taxa.',
    passos: [
      ['Cadastre a moto', 'E a coluna, em campo obrigatório.'],
      ['Aceite a corrida', 'Você tem quatro segundos e nenhum contexto.'],
      ['Avalie a experiência', 'A sua nota não aparece. A do cliente, sim.'],
    ],
    ficha: [
      ['Vínculo', 'Emocional'],
      ['Horário', 'O que você quiser, desde que seja agora'],
      ['Férias', 'O tempo do semáforo'],
      ['Patrão', 'Um botão'],
    ],
    planos: [
      ['Parceiro', '30% de taxa', 'Você é dono do próprio negócio. O negócio é nosso.'],
      ['Parceiro Ouro', '35% de taxa', 'Mesmas corridas, com uma estrelinha.'],
      ['Parceiro Lenda', '40% de taxa', 'Seu nome aparece num telão que ninguém viu.'],
    ],
    simula: {
      pergunta: 'Quantas horas você quer trabalhar hoje?',
      min: 1,
      max: 24,
      passo: 1,
      inicio: 8,
      sufixo: ' h',
      respostas: [
        [4, 'Isso é um hobby. O aplicativo se magoou.'],
        [9, 'Você pagou a gasolina. Volte amanhã para ganhar.'],
        [14, 'Parabéns! Você desbloqueou a dor lombar.'],
        [20, 'Faltam só duas corridas para o bônus. Sempre faltam.'],
        [24, 'Bônus liberado: um cupom de R$ 5 para pedir comida a si mesmo.'],
      ],
    },
    avaliacoes: [
      ['Parceiro desde sempre', 3, 'Sou meu próprio chefe. Ele não me ouve.'],
      ['Caiu na entrega', 5, 'Dei cinco estrelas para o asfalto, como orientado.'],
      ['Cliente', 4, 'O lanche estava morno. O rapaz também.'],
    ],
    letras: 'Não somos empregadores. Somos um conceito com CNPJ.',
    roteiro: [
      [
        'Locutor',
        'Cansou de ter patrão? Vem ser parceiro do Se Vira, o aplicativo em que o patrão não tem nem rosto. Você entra com a moto, com a gasolina e com a coluna. A gente entra com a taxa.',
      ],
      ['Entregador', 'E se eu cair no meio da entrega?'],
      ['Atendente', 'Dá cinco estrelas pro asfalto e segue. O lanche tá esfriando.'],
      ['Locutor', 'Se Vira: o futuro do trabalho, sem o trabalho de ter futuro.'],
    ],
  },
  {
    slug: 'tenis-penhora',
    radio: 'corre',
    arquivo: 'corre-penhora',
    marca: 'Tênis Penhora',
    ramo: 'Calçados e execução judicial',
    descricao:
      'Tênis de R$ 3 mil em 60 vezes. A sola dura três meses, a parcela dura cinco anos. Conheça o Penhora. Anunciante fictício da Corre FM.',
    chamada: 'Você anda nas nuvens e dorme no chão.',
    intro:
      'Está sem grana, mas quer pisar bonito? Chegou o Penhora, o tênis de três mil reais em sessenta vezes. A sola dura três meses, a parcela dura cinco anos e o nome sujo já vem bordado.',
    passos: [
      ['Calce', 'Sinta o conforto de quem ainda não recebeu a fatura.'],
      ['Desfile', 'Só em piso seco, coberto e emocional.'],
      ['Corra', 'O cobrador usa o mesmo modelo.'],
    ],
    ficha: [
      ['Preço', 'R$ 3.000 em 60x'],
      ['Duração da sola', '3 meses'],
      ['Duração da parcela', '5 anos'],
      ['Tecnologia', 'Amortece o passo, não a dívida'],
    ],
    planos: [
      ['Penhora Low', '36x', 'Cano baixo, para fugir com leveza.'],
      ['Penhora High', '60x', 'Cano alto, para esconder a meta furada.'],
      ['Penhora Limited', '72x', 'Edição limitada pelo seu crédito.'],
    ],
    simula: {
      pergunta: 'Em que mês da parcela você está?',
      min: 1,
      max: 60,
      passo: 1,
      inicio: 1,
      sufixo: 'º mês',
      respostas: [
        [1, 'Que pisada! Não olhe para baixo nem para o extrato.'],
        [3, 'A sola se despediu. A parcela mandou um beijo.'],
        [20, 'O tênis virou chinelo. O valor continua de tênis.'],
        [45, 'Só restou o cadarço. Está em seu nome.'],
        [60, 'Quitado! Lançaram o Penhora 2 hoje cedo.'],
      ],
    },
    avaliacoes: [
      ['Pisa na ponta', 4, 'Não gasto a sola. Não gasto mais nada, na verdade.'],
      ['Cobrador', 5, 'Ótima tração. Alcancei três clientes só hoje.'],
      ['Comprou para impressionar', 2, 'Ninguém olhou para o chão.'],
    ],
    letras: 'O par é vendido separadamente do seu nome.',
    roteiro: [
      [
        'Locutor',
        'Tá sem grana, mas quer pisar bonito? Chegou o Penhora, o tênis de três mil reais em sessenta vezes. A sola dura três meses, a parcela dura cinco anos e o nome sujo já vem bordado.',
      ],
      ['Cliente', 'Moço, esse tênis é bom pra correr?'],
      ['Vendedor', 'É ótimo, senhora. O cobrador usa o mesmo modelo.'],
      ['Locutor', 'Penhora: você anda nas nuvens e dorme no chão.'],
    ],
  },
  {
    slug: 'plano-enfim',
    radio: 'corre',
    arquivo: 'corre-enfim',
    marca: 'Plano Funerário Enfim',
    ramo: 'Descanso definitivo',
    descricao:
      'Plano Enfim, o único descanso que o seu chefe aprova, com velório no horário de almoço. Anunciante fictício da Corre FM.',
    chamada: 'A sua primeira folga sem ninguém te ligar.',
    intro:
      'Você acorda às quatro, trabalha doze horas e chama isso de foco. O Plano Enfim é o único descanso que o seu chefe aprova, e o velório é no horário de almoço para ninguém perder a meta.',
    passos: [
      ['Contrate cedo', 'O corretor olhou as suas olheiras e já trouxe o contrato.'],
      ['Avise a equipe', 'Deixe a resposta automática ligada. Ela vai durar.'],
      ['Descanse', 'Finalmente, sem "só uma coisinha rápida".'],
    ],
    ficha: [
      ['Horário do velório', 'Das 12h às 13h'],
      ['Coroa de flores', 'Com a logo da empresa'],
      ['Pagamento', 'De preferência à vista'],
      ['Sinal de celular', 'Nenhum. É o principal benefício'],
    ],
    planos: [
      ['Pausa', 'R$ 29/mês', 'Caixão simples, com tomada.'],
      ['Banco de Horas', 'R$ 49/mês', 'Suas horas extras viram flores.'],
      ['Aposentadoria', 'R$ 79/mês', 'É a única que ainda está de pé. No caso, deitada.'],
    ],
    simula: {
      pergunta: 'Quantas horas você dormiu esta noite?',
      min: 0,
      max: 10,
      passo: 1,
      inicio: 4,
      sufixo: ' h',
      respostas: [
        [0, 'Nosso corretor está na porta. Não faça barulho, ele se emociona.'],
        [4, 'Isso é foco. O médico usa outra palavra.'],
        [6, 'Quase humano. Vamos ligar de novo no fim do trimestre.'],
        [8, 'Você não é o nosso público. Volte para a cama.'],
        [10, 'Passe este folheto para o seu chefe, por favor.'],
      ],
    },
    avaliacoes: [
      ['Viúva', 4, 'Cerimônia linda. Durou uma hora e todos bateram a meta.'],
      ['Chefe', 3, 'Mandei mensagem no caixão. Visualizou e não respondeu.'],
      ['Cliente satisfeito', 5, '(sem comentários)'],
    ],
    letras: 'Não aceitamos devolução. Houve um caso, foi constrangedor.',
    roteiro: [
      [
        'Locutor',
        'Você acorda às quatro, trabalha doze horas e chama isso de foco? Conheça o Plano Funerário Enfim. É o único descanso que o seu chefe aprova, e o velório é no horário de almoço, pra ninguém perder a meta.',
      ],
      ['Cliente', 'Moço, e dá pra parcelar?'],
      ['Corretor', 'Até dá, mas a gente viu o seu exame e prefere à vista.'],
      ['Locutor', 'Plano Enfim: a sua primeira folga sem ninguém te ligar.'],
    ],
  },
  /* ---------- Suvaco Soul ---------- */
  {
    slug: 'desodorante-tregua',
    radio: 'suvaco',
    arquivo: 'suvaco-tregua',
    marca: 'Desodorante Trégua',
    ramo: 'Higiene e diplomacia',
    descricao:
      'Trégua age em segundos, protege por dois dias e devolve o olfato de quem dançou ao seu lado. Meça a sua noite. Anunciante fictício da Suvaco Soul.',
    chamada: 'Levante os braços. Ninguém precisa cair.',
    intro:
      'Você levantou o braço e a pista abriu. Não foi o seu passinho. Trégua age em segundos, protege por dois dias e devolve o olfato de quem dançou do seu lado.',
    passos: [
      ['Levante o braço', 'Num ambiente aberto, por favor.'],
      ['Aplique', 'Duas passadas. Você sabe se precisa de três.'],
      ['Peça desculpas', 'Ao casal da sexta passada.'],
    ],
    ficha: [
      ['Age em', 'Segundos'],
      ['Protege por', 'Dois dias'],
      ['Fragrância', 'Bandeira Branca'],
      ['Alcance', 'Até a mesa do bufê'],
    ],
    planos: [
      ['Trégua', 'roll-on', 'Para o suor social.'],
      ['Cessar-fogo', 'aerosol', 'Para casamentos e formaturas.'],
      ['Acordo de Paz', 'extintor', 'Para a última música da noite.'],
    ],
    simula: {
      pergunta: 'Quantas músicas você já dançou?',
      min: 0,
      max: 20,
      passo: 1,
      inicio: 3,
      sufixo: ' músicas',
      respostas: [
        [0, 'Cheiro de sabonete e de arrependimento por não ter dançado.'],
        [4, 'Um perfume humano, quase simpático.'],
        [9, 'Abriu uma roda em volta de você. Não é admiração.'],
        [15, 'O globo espelhado embaçou.'],
        [20, 'A pista foi evacuada. Ficou ótima para dançar.'],
      ],
    },
    avaliacoes: [
      ['Dançou de braço colado', 5, 'Usei e meu par voltou. Estava no estacionamento.'],
      ['DJ', 5, 'Agora consigo ver a pista. Antes eu só sentia.'],
      ['Camisa de poliéster', 2, 'Tentei. Não assino nada com esse sujeito.'],
    ],
    letras: 'Testado em bailes. Os bailes passam bem.',
    roteiro: [
      [
        'Locutor',
        'Você levantou o braço e a pista abriu? Não foi o seu passinho. Chegou o desodorante Trégua: age em segundos, protege por dois dias e devolve o olfato de quem dançou do seu lado.',
      ],
    ],
  },
  {
    slug: 'motel-faisca',
    radio: 'suvaco',
    arquivo: 'suvaco-faisca',
    marca: 'Motel Faísca',
    ramo: 'Hospedagem de curta expectativa',
    descricao:
      'Vinte anos de casado e o fogo apagou? O Motel Faísca tem cama redonda, espelho sincero e cobrança por minuto. Anunciante fictício da Suvaco Soul.',
    chamada: 'Entra casal, sai testemunho.',
    intro:
      'Vinte anos de casado e o fogo apagou? O Faísca tem cama redonda e espelho no teto. O espelho mostra tudo: a barriga, o arrependimento e o ventilador que vai cair.',
    passos: [
      ['Entre pela garagem', 'Abaixado. O porteiro é o seu tio.'],
      ['Acenda a luz ambiente', 'São nove interruptores. Um deles liga o rádio do vizinho.'],
      ['Aproveite o período', 'A média da casa inclui o cochilo.'],
    ],
    ficha: [
      ['Cama', 'Redonda, ninguém sabe onde é o pé'],
      ['Espelho', 'No teto, sem filtro'],
      ['Período', '12 horas ou o que o senhor conseguir'],
      ['Cobrança', 'Por minuto, pelo histórico'],
    ],
    planos: [
      ['Faísca', 'por minuto', 'O preferido dos realistas.'],
      ['Fogo Baixo', '3 horas', 'Inclui novela e pés gelados.'],
      ['Bodas de Prata', 'pernoite', 'Dormem às nove. É maravilhoso.'],
    ],
    simula: {
      pergunta: 'Há quantos anos vocês estão juntos?',
      min: 0,
      max: 50,
      passo: 1,
      inicio: 20,
      sufixo: ' anos',
      respostas: [
        [0, 'Vocês nem viram o espelho. Que tempo bom.'],
        [7, 'Um dos dois reparou no preço do amendoim.'],
        [20, 'Usaram o período inteiro. Para dormir.'],
        [35, 'Levaram travesseiro de casa e a toalha boa.'],
        [50, 'Pediram para baixar a música e trocar a lâmpada. O quarto ficou melhor.'],
      ],
    },
    avaliacoes: [
      ['Casados há 22 anos', 5, 'Dormimos oito horas seguidas. Foi a melhor noite em anos.'],
      ['Preso na banheira', 3, 'O formato de coração não é anatômico.'],
      ['Ventilador', 1, 'Eu vi coisas.'],
    ],
    letras: 'O amendoim do frigobar tem preço de aliança.',
    roteiro: [
      [
        'Locutor',
        'Vinte anos de casado e o fogo apagou? Vem pro Motel Faísca, com cama redonda e espelho no teto. O espelho mostra tudo: a barriga, o arrependimento e o ventilador que vai cair.',
      ],
      ['Cliente', 'Moço, o período é de quantas horas?'],
      ['Recepção', 'Doze. Mas, pelo seu histórico, a gente cobra por minuto.'],
      ['Locutor', 'Motel Faísca: entra casal e sai testemunho.'],
    ],
  },
  {
    slug: 'clinica-repuxa',
    radio: 'suvaco',
    arquivo: 'suvaco-repuxa',
    marca: 'Clínica Repuxa',
    ramo: 'Estética e tensão superficial',
    descricao:
      'O rosto é novo, a foto da identidade que lute. Conheça os procedimentos da Clínica Repuxa. Anunciante fictício da Suvaco Soul.',
    chamada: 'O rosto é novo. A foto da identidade que lute.',
    intro:
      'Passou dos cinquenta, mas o quadril ainda acha que tem vinte? A gente tira da barriga, põe no bumbum e o que sobrar vai para o cunhado.',
    passos: [
      ['Traga uma foto', 'De você jovem. Ou de outra pessoa, é indiferente.'],
      ['A gente puxa', 'E prende com um grampinho atrás da orelha.'],
      ['Reconheça-se', 'Leve um documento, por garantia.'],
    ],
    ficha: [
      ['Procedimento mais pedido', 'Surpresa permanente'],
      ['Recuperação', '15 dias sem piscar'],
      ['Consegue sorrir', 'Só não consegue parar'],
      ['Sobras', 'Para o cunhado'],
    ],
    planos: [
      ['Puxadinho', '10x', 'Só a testa. Ela desce para cumprimentar.'],
      ['Repuxa', '24x', 'As orelhas se conhecem pessoalmente.'],
      ['Embalada a Vácuo', '48x', 'Você espirra e o joelho dobra.'],
    ],
    simula: {
      pergunta: 'Quantos anos você quer tirar?',
      min: 0,
      max: 50,
      passo: 1,
      inicio: 10,
      sufixo: ' anos',
      respostas: [
        [0, 'Só veio olhar? Sua testa já respondeu.'],
        [10, 'Você parece descansado. Suspeitamente descansado.'],
        [25, 'Sua filha pediu para você não ir à reunião da escola.'],
        [40, 'Sua expressão é: surpresa. Para tudo. Até no velório.'],
        [50, 'O umbigo agora é o seu queixo. Combina com você.'],
      ],
    },
    avaliacoes: [
      ['Sorri no trânsito', 4, 'Recebi uma multa sorrindo. Levei outra por deboche.'],
      ['Cunhado', 5, 'Fiquei com o que sobrou. Estou lindo.'],
      ['Celular dela', 1, 'Rosto não reconhecido. Rosto não reconhecido.'],
    ],
    letras: 'Não abaixe rápido nas primeiras semanas.',
    roteiro: [
      [
        'Locutor',
        'Passou dos cinquenta, mas o quadril ainda acha que tem vinte? Chegou a Clínica Repuxa. A gente tira da barriga, põe no bumbum, e o que sobrar vai pro cunhado.',
      ],
      ['Paciente', 'Doutor, eu vou conseguir sorrir?'],
      ['Doutor', 'Vai, senhora. Só não vai conseguir parar.'],
      ['Locutor', 'Clínica Repuxa: o rosto é novo, a foto da identidade que lute.'],
    ],
  },
  /* ---------- Couvert FM ---------- */
  {
    slug: 'restaurante-pretexto',
    radio: 'couvert',
    arquivo: 'couvert-pretexto',
    marca: 'Restaurante Pretexto',
    ramo: 'Alta gastronomia, baixa quantidade',
    descricao:
      'O prato é enorme, a comida é uma ervilha e a conta vem dentro de um livro. Veja o menu do Restaurante Pretexto. Anunciante fictício da Couvert FM.',
    chamada: 'Alta gastronomia para quem já jantou.',
    intro:
      'Você não entende o cardápio, mas faz cara de quem entende? Venha jantar no Pretexto. O prato é enorme, a comida é uma ervilha e a conta vem dentro de um livro, porque é uma tragédia.',
    passos: [
      ['Leia o menu', 'Concorde com a cabeça. Ninguém ali sabe também.'],
      ['Aprecie o prato', 'Procure do lado esquerdo, embaixo da folha.'],
      ['Passe na esquina', 'O cachorro-quente fecha à uma.'],
    ],
    ficha: [
      ['Prato', '38 centímetros'],
      ['Comida', '1 ervilha'],
      ['Couvert', 'Pão explicado'],
      ['Conta', 'Tragédia em três atos'],
    ],
    planos: [
      ['Entrada', 'R$ 98', 'Espuma do que poderia ter sido uma batata.'],
      ['Principal', 'R$ 240', 'Ervilha em seu próprio contexto.'],
      ['Menu Degustação', 'R$ 890', 'Doze pratos. Onze são louça.'],
    ],
    simula: {
      pergunta: 'Quanta fome você tem?',
      min: 0,
      max: 10,
      passo: 1,
      inicio: 5,
      respostas: [
        [0, 'Você é o cliente ideal. Sua mesa é a da janela.'],
        [3, 'Sugerimos a espuma. Mastigue por educação.'],
        [6, 'O senhor não entendeu o conceito.'],
        [9, 'O senhor entendeu o conceito. O cachorro-quente fica na esquina.'],
        [10, 'Por favor, solte o arranjo de mesa.'],
      ],
    },
    avaliacoes: [
      ['Crítico', 5, 'Um diálogo entre a ervilha e o vazio. O vazio venceu.'],
      ['Carrinho da esquina', 5, 'Ótimo restaurante. Dobrei as vendas.'],
      ['Levou a sogra', 4, 'Ela ficou sem palavras. Vou voltar.'],
    ],
    letras: 'A ervilha pode variar conforme a estação. Aceitamos reservas e desculpas.',
    roteiro: [
      [
        'Locutor',
        'Você não entende o cardápio, mas faz cara de quem entende? Venha jantar no Pretexto. O prato é enorme, a comida é uma ervilha e a conta vem dentro de um livro, porque é uma tragédia.',
      ],
      ['Cliente', 'Moça, e se eu continuar com fome?'],
      ['Garçonete', 'Aí o senhor entendeu o conceito. O cachorro-quente fica na esquina.'],
      ['Locutor', 'Restaurante Pretexto: alta gastronomia para quem já jantou.'],
    ],
  },
  {
    slug: 'vinho-rancor',
    radio: 'couvert',
    arquivo: 'couvert-rancor',
    marca: 'Vinho Rancor',
    ramo: 'Vinícola e assuntos pendentes',
    descricao:
      'Rancor, o vinho que também envelheceu guardando mágoa. Notas de madeira e de mensagem às três da manhã. Anunciante fictício da Couvert FM.',
    chamada: 'Desce macio e volta em forma de processo.',
    intro:
      'Ele te trocou por uma de vinte e cinco? Abra um Rancor, o vinho que também envelheceu guardando mágoa. Tem notas de madeira, de frutas vermelhas e de mensagem enviada às três da manhã.',
    passos: [
      ['Abra a garrafa', 'Com calma. Ela já está respirando fundo sozinha.'],
      ['Sirva uma taça', 'E deixe o celular em outro cômodo.'],
      ['Busque o celular', 'A gente sabia.'],
    ],
    ficha: [
      ['Safra', '1998, ainda dói'],
      ['Notas', 'Madeira, frutas vermelhas e "vi que você visualizou"'],
      ['Harmoniza com', 'O casamento dele'],
      ['Guarda', 'De tudo, por muitos anos'],
    ],
    planos: [
      ['Rancor Jovem', '750 ml', 'Mágoa recente, final curto.'],
      ['Rancor Reserva', '1,5 litro', 'Doze anos em barril de carvalho e em silêncio.'],
      ['Gran Rancor', 'caixa com 6', 'Acompanha microfone.'],
    ],
    simula: {
      pergunta: 'Quantas taças você tomou?',
      min: 0,
      max: 8,
      passo: 1,
      inicio: 2,
      sufixo: ' taças',
      respostas: [
        [0, 'Você está bem. Estranho.'],
        [2, '"Eu até desejo o melhor para ele."'],
        [4, 'Você está vendo fotos de 2019. Cuidado com o dedo.'],
        [6, 'Mensagem enviada. Era um áudio. De onze minutos.'],
        [8, 'Você está no casamento. Alguém lhe deu o microfone.'],
      ],
    },
    avaliacoes: [
      ['Superou totalmente', 5, 'Nem lembro dele, que nasceu em 14 de março às 7h20.'],
      ['O ex', 1, 'Levaram duas garrafas ao meu casamento. Uma era para jogar.'],
      ['Advogada', 5, 'Harmoniza muito bem com honorários.'],
    ],
    letras:
      'Aprecie com moderação e longe do teclado. Venda proibida para menores de 18 anos, inclusive de vinho que não existe.',
    roteiro: [
      [
        'Locutora',
        'Ele te trocou por uma de vinte e cinco? Abra um Rancor, o vinho que também envelheceu guardando mágoa. Tem notas de madeira, de frutas vermelhas e de mensagem enviada às três da manhã.',
      ],
      ['Cliente', 'E ele combina com quê?'],
      ['Sommelier', 'Com o casamento dele. Leve duas garrafas e peça o microfone.'],
      ['Locutora', 'Rancor: o vinho que desce macio e volta em forma de processo.'],
    ],
  },
  {
    slug: 'cruzeiro-heranca',
    radio: 'couvert',
    arquivo: 'couvert-heranca',
    marca: 'Cruzeiro Herança',
    ramo: 'Turismo e sucessões',
    descricao:
      'Trinta noites de bossa nova para gastar a herança antes dos filhos. Escolha a cabine no Cruzeiro Herança. Anunciante fictício da Couvert FM.',
    chamada: 'Quem ama de verdade não deixa nada.',
    intro:
      'Seus filhos já estão de olho no apartamento? Embarque no Cruzeiro Herança e gaste tudo antes. São trinta noites de bossa nova, comida à vontade e um salva-vidas a menos do que o necessário.',
    passos: [
      ['Venda o apartamento', 'O corretor embarca junto.'],
      ['Embarque sem avisar', 'Deixe um bilhete. Sem endereço.'],
      ['Mande um postal', '"Queria que vocês estivessem aqui. Mentira."'],
    ],
    ficha: [
      ['Duração', '30 noites'],
      ['Trilha', 'Bossa nova, inclusive no alarme'],
      ['Salva-vidas', 'Um a menos'],
      ['Sobra para os filhos', 'Saudade e o condomínio atrasado'],
    ],
    planos: [
      ['Cabine Interna', 'a poupança', 'Sem janela, com bufê.'],
      ['Cabine com Varanda', 'o apartamento', 'Vista para onde foi o dinheiro.'],
      ['Suíte Testamento', 'tudo', 'O capitão chama você de "meu bem".'],
    ],
    simula: {
      pergunta: 'Quanto você quer deixar para os filhos?',
      min: 0,
      max: 100,
      passo: 5,
      inicio: 50,
      sufixo: '%',
      respostas: [
        [0, 'Bem-vindo a bordo, comandante!'],
        [25, 'Deixe só o liquidificador. Eles brigam do mesmo jeito.'],
        [55, 'Metade? Eles ligaram quantas vezes este ano?'],
        [85, 'Seu genro agradece. Ele já mediu a sala.'],
        [100, 'Então fique em casa. Seu filho está ligando. É cobrança.'],
      ],
    },
    avaliacoes: [
      ['Dona Alzira, 81', 5, 'Dancei todas as noites. Meu filho descobriu pelo extrato.'],
      ['Filho', 1, 'Mãe, atende.'],
      ['Neto', 5, 'Vó, me leva na próxima.'],
    ],
    letras: 'O 31º dia é por conta do passageiro e de quem o encontrar.',
    roteiro: [
      [
        'Locutor',
        'Seus filhos já estão de olho no apartamento? Embarque no Cruzeiro Herança e gaste tudo antes. São trinta noites de bossa nova, comida à vontade e um salva-vidas a menos do que o necessário.',
      ],
      ['Filho', 'Mãe, e o que sobra pra gente?'],
      ['Mãe', 'Sobra a saudade, meu filho. E o condomínio atrasado.'],
      ['Locutor', 'Cruzeiro Herança: quem ama de verdade não deixa nada.'],
    ],
  },
  /* ---------- Rádio Naftalina ---------- */
  {
    slug: 'xarope-levanta-defunto',
    radio: 'naftalina',
    arquivo: 'naftalina-xarope',
    marca: 'Xarope Levanta Defunto',
    ramo: 'Farmácia de antigamente',
    descricao:
      'Aprovado por três viúvas, cura gripe, preguiça e paixão por mulher casada. Dose certa do Xarope Levanta Defunto. Anunciante fictício da Rádio Naftalina.',
    chamada: 'Aprovado por três viúvas.',
    intro:
      'Está pálido, tossindo e com conta na farmácia? Chegou o xarope Levanta Defunto. Cura gripe, preguiça e paixão por mulher casada. Só não cura quem leu o rótulo.',
    passos: [
      ['Agite o frasco', 'Se ele agitar de volta, ponha na mesa e se afaste.'],
      ['Uma colher antes da missa', 'E o padre passa a achar você animado.'],
      ['Fique perto da porta', 'O efeito é súbito.'],
    ],
    ficha: [
      ['Princípio ativo', 'Fé e 40% de álcool'],
      ['Indicado para', 'Gripe, preguiça e paixão'],
      ['Aprovação', 'Três viúvas, por escrito'],
      ['Validade', 'Venceu junto com o Império'],
    ],
    planos: [
      ['Colherinha', '30 ml', 'O doente senta na cama.'],
      ['Frasco', '200 ml', 'O doente pede café e jornal.'],
      ['Garrafão', '5 litros', 'O doente dança. Inclusive os dos outros túmulos.'],
    ],
    simula: {
      pergunta: 'Quantas colheres você tomou?',
      min: 0,
      max: 10,
      passo: 1,
      inicio: 1,
      sufixo: ' colheres',
      respostas: [
        [0, 'Continua pálido. Combina com o casarão.'],
        [1, 'Corou as bochechas e quis saber da novela.'],
        [3, 'Curou a gripe e a vergonha.'],
        [7, 'Levantou, varreu o quintal e pediu a vizinha em casamento.'],
        [10, 'O cemitério ligou. Estão com falta de gente.'],
      ],
    },
    avaliacoes: [
      ['Primeira viúva', 5, 'Ele tomou e foi descansar. Está descansando desde 1911.'],
      ['Segunda viúva', 5, 'Recomendo a todos os maridos.'],
      ['Avô da freguesa', 4, 'Eu não estava morto. Obrigado por perguntarem.'],
    ],
    letras: 'O nome do xarope é bem claro. Remédio inventado: gripe de verdade se trata com médico.',
    roteiro: [
      [
        'Locutor',
        'Está pálido, tossindo e com conta na farmácia? Chegou o xarope Levanta Defunto, aprovado por três viúvas. Cura gripe, preguiça e paixão por mulher casada. Só não cura quem leu o rótulo.',
      ],
      ['Freguesa', 'Doutor, o meu avô tomou e não levantou!'],
      ['Doutor', 'Então ele estava vivo, minha senhora. O nome do xarope é bem claro.'],
      ['Locutor', 'Xarope Levanta Defunto: uma colher antes da missa. De sétimo dia.'],
    ],
  },
  {
    slug: 'casa-boa-neta',
    radio: 'naftalina',
    arquivo: 'naftalina-neta',
    marca: 'Casa de Penhores Boa Neta',
    ramo: 'Joias de família',
    descricao:
      'O amor passa de geração em geração. O anel também. Avalie as joias da vovó na Casa de Penhores Boa Neta. Anunciante fictício da Rádio Naftalina.',
    chamada: 'O amor passa de geração em geração. O anel também.',
    intro:
      'A herança não saiu porque a vovó não colabora? Traga as joias dela para a Boa Neta. A gente avalia o anel, o relógio e o dente de ouro, de preferência sem a vovó junto.',
    passos: [
      ['Visite a vovó', 'Leve um bolo. Ela vai desconfiar, mas come.'],
      ['Ajude a arrumar a cômoda', 'Principalmente a segunda gaveta.'],
      ['Culpe a memória', 'Nessa idade a senhora sempre perde a discussão.'],
    ],
    ficha: [
      ['Avaliamos', 'Anel, relógio e dente de ouro'],
      ['Não avaliamos', 'Consciência'],
      ['Discrição', 'Entrada pelos fundos e pela conversa'],
      ['Resgate', 'Quando ela perguntar'],
    ],
    planos: [
      ['Aliança', 'R$ 300', 'Ela não usa desde que o vovô se foi. Para o bar.'],
      ['Relógio', 'R$ 800', 'Parado, igual à partilha.'],
      ['Dente de ouro', 'a combinar', 'Requer uma soneca profunda.'],
    ],
    simula: {
      pergunta: 'Quantas vezes você visitou a vovó este ano?',
      min: 0,
      max: 52,
      passo: 1,
      inicio: 2,
      sufixo: ' visitas',
      respostas: [
        [0, 'Leve um crachá com o seu nome.'],
        [3, 'Ela já escondeu o anel. Dentro do frango congelado.'],
        [12, 'Você ganhou um pano de prato. É o começo da confiança.'],
        [40, 'Ela mostrou onde fica o cofre. Está vazio. Seu primo veio antes.'],
        [52, 'Você gosta mesmo dela. Nossa loja não pode ajudar.'],
      ],
    },
    avaliacoes: [
      ['Boa neta', 5, 'Vendi o colar e comprei um presente para ela. Um colar menor.'],
      ['Vovó', 5, 'As joias eram falsas. As verdadeiras eu vendi em 1987.'],
      ['Dentista', 3, 'Isso explica muita coisa.'],
    ],
    letras: 'Funcionamos em dias úteis e em velórios.',
    roteiro: [
      [
        'Locutor',
        'A herança não saiu porque a vovó não colabora? Traga as joias dela para a Casa de Penhores Boa Neta. A gente avalia o anel, o relógio e o dente de ouro. De preferência, sem a vovó junto.',
      ],
      ['Neta', 'Moço, e se ela perceber?'],
      ['Avaliador', 'Diga que foi a memória. Nessa idade, a senhora sempre ganha a discussão.'],
      ['Locutor', 'Casa de Penhores Boa Neta: o amor passa de geração em geração. O anel também.'],
    ],
  },
  {
    slug: 'naftalina-eterna',
    radio: 'naftalina',
    arquivo: 'naftalina-bolinhas',
    marca: 'Naftalina Eterna',
    ramo: 'Conservação de roupas e mágoas',
    descricao:
      'Conserva o terno, o vestido e o rancor por mais de 50 anos. Conheça as bolinhas Naftalina Eterna. Anunciante fictício da Rádio Naftalina.',
    chamada: 'Certas mágoas não se lavam. Guardam-se para usar no Natal.',
    intro:
      'O seu casamento está com cheiro de coisa guardada? Use as bolinhas Naftalina Eterna. Conservam o terno, o vestido e o rancor por mais de cinquenta anos, sem perder o vinco.',
    passos: [
      ['Abra o armário', 'Prenda a respiração e as lembranças.'],
      ['Espalhe as bolinhas', 'Nos bolsos, nas gavetas e nos assuntos encerrados.'],
      ['Feche bem', 'Reabra na ceia, entre o peru e o cunhado.'],
    ],
    ficha: [
      ['Conserva', 'Terno, vestido e rancor'],
      ['Duração', 'Mais de 50 anos'],
      ['Afasta', 'Traças, amantes e netos'],
      ['Aroma', 'Casa de tia'],
    ],
    planos: [
      ['Saquinho', '10 bolinhas', 'Preserva uma blusa e uma resposta atravessada.'],
      ['Lata', '50 bolinhas', 'Preserva o enxoval e a versão dela da história.'],
      ['Baú', '500 bolinhas', 'Preserva o noivo.'],
    ],
    simula: {
      pergunta: 'Há quantos anos você guarda essa mágoa?',
      min: 0,
      max: 60,
      passo: 1,
      inicio: 12,
      sufixo: ' anos',
      respostas: [
        [0, 'Fresquinha. Ainda dá para lavar.'],
        [8, 'Está no cabide, com capinha.'],
        [25, 'Vintage. Já combina com qualquer Natal.'],
        [49, 'Peça de colecionador. Não use perto da sua irmã.'],
        [60, 'Ninguém lembra o motivo. O vinco continua perfeito.'],
      ],
    },
    avaliacoes: [
      ['Esposa atenta', 5, 'Pus no bolso do paletó dele. A amante espirrou primeiro.'],
      ['Traça', 1, 'Perdi a minha família toda nesse armário.'],
      ['Tia do Natal', 5, 'Tirei do baú uma história de 1974. Serviu direitinho.'],
    ],
    letras: 'Não coma. Parece bala, mas o Comendador já testou.',
    roteiro: [
      [
        'Locutor',
        'O seu casamento está com cheiro de coisa guardada? Use as bolinhas Naftalina Eterna. Conservam o terno, o vestido e o rancor por mais de cinquenta anos.',
      ],
      ['Cliente', 'Moço, posso botar no bolso do meu marido?'],
      ['Vendedor', 'Pode! A traça não chega perto. Amante também não.'],
      ['Locutor', 'Naftalina Eterna: certas mágoas não se lavam. Se guardam pra usar no Natal.'],
    ],
  },
];

/* do comercial que está no ar para a página do anunciante: 'comerciais/marginal-fm.mp3' -> 'anunciantes/seda-ego/' */
const PAGINA = Object.fromEntries(ANUNCIANTES.map((a) => [a.arquivo, `anunciantes/${a.slug}/`]));
export const paginaDoComercial = (arquivo) =>
  PAGINA[
    String(arquivo)
      .split('/')
      .pop()
      .replace(/\.\w+$/, '')
  ] || '';
