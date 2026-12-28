'use strict';
/* Recados e chat de cada rádio. Tudo inventado: pessoas, perfis e conversas são fictícios.
   Em `chat`: papo (conversa solta), som (música nova, usa {m} e {a}), ad (comercial), dona (a locução), volta (resposta ao ouvinte). */
const COMUNIDADE={
 naftalina:{
  recados:[
   ['@polaina.de.festa','Só usa em velório','Tirei a vitrola do sótão para acompanhar. Desceram também dois morcegos.'],
   ['@dote.parcelado','Casou em 24 vezes','Meu avô dançava essa com a minha avó. Descobri hoje que era com a vizinha.'],
   ['@pince.nez.torto','Lê o rótulo de tudo','Limpei o disco com álcool, como mandaram. Agora o disco é liso e muito higiênico.'],
   ['@viuva.de.plantao','Terceiro véu, mesmo endereço','O Comendador me desejou boa noite. Achei íntimo e aceitei.'],
   ['@album.de.selos','Tem três namoradas, todas de papel','Ouvi de fraque na sala. O entregador de pizza fez uma reverência.'],
   ['@cadeira.de.balanco','Range no contratempo','Balancei tanto nesse rock que atravessei a sala. Escrevo da cozinha.'],
   ['@bengala.social','Não precisa, mas aponta','No meu tempo a música era melhor. Eu tenho vinte e três anos.']],
  chat:{
   papo:['boa tarde a todos os presentes e aos falecidos','esse estalo é o contrabaixo ou o meu joelho?','tirei o pó do rádio e o rádio espirrou','minha avó disse que já dançou com o baterista. meu avô saiu da sala','coloquei um suspensório só para ouvir','alguém mais sente cheiro de armário?','no meu tempo ligação caía e a gente agradecia','achei uma carta de amor na gaveta. o destinatário era o padeiro','o retrato da parede piscou. o de óculos, sem ser o outro','estou de luto, mas batucando na mesa','fui buscar o café e voltei com um bigode','herdei a casa, a dívida e a senhora do segundo andar','a traça comeu o meu terno de baile e pediu bis','quem deixou a porteira aberta? entrou um poeta','minha tia desmaiou de emoção. ou de espartilho'],
   som:['“{m}” saiu do baú e trouxe o baú junto','{a} toca e a minha bacia responde','com “{m}” até o relógio parado da sala andou','rodopiei em “{m}” e perdi a dentadura','tocou {a} e a minha bisavó levantou para dançar'],
   ad:['{a}? meu bisavô ainda está pagando','esse anúncio cheira a promessa e cânfora','já comprei {a}. a garantia venceu com o Império'],
   dona:['Boa noite, senhoras, senhores e espíritos sem compromisso.','Peço que não assoprem o disco. Eu estou logo atrás dele.','Encontraram uma dentadura no salão. Está mordendo.','Retomamos a programação assim que alguém girar a manivela.'],
   volta:['{v} fala como quem usa cartola','vossa mercê tem razão, {v}','{v}, essa eu vou anotar com pena e tinteiro','{v} chegou de bonde ou a pé?','que ousadia, {v}. minha tia tapou os ouvidos','{v} seria um partidão em 1912']}},
 boleto:{
  recados:[
   ['@dorme.no.beat','Acordou no refrão de outra música','Achei que era uma faixa de quarenta minutos. Era a geladeira.'],
   ['@segunda.via','Já imprimiu, já perdeu','Coloco baixinho para abrir a fatura. A fatura continua alta.'],
   ['@cafe.requentado','Terceira xícara da mesma garrafa','O chiado do disco me acalma. O do meu notebook, não.'],
   ['@foco.em.nada','Usa técnica de produtividade para o cochilo','Vinte e cinco minutos de foco, cinco de pausa. Estou na pausa desde quinta.'],
   ['@parcela.12.de.10','Matemática não é o forte','Dona Lurdes falou “respira” e eu respirei. Ela cobrou.'],
   ['@home.office.no.sofa','Câmera desligada por motivos estéticos','Meu gato dormiu, meu filho dormiu, a reunião dormiu. Obrigado, rádio.'],
   ['@limite.emocional','Também estourado','É a trilha perfeita para olhar pela janela como quem tem um plano.']],
  chat:{
   papo:['alguém mais fingindo que está no trabalho?','abri o app do banco sem querer, me abracem','essa batida tem o ritmo exato do meu desânimo','meu gato ronrona no mesmo tempo da música','estou nos “só mais cinco minutos” desde as duas','o café acabou. a tarefa, não','paguei um boleto hoje. nasceram dois','quem está estudando levanta a mão. a outra segura o celular','a janela está aberta e eu também estou indo embora','meu chefe entrou no chat? disfarça','fiz uma planilha para organizar as outras planilhas','hoje eu rendi muito: rendi à preguiça','o vizinho está ouvindo a mesma rádio, ou é a parede que é fina','vou dormir cedo hoje. disse isso ontem às três','débito automático é o único que lembra de mim','se eu fechar o olho é para sentir melhor o grave'],
   som:['“{m}” chegou na hora certa. já o meu salário…','{a} entende o meu cansaço','anotando “{m}” no verso da conta de luz','“{m}” tem cheiro de café e prazo vencido','essa do {a} dá para dormir em qualquer posição'],
   ad:['o comercial me ofereceu dinheiro. foi o meu sonho mais curto','{a}? já caí nessa e indiquei para um amigo','abaixa que o anúncio acordou o gato'],
   dona:['Boa noite, meus devedores. Ninguém sai antes do refrão.','Anotei o nome de quem está cochilando.','Quem elogiar a música ganha um dia de carência.','Aqui o juro é composto e a batida também.'],
   volta:['{v} falou tudo e ainda não venceu','{v} chegou agora? puxa uma almofada','{v} concordo, mas com sono','anotado, {v}. na mesma folha das dívidas','{v}, você digita bem para quem está trabalhando','{v} li isso no ritmo da música e ficou bonito']}},
 gratiluz:{
  recados:[
   ['@cha.de.sumico','Some e chama de retiro','Ouvi descalça na grama. Era grama sintética, mas a intenção era orgânica.'],
   ['@vela.aromatica','Cheira a lavanda e a prejuízo','Acendi sete velas para entrar no clima. O clima entrou no seguro da casa.'],
   ['@silencio.interior','Tem um grupo só para isso','A rádio me ensinou a escutar. Agora escuto a obra do vizinho com muito amor.'],
   ['@horta.na.sacada','Colheu um manjericão em 2022','Toco violão para as plantas. A samambaia pediu transferência.'],
   ['@mantra.do.pix','Repete a chave até acreditar','Mestra Clara disse para eu deixar ir. Deixei. Era o último ônibus.'],
   ['@yoga.de.pijama','Invertida só no sofá','Fiz a postura da criança e a criança pediu a postura de volta.'],
   ['@sol.em.libra','Lua no cheque especial','Chorei, sorri e agradeci. Tudo antes de achar vaga no estacionamento.']],
  chat:{
   papo:['bom dia para quem já agradeceu hoje. agradeçam de novo','estou em paz, só não me liguem','meu incenso apagou e levou a energia junto','respirei fundo e engasguei com o chá','alguém tem um cristal para internet lenta?','estou vivendo o agora, porque o depois tem conta','fiz meditação guiada e errei o caminho','minha planta está mais zen do que eu. acho que morreu','larguei o açúcar. ele está bem, eu não','violão assim dá vontade de ter uma varanda','perdoei todo mundo hoje. amanhã eu reviso a lista','a lua está linda, o aluguel também está nas alturas','tirei os sapatos para ouvir melhor','hoje só aceito energia boa e boleto baixo','abracei uma árvore e ela pediu espaço','meu terapeuta me indicou a rádio e desligou o telefone'],
   som:['“{m}” me fez abraçar o travesseiro','{a} toca e o meu ombro desce sozinho','coloquei “{m}” para a samambaia. ela reagiu','“{m}” é praticamente um chá','que dedilhado, {a}. perdoei até o síndico'],
   ad:['respeitem o intervalo, ele também está em processo','{a} falou direto com a minha criança interior. ela pediu desconto','agradeço ao comercial por ser breve'],
   dona:['Inspirem. Soltem. Quem não soltou, paga multa.','Sinto uma energia linda neste chat. E um pouco de fritura.','Gratidão a quem está em silêncio. Aos demais, também, com esforço.','Hoje o mantra é: “eu não preciso responder agora”.'],
   volta:['{v} que luz. diminui um pouco','{v} sinto que você precisava dizer isso','{v} acolho a sua mensagem e devolvo um abraço','gratidão, {v}. é o que tem para hoje','{v} isso foi o seu eu superior ou o corretor?','{v} chega mais, a roda é grande e a fogueira é proibida']}},
 tetano:{
  recados:[
   ['@tres.acordes','Conhece dois','Toquei junto o programa inteiro. O condomínio marcou assembleia.'],
   ['@fio.desencapado','Conserta com fita e fé','Meu rádio deu choque no refrão. Achei que fazia parte do arranjo.'],
   ['@bis.sem.publico','Pediu para si mesmo','Pulei tão alto que hoje sou o vizinho de cima e o de baixo.'],
   ['@camiseta.preta','Tem doze, todas iguais','Kid Ferrugem disse “aumenta”. O alto-falante disse “chega”.'],
   ['@baqueta.emprestada','Nunca devolveu','Fiz bateria no painel do carro. O airbag aplaudiu.'],
   ['@afinado.por.acaso','Aconteceu uma vez','Montei uma banda por causa desta rádio. Desmontei por causa do baixista.'],
   ['@vacina.em.dia','A única responsável do grupo','Vim pelo indie, fiquei pelo perigo elétrico.']],
  chat:{
   papo:['AUMENTA','o síndico já interfonou, estamos no caminho certo','procuro baterista. e bateria','minha guitarra só tem quatro cordas, mas tem atitude','quem mais está fazendo solo no cabo da vassoura?','o vizinho bateu na parede e entrou no tempo','ensaio hoje na garagem. tragam a garagem','alguém achou uma palheta? é a verde. ou a outra verde','minha banda acabou antes do nome','senti um choque. de emoção ou do microfone','rouco desde ontem e nem cantei','meu amplificador está com cheiro de carreira solo','se tiver refrão eu grito, se não tiver eu grito também','a fita isolante é o quinto integrante','troquei de roupa: tirei a camiseta preta e pus a camiseta preta','quem disse que o rock morreu não conhece a minha instalação elétrica'],
   som:['“{m}” BATE DEMAIS','{a} deveria tocar na minha garagem. cabem três pessoas','esse refrão de “{m}” vai morar na minha cabeça sem pagar aluguel','já aprendi “{m}” inteira no ar-condicionado','quem é {a} e por que eu não estou na banda?'],
   ad:['{a} patrocina o meu próximo acidente','comercial com volume de show, eu respeito','vou aproveitar o intervalo para trocar o fusível'],
   dona:['Fala, galera! Se sentir cheiro de queimado, é o show.','Quem está sem fio terra levanta a mão. Devagar.','Toquei essa no ensaio. A luz da rua apagou.','Aumenta aí, mas não encosta em nada de metal.'],
   volta:['{v} ISSO','{v} está na banda. qual instrumento? não importa','{v} gritou por escrito, respeito','alguém dá um microfone para {v}. um seco','{v} vou usar isso de letra, créditos nunca','{v} o síndico leu e não gostou']}},
 marginal:{
  recados:[
   ['@seta.ligada','Desde o mês passado','Dei três voltas no quarteirão para a música acabar. Já estou na sétima.'],
   ['@gps.recalculando','Também na vida pessoal','A rádio disse “siga em frente”. Era uma rua sem saída, mas com ótimo grave.'],
   ['@posto.24h','Conhece todos os frentistas','O sintetizador entrou junto com a luz da reserva. Coisa de cinema.'],
   ['@insulfilm.da.alma','Não se vê nada por dentro','Otávio Neblina falou da chuva e choveu. Agora falem de dinheiro.'],
   ['@faixa.da.esquerda','Devagar e convicta','Ouvi parada no semáforo. Abriu, fechou, abriu, fechou. Valeu cada buzina.'],
   ['@carona.sem.rumo','Só foi para acompanhar','Entrei no carro errado, mas estava tocando a rádio certa. Fiquei.'],
   ['@neblina.baixa','Farol alto, autoestima baixa','Dancei house na praça de pedágio. A cancela dançou também.']],
  chat:{
   papo:['parado no posto, digitando com o carro desligado','a cidade está vazia e eu também, mas com estilo','passei do meu prédio de propósito','quem mais só sai de casa pela trilha sonora?','essa hora o semáforo pisca no ritmo','o banco do carona está ouvindo comigo. não tem ninguém nele','café de posto e sintetizador: jantar completo','minha rua fica melhor com grave','coloquei óculos escuros à noite. bati no portão','o frentista perguntou se eu estava bem. respondi com um solo','estacionei longe para a música durar','chuva no vidro, neon na poça, multa no correio','nunca fui a essa boate, mas já estou com saudade','o elevador do meu prédio merecia essa trilha','quatro da manhã é o meu horário comercial','dirigi até o fim da avenida. era a garagem'],
   som:['“{m}” pede túnel','{a} deixou a minha cozinha com cara de pista','“{m}” com a luz apagada é outra coisa','começou “{m}” e o meu abajur virou neon','{a} fez isso pensando em mim no posto, certeza'],
   ad:['{a} me ganhou na primeira frase e me perdeu no preço','intervalo é o pedágio da madrugada','até o comercial tem farol de neblina'],
   dona:['Boa noite, passageiros. O destino é opcional.','Vejo uma luz no fim do túnel. É a do painel.','Quem estiver dirigindo larga o chat. A música eu seguro.','A noite é longa. A vaga é que é apertada.'],
   volta:['{v} essa eu li com reverb','{v} encosta aí, tem café','{v} falou bonito, parece placa de estrada','boa, {v}. segue o fluxo','{v} a madrugada concorda com você','{v} mandou essa e sumiu na neblina']}},
 corre:{
  recados:[
   ['@baldeacao','Perdeu dois ônibus e a paciência','Decorei o disco inteiro na integração. Dava para gravar outro até ele chegar.'],
   ['@meta.batida','Bateram nele também','MC Planilha falou “foca”. Foquei tanto que passei do meu ponto.'],
   ['@pix.agendado','Para um dia melhor','Essa batida me deu coragem de cobrar quem me deve. Era eu mesmo.'],
   ['@flow.de.telemarketing','Não desligue, sua rima é importante','Rimei com o cliente por quinze minutos. Ele cancelou o plano e me seguiu.'],
   ['@marmita.sem.mistura','Arroz autoral','O grave sacudiu minha marmita no colo. Virou feijoada.'],
   ['@coach.do.busao','Palestra até o terminal','Falei que o sucesso é uma viagem. O fiscal perguntou da passagem.'],
   ['@segundo.turno','Do primeiro ele não lembra','Dormi em pé ouvindo a rádio. Acordei promovido a poste.']],
  chat:{
   papo:['acordei às quatro para vencer. perdi para o sono às cinco','quem está no segundo emprego digita com a mão do primeiro','esse grave desentortou a minha coluna','meu chefe sou eu e hoje não vim','o ônibus lotou e o beat também','cliente falou “é rapidinho”. preparem o velório','tenho uma rima com boleto, mas venceu','alguém tem carregador? de celular e de vontade','meta do mês: chegar no mês que vem','marmita no colo, fone no ouvido, dignidade no porta-malas','trabalhei tanto hoje que recebi um agradecimento','fui fazer um corre e voltei andando','meu networking é o pessoal do ponto','descansar é para quem pode, eu só desligo','fiz freestyle na entrevista. não rimou com contratado','três empregos e o meu cachorro ainda me sustenta emocionalmente'],
   som:['“{m}” BATEU SECO','{a} rimou a minha semana inteira','coloquei “{m}” e o ônibus andou mais rápido','esse beat de “{m}” paga aluguel?','{a} falou por mim e nem cobrou hora extra'],
   ad:['{a} me conhece melhor que o RH','até o comercial está fazendo hora extra','abaixa que o cobrador reconhece a minha voz'],
   dona:['Boa, meu povo cansado. Quem sentou, perdeu o lugar.','Aqui ninguém dorme no ponto. Dorme no banco, que é mais macio.','Rima do dia: esforço com desconto. Desconto na folha.','Quem está atrasado, levanta a mão. Agora corre.'],
   volta:['{v} mandou a real e o real desvalorizou','{v} bota isso num refrão','{v} descansa cinco minutos, eu te cubro','respeito, {v}. nota fiscal enviada','{v} isso é flow ou é fome?','{v} você falou tudo no horário de almoço']}},
 suvaco:{
  recados:[
   ['@calca.boca.de.sino','Não passa na porta do elevador','Fiz o passinho no mercado. A promoção era de carne, mas aplaudiram o meu quadril.'],
   ['@suor.nobre','Vem de família','Emprestei minha toalha na pista. Voltou com outra pessoa.'],
   ['@baixo.gordo','O colesterol também','O baixo entrou e a minha lombar saiu.'],
   ['@costeleta.oficial','Tem CPF próprio','Toninho mandou rebolar com calma. A maca também veio com calma.'],
   ['@salto.plataforma','Vê o show do alto','Caí do salto no meio do solo. Deu tempo de fazer duas voltas.'],
   ['@lenta.das.duas','Ainda esperando o convite','Tirei a pessoa mais linda do salão para dançar. Era o espelho.'],
   ['@ventilador.no.tres','E ainda é pouco','Meu vizinho reclamou do barulho. Convidei para a pista. Agora reclamo eu.']],
  chat:{
   papo:['levantei o braço e o cachorro saiu da sala','alguém abre a janela? é urgente e é por minha causa','esse baixo mexeu num quadril que eu nem usava','dançando de meia no corredor, zero arrependimento até agora','caí, mas foi no tempo','minha camisa está mais molhada que o meu currículo','quem tem gelo? é para o joelho','fiz a faxina toda no passinho. quebrei só dois vasos','o globo caiu, mas a festa segue','minha sogra desceu até o chão. chamamos os bombeiros','desliguei o ventilador para ficar no clima. religuei','se eu parar de dançar eu esfrio e se eu esfriar eu travo','aquela lenta e eu abraçado na vassoura','meu fisioterapeuta está aqui e está tomando nota','passei perfume por cima. piorou','no meu tempo a gente suava com mais classe'],
   som:['“{m}” QUE SUINGUE','{a} me fez perder dois quilos e a chave de casa','“{m}” devia vir com toalha','com “{m}” até a minha geladeira rebolou','{a} toca e o meu joelho pede perdão'],
   ad:['{a} falou de mim sem citar o nome','intervalo bom é o que dá para torcer a camisa','{a} chegou na hora certa. o cheiro também'],
   dona:['Boa noite, minhas delícias oleosas. A pista está liberada e escorregadia.','Quem não está dançando, está segurando a bolsa.','Braço para baixo, coração para cima. É lei municipal.','Achei uma dentadura perto da caixa de som. O dono pode vir rebolando.'],
   volta:['{v} fala isso rebolando','{v} chegou e a temperatura subiu dois graus','{v} vem para o meio da roda','respeito, {v}, mas abaixa esse braço','{v} tem suingue até digitando','{v} me tira para dançar na próxima']}},
 couvert:{
  recados:[
   ['@acorde.com.setima','Não sabe o que é, mas concorda','Disse que o disco tinha textura. O garçom achou que eu falava do pudim.'],
   ['@cafe.descafeinado','Qual é o sentido?','A bossa me deixou calmo. A conta me deixou acordado.'],
   ['@boina.no.verao','Coçando com elegância','Fechei os olhos para sentir o piano. Levaram o meu prato.'],
   ['@improviso.financeiro','Sem partitura e sem saldo','O músico improvisou seis minutos. Eu improvisei a desculpa do cartão.'],
   ['@banquinho.e.violao','O banquinho é emprestado','Cantei baixinho no ouvido dela. Ela pediu para eu falar com o gerente.'],
   ['@taca.da.vizinha','Pegou por engano três vezes','Falei “que safra” para um copo de suco de uva. Concordaram.'],
   ['@guardanapo.de.pano','Já tem doze em casa','Vim pelo pão de graça. O pão não era de graça.']],
  chat:{
   papo:['alguém entendeu o solo? pergunto por um amigo','estou balançando a cabeça no ritmo errado, mas com convicção','o garçom já me olhou três vezes. vou pedir outra água','fechei os olhos para parecer profundo e cochilei','esse piano combina com a minha louça suja','a mesa ao lado brigou e a trilha ficou perfeita','pedi o prato mais barato. veio um talo','coloquei para cozinhar. o miojo ficou autoral','aplaudi antes da hora de novo','tem gente que é jazz, eu sou o couvert','a lua, o mar, o violão e a parcela do sofá','servi a água da torneira na jarra bonita. ninguém notou','abri um vinho de promoção e falei em francês com ele','se a música não tem fim, a conta também não vem','o contrabaixo está triste ou é o músico?','minha avó disse que isso é música de dentista. fino'],
   som:['“{m}”, um clássico que acabei de conhecer','{a} toca como quem não olha o preço','“{m}” harmoniza com queijo e solidão','que fraseado, {a}. não sei o que é, mas que fraseado','“{m}” deixou o meu miojo com cara de entrada'],
   ad:['{a} tem notas de desespero no final','o comercial também entra nos 10%?','{a} me serviu a verdade em prato raso'],
   dona:['Boa noite. A música é ao vivo na sua imaginação e na sua conta.','Peço silêncio durante o solo. E durante a cobrança.','A cozinha fechou, mas a melancolia vai até tarde.','Temos uma mesa para dois. O segundo é por sua conta.'],
   volta:['{v} belo comentário, com final amadeirado','{v} aceita um pãozinho? custa vinte e dois reais','{v} disse isso no contratempo. ousado','brindo a isso, {v}. com a taça vazia','{v} anotado, vai sair na conta','{v} fala mais baixo, o contrabaixo é sensível']}}
};
ESTACOES.forEach(e=>Object.assign(e,{chat:COMUNIDADE[e.id].chat,recados:[...COMUNIDADE[e.id].recados,...e.recados]}));
