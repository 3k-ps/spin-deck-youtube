'use strict';
/* O player do YouTube: na vitrola fica pequeno, no lugar da capa do disco,
   e no modo vídeo ocupa a largura do card.
   Regras do YouTube: player oficial, pelo menos 200 × 200 px, à vista, sem nada por cima e com os anúncios dele intocados.
   No computador há um segundo player, de reserva: ele fica guardado e parado enquanto carrega a música seguinte, e os dois trocam
   de lugar quando ela entra. Só o que está à vista toca. No celular é um só, porque o aparelho pode exigir um toque em cada player. */
const Video=(()=>{
 const DUPLO=matchMedia('(pointer:fine)').matches;
 let caixa=null,a=null,b=null,abrindo=null,abrindoB=null,quer=null,vol=.7,mudo=false,ouve=()=>{};
 const api=()=>new Promise((ok,nao)=>{
  if(window.YT&&YT.Player)return ok();
  const s=document.createElement('script'),t=setTimeout(nao,15000);
  window.onYouTubeIframeAPIReady=()=>{clearTimeout(t);ok()};
  s.onerror=()=>{clearTimeout(t);nao()};s.src='https://www.youtube.com/iframe_api';document.head.append(s);
 });
 /* cada vaga é um player: `id` é o que toca nela, `pronta` é o que está engatilhado */
 const cria=()=>api().then(()=>new Promise((ok,nao)=>{
  const v={p:null,el:document.createElement('div'),id:'',pronta:'',estado:-1,comecou:false,inicio:0},alvo=document.createElement('div'),t=setTimeout(()=>{v.el.remove();nao()},20000);
  v.el.className='vaga';v.el.append(alvo);caixa.append(v.el);if(a)v.el.classList.add('reserva');
  const diz=(...x)=>{if(v===a)ouve(...x)};
  const x=new YT.Player(alvo,{width:'100%',height:'100%',playerVars:{playsinline:1,controls:0,disablekb:1,rel:0,origin:location.origin},events:{
   onReady(){clearTimeout(t);v.p=x;poeVolume(v);ok(v)},
   onStateChange(e){v.estado=e.data;if(v.estado===1)v.comecou=true;diz('estado',v.estado)},
   onError(e){if(v!==a)v.pronta='';diz('erro',e.data)},
   onAutoplayBlocked(){diz('barrado')}}});
 }));
 const poeVolume=v=>{if(!v||!v.p)return;v.p.setVolume(Math.round(vol*100));mudo?v.p.mute():v.p.unMute()};
 const perto=(v,novo,s,d)=>!!v&&v.pronta===novo&&Math.abs(v.inicio-s)<d;
 function carrega(v,novo,s){v.pronta='';v.id=novo;v.comecou=false;v.estado=-1;v.inicio=s;v.p.loadVideoById({videoId:novo,startSeconds:s})}
 function engatilha(v,novo,s){if(perto(v,novo,s,15))return;v.id='';v.pronta=novo;v.comecou=false;v.estado=-1;v.inicio=s;v.p.cueVideoById({videoId:novo,startSeconds:s})}
 function solta(v){v.id=v.pronta;v.pronta='';v.comecou=false;v.estado=-1;v.p.playVideo()}
 function troca(){
  const v=a;a=b;b=v;a.el.classList.remove('reserva');b.el.classList.add('reserva');
  if(b.id&&b.estado!==0)b.p.pauseVideo();b.id='';
 }
 return{
  aoOuvir(f){ouve=f},
  prepara(onde){caixa=onde;return abrindo||=cria().then(v=>{a=v;if(quer){const q=quer;quer=null;this[q[2]?'deixaPronta':'abre'](q[0],q[1])}else ouve('pronto')},()=>{abrindo=null;ouve('fora')})},
  abre(novo,s=0){
   if(!a){quer=[novo,s];return}
   /* a mesma música só muda de ponto: abrir de novo traria outro anúncio do YouTube */
   if(novo===a.id&&a.comecou&&a.estado!==0){if(Math.abs(a.p.getCurrentTime()-s)>2)a.p.seekTo(s,true);a.p.playVideo();return}
   /* já estava engatilhada, e quase no ponto: é só dar play */
   if(perto(a,novo,s,20))return solta(a);
   if(perto(b,novo,s,20)){troca();return solta(a)}
   carrega(a,novo,s);
  },
  /* deixa a música engatilhada, sem tocar: o player já busca os dados dela, e o play sai mais rápido.
     Se há música no ar, quem prepara a próxima é o player de reserva */
  deixaPronta(novo,s=0,noAr=false){
   if(!a){quer=[novo,s,true];return}
   if(!noAr){if(!perto(b,novo,s,15))engatilha(a,novo,s);return}
   if(!DUPLO)return;
   if(b)return engatilha(b,novo,s);
   abrindoB||=cria().then(v=>{b=v;engatilha(b,novo,s)},()=>{});
  },
  pausa(){quer=null;if(a&&a.id&&a.estado!==0)a.p.pauseVideo()},
  vai(s){if(a)a.p.seekTo(s,true)},
  volume(v,m){vol=v;mudo=m;poeVolume(a);poeVolume(b)},
  get tempo(){return!a?0:a.comecou?a.p.getCurrentTime()||0:a.inicio},get duracao(){return a&&a.comecou?a.p.getDuration()||0:0},
  get estado(){return a?a.estado:-1},get pronto(){return!!a}
 };
})();
