// Les vermouths : scènes dessinées à la main (paysage) avec leur version portrait
{const B0={liq:C.rouge,cap:C.vert,t:'VERMOUTH',u:'vin aromatisé'};
const ORI=lieux('L’origine',[['ville','Turin','Italie · le berceau',C.bord],['montagnes','Chambéry','Savoie',C.vert],['mer','Sète','Méditerranée','#1c5f78']],['Le vermouth est né en Italie, à Turin, dans le Piémont.','En France, il est produit à Chambéry, en Savoie, et dans la région de Sète, près de la Méditerranée.']);
// la cuve de fabrication et ce qu'on y verse (coordonnées paysage, zone gauche)
function cuveVermouth(t){const n=mix(0,.66,io(P(t,2,4)))+.17*io(P(t,20.2,3.4))+.05*io(P(t,29,1.6))-.3*io(P(t,34,3)),m=io(P(t,13,4.5)),ca=io(P(t,29.4,2.6));
 const liq=ca>0?col('#e3b653',C.rouge,ca):col(C.vin,'#e3b653',m);
 cuve(620,540,liq,n,t,h=>{if(t>8.6&&t<33.6){x.save();x.globalAlpha=1-P(t,32.6,1);flottent(t-8.6,n,h);x.restore()}});
 if(t<8)verse(820,130,.62,C.vin,P(t,.9,6),{t:'VIN BLANC',u:'sec',lab:C.vert});jet(622,230,700,20,C.vin,P(t,1.9,4));
 if(t>18&&t<26)verse(820,130,.62,'#d98f2b',P(t,18.6,5.6),{t:'MISTELLE',u:'ou alcool',lab:C.ambre});jet(622,230,480,18,'#d98f2b',P(t,20,3.4));
 if(t>23.2&&t<26.5)for(let i=0;i<26;i++){const q=P(t,23.4+i*.07,.7);if(q>0&&q<1)rr(470+((i*53)%300),mix(150,420,q*q),20,20,4,'#fff')}
 if(t>27.5&&t<33)verse(820,130,.62,'#5e210c',P(t,28,4.4),{t:'CARAMEL',u:'colorant',lab:'#5e210c'});jet(622,230,420,16,'#5e210c',P(t,29,2.6));
 const g=P(t,19.5,.6);if(g>0&&t<33){x.save();x.globalAlpha=g;const v=mix(11,16,io(P(t,20.2,3.4)));rr(222,300,56,470,28,'#184a35');rr(234,mix(752,320,v/24),32,752-mix(752,320,v/24),16,C.or);tx(v.toFixed(0)+' %',250,275,46,C.or,'center');x.restore()}
 const f=P(t,33.4,1);if(f>0){const k=io(P(t,34.4,2.8));pa('M872 610H955Q985 610 985 632',null,'#c9a26a',22);if(k>0&&k<1)jet(985,640,680,12,C.rouge,.5);bottle(985,mix(1300,808,back(f)),.42,C.rouge,{niv:k*.92,cap:k<1?'rgba(0,0,0,0)':C.or})}}
film({id:'vermouths',nom:'Les vermouths',g:'A',t:['Les','vermouths'],sub:'Apéritifs à base de vin',c1:C.bord,c2:C.or,obj:NOM.map(n=>n[0]),bout:B0,cap:'Les vermouths : des vins aromatisés aux plantes, servis à l’apéritif.',scenes:[
famille(0,0,'Le vermouth fait partie des ABV, avec les V.D.L, les V.D.N et les quinquinas.'),
{n:'L’origine',d:13,c:[[.6,'Le vermouth est né en Italie, à Turin, dans le Piémont.'],[5.4,'En France, il est produit à Chambéry, en Savoie, et dans la région de Sète, près de la Méditerranée.']],f(t){
 if(PORT)return ORI.f(t*ORI.d/13);
 const g=x.createLinearGradient(0,0,0,800);g.addColorStop(0,'#f7a04b');g.addColorStop(1,'#ffe3a1');bg(g);ci(960,430,150,'#fff0c2');
 pa('M330 760L560 430L690 590L900 250L1060 470L1190 330L1500 760Z','#c98a8f');pa('M900 250L1060 470L1000 440L950 480L905 420L850 470L812 392Z','#fff6e6');pa('M560 430L640 528L590 510L550 540L505 509Z','#fff6e6');pa('M1190 330L1290 473L1230 455L1190 490L1130 393Z','#fff6e6');
 pa('M420 800L760 520L960 700L1150 560L1500 800Z','#9a5a6c');
 pa('M0 700C300 660 420 760 700 730C1000 700 1300 760 1920 690V1080H0Z','#4f8f57');pa('M900 800C1200 720 1600 780 1920 740V1080H700Z','#3a7748');
 pa('M0 740C180 730 330 790 470 880C520 930 480 1010 430 1080H0Z','#2b7f99');for(let i=0;i<4;i++)pa(`M${40+i*36+Math.sin(t+i)*14} ${810+i*40}q30 -14 60 0t60 0`,null,'#8fd0dc',6);
 at(200+Math.sin(t*.7)*14,790,1,Math.sin(t*1.3)*.04,()=>{pa('M-60 0H60L40 30H-40Z',C.bord);pa('M0 -6V-120L56 -14Z',C.creme);pa('M-8 -6V-96L-46 -14Z',C.or)});
 [[1480,150,120,'#e8b06a'],[1590,110,170,'#d98d55'],[1690,130,130,'#efc07e']].forEach(([X,w,h,f])=>{rr(X,790-h,w,h,0,f);pa(`M${X-10} ${790-h}L${X+w/2} ${735-h}L${X+w+10} ${790-h}Z`,'#a5432f');for(let i=0;i<2;i++)rr(X+20+i*46,820-h,22,34,4,'#6a3326')});
 for(let r=0;r<3;r++)for(let i=0;i<8;i++){const X=1120+i*96+r*34,Y=880+r*62;rr(X-4,Y,8,40,2,'#5b3a22');ci(X,Y-4,24,'#7fbf5f');ci(X+12,Y+8,10,'#e9d66b')}
 [['Turin','Italie · le berceau',1600,640,1.6,C.bord],['Chambéry','Savoie',900,730,5.9,C.vert],['Sète','Méditerranée',480,860,7.3,'#1c5f78']].forEach(([a,b,X,Y,s,f])=>{const q=back(P(t,s,.6));if(q>0)at(X,Y,q,0,()=>{x.font='62px '+T;const w=Math.max(x.measureText(a).width,(x.font='900 34px '+N,x.measureText(b).width))+70;pa('M-20 -40H20L0 0Z',f);rr(-w/2,-178,w,142,22,f);tx(a,0,-108,62,C.creme,'center');tx(b,0,-60,34,C.or,'center',N)})});
 ti('L’origine',t,C.encre)}},
{n:'Fabrication',d:38,c:[[.6,'1. On part d’un vin blanc sec : c’est la base du vermouth.'],[8,'2. On y fait macérer des plantes, des écorces et des épices : quinquina, gentiane, absinthe, écorce d’orange…'],[18,'3. On ajoute de la mistelle ou de l’alcool, puis du sucre. Le vermouth titre entre 14,5 et 22 % vol.'],[27.5,'4. Pour le vermouth rouge, on ajoute du caramel : il sert à colorer.'],[33,'On filtre, puis on met en bouteille.']],f(t){
 const E=[['Vin blanc sec',.9,8],['Macération',8,18],['Mistelle ou alcool, sucre',18,27.5],['Caramel (rouge)',27.5,33],['Filtration, bouteille',33,99]];
 bg(C.vert);x.fillStyle='#184a35';
 if(PORT){x.fillRect(0,1030,W,H-1030);x.save();x.beginPath();x.rect(0,0,W,1030);x.clip();zone(-40,150,1,()=>cuveVermouth(t));x.restore();ti('La fabrication',t);
  E.forEach(([s,a,b],i)=>{const q=out(P(t,.8+i*.12,.5)),on=t>=a&&t<b,Y=1052+i*104,X=mix(1200,70,q);x.save();x.globalAlpha=q;rr(X,Y,940,88,20,on?C.or:t>=b?'#2f7a59':'#2a6b4e');ci(X+50,Y+44,29,on?C.encre:'#184a35');tx(i+1,X+50,Y+58,38,on?C.or:C.creme,'center');txf(s,X+100,Y+58,40,800,on?C.encre:C.creme,'left',N);x.restore()});return}
 x.fillRect(0,860,W,220);ti('La fabrication',t);cuveVermouth(t);
 E.forEach(([s,a,b],i)=>{const q=out(P(t,.8+i*.12,.5)),on=t>=a&&t<b,Y=245+i*118;x.save();x.globalAlpha=q;rr(mix(2000,1130,q),Y,680,98,22,on?C.or:t>=b?'#2f7a59':'#2a6b4e');ci(mix(2000,1130,q)+56,Y+49,31,on?C.encre:'#184a35');tx(i+1,mix(2000,1130,q)+56,Y+64,42,on?C.or:C.creme,'center');tx(s,mix(2000,1130,q)+108,Y+64,42,on?C.encre:C.creme,'left',N);x.restore()})}},
{n:'La recette',d:17,c:[[.6,'Dans une bouteille de vermouth, il y a 75 % de vin blanc.'],[5,'S’y ajoutent 11 % de mistelle ou d’alcool, 9 % de plantes et d’épices et 4 % de sucre.'],[11.6,'Le dernier 1 % : le caramel, uniquement pour la couleur du vermouth rouge.']],f(t){
 bg('#7d2a3c');ti('La recette',t);
 const R=[['75 %','Vin blanc sec',75,C.vin,1.2],['11 %','Mistelle ou alcool',11,'#e09a35',5.4],['9 %','Plantes et épices',9,'#6fb573',7],['4 %','Sucre',4,'#ffffff',8.6],['1 %','Caramel',1,'#3d1206',12]];
 // portrait : colonne plus haute à gauche, étiquettes empilées à droite
 const X=PORT?250:560,top=PORT?290:230,bas=PORT?1560:880,b=bas-10,hh=PORT?1200:630,hw=PORT?160:190,d=`M${X-hw} ${top}H${X+hw}V${bas-50}Q${X+hw} ${bas} ${X+hw-50} ${bas}H${X-hw+50}Q${X-hw} ${bas} ${X-hw} ${bas-50}Z`;
 el(X,bas+6,hw+40,20,'rgba(0,0,0,.25)');pa(d,'rgba(255,255,255,.16)');let y=b+10;const M=[],LY=PORT?[1250,960,780,600,420]:[620,440,350,260,172];
 clip(d,()=>R.forEach(([,,p,f,s],i)=>{const h=(hh*p/100+(i?0:10))*io(P(t,s,i?.9:2.6));x.fillStyle=f;x.fillRect(X-hw-10,y-h,2*hw+20,h+1);M.push(y-h/2);y-=h}));
 x.fillStyle='rgba(40,0,10,.12)';x.fillRect(X+hw-70,top+5,70,bas-top-10);x.fillStyle='rgba(255,255,255,.35)';x.fillRect(X-hw+25,top+30,16,bas-top-80);pa(d,null,C.creme,10);
 R.forEach(([a,c,,f,s],i)=>{const q=out(P(t,s+.5,.6));if(q<=0)return;x.save();x.globalAlpha=q;
  if(PORT){const Y=LY[i];pa(`M${X+hw+15} ${M[i]}L${X+hw+70} ${Y-20}H${X+hw+100}`,null,C.creme,5);tx(a,X+hw+115,Y,i?84:130,i==4?'#ffb36b':f);txf(c,X+hw+118,Y+(i?52:62),40,560,C.creme,'left',N)}
  else{const Y=LY[i]+70,z=i?66:150;pa(`M${X+205} ${M[i]}L${X+300} ${Y-20}H${X+345}`,null,C.creme,5);tx(a,X+380,Y+(i?4:32),z,i==4?'#ffb36b':f);tx(c,X+(i?600:760),Y+(i?0:16),i?46:58,C.creme,'left',N)}
  x.restore()})}},
verres('Les couleurs',[['Extra dry','très sec','#f7f0cd'],['Dry','sec','#f3e7ae'],['Blanc','doux','#f2cf63'],['Rosé','fruité',C.rose],['Rouge','doux, caramel',C.rouge]],['Il existe plusieurs vermouths, du plus sec au plus doux.','Extra dry : très sec. Dry : sec. Blanc : doux. Rosé : fruité. Rouge : doux, coloré au caramel.'],{bg:'#1c6a70'}),
{n:'Le service',d:15,c:[[.6,'On le sert frais, en verre Old Fashioned : 6 cl, des glaçons, un zeste.'],[7.6,'Le vermouth rouge entre aussi dans l’Americano : 3 cl de bitter, 3 cl de vermouth, eau gazeuse et orange.']],f(t){
 bg('#8c1c31');x.fillStyle='#4f0c1a';x.fillRect(0,PORT?880:790,W,PORT?H-880:290);ti('Le service',t);
 const l=P(t,7.2,.8),am=io(P(t,8.4,3.2));
 zone(PORT?-60:0,PORT?90:0,1,()=>at(600,560,1,0,()=>{verre(0,0,1.95,am?col(C.rouge,'#d8322a',am):C.rouge,mix(.42*io(P(t,1.6,1.6)),.9,am),{ice:Math.max(0.001,t-3.4)});
  const z=back(P(t,4.8,.6));if(z>0&&am<.5)at(165,-245,1.05*z,.4,PL.orange);
  if(am>.5){const q=back(P(t,10.6,.6));at(190,-225,q,.15,()=>{ci(0,0,92,'#ff9a2e');ci(0,0,78,'#ffe2ad');for(let i=0;i<8;i++)at(0,0,1,i*TAU/8,()=>pa('M0 -8L22 -62Q0 -74 -22 -62Z','#ffb14a'))});for(let i=0;i<9;i++){const u=(t*.5+i*.13)%1;ci(-90+((i*47)%190),mix(190,-130,u),7,'rgba(255,255,255,.6)')}}}));
 const A=[['6 cl','la dose'],['Frais','avec des glaçons'],['Zeste','orange ou citron']],Z=[['3 cl','de bitter'],['3 cl','de vermouth rouge'],['Allonger','à l’eau gazeuse']];
 x.save();x.globalAlpha=1-l;if(1-l>0)cartes(A,t-.6);x.restore();if(l>0){x.save();x.globalAlpha=l;cartes(Z,t-7.4,'L’Americano');x.restore()}}}
]})}
