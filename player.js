'use strict';
/* Player: rádio ao vivo pelo relógio, com as músicas no player do YouTube (video.js) e os comerciais em arquivos nossos.
   Cada estação tem uma programação fixa (duas músicas, um comercial…) e o relógio diz em que ponto dela a rádio está:
   quem abre a página ou troca de estação entra no meio do que está no ar. Avisa a tela pela função `aviso`. */
const Player=(()=>{
 const A_CADA=2,FOLGA=1.5,ATRASO=2.5,TOLERA=3.5,ESPERA=20000,ESPERA_YT=240000;
 const SILENCIO='data:audio/wav;base64,UklGRjQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YRAAAAAAAAAAAAAAAAAAAAAAAAAA';
 const st=ESTACOES.map(e=>({id:e.id,n:-1,prox:-1,tempo:0,atual:null,todas:FAIXAS.filter(f=>f.radio===e.id),
  /* o 4º campo é o código do comercial no YouTube. Com ele, o comercial toca no mesmo player das músicas e a janelinha não fecha */
  comerciais:e.comerciais.map(([arquivo,artista,duracao,yt])=>({ad:true,arquivo:yt?'yt:'+yt:arquivo,capa:arquivo,titulo:'Intervalo comercial',artista,duracao,clipe:duracao}))}));
 /* o iPhone não deixa a página mudar o volume */
 const iOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),temVolume=!iOS;
 let ctx,master,cur=0,vol=.7,mudo=false,estado='parado',item=null,avulsa=null,mostrado=null,erros=0,vigia=0,confere=0,adianta=0,desde=0,tocou=false,demora=.6,acerto=0,mudo0=false,sobe=0,empurrou=0,cutucadas=0,religando=0,voltou=0,sumiu=0,mudouTela=0,usouCheia=false,emCheia=false,flutua=false,anuncio=false,tocaCapa=false,livre=false,dormindo=false,comCapa=true,aviso=()=>{};
 const ruins=new Set(),som=new Audio();som.preload='auto';som.playsInline=true;
 const ehVideo=x=>x.arquivo.startsWith('yt:');
 /* na vitrola toca a versão oficial com a capa do álbum, quando a música tem uma; no modo vídeo, o clipe */
 const usaArte=x=>comCapa&&!!x.arte&&!ruins.has(x.arte[0]),codigo=x=>usaArte(x)?x.arte[0]:x.arquivo.slice(3);
 const diario=[],anota=(...x)=>{diario.push([new Date().toLocaleTimeString('pt-BR'),...x].join(' '));if(diario.length>150)diario.shift()};

 /* ---------- programação ----------
    A grade é a mesma em todos os aparelhos: o sorteio parte do nome da rádio e do número da volta, e não do acaso.
    Uma volta passa por todas as músicas algumas vezes, sempre em outra ordem, e tem duração constante. */
 /* a hora vem do servidor do site, para um aparelho com o relógio errado não ouvir a rádio fora de ponto. O cabeçalho Date só
    tem segundos inteiros: cruzando algumas respostas, a margem cai para uma fração disso. Sem resposta, vale o relógio do aparelho */
 let desvio=0,medido=0;const hora=()=>Date.now()+desvio;
 async function acertaRelogio(){
  medido=Date.now();let de=-Infinity,ate=Infinity;
  try{for(let i=0;i<5;i++){
   const ida=Date.now(),r=await fetch('site.webmanifest?hora='+ida,{method:'HEAD',cache:'no-store',signal:AbortSignal.timeout(4000)}),volta=Date.now(),d=Date.parse(r.headers.get('date'));
   if(!r.ok||!d)return;
   de=Math.max(de,d-volta);ate=Math.min(ate,d+1000-ida);await new Promise(ok=>setTimeout(ok,230));
  }}catch{return}
  if(de>ate)return;
  /* relógio certo, ou quase: fica como está */
  const novo=Math.abs((de+ate)/2)<700?0:Math.round((de+ate)/2),mudou=Math.abs(novo-desvio);if(!mudou)return;
  desvio=novo;anota('relógio do aparelho corrigido em',(novo/1000).toFixed(1)+'s');
  if(mudou>2500&&estado==='tocando'&&!avulsa&&item&&(tocou||item.ad))aoPonto();
 }
 let INICIO=Date.UTC(2026,0,1);
 const semente=t=>{let h=2166136261;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=h+0x6D2B79F5|0;let x=Math.imul(h^h>>>15,1|h);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}};
 function embaralha(a,sorte){a=[...a];for(let i=a.length-1;i>0;i--){const j=sorte()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
 /* evita dois seguidos do mesmo artista */
 function separa(a){const r=[];while(a.length){const u=r[r.length-1],i=Math.max(0,a.findIndex(f=>!u||f.artista!==u.artista));r.push(a.splice(i,1)[0])}return r}
 const passada=(s,volta,p)=>separa(embaralha(s.todas,semente(s.id+'|'+volta+'|'+p)));
 function monta(s,volta){
  const P=A_CADA*s.comerciais.length,itens=[];let antes=passada(s,volta-1,P-1),j=0;
  for(let p=0;p<P;p++){
   const l=passada(s,volta,p);
   /* a volta nova não começa pela música que acabou de tocar */
   if(l.length>2&&l[0]===antes[antes.length-1])l.splice(l.length>>1,0,l.shift());
   for(const f of l){itens.push(f);if(++j%A_CADA===0)itens.push(s.comerciais[(j/A_CADA-1)%s.comerciais.length])}
   antes=l;
  }
  /* quanto cada item fica no ar. A folga cobre o tempo de o vídeo abrir */
  let t=0;const comeca=itens.map((x,i)=>{const c=t;t+=x.duracao+(x.ad?.8:FOLGA);return c});
  return{itens,comeca,total:t};
 }
 /* a duração da volta não muda, então dá para achar a volta certa só com uma divisão */
 function grade(s,volta){
  if(!s.voltas)s.voltas=new Map();
  if(!s.voltas.has(volta)){if(s.voltas.size>2)s.voltas.delete(s.voltas.keys().next().value);s.voltas.set(volta,monta(s,volta))}
  return s.voltas.get(volta);
 }
 const tamanho=s=>s.tam||(s.tam=grade(s,0).itens.length),total=s=>s.total||(s.total=grade(s,0).total);
 const vaga=(s,n)=>grade(s,Math.floor(n/tamanho(s))).itens[n%tamanho(s)];
 const comecaEm=(s,n)=>{const v=Math.floor(n/tamanho(s));return INICIO+1000*(v*total(s)+grade(s,v).comeca[n%tamanho(s)])};
 /* o que está no ar neste instante: posição na programação, item e segundo */
 function vivo(s,quando=hora()){
  const t=(quando-INICIO)/1000,v=Math.floor(t/total(s)),g=grade(s,v),x=t-v*total(s);let a=0,b=g.itens.length-1;
  while(a<b){const m=a+b+1>>1;g.comeca[m]<=x?a=m:b=m-1}
  return{n:v*g.itens.length+a,item:g.itens[a],pos:x-g.comeca[a]};
 }
 /* vídeo que o YouTube recusou nesta visita fica de fora: a rádio pula para o item seguinte */
 function noArAgora(s){const v=vivo(s);let k=0;while((pula(vaga(s,v.n+k))||!k&&!v.item.ad&&v.pos>v.item.duracao-3)&&k<40)k++;return k?{n:v.n+k,item:vaga(s,v.n+k),pos:0}:v}
 /* na janelinha e na tela cheia só o vídeo está à vista: um comercial em áudio pararia tudo, então ele fica de fora */
 const semAudio=()=>flutua||emCheia,pula=x=>ruins.has(x.arquivo)||semAudio()&&!ehVideo(x);
 const atraso=()=>{const s=st[cur];return item&&!avulsa&&s.n>=0?(hora()-comecaEm(s,s.n))/1000-tempo():0};
 const tempo=()=>!item?0:ehVideo(item)?Video.tempo:som.currentTime;

 /* ---------- o que toca ---------- */
 function vigiar(){clearTimeout(vigia);const x=item;vigia=setTimeout(()=>{if(x===item&&estado==='tocando'&&!document.hidden&&(ehVideo(x)?Video.estado!==1:som.readyState<3))falhou()},ehVideo(x)?ESPERA_YT:ESPERA)}
 function entra(x,inicio){
  item=x;st[cur].atual=x;clearTimeout(confere);desde=Date.now();tocou=false;anuncio=false;mudo0=false;sobe=0;acerto=0;empurrou=0;religando=0;cutucadas=0;tocaCapa=ehVideo(x)&&usaArte(x);anota('entra',x.titulo,x.artista,'em',inicio.toFixed(0)+'s');
  if(ehVideo(x)){som.pause();aviso();clearTimeout(adianta);Video.abre(codigo(x),inicio)}
  else{
   Video.pausa();engatilha(0);som.src=x.arquivo;som.muted=mudo;if(temVolume)som.volume=vol;
   if(inicio)som.currentTime=inicio;som.play().catch(e=>{if(x===item&&estado==='tocando'&&e.name==='NotAllowedError')barrado()});aviso();
  }
  vigiar();
 }
 /* adianta o que vem depois: a música seguinte fica engatilhada, e o comercial é baixado antes */
 function engatilha(s){if(estado==='tocando'&&!Video.duplo)return;const x=estado==='tocando'?avulsa?null:vaga(st[cur],st[cur].prox):vivo(st[cur]).item;if(x&&ehVideo(x)&&!document.hidden&&!ruins.has(x.arquivo))Video.deixaPronta(codigo(x),Math.min(s,x.duracao-5))}
 function aquece(){
  clearTimeout(adianta);const agora=item;
  adianta=setTimeout(()=>{
   const s=st[cur];if(item!==agora||estado!=='tocando'||avulsa||s.n<0||document.hidden)return;
   const x=vaga(s,s.prox);if(ehVideo(x)){if(!ruins.has(x.arquivo))Video.deixaPronta(codigo(x),0,true);return}
   if(!x.baixado){x.baixado=true;fetch(x.arquivo).then(r=>r.blob()).catch(()=>{x.baixado=false})}
  },5000);
 }
 function parada(){if(estado!=='tocando'&&!avulsa&&!item&&Video.pronto){const v=vivo(st[cur]);if(ehVideo(v.item))engatilha(v.pos)}}
 function barrado(){if(document.hidden)dormindo=true;flutua=false;estado='parado';clearTimeout(vigia);aviso();aoBarrar()}
 let aoBarrar=()=>{};
 function falhou(){
  if(!item)return;
  /* a versão com a capa não abriu: tenta o clipe antes de pular a música */
  if(ehVideo(item)&&tocaCapa&&estado==='tocando'){const t=tempo();ruins.add(item.arte[0]);anota('capa falhou, vai o clipe');entra(item,t);return}
  ruins.add(item.arquivo);
  if(++erros>6){pausa();erros=0;ruins.clear();aviso('Os vídeos não abriram. Confira a internet e toque de novo.');return}
  if(estado==='tocando')passa();
 }
 /* vai para o item seguinte. Se o relógio já passou do começo dele, entra direto no ponto ao vivo */
 function passa(){
  if(estado!=='tocando')return;
  /* página fora de vista: o YouTube não permite começar outro vídeo. A rádio volta quando a página voltar */
  if(document.hidden&&!flutua){dormindo=true;item=null;aviso();return}
  const s=st[cur];
  if(!avulsa&&s.n>=0){let n=s.prox;while(pula(vaga(s,n))&&n<s.prox+40)n++;
   /* terminou bem antes da hora, porque alguém arrastou o tempo: volta para o que está no ar */
   if(!semAudio()&&comecaEm(s,n)-hora()>8000){const v=vivo(s);if(v.item!==item||ehVideo(item)&&v.pos<Video.duracao-9){aoPonto();return}}
   if((hora()-comecaEm(s,n))/1000<ATRASO){s.n=n;s.prox=n+1;entra(vaga(s,n),0);return}}
  avulsa=null;aoPonto();
 }
 function aoPonto(){const s=st[cur],v=noArAgora(s);s.n=v.n;s.prox=v.n+1;entra(v.item,v.pos>2?v.pos+(v.item.ad?0:demora):0)}
 /* ---------- ao vivo ----------
    O relógio manda. Um anúncio do YouTube ou uma internet lenta atrasa a música. Assim que ela começa a andar, vai para o ponto
    em que a rádio está, com o som subindo do zero para o acerto não soar como um pulo. Ela termina na hora da programação.
    Durante o anúncio nada é mexido: ele precisa correr inteiro ou ser pulado por quem ouve. */
 /* Janelinha flutuante: a página fica escondida e o vídeo segue à vista. A página não recebe aviso disso, então vale o conjunto:
    a pessoa passou pela tela cheia, saiu da página, e o vídeo continua andando. Fechou a janelinha, o aparelho pausa e a rádio dorme.
    Escondida, a página só acompanha: os relógios dela ficam lentos, e um pause e play automático fecharia a janelinha. */
 function segue(){
  if(estado!=='tocando'||!item||!ehVideo(item))return;
  const agora=Date.now(),anda=Video.anda();
  if(document.hidden&&!flutua){if(usouCheia&&sumiu&&agora-sumiu>2500&&agora-Video.mexeu<1500){flutua=true;anota('janelinha flutuante')}else return}
  if(anda){if(!tocou){tocou=true;clearTimeout(vigia);aquece();const d=(agora-desde)/1000;if(d<5)demora=demora*.6+Math.max(.2,d-.35)*.4;anota('começou',d.toFixed(1)+'s depois, em',Video.tempo.toFixed(0)+'s,',atraso().toFixed(1)+'s atrás do ao vivo')}
   if(anuncio){anuncio=false;aviso()}}
  else{const preso=Video.estado!==2&&agora-desde>4000&&agora-parou>3500;if(preso&&!anuncio){anuncio=true;anota('esperando o YouTube, estado',Video.estado,'em',Video.tempo.toFixed(0)+'s de',Video.duracao.toFixed(0)+'s');aviso()}if(!document.hidden)acorda(agora);return}
  parou=agora;cutucadas=0;
  const s=st[cur];if(avulsa||s.n<0)return;
  const resta=(comecaEm(s,s.prox)-hora())/1000,falta=Video.duracao-Video.tempo;
  if(resta<=.3&&falta>.8){anota('fim na programação');passa();return}
  const d=atraso();
  /* adiantada só fica se alguém arrastar o tempo no próprio vídeo */
  /* na janelinha não mexe no ponto da música: ela volta ao ao vivo na próxima troca, sem risco de a janelinha fechar */
  if(!document.hidden&&(d>TOLERA||d<-8&&!semAudio())&&resta>6&&agora-acerto>5000){
   /* pulou comerciais na janelinha e ficou à frente: se esta música ainda nem começou no ao vivo, volta para a que está no ar */
   if(hora()<comecaEm(s,s.n)){anota('adiantada, volta ao ao vivo');aoPonto();return}
   acerto=agora;mudo0=true;anota('acerta o ao vivo, estava',d.toFixed(1)+'s atrás');Video.suaviza(0);Video.vai((hora()-comecaEm(s,s.n))/1000+.3);return;
  }
  if(mudo0){mudo0=false;sobe=agora}
  const fim=resta<3&&falta>resta+1?Math.max(0,resta/3):1,volta=sobe?Math.min(1,(agora-sobe)/700):1;
  Video.suaviza(Math.round(Math.min(fim,volta)*20)/20);
 }
 let parou=0;
 /* o player parou sem ninguém pedir, em geral logo depois do anúncio: faz sozinho o pause e play, já no ponto ao vivo.
    Enquanto qualquer coisa anda no player, o anúncio incluído, nada é mexido */
 function acorda(agora){
  if(Video.anuncio&&agora-Video.mexeu<15000)return;
  const quieto=agora-Math.max(Video.mexeu,desde,empurrou,acerto),limite=cutucadas?Math.min(9000,2500+cutucadas*1000):Video.viuAnuncio||Video.estado===5||Video.estado===2?1200:mudo0?2500:5000;
  if(quieto>limite&&cutucadas<12)religa();
 }
 function religa(){
  const agora=Date.now(),s=st[cur];empurrou=agora;cutucadas++;religando=agora+1500;
  const p=avulsa||s.n<0?Video.tempo:Math.min((hora()-comecaEm(s,s.n))/1000+.5,item.duracao-3);
  anota('religa sozinho, vez',cutucadas,'estado',Video.estado,'para',p.toFixed(0)+'s');Video.religa(Math.max(0,p));
 }
 som.addEventListener('ended',()=>{if(estado==='tocando'&&item&&!ehVideo(item))passa()});
 som.addEventListener('error',()=>{if(estado==='tocando'&&item&&!ehVideo(item))falhou()});
 som.addEventListener('playing',()=>{if(item&&!ehVideo(item)){erros=0;aviso()}});
 Video.aoOuvir((que,x)=>{
  anota('YouTube',que,x??'',que==='estado'?'em '+Video.tempo.toFixed(0)+'s':'');
  if(que==='pronto'){parada();return}
  if(que==='fora'){if(estado==='tocando'){pausa();aviso('O YouTube não abriu aqui. Confira a internet ou o bloqueador de anúncios e toque de novo.')}return}
  if(que==='erro'){if(estado==='tocando'&&item&&ehVideo(item))falhou();return}
  if(que==='barrado'){
   if(estado!=='tocando')return;
   /* escondida, insistir com pause e play fecharia a janelinha: espera a pessoa voltar */
   if(document.hidden){anota('play recusado com a página escondida');dormindo=true;return}
   /* depois do anúncio o aparelho pode recusar o play da música. Quem já tocou na página não precisa tocar de novo: insiste antes de pedir */
   const ativo=navigator.userActivation?navigator.userActivation.hasBeenActive:tocou;
   if(ativo&&cutucadas<3){if(Date.now()-empurrou>800)setTimeout(()=>{if(estado==='tocando'&&item&&ehVideo(item)&&!Video.anda()&&Date.now()-empurrou>800)religa()},400);return}
   barrado();return}
  if(que==='anuncio')return;
  if(que==='cheia'){mudouTela=Date.now();emCheia=!!x;if(x)usouCheia=true;return}
  clearTimeout(confere);
  if(x===1){
   if(document.hidden)dormindo=false;
   if(item&&ehVideo(item)){erros=0;clearTimeout(vigia);if(estado!=='tocando')estado='tocando'}else if(estado==='tocando')Video.pausa();
   /* play dado no botão do próprio YouTube, com a rádio ainda desligada */
   else if(!item){toca();return}
   aviso();
  }else if(x===0){
   /* fim de verdade, e não o fim de um anúncio */
   if(item&&ehVideo(item)){if(Video.duracao>0&&Video.duracao-Video.tempo<8)passa();else anota('fim ignorado, em',Video.tempo.toFixed(0)+'s')}
  }
  /* pausa feita no próprio vídeo ou pelo aparelho. No fim da música o YouTube também avisa uma pausa, por isso a espera */
  else if(x===2&&estado==='tocando'&&item&&ehVideo(item))confere=setTimeout(()=>{
   if(Video.estado!==2||estado!=='tocando')return;
   /* ao abrir a janelinha o aparelho pausa por um instante: só dorme se a pausa durar */
   if(document.hidden){confere=setTimeout(()=>{if(Video.estado!==2||estado!=='tocando')return;if(!document.hidden){toca();return}
    /* pode ser só o anúncio do YouTube entrando. Um pause daqui fecharia a janelinha: a rádio só anota que parou. Se o vídeo andar, ela segue; se a pessoa voltar, ela retoma */
    if(Video.anuncio){anota('parado no anúncio, com a janelinha');return}
    anota('parou com a página escondida');dormindo=true},2500);return}
   /* o iPhone pausa o vídeo sozinho ao sair da tela cheia */
   if(Date.now()-mudouTela<1800&&cutucadas<6){religa();return}
   /* parou porque a pessoa saiu da página, ou antes de a música começar: não foi um pedido de pausa */
   if(Date.now()-voltou<2500){toca();return}
   if((!tocou||mudo0||Date.now()<religando)&&cutucadas<6)return;
   pausa();
  },450);
  else aviso();
 });

 /* ---------- comandos ---------- */
 function toca(){
  if(!ctx){ctx=new(window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=mudo?0:vol;master.connect(ctx.destination)}
  ctx.resume();estado='tocando';erros=0;dormindo=false;
  if(!Video.pronto)Video.prepara($('telao'));
  /* o iPhone só libera o som dos comerciais se ele começar dentro de um toque */
  if(!livre){livre=true;som.src=SILENCIO;som.play().catch(()=>{livre=false})}
  avulsa?entra(avulsa,st[cur].tempo):aoPonto();
 }
 function pausa(){
  if(estado!=='tocando')return;if(avulsa)st[cur].tempo=tempo();
  estado='parado';clearTimeout(vigia);clearTimeout(confere);som.pause();Video.pausa();aviso();
 }
 function chiado(){
  if(!ctx||document.hidden)return;ctx.resume();const n=ctx.currentTime,b=ctx.createBuffer(1,ctx.sampleRate*.35,ctx.sampleRate),x=b.getChannelData(0);
  for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length);
  const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=b;f.type='bandpass';f.Q.value=2;f.frequency.setValueAtTime(500,n);f.frequency.exponentialRampToValueAtTime(5000,n+.3);g.gain.value=.25;
  s.connect(f);f.connect(g);g.connect(master);s.start();
 }
 function clique(){
  if(!ctx||document.hidden)return;if(ctx.state!=='running')return;const n=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();
  o.type='triangle';o.frequency.value=1900;g.gain.setValueAtTime(.05,n);g.gain.exponentialRampToValueAtTime(.0001,n+.03);o.connect(g);g.connect(master);o.start(n);o.stop(n+.04);
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden){sumiu=Date.now();return}sumiu=0;flutua=false;voltou=Date.now();if(dormindo||estado==='tocando'&&item&&ehVideo(item)&&Video.estado===2)toca()});
 /* parada, a rádio segue no ar: a tela acompanha a programação */
 setInterval(()=>{if(estado==='tocando'||avulsa)return;const x=vivo(st[cur]).item;if(x!==mostrado){mostrado=x;aviso()}parada()},500);
 setInterval(segue,120);
 acertaRelogio();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-medido>6e5)acertaRelogio()});
 return{
  temVolume,st,clique,toca,pausa,
  aoMudar(f){aviso=f},aoBarrar(f){aoBarrar=f},
  /* troca entre a capa e o clipe, de onde a música estava */
  capa(sim){
   if(sim===comCapa)return;const t=tempo();comCapa=sim;if(!item||!ehVideo(item)){if(estado==='tocando')engatilha(0);return}
   /* com um anúncio na tela, só o tamanho muda: trocar de vídeo traria outro anúncio */
   if(estado==='tocando'&&!tocou)return;
   if(estado!=='tocando'){if(!avulsa)item=null;return}
   clearTimeout(adianta);
   /* voltou atrás antes de a outra versão entrar */
   if(codigo(item)===Video.codigo){Video.desiste();aquece();return}
   const x=item,novo=codigo(x),s=st[cur],noPonto=()=>avulsa||s.n<0?Video.tempo:(hora()-comecaEm(s,s.n))/1000;
   if(!Video.emenda(novo,noPonto,()=>{desde=Date.now();tocou=false;tocaCapa=usaArte(x);anota('troca de modo');vigiar();aviso()},p=>{if(item===x&&estado==='tocando')entra(x,p)}))entra(x,noPonto()+demora);
  },
  proxima(){estado==='tocando'?passa():toca()},
  /* toca uma faixa escolhida na lista, do começo, no lugar da programação */
  escolhe(x){avulsa=x;st[cur].tempo=0;ruins.delete(x.arquivo);toca()},
  comercial(){const l=st[cur].comerciais;this.escolhe(l[Math.random()*l.length|0])},
  /* larga a faixa escolhida e volta para o que está no ar; se a rádio estava parada, continua parada */
  aoVivo(){if(!avulsa)return false;avulsa=null;if(estado==='tocando')toca();else{item=null;aviso()}return true},
  /* tenta tocar assim que a página abre; o navegador pode exigir um toque antes */
  async abre(){const a=new Audio(SILENCIO);await a.play();if(estado!=='tocando')toca()},
  alterna(){estado==='tocando'?pausa():toca()},
  sintoniza(k){if(k===cur)return;avulsa=null;cur=k;item=null;st[k].n=-1;
   if(estado==='tocando'){som.pause();chiado();toca()}else aviso()},
  volume(v,m){vol=v;mudo=m;if(master)master.gain.setTargetAtTime(m?0:v,ctx.currentTime,.02);som.muted=m;if(temVolume)som.volume=v;Video.volume(v,m)},
  /* o que mostrar: tocando, o que se ouve; parada, o que está no ar */
  get tela(){const s=st[cur],on=estado==='tocando'&&!!item,v=on||avulsa?null:vivo(s),x=avulsa||(on?item:v.item),yt=ehVideo(x),d=on?(yt?Video.duracao:som.duration):0;
   return{k:cur,item:x,tocando:estado==='tocando',carregando:estado==='tocando'&&(!on||(yt?Video.estado!==1:som.readyState<3)),escolhida:!!avulsa,
    tempo:v?v.pos:on?tempo():s.tempo,duracao:avulsa&&isFinite(d)&&d>1?d:x.duracao,anuncio:on&&anuncio,
    forma:x.ad?yt?'16/9':'':(on&&yt?tocaCapa:usaArte(x))?'1':x.forma||'16/9',link:x.ad?'':'https://www.youtube.com/watch?v='+(on&&yt?Video.codigo:codigo(x))}},
  /* as próximas músicas da programação */
  get proximas(){const s=st[cur],n=estado==='tocando'&&!avulsa&&s.n>=0?s.n:vivo(s).n,l=[];for(let i=n+1;l.length<4&&i<n+20;i++){const x=vaga(s,i);if(!x.ad&&!l.includes(x))l.push(x)}return l},
  /* quantas músicas faltam até o comercial */
  get falta(){const s=st[cur],n=estado==='tocando'&&!avulsa&&s.n>=0?s.n:vivo(s).n;let q=0;while(!vaga(s,n+1+q).ad)q++;return q},
  lab:{get diario(){return diario.join('\n')},
   /* adianta também o relógio da rádio, para o ao vivo não puxar a música de volta */
   fim(){const t=Player.tela;if(!item)return;const f=Math.max(0,t.duracao-6);if(!avulsa)INICIO-=Math.max(0,f-t.tempo)*1000;ehVideo(item)?Video.vai(f):som.currentTime=f},
   falha:falhou,
   musica(f){Player.escolhe({titulo:f.name.replace(/\.\w+$/,''),artista:'Arquivo de teste',arquivo:URL.createObjectURL(f),duracao:0})},
   comercial(f){Player.escolhe({ad:true,titulo:'Intervalo comercial',artista:'Comercial de teste',arquivo:URL.createObjectURL(f),duracao:0})},
   vivo:(k=cur,quando)=>vivo(st[k],quando),vaga:(k,n)=>vaga(st[k],n),comecaEm:(k,n)=>comecaEm(st[k],n),
   get desvio(){return desvio},
   get resumo(){return{decks:[item&&item.arquivo],n:st[cur].n,atraso:atraso(),falta:Player.falta}}}
 };
})();
