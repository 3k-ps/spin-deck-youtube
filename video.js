'use strict';
/* O player do YouTube: na vitrola fica pequeno, no lugar da capa do disco,
   e no modo vídeo ocupa a largura do card.
   Regras do YouTube: player oficial, pelo menos 200 × 200 px, à vista, sem nada por cima e com os anúncios dele intocados.
   No computador há um segundo player, de reserva: ele fica guardado e parado enquanto carrega a música seguinte, e os dois trocam
   de lugar quando ela entra. Só o que está à vista toca. No celular é um só, porque o aparelho pode exigir um toque em cada player. */
const Video=(()=>{
 const DUPLO=matchMedia('(pointer:fine)').matches;
 let caixa=null,a=null,b=null,abrindo=null,abrindoB=null,quer=null,vez=0,vol=.7,mudo=false,baixa=1,ouve=()=>{};
 const api=()=>new Promise((ok,nao)=>{
  if(window.YT&&YT.Player)return ok();
  const s=document.createElement('script'),t=setTimeout(nao,15000);
  window.onYouTubeIframeAPIReady=()=>{clearTimeout(t);ok()};
  s.onerror=()=>{clearTimeout(t);nao()};s.src='https://www.youtube.com/iframe_api';document.head.append(s);
 });
 /* cada vaga é um player: `id` é o que toca nela, `pronta` é o que está engatilhado */
 const cria=()=>api().then(()=>new Promise((ok,nao)=>{
  const v={p:null,el:document.createElement('div'),id:'',pronta:'',estado:-1,comecou:false,inicio:0,antes:-1,base:0,mexeu:0},alvo=document.createElement('div'),t=setTimeout(()=>{v.el.remove();nao()},20000);
  v.el.className='vaga';v.el.append(alvo);caixa.append(v.el);if(a)v.el.classList.add('reserva');
  const diz=(...x)=>{if(v===a)ouve(...x)};
  const x=new YT.Player(alvo,{width:'100%',height:'100%',playerVars:{playsinline:1,controls:0,disablekb:1,rel:0,origin:location.origin},events:{
   onReady(){clearTimeout(t);v.p=x;poeVolume(v);ok(v)},
   onStateChange(e){v.estado=e.data;if(v.estado===1)v.comecou=true;diz('estado',v.estado)},
   onError(e){if(v!==a)v.pronta='';diz('erro',e.data)},
   onAutoplayBlocked(){diz('barrado')}}});
 }));
 const poeVolume=v=>{if(!v||!v.p)return;v.p.setVolume(Math.round(vol*100*(v===a?baixa:1)));mudo?v.p.mute():v.p.unMute()};
 const perto=(v,novo,s,d)=>!!v&&v.pronta===novo&&Math.abs(v.inicio-s)<d;
 const zera=v=>{v.antes=-1;if(baixa<1){baixa=1;poeVolume(v)}};
 function carrega(v,novo,s){zera(v);v.pronta='';v.id=novo;v.comecou=false;v.estado=-1;v.inicio=s;v.p.loadVideoById({videoId:novo,startSeconds:s})}
 function engatilha(v,novo,s){if(perto(v,novo,s,15))return;v.id='';v.pronta=novo;v.comecou=false;v.estado=-1;v.inicio=s;v.p.cueVideoById({videoId:novo,startSeconds:s})}
 function solta(v){zera(v);v.id=v.pronta;v.pronta='';v.comecou=false;v.estado=-1;v.p.playVideo()}
 function troca(){
  const v=a;a=b;b=v;a.el.classList.remove('reserva');b.el.classList.add('reserva');
  if(b.id&&b.estado!==0)b.p.pauseVideo();b.id='';
 }
 return{
  aoOuvir(f){ouve=f},
  prepara(onde){caixa=onde;return abrindo||=cria().then(v=>{a=v;if(quer){const q=quer;quer=null;this[q[2]?'deixaPronta':'abre'](q[0],q[1])}else ouve('pronto')},()=>{abrindo=null;ouve('fora')})},
  abre(novo,s=0){
   vez++;
   if(!a){quer=[novo,s];return}
   /* a mesma música só muda de ponto: abrir de novo traria outro anúncio do YouTube */
   if(novo===a.id&&a.comecou&&a.estado!==0){if(Math.abs(a.p.getCurrentTime()-s)>2)a.p.seekTo(s,true);a.p.playVideo();return}
   /* ainda abrindo, ou com um anúncio na tela: recomeçar traria outro anúncio */
   if(novo===a.id&&a.estado!==0){a.p.playVideo();return}
   /* já estava engatilhada, e quase no ponto: é só dar play */
   if(perto(a,novo,s,20))return solta(a);
   if(perto(b,novo,s,20)){troca();return solta(a)}
   carrega(a,novo,s);
  },
  /* deixa a música engatilhada, sem tocar: o player já busca os dados dela, e o play sai mais rápido.
     Se há música no ar, quem prepara a próxima é o player de reserva */
  deixaPronta(novo,s=0,noAr=false){
   vez++;
   if(!a){quer=[novo,s,true];return}
   if(!noAr){if(!perto(b,novo,s,15))engatilha(a,novo,s);return}
   if(!DUPLO)return;
   if(b)return engatilha(b,novo,s);
   abrindoB||=cria().then(v=>{b=v;engatilha(b,novo,s)},()=>{});
  },
  /* passa para outra versão da mesma música sem buraco: a atual segue tocando enquanto a reserva prepara a nova, engatilhada
     um pouco à frente; quando a rádio chega nesse ponto, as duas trocam de lugar. `ponto` diz onde a rádio está. Devolve false se não há reserva */
  emenda(novo,ponto,trocou,falhou){
   if(!DUPLO||!a||a.estado!==1)return false;
   const n=++vez,limite=Date.now()+12000;let s=0;
   const passo=()=>{
    if(n!==vez)return;const t=ponto();
    if(b&&!s){s=t+1.6;b.pronta='';engatilha(b,novo,s)}
    else if(b&&b.pronta!==novo||Date.now()>limite)return falhou(t);
    else if(b&&b.estado===5&&t>=s-.25){troca();solta(a);trocou();return}
    setTimeout(passo,60);
   };
   if(!b)abrindoB||=cria().then(v=>{b=v},()=>{});
   passo();return true;
  },
  desiste(){vez++},
  /* pede play de novo, sem recarregar nada: depois de um anúncio o player às vezes fica parado, esperando */
  empurra(){if(a&&a.p)a.p.playVideo()},
  pausa(){vez++;quer=null;if(a&&a.id&&a.estado!==0)a.p.pauseVideo()},
  vai(s){if(a)a.p.seekTo(s,true)},
  volume(v,m){vol=v;mudo=m;poeVolume(a);poeVolume(b)},
  /* baixa o som aos poucos no fim da música, de 1 a 0 */
  suaviza(f){if(a&&f!==baixa){baixa=f;poeVolume(a)}},
  /* a música está mesmo andando? Durante um anúncio o relógio do vídeo fica parado. Chamar várias vezes por segundo */
  anda(){
   if(!a||a.estado!==1){if(a)a.antes=-1;return false}
   const t=a.p.getCurrentTime()||0,ja=Date.now();
   if(a.antes<0||Math.abs(t-a.antes)>2){a.antes=a.base=t;a.mexeu=0;return false}
   if(t>a.antes){a.antes=t;a.mexeu=ja}
   return t-a.base>.2&&ja-a.mexeu<900&&t>=a.inicio-2;
  },
  duplo:DUPLO,
  get codigo(){return a?a.id||a.pronta:''},
  get tempo(){return!a?0:a.comecou?a.p.getCurrentTime()||0:a.inicio},get duracao(){return a&&a.comecou?a.p.getDuration()||0:0},
  get estado(){return a?a.estado:-1},get pronto(){return!!a}
 };
})();
