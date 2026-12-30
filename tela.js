'use strict';
const $=id=>document.getElementById(id);
const N=ESTACOES.length,semMov=matchMedia('(prefers-reduced-motion: reduce)');
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const relogio=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
/* ---------- capas ---------- */
const svg=b=>`<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${b}</svg>`;
const motivo=e=>e.motif.replace(/="([ABC])"/g,(_,x)=>`="${e.pal['ABC'.indexOf(x)]}"`);
/* cor do rótulo: a da rádio se der leitura; senão, preto ou branco */
const luz=h=>{const [r,g,b]=[1,3,5].map(i=>{const v=parseInt(h.slice(i,i+2),16)/255;return v<=.04?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
const contraste=(a,b)=>{const [x,y]=[luz(a),luz(b)].sort((m,n)=>n-m);return (x+.05)/(y+.05)};
const corTexto=p=>[p[1],p[2],'#111216','#ffffff'].find(c=>contraste(c,p[0])>=4.5)||'#111216';
const rotulo=(t,e)=>`<path fill="${e.pal[0]}" d="M0 86h100v14H0z"/><text x="6" y="95" fill="${corTexto(e.pal)}" font-weight="800" font-size="${Math.min(7,150/t.length)}" font-family="Plus Jakarta Sans,sans-serif">${esc(t)}</text>`;
const capaRadio=e=>svg(`<path fill="${e.pal[0]}" d="M0 0h100v100H0z"/>${motivo(e)}${rotulo(e.name,e)}`);
function capaFaixa(e,item){
 if(item.capa)return`<img src="${esc(item.capa)}" alt="">`;
 const i=Math.max(0,FAIXAS.filter(f=>f.radio===e.id).indexOf(item)),g=(i>>2)%3,p=e.pal,[a,b,c]=g===0?p:g===1?[p[2],p[0],p[1]]:[p[1],p[2],p[0]],v={...e,pal:[a,b,c]},m=motivo(v);
 const corpo=[`<g transform="translate(50 46) scale(1.45) translate(-50 -46)">${m}</g>`,
  `<path fill="${c}" d="M0 0h100v100H0z"/><circle cx="50" cy="44" r="38" fill="${a}"/><g transform="translate(50 44) scale(.62) translate(-50 -46)">${m}</g>`,
  rep(4,j=>`<g transform="translate(${j%2*50} ${(j>>1)*43}) scale(.5 .43)">${m}</g>`),
  `<path fill="${b}" d="M0 0h30v100H0z"/><g transform="translate(22 6) scale(.8)">${m}</g>`][i%4];
 return svg(`<path fill="${a}" d="M0 0h100v100H0z"/>${corpo}${rotulo(item.titulo,v)}`);
}
const PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l12.500-7.500z"/></svg>',PAUSA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.500h4v15H6zM14 4.500h4v15h-4z"/></svg>';
/* ---------- cards abaixo da vitrola ---------- */
/* cada comercial tem a própria capa de CD; um comercial de teste, sem capa, usa a genérica */
const capaAd=(e,item)=>svg(capaCD((item&&item.capa)||e.comerciais[0][0])||`<path fill="${e.pal[1]}" d="M0 0h100v100H0z"/><path fill="${e.pal[0]}" d="M20 42h12l22-16v44L32 54H20z"/><path fill="none" stroke="${e.pal[0]}" stroke-width="5" stroke-linecap="round" d="M64 38c5 5 5 15 0 20M73 30c10 10 10 26 0 36"/>`);
const ICONE={
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
 grade:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8 3v4M16 3v4"/>',
 estilo:'<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>',
 humor:'<circle cx="12" cy="12" r="9"/><path d="M8.500 14.500c2 2 5 2 7 0M9 9.500v.5M15 9.500v.5"/>',
 hora:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>',
 povo:'<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 5a3.500 3.500 0 0 1 0 6.500M18 14.500c2 .8 3.500 2.500 3.500 5.500"/>',
 sede:'<path d="M12 21c4-5 7-8 7-11.500a7 7 0 0 0-14 0C5 13 8 16 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
 bula:'<path d="M12 4l9 16H3zM12 10v4.500M12 17v.3"/>'};
const icone=n=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICONE[n]}</svg>`;
document.querySelectorAll('[data-ico]').forEach(x=>x.insertAdjacentHTML('afterbegin',icone(x.dataset.ico)));
/* avatar ilustrado de ouvinte, nas cores da rádio */
const PELE=['#f1c9a5','#8d5a3b','#d79f74','#5f3b28','#e8b48c'];
const CABELO=['<path d="M28 44c-3-30 47-30 44 0-8-9-14-13-22-13s-14 4-22 13z"/>',
 '<path d="M26 66c-6-52 54-52 48 0l-8-2c2-20-4-28-16-28s-18 8-16 28z"/>',
 '<circle cx="50" cy="17" r="9"/><path d="M29 42c0-24 42-24 42 0-12-10-30-10-42 0z"/>',
 '<circle cx="33" cy="33" r="11"/><circle cx="46" cy="25" r="12"/><circle cx="60" cy="27" r="12"/><circle cx="69" cy="37" r="9"/>',
 '<path d="M27 36c2-19 44-19 46 0zM60 33h24v5H60z"/>'];
const EXTRA=['<path d="M35 47h12v7H35zM53 47h12v7H53zM47 50h6"/>','','<path d="M27 50a23 23 0 0 1 46 0M24 46v12M76 46v12" stroke-width="6"/>','<path d="M42 65c5-4 11-4 16 0"/>',''];
function avatar(e,i){
 const [a,b,c]=e.pal,f=[b,c,a][i%3],r=[c,a,b][i%3],escuro=['#242321','#4d2a12','#111216','#3a2f4a','#7a3b1c'][i%5],pele=PELE[(i+(i/5|0)*2+ESTACOES.indexOf(e))%5];
 return `<svg class="av" viewBox="0 0 100 100" aria-hidden="true"><path fill="${f}" d="M0 0h100v100H0z"/><path fill="${r}" d="M14 100c0-22 16-28 36-28s36 6 36 28z"/><path fill="${pele}" d="M43 62h14v14a7 7 0 0 1-14 0z"/><circle cx="50" cy="49" r="20" fill="${pele}"/><g fill="${escuro}">${CABELO[i%5]}</g><g fill="#111216"><circle cx="42" cy="51" r="2.200"/><circle cx="58" cy="51" r="2.200"/></g><path d="M44 60h12" stroke="#111216" stroke-width="2.200" stroke-linecap="round"/><g fill="none" stroke="#111216" stroke-width="2.500" stroke-linecap="round">${EXTRA[(i+(i/5|0)*3)%5]}</g></svg>`;
}
/* ---------- selos: a ideia é a dos chats de transmissão, com as honrarias que o Spin Deck pode pagar ---------- */
const SELOS={
 locucao:['No microfone','Tem a chave do estúdio e o único fone que funciona.|Passando no concurso. Ainda não abrimos concurso.','#e8402b','<path d="M8 1.500a2.700 2.700 0 0 0-2.700 2.700v3.600a2.700 2.700 0 0 0 5.400 0V4.200A2.700 2.700 0 0 0 8 1.500z"/><path fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" d="M3 7.800a5 5 0 0 0 10 0M8 12.800v2"/>'],
 mod:['Moderação','Abaixa o volume dos outros, nunca o próprio.|Reclamando do volume três vezes no mesmo dia.','#1f7a5c','<path d="M8 1l6 2.200v4.300c0 3.700-2.400 6.200-6 7.500-3.600-1.300-6-3.800-6-7.500V3.200z"/><path stroke="var(--fundo,var(--s))" stroke-width="1.700" stroke-linecap="round" d="M5.300 7v2M8 5v6M10.700 7v2"/>'],
 first:['First','Chegou antes da vinheta e faz questão de contar.|Acordando antes de quem apresenta.','#e98325','<path d="M9.900 1.500v13H6.700V5.700L4 7V4.200l3.700-2.700z"/>'],
 demo:['Desde a fita demo','Ouvia a rádio quando ela ainda era ruim de propósito.|Guardando a fita. E achando onde tocar.','#6a4fc0','<path fill-rule="evenodd" d="M2.500 3h11A1.500 1.500 0 0 1 15 4.500v7a1.500 1.500 0 0 1-1.500 1.500h-11A1.500 1.500 0 0 1 1 11.500v-7A1.500 1.500 0 0 1 2.500 3zm2.300 3.200a1.800 1.800 0 1 0 0 3.600 1.800 1.800 0 0 0 0-3.600zm6.400 0a1.800 1.800 0 1 0 0 3.600 1.800 1.800 0 0 0 0-3.600z"/>'],
 carne:['Carnê em dia','Pagou a assinatura. A assinatura não existe.|Pagando. Depois a gente explica.','#d13d7a','<path d="M8 1.200l2 4.400 4.800.5-3.600 3.200 1 4.700L8 11.600 3.800 14l1-4.700L1.200 6.100 6 5.600z"/>'],
 vip:['VIP','Lugar marcado na antessala, ao lado do bebedouro.|Conhecendo alguém que conhece alguém.','#111216','<path fill="#f0bd4f" d="M1.500 4.500L5 7l3-5 3 5 3.500-2.500-1.300 8.500H2.800z"/>'],
 coruja:['Turno da madrugada','Dorme de dia. Diz que é por escolha.|Mandando recado entre duas e cinco da manhã.','#2c4a9e','<path d="M9.500 1.300A6.900 6.900 0 1 0 14.700 10 5.900 5.900 0 0 1 9.500 1.300z"/>'],
 pede:['Pede música','Pede sempre a mesma. A resposta também é a mesma.|Pedindo de novo.','#0f7fa8','<path d="M6 2.700l8-1.500v9.300a2.400 2.400 0 1 1-1.800-2.300V4.700L7.800 5.500v6.800A2.400 2.400 0 1 1 6 10z"/>'],
 estreia:['Estreia','Primeira vez no chat. Seja gentil.|Escrevendo no chat. É o seu, aliás.','#4f9a55','<path d="M7.200 14.500V9.300C3.500 9.400 1.500 7 1.500 3.500 5 3.300 7.300 4.800 8 7.300c.6-3 2.900-4.800 6.500-4.800 0 4-2 6.500-5.700 6.600v5.400z"/>']};
const DISTRIBUI=[['first'],['mod','demo'],['pede'],[],['vip','carne'],['coruja'],['carne'],['mod'],[],['demo','coruja'],['carne','pede'],['pede']];
/* cada ouvinte tem sempre os mesmos selos, no recado e no chat; a distribuição muda de rádio para rádio */
const selosDe=(e,i)=>DISTRIBUI[(i+ESTACOES.indexOf(e)*5)%DISTRIBUI.length];
const iconeSelo=k=>`<i><svg viewBox="0 0 16 16" aria-hidden="true">${SELOS[k][3]}</svg></i>`;
const selo=(k,nome)=>{const [t,d,c]=SELOS[k];return`<span class="selo${nome?' nome':''}" style="--s:${c}" title="${t}: ${d.split('|')[0]}"${nome?'':` role="img" aria-label="Selo: ${t}"`}>${iconeSelo(k)}${nome?`<span>${t}</span>`:''}</span>`};
const selos=(l,nome)=>l.length?`<span class="selos">${l.map(k=>selo(k,nome)).join('')}</span>`:'';
/* cinco recados à vista; os demais abrem em página própria */
const recado=e=>([u,q,t],i)=>`<li>${avatar(e,i)}<div><div class="quem"><b>${esc(u)}</b>${selos(selosDe(e,i),true)}</div><small>${esc(q)}</small><p>${esc(t)}</p></div></li>`;
function poeRecados(e){$('recados').innerHTML=e.recados.slice(0,5).map(recado(e)).join('');$('maisRecados').textContent=`Ver todos os ${e.recados.length} recados`}
function abrePagina(titulo,html){$('ptitulo').textContent=titulo;$('pbody').innerHTML=html;if(!$('pagina').open)abreJanela($('pagina'));$('pbody').scrollTop=0}
const topoPagina=(e,titulo,texto,dica='')=>`<div class="ptopo"><span class="avatar">${logo(e)}</span><div><h3>${esc(titulo)}</h3><p>${esc(texto)}</p>${dica?`<p>${esc(dica)}</p>`:''}</div></div>`;
function pagRecados(){const e=ESTACOES[cur];
 abrePagina('Recados dos ouvintes',topoPagina(e,e.name,`${e.recados.length} recados que chegaram à redação`)+`<ul class="pgrade" id="mural">${e.recados.map(recado(e)).join('')}</ul>`+
  `<section class="colecao"><h3>Coleção de selos</h3><p>São ${Object.keys(SELOS).length}. Nenhum dá desconto.</p><ul>${Object.entries(SELOS).map(([k,[t,d,c]],i)=>{const [frase,como]=d.split('|');return`<li style="--s:${c}"><div class="figura"><span class="dot" aria-hidden="true">${String(i+1).padStart(2,'0')}</span>${iconeSelo(k)}</div><div class="texto"><b>${t}</b><p>${frase}</p><small><strong>Como se ganha</strong>${como}</small></div></li>`}).join('')}</ul></section>`)}
$('maisRecados').onclick=pagRecados;
function abaChat(sim){
 $('pChat').hidden=!sim;$('pRecados').hidden=sim;$('cChat').setAttribute('aria-pressed',sim);$('cRecados').setAttribute('aria-pressed',!sim);
 Chat.abre(sim);anim($(sim?'pChat':'pRecados'),12);
}
$('cChat').onclick=()=>abaChat(true);$('cRecados').onclick=()=>abaChat(false);
function cards(e){
 $('iname').textContent=e.name;$('ifreq').textContent=e.f;$('islogan').textContent=e.slogan;$('idesc').textContent=e.desc;
 $('host').innerHTML=`${retrato(e)}<span><b>${esc(e.host)}</b>${esc(e.bio)}</span>`;
 poeRecados(e);
 const h=new Date().getHours(),horas=e.grid.map(g=>parseInt(g));let ja=horas.reduce((m,x,i)=>x<=h&&(m<0||x>horas[m])?i:m,-1);
 if(ja<0)ja=horas.indexOf(Math.max(...horas));
 $('grid').innerHTML=e.grid.map((g,i)=>`<li${i===ja?' class="ja"':''}><b>${g.slice(0,3)}</b><span>${g.slice(4)}</span>${i===ja?'<em>Agora</em>':''}</li>`).join('');
}
$('verFicha').onclick=()=>{const e=ESTACOES[cur],x=e.ficha,l=(i,t,c)=>`<div><dt>${icone(i)}${t}</dt><dd>${c}</dd></div>`;
 /* a cena se repete aqui: os ids internos ganham outro nome para não colidir com os da vitrola */
 $('fbody').innerHTML=`<div class="fcapa">${cena(e).replace(/id="(\w+)"/g,'id="$1F"').replace(/url\(#(\w+)\)/g,'url(#$1F)').replace(/href="#(\w+)"/g,'href="#$1F"')}<span class="avatar">${logo(e)}</span><h3>${esc(e.name)}</h3><p class="freq">${esc(e.f)} FM · ${esc(e.genre)}</p><p>${esc(e.slogan)}</p></div>`+
  `<dl class="fcorpo"><div class="fhost">${retrato(e)}<div><small>No microfone</small><b>${esc(e.host)}</b><p>${esc(e.bio)}</p></div></div>`+l('estilo','Estilos',x.estilos.map(t=>`<span class="tag">${esc(t)}</span>`).join(''))+l('humor','Humor da casa',esc(e.mood))+l('hora','Melhor horário para ouvir',esc(x.hora))+l('povo','Quem escuta',esc(x.publico))+l('sede','Estúdio',esc(x.sede))+l('bula','Contraindicação',esc(x.bula))+'</dl>';
 abreJanela($('ficha'));$('fbody').scrollTop=0};
/* "Nesta fita": a música atual e as próximas; a lista inteira abre em página própria */
const tempoTotal=l=>{const m=Math.round(l.reduce((t,f)=>t+f.duracao,0)/60);return m<60?m+' min':Math.floor(m/60)+'h'+String(m%60).padStart(2,'0')};
const daRadio=e=>FAIXAS.filter(f=>f.radio===e.id);
const toca=item=>{item?Player.escolhe(item):Player.comercial()};
function fita(e,item){
 const todas=daRadio(e),lista=[...(item.ad?[]:[item]),...Player.proximas.filter(f=>f!==item)].slice(0,5);
 $('fitaInfo').textContent=`${todas.length} músicas · ${tempoTotal(todas)}`;
 $('tracks').innerHTML=lista.map(f=>`<button>${capaFaixa(e,f)}<span>${esc(f.titulo)}</span><small>${esc(f.artista)} · ${relogio(f.duracao)}</small></button>`).join('')+`<button>${capaAd(e)}<span>Intervalo</span><small>Comerciais da rádio</small></button>`;
 /* tocar num cartão abre a lista já com aquela faixa tocando; na que está no ar, só abre a lista */
 [...$('tracks').children].forEach((b,i)=>{b.item=lista[i];b.onclick=()=>{const ja=b.classList.contains('sel');pagMusicas();if(!ja)toca(b.item);$('lista').querySelector('.sel')?.scrollIntoView({block:'center'})}});
 $('verTudo').hidden=todas.length<6;$('verTudo').textContent=`Ver as ${todas.length} músicas`;
}
function pagMusicas(){
 const e=ESTACOES[cur],todas=daRadio(e),ondinha='<em aria-hidden="true"><i></i><i></i><i></i></em>';
 abrePagina('Nesta fita',topoPagina(e,e.name,`${todas.length} músicas · ${tempoTotal(todas)} `,'Toque em uma música para ouvir. Ao fechar a página, a rádio volta ao vivo.')+
  `<div class="pgrade" id="lista" style="--cor:${e.cor}">${todas.map(f=>`<button>${capaFaixa(e,f)}<span><b>${esc(f.titulo)}</b><small>${esc(f.artista)}</small></span>${ondinha}<time>${relogio(f.duracao)}</time></button>`).join('')}<button>${capaAd(e)}<span><b>Intervalo</b><small>Comerciais da rádio</small></span>${ondinha}</button></div>`);
 [...$('lista').children].forEach((b,i)=>{b.item=todas[i];b.onclick=()=>b.classList.contains('sel')?alternar():toca(b.item)});marca(Player.tela.item);
}
$('verTudo').onclick=pagMusicas;
/* a faixa escolhida vale enquanto a página está aberta */
$('pagina').addEventListener('close',()=>{if(Player.aoVivo())avisa('De volta ao vivo')});
function marca(item){document.querySelectorAll('#tracks>button,#lista>button').forEach(b=>{const s=item.ad?!b.item:b.item===item;b.classList.toggle('sel',s);b.setAttribute('aria-pressed',s)})}
/* ---------- comandos ---------- */
const noAr=()=>Player.tela.tocando,tocar=()=>Player.toca(),alternar=()=>Player.alterna();
/* ---------- pintura ---------- */
/* o spin mostra 5 posições: com menos de 6 rádios, cada uma aparece em mais de uma vaga da roda */
const VAGAS=N*Math.ceil(6/N);
const itens=Array.from({length:VAGAS},(_,i)=>{const e=ESTACOES[i%N];const b=document.createElement('div');b.className='item';b.dataset.i=i%N;b.vaga=i;
 b.innerHTML=`<div class="knob">${logo(e)}</div><span><b>${e.name}</b><small>${e.genre}</small></span><button class="go">Ouvir</button>`;$('wheel').append(b);return b});
$('wave').innerHTML=rep(36,i=>`<i style="--i:${i}"></i>`);
const anim=(el,y,d=0)=>semMov.matches||el.animate([{opacity:0,translate:`0 ${y}px`},{opacity:1,translate:'0 0'}],{duration:600,delay:d,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});
/* ---------- troca de rádio: a agulha sai, o disco vira e a agulha volta ---------- */
let discoRadio=-1,viraDisco=false,trocaN=0;
const espera=ms=>new Promise(r=>setTimeout(r,ms));
function poeDisco(){
 const t=Player.tela,e=ESTACOES[t.k],ad=!!t.item.ad;viraDisco=false;
 if(discoRadio!==t.k){$('cena').innerHTML=cena(e);anim($('cena'),0);if(ad)$('label').innerHTML=capaRadio(e)}
 discoRadio=t.k;
 if(!ad){$('art').innerHTML=capaFaixa(e,t.item);$('label').innerHTML=t.item.capa?capaRadio(e):capaFaixa(e,t.item);if(!document.body.classList.contains('troca'))anim($('art'),14)}
 if(ad)$('adart').innerHTML=capaAd(e,t.item);$('adart').style.opacity=ad?1:0;
}
async function trocaDisco(){
 viraDisco=true;
 /* no celular o spin cobre a tela: a troca começa quando ele fecha */
 if($('tuner').open)return;
 const n=++trocaN,corpo=document.body.classList,fim=()=>corpo.remove('troca');
 if(semMov.matches||document.hidden||video){fim();return poeDisco()}
 const disco=$('vira');[disco].forEach(x=>x.getAnimations().forEach(a=>a instanceof CSSTransition||a.cancel()));
 corpo.add('troca');await espera(420);if(n!==trocaN)return;
 const sai={duration:300,easing:'cubic-bezier(.55,0,.85,.4)',fill:'forwards'},volta={duration:520,easing:'cubic-bezier(.16,1,.3,1)'};
 const a=disco.animate([{transform:'none'},{transform:'translateY(-7%) scale(1.07) rotateY(90deg)'}],sai);
 await espera(300);if(n!==trocaN)return;
 poeDisco();a.cancel();
 disco.animate([{transform:'translateY(-7%) scale(1.07) rotateY(-90deg)'},{transform:'none'}],volta);
 await espera(430);if(n===trocaN)fim();
}
let visto='',fitaVista='',vistaRadio=-1,cur=0;
function pinta(msg=''){
 const t=Player.tela,e=ESTACOES[t.k],on=noAr(),ad=!!t.item.ad;
 if(cur!==t.k){cur=t.k;alvo+=mod(cur-alvo+N/2)-N/2}
 e.espectro.forEach((c,i)=>$('wave').style.setProperty('--e'+(i+1),c));document.body.classList.toggle('playing',on);document.querySelector('.deck').classList.toggle('on',on);
 /* computador: "No ar" é só um indicador, sem clique. Celular: no lugar dele, o botão que volta para a tela */
 itens.forEach((x,i)=>{const g=x.querySelector('.go'),ar=on&&i%N===cur,t=!ar?'Ouvir':desk.matches?'No ar':'Continuar ouvindo';if(g.textContent!==t){g.textContent=t;g.disabled=t==='No ar';g.classList.toggle('volta',t==='Continuar ouvindo')}});
 if($('play').on!==on){$('play').on=on;$('play').innerHTML=on?PAUSA:PLAY;$('play').setAttribute('aria-label',on?'Pausar':'Tocar')}
 if(on)$('ligar').hidden=true;
 $('note').textContent=msg;$('espera').hidden=!t.anuncio;document.body.style.setProperty('--forma',t.forma||'16/9');document.body.classList.toggle('intervalo',ad&&!t.item.arquivo.startsWith('yt:'));$('verYT').hidden=ad;if(!ad)$('verYT').href=t.link;
 const chave=cur+'|'+t.item.arquivo;
 if(chave!==visto){visto=chave;
  if(discoRadio!==cur&&discoRadio>=0)trocaDisco();else if(!viraDisco)poeDisco();
  $('title').textContent=t.item.titulo;$('sub').textContent=t.item.artista;poeVoto(t.item);anim($('title'),10);
 }
 if(cur!==vistaRadio){vistaRadio=cur;$('cdisc').innerHTML=logo(e);$('console').style.setProperty('--cor',e.cor);$('cname').textContent=e.name;$('cmeta').textContent=e.genre;cards(e);poeRodape();anim($('cname'),20,60);anim($('cmeta'),14,120)}
 if(chave!==fitaVista)fita(e,t.item);fitaVista=chave;
 pedeRitmo(Player.proximas[0]);marca(t.item);if(window.Chat)Chat.segue(cur,chave);
 const r=Player.falta;$('inext').textContent=ad?'No ar: intervalo comercial':r?`Comercial em ${r} ${r===1?'música':'músicas'}`:'Comercial logo depois desta música';
}
$('play').onclick=alternar;
/* ---------- gostei e não gostei ----------
   Só visual por enquanto: o voto vale para esta visita, volta marcado quando a música volta e não é enviado a ninguém. */
const votos=new Map(),botoesVoto=[...document.querySelectorAll('[data-voto]')];
const MAO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.500 10.500h3.700v10H2.500z"/><path d="M6.200 11.200l4.200-7.900c.3-.6.8-.9 1.400-.8 1.400.2 2.300 1.500 2.100 2.900l-.6 4.100h5.600c1.500 0 2.600 1.400 2.200 2.900l-1.700 6.200c-.3 1.100-1.300 1.900-2.400 1.900H9.500c-1.300 0-2.300-.6-3.300-1.300"/></svg>';
botoesVoto.forEach(b=>{b.innerHTML=MAO;b.onclick=()=>{
 const item=Player.tela.item,v=b.dataset.voto;if(item.ad)return;
 const novo=votos.get(item.arquivo)!==v;novo?votos.set(item.arquivo,v):votos.delete(item.arquivo);poeVoto(item);
 if(!novo||semMov.matches)return;
 const m=b.firstChild,y=v==='sim'?'':' scaleY(-1)';
 m.animate(v==='sim'?[{transform:'none'},{transform:'rotate(-22deg) scale(1.3)',offset:.35},{transform:'rotate(6deg) scale(.95)',offset:.7},{transform:'none'}]:[{transform:'none'+y},{transform:'translateY(5px) rotate(14deg)'+y,offset:.35},{transform:'translateY(-1px) rotate(-4deg)'+y,offset:.7},{transform:'none'+y}].map(k=>({...k,transform:k.transform.replace('none ','')})),{duration:520,easing:'ease-out'});
 if(v==='sim')ESTACOES[cur].espectro.concat(ESTACOES[cur].espectro).forEach((c,i,l)=>{const p=document.createElement('i'),a=i/l.length*2*Math.PI-1.2;p.style.background=c;b.append(p);
  p.animate([{transform:'scale(.4)',opacity:1,easing:'cubic-bezier(.16,1,.3,1)'},{transform:`translate(${Math.cos(a)*40}px,${Math.sin(a)*40}px) scale(1)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*48}px,${Math.sin(a)*48}px) scale(0)`,opacity:0}],{duration:750}).onfinish=()=>p.remove()});
}});
function poeVoto(item){$('voto').classList.toggle('ad',!!item.ad);botoesVoto.forEach(b=>{b.disabled=!!item.ad;b.setAttribute('aria-pressed',!item.ad&&votos.get(item.arquivo)===b.dataset.voto)})}
/* ---------- vitrola ou vídeo ----------
   O player do YouTube é um só. Na vitrola ele fica pequeno, no lugar da capa do disco, com a versão que mostra a capa do álbum quando existe; no modo vídeo, a capa cresce até a largura do card. */
let video=false;
function modoVideo(sim){
 if(sim===video)return;video=sim;document.body.classList.toggle('video',sim);
 $('mVideo').setAttribute('aria-pressed',sim);$('mAudio').setAttribute('aria-pressed',!sim);Player.capa(!sim);
}
$('mVideo').onclick=()=>modoVideo(true);$('mAudio').onclick=()=>modoVideo(false);
/* com o dedo: arrastar para a esquerda traz o vídeo, e para a direita traz a vitrola de volta, na ordem dos botões */
{const palco=document.querySelector('.palco');let g=null;
 palco.onpointerdown=e=>{g=e.isPrimary&&!e.button?{x:e.clientX,y:e.clientY}:null};
 palco.onpointerup=e=>{if(!g)return;const x=e.clientX-g.x,y=e.clientY-g.y;g=null;if(Math.abs(x)>50&&Math.abs(x)>Math.abs(y)*1.5)modoVideo(x<0)};
 palco.onpointercancel=()=>{g=null};palco.ondragstart=e=>e.preventDefault()}
/* onde o player fica: na vaga da capa, enquanto ela estiver à vista; senão, no canto da tela, acima de qualquer janela.
   Assim ele nunca toca escondido nem coberto, como o YouTube exige. No chat em tela cheia do celular, fica no topo. */
const telao=$('telao');let lugarVisto='';
function poeTelao(){
 const c=$('cover').getBoundingClientRect(),L=document.documentElement.clientWidth,H=innerHeight,aberta=!!document.querySelector('dialog[open]');
 const visivel=Math.max(0,Math.min(c.bottom,H)-Math.max(c.top,0))/c.height;
 const topo=$('cheia').open&&!desk.matches,canto=!topo&&(aberta||visivel<(lugarVisto[0]==='c'?.72:.6));
 let k,css;
 if(topo){const y=window.visualViewport?visualViewport.offsetTop:0;k='t'+y;css=['fixed',0,`calc(${y}px + env(safe-area-inset-top,0px))`,'100%','200px']}
 else if(canto){const P=Video.duplo?200:244,w=desk.matches&&(aberta||!video)?P:aberta||desk.matches?Math.min(356,L-24):P;k='c'+w+(aberta?'a':'')+L;css=['fixed',`${aberta&&!desk.matches?(L-w)/2:L-w-(desk.matches?20:12)}px`,`calc(100dvh - ${desk.matches?220:212}px - env(safe-area-inset-bottom,0px))`,w+'px','200px']}
 else{const y=c.top+scrollY,x=c.left;k=['v',x,y,c.width,c.height].map(n=>n.toFixed?n.toFixed(1):n).join();css=['absolute',x.toFixed(1)+'px',y.toFixed(1)+'px',c.width.toFixed(1)+'px',c.height.toFixed(1)+'px']}
 document.body.classList.toggle('avisoAlto',(topo||canto||c.bottom>H-96)&&!desk.matches);
 if(k===lugarVisto)return;lugarVisto=k;['position','left','top','width','height'].forEach((p,i)=>telao.style[p]=css[i]);
}
/* ---------- janelas ----------
   showModal() poria a janela por cima do player do YouTube, e isso não é permitido. Aqui ela abre sobre um véu, abaixo dele. */
let focoAntes=null;
function abreJanela(d){if(d.open)return;focoAntes=document.activeElement;d.show();$('veu').hidden=false;document.querySelectorAll('header,main,footer').forEach(x=>x.inert=true);document.documentElement.classList.add('janela')}
document.querySelectorAll('dialog').forEach(d=>{d.setAttribute('aria-modal','true');d.addEventListener('close',()=>{if(document.querySelector('dialog[open]'))return;$('veu').hidden=true;document.querySelectorAll('header,main,footer').forEach(x=>x.inert=false);document.documentElement.classList.remove('janela');if(focoAntes)focoAntes.focus({preventScroll:true})})});
const fechaJanelas=()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close());
$('veu').onclick=fechaJanelas;addEventListener('keydown',e=>{if(e.key==='Escape')fechaJanelas()});
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
/* a faixa do sistema acompanha a tela que está aberta */
const faixa=document.querySelector('meta[name=theme-color]'),pintaFaixa=()=>{faixa.content=$('tuner').open&&innerWidth<=500?'#f3f6fd':document.querySelector('.pag[open]')||$('cheia').open&&innerWidth<=768?'#F9FAFC':'#E5E6F3'};
['tuner','ficha','credits','pagina','cheia'].forEach(i=>new MutationObserver(pintaFaixa).observe($(i),{attributeFilter:['open']}));
$('openCredits').onclick=()=>{
 $('cbody').innerHTML='<p>Versão de teste. As músicas e os vídeos pertencem aos artistas e às gravadoras e tocam direto do YouTube, pelo player oficial. O Spin Deck não guarda cópia deles. As capas são ilustrações da própria rádio. Rádios, locutores, anunciantes e recados de ouvintes são fictícios.</p>'+
  ESTACOES.map(e=>`<details><summary>${e.name}<small>${daRadio(e).length} músicas · ${tempoTotal(daRadio(e))}</small></summary><ul>${daRadio(e).map(f=>`<li><b>${esc(f.titulo)}</b><small>${esc(f.artista)} · canal ${esc(f.canal)}</small><div><a href="${esc(f.link)}" target="_blank" rel="noopener">Ver no YouTube</a></div></li>`).join('')}</ul></details>`).join('')+
  `<h3>Comerciais</h3><p>Anunciantes fictícios, com vozes sintéticas em português do Brasil. O fundo musical dos comerciais novos usa trechos, com volume reduzido, de músicas com licença Creative Commons, listadas com link e licença nos créditos do <a href="https://3k-ps.github.io/spin-deck/" target="_blank" rel="noopener">Spin Deck original</a>: Chillin Hard e Dream Culture (Kevin MacLeod), Green Leaves e Nice And Easy (Jason Shaw), No.02 (Room For A Ghost), One Knife (Every Now and Every Then), Neon Laser Horizon, Ethernight Club e Dances and Dames (Kevin MacLeod), Good Kids Inst e Phases (HoliznaRAPS), Steak Fingers (C. Scott), Fender Funk, Chi Town Funk (Mr Smith), Sunny Side Groove (Veslair music), Take Four, Cool Struttin’ (Geoff Harvey - Purple Planet Music), DarxieLand, Vivacity e In Your Arms (Kevin MacLeod).</p><ul>${VOZES.map(v=>`<li><b>${esc(v.radio)}</b><small>${esc(v.voz)}</small><div>${v.links.map(l=>`<a href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])}</a>`).join('')}</div></li>`).join('')}</ul>`;
 abreJanela($('credits'));$('cbody').parentNode.scrollTop=0};
/* ---------- rodapé ---------- */
/* para ligar uma rede, basta preencher o endereço: sem ele, o botão avisa que o perfil ainda vem */
const REDES=[
 ['Instagram','','<g fill="none" stroke="currentColor" stroke-width="2"><rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="17" cy="7" r="1.300"/>'],
 ['TikTok','','<path d="M16 2.500c.3 2.700 1.900 4.400 4.500 4.600v3.300a8 8 0 0 1-4.500-1.400v6.300a6.200 6.200 0 1 1-6.200-6.200l1 .1v3.500a2.800 2.800 0 1 0 1.900 2.600V2.500z"/>'],
 ['YouTube','','<path fill-rule="evenodd" d="M21.800 7.300a2.700 2.700 0 0 0-1.900-1.900C18.200 5 12 5 12 5s-6.200 0-7.900.4a2.700 2.700 0 0 0-1.900 1.900C1.800 9 1.800 12 1.800 12s0 3 .4 4.700c.2 1 1 1.700 1.900 1.900 1.700.4 7.900.4 7.900.4s6.200 0 7.900-.4a2.700 2.700 0 0 0 1.900-1.900c.4-1.700.4-4.700.4-4.700s0-3-.4-4.700zM10 15.200V8.800l5.400 3.200z"/>'],
 ['GitHub','https://github.com/3k-ps/spin-deck-youtube','<path d="M12 2a10 10 0 0 0-3.200 19.500c.5.100.7-.2.7-.500v-1.700c-2.800.6-3.400-1.300-3.400-1.300-.5-1.200-1.100-1.500-1.100-1.500-.9-.6.100-.6.100-.6 1 .1 1.500 1 1.500 1 .9 1.500 2.400 1.100 2.900.8.100-.6.400-1.100.6-1.300-2.200-.3-4.600-1.100-4.600-5a4 4 0 0 1 1-2.700c-.1-.3-.4-1.300.1-2.700 0 0 .8-.3 2.700 1a9.500 9.500 0 0 1 5 0c1.900-1.300 2.700-1 2.700-1 .5 1.400.2 2.400.1 2.700a4 4 0 0 1 1 2.700c0 3.900-2.300 4.700-4.600 5 .4.300.7.900.7 1.900v2.800c0 .3.200.6.700.500A10 10 0 0 0 12 2z"/>']];
$('redes').innerHTML=REDES.map(([n,u,i])=>{const s=`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${i}</svg>`;return`<li>${u?`<a href="${u}" target="_blank" rel="noopener" aria-label="${n}" title="${n}">${s}</a>`:`<button data-rede="${n}" aria-label="${n}, em breve" title="${n}, em breve">${s}</button>`}</li>`}).join('');
let avisoFim=0;
function avisa(texto){$('aviso').textContent=texto;$('aviso').classList.add('ver');clearTimeout(avisoFim);avisoFim=setTimeout(()=>$('aviso').classList.remove('ver'),2800)}
$('redes').onclick=e=>{const b=e.target.closest('[data-rede]');if(b)avisa(`O ${b.dataset.rede} do Spin Deck chega em breve.`)};
$('rRadios').innerHTML=ESTACOES.map((e,i)=>`<li><button data-radio="${i}"><i style="--c:${e.cor}"></i>${esc(e.name)}</button></li>`).join('');
function poeRodape(){document.querySelectorAll('[data-radio]').forEach(b=>+b.dataset.radio===cur?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))}
const sobe=()=>scrollTo({top:0,behavior:semMov.matches?'auto':'smooth'});
$('rRadios').onclick=e=>{const b=e.target.closest('[data-radio]');if(!b)return;const k=+b.dataset.radio;if(k!==cur)Player.sintoniza(k);if(!noAr())tocar();sobe()};
$('aoTopo').onclick=sobe;
const TEXTOS={
 sobre:['Sobre o projeto',()=>`<p>O Spin Deck é uma rádio online de humor. São ${N} estações com nome, locutor, grade, ouvintes e anunciantes inventados, e ${FAIXAS.length} músicas conhecidas, que tocam pelo player oficial do YouTube. Esta é uma versão de teste, separada do <a href="https://3k-ps.github.io/spin-deck/" target="_blank" rel="noopener">Spin Deck original</a>.</p><p>Gire o spin, pare numa estação e deixe tocando. A programação segue o relógio: você entra no meio do que está no ar, e quem sintoniza a mesma estação na mesma hora ouve a mesma música. De tempos em tempos entra um comercial. Não adianta procurar o produto.</p><h3>O que é de verdade</h3><p>As músicas, os vídeos e os artistas. Tudo está listado nos créditos, com o link de cada um no YouTube.</p><h3>O que é de mentira</h3><p>O resto. As estações, os locutores, as marcas dos comerciais, os recados e as conversas do chat foram escritos para o projeto. Qualquer semelhança com uma rádio real é coincidência ou falta de verba.</p>`],
 licencas:['Direitos das músicas',()=>`<p>As ${FAIXAS.length} músicas pertencem aos artistas e às gravadoras. Elas não ficam guardadas aqui: cada uma toca do canal indicado nos créditos, pelo player oficial do YouTube, com os anúncios e a contagem de visualizações dele.</p><p>Se o dono de um vídeo desligar a opção de tocar em outros sites, a rádio pula para a música seguinte.</p>`],
 privacidade:['Privacidade',()=>'<p>O Spin Deck não pede cadastro e não tem anúncios próprios de verdade nem contador de visitas próprio.</p><h3>O chat</h3><p>É uma simulação. O que você escreve fica só na sua tela e some quando a página é fechada. Ninguém recebe.</p><h3>O que fica no aparelho</h3><p>Só o estilo de onda que você escolheu no player, para ele voltar igual na próxima visita.</p><h3>Quem mais participa</h3><p>As letras do site vêm do Google Fonts, os vídeos vêm do YouTube, e a página fica em um serviço de hospedagem. Esses serviços recebem o endereço de internet do seu aparelho para entregar os arquivos.</p><p>O player do YouTube pode mostrar anúncios e usar cookies, segundo a <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Política de Privacidade do Google</a>. Ao usar a rádio, valem também os <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener">Termos do YouTube</a>.</p>']};
document.querySelector('footer').addEventListener('click',ev=>{const k=ev.target.closest('[data-ir]')?.dataset.ir;if(!k)return;
 if(k==='musicas')pagMusicas();else if(k==='recados')pagRecados();else if(k==='ficha')$('verFicha').click();
 else if(k==='chat'){abaChat(true);$('comunidade').scrollIntoView({behavior:semMov.matches?'auto':'smooth',block:'center'})}
 else{const [t,f]=TEXTOS[k];abrePagina(t,`<div class="ptexto">${f()}</div>`)}});
/* ---------- volume e timer ---------- */
let vol=.3,mudo=false;
/* o iPhone não deixa a página mudar o volume: ali fica só o botão de mudo, e o volume é o do aparelho */
$('console').classList.toggle('semvol',!Player.temVolume);
function volume(v,m=false){vol=Math.min(1,Math.max(0,v));mudo=m;Player.volume(vol,mudo);
 const p=Math.round(vol*100);$('fill').style.width=$('thumb').style.left=p+'%';$('vnum').textContent=mudo?'––':p;
 $('mute').classList.toggle('m',mudo);$('mute').setAttribute('aria-pressed',mudo);$('mute').setAttribute('aria-label',mudo?'Ligar o som (M)':'Tirar o som (M)');$('waves').style.display=mudo?'none':'';$('slider').setAttribute('aria-valuenow',mudo?0:p)}
const sl=$('slider'),arrasta=e=>{const r=sl.getBoundingClientRect();volume((e.clientX-r.left)/r.width)};
sl.onpointerdown=e=>{sl.setPointerCapture(e.pointerId);arrasta(e)};
sl.onpointermove=e=>{if(sl.hasPointerCapture(e.pointerId))arrasta(e)};
sl.addEventListener('wheel',e=>{e.preventDefault();volume(vol-Math.sign(e.deltaY)*.04)},{passive:false});
$('mute').onclick=()=>volume(vol,!mudo);
/* ---------- dial ---------- */
const mod=n=>((n%N)+N)%N,desk=matchMedia('(min-width:769px)'),wh=$('wheel');
/* computador: linha fina que acompanha a curva do spin, com uma seta em cada ponta */
const trilho=document.createElement('div');trilho.id='trilho';trilho.setAttribute('aria-hidden','true');
trilho.innerHTML='<svg aria-hidden="true"><mask id="vao" maskUnits="userSpaceOnUse" x="-20" y="-50" width="400" height="900"><path fill="#fff" d="M-20-50h400v900H-20z"/>'+'<circle/>'.repeat(VAGAS)+'</mask><g mask="url(#vao)"><path/></g></svg>';
const vaos=[...trilho.querySelectorAll('circle')],SOBRA=22;let meio=0,raio=0,pontas=[];
function poeTrilho(h){
 const it=passo-12;meio=h/2+SOBRA;raio=it/2+1;const X=d=>18+it/2+15*d*d,f=Math.min(2.68,(h/2+4)/passo),p=[];
 for(let i=0;i<=40;i++){const d=f*(i/20-1);p.push(X(d).toFixed(1)+' '+(meio+d*passo).toFixed(1))}
 /* a ponta da seta faz parte da mesma linha: nasce exatamente onde o arco termina e segue a inclinação dele */
 const g=Math.atan2(passo,30*f),asa=9,seta=s=>{const x=X(f),y=meio+s*f*passo,r=k=>`${(x-asa*Math.cos(g+k*.62)).toFixed(1)} ${(y-s*asa*Math.sin(g+k*.62)).toFixed(1)}`;return `M${r(-1)}L${x.toFixed(1)} ${y.toFixed(1)}L${r(1)}`};
 pontas=[-1,1].map(s=>[X(f),meio+s*f*passo]);
 trilho.querySelector('g path').setAttribute('d','M'+p.join('L')+seta(-1)+seta(1));trilho.firstChild.setAttribute('height',h+2*SOBRA);
}
let passo=118,pos=0,alvo=0,mao=null,girando=0,dente=0;
function arruma(){
 itens.forEach((e,i)=>{const d=naRoda(i-pos),a=Math.abs(d);
  e.style.transform=`translate(${Math.min(170,15*d*d)}px,${d*passo+Math.sign(d)*Math.min(1,a)*4}px) rotate(${d*10}deg) scale(${1-a*.07})`;
  e.style.opacity=Math.max(0,Math.min(1-a*.2,(2.6-a)*1.8));e.style.visibility=a>2.58?'hidden':'';e.style.zIndex=9-Math.round(a);
  e.classList.toggle('sel',a<.4);
  const v=vaos[i];v.setAttribute('cx',18+raio+Math.min(170,15*d*d));v.setAttribute('cy',meio+d*passo+Math.sign(d)*Math.min(1,a)*4);v.setAttribute('r',Math.max(0,(raio-2)*(1-a*.07)*Math.min(1,(2.6-a)*4)))});
 const n=Math.round(pos);if(n!==dente){dente=n;if(!mudo)Player.clique()}
}
/* distância até o centro, dando a volta na roda */
const naRoda=n=>((n+VAGAS/2)%VAGAS+VAGAS)%VAGAS-VAGAS/2;
const mede=()=>{const h=wh.clientHeight;if(!h)return;passo=Math.max(66,Math.min(116,h/5.15));wh.style.setProperty('--item',passo-12+'px');poeTrilho(h)};addEventListener('resize',mede);
let giroEm=0;
function gira(t){
 if(!$('tuner').open&&!desk.matches){girando=0;return}
 const dt=Math.min(.1,Math.max(0,(t-giroEm)/1000));giroEm=t;
 if(!mao){pos+=(alvo-pos)*(semMov.matches?1:1-Math.exp(-9*dt));if(Math.abs(alvo-pos)<.008){pos=alvo;if(mod(alvo)!==cur)Player.sintoniza(mod(alvo))}}
 arruma();girando=requestAnimationFrame(gira);
}
const liga=()=>{mede();alvo=cur;pos=cur-1.5;dente=Math.round(pos);arruma();if(!girando)girando=requestAnimationFrame(gira)};
$('change').onclick=()=>{abreJanela($('tuner'));liga()};
/* celular: soltou o dedo na rádio, ela já toca por trás; o spin só fecha quando a pessoa toca em Continuar ouvindo ou no card da rádio do meio */
function escolheu(){const k=mod(alvo);if(k!==cur)Player.sintoniza(k);if(!noAr())tocar()}
$('tuner').addEventListener('close',()=>{if(viraDisco)trocaDisco()});
/* computador: dial aberto à esquerda e player acima do toca-discos; celular: player e seletor em tela cheia */
function lugar(){
 if(desk.matches){if($('tuner').open)$('tuner').close();document.querySelector('main>section:last-child').prepend($('console'));$('arc').append(trilho,wh);liga()}
 else{$('arc').prepend($('console'));$('tuner').append(trilho,wh)}
}
desk.addEventListener('change',()=>{lugar();pinta()});
/* as setas são só desenho: um toque nelas não pode cair na rádio vizinha */
const naSeta=e=>{const r=trilho.getBoundingClientRect();return pontas.some(([x,y])=>Math.hypot(e.clientX-r.x-x,e.clientY-r.y-y)<22)};
wh.onpointerdown=e=>{wh.setPointerCapture(e.pointerId);mao={y:e.clientY,p:pos,item:e.target.closest('.item'),go:e.target.closest('.go'),last:e.clientY,t:e.timeStamp,v:0,moveu:false,seta:naSeta(e)}};
wh.onpointermove=e=>{if(!mao)return;const dt=Math.max(1,e.timeStamp-mao.t);mao.v=(e.clientY-mao.last)/dt;mao.last=e.clientY;mao.t=e.timeStamp;if(Math.abs(e.clientY-mao.y)>6)mao.moveu=true;pos=mao.p-(e.clientY-mao.y)/passo};
wh.onpointerup=wh.onpointercancel=e=>{if(!mao)return;if(mao.seta&&!mao.moveu){mao=null;return}if(e.type==='pointerup')acende();
 if(mao.moveu)alvo=Math.round(pos-(e.timeStamp-mao.t<90?Math.max(-2,Math.min(2,mao.v))*1.1:0));
 else if(mao.go&&e.type==='pointerup'){const g=mao.go;mao=null;ouvir(g);return}
 else{const d=mao.item?Math.round(naRoda(mao.item.vaga-pos)):0;
  if(mao.item&&!d&&$('tuner').open&&e.type==='pointerup'){mao=null;if(!noAr())tocar();$('tuner').close();return}
  alvo=Math.round(pos+d)}
 mao=null;if($('tuner').open&&e.type==='pointerup')escolheu()};
function ouvir(g){const k=+g.parentNode.dataset.i;if(k!==cur)Player.sintoniza(k);if(!noAr())tocar();if($('tuner').open)$('tuner').close()}
/* pelo teclado; com o dedo ou o mouse, quem resolve é o pointerup */
wh.onclick=e=>{const g=e.target.closest('.go');if(g&&!e.detail)ouvir(g)};
/* ---------- teclado ---------- */
const SETA={ArrowUp:-1,ArrowLeft:-1,ArrowDown:1,ArrowRight:1};
addEventListener('keydown',e=>{
 const k=e.key,dir=SETA[k];if(e.target.closest('input,textarea'))return;
 if($('tuner').open){if(dir){e.preventDefault();alvo+=dir}else if(k==='Enter'&&!e.target.closest('.go')){e.preventDefault();escolheu()}return}
 if(e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]'))return;
 if(dir){e.preventDefault();e.target===sl?volume(vol+(k=='ArrowUp'||k=='ArrowRight'?.05:-.05)):Player.sintoniza(mod(cur+dir))}
 else if(k>='1'&&k<=String(N))Player.sintoniza(+k-1);
 else if(k==' '&&!e.target.closest('button')){e.preventDefault();if(!e.repeat)alternar()}
 else if(k.toLowerCase()=='m')volume(vol,!mudo);
 else if(k=='L'&&e.shiftKey)abreLab();
});
/* ---------- lab (escondido) ---------- */
function abreLab(){if(!$('lab').open)abreJanela($('lab'))}
/* no celular o link abre o app do YouTube no ponto da rádio: é lá que o Premium do ouvinte libera segundo plano e tela bloqueada */
if(matchMedia('(pointer:coarse)').matches)$('verYT').textContent='Continuar no app do YouTube';
$('verYT').addEventListener('click',()=>{const t=Player.tela,v=Player.lab.vivo(),id=Video.codigo;if(t.item&&!t.item.ad&&id)$('verYT').href='https://www.youtube.com/watch?v='+id+'&t='+Math.max(0,Math.floor(t.escolhida?t.tempo:v.item===t.item?v.pos:t.tempo))+'s'});
$('lEnd').onclick=()=>Player.lab.fim();$('lNext').onclick=()=>Player.proxima();$('lAd').onclick=()=>Player.comercial();$('lFail').onclick=()=>Player.lab.falha();
$('mandaReg').onclick=()=>{const b=$('mandaReg'),t=Player.lab.diario,diz=x=>{b.textContent=x;setTimeout(()=>{b.textContent='Copiar registro do player'},3000)};navigator.clipboard.writeText(navigator.userAgent+'\n'+t).then(()=>diz('Copiado, é só colar na conversa'),()=>diz('Não deu para copiar'))};
$('lDiario').onclick=()=>navigator.clipboard.writeText(Player.lab.diario).then(()=>{$('lDiario').textContent='Copiado'},()=>{$('lTexto').hidden=false;$('lTexto').value=Player.lab.diario;$('lTexto').select()});
$('upM').onchange=e=>e.target.files[0]&&Player.lab.musica(e.target.files[0]);$('upC').onchange=e=>e.target.files[0]&&Player.lab.comercial(e.target.files[0]);
const peloEndereco=()=>{if(location.hash==='#lab')abreLab()};addEventListener('hashchange',peloEndereco);
/* ---------- animação viva ---------- */
/* O ritmo de cada música já vem medido do próprio áudio (pasta ritmo/): 12 faixas de som, do grave ao agudo, 20 vezes por segundo.
   Assim as ondas seguem a batida em qualquer aparelho, inclusive no iPhone, onde a página não pode ler o som enquanto toca. */
const RITMO=window.RITMO={},pedidos=new Set(),LETRAS='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',VALOR=Object.fromEntries([...LETRAS].map((c,i)=>[c,i/63]));
const chaveRitmo=item=>(item.capa||item.arquivo).split('/').pop().replace(/\.\w+$/,'');
function pedeRitmo(item){if(!item||!/^(audio|comerciais)\//.test(item.capa||item.arquivo))return;const k=chaveRitmo(item);if(pedidos.has(k))return;pedidos.add(k);
 const c=document.createElement('script');c.src=`ritmo/${k}.js`;c.onerror=()=>{c.remove();setTimeout(()=>pedidos.delete(k),5000)};c.onload=()=>c.remove();document.head.append(c)}
/* a página não pode ler o som do YouTube: nas músicas, a onda é um desenho no andamento de cada rádio */
const BPM={boleto:82,gratiluz:96,tetano:120,marginal:118,corre:90,suvaco:112,couvert:104,naftalina:150};
function ritmoInventado(item,s){
 const b=s*(BPM[item.radio]||100)/60,f=b%1,n=b|0,semente=item.arquivo.charCodeAt(4)+item.arquivo.charCodeAt(6),r=(i,j)=>{const x=Math.sin(i*127.1+j*311.7+semente)*43758.5453;return x-Math.floor(x)};
 for(let i=0;i<12;i++){const meio=b*2|0,g=(b*2)%1,bate=i<4?Math.exp(-3.2*f)*(n%2?.75:1):i<8?Math.exp(-2.6*((b+1)%2)/1.2)*.55+r(meio,i)*.5*Math.exp(-2*g):r(b*4|0,i)*.6*Math.exp(-2.4*((b*4)%1));
  faixas[i]+=(Math.min(1,.14+bate*(.62+.3*r(n>>2,i)))-faixas[i])*.35}
}
const faixas=new Float32Array(12);let relTempo=-1,relEm=0;
function leRitmo(x,on,t){
 pedeRitmo(x.item);
 /* o relógio do áudio anda aos saltos em alguns celulares; entre um salto e outro, o tempo é estimado */
 if(x.tempo!==relTempo){relTempo=x.tempo;relEm=t}
 const r=RITMO[chaveRitmo(x.item)];if(on&&!r&&!x.item.ad){ritmoInventado(x.item,x.tempo+Math.min(.3,(t-relEm)/1000));return}
 if(!on||!r){for(let b=0;b<12;b++)faixas[b]*=.86;return}
 const q=(x.tempo+Math.min(.3,(t-relEm)/1000))*20,n=r.length/12,a=Math.min(n-1,q|0),p=Math.min(n-1,a+1),m=q-(q|0);
 for(let b=0;b<12;b++)faixas[b]=VALOR[r[a*12+b]]*(1-m)+VALOR[r[p*12+b]]*m;
}
let esperando=0,vel=0,ang=0,antes=0;
const rolos=[...document.querySelectorAll('.reel circle')],barras=[...$('wave').children];
/* ---------- estilos da onda: barras, pontos, onda e fitas, sempre no degradê da rádio ---------- */
const ONDAS=[['Barras','<path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4"/>'],
 ['Pontos','<path stroke-width="3" d="M5 12h.01M12 5h.01M12 12h.01M12 19h.01M19 12h.01M8.500 8.500h.01M8.500 15.500h.01M15.500 8.500h.01M15.500 15.500h.01"/>'],
 ['Onda','<path fill="currentColor" stroke-linejoin="round" d="M2 12c4 0 4-7 7-7s3 4 5 4 3-2 8 3c-5 5-6 3-8 3s-2 4-5 4-3-7-7-7z"/>'],
 ['Fitas','<path d="M2 12c4-11 6-11 10 0s6 11 10 0M2 12c4-5 6-5 10 0s6 5 10 0M2 12c4 8 6 8 10 0s6-8 10 0"/>']];
$('wave').insertAdjacentHTML('beforeend','<svg viewBox="0 0 360 88" preserveAspectRatio="none"><linearGradient id="grau" gradientUnits="userSpaceOnUse" x1="0" x2="360">'+[1,2,3,4].map(i=>`<stop offset="${(i-1)/3}" style="stop-color:var(--e${i})"/>`).join('')+'</linearGradient>'+rep(5,()=>'<path/>')+'</svg>');
const tracos=[...$('wave').querySelectorAll('path')];let onda=0;
function poeOnda(n){onda=(n%4+4)%4;const [nome,i]=ONDAS[onda],b=$('estilo');$('wave').dataset.estilo=onda;b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg>`;b.title='Estilo da onda: '+nome;b.setAttribute('aria-label',`Estilo da onda: ${nome}. Toque para trocar`);try{localStorage.setItem('onda',onda)}catch{}}
$('estilo').onclick=()=>{poeOnda(onda+1);anim($('wave'),0)};
{let n=0;try{n=+localStorage.getItem('onda')||0}catch{}poeOnda(n)}
const curva=p=>p.map(([x,y],i)=>i?`Q${p[i-1][0].toFixed(1)} ${p[i-1][1].toFixed(1)} ${((x+p[i-1][0])/2).toFixed(1)} ${((y+p[i-1][1])/2).toFixed(1)}`:`${x} ${y}`).join('')+`L${p.at(-1)[0]} ${p.at(-1)[1].toFixed(1)}`;
const media=(a,b)=>{let s=0;for(let i=a;i<b;i++)s+=faixas[i];return s/(b-a)};
let fase=0,brilho=0;
function desenha(alturas,t,dt){
 const grave=media(0,4),medio=media(4,8),agudo=media(8,12);fase+=dt*(.5+2.2*(grave+medio)/2);
 if(onda===2)[[grave,1.5,.5],[medio,2.5,-.8],[agudo,4.5,1.2]].forEach(([e,f,v],j)=>{
  const lado=s=>Array.from({length:61},(_,i)=>{const u=i/60;return[u*360,44+s*(.9+43*Math.min(1,e*1.25)*Math.sin(Math.PI*u)**1.5*Math.abs(Math.sin(Math.PI*f*(u-.5)+fase*v+(j?0:Math.PI/2)))**1.3)]});
  tracos[j].setAttribute('d','M'+curva(lado(-1))+'L'+curva(lado(1).reverse())+'Z')});
 else tracos.forEach((c,j)=>{const e=[grave,medio,(grave+medio)/2,agudo,(medio+agudo)/2][j]*.8+grave*.2;
  c.setAttribute('d','M'+curva(Array.from({length:61},(_,i)=>{const u=i/60;return[u*360,44+42*Math.min(1,e*1.3)*Math.sin(Math.PI*u)**1.2*Math.sin(u*(15+j*2.5)+j*.9-fase*(2.2+j*.35))]})))});
}
function quadro(t){
 const dt=Math.min(.05,(t-antes)/1000);antes=t;const x=Player.tela,on=x.tocando&&!x.carregando;
 {const gira=on&&!semMov.matches&&!document.body.classList.contains('troca');vel+=((gira?200:0)-vel)*Math.min(1,dt*(gira?2.5:on?5:1.4))}ang=(ang+vel*dt)%360;
 $('vinyl').style.transform=`rotate(${ang}deg)`;$('pontos').style.transform=`rotate(${ang}deg)`;$('sheen').style.transform=`rotate(${Math.sin(ang*Math.PI/180)*7}deg)`;
 rolos.forEach(r=>r.style.transform=`rotate(${ang}deg)`);
 leRitmo(x,on,t);
 {const g=media(0,4);brilho+=((on?.1+g*.3:0)-brilho)*Math.min(1,dt*(on&&g*.3+.1>brilho?12:3));$('luz').style.opacity=brilho.toFixed(3);$('luz').style.transform=semMov.matches?'':`scale(${(.92+brilho*.4).toFixed(3)})`}
 /* grave no centro, agudo nas pontas */
 const alturas=barras.map((el,i)=>{const d=Math.floor(Math.abs(i-17.5))*11/17,b=d|0,v=faixas[b]+(faixas[Math.min(11,b+1)]-faixas[b])*(d-b);return Math.min(1,Math.max(.08,v**.85*(1.05-.3*Math.sin(i*2.4)**2)))});
 if(onda<2)barras.forEach((el,i)=>{const a=onda?(2*Math.round(alturas[i]*5)+1)/11:alturas[i];el.style.clipPath=`inset(${50-50*a}% 0 round ${onda?0:9}px)`});else desenha(alturas,t,dt);
 if(!x.tocando||!x.carregando)esperando=t;$('play').classList.toggle('espera',t-esperando>350);
 $('now').textContent=relogio(x.tempo);$('total').textContent=relogio(x.duracao);{const p=x.duracao?Math.min(1,x.tempo/x.duracao):0;$('bar').style.width=p*100+'%';$('arm').style.setProperty('--sulco',p.toFixed(3))}
 if($('lab').open){const r=Player.lab.resumo;$('lmsg').textContent=`${ESTACOES[cur].name}: comercial em ${r.falta} músicas, ${r.atraso.toFixed(1)} s atrás da programação. Carregados: ${r.decks.filter(Boolean).map(a=>a.split('/').pop()).join(' e ')||'nenhum'}.`}
 poeTelao();requestAnimationFrame(quadro);
}
/* ---------- ao abrir: uma rádio sorteada já entra no ar ---------- */
function acende(){if(!$('ligar').hidden&&!noAr())tocar()}
Player.aoMudar(pinta);volume(vol);Player.sintoniza(Math.random()*N|0);pinta();lugar();peloEndereco();poeTelao();Video.prepara(telao);requestAnimationFrame(quadro);
Player.abre().catch(()=>pedeToque());
/* se o navegador barrar o som sem toque, o primeiro toque ou tecla em qualquer lugar liga */
const pedeToque=()=>{if(!Player.tela.tocando)$('ligar').hidden=false};
Player.aoBarrar(pedeToque);
{
 document.addEventListener('click',acende);
 addEventListener('keydown',e=>{if(!['Tab','Escape','Shift','Control','Alt','Meta'].includes(e.key)&&!e.target.closest('button,a,input'))acende()});
}
