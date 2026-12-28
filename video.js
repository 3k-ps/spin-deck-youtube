'use strict';
/* O player do YouTube. É um só, sempre o mesmo, trocando de música: na vitrola fica pequeno, no lugar da capa do disco,
   e no modo vídeo ocupa a largura do card.
   Regras do YouTube: player oficial, pelo menos 200 × 200 px, à vista, sem nada por cima e com os anúncios dele intocados. */
const Video=(()=>{
 let p=null,abrindo=null,quer=null,id='',pronta='',estado=-1,comecou=false,inicio=0,vol=.7,mudo=false,ouve=()=>{};
 const api=()=>new Promise((ok,nao)=>{
  if(window.YT&&YT.Player)return ok();
  const s=document.createElement('script'),t=setTimeout(nao,15000);
  window.onYouTubeIframeAPIReady=()=>{clearTimeout(t);ok()};
  s.onerror=()=>{clearTimeout(t);nao()};s.src='https://www.youtube.com/iframe_api';document.head.append(s);
 });
 const cria=caixa=>api().then(()=>new Promise((ok,nao)=>{
  const alvo=document.createElement('div'),t=setTimeout(nao,20000);caixa.replaceChildren(alvo);
  const x=new YT.Player(alvo,{width:'100%',height:'100%',playerVars:{playsinline:1,controls:0,disablekb:1,rel:0,origin:location.origin},events:{
   onReady(){clearTimeout(t);ok(x)},
   onStateChange(e){estado=e.data;if(estado===1)comecou=true;ouve('estado',estado)},
   onError(e){ouve('erro',e.data)},
   onAutoplayBlocked(){ouve('barrado')}}});
 }));
 const poeVolume=()=>{if(!p)return;p.setVolume(Math.round(vol*100));mudo?p.mute():p.unMute()};
 return{
  aoOuvir(f){ouve=f},
  prepara(caixa){return abrindo||=cria(caixa).then(x=>{p=x;poeVolume();if(quer){const q=quer;quer=null;this[q[2]?'deixaPronta':'abre'](q[0],q[1])}else ouve('pronto')},()=>{abrindo=null;ouve('fora')})},
  /* a mesma música só muda de ponto: abrir de novo traria outro anúncio do YouTube */
  abre(novo,s=0){
   if(!p){quer=[novo,s];return}
   if(novo===id&&comecou&&estado!==0){if(Math.abs(p.getCurrentTime()-s)>2)p.seekTo(s,true);p.playVideo();return}
   /* já estava engatilhada, e quase no ponto: é só dar play */
   if(novo===pronta&&Math.abs(inicio-s)<20){pronta='';id=novo;comecou=false;estado=-1;p.playVideo();return}
   pronta='';id=novo;comecou=false;estado=-1;inicio=s;p.loadVideoById({videoId:id,startSeconds:s});
  },
  /* deixa a música engatilhada, sem tocar: o player já busca os dados dela, e o play sai mais rápido */
  deixaPronta(novo,s=0){
   if(!p){quer=[novo,s,true];return}
   if(novo===pronta&&Math.abs(inicio-s)<15)return;
   id='';pronta=novo;comecou=false;estado=-1;inicio=s;p.cueVideoById({videoId:novo,startSeconds:s});
  },
  pausa(){quer=null;if(p&&id&&estado!==0)p.pauseVideo()},
  vai(s){if(p)p.seekTo(s,true)},
  volume(v,m){vol=v;mudo=m;poeVolume()},
  get tempo(){return p&&comecou?p.getCurrentTime()||0:inicio},get duracao(){return p&&comecou?p.getDuration()||0:0},
  get estado(){return estado},get pronto(){return!!p}
 };
})();
