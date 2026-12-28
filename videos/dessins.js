// Outils de dessin et illustrations communes
let W=1920,H=1080,PORT=false;const TAU=Math.PI*2;
const format=p=>{PORT=p;W=p?1080:1920;H=p?1920:1080};let x=document.createElement('canvas').getContext('2d');
const T='"Lilita One",Impact,sans-serif',N='Nunito,system-ui,sans-serif';
const C={bord:'#8c1c31',bordF:'#5c1020',or:'#ffc93c',creme:'#fff3dc',encre:'#2a0810',vert:'#1f5a41',vertC:'#5fae6b',ambre:'#c8641b',vin:'#f4dc86',rouge:'#a3212f',rose:'#f08f84'};
// ---------- outils ----------
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),P=(t,a,d=.7)=>cl((t-a)/d),io=p=>p*p*(3-2*p),out=p=>1-(1-p)**3;
const back=p=>p<=0?0:p>=1?1:1+2.2*(p-1)**3+1.2*(p-1)**2,mix=(a,b,p)=>a+(b-a)*p;
const col=(a,b,p)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=h(a),B=h(b);return`rgb(${A.map((v,i)=>Math.round(mix(v,B[i],p)))})`};
const at=(X,Y,s,r,f)=>{x.save();x.translate(X,Y);x.rotate(r);x.scale(s,s);f();x.restore()};
const pa=(d,f,s,w)=>{const p=new Path2D(d);if(f){x.fillStyle=f;x.fill(p)}if(s){x.strokeStyle=s;x.lineWidth=w||4;x.lineCap=x.lineJoin='round';x.stroke(p)}};
const rr=(X,Y,w,h,r,f)=>{x.beginPath();x.roundRect(X,Y,w,h,r);x.fillStyle=f;x.fill()};
const ci=(X,Y,r,f)=>{x.beginPath();x.arc(X,Y,Math.max(0,r),0,TAU);x.fillStyle=f;x.fill()};
const el=(X,Y,a,b,f,r=0)=>{x.beginPath();x.ellipse(X,Y,a,b,r,0,TAU);x.fillStyle=f;x.fill()};
const tx=(s,X,Y,z,f=C.creme,al='left',ft=T,a=1)=>{if(a<=0)return;x.save();x.globalAlpha*=a;x.font=(ft===N?'900 ':'')+z+'px '+ft;x.textAlign=al;x.textBaseline='alphabetic';x.fillStyle=f;x.fillText(s,X,Y);x.restore()};
const wrap=(s,z,w)=>{x.font='900 '+z+'px '+N;const L=[];let l='';for(const m of s.split(' ')){const n=l?l+' '+m:m;if(x.measureText(n).width>w&&l){L.push(l);l=m}else l=n}L.push(l);return L};
const ti=(s,t,f=C.creme)=>{const p=back(P(t,.35,.6));if(p>0)at(PORT?70:110,PORT?175:150,p,0,()=>PORT?txf(s,0,0,88,940,f,'left',T):tx(s,0,0,96,f))};
// portrait : dessine une zone pensée en paysage, décalée (et réduite)
const zone=(dx,dy,s,f)=>{x.save();x.translate(dx,dy);x.scale(s,s);f();x.restore()};
const bg=f=>{x.fillStyle=f;x.fillRect(0,0,W,H)};
const clip=(d,f)=>{x.save();x.clip(new Path2D(d));f();x.restore()};
// ---------- dessins ----------
const B='M-34 -330H34V-215C34 -170 92 -160 92 -95V150Q92 172 70 172H-70Q-92 172 -92 150V-95C-92 -160 -34 -170 -34 -215Z';
function bottle(X,Y,s,liq,o={}){at(X,Y,s,o.r||0,()=>{const n=o.niv??1;
 pa(B,'#dfe9dc');clip(B,()=>{x.fillStyle=liq;x.fillRect(-100,mix(172,-250,n),200,430);x.fillStyle='rgba(40,0,10,.22)';x.fillRect(34,-340,70,520);x.fillStyle='rgba(255,255,255,.45)';x.fillRect(-74,-110,14,240)});
 rr(-40,-372,80,64,10,o.cap||C.or);rr(12,-372,28,64,[0,10,10,0],'rgba(60,0,10,.25)');
 rr(-92,-52,184,150,0,C.creme);x.fillStyle='rgba(60,0,10,.12)';x.fillRect(40,-52,52,150);rr(-92,-52,184,16,0,o.lab||C.bord);rr(-92,82,184,16,0,o.lab||C.bord);
 txf(o.t??'VERMOUTH',0,18,33,172,o.lab||C.bord,'center',T);txf(o.u??'vin aromatisé',0,54,21,166,C.encre,'center',N)})}
const V='M-95 -120H95L80 110Q78 130 56 130H-56Q-78 130 -80 110Z';
function verre(X,Y,s,liq,n,o={}){at(X,Y,s,0,()=>{el(8,134,100,16,'rgba(0,0,0,.18)');pa(V,'rgba(255,255,255,.35)');
 clip('M-86 -120H86L73 102Q72 112 56 112H-56Q-72 112 -73 102Z',()=>{const h=mix(114,-70,n);x.fillStyle=liq;x.fillRect(-100,h,200,240);x.fillStyle='rgba(255,255,255,.35)';x.fillRect(-100,h,200,7);
  if(o.ice)[[-40,-6,.3],[28,18,-.25],[-8,-52,.12]].forEach(([a,b,r],i)=>{const q=back(P(o.ice,i*.25,.5));if(q>0)at(a,mix(-260,b,q),1,r,()=>{rr(-34,-34,68,68,12,'rgba(255,255,255,.62)');rr(-24,-24,30,12,6,'rgba(255,255,255,.8)')})});
  x.fillStyle='rgba(40,0,10,.14)';x.fillRect(46,-130,60,260)});
 pa(V,null,'rgba(255,255,255,.95)',7);pa('M-70 -92L-60 60',null,'rgba(255,255,255,.75)',9)})}
const PL={
 orange:()=>{pa('M-70 20C-80 -60 40 -90 70 -20C90 40 10 80 -20 40C-40 10 10 -20 30 6',null,'#d9620d',34);pa('M-70 20C-80 -60 40 -90 70 -20C90 40 10 80 -20 40C-40 10 10 -20 30 6',null,'#ff9a2e',22)},
 girofle:()=>{[[-30,10,-.5],[28,-6,.35]].forEach(([a,b,r])=>at(a,b,1,r,()=>{pa('M-9 -10L-5 72H5L9 -10Z','#6b3416');pa('M-26 -34L-8 -8H8L26 -34L8 -22L0 -40L-8 -22Z','#8a4a20');ci(0,-32,15,'#b06a2e')}))},
 cannelle:()=>{[[-14,.5],[22,.32]].forEach(([a,r])=>at(a,0,1,r,()=>{rr(-18,-88,36,176,8,'#a4551f');rr(4,-88,14,176,[0,8,8,0],'#7c3b12');el(0,-88,18,8,'#d08a4a');el(0,-88,9,4,'#6b3010')}))},
 gingembre:()=>{pa('M-84 24C-90 -10 -50 -20 -34 -10C-40 -60 0 -70 8 -22C30 -40 84 -50 86 -8C88 24 50 26 36 22C40 60 -4 70 -14 34C-40 52 -80 50 -84 24Z','#dba55a');pa('M-34 -10Q-26 4 -30 16M8 -22Q16 -8 8 6M36 22Q30 10 34 0',null,'#a87330',6)},
 gentiane:()=>{pa('M0 90V-70',null,'#3f8a4c',10);[60,10,-34].forEach((b,i)=>{pa(`M0 ${b}Q-60 ${b-6} -76 ${b-40}Q-24 ${b-40} 0 ${b}Q24 ${b-40} 76 ${b-40}Q60 ${b-6} 0 ${b}`,'#5fae6b');[-18,0,18].forEach(a=>ci(a,b-18-(a?0:8),13-i,'#ffd12e'))});ci(0,-76,15,'#ffd12e')},
 absinthe:()=>{pa('M0 92C6 30 -6 -20 0 -84',null,'#7f9d84',8);for(let i=0;i<5;i++)[-1,1].forEach(k=>at(0,66-i*34,1,k*(.9-i*.08),()=>{pa(`M0 0C${k*14} -30 ${k*4} -56 0 -62C${-k*12} -44 ${-k*8} -20 0 0`,i%2?'#a9c7a6':'#8fb393')}));ci(-8,-88,8,'#f0dc7a');ci(8,-80,8,'#f0dc7a')},
 quinquina:()=>{[[-26,-.25,'#8d4a26'],[20,.18,'#a85a30']].forEach(([a,r,f])=>at(a,0,1,r,()=>{pa('M-24 -80Q0 -92 24 -78L28 70Q4 92 -26 76Z',f);pa('M-10 -60V50M6 -66V30M16 -30V62',null,'#5e2c12',5)}))}};
const NOM=[['quinquina','Quinquina'],['gentiane','Gentiane'],['absinthe','Absinthe'],['orange','Écorce d’orange'],['cannelle','Cannelle'],['girofle','Clou de girofle'],['gingembre','Gingembre']];
// cuve : verre transparent, niveau 0..1
const Q='M-250 -300H250V250Q250 300 200 300H-200Q-250 300 -250 250Z';
function cuve(X,Y,liq,n,t,f){at(X,Y,1,0,()=>{el(0,340,300,30,'rgba(0,0,0,.22)');rr(-190,290,50,56,6,'#7b4a2a');rr(140,290,50,56,6,'#7b4a2a');pa(Q,'rgba(255,255,255,.22)');
 clip(Q,()=>{const h=mix(300,-215,n);x.beginPath();x.moveTo(-260,310);for(let i=-260;i<=260;i+=20)x.lineTo(i,h+Math.sin(i/55+t*2.4)*7);x.lineTo(260,310);x.fillStyle=liq;x.fill();if(f)f(h);x.fillStyle='rgba(40,0,10,.13)';x.fillRect(160,-310,100,620);x.fillStyle='rgba(255,255,255,.3)';x.fillRect(-222,-270,20,500)});
 pa(Q,null,C.creme,10);rr(-275,-322,550,32,14,'#c9a26a');rr(-275,-306,550,16,[0,0,14,14],'#a47f49')})}
const jet=(X,y0,y1,w,f,p)=>{if(p>0&&p<1){const a=Math.min(1,p*6),b=cl((p-.85)/.15);x.fillStyle=f;x.beginPath();x.roundRect(X-w/2,mix(y0,y1,b),w,mix(y0,y1,a)-mix(y0,y1,b),w/2);x.fill()}};
const verse=(X,Y,s,liq,p,o)=>{const q=io(P(p,0,.18))-io(P(p,.86,.14));if(q>0)bottle(mix(X+500,X,q),mix(Y-200,Y,q),s,liq,{...o,r:-mix(0,2.05,io(P(p,.1,.14)-P(p,.84,.12))),niv:1-.75*P(p,.2,.65)})};
const flottent=(t,n,h,k=1)=>NOM.forEach(([id],i)=>{const a=i*.62,q=P(t,a,.9);if(q<=0)return;const [u,v]=[[-165,.2],[60,.3],[165,.55],[-60,.55],[-170,.82],[20,.88],[150,.95]][i],X=u,Yf=h+50+v*(225-h),Y=q<1?mix(-560,Yf,q*q):Yf+Math.sin(t*1.5+i)*12;at(X,Y,.62*k,Math.sin(t*.8+i*2)*.4+i,PL[id])});
const txf=(s,X,Y,z,w,f,al,ft=N,a=1)=>{x.font=(ft===N?'900 ':'')+z+'px '+ft;const m=x.measureText(s).width;tx(s,X,Y,m>w?z*w/m:z,f,al,ft,a)};
const grain=(f,o)=>()=>{pa('M0 95V-10',null,'#b98a2c',7);for(let i=0;i<5;i++)[-1,1].forEach(k=>at(k*15,18-i*24,1,k*.45,()=>{if(o)pa('M0 -14V-58',null,o,3);el(0,0,11,19,f)}));el(0,-100,11,19,f)};
const boule=(L,r,f,h)=>L.forEach(([a,b])=>{ci(a,b,r,f);ci(a-r*.3,b-r*.3,r*.28,h)});
const GR=[[-34,-30],[0,-34],[34,-30],[-50,0],[-17,-2],[17,-2],[50,0],[-34,28],[0,28],[34,28],[-17,56],[17,56],[0,82]];
const feuille=(X,Y,s,r,f='#5fae6b')=>at(X,Y,s,r,()=>{pa('M0 0C-34 -20 -30 -64 0 -90C30 -64 34 -20 0 0Z',f);pa('M0 0V-70',null,'rgba(0,50,20,.3)',4)});
const pomme=f=>()=>{pa('M0 -44C-40 -72 -86 -40 -78 16C-72 66 -36 92 0 76C36 92 72 66 78 16C86 -40 40 -72 0 -44Z',f);clip('M0 -44C-40 -72 -86 -40 -78 16C-72 66 -36 92 0 76C36 92 72 66 78 16C86 -40 40 -72 0 -44Z',()=>{x.fillStyle='rgba(60,0,10,.16)';x.fillRect(34,-80,60,190);el(-44,-10,11,22,'rgba(255,255,255,.4)',.3)});pa('M0 -42Q2 -72 16 -88',null,'#6b3a1c',9);feuille(8,-66,.5,1.2)};
Object.assign(PL,{
 raisin:()=>{pa('M0 -44V-82',null,'#6b4a22',9);feuille(6,-54,.62,.9);boule(GR,20,'#cddc6a','#f3f8c4')},
 raisinR:()=>{pa('M0 -44V-82',null,'#6b4a22',9);feuille(6,-54,.62,.9);boule(GR,20,'#6a2350','#a4618a')},
 pomme:pomme('#d8392f'),pommeV:pomme('#a9c23f'),
 poire:()=>{pa('M0 -74C-30 -74 -26 -30 -46 -4C-80 34 -56 90 0 90C56 90 80 34 46 -4C26 -30 30 -74 0 -74Z','#d9c63f');el(-30,34,10,24,'rgba(255,255,255,.4)',.3);pa('M34 20Q48 60 20 78',null,'rgba(120,80,0,.25)',10);pa('M0 -72Q2 -92 14 -100',null,'#6b3a1c',9);feuille(6,-82,.5,1.2)},
 framboise:()=>{boule([[-28,-24],[0,-28],[28,-24],[-40,4],[-13,2],[13,2],[40,4],[-26,32],[0,32],[26,32],[-13,58],[13,58],[0,78]],18,'#d6295a','#f58aa8');[-1,0,1].forEach(k=>feuille(0,-34,.42,k*1))},
 cassis:()=>{pa('M0 -90V60',null,'#4d7a3a',7);boule([[-26,-46],[24,-34],[-30,-4],[28,10],[-24,40],[22,52],[0,82]],23,'#3a1540','#8a5a96');feuille(4,-66,.6,1.1)},
 prune:()=>{el(0,14,60,70,'#e6a92c');pa('M10 -52Q38 14 10 80',null,'rgba(150,80,0,.35)',6);el(-28,-6,10,22,'rgba(255,255,255,.45)',.3);pa('M4 -54V-88',null,'#6b3a1c',8);feuille(6,-62,.6,1.2)},
 cerise:()=>{pa('M-36 34Q-30 -40 20 -84Q36 -30 38 30',null,'#5b7a2c',8);boule([[-38,48],[40,42]],36,'#b5122d','#f0808c');feuille(20,-78,.6,1.5)},
 citron:()=>{pa('M-92 0C-70 -14 -60 -58 0 -58C60 -58 70 -14 92 0C70 14 60 58 0 58C-60 58 -70 14 -92 0Z','#ffdf3a');pa('M-50 34Q0 60 52 32',null,'rgba(180,130,0,.35)',9);el(-28,-24,24,9,'rgba(255,255,255,.6)',-.3)},
 citronV:()=>{pa('M-92 0C-70 -14 -60 -58 0 -58C60 -58 70 -14 92 0C70 14 60 58 0 58C-60 58 -70 14 -92 0Z','#7fc241');pa('M-50 34Q0 60 52 32',null,'rgba(20,80,0,.3)',9);el(-28,-24,24,9,'rgba(255,255,255,.55)',-.3)},
 orge:grain('#e3b045','#c99a3a'),ble:grain('#f0c659'),seigle:grain('#b58a4a','#94703a'),
 mais:()=>{pa('M0 -96C-46 -60 -44 50 0 84C44 50 46 -60 0 -96Z','#ffcf3a');for(let r=0;r<7;r++)for(let c=-1;c<2;c++)ci(c*20,-60+r*20,7,'#e8a51c');pa('M0 96C-60 80 -74 10 -50 -34C-40 20 -20 60 0 96ZM0 96C60 80 74 10 50 -34C40 20 20 60 0 96Z','#6aa84f')},
 canne:()=>{[[-26,-.12],[20,.1]].forEach(([a,r])=>at(a,10,1,r,()=>{rr(-15,-90,30,180,8,'#a9b83f');rr(4,-90,11,180,[0,8,8,0],'#87962c');[-48,-4,40].forEach(b=>rr(-18,b,36,8,4,'#6f7a22'));pa('M0 -88Q-30 -120 -58 -104M0 -88Q26 -124 60 -108M0 -88V-128',null,'#5fae6b',10)}))},
 agave:()=>{[-1.25,-.9,-.55,-.2,.2,.55,.9,1.25].forEach((r,i)=>at(0,62,1,r,()=>pa('M-17 0C-22 -60 -10 -110 0 -142C10 -110 22 -60 17 0Z',i%2?'#4f9a93':'#6db5ab')));el(0,68,52,26,'#c9b98a')},
 pina:()=>{el(0,10,70,76,'#d9c489');for(let r=0;r<5;r++)for(let c=0;c<5;c++){const a=-52+c*26+(r%2?13:0),b=-42+r*26;if(a*a/3800+(b-10)**2/4400<1)pa(`M${a} ${b-12}L${a+11} ${b}L${a} ${b+12}L${a-11} ${b}Z`,'#a98f4f')}[-.5,0,.5].forEach(r=>at(0,-56,1,r,()=>rr(-7,-34,14,38,5,'#6db5ab')))},
 genievre:()=>{pa('M-70 70Q0 30 60 -70',null,'#5b4a2a',8);for(let i=0;i<8;i++){const a=-58+i*16,b=60-i*17;[-1,1].forEach(k=>at(a,b,1,.7+k*1.1,()=>pa('M-4 0L0 -48L4 0Z','#3f8a5a')))}boule([[-20,14],[16,0],[-4,-24],[38,-26],[8,36]],19,'#34406e','#8c98c9')},
 badiane:()=>{for(let i=0;i<8;i++)at(0,0,1,i*TAU/8,()=>{pa('M0 0C-20 -34 -14 -70 0 -88C14 -70 20 -34 0 0Z','#8a4a20');el(0,-46,6,12,'#d99a4a')});ci(0,0,13,'#5e2c12')},
 anis:()=>{pa('M0 95V0',null,'#6a9a45',8);[-1,-.55,0,.55,1].forEach(r=>at(0,6,1,r,()=>{pa('M0 0V-72',null,'#6a9a45',5);boule([[-14,-78],[12,-80],[0,-96],[-2,-66]],10,'#dfe08a','#fff')}))},
 fenouil:()=>{[-.35,0,.35].forEach(r=>at(0,20,1,r,()=>{pa('M0 0V-104',null,'#8fc26a',11);for(let i=0;i<4;i++)pa(`M0 ${-50-i*16}L-20 ${-66-i*16}M0 ${-50-i*16}L20 ${-66-i*16}`,null,'#5fae6b',5)}));pa('M-52 40C-52 0 -26 0 0 10C26 0 52 0 52 40C52 84 20 92 0 92C-20 92 -52 84 -52 40Z','#eaf2cf');pa('M-18 16Q-24 56 -10 88M18 16Q24 56 10 88',null,'#a9cf86',6)},
 reglisse:()=>{[[-22,-.5],[4,.15],[26,.6]].forEach(([a,r],i)=>at(a,0,1,r,()=>{rr(-12,-88,24,176,9,i%2?'#7a4a22':'#8f5a2c');el(0,-88,12,7,'#e6c46a')}))},
 vanille:()=>{[-.35,0,.35].forEach(r=>at(0,70,1,r,()=>pa('M0 10Q-14 -70 8 -150',null,'#3e2214',13)));at(-6,30,1,0,()=>{for(let i=0;i<5;i++)at(0,0,1,i*TAU/5,()=>el(0,-26,13,24,'#fff1b8'));ci(0,0,11,'#f0c040')})},
 cacao:()=>{at(0,0,1,.5,()=>{el(0,0,46,86,'#a5532a');[-22,0,22].forEach(a=>pa(`M${a} -70Q${a*1.7} 0 ${a} 70`,null,'#6f3215',6));pa('M0 -84V-106',null,'#5b7a2c',10)});[[46,60],[70,30],[20,82]].forEach(([a,b])=>el(a,b,17,11,'#5b2a14',.5))},
 cafe:()=>[[-30,-28,.5],[34,-14,-.4],[-6,42,.1]].forEach(([a,b,r])=>at(a,b,1,r,()=>{el(0,0,28,38,'#6b3a1c');pa('M0 -34Q-14 0 0 34',null,'#3a1c0a',7);el(-13,-10,5,12,'rgba(255,255,255,.2)')})),
 menthe:()=>{feuille(0,90,1.3,-.55,'#2f9a5a');feuille(0,90,1.3,.55,'#2f9a5a');feuille(0,60,1.5,0,'#4fc07a')},
 racine:()=>{at(0,0,1,0,()=>{pa('M-16 -84C-30 -20 -8 10 -26 50Q-36 78 -52 92M-6 -80C4 -20 22 10 10 60Q8 82 20 96M10 -80Q30 -40 48 -10Q62 20 58 48',null,'#b9812f',24);pa('M-20 -60C-30 -10 -14 14 -28 48M0 -60C6 -14 20 14 10 56',null,'#dba95a',7);rr(-36,-100,60,26,10,'#8a5a1e')})},
 pdt:()=>{pa('M-80 6C-84 -44 -30 -62 14 -56C66 -52 90 -16 78 24C66 62 10 68 -30 60C-62 54 -78 36 -80 6Z','#c99a55');[[-36,-14],[10,-28],[40,10],[-10,30]].forEach(([a,b])=>el(a,b,8,5,'#8f6528',.4))},
 betterave:()=>{[-.4,0,.4].forEach(r=>feuille(0,-40,.8,r));pa('M0 100C-14 70 -62 50 -60 0C-58 -40 -26 -48 0 -48C26 -48 58 -40 60 0C62 50 14 70 0 100Z','#efe2cf');pa('M-40 10Q0 24 40 8M-28 34Q0 44 28 32',null,'#cdb596',5)},
 sucre:()=>{[[-46,14,.1],[8,20,-.1],[-18,-38,.2]].forEach(([a,b,r])=>at(a+16,b,1,r,()=>{rr(-28,-28,56,56,8,'#fff');rr(8,-28,20,56,[0,8,8,0],'#e3dccf')}))}
});
Object.assign(PL,{cochenille:()=>{[-1,1].forEach(k=>[-30,4,38].forEach(b=>pa(`M${k*40} ${b}L${k*82} ${b-14}L${k*96} ${b+10}`,null,'#5b2a3a',7)));el(0,8,58,78,'#b98a98');pa('M-50 -18H50M-57 6H57M-55 32H55M-44 58H44',null,'#7a4a5c',7);el(0,-70,28,20,'#5b2a3a');pa('M-12 -84L-30 -108M12 -84L30 -108',null,'#5b2a3a',6)},goutte:()=>{pa('M0 -96C-20 -40 -64 -10 -64 34C-64 74 -34 96 0 96C34 96 64 74 64 34C64 -10 20 -40 0 -96Z','#e0242c');pa('M-40 34Q-38 66 -10 74',null,'rgba(255,255,255,.6)',10)},zeste:()=>{const d='M-70 20C-80 -60 40 -90 70 -20C90 40 10 80 -20 40C-40 10 10 -20 30 6';pa(d,null,'#d9a90d',34);pa(d,null,'#ffdf3a',22)},levure:()=>boule([[-34,-10],[-2,-34],[8,16],[42,-6],[-20,40]],26,'#e6d3a0','#fff7dc')});
// verres : la base est toujours à y = 130
const VR={long:['M-62 -190H62L54 112Q53 130 38 130H-38Q-53 130 -54 112Z',-190,118],shot:['M-52 -10H52L40 112Q39 130 26 130H-26Q-39 130 -40 112Z',-10,112],vin:['M-62 -190C-80 -90 -68 -20 0 -10C68 -20 80 -90 62 -190Z',-190,-12,1],tul:['M-36 -160C-40 -112 -78 -84 -66 -30C-54 2 -20 6 0 6C20 6 54 2 66 -30C78 -84 40 -112 36 -160Z',-160,4,1],ballon:['M-54 -160C-116 -96 -106 10 0 16C106 10 116 -96 54 -160Z',-160,14,1],flute:['M-34 -230C-42 -130 -38 -50 0 -32C38 -50 42 -130 34 -230Z',-230,-34,1]};
function gl(k,X,Y,s,liq,n,o={}){if(k==='of'||!VR[k])return verre(X,Y,s,liq,n,o);const[d,a,b,pied]=VR[k];at(X,Y,s,0,()=>{el(6,134,80,13,'rgba(0,0,0,.18)');if(pied){pa(`M0 ${b}V122`,null,'rgba(255,255,255,.95)',11);el(0,126,60,10,'rgba(255,255,255,.95)')}pa(d,'rgba(255,255,255,.32)');
 clip(d,()=>{const h=mix(b+4,a,n);x.fillStyle=liq;x.fillRect(-120,h,240,300);if(o.liq2){const g=x.createLinearGradient(0,h,0,b);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,o.liq2);x.fillStyle=g;x.fillRect(-120,h,240,300)}x.fillStyle='rgba(255,255,255,.35)';if(n>.02)x.fillRect(-120,h,240,6);
  if(o.ice&&k==='long')[[-14,40,.2],[12,-22,-.2],[-10,-86,.15]].forEach(([p,q,r],i)=>{const z=back(P(o.ice,i*.25,.5));if(z>0)at(p,mix(-330,q,z),1,r,()=>{rr(-29,-29,58,58,10,'rgba(255,255,255,.6)');rr(-20,-20,24,10,5,'rgba(255,255,255,.8)')})});
  x.fillStyle='rgba(40,0,10,.13)';x.fillRect(pied?34:30,a-10,90,b-a+20)});
 pa(d,null,'rgba(255,255,255,.95)',6);pa(k==='flute'?'M-22 -205Q-28 -140 -20 -80':pied?'M-52 -120Q-58 -70 -44 -36':k==='shot'?'M-38 10L-32 90':'M-46 -160L-40 70',null,'rgba(255,255,255,.7)',7)})}
