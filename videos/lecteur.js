// Lecteur : portrait sur téléphone tenu droit, paysage sinon. Pas de voix, pas de quiz.
{
const $=i=>document.getElementById(i),cv=$('c'),ctx=cv.getContext('2d'),bar=$('bar'),fm=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
let F=null,D=1,t=0,on=false,last=0,poster=true,ch=[],port=false,cache=0;
const qui=(f,t)=>{let i=f.scenes.length-1;while(i&&f.scenes[i].a>t)i--;return i};
function sous(s,lt){const k=s.c.filter(c=>c[0]<=lt).pop();if(!k)return;const z=PORT?50:46,lh=PORT?64:60,mw=PORT?960:1740,by=PORT?1885:1050;let L=wrap(k[1],z,mw);if(!PORT&&L.length>1)for(let w=1700;w>700;w-=40){const M=wrap(k[1],z,w);if(M.length>L.length)break;L=M}
 const h=L.length*lh+36;x.save();x.globalAlpha=out(P(lt,k[0],.35));x.font='900 '+z+'px '+N;const w=Math.max(...L.map(l=>x.measureText(l).width))+(PORT?64:84);rr(W/2-w/2,by-h,w,h,22,'rgba(30,4,10,.92)');L.forEach((l,i)=>tx(l,W/2,by-h+lh+2+i*lh,z,'#fff','center',N));x.restore()}
function draw(f,t,af,c=ctx,k=1,p=port){format(p);x=c;t=cl(t,0,f.D-.001);const i=qui(f,t),S=f.scenes,s=S[i],l=t-s.a;x.setTransform(k,0,0,k,0,0);x.globalAlpha=1;
 if(i&&l<.65){S[i-1].f(S[i-1].d);x.save();x.beginPath();x.arc(W/2,H/2,1110*io(l/.65),0,TAU);x.clip();s.f(l);x.restore()}else s.f(l);if(!af)sous(s,l)}
const D0=()=>draw(F,poster?4.6:t,poster);
function ui(){bar.value=t;bar.style.setProperty('--p',(t/D*100)+'%');$('tm').textContent=fm(t)+' / '+fm(D);$('play').setAttribute('aria-label',on?'Pause':t>=D-.01?'Revoir':'Lire');document.body.classList.toggle('joue',on);$('go').hidden=on||!poster;
 const k=qui(F,Math.min(t,D-.01));ch.forEach((b,i)=>{const a=i===k&&!poster;if(a&&b.getAttribute('aria-current')!=='true')b.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'});b.setAttribute('aria-current',a)})}
function pas(n){if(!on)return;const d=Math.min(.1,Math.max(0,(n-last)/1000));last=n;t+=d;if(t>=D){t=D;on=false;montre()}D0();ui();if(on)requestAnimationFrame(pas)}
function joue(v){if(v&&t>=D-.01)t=0;if(v&&poster){t=0;poster=false}on=v;last=performance.now();D0();ui();montre();if(v)requestAnimationFrame(pas)}
function va(v){t=cl(v,0,D);poster=false;D0();ui()}
// commandes masquées pendant la lecture en paysage sur téléphone
function montre(){document.body.classList.add('cmd');clearTimeout(cache);if(on)cache=setTimeout(()=>document.body.classList.remove('cmd'),2600)}
function taille(){const p=innerHeight>innerWidth;if(p!==port||cv.width!==(p?1080:1920)){port=p;cv.width=p?1080:1920;cv.height=p?1920:1080;document.body.classList.toggle('port',p)}if(F)D0()}
function ouvre(f){on=false;F=f;D=f.D;bar.max=D;t=0;poster=true;$('chap').innerHTML='';ch=f.scenes.map(s=>{const b=document.createElement('button');b.textContent=s.n;b.onclick=()=>{va(s.a);if(!on)joue(true)};$('chap').append(b);return b});
 $('nom').textContent=f.nom;document.title=f.nom+' — en vidéo';cv.setAttribute('aria-label','Vidéo animée : '+f.nom+'. Le texte est affiché en sous-titres.');document.body.classList.add('lecture');taille();ui();montre();scrollTo(0,0)}
function route(){const f=FILMS.find(f=>'#'+f.id===location.hash);if(f)ouvre(f);else{on=false;F=null;document.body.classList.remove('lecture');document.title='Les alcools en vidéo'}}
$('go').onclick=$('play').onclick=()=>joue(!on);cv.onclick=()=>{if(document.body.classList.contains('plat')&&!document.body.classList.contains('cmd')&&on){montre();return}joue(!on)};
bar.oninput=()=>{va(+bar.value);montre()};
$('retour').onclick=e=>{const r=new URLSearchParams(location.search).get('r');if(history.length>1&&document.referrer.indexOf(location.origin)===0){e.preventDefault();history.back()}else $('retour').href='../'+(r||'')};
if(document.fullscreenEnabled){$('plein').hidden=false;$('plein').onclick=()=>(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{})}
addEventListener('keydown',e=>{if(!F||/^(BUTTON|A)$/.test(e.target.tagName)&&e.key===' ')return;if(e.key===' '){e.preventDefault();joue(!on)}else if(e.target!==bar&&e.key==='ArrowRight')va(t+5);else if(e.target!==bar&&e.key==='ArrowLeft')va(t-5);else if(e.key==='Escape'&&document.fullscreenElement)document.exitFullscreen()});
addEventListener('hashchange',route);addEventListener('resize',taille);
const plat=matchMedia('(orientation: landscape) and (max-height: 560px)'),pl=()=>document.body.classList.toggle('plat',plat.matches);pl();plat.addEventListener?.('change',pl);
// galerie (si on ouvre la page sans vidéo précise)
for(const f of FILMS){const a=document.createElement('a');a.href='#'+f.id;const c=document.createElement('canvas');c.width=640;c.height=360;const s=document.createElement('span');s.textContent=f.nom;const m=document.createElement('small');m.textContent=fm(f.D);a.append(c,s,m);$(f.g).append(a);f.cv=c}
self.videos={draw:(id,t,p,af)=>draw(FILMS.find(f=>f.id===id),t,!!af,ctx,1,p),FILMS};
const go=()=>{for(const f of FILMS)draw(f,4.6,true,f.cv.getContext('2d'),1/3,false);if(F)D0()};
taille();route();go();Promise.all([document.fonts.load('40px "Lilita One"'),document.fonts.load('900 40px Nunito')]).then(go).catch(()=>{});
}
