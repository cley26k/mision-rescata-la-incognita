/* ================= v9: Estación Álgebra — mundo exterior, misterio, Oopi guía, NPCs, salto y escalada ================= */
const EXT=4,EW=2200,EH=1500,EXT_L=[];
ROOMNAME.push('Estación Álgebra');ROOMCOL.push('#3aa65a');if(typeof FP!=='undefined'&&!FP[4])FP[4]=[];
const INK=['#4f8bff','#34c46a','#ff9a3c'],INKN=['azul','verde','naranja'];
const SUSP=[{id:'lia',n:'Martina',r:'Jardinera',ink:0,k:'c:character-female-a'},{id:'bruno',n:'Bruno',r:'Cocinero',ink:1,k:'c:character-male-a'},{id:'dora',n:'Emma',r:'Radioaficionada',ink:2,k:'c:character-female-d'}];
const TECH=['Martina','Emma'];const nf=v=>String(Math.round(v*100)/100).replace('.',',');
const eqT=()=>`${P.T} = ${P.a}·x + ${P.b}`;const resM=()=>P.bad===0?P.w:P.x,resE=()=>P.bad===1?P.w:P.x;
const CLD={caso:()=>({t:'El caso de X',d:`El seguro de la cámara de rescate se abre en la posición x que tiene ${P.T} piezas: ${eqT()}. Martina y Emma resolvieron la ecuación por separado y obtuvieron resultados distintos. X usó una de las dos hojas… y el seguro se trabó.`}),
 martina:()=>({t:'Hoja de Martina',d:`Martina resolvió ${eqT()} y obtuvo x = ${nf(resM())}. «Lo hice rápido, en pocos pasos».`}),
 formula:()=>({t:'Pizarra de Bruno',d:`La torre de arepas de Bruno funciona como el seguro: la fila 0 tiene ${P.b} y cada fila suma ${P.a}. Piezas = ${P.a}·x + ${P.b}. Una posición siempre es un número natural: 0, 1, 2, 3…`}),
 emma:()=>({t:'Hoja de Emma',d:`Emma resolvió ${eqT()} y obtuvo x = ${nf(resE())}. ${P.bad===1?'«Lo hice con calma… pero no lo comprobé».':'«Siempre compruebo mi resultado».'}`}),
 registro:()=>({t:'Registro de X',d:`El lector liberó el registro de X: X tenía las dos hojas y eligió la de ${TECH[P.bad]}, la más corta. Intentó marcar x = ${nf(P.w)} en el dial del seguro, que solo acepta posiciones enteras… y se trabó.`})};
const CL=new Proxy({},{get:(o,k)=>CLD[k]?CLD[k]():undefined});
const CLUEK=['martina','formula','emma','registro'],CLUE3=['martina','formula','emma'];
function ensureCase(){if(!S.case)S.case={clues:{},talked:{},hatch:false,hatchK:0,solved:false,ready:false,glorp:false};if(!S.hint)S.hint={key:'',since:T,lvl:0,err:S.errors,offer:false};return S.case;}
const inks=()=>CLUE3.filter(k=>S.case&&S.case.clues[k]).length;
const nClues=()=>CLUEK.filter(k=>S.case&&S.case.clues[k]).length;

/* ---------- geometría del exterior (cajas con altura: se puede subir encima de las bajas) ---------- */
let MKS=null,EB=[],LAD=[],NPC={},DECO={},GHD=0,TAGK=null,TAGA=0;
// camino único: campamento → Glorp → invernadero → plaza → camión → antena → búnker (más un ramal desde la entrada)
const EPATH=[[[1100,1420],[1100,1250],[1190,1195],[1290,1180],58],[[1190,1195],[1000,1215],[800,1210],[640,1150],[548,1060],[480,930],[410,800],56],[[410,800],[560,770],[800,722],[960,700],56],[[1240,720],[1320,770],[1420,872],[1520,945],56],[[1520,945],[1640,960],[1790,905],[1810,720],[1770,540],[1731,440],52],[[1731,440],[1580,445],[1400,432],[1180,430],[1100,440],58]];
const TRAIL=[[1100,1420],[1100,1250],[1190,1195],[1290,1180],[1190,1195],[1000,1215],[800,1210],[640,1150],[548,1060],[480,930],[410,800],[560,770],[800,722],[1100,700],[1320,770],[1420,872],[1520,945],[1640,960],[1790,905],[1810,720],[1770,540],[1731,440],[1580,445],[1400,432],[1180,430],[1100,400]];
function onPathG(x,y,pad=4){for(const P0 of EPATH){const w=P0[P0.length-1]/2+pad;for(let i=0;i<P0.length-2;i++){const[a,b]=P0[i],[c2,d2]=P0[i+1];const L2=(c2-a)**2+(d2-b)**2;const t=clamp(((x-a)*(c2-a)+(y-b)*(d2-b))/L2,0,1);if(Math.hypot(x-a-t*(c2-a),y-b-t*(d2-b))<w)return true;}}return Math.hypot(x-1100,y-700)<170+pad||Math.hypot(x-1330,y-1160)<130+pad;}
const PAVED=[[850,290,500,160],[248,508,324,264],[1430,770,340,160],[1650,270,160,180]];
const onPaved=(x,y)=>PAVED.some(([a,b,w,h])=>x>a&&x<a+w&&y>b&&y<b+h);
function bx(x,y,w,h,top,o={}){const b=Object.assign({x,y,w,h,top,base:0},o);EB.push(b);return b;}
function buildExt(){EB=[];LAD=[];
 bx(900,130,400,180,130,{k:'bunker'});// búnker
 bx(260,520,300,6,100);bx(260,520,6,240,100);bx(554,520,6,240,100);bx(260,754,110,6,100);bx(450,754,110,6,100);// paredes del invernadero (puerta al sur)
 bx(262,522,296,236,112,{base:100,k:'roof'});
 bx(300,560,90,40,34);bx(420,640,110,36,34);// mesas de plantas
 bx(582,700,46,46,38,{k:'crate'});bx(572,648,46,46,76,{k:'crate'});// cajas para trepar al techo
 bx(1682,302,96,96,160,{k:'tower'});LAD.push({id:'ladder',x:1714,y:398,w:34,h:24,top:160,ax:1731,ay:410,ex:0,ey:-1,bx:1731,by:432});LAD.push({id:'vines',x:226,y:618,w:34,h:34,top:112,ax:247,ay:635,ex:1,ey:0,bx:226,by:640,vine:true});
 bx(1480,800,240,80,92,{k:'truck'});bx(1440,980,44,44,30,{k:'table'});bx(1730,1000,44,44,30,{k:'table'});
 bx(640,930,230,170,9999,{k:'pond'});bx(1385,1092,84,76,70,{k:'tent'});bx(1318,1198,40,40,30,{k:'fire'});bx(1262,1062,76,40,40,{k:'desk'});
 bx(360,1080,110,70,46,{k:'rover'});bx(440,1250,120,90,26,{k:'ufo'});
 bx(1286,1114,30,30,60);bx(536,1180,24,24,60);bx(1586,906,26,22,60);bx(330,600,22,22,60);// NPC fijos
 DECO.lamps=[[1040,480],[1150,1290],[700,800],[1460,760],[1620,500],[880,1270],[480,1110],[1850,830]];
 DECO.lamps.forEach(([x,y])=>bx(x-7,y-7,14,14,130));bx(1100-32,700-32,64,64,70);
 DECO.trees=[];const T0=[];for(let x=120;x<EW-80;x+=95)T0.push([x+hash(x,1)*40,150+hash(x,2)*50]);for(let y=260;y<EH-200;y+=95){T0.push([100+hash(y,3)*40,y]);T0.push([EW-110+hash(y,4)*30,y]);}
 [[200,880],[180,980],[260,1300],[1900,1150],[1980,1280],[2000,700],[1950,560],[820,560],[760,500],[1500,1180],[1380,560],[1250,560],[600,350],[680,300],[1990,900],[900,980],[960,1080],[1250,1000],[1400,1060],[1600,1120],[700,1000]].forEach(p=>T0.push(p));
 T0.forEach(([x,y],i)=>{const k=y>EH-260||(x>1000&&x<1200&&y<480)?null:(x<900&&y>1150)||(x>1300&&y>950)?'palm':hash(i,9)<.55?'pine':'round';if(!k)return;
  if(EB.some(b=>x>b.x-30&&x<b.x+b.w+30&&y>b.y-30&&y<b.y+b.h+30)||onPathG(x,y,30)||onPaved(x,y))return;DECO.trees.push([x,y,k,.8+hash(i,5)*.5]);bx(x-10,y-10,20,20,170);});
 DECO.bushes=[];for(let i=0;i<70;i++){const x=120+hash(i,11)*(EW-240),y=EH-150+hash(i,12)*90;DECO.bushes.push([x,y,.7+hash(i,13)*.6]);}
 for(let i=0;i<40;i++){const x=200+hash(i,21)*(EW-400),y=420+hash(i,22)*(EH-650);if(EB.some(b=>x>b.x-40&&x<b.x+b.w+40&&y>b.y-40&&y<b.y+b.h+40)||onPathG(x,y,26)||onPaved(x,y))continue;DECO.bushes.push([x,y,.5+hash(i,23)*.4]);}
 DECO.rocks=[[720,890,1],[880,1010,.8],[700,1270,.9],[1900,780,1.2],[300,440,1],[1640,660,.7],[1250,1320,.9]];
 DECO.signs=[[1160,1300,'↗ Campamento','← Invernadero'],[1310,640,'→ Arepas · Antena','↑ Búnker (al final)']];
 DECO.flies=Array.from({length:36},(_,i)=>[150+hash(i,31)*(EW-300),220+hash(i,32)*(EH-400),hash(i,33)*6]);
 // NPCs
 NPC={ibarra:{id:'ibarra',n:'Dra. Ibarra',r:'Directora',k:'c:character-female-e',x:1300,y:1132,ang:Math.PI*.55,an:{},wheel:true,col:'#8d6ad8'},
  lia:{id:'lia',n:'Martina',r:'Jardinera',k:'c:character-female-a',x:341,y:611,ang:0,an:{},col:INK[0]},
  bruno:{id:'bruno',n:'Bruno',r:'Cocinero',k:'c:character-male-a',x:1599,y:917,ang:Math.PI/2,an:{},col:INK[1]},
  dora:{id:'dora',n:'Emma',r:'Radioaficionada',k:'c:character-female-d',x:1700,y:314,z:160,ang:0.5,an:{},col:INK[2]},
  glorp:{id:'glorp',n:'Glorp',r:'Turista espacial',k:'c:character-alien',x:548,y:1192,ang:-1.2,an:{},col:'#7fe0b0'},
  escobot:{id:'escobot',n:'Escobot',r:'Robot aspirador',k:'c:character-robot',x:1100,y:700,ang:0,an:{},col:'#f08a32',t:0},
  pi:{id:'pi',n:'Pi',r:'Gato de la estación',x:1235,y:1215,z:0,ang:Math.PI,spot:0,hopT:0,col:'#e8913a'}};
 const O4=[];const npcO=(id,verb,use,w=34,h=34)=>{const n=NPC[id];const o=O(id,n.x-w/2,n.y-h/2,w,h,{solid:false,verb:p=>Math.abs((p.z||0)-(n.z||0))>50?null:verb(p),use,npc:n});O4.push(o);return o;};
 npcO('ibarra',p=>'Hablar con la Dra. Ibarra',p=>talk('ibarra',p),44,44);
 npcO('lia',p=>'Hablar con Martina',p=>talk('lia',p));npcO('bruno',p=>'Hablar con Bruno',p=>talk('bruno',p));
 npcO('dora',p=>(p.z||0)>120?'Hablar con Emma':null,p=>talk('dora',p));npcO('glorp',p=>S.case.glorp?'Hablar con Glorp':'Ayudar a Glorp',p=>talk('glorp',p));
 npcO('escobot',p=>'Saludar a Escobot',p=>talk('escobot',p));npcO('pi',p=>'Acariciar a Pi',p=>petPi(p),26,26);
 O4.push(O('hatch',1158,322,30,30,{solid:false,verb:p=>S.case.hatch?'Entrar al búnker':'Usar el teclado',use:p=>{if(S.case.hatch){goInside();return;}if(!S.case.talked.ibarra){sub('Compuerta','Acceso reservado. Hablen primero con la Dra. Ibarra, en el campamento.',4.5,'#e2574c');SFX.err();return;}if(inks()<3){const f=CLUE3.filter(k=>!S.case.clues[k]).map(k=>({martina:'la hoja de Martina (invernadero)',formula:'la pizarra de Bruno (camión)',emma:'la hoja de Emma (antena)'}[k]));const lst=f.length>1?f.slice(0,-1).join(', ')+' y '+f[f.length-1]:f[0];sub('Compuerta',`Acceso reservado. La Dra. Ibarra pidió las tres pistas antes de bajar. Falta ${lst}.`,5,'#e2574c');SFX.err();return;}openHatch(p);}}));
 O4.push(O('labels',420,636,110,40,{solid:false,verb:p=>S.case.clues.martina?'Releer la hoja de Martina':'Leer la hoja de Martina',use:p=>{if(!clueOk('martina'))return;addClue('martina');sub('Hoja de Martina',`«${eqT()}… ¡me dio x = ${nf(resM())}! Rápido y sin complicarme.»`,5,INK[0]);}}));
 O4.push(O('menuBoard',1722,890,30,30,{solid:false,verb:p=>S.case.clues.formula?'Releer la pizarra':'Leer la pizarra',use:p=>{if(!clueOk('formula'))return;addClue('formula');sub('Pizarra de Bruno',`«Torre de arepas: fila 0 → ${P.b} arepas. Cada fila nueva: +${P.a}. Arepas = ${P.a}·x + ${P.b}.» El seguro cuenta piezas igual.`,5.5,INK[1]);}}));
 O4.push(O('radioLog',1744,306,36,36,{solid:false,verb:p=>(p.z||0)>120?(S.case.clues.emma?'Releer la hoja de Emma':'Leer la hoja de Emma'):null,use:p=>{if(!clueOk('emma'))return;addClue('emma');sub('Hoja de Emma',`«${eqT()}… x = ${nf(resE())}. ${P.bad===1?'Iba a comprobarlo, pero me llamaron por radio…':'Lo comprobé, ¡estoy segura!'}»`,5,INK[2]);}}));
 LAD.forEach(l=>O4.push(O(l.id,l.x-2,l.y,l.w+4,l.h+2,{solid:false,verb:p=>(p.z||0)>l.top-40&&Math.hypot(p.x-l.ax,p.y-l.ay)>30?null:(p.z||0)>l.top-40?(l.vine?'Bajar por la enredadera':'Bajar por la escalera'):(p.z||0)<4?(l.vine?'Trepar por la enredadera':'Subir por la escalera'):null,use:p=>startClimb(p,l,(p.z||0)>l.top-40?'down':'up')})));
 O4.push(O('scope',300,560,26,26,{solid:false,verb:p=>(p.z||0)>100?'Mirar por el telescopio':null,use:p=>{p.actT=.4;sub('Telescopio',['Se ve la Luna… y a Glorp saludando desde su platillo.','Desde aquí arriba se ven las huellas violetas de X: van directo al búnker.','Una estrella fugaz dibuja una recta: y = 2x + 1. ¡Hasta el cielo hace álgebra!'][(T|0)%3],4.5,'#3aa65a');}}));
 OBJ[4]=O4;
}

function nearestP(x,y){let b=null,d=1e9;for(const p of PL){const q=Math.hypot(p.x-x,p.y-y);if(q<d){d=q;b=p;}}return b;}
function extHit(x,y,r){if(x<90||x>EW-90||y<170||y>EH-90)return true;const p=nearestP(x,y);const z=p?p.z||0:0;
 for(const b of EB){if(z>=b.top-16||z+68<=b.base)continue;const cx=clamp(x,b.x,b.x+b.w),cy=clamp(y,b.y,b.y+b.h);if((x-cx)**2+(y-cy)**2<r*r)return true;}return false;}
function groundAt(x,y,z){let g=0;for(const b of EB){if(b.top>z+16||b.top>=9999)continue;if(x>b.x-3&&x<b.x+b.w+3&&y>b.y-3&&y<b.y+b.h+3)g=Math.max(g,b.top);}return g;}
const onLad=p=>LAD.find(l=>p.x>l.x-6&&p.x<l.x+l.w+6&&p.y>l.y-6&&p.y<l.y+l.h+8);
function startClimb(p,l,dir){p.lad=l;p.climbAuto=dir;p.climbK=0;if(dir==='down'){p.x=l.ax;p.y=l.ay;p.z=l.top;}play('metal',.25,1.6);}
const _solidsFor=solidsFor;solidsFor=function(ri){return ri===4?EXT_L:_solidsFor(ri);};
const _hits=hits;hits=function(x,y,r,L){return L===EXT_L?extHit(x,y,r):_hits(x,y,r,L);};
const _findPath=findPath;findPath=function(sx,sy,tx,ty){if(S.room===4)return[[clamp(tx,100,EW-100),clamp(ty,180,EH-100)]];return _findPath(sx,sy,tx,ty);};
Object.assign(H3,{vines:120,scope:120,ibarra:90,lia:90,bruno:90,dora:260,glorp:80,escobot:80,pi:30,hatch:70,labels:40,menuBoard:60,radioLog:200,chip:130,ladder:170,desk:80});

/* ---------- movimiento: correr, saltar, escalar ---------- */
function runMul(p){p.running=false;return 1;}
function upKey(p){const km=solo?{...K0,...K1}:p.i?K1:K0;for(const k in km)if(keys[k]&&km[k]==='up')return true;return false;}
function downKey(p){const km=solo?{...K0,...K1}:p.i?K1:K0;for(const k in km)if(keys[k]&&km[k]==='down')return true;return false;}
function doJump(p){if(!p||p.dial||S.cine||trans||mode!=='play')return;const g=S.room===4?groundAt(p.x,p.y,p.z||0):0;const lad=S.room===4&&onLad(p)&&p.z>1;if((p.z||0)>g+2&&!lad)return;
 p.vz=(S.room===4?400:330)*(S.case&&S.case.glorp?1.25:1);p.climb=false;p.climbAuto=null;p.z=(p.z||0)+1;play('select',.35,.75+Math.random()*.1);if(!RM)parts.push({k:'puff',x:p.x,y:p.y+4,vx:0,vy:0,life:.35,max:.35,r:5,col:'rgba(255,255,255,.4)',hb:(p.z||0)+2});}
function depen(p){if(p.climb||p.climbAuto)return;const z=p.z||0;for(const b of EB){if(z>=b.top-16||z+68<=b.base)continue;const cx=clamp(p.x,b.x,b.x+b.w),cy=clamp(p.y,b.y,b.y+b.h),dx=p.x-cx,dy=p.y-cy,d2=dx*dx+dy*dy;if(d2>=PR*PR)continue;
  if(d2>1e-6){const d=Math.sqrt(d2);p.x=cx+dx/d*(PR+.6);p.y=cy+dy/d*(PR+.6);}else{const l=p.x-b.x,r=b.x+b.w-p.x,t=p.y-b.y,bo=b.y+b.h-p.y,m=Math.min(l,r,t,bo);if(m===l)p.x=b.x-PR-.6;else if(m===r)p.x=b.x+b.w+PR+.6;else if(m===t)p.y=b.y-PR-.6;else p.y=b.y+b.h+PR+.6;}}
 p.x=clamp(p.x,92+PR,EW-92-PR);p.y=clamp(p.y,172+PR,EH-92-PR);}
function climbStep(p,dt,v){p.climbPh=(p.climbPh||0)+dt*v*.09;p.stepT-=dt;if(p.stepT<=0){p.stepT=.26;play(p.lad&&p.lad.vine?'step'+((Math.random()*3)|0):'tick',p.lad&&p.lad.vine?.2:.28,p.lad&&p.lad.vine?.7:1.3+Math.random()*.2);if(!RM&&p.lad&&p.lad.vine&&Math.random()<.5)parts.push({k:'paper',x:p.x+(Math.random()-.5)*10,y:p.y+4,vx:(Math.random()-.5)*30,vy:20,life:.9,max:.9,r:3,rot:0,vr:4,col:'#5aa864',hb:p.z+30});}}
function physics(dt){PL.forEach(p=>{p.z=p.z||0;p.vz=p.vz||0;
  if(S.room!==4||trans){if(p.z>0||p.vz>0){p.vz-=1150*dt;p.z+=p.vz*dt;if(p.z<=0){p.z=0;p.vz=0;p.land=.8;}}return;}
  const L=onLad(p);
  if(p.climbAuto){const l=p.lad||L||LAD[0];p.vz=0;p.climb=true;p.ang=Math.atan2(-l.ey||0.0001,-l.ex||0)+Math.PI;
   if(l.ex||l.ey)p.ang=Math.atan2(l.ey,l.ex);
   if(p.climbAuto==='up'){if(p.z<l.top){p.x=lerp(p.x,l.ax,Math.min(1,dt*10));p.y=lerp(p.y,l.ay,Math.min(1,dt*10));p.z=Math.min(l.top,p.z+115*dt);climbStep(p,dt,115);}
    else{p.climbK=(p.climbK||0)+dt*3.2;const k=Math.min(1,p.climbK);p.x=l.ax+l.ex*34*k;p.y=l.ay+l.ey*46*k;p.z=l.top+Math.sin(k*Math.PI)*10;if(k>=1){p.z=l.top;p.climbAuto=null;p.climb=false;p.lad=null;p.land=.6;play('step1',.3,.9);}}}
   else{p.z=Math.max(0,p.z-140*dt);climbStep(p,dt,140);if(p.z<=0){p.climbAuto=null;p.climb=false;p.x=l.bx;p.y=l.by;p.lad=null;}}return;}
  if(L&&!p.dial&&p.vz<=0){if(downKey(p)&&p.z>0){p.lad=L;p.climb=true;p.x=lerp(p.x,L.ax,Math.min(1,dt*8));p.y=lerp(p.y,L.ay,Math.min(1,dt*8));p.z=Math.max(0,p.z-130*dt);climbStep(p,dt,130);if(p.z<=0){p.climb=false;p.x=L.bx;p.y=L.by;}return;}
   if(upKey(p)&&p.z<L.top&&p.z<4+(p.climb?L.top:0)){p.lad=L;p.climb=true;p.ang=Math.atan2(L.ey,L.ex);p.x=lerp(p.x,L.ax,Math.min(1,dt*8));p.y=lerp(p.y,L.ay,Math.min(1,dt*8));p.z=Math.min(L.top,p.z+120*dt);climbStep(p,dt,120);if(p.z>=L.top)startClimb(p,L,'up'),p.z=L.top;return;}
   if(p.climb&&p.z>1&&p.z<L.top){return;}}
  p.climb=false;const g=groundAt(p.x,p.y,p.z);
  if(p.z>g+.5||p.vz>0){p.vz-=1150*dt;p.z+=p.vz*dt;if(p.z<=g){if(p.vz<-430){p.land=1;S.shake=Math.max(S.shake,.25);SFX.thump&&SFX.thump();puff(p.x,p.y,2);if(p.vz<-700)say(p,['¡Uf! Aterrizaje forzoso.','¡Ay! Mejor la escalera…','¡Diez puntos de estilo!'][(Math.random()*3)|0],2);}else play('step1',.25,.8);p.z=g;p.vz=0;}}
  else p.z=g;depen(p);});}

/* ---------- entrar y salir del búnker ---------- */
function placeOutside(atDoor){PL.forEach((p,i)=>{p.x=atDoor?1085+i*30:1085+i*34;p.y=atDoor?370:1300;p.z=0;p.vz=0;p.ang=atDoor?Math.PI/2:-Math.PI/2;p.path=null;p.pend=null;p.dial=null;});}
function goInside(){if(trans)return;PL.forEach(p=>{p.dial=null;p.path=null;p.pend=null;});trans={from:4,to:0,dir:1,k:0,fade:true};S.room=0;S.visited[0]=1;PL.forEach((p,i)=>{p.x=X0+30;p.y=DCY-(PL.length>1?14:0)+i*28;p.z=0;p.vz=0;p.ang=0;});
 if(X.mode==='follow'){X.x=X0+10;X.y=DCY+40;}SFX.whoosh();play('force',.4,.6);hudDirty=true;}
function goOutside(){if(trans)return;PL.forEach(p=>{if(p.hold)dropAt(p);p.dial=null;p.path=null;p.pend=null;});trans={from:S.room,to:4,dir:-1,k:0,fade:true};S.room=4;placeOutside(true);if(X.mode==='follow'){X.x=1100;X.y=400;}SFX.whoosh();hudDirty=true;}
function toExtStart(){ensureCase();buildExt();S.room=4;S.visited[4]=1;placeOutside(false);OO.x=1060;OO.y=1280;OO.h=60;hudDirty=true;later(6.5,()=>{if(!S.case.talked.ibarra)oopiSay(solo?'¡Bip! Soy Oopi, su guía. Muévanse con WASD o flechas, salten con Espacio y usen cosas con E. El rombo verde marca a dónde ir; si se atascan, pulsen H.':'¡Bip! Soy Oopi, su guía. Nia: WASD, E y Espacio para saltar. Teo: flechas, Enter y 0 para saltar. Sigan el rombo verde; si se atascan, pulsen H.',7,false,true);});}
function fadeK(){return trans&&trans.fade?.02+.98*Math.abs(Math.cos(clamp(trans.k,0,1)*Math.PI)):1;}

/* ---------- misterio: pistas, diálogos, tablero ---------- */
function toast(t){let el=$('toast');if(!el)return;el.innerHTML=t;el.classList.remove('go');void el.offsetWidth;el.classList.add('go');}
function addClue(k){const C=ensureCase();if(C.clues[k])return;C.clues[k]=1;addLog('clue_'+k,CL[k].t,CL[k].d,true);toast(`<b>Pista nueva</b>${CL[k].t}<small>Pistas ${nClues()}/4 · ábrela en la bitácora</small>`);SFX.bell?SFX.bell():play('bell',.5);hudDirty=true;
 C.lastClue=k;const nI=inks();later(2.4,()=>{if(C.lastClue!==k)return;oopiSay(k==='registro'?`X eligió la hoja de ${TECH[P.bad]} y quiso marcar x = ${nf(P.w)}. Una posición con coma… ¡qué raro! En la cámara de rescate lo vamos a investigar.`:nI>=3?`¡Las tres pistas! Martina obtuvo ${nf(resM())} y Emma ${nf(resE())}: las dos no pueden tener razón. Ahora sí: ¡al búnker! Sigan las flechas.`:`Anotado: ${nI} de 3 pistas. Sigan las flechas del camino hasta la siguiente parada.`,6,false,true);});}
const TALK={
 ibarra:[[['Dra. Ibarra','¡Por fin llegan! Soy la Dra. Ibarra. Anoche X fue a abrir el seguro de la cámara de rescate… y quedó encerrado dentro.'],['Dra. Ibarra',()=>`El seguro pide una posición: la x que cumple ${eqT()}. Martina y Emma la resolvieron por separado… y les dio distinto.`,()=>addClue('caso')],
   ['Dra. Ibarra','X usó una de las dos hojas. Quiero saber cuál resolución tiene el error, en qué paso y por qué. Así aprendemos todos.'],['Dra. Ibarra','Martina está en el invernadero, Emma arriba de la antena y Bruno, en su camión, sabe cómo cuenta piezas el seguro. Traigan las tres pistas.'],['Oopi','¡Bip! Yo los guío con el rombo verde. Si se atascan, pulsen H o tóquenme.']],
  [['Dra. Ibarra','Recuerden: no se trata de culpar a nadie, sino de encontrar el paso con error. Primero, las tres pistas.']],
  [['Dra. Ibarra',()=>`La compuerta del búnker se abre con x en ${P.ah}x + ${P.bh} = ${P.ch}. Abajo, sigan a Oopi hasta X.`]]],
 lia:[[['Martina','¡Hola! Soy Martina. Aquí todo crece… menos mi paciencia: me gustan las cosas rápidas.'],['Martina',()=>`¿La ecuación del seguro? ${eqT()}. La resolví en un minuto: x = ${nf(resM())}.`],['Martina','Dejé mi hoja sobre la mesa de las plantas. Aquí tienen una copia.',()=>addClue('martina')]],
  [['Martina','Las raíces crecen hacia abajo y las ecuaciones se resuelven hacia la x. Todo tiene su dirección.']],[['Martina','Pi siempre duerme junto a mi mesa. Ese gato sabe dónde están las pruebas.']]],
 bruno:[[['Bruno','¡Arepas al cuadrado! Bueno, al cuadrado no: mi receta es lineal, como sus ecuaciones.'],['Bruno',()=>`Mi torre de arepas funciona igual que el seguro: en la fila 0 hay ${P.b} y cada fila suma ${P.a}. ¿En qué fila habrá ${P.T}? ¡Esa es la x!`],['Bruno','Lo anoté todo en mi pizarra, al lado del camión. ¡Llévense la receta!',()=>addClue('formula')]],
  [['Bruno','¿Saben por qué la x nunca come arepas? Porque siempre está despejada. ¡Ja!']],[['Bruno','Una fila con media arepa… no existe. Las posiciones se cuentan enteras: 0, 1, 2, 3…']]],
 dora:[[['Emma','¡Llegaron hasta aquí arriba! Soy Emma. Desde la antena se ve todo… y la señal de X sale del búnker.'],['Emma',()=>`Resolví ${eqT()} con calma, paso a paso: x = ${nf(resE())}. ${P.bad===1?'Quería comprobarlo… pero se me olvidó.':'Y después lo comprobé.'}`],['Emma','Mi hoja está en la mesita de la radio, aquí al lado. Les doy una copia.',()=>addClue('emma')]],
  [['Emma','Comprobar es fácil: se reemplaza la x en la ecuación original y se mira si los dos miembros dan lo mismo.']],[['Emma','Para bajar, por la escalera. O saltan, pero luego no me culpen.']]],
 escobot:[[['Escobot','¡Aspirando el camino! Como en una buena ecuación: lo que limpio de un lado, lo limpio del otro.']],[['Escobot','Zumm, zumm… ¿alguien ha visto mi filtro? Es una incógnita.']],[['Escobot','Anoche vi a X correr hacia el búnker con dos hojas en la mano. Iba tan rápido que no saludó.']]],
 glorp:[[['Glorp','¡Saludos, terrícolas! Glorp viene de un planeta donde todo es incógnita.'],['Glorp',()=>`Problema: tengo ${P.ag} bolsas iguales de piedras lunares y ${P.bg} piedras sueltas. En total son ${P.cg}. ¿Cuántas hay en cada bolsa?`]]],
};
function talk(id,p){const C=ensureCase();const n=NPC[id];const i=C.talked[id]?1+((C.tk=(C.tk||0)+1)%2):0;C.talked[id]=(C.talked[id]||0)+1;n.talkT=6;n.face=p;
 if(id==='glorp'){if(C.glorp){subSeq([{who:'Glorp',text:['¡Prueben su supersalto! Gravedad de mi planeta.','En mi planeta la x se come con kétchup.'][(C.tk||0)%2],sec:3.5,col:n.col}]);return;}
  subSeq(TALK.glorp[0].map(([w,t])=>{t=typeof t==='function'?t():t;return{who:w,text:t,sec:4.4,col:n.col};}));later(.6,()=>glorpDial(p));return;}
 const L=TALK[id][Math.min(i,TALK[id].length-1)];subSeq(L.map(([w,t,fn])=>{t=typeof t==='function'?t():t;return{who:w,text:t,sec:Math.max(3.2,t.length/22),col:w==='Oopi'?'#3aa65a':n.col,fn};}));n.talkT=Math.max(4,L.reduce((a,[w,t])=>a+Math.max(3.2,(typeof t==='function'?t():t).length/22),0));if(id==='ibarra')hudDirty=true;}
function glorpDial(p){const a=P.ag,b=P.bg,c=P.cg;openDial(p,{kind:'num',title:'Glorp · piedras en cada bolsa',n:1,min:0,max:12,preview:(op,n)=>`${a}·${n} + ${b} = ${a*n+b}`,ok:(op,n)=>{const v=a*n+b;
 if(v===c){const C=ensureCase();C.glorp=true;confetti(NPC.glorp.x,NPC.glorp.y,40);SFX.big();subSeq([{who:'Glorp',text:`¡${n} piedras por bolsa! ${a} · ${n} + ${b} = ${c}. ¡Les regalo gravedad lunar: ahora saltan más alto!`,sec:5,col:NPC.glorp.col}]);NPC.glorp.joy=3;}
 else{S.errors++;SFX.err();emote(p,'?');sub('Glorp',v<c?`${a} · ${n} + ${b} = ${v}: faltan ${c-v}. Prueba quitando primero las ${b} sueltas: ¿cuánto queda para las ${a} bolsas?`:`${a} · ${n} + ${b} = ${v}: te pasas por ${v-c}. Quita las ${b} sueltas de ${c} y reparte lo que queda en ${a} bolsas.`,5.5,NPC.glorp.col);}}});}
function petPi(p){const n=NPC.pi;n.purr=2;play('select',.3,2.2);meow();say(p,['¡Hola, Pi!','¿Qué escondes, gatito?','Ronronea como un motor calibrado.'][(Math.random()*3)|0],2);}
function hatchDial(p){const a=P.ah,b=P.bh,c=P.ch;openDial(p,{kind:'num',title:`Compuerta · código = x en ${a}x + ${b} = ${c}`,n:0,min:0,max:12,preview:(op,n)=>`${a}(${n}) + ${b} = ${a*n+b}`,ok:(op,n)=>{const v=a*n+b,C=ensureCase();
 if(v===c){C.hatch=true;SFX.lock();S.shake=.6;punch(.05);sparks(1170,330,16,'#7fe0b0');fx({k:'ring',ri:4,x:1100,y:320,col:'#7fe0b0',r:200,dur:1.2});subSeq([{who:'Compuerta',text:`Código ${n} aceptado: ${a}(${n}) + ${b} = ${c}. Abriendo…`,sec:3,col:'#3aa65a'},{who:'Oopi',text:`¡Bien! Quitar el ${b} y luego repartir entre ${a}: deshacer en orden inverso. Igual que dentro del búnker.`,sec:4.5,col:'#3aa65a'}]);hudDirty=true;}
 else{S.errors++;SFX.err();emote(p,'?');sub('Compuerta',v<c?`${a}(${n}) + ${b} = ${v}. Es menor que ${c}: prueba un número mayor.`:`${a}(${n}) + ${b} = ${v}. Te pasas de ${c}: prueba un número menor.`,4,'#e2574c');}}});}
const _finale2=finale;finale=function(){_finale2();later(4.4,()=>sayQ([{who:'Dra. Ibarra (radio)',text:`¡X está a salvo! Encontraron el error de ${TECH[P.bad]}: juntó ${P.a}x y ${P.b}, que no son términos semejantes. Y lo comprobaron. ¡Buen trabajo, detectives!`,sec:3.2,col:'#8d6ad8'}]));};

/* ---------- Oopi: mascota guía, objetivo y pistas ---------- */
const OO={x:1060,y:1280,h:60,ang:0,say:0,mood:0,go:null,tour:null};
function sayQ(items){if(subQ.length||T<subUntil-.05)subQ.push(...items);else subSeq(items);}
// Oopi habla: los mensajes automáticos tienen enfriamiento para no saturar; los pedidos (H) y los importantes pasan siempre.
let oopiLast=-99;
function oopiSay(t,sec=5,now,important){const it={who:'Oopi',text:t,sec,col:'#3aa65a'};
 if(now){sub('Oopi',t,sec,'#3aa65a');oopiLast=T;OO.say=1.2;return;}
 if(subQ.some(q=>q.text===t))return;if(!important&&(T-oopiLast<10||subQ.length>1))return;sayQ([it]);oopiLast=T;OO.say=1.2;}
function stageKey(){const C=ensureCase(),s=S;if(s.ended)return 'end';
 if(s.room===4||!C.hatch){if(!C.talked.ibarra)return 'e_talk';if(inks()<3)return 'e_inks';if(!C.hatch)return 'e_hatch';}
 if(s.room===4)return 'e_go';
 switch(s.room){case 0:return s.r1.done?((s.r1.quiz||0)<2?'r0_quiz':'door'):['n3','nx','n9','n255'].every(z=>s.r1.slots[z])?'r0_clamp':'r0_tags';
  case 1:return s.r2.started?'door':s.r2.installed>=2?'r1_start':ITEMS.some(i=>i.kind==='gear'&&i.room===1)?'r1_gear':s.r2.cal===0?'r1_cal':'r1_cal2';
  case 2:return s.r3.checked?'door':s.r3.solved?'r2_lect':!PL.some(p=>p.hold&&p.hold.kind==='tool')&&s.r3.L.b===P.b3?'r2_tool':'r2_bal';
  case 3:return !s.r4.played?'r3_play':!s.r4.errFound?'r3_err':!s.r4.lock1?'r3_bench':'r3_dial';}return '';}
function hintsFor(k){const a=P.a,b=P.b,Tt=P.T,bad=TECH[P.bad],ok=TECH[1-P.bad];return {
 e_talk:['La Dra. Ibarra está en el campamento, junto a su carpa. Acércate y pulsa E para hablar.','Sigue el rombo verde que flota sobre ella.','Camina hasta la Dra. Ibarra (a la derecha del camino, en su silla) y pulsa E.'],
 e_hatch:[`El teclado de la compuerta pide el valor de x en ${P.ah}x + ${P.bh} = ${P.ch}.`,`Deshaz en orden inverso: primero quita el ${P.bh} de ambos lados. ¿Cuánto vale ${P.ah}x?`,`${P.ah}x + ${P.bh} = ${P.ch} → ${P.ah}x = ${P.ch-P.bh} → x = ${P.xh}. Marca ${P.xh} en el teclado.`],
 e_go:['La señal de X sale del búnker. Entra por la compuerta abierta.','Sigue el camino de huellas violetas hasta el búnker.','Camina hasta la puerta del búnker y entra.'],
 e_inks:['La Dra. Ibarra pidió tres pistas: la hoja de Martina, la pizarra de Bruno y la hoja de Emma.','Martina: mesa del invernadero. Bruno: pizarra junto al camión. Emma: arriba de la antena (sube por la escalera con ↑ o E).','Sigue el rombo verde: te lleva a la pista más cercana que falta.'],
 r0_tags:[`Cada etiqueta nombra una parte de ${fmtLin(a,b)} = ${Tt}.`,`La x es la incógnita; el ${a} que la multiplica es el coeficiente; ${b} y ${Tt} son términos independientes.`,`Lleva «Incógnita» a la placa x, «Coeficiente» a la placa ${a} y los términos independientes a ${b} y ${Tt}. Abre los archivadores para encontrar más etiquetas.`],
 r0_clamp:['Ahora hay que sujetar cada miembro de la igualdad con una abrazadera.','Las abrazaderas cuelgan del soporte de la pared izquierda.','Coloca una abrazadera en el riel largo del miembro izquierdo y otra en el del derecho.'],
 r0_quiz:[`La prueba pide el valor del miembro izquierdo cuando x vale ${(S.r1.quiz||0)===0?P.q:0}.`,`Primero multiplica: ${a} · ${(S.r1.quiz||0)===0?P.q:0}. Después suma ${b}.`,`${a} · ${(S.r1.quiz||0)===0?P.q:0} + ${b} = ${(S.r1.quiz||0)===0?P.Tq:b}. Márcalo en el escáner (−10/+10 para ir rápido).`],
 r1_cal:[`Para dejar sola a la x, deshaz lo que la acompaña con la operación inversa en los dos platillos.`,`En x + ${P.b1} = ${P.c1}: resta ${P.b1} en la estación IZQ y también en la DER.`,`x + ${P.b1} = ${P.c1} → x + ${P.b1} − ${P.b1} = ${P.c1} − ${P.b1} → x = ${P.x1}.`],
 r1_cal2:[`Ahora son dos pasos: primero cancela el −${P.b2}, después el ${P.a2} que multiplica.`,`El −${P.b2} se cancela sumando ${P.b2} en los dos miembros. Luego divide entre ${P.a2} en los dos.`,`${fmtLin(P.a2,-P.b2)} = ${P.c2} → ${P.a2}x = ${P.c2+P.b2} → x = ${P.x2}.`],
 r1_gear:['Salió una pieza verde: llévala al motor del fondo.','Tómala (E) y acércate a un hueco del motor.','Coloca la pieza en uno de los dos huecos con luz roja del motor.'],
 r1_start:['Las dos piezas están puestas: arranca el motor.','Acércate al motor y úsalo.','Pulsa E frente al motor para arrancarlo.'],
 r2_tool:['Para cambiar la balanza hacen falta herramientas: están en el soporte de la pared, junto al platillo izquierdo.',`El extractor (−) quita 1 cubo por golpe. El repartidor (÷) parte un platillo en grupos iguales.`,'Toma el extractor del soporte (E) y úsalo sobre un platillo. Luego haz lo mismo en el otro.'],
 r2_bal:['La balanza solo deja una x cuando haces lo mismo en los dos platillos.',`Primero el extractor (−): quita ${P.b3} cubos de cada lado. Después el repartidor (÷): forma ${P.a3} grupos en cada platillo.`,`${fmtLin(P.a3,P.b3)} = ${P.c3} → ${P.a3}x = ${P.c3-P.b3} → x = ${P.x3}.`],
 r2_lect:['Comprueba el valor en el lector con el cilindro correcto.',`Sustituye: ${P.a3}(${P.x3}) + ${P.b3} tiene que dar ${P.c3}.`,`Toma el cilindro ${P.x3} de la bandeja de valores y llévalo al lector.`],
 r3_play:['Activa el proyector: muestra las dos resoluciones paso a paso.','El proyector está al fondo a la izquierda. Úsalo con E.','Camina hasta el proyector (fondo izquierdo) y pulsa E.'],
 r3_err:[`Una posición tiene que ser un número natural (0, 1, 2…). ¿Qué resultado no puede ser una posición?`,`¿Cuánto vale ${a}·x? Como x es desconocido, ¿se puede sumar ${a}·x con ${b}?`,`En la hoja de ${bad}, el paso 2 junta ${a}·x + ${b} como ${a+b}·x. Marca ese paso en la mesa de análisis y elige «no son términos semejantes».`],
 r3_bench:[`Reconstruye en el banco la resolución correcta, la de ${ok}.`,`Primero quita el ${b} de los dos miembros (resta ${b} en IZQ y en DER).`,`Resta ${b} en las dos estaciones: ${a}x = ${Tt-b}. Luego divide entre ${a} en las dos: x = ${P.x}.`],
 r3_dial:[`Comprueba x = ${P.x} en el dial y justifica el paso en la consola.`,`${a}(${P.x}) + ${b} = ${Tt} ✓. La frase debe decir qué se hizo, dónde, para qué y qué se conserva.`,`Frase: «Restamos ${b} · a ambos miembros · para cancelar el + ${b} · y así la igualdad se conserva». (${a}x y ${b} no se pueden juntar.)`],
 door:['¡Sala lista! La puerta del fondo está abierta.','Sigue el rombo verde hasta la puerta.','Camina hacia la derecha para pasar a la siguiente sala.']}[k];}
function stageTarget(k){const C=ensureCase();const ib=NPC.ibarra||{x:1300,y:1128};
 const T0={e_talk:[4,ib.x,ib.y,110],e_hatch:[4,1172,338,70],e_go:[4,1100,322,90],r0_tags:[0,480,272,40],r0_clamp:[0,60,440,90],r0_quiz:[0,480,150,120],r1_cal:[1,480,262,90],r1_cal2:[1,480,262,90],r1_start:[1,738,110,120],r2_tool:[2,345,120,95],r2_bal:[2,480,300,130],r2_lect:[2,810,430,90],
  r3_play:[3,180,100,110],r3_err:[3,DESK.x+DESK.w/2,DESK.y+DESK.h/2,90],r3_bench:[3,275,494,80],r3_dial:S.r4.checked?[3,625,500,90]:[3,690,318,70],door:[S.room,X1-10,DCY,70]};
 if(k==='r0_tags'){const it=ITEMS.find(i=>i.room===0&&i.kind==='tag'&&!i.slot&&i.carrier===null);const cl=OBJ[0].find(o=>o.id&&o.id.startsWith('cab')&&!S.r1.cab[o.id]&&['cabL2','cabR1'].includes(o.id));if(!PL.some(p=>p.hold)){if(it)return[0,it.x,it.y,40];if(cl)return[0,cl.x+cl.w/2,cl.y+cl.h/2,100];}}
 if(k==='r1_gear'){const g=ITEMS.find(i=>i.kind==='gear'&&i.room===1&&i.carrier===null);return g?[1,g.x,g.y,50]:[1,738,110,110];}
 if(k==='r2_lect'&&!PL.some(p=>p.hold&&p.hold.kind==='cyl')){const c=ITEMS.find(i=>i.kind==='cyl'&&i.val===P.x3&&i.carrier===null&&!i.slot);if(c)return[2,c.x,c.y,50];}
 if(k==='e_inks'){const L=[['martina',475,656,60],['formula',1737,905,80],['emma',...((PL[0].z||0)>120?[1762,322,200]:[1731,410,200])]].filter(c=>!C.clues[c[0]]);
  if(L.length){const p=PL[0];L.sort((a,b)=>Math.hypot(a[1]-p.x,a[2]-p.y)-Math.hypot(b[1]-p.x,b[2]-p.y));return[4,L[0][1],L[0][2],L[0][3]];}}
 return T0[k]||null;}
function routeTarget(){const t=stageTarget(stageKey());if(!t)return null;const ri=S.room;if(t[0]===ri)return t;
 if(ri===4)return[4,1100,322,90];if(t[0]===4||t[0]<ri)return[ri,X0+8,DCY,70];return[ri,X1-8,DCY,70];}
function giveHint(auto){const H=S.hint,k=stageKey(),L=hintsFor(k);if(!L){oopiSay('¡Vamos bien! Sigue así.',4,true);return;}oopiSay((auto?'Pista: ':'')+L[Math.min(H.lvl,L.length-1)],7,!auto,true);H.lvl=Math.min(L.length-1,H.lvl+1);H.since=T;H.offer=true;play('select',.4,1.9);later(.12,()=>play('select',.35,2.4));}
// reacción de Oopi a los errores: vuela hacia el equipo, se pone naranja y explica qué revisar
const ERRTIP={r0_tags:'Fíjate en qué símbolo va cada etiqueta: la letra, el número que la multiplica o un número solo.',r0_clamp:'Cada abrazadera sujeta un miembro completo: todo lo que está a un lado del =.',r0_quiz:'Primero multiplica el coeficiente por el valor de x; después suma el término independiente.',
 r1_cal:'Lo que hace una estación, lo tiene que hacer la otra: misma operación y mismo número.',r1_cal2:'Lo que hace una estación, lo tiene que hacer la otra: misma operación y mismo número.',r2_bal:'La balanza se mantiene en equilibrio solo si haces lo mismo en los dos platillos.',r2_tool:'La balanza se mantiene en equilibrio solo si haces lo mismo en los dos platillos.',r2_lect:'Reemplaza la x por el valor del cilindro y calcula: ¿dan lo mismo los dos miembros?',
 r3_err:'Revisa cada paso: ¿se hizo lo mismo en los dos miembros? ¿Se juntaron cosas que no se pueden juntar?',r3_bench:'Sigue la resolución correcta: primero se quita el término independiente de los dos miembros.',r3_dial:'Reemplaza la x en la ecuación original: los dos miembros deben dar lo mismo.',e_hatch:'Deshaz en orden inverso: primero quita el número suelto de los dos lados, después reparte.'};
let errLast=-99;
function oopiOnError(){OO.mood=2.2;OO.go={t:1.6};play('retro',.35,.6);later(.12,()=>play('retro',.3,.5));const k=stageKey();const H=S.hint;const n=S.errors-H.err;
 if(T-errLast<6)return;errLast=T;
 later(1.6,()=>{if(stageKey()!==k)return;if(n>=2&&H.lvl<2){H.err=S.errors;giveHint(true);}else if(ERRTIP[k])oopiSay('¡Ups! '+ERRTIP[k],5.5,false,true);});}
function hintTick(){if(mode!=='play'||!S.case)return;const H=S.hint,k=stageKey();
 if(k!==H.key){const prev=H.key;H.key=k;H.since=T;H.lvl=0;H.err=S.errors;H.offer=false;H.seen=S.errors;if(prev&&prev!=='end'&&k!=='end'&&T>3&&!OO.tour)later(1.4,()=>{if(stageKey()===k&&T>subUntil-.1)oopiSay(['¡Bien hecho! ','¡Eso es! ','¡Bip bip, progreso! '][(Math.random()*3)|0]+(S.room===4?extGoal():goal()),4.5);});return;}
 if(S.errors>(H.seen??S.errors)){H.seen=S.errors;oopiOnError();}
 if(OO.tour)return;
 if(!H.offer&&T-H.since>45&&!S.cine&&!PL.some(p=>p.dial)){H.offer=true;oopiSay('¿Atascados? Pulsen H o tóquenme y les doy una pista.',4.5);}
 if(H.offer&&H.lvl===0&&T-H.since>80&&!PL.some(p=>p.dial)){giveHint(true);}}
function extGoal(){const C=ensureCase();const k=stageKey();
 return {e_inks:`Reúne las tres pistas (${inks()}/3).`,e_talk:'Habla con la Dra. Ibarra en el campamento.',e_hatch:`Abre la compuerta: x en ${P.ah}x + ${P.bh} = ${P.ch}.`,e_go:'Sigue la señal de X: entra al búnker.'}[k]||`Explora la estación (pistas ${nClues()}/4).`;}
const _goal=goal;goal=function(){if(S.room===4)return extGoal();return _goal();};
const _progress=progress;progress=function(){return S.room===4?nClues()/4:_progress();};
MUS[4]={ch:[[164.8,246.9,329.6,392],[130.8,196,261.6,329.6],[146.8,220,293.7,370],[123.5,185,246.9,311.1]],pen:[659.3,740,784,880,987.8],bar:7.6,kick:0};

/* ---------- reinicio y arranque ---------- */
const _reset=reset;reset=function(){_reset();ensureCase();buildExt();if(mode==='play'||mode==='intro')toExtStart();};
const _startMission=startMission;startMission=function(s){_startMission(s);toExtStart();};
const RADIO4=[[['Dra. Ibarra',()=>`Están en el archivo. El escáner tiene que leer la ecuación del seguro: ${fmtLin(P.a,P.b)} = ${P.T}. Etiqueten cada parte.`,'#8d6ad8'],['Martina','¡Esa es la ecuación que resolví! La copié tal cual en mi hoja.',INK[0]]],
 [['Bruno','¡El taller! El banco de pruebas es delicado: lo que se hace en un platillo hay que hacerlo en el otro. Como con mis arepas: si quito una de un lado, quito una del otro.',INK[1]]],
 [['Emma','¡La balanza! Comprobar es la mejor costumbre: el lector de la salida les dirá si un valor cumple la igualdad.',INK[2]]],
 [['Dra. Ibarra','¡Ahí está X! Activen el proyector: verán las dos resoluciones, paso a paso. Una tiene un error. ¿Cuál, en qué paso y por qué?','#8d6ad8']]];
const _enterRoom2=enterRoom;enterRoom=function(){if(S.room<4){ensureCase();S.case.radio=S.case.radio||{};if(!S.case.radio[S.room]){S.case.radio[S.room]=1;const L=RADIO4[S.room];later(2.2,()=>sayQ(L.map(([w,t,c])=>{t=typeof t==='function'?t():t;return{who:w+' (radio)',text:t,sec:Math.max(3.4,t.length/22),col:c};})));later(2.2+L.reduce((a,[w,t])=>a+Math.max(3.4,(typeof t==='function'?t():t).length/22),0)+.4,()=>startTour(S.room));}}
 if(S.room===4){$('bannerWrap').innerHTML=`<div class="banner"><div class="bn">Exterior</div><div class="bt">Estación Álgebra</div></div>`;return;}_enterRoom2();};
const _update=update;update=function(dt){ensureCase();_update(dt);if(mode==='play'){physics(dt);hintTick();npcTick(dt);
 if(S.room===0&&!trans&&PL.some(p=>p.x<X0-12))goOutside();
 if(S.room===4&&!trans&&ensureCase().hatch&&PL.some(p=>p.x>1060&&p.x<1140&&p.y<330&&(p.z||0)<20))goInside();
 if(S.case.hatch)S.case.hatchK=Math.min(1,S.case.hatchK+dt*.8);if(S.r3.checked&&!S.case.horasQ){S.case.horasQ=1;later(2.5,()=>addClue('registro'));}}
 const tgt=PLi?PLi(S.tapP||0):PL[0];tourTick(dt);if(tgt){let fx=tgt.x+Math.cos(T*.7)*14+38,fy=tgt.y-10+Math.sin(T*.9)*10,fh=(tgt.z||0)+78+Math.sin(T*2.3)*5,sp=3;
  if(OO.go&&OO.go.t>0){OO.go.t-=dt;fx=tgt.x+22;fy=tgt.y+18;fh=(tgt.z||0)+62+Math.sin(T*9)*3;sp=6;}
  const st=OO.tour&&OO.tour.ri===S.room&&OO.tour.stop;if(st){fx=st[0];fy=st[1]+30;fh=st[2]+30+Math.sin(T*2.6)*4;sp=2.6;}
  if(Math.hypot(OO.x-fx,OO.y-fy)>500){OO.x=fx;OO.y=fy;}OO.x=lerp(OO.x,fx,Math.min(1,dt*sp));OO.y=lerp(OO.y,fy,Math.min(1,dt*sp));OO.h=lerp(OO.h,fh,Math.min(1,dt*sp));}
 if(OO.say>0)OO.say=Math.max(0,OO.say-dt);if(OO.mood>0)OO.mood=Math.max(0,OO.mood-dt);};
function npcTick(dt){if(S.room!==4)return;if(Math.random()<dt*1.6)cricket();const e=NPC.escobot;
 if(e){if(!(e.talkT>0)){e.t+=dt*.22;const nx=1100+Math.cos(e.t)*175,ny=700+Math.sin(e.t)*112;const ta=Math.atan2(ny-e.y,nx-e.x);e.ang=angLerp(e.ang,ta,Math.min(1,dt*5));e.x=nx;e.y=ny;e.spin=(e.spin||0)+dt*14;if(Math.random()<dt*3&&!RM)parts.push({k:'puff',x:e.x-Math.cos(e.ang)*18,y:e.y-Math.sin(e.ang)*18,vx:0,vy:-6,life:.6,max:.6,r:3,col:'rgba(255,255,255,.25)',hb:2});}}
 // Pi camina suave de un sitio al siguiente (sin saltos)
 const pi=NPC.pi;const SP=[[1235,1215,0],[1060,1000,0],[860,860,0],[600,800,0],[440,790,0],[470,712,0]];
 if(pi){if(pi.hop>0){const a=SP[pi.spot-1],b=SP[pi.spot];const d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;pi.hop=Math.min(1,pi.hop+dt*95/d);const u=pi.hop<.12?pi.hop/.12*.12*.5+pi.hop*.5:pi.hop;const k=ease(pi.hop);pi.x=lerp(a[0],b[0],k);pi.y=lerp(a[1],b[1],k);pi.z=0;pi.ang=angLerp(pi.ang,Math.atan2(b[1]-a[1],b[0]-a[0]),Math.min(1,dt*6));pi.walk=(pi.walk||0)+dt*9;if(pi.hop>=1){pi.hop=0;}}
  else if(pi.spot<SP.length-1){const p=nearestP(pi.x,pi.y);if(p&&Math.hypot(p.x-pi.x,p.y-pi.y)<120&&(p.z||0)<40){pi.spot++;pi.hop=.001;meow();if(pi.spot===1)say(p,'¡Pi quiere que lo sigamos!',2.5);if(pi.spot===SP.length-1&&!S.case.clues.martina)later(.8,()=>oopiSay('Pi se sentó junto a la mesa de Martina. ¡Ahí está su hoja!',5,false,true));}
   else if(p&&Math.hypot(p.x-pi.x,p.y-pi.y)<220)pi.ang=angLerp(pi.ang,Math.atan2(p.y-pi.y,p.x-pi.x),Math.min(1,dt*2));}}
 OBJ[4].forEach(o=>{if(o.npc){o.x=o.npc.x-o.w/2;o.y=o.npc.y-o.h/2;}});
 for(const k in NPC){const n=NPC[k];if(n.talkT>0)n.talkT-=dt;if(n.joy>0)n.joy-=dt;if(n.purr>0)n.purr-=dt;
  if(k!=='escobot'&&k!=='pi'){const p=nearestP(n.x,n.y);n.look=p&&Math.hypot(p.x-n.x,p.y-n.y)<170&&Math.abs((p.z||0)-(n.z||0))<60?p:null;}}
 const C=ensureCase();if(!C.doraCall){const p=nearestP(1730,430);if(p&&Math.hypot(p.x-1730,p.y-440)<170&&(p.z||0)<20){C.doraCall=1;sayQ([{who:'Emma',text:'¡Ey, aquí arriba! Si quieren hablar, suban por la escalera (↑ o E junto a ella).',sec:4,col:INK[2]}]);}}
 if(!C.fpSaid){const p=PL[0];if(p&&p.y<1000&&Math.abs(p.x-1100)<120){C.fpSaid=1;later(.4,()=>oopiSay('¡Huellas violetas de X! Van directo hacia el búnker.',4));}}}

/* ---------- sonido: voces de los personajes y maullidos ---------- */
const VOICE={'Dra. Ibarra (radio)':[1,'triangle'],'Martina (radio)':[1.3,'triangle'],'Emma (radio)':[1.45,'square'],'Oopi':[1.9,'square'],'Dra. Ibarra':[1,'triangle'],'Martina':[1.3,'triangle'],'Bruno':[.75,'sawtooth'],'Bruno (radio)':[.75,'sawtooth'],'Emma':[1.45,'square'],'X':[1.6,'square'],'Glorp':[2.4,'sine'],'Escobot':[.6,'square'],'Control':[1.1,'triangle']};
function babble(who,len){if(!AU.c||!AU.sfx)return;const v=VOICE[who];if(!v)return;const A=AU.c,n=Math.min(14,Math.max(4,len/7|0));for(let i=0;i<n;i++){const at=A.currentTime+i*.075+Math.random()*.02;const o=A.createOscillator();o.type=v[1];o.frequency.value=220*v[0]*(1+[0,.12,.25,.33,.5][(Math.random()*5)|0]);const g=A.createGain();g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.035,at+.01);g.gain.exponentialRampToValueAtTime(.0001,at+.06);o.connect(g);g.connect(AU.sfxG);o.start(at);o.stop(at+.07);}}
function cricket(){if(!AU.c||!AU.sfx)return;const A=AU.c;const f=3800+Math.random()*900;for(let i=0;i<3;i++){const at=A.currentTime+i*.06;const o=A.createOscillator();o.type='sine';o.frequency.value=f;const g=A.createGain();g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.012,at+.01);g.gain.exponentialRampToValueAtTime(.0001,at+.045);o.connect(g);g.connect(AU.sfxG);o.start(at);o.stop(at+.05);}}
function meow(){if(!AU.c||!AU.sfx)return;const A=AU.c,at=A.currentTime,o=A.createOscillator();o.type='triangle';o.frequency.setValueAtTime(620,at);o.frequency.linearRampToValueAtTime(980,at+.12);o.frequency.linearRampToValueAtTime(560,at+.42);const g=A.createGain();g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.09,at+.04);g.gain.exponentialRampToValueAtTime(.0001,at+.48);o.connect(g);g.connect(AU.sfxG);o.start(at);o.stop(at+.5);}
const _updSub=updSub;updSub=function(){const before=subUntil;_updSub();if(subUntil!==before&&!$('sub').hidden){babble($('subWho').textContent,$('subTxt').textContent.length);}};

/* ---------- dibujo del exterior ---------- */
let EXG=null,EXD={c:null,g:null,t:null},NPCIMG={},PORT=0;const ESC=.5;
const GSC=1;// resolución del suelo: 1 píxel por unidad
function paintExtGround(){const c=document.createElement('canvas');c.width=EW*GSC;c.height=EH*GSC;const g=c.getContext('2d');g.scale(GSC,GSC);
 const rnd=(i,k)=>hash(i,k);
 g.fillStyle='#24432e';g.fillRect(0,0,EW,EH);
 // manchas grandes y suaves (variación de pasto)
 for(let i=0;i<260;i++){const x=rnd(i,41)*EW,y=rnd(i,42)*EH,r=60+rnd(i,44)*220;const gr=g.createRadialGradient(x,y,0,x,y,r);const cols=['rgba(70,120,70,.20)','rgba(18,40,26,.28)','rgba(96,120,60,.14)','rgba(40,80,52,.22)'];gr.addColorStop(0,cols[i%4]);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
 // caminos de grava con bordes suaves
 const PATHS=EPATH;
 const stroke=(pts,w,col,blur)=>{g.save();g.lineCap='round';g.lineJoin='round';if(blur){g.shadowColor=col;g.shadowBlur=blur;}g.strokeStyle=col;g.lineWidth=w;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.restore();};
 PATHS.forEach(P0=>{const w=P0[P0.length-1],pts=P0.slice(0,-1);stroke(pts,w+18,'rgba(52,44,30,.55)',16);});PATHS.forEach(P0=>{const w=P0[P0.length-1],pts=P0.slice(0,-1);stroke(pts,w,'#857761',6);});
 // claro del campamento y plaza
 let gr=g.createRadialGradient(1330,1160,10,1330,1160,150);gr.addColorStop(0,'#8a7a5e');gr.addColorStop(.8,'#7a6b52');gr.addColorStop(1,'rgba(122,107,82,0)');g.fillStyle=gr;circ(g,1330,1160,150);g.fill();
 g.fillStyle='#6e6a63';circ(g,1100,700,165);g.fill();
 // textura fina por píxel (grano)
 const id=g.getImageData(0,0,c.width,c.height),d=id.data;let sd=12345;const R=()=>{sd=(sd*1103515245+12345)&0x7fffffff;return sd/0x7fffffff;};
 for(let k=0;k<d.length;k+=4){const n=(R()-.5)*26,m=(R()-.5)*10;d[k]=Math.max(0,Math.min(255,d[k]+n+m));d[k+1]=Math.max(0,Math.min(255,d[k+1]+n*1.15));d[k+2]=Math.max(0,Math.min(255,d[k+2]+n*.8-m*.5));}
 g.putImageData(id,0,0);
 const onPath=(x,y)=>onPathG(x,y);
 // piedritas de grava en caminos
 for(let i=0;i<26000;i++){const x=rnd(i,61)*EW,y=rnd(i,62)*EH;if(!onPath(x,y))continue;const r=1+rnd(i,63)*3.2;g.fillStyle=['#9a8c72','#6f6350','#b0a386','#5d5444','#a39a8a'][i%5];g.globalAlpha=.75;ell(g,x,y,r,r*.7);g.fill();g.globalAlpha=.25;g.fillStyle='#000';ell(g,x+.8,y+.9,r,r*.6);g.fill();}g.globalAlpha=1;
 // adoquines de la plaza
 g.strokeStyle='rgba(30,28,26,.35)';g.lineWidth=2;for(let r=36;r<168;r+=22){circ(g,1100,700,r);g.stroke();const n=Math.floor(r*6.283/26);for(let a=0;a<n;a++){const t=(a+(r/22)%2*.5)/n*6.283;g.beginPath();g.moveTo(1100+Math.cos(t)*(r-22),700+Math.sin(t)*(r-22));g.lineTo(1100+Math.cos(t)*r,700+Math.sin(t)*r);g.stroke();}}
 // briznas de pasto
 g.lineCap='round';for(let i=0;i<60000;i++){const x=rnd(i,71)*EW,y=rnd(i,72)*EH;const on=onPath(x,y);if(on&&rnd(i,77)>.08)continue;const h=3+rnd(i,73)*7,a=-1.57+(rnd(i,74)-.5)*.9;g.strokeStyle=['#3f7a4c','#2e5e3b','#4f8c55','#1d3d27','#5d9a5a'][i%5];g.globalAlpha=.55;g.lineWidth=1+rnd(i,75)*1.2;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*h,y+Math.sin(a)*h);g.stroke();}g.globalAlpha=1;
 // bases de edificios
 g.fillStyle='#5d6068';g.fillRect(860,300,480,140);g.save();g.beginPath();g.rect(1040,300,120,26);g.clip();for(let k=-6;k<20;k++){g.fillStyle=k%2?'#2b2733':'#e8b23a';g.beginPath();g.moveTo(1040+k*14,300);g.lineTo(1054+k*14,300);g.lineTo(1040+k*14,326);g.lineTo(1026+k*14,326);g.fill();}g.restore();
 g.fillStyle='#4a4f57';g.fillRect(1440,780,320,140);g.fillStyle='#6b6f78';g.fillRect(250,510,320,260);g.strokeStyle='rgba(0,0,0,.2)';for(let x=250;x<570;x+=32){g.beginPath();g.moveTo(x,510);g.lineTo(x,770);g.stroke();}
 g.fillStyle='#4e5056';g.fillRect(1660,280,140,160);
 // flores sueltas, pequeñas
 for(let i=0;i<90;i++){const cx=rnd(i,51)*EW,cy=rnd(i,52)*EH;if(onPath(cx,cy))continue;for(let j=0;j<5;j++){g.fillStyle=['#e8c8ff','#ffd36b','#ff8fa3','#bfe8ff'][i%4];g.globalAlpha=.7;circ(g,cx+rnd(i,j)*26-13,cy+rnd(j,i)*18-9,1.6);g.fill();}}g.globalAlpha=1;
 gr=g.createLinearGradient(0,0,0,240);gr.addColorStop(0,'rgba(5,10,15,.7)');gr.addColorStop(1,'rgba(5,10,15,0)');g.fillStyle=gr;g.fillRect(0,0,EW,240);
 EXG=E.texFrom(c);
 // matas de pasto 3D (posiciones fijas)
 DECO.tufts=[];for(let i=0;i<420;i++){const x=120+rnd(i,81)*(EW-240),y=260+rnd(i,82)*(EH-380);if(onPathG(x,y,16)||onPaved(x,y)||EB.some(b=>x>b.x-14&&x<b.x+b.w+14&&y>b.y-14&&y<b.y+b.h+14))continue;DECO.tufts.push([x,y,.6+rnd(i,83)*.7,rnd(i,84)*6]);}}
function paintExtDecal(){const g=EXD.g;g.setTransform(ESC,0,0,ESC,0,0);g.clearRect(0,0,EW,EH);
 const fp=[[1330,440],[1280,428],[1230,438],[1180,426],[1140,434],[1110,408],[1100,370]];
 fp.forEach(([x,y],i)=>{const pu=.3+.5*Math.max(0,Math.sin(T*2.4-i*.5));g.save();g.translate(x,y);g.fillStyle=`rgba(190,150,255,${pu})`;ell(g,-6,0,6,4);g.fill();ell(g,6,-10,6,4);g.fill();g.restore();});
 if(mode==='play'&&S.room===4){PL.forEach(p=>{g.save();g.globalAlpha=.8;g.strokeStyle=PCOL[p.i];g.lineWidth=4;const gz=groundAt(p.x,p.y,p.z||0);if(gz<2){ell(g,p.x,p.y,20,15);g.stroke();}g.restore();
   if(p.focus&&!p.dial&&!S.cine&&p.focus.o&&!p.focus.o.npc){const o=p.focus.o;g.save();g.setLineDash([10,7]);g.lineDashOffset=-T*30;g.strokeStyle=PCOL[p.i];g.lineWidth=4;rr(g,o.x-6,o.y-6,o.w+12,o.h+12,12);g.stroke();g.restore();}});
  const t=routeTarget();if(t&&t[0]===4){const pu=(T*.8)%1;g.strokeStyle=`rgba(127,224,176,${.8*(1-pu)})`;g.lineWidth=5;ell(g,t[1],t[2],18+pu*40,12+pu*28);g.stroke();}
  if(tapMark&&T-tapMark.t<.6){const a=1-(T-tapMark.t)/.6;g.strokeStyle=PCOL[tapMark.p];g.globalAlpha=a;g.lineWidth=4;ell(g,tapMark.x,tapMark.y,8+18*(1-a),5+12*(1-a));g.stroke();g.globalAlpha=1;}}}
const vis=(x,y,m=0)=>{const c=CAME,kx=VW/960,ky=VH/600;return Math.abs(x-c.x)<820*kx+m&&y-c.y>-700*ky-m&&y-c.y<560*ky+m;};
const CAME={x:1100,y:1150,d:950};
// bosque denso y montañas alrededor del mapa: el mundo no termina en una caja
function borderInit(){const B2=[];let i=0;const add=(x,y)=>{i++;B2.push([x+(hash(i,91)-.5)*50,y+(hash(i,92)-.5)*40,.85+hash(i,93)*.6,(i*7)|0]);};
 for(let x=-300;x<EW+300;x+=88){for(let y=-220;y<110;y+=82)add(x,y);}
 for(let y=110;y<EH-30;y+=82){for(let x=-300;x<70;x+=86)add(x,y);for(let x=EW-50;x<EW+300;x+=86)add(x,y);}
 const M=[];for(let k=0;k<26;k++){const a=k/26;const x=-500+a*(EW+1000);M.push([x+(hash(k,95)-.5)*120,-520-hash(k,96)*260,380+hash(k,97)*360,280+hash(k,98)*260]);}
 for(let k=0;k<10;k++){M.push([-560-hash(k,99)*200,k*170,340+hash(k,100)*260,240+hash(k,101)*200]);M.push([EW+560+hash(k,102)*200,k*170,340+hash(k,103)*260,240+hash(k,104)*200]);}
 const SB=[];for(let x=-300;x<EW+300;x+=70){for(let y=EH+10;y<EH+300;y+=66){i++;SB.push([x+(hash(i,91)-.5)*40,y+(hash(i,92)-.5)*30,.8+hash(i,93)*.6,i]);}}DECO.sbush=SB;
 DECO.border=B2;DECO.mount=M;}
function drawBorder(){if(!DECO.border)borderInit();const kx=VW/960;
 for(const[x,y,s2,h]of DECO.border){if(!vis(x,y,120))continue;MD(['n:tree_pineTallA','n:tree_pineRoundC','n:tree_pineDefaultA'][h%3],x,y,0,118*s2,h*.7,{sx:1.5,sz:1.5,cast:false});}
 for(const[x,y,s2,h]of DECO.sbush){if(!vis(x,y,80))continue;MD(['n:tree_pineTallA','n:tree_pineRoundC','n:tree_pineDefaultA'][h%3],x,y,0,(y<EH+60?62:90)*s2,h*.7,{sx:1.4,sz:1.4,cast:false});}
 for(const[x,y,w,h]of DECO.mount){if(Math.abs(x-CAME.x)>1400*kx+w||y-CAME.y<-2200||y-CAME.y>1200)continue;E.draw('cone',M4.trs(OX+x,0,y,x*.01,w,h,w*.8),{tint:C('#26304a'),cast:false});E.draw('cone',M4.trs(OX+x,h*.68,y,x*.01,w*.32,h*.32,w*.26),{tint:C('#c9d3e8'),cast:false});}}
function tree(x,y,k,s){if(!vis(x,y,80))return;const sw=Math.sin(T*.8+x*.01)*.03;
 if(PACK3.models['n:tree_oak']){const h=(x*7+y*3)|0;const M=k==='pine'?['n:tree_pineTallA','n:tree_pineRoundC','n:tree_pineDefaultA'][h%3]:['n:tree_oak','n:tree_detailed','n:tree_fat','n:tree_default'][h%4];MD(M,x,y,0,(k==='pine'?112:118)*s,h*.7,{sx:k==='pine'?1.45:1.15,sz:k==='pine'?1.45:1.15,rx:sw*.5});return;}
 if(k==='pine'){B(x,y,0,14*s,14*s,40*s,'#5b3f33',{mesh:'cyl'});[[0,90,68],[50,74,52],[92,56,38]].forEach(([h,w,ht],i)=>B(x,y,(30+h)*s,w*s,w*s,ht*s,i%2?'#2f6f5c':'#2a6353',{mesh:'cone',rz:sw}));}
 else if(k==='round'){B(x,y,0,16*s,16*s,60*s,'#5b3f33',{mesh:'cyl'});[[0,0,70,90],[-26,10,58,60],[24,-8,64,64]].forEach(([dx,dz,h,r],i)=>B(x+dx*s,y+dz*s,h*s,r*s,r*s,r*s*.9,['#3f8a62','#3a7f5b','#47956a'][i],{mesh:'sph'}));}
 else{let px=x,py=0;for(let i=0;i<5;i++){B(px,y,py,13*s,13*s,26*s,i%2?'#8a6a4a':'#7a5c40',{mesh:'cyl',rz:-.08*i+sw});px+=2.2*i*s;py+=25*s;}for(let i=0;i<7;i++){const a=i/7*6.283+sw*3;E.draw('box',M4.trs(OX+px+Math.cos(a)*6,py,y+Math.sin(a)*6,-a+Math.PI/2,14*s,4*s,70*s,0,-.9),{tint:C(i%2?'#4f9a5a':'#5aa864')});}B(px,y,py-4,12*s,12*s,12*s,'#6b4a2a',{mesh:'sph'});}}
function lampsNear(){return DECO.lamps.map(([x,y])=>[x,y,Math.hypot(x-CAME.x,y-CAME.y)]).sort((a,b)=>a[2]-b[2]);}
function drawNPC(n,dt,clip,loop=true,sp=1,o={}){if(!vis(n.x,n.y))return;animState(n.an,clip,loop,sp);const J=animPose(n.an,dt,o.hold||0);let ang=n.ang;if(n.talkT>0&&n.face){ang=Math.atan2(n.face.y-n.y,n.face.x-n.x);}else if(n.look){ang=Math.atan2(n.look.y-n.y,n.look.x-n.x);}n.vang=angLerp(n.vang??ang,ang,Math.min(1,dt*6));
 MD(n.k,n.x,n.y,(n.z||0)+(o.dz||0),o.s||86,Math.PI/2-n.vang,Object.assign({joints:J},o.m||{}));E.draw('cyl',M4.trs(OX+n.x,(n.z||0)+.7,n.y,0,34,.3,30),{tint:[0,0,0],alpha:.32,unlit:true,cast:false,order:2});
 if(n.id==='bruno'){const hz=(n.z||0)+70;B(n.x,n.y,hz,20,20,12,'#fbf7ee',{mesh:'cyl'});B(n.x,n.y,hz+8,26,26,14,'#ffffff',{mesh:'sph'});}}
function drawPi(dt){const n=NPC.pi;if(!vis(n.x,n.y))return;const z=n.z||0,a=Math.PI/2-n.ang,cs=Math.cos(n.ang),sn=Math.sin(n.ang),col='#e8913a';const walk=n.hop>0?Math.sin((n.walk||0)*2)*.5:0,br=n.purr>0?Math.sin(T*20)*.6:0;
 const at=(f,s,h)=>[n.x+cs*f-sn*s,n.y+sn*f+cs*s,z+h];const P=(f,s,h,w,d,ht,c,oo={})=>{const[x,y,hh]=at(f,s,h);B(x,y,hh,w,d,ht,c,Object.assign({ry:a},oo));};
 P(0,0,7,26,14,12,col);P(15,0,12,14,13,12,col);P(15,-4,24,4,3,6,'#d0762a',{mesh:'cone'});P(15,4,24,4,3,6,'#d0762a',{mesh:'cone'});P(22,-3,17,2,2,2,'#1b2a1b',{mesh:'sph',emit:[.2,.5,.2]});P(22,3,17,2,2,2,'#1b2a1b',{mesh:'sph',emit:[.2,.5,.2]});
 [[8,-5],[8,5],[-9,-5],[-9,5]].forEach(([f,s],i)=>P(f,s,0,4,4,8+(i%2?walk:-walk)*4,'#d0762a'));for(let i=0;i<6;i++){const tw=Math.sin(T*2.2-i*.7)*(1+br)*i*1.4;P(-13-i*4.2+i*i*.25,tw,11+i*3.4+i*i*.35,5,4,4,i%2?'#c96a25':col,{mesh:'sph'});}
 for(let i=0;i<3;i++)P(-6+i*7,0,19.5,3,14.5,.6,'#b85e20');}
function drawExt(active,dt){OX=4*RS;ensureCase();if(!EXG){paintExtGround();EXD.c=document.createElement('canvas');EXD.c.width=EW*ESC;EXD.c.height=EH*ESC;EXD.g=EXD.c.getContext('2d');EXD.t=E.texFrom(EXD.c);}
 if(!EB.length)buildExt();
 E.draw('plane',M4.trs(OX+EW/2,-1,EH/2,0,EW*3,1,EH*3),{tint:C('#203b29'),cast:false});
 E.draw('plane',M4.trs(OX+EW/2,0,EH/2,0,EW,1,EH),{tex:EXG});
 if(active){if(FR%2===1)paintExtDecal();if(FR%2===1)E.upd(EXD.t,EXD.c);E.draw('plane',M4.trs(OX+EW/2,.8,EH/2,0,EW,1,EH),{tex:EXD.t,alpha:.999,cut:.01,et:.6,order:-1,cast:false});}
 const lu=S.lightUp;
 drawBorder();
 // búnker
 if(vis(1100,220,300)){B(1100,215,0,420,190,126,'#6f7684');B(1100,205,126,440,210,14,'#596071');const pw=80;for(let i=0;i<5;i++){if(i===2)continue;MD(i%2?'s:wall-detail':'s:wall',940+pw*(i+.5)-40+40,312,0,1,0,{sx:pw,sy:126,sz:60});}
  MD('s:wall-door-wide',1100,312,0,1,0,{sx:pw,sy:126,sz:60});const k=easeBack(clamp(S.case.hatchK,0,1));[-1,1].forEach(sd=>B(1100+sd*(20+k*36),318,0,40,6,92,'#b9c4cc'));
  B(1100,322,96,150,6,26,'#2b2733');E.draw('quad',M4.trs(OX+1100,98,325.5,0,140,22,1),{tex:label('bunkerSign',512,80,(g,w,h)=>{g.fillStyle='#24202e';g.fillRect(0,0,w,h);txt(g,'BÚNKER  ·  ÁLGEBRA',w/2,h/2+2,40,'#ffd27a','center',700);}),unlit:true,glow:.4});
  B(1172,338,0,18,18,54,'#4a555c');B(1172,340,54,46,6,36,'#2b2733');SCR('keypad',1172,349,60,42,32,.5,128,96,(g,w,h)=>{crt(g,w,h,S.case.hatch?'#123522':'#1b1530');if(S.case.hatch){txt(g,'CÓDIGO OK',w/2,30,24,'#7fe0b0','center',700);txt(g,'ABIERTO',w/2,68,30,'#7fe0b0','center',700);}else{txt(g,'CERRADO',w/2,30,24,'#ff9b8f','center',700);txt(g,`pistas ${inks()}/3`,w/2,68,26,'#ffe2a6','center',700);}},{glow:.9});E.light(OX+1172,70,360,110,S.case.hatch?[.4,1,.6]:[1,.5,.4]);
  ledB(1040,322,112,S.case.hatch?'#7fe0b0':'#e2574c',true,9);ledB(1160,322,112,S.case.hatch?'#7fe0b0':'#e2574c',true,9);B(1100,318,0,436,14,10,'#4a4f5c');[[920,0],[1280,0]].forEach(([x])=>{B(x,312,0,20,24,126,'#565d6b');});[960,1240].forEach(x=>{B(x,313,40,50,4,30,'#3b3f4a');for(let k=0;k<4;k++)B(x,316,46+k*6,44,3,2,'#22252d');});[[1046,'L'],[1154,'R']].forEach(([x])=>{B(x,322,120,10,14,8,'#2b2733');E.draw('cone',M4.trs(OX+x,120,330,0,46,-120,30,.5,0),{tint:C('#fff1c8'),alpha:.06,add:true,unlit:true,cast:false,order:2,noCull:true});E.light(OX+x,110,350,200,[1,.85,.6]);});{const ra=T*2.5;B(1100,312,140,12,12,10,'#e2574c',{mesh:'cyl',emit:S.case.hatch?[0,0,0]:[.8,.1,.05],glow:S.case.hatch?0:1});if(!S.case.hatch){E.light(OX+1100+Math.cos(ra)*90,150,330+Math.sin(ra)*90,220,[1,.18,.12]);}}
  MD('f:pipe-large',960,180,126,40,0,{rz:Math.PI/2});E.draw('sph',M4.trs(OX+1230,150,190,0,90,40,90,-.6,.3),{tint:C('#c9d1d6')});B(1230,190,126,8,8,30,'#8b979f',{mesh:'cyl'});ledB(1230,170,180,'#e2574c',Math.sin(T*3)>0,8);}
 // invernadero
 if(vis(410,640,300)){const ins=PL.some(p=>p.x>262&&p.x<558&&p.y>522&&p.y<758&&(p.z||0)<50);
  [[260,520],[556,520],[260,756],[556,756]].forEach(([x,y])=>B(x+2,y+2,0,11,11,106,'#d9e2e8'));B(410,522,100,304,10,9,'#d9e2e8');B(410,758,100,304,10,9,'#d9e2e8');B(262,640,100,10,240,9,'#d9e2e8');B(558,640,100,10,240,9,'#d9e2e8');for(let k=1;k<4;k++){B(260+k*74,523,0,5,5,100,'#d9e2e8');B(260+k*74,757,0,5,5,100,'#d9e2e8');}B(410,523,50,300,5,4,'#d9e2e8');
  [[410,523,300,3],[263,640,3,240],[557,640,3,240],[315,757,110,3],[505,757,110,3]].forEach(([x,y,w,d])=>B(x,y,0,w,d,100,'#cfeeff',{alpha:.26,emit:[.05,.09,.12],cast:false,order:4}));
  B(410,640,100,300,240,12,'#bfe8ff',{alpha:ins?.05:.22,emit:[.04,.07,.1],cast:false,order:5});
  {const near=PL.some(p=>Math.hypot(p.x-410,p.y-760)<130&&(p.z||0)<40);GHD=lerp(GHD,near?1:0,.08);const o=GHD*40;B(370,758,0,6,8,96,'#d9e2e8');B(450,758,0,6,8,96,'#d9e2e8');B(410,758,92,86,8,8,'#d9e2e8');
   [[390-o,0],[430+o,1]].forEach(([x,i])=>{B(x,760,2,38,3,88,'#cfeeff',{alpha:.32,emit:[.05,.09,.12],cast:false,order:4});B(x,760,2,38,4,4,'#d9e2e8');B(x,760,86,38,4,4,'#d9e2e8');B(x+(i?-15:15),761,44,3,5,10,'#8b979f');});}
  [[345,580],[475,658]].forEach(([x,y],i)=>{B(x,y,0,i?110:90,i?36:40,34,'#8a6a4a');for(let k=0;k<5;k++){const px=x-(i?44:36)+k*(i?22:18);B(px,y,34,10,10,8,'#6b4a3a',{mesh:'cyl'});B(px,y,42,12,12,18+hash(k,i)*14,['#4f9a5a','#5aa864','#3f8a62'][k%3],{mesh:k%2?'sph':'cone'});if(k%2===0)B(px+3,y,58,6,6,6,['#ff8fa3','#ffd36b','#e8c8ff'][k%3],{mesh:'sph',emit:[.1,.06,.08]});}});
  for(let k=0;k<4;k++)E.draw('quad',M4.trs(OX+430+k*22,35,658+19,0,14,7,1,-.6),{tex:label('lbl'+k,96,48,(g,w,h)=>{g.fillStyle='#fbf7ee';g.fillRect(0,0,w,h);g.strokeStyle=INK[0];g.lineWidth=3;g.beginPath();for(let x=10;x<w-10;x+=6)g.lineTo(x,h/2+Math.sin(x*.5+k)*6);g.stroke();}),et:.3});
  E.light(OX+410,90,640,260,[.35,.9,.55]);
  MD('v:box-large',605,723,0,150,.2,{tint:[.72,.6,.5]});MD('v:box-large',595,671,0,150,1.7,{tint:[.72,.6,.5]});MD('v:box-large',597,673,37,140,1.5,{tint:[.62,.5,.42]});MD('n:pot_large',612,610,0,70,0);
  // telescopio en el techo y enredadera en la pared oeste (se puede trepar)
  B(313,573,112,4,4,26,'#8b979f');E.draw('cyl',M4.trs(OX+313,136,573,0,10,40,10,1.1,.6),{tint:C('#e8eef2')});B(313,573,112,18,18,3,'#5b5f6b',{mesh:'cyl'});
  for(let h=4;h<112;h+=9){const sw=Math.sin(h*.3+T*1.2)*2;B(258+sw*.3,622+(h*7)%26,h,5,10,9,h%18?'#3f8a62':'#4f9a5a',{mesh:'sph',cast:false});B(258,648-(h*5)%24,h+4,4,8,8,'#2f6f5c',{mesh:'sph',cast:false});if(h%27<9)B(257,634,h,3,3,3,'#ff8fa3',{mesh:'sph',emit:[.2,.05,.08],cast:false});}
  B(259,635,0,2,26,112,'#2f6f5c',{cast:false});
  }
 // antena
 if(vis(1730,350,300)){[[1686,350,0],[1774,350,0]].forEach(([x,y])=>{MD('f:structure-yellow-tall',x,y,0,1,0,{sx:30,sy:80,sz:88});MD('f:structure-yellow-tall',x,y,80,1,0,{sx:30,sy:80,sz:88});});
  [[1730,306],[1730,394]].forEach(([x,y],i)=>{MD('f:structure-yellow-tall',x,y,0,1,Math.PI/2,{sx:30,sy:80,sz:88});MD('f:structure-yellow-tall',x,y,80,1,Math.PI/2,{sx:30,sy:80,sz:88});});
  B(1730,350,156,110,110,6,'#6d7b84');[[1730,296,110,3],[1730,404,40,3]].forEach(([x,y,w,d])=>B(x,y,162,w,d,20,'#f2b23a'));B(1676,350,162,3,110,20,'#f2b23a');B(1784,350,162,3,110,20,'#f2b23a');
  B(1714,410,0,3,3,164,'#c9d1d6');B(1748,410,0,3,3,164,'#c9d1d6');for(let h=12;h<160;h+=16)B(1731,410,h,34,3,3,'#c9d1d6');
  B(1690,386,162,6,6,90,'#8b979f',{mesh:'cyl'});ledB(1690,386,252,'#e2574c',Math.sin(T*4)>0,10);E.draw('sph',M4.trs(OX+1700,200,370,.8,60,26,60,-.9,0),{tint:C('#e8eef2')});
  B(1762,322,162,28,22,20,'#8a6a4a');if(!S.case.clues.emma){B(1762,322,182,18,13,2,'#fbf7ee',{emit:[.45,.32,.08]});ledB(1762,322,196,'#ffd27a',Math.sin(T*5)>0,6);}E.light(OX+1730,200,350,220,[1,.45,.35]);}
 // camión de arepas
 if(vis(1600,860,300)){B(1590,840,8,220,76,82,'#e8eef2');B(1700,840,8,40,78,64,'#7fd4c8');B(1590,840,90,230,82,6,'#f08a32');[[1510,800],[1510,880],[1670,800],[1670,880]].forEach(([x,y])=>E.draw('cyl',M4.trs(OX+x,16,y,0,30,10,30,Math.PI/2,0),{tint:C('#2b2733')}));
  B(1585,882,40,140,4,40,'#2b2733',{emit:[.25,.15,.05]});E.draw('box',M4.trs(OX+1585,86,880,0,170,4,46,.35,0),{tint:C('#f2b23a')});B(1585,890,28,150,16,6,'#c88a4b');
  E.draw('quad',M4.trs(OX+1585,96,881,0,170,30,1),{tex:label('truckSign',512,96,(g,w,h)=>{g.fillStyle='#24202e';rr(g,0,0,w,h,16);g.fill();txt(g,'AREPAS AL CUADRADO',w/2,h/2+2,40,'#ffd27a','center',700);}),unlit:true,glow:.5});
  E.draw('box',M4.trs(OX+1592,121,884,0,236,1.2,1.2),{tint:C('#2b2733')});for(let i=0;i<9;i++){const x=1480+i*28;B(x,884,118+Math.sin(i)*4,1,1,4,'#2b2733');ledB(x,884,118+Math.sin(i)*4,['#ffd36b','#ff8fa3','#7fe0b0'][i%3],((T*3+i)|0)%3!==0,6);}
  B(1737,905,0,26,14,52,'#4a3a2a',{rx:.12});E.draw('quad',M4.trs(OX+1737,12,913,0,24,34,1,-.12),{tex:label('menuB'+P.a+'_'+P.b,128,180,(g,w,h)=>{g.fillStyle='#1f2a23';g.fillRect(0,0,w,h);g.fillStyle=INK[1];g.font='700 21px "'+FD+'"';['TORRE','fila 0: '+P.b,'+'+P.a+' por fila',P.a+'·x + '+P.b,'¡ricas!'].forEach((t,i)=>g.fillText(t,10,30+i*32));}),et:.4});
  [[1462,1002],[1752,1022]].forEach(([x,y],i)=>{MD('u:tableRound',x,y,0,120,i);MD('u:stoolBar',x+40,y+26,0,70,0);MD('u:stoolBar',x-40,y+22,0,70,0);B(x,y,40,4,4,48,'#8b979f',{mesh:'cyl'});B(x,y,86,86,86,14,i?'#f2b23a':'#e2574c',{mesh:'cone'});});
  E.light(OX+1590,110,920,260,[1,.7,.35]);}
 // campamento (en su claro, fuera de los caminos): carpa, mesa de recepción y fogata
 if(vis(1330,1150,300)){MD('n:tent_detailedOpen',1427,1132,0,110,-Math.PI/2+.5);MD('v:bedroll',1452,1196,0,60,.4);MD('v:barrel',1486,1100,0,52,0);MD('v:box',1376,1180,0,44,.5);
  B(1300,1082,0,80,44,36,'#8a6a4a');B(1300,1082,36,86,50,3,'#a07c55');MD('s:computer-screen',1288,1078,38,40,0);B(1322,1086,38,18,14,2,'#fbf7ee');
  E.draw('quad',M4.trs(OX+1300,24,1104.5,0,60,14,1),{tex:label('recep',256,60,(g,w,h)=>{g.fillStyle='#2b2733';rr(g,0,0,w,h,10);g.fill();txt(g,'RECEPCIÓN',w/2,h/2+2,30,'#ffd27a','center',700);}),unlit:true,glow:.3});
  [[1262,1110],[1342,1052]].forEach(([x,y])=>B(x,y,0,26,26,22,'#6b4a3a',{mesh:'cyl'}));
  const fl=.8+Math.sin(T*13)*.12+Math.sin(T*7.3)*.08;MD('n:campfire_stones',1338,1218,0,72,0);[0,1.1,2.2].forEach(a=>E.draw('box',M4.trs(OX+1338,4,1218,a,40,7,7),{tint:C('#5b3f33')}));
  [[0,30,'#ffb347'],[0,20,'#ffd36b'],[6,16,'#ff7a3c']].forEach(([d,h,c],i)=>B(1338+d,1218,6,16-i*3,16-i*3,h*fl,c,{mesh:'cone',unlit:true,emit:mulc(C(c),.8),alpha:.9,add:true,cast:false,glow:1}));
  [[1290,1240],[1390,1230]].forEach(([x,y],i)=>MD('n:log_large',x,y,0,66,i*.6+.3));
  E.light(OX+1338,40,1218,330*fl,[1,.55,.22]);if(Math.random()<dt*6&&!RM)parts.push({k:'spark',x:1338,y:1218,vx:(Math.random()-.5)*30,vy:-40,life:.9,max:.9,r:2,col:'#ffb347',hb:30});}
 if(vis(755,1015,250)){E.draw('cyl',M4.trs(OX+755,.6,1015,0,240,1,180),{tint:C('#16384a'),emit:[.01,.035,.06]});E.draw('cyl',M4.trs(OX+755,.2,1015,0,252,1,192),{tint:C('#4b4436')});for(let i=0;i<26;i++){const a=i/26*6.283;MD(i%3?'n:stone_smallC':'n:stone_smallE',755+Math.cos(a)*124,1015+Math.sin(a)*94,0,i%2?30:38,a*3,{cast:false});}for(let i=0;i<3;i++){const k=((T*.4+i/3)%1);E.draw('torus',M4.trs(OX+700+i*50,1.2,990+i*30,0,20+k*60,3,20+k*60),{tint:C('#bfe8ff'),alpha:.3*(1-k),add:true,unlit:true,cast:false,order:3});}
  [[700,1060],[800,980],[830,1060]].forEach(([x,y],i)=>MD('n:lily_large',x,y,1.2,60,i*2,{cast:false}));[[640,960],[870,1080],[900,960],[620,1060]].forEach(([x,y],i)=>MD(['n:flower_redA','n:flower_yellowA','n:flower_purpleA','n:grass_large'][i],x,y,0,70,i,{cast:false}));}
 // rover y platillo de Glorp
 if(vis(415,1115,200)){MD('x:rover',415,1115,0,330,Math.PI/2,{sy:.8});MD('x:satelliteDish_detailed',470,1060,0,70,2.2);ledB(415,1115,108,'#7fe0b0',Math.sin(T*5)>0,7);}
 if(vis(500,1295,200)){const hov=Math.sin(T*1.5)*4;B(500,1295,10+hov,120,90,14,'#b9c4cc',{mesh:'cyl'});B(500,1295,22+hov,60,46,40,'#bfe8ff',{mesh:'sph',alpha:.4,emit:[.1,.25,.3],order:4,cast:false});for(let i=0;i<8;i++){const a=i/8*6.283+T;ledB(500+Math.cos(a)*56,1295+Math.sin(a)*42,14+hov,['#7fe0b0','#ff8fa3','#ffd36b'][i%3],true,6);}}
 // farolas, árboles, arbustos, rocas, carteles, luciérnagas
 const LN=lampsNear();LN.forEach(([x,y,d],i)=>{if(!vis(x,y))return;B(x,y,0,6,6,120,'#3b3552',{mesh:'cyl'});B(x,y,118,16,10,4,'#3b3552');B(x,y,109,11,11,9,'#ffe9b0',{mesh:'sph',unlit:true,emit:[1,.85,.5],glow:1});if(i<3)E.light(OX+x,100,y,300,[1,.82,.5]);
  E.draw('cone',M4.trs(OX+x,0,y,0,120,108,120),{tint:C('#ffe9b0'),alpha:.05,add:true,unlit:true,cast:false,order:2});E.draw('cyl',M4.trs(OX+x,.9,y,0,150,.5,150),{tint:C('#ffc070'),alpha:.06,add:true,unlit:true,cast:false,order:2});});
 if(vis(1100,700,120)){B(1100,700,0,96,96,14,'#5b5751',{mesh:'cyl'});B(1100,700,14,70,70,10,'#6e6a63',{mesh:'cyl'});B(1100,700,24,34,34,30,'#4a4f5c');
  const gl=.55+.25*Math.sin(T*2),hv=Math.sin(T*1.3)*3;[.785,-.785,.785+Math.PI,-.785+Math.PI].forEach(a=>E.draw('box',M4.trs(OX+1100,74+hv,700,0,12,30,12,0,a),{tint:C('#b48cff'),emit:[.45*gl,.3*gl,.8*gl],glow:.8}));
  E.draw('torus',M4.trs(OX+1100,58,700,T*.6,46,3,46),{tint:C('#7fe0b0'),unlit:true,alpha:.5,add:true,cast:false,glow:.6,order:3});E.light(OX+1100,90,700,200,[.7,.5,1]);
  E.draw('quad',M4.trs(OX+1100,32,717.5,0,30,14,1),{tex:label('plq',128,60,(g,w,h)=>{g.fillStyle='#2b2733';rr(g,0,0,w,h,8);g.fill();txt(g,'x = ?',w/2,h/2+2,30,'#ffd27a','center',700);}),et:.4});}
 DECO.trees.forEach(([x,y,k,s])=>tree(x,y,k,s));DECO.bushes.forEach(([x,y,s],i)=>{if(vis(x,y))MD(['n:plant_bushLarge','n:plant_bushDetailed','n:plant_bush'][i%3],x,y,0,i%3===2?130*s:90*s,x*.05,{cast:false});});
 DECO.rocks.forEach(([x,y,s],i)=>{if(!vis(x,y))return;MD(['n:stone_largeA','n:stone_largeC','n:stone_largeE'][i%3],x,y,0,62*s,x*.01);MD('n:stone_smallC',x+30*s,y+18*s,0,40*s,y*.02);if(i%2)MD('n:mushroom_redGroup',x-28*s,y+16*s,0,46*s,x);});
 DECO.signs.forEach(([x,y,a,b],i)=>{if(!vis(x,y))return;B(x,y,0,6,6,70,'#5b3f33');E.draw('quad',M4.trs(OX+x,48,y+4,0,84,24,1),{tex:label('sign'+i,256,72,(g,w,h)=>{g.fillStyle='#c88a4b';rr(g,0,0,w,h,10);g.fill();txt(g,a,w/2,22,22,'#2b2733','center',700);txt(g,b,w/2,52,20,'#2b2733','center',700);}),et:.3,noCull:true});});
 DECO.flies.forEach(([x,y,p],i)=>{const fx=x+Math.sin(T*.25+p)*30,fy=y+Math.cos(T*.2+p*2)*24;if(!vis(fx,fy))return;B(fx,fy,20+Math.sin(T*1.3+p)*14,4.5,4.5,4.5,'#ffd84a',{mesh:'sph',unlit:true,add:true,alpha:.4+.5*Math.max(0,Math.sin(T*3+p*5)),emit:[.6,.9,.3],glow:1,cast:false,order:3});});
 // NPCs
 const ib=NPC.ibarra;if(vis(ib.x,ib.y)){MD('c:wheelchair-power',ib.x,ib.y,0,86,Math.PI/2-(ib.vang??ib.ang));drawNPC(ib,dt,ib.talkT>0?(Math.sin(T*.9)>0?'wheelchair-look-left':'wheelchair-look-right'):'wheelchair-sit',true,ib.talkT>0?.6:1);}
 const idleOr=n=>n.talkT>0?'emote-yes':'idle';
 drawNPC(NPC.lia,dt,idleOr(NPC.lia),true,NPC.lia.talkT>0?.55:.8);drawNPC(NPC.bruno,dt,idleOr(NPC.bruno),true,NPC.bruno.talkT>0?.55:.75);
 drawNPC(NPC.dora,dt,idleOr(NPC.dora),true,NPC.dora.talkT>0?.55:.85);
 drawNPC(NPC.glorp,dt,NPC.glorp.joy>0?'jump':(NPC.glorp.talkT>0?'emote-yes':idleOr(NPC.glorp)),true,NPC.glorp.talkT>0?.6:1,{s:80,dz:Math.abs(Math.sin(T*2.4))*5});
 const eb=NPC.escobot;if(vis(eb.x,eb.y)){B(eb.x,eb.y,0,40,40,10,'#f08a32',{mesh:'cyl'});B(eb.x,eb.y,10,30,30,3,'#2b2733',{mesh:'cyl'});for(let k=0;k<3;k++){const a=(eb.spin||0)+k*2.09;B(eb.x+Math.cos(eb.ang)*16+Math.cos(a)*5,eb.y+Math.sin(eb.ang)*16+Math.sin(a)*5,1,10,2,2,'#e8c34a',{ry:-a});}ledB(eb.x-Math.cos(eb.ang)*16,eb.y-Math.sin(eb.ang)*16,8,'#7fe0b0',Math.sin(T*5)>0,5);}
 if(vis(eb.x,eb.y)){const bob=eb.talkT>0?Math.abs(Math.sin(T*9))*5:Math.sin(T*3)*1.2,ca=Math.cos(eb.ang),sa=Math.sin(eb.ang);
  B(eb.x,eb.y,13+bob,36,36,22,'#f08a32',{mesh:'cyl'});B(eb.x,eb.y,35+bob,30,30,22,'#ffd9a8',{mesh:'sph'});B(eb.x+ca*14,eb.y+sa*14,38+bob,4,18,10,'#1b1530',{ry:-eb.ang,emit:[.02,.02,.05]});
  [-1,1].forEach(sd=>{const ex=eb.x+ca*16-sa*sd*4,ey=eb.y+sa*16+ca*sd*4;B(ex,ey,40+bob,3,3,3,'#7fe0b0',{mesh:'sph',unlit:true,emit:[.4,1,.7],glow:1,cast:false});
   const ax=eb.x-sa*sd*20,ay=eb.y+ca*sd*20,sw=Math.sin(T*6+sd)*.5;B(ax,ay,22+bob,4,4,4,'#4a555c',{mesh:'sph'});const hx=ax+ca*14,hy=ay+sa*14;E.draw('box',M4.trs(OX+(ax+hx)/2,22+bob,(ay+hy)/2,-eb.ang,16,3,3,0,sw*.4),{tint:C('#8b979f')});B(hx,hy,4,12,12,3,'#e8c34a',{mesh:'cyl',ry:T*8*sd});});
  B(eb.x,eb.y,57+bob,2,2,10,'#8b979f');ledB(eb.x,eb.y,68+bob,'#f08a32',Math.sin(T*4)>0,5);}
 // matas de pasto cercanas
 if(DECO.tufts)for(const[x,y,s2,ph]of DECO.tufts){if(!vis(x,y,-60))continue;MD('n:grass',x,y,0,34*s2,ph,{cast:false,rx:Math.sin(T*1.4+ph)*.06});}
 drawPi(dt);if(X.mode==='follow'&&active)drawX3(X,dt,false);
 if(active&&mode!=='menu')PL.forEach(p=>drawTech3(p,dt));
 drawFX(4,dt);if(active)drawParts3();}
// Oopi y el marcador de objetivo (en todas las salas)
function drawOopi(ri,dt){if(mode!=='play'||ri!==S.room)return;OX=ri*RS;const t=routeTarget();const a=t&&t[0]===ri?Math.atan2(t[2]-OO.y,t[1]-OO.x):OO.ang;OO.ang=angLerp(OO.ang,a,Math.min(1,dt*3));
 const md=OO.mood>0;MD('f:oopi',OO.x,OO.y,OO.h+(md?Math.abs(Math.sin(T*14))*5:0),52,Math.PI/2-OO.ang+(md?Math.sin(T*18)*.25:0),{emit:md?[.4,.16,0]:OO.say>0?[.05,.25,.12]:[0,0,0]});if(md)E.light(OX+OO.x,OO.h,OO.y,140,[1,.55,.15]);
 const st=OO.tour&&OO.tour.ri===ri&&OO.tour.stop;if(st){const pu=(T*1.2)%1;E.draw('torus',M4.trs(OX+st[0],1.5,st[1],0,40+pu*40,4,30+pu*30),{tint:C('#7fe0b0'),unlit:true,alpha:.8*(1-pu),add:true,cast:false,glow:1,order:3});E.draw('cone',M4.trs(OX+st[0],0,st[1],0,70,OO.h+20,55),{tint:C('#bfffe0'),unlit:true,alpha:.07,add:true,cast:false,order:3,noCull:true});E.light(OX+st[0],60,st[1],160,[.5,1,.7]);}B(OO.x,OO.y,OO.h+28,26,26,1,'#ffffff',{mesh:'cyl',alpha:.25+.1*Math.sin(T*40),add:true,unlit:true,cast:false,order:3});E.light(OX+OO.x,OO.h,OO.y,110,[.3,.9,.5]);
 if(t&&t[0]===ri&&!st){const p=PL[0];if(Math.hypot(p.x-t[1],p.y-t[2])>50||S.room!==4){if(!MKS||Math.hypot(MKS[0]-t[1],MKS[1]-t[2])>400)MKS=[t[1],t[2],t[3]];MKS[0]+=(t[1]-MKS[0])*.12;MKS[1]+=(t[2]-MKS[1])*.12;MKS[2]+=(t[3]-MKS[2])*.12;const h=MKS[2]+Math.sin(T*2)*4;E.draw('box',M4.trs(OX+MKS[0],h,MKS[1],T*2,14,14,14,.6,.6),{tint:C('#2fbf7a'),emit:[.05,.25,.12]});E.draw('cone',M4.trs(OX+MKS[0],h-2,MKS[1],T*2,12,-16,12),{tint:C('#2fbf7a'),emit:[.05,.25,.12],noCull:true});
  E.draw('cyl',M4.trs(OX+t[1],0,t[2],0,6,h,6),{tint:C('#7fe0b0'),unlit:true,alpha:.12,add:true,cast:false,order:3});}}}
const _paintDecal=paintDecal;paintDecal=function(ri){if(ri!==4)_paintDecal(ri);};
const _drawRoom3=drawRoom3;drawRoom3=function(ri,active,dt){if(ri===4)drawExt(active,dt);else{_drawRoom3(ri,active,dt);}if(active)drawOopi(ri,dt);};
function npcPortraits(){const pose=E.newPose();const ids=SUSP.map(s=>[s.id,s.k,['#dbe6ff','#d9f2e0','#ffe6d2'][s.ink]]);ids.forEach(([id,k,bg])=>{E.sample('idle',.2,true,pose);const J=E.joints(pose);E.resize(256,256,1);E.begin();
 E.setEnv({sky:[.85,.82,.95],gnd:[.35,.3,.4],rim:[.5,.45,.9],bg:C(bg),grade:[1,.6,.9],bloom:.2});E.setLight([0.4,-1,-0.8],[.9,.85,.8],[-100,100,-100,100]);E.setCam(0,50,0,.14,105,.5,-.35);E.draw(k,M4.trs(0,0,0,0,86),{joints:J});E.end(0,1);
 const c=document.createElement('canvas');c.width=c.height=128;c.getContext('2d').drawImage(GLC,0,0,256,256,0,0,128,128);NPCIMG[id]=c.toDataURL();});GLC.width=0;fit();}

/* ---------- cámara, luces y entorno del exterior ---------- */
const _camUpdate=camUpdate;camUpdate=function(){const fading=trans&&trans.fade;const showRi=fading?(trans.k<.5?trans.from:trans.to):S.room;
 if(CIN&&S.room===4){const k=clamp(CIN.t/CIN.dur,0,1),u=ease(clamp((k-.22)/.78,0,1));E.setCam(4*RS+1100,0,lerp(330,1150,u),lerp(.62,.66,u),lerp(820,900,u),.52,Math.sin(CIN.t*.4)*.3*(1-u));CAME.x=1100;CAME.y=lerp(330,1150,u);CAME.d=900;return;}
 if(showRi===4&&mode!=='menu'){const ax=PL.reduce((a,p)=>a+p.x,0)/PL.length,ay=PL.reduce((a,p)=>a+p.y,0)/PL.length;const sp=PL.length>1?Math.hypot(PL[0].x-PL[1].x,PL[0].y-PL[1].y):0;
  const k=RM?1:.08;CAME.x=lerp(CAME.x,ax,k);CAME.y=lerp(CAME.y,ay,k);CAME.d=lerp(CAME.d,clamp(790+sp*.55,790,1300),.05);const az=PL.reduce((a,p)=>a+(p.z||0),0)/PL.length;CAME.z=lerp(CAME.z||0,az,.06);const sh=S.shake>0&&!RM?(Math.random()-.5)*S.shake*10:0;
  E.setCam(4*RS+CAME.x+sh,CAME.z*.8+10,CAME.y+40,.64,CAME.d,.52,0);return;}
 if(fading){E.setCam(showRi*RS+480,0,344,.74,965,.52,0);return;}_camUpdate();};
function lightBox(ri){if(ri===4)return[4*RS+CAME.x-760,4*RS+CAME.x+760,CAME.y-700,CAME.y+520];return[ri*RS+0,ri*RS+960,40,600];}
function extEnv(){E.setEnv({sky:C('#4a5a8e'),gnd:C('#1d2a1c'),rim:C('#ffc98a'),bg:C('#0b1022'),grade:[.68,.74,.95],bloom:.6});}
const _render=render;render=function(){if(G3&&!PORT&&mode!=='play'){PORT=1;try{npcPortraits();}catch(e){console.error(e);}}_render();
 if(mode==='play'&&S.room===4&&!trans&&G3&&!S.cine&&!CIN&&!document.querySelector('.ov.on,#dlg.on')){let bk=null,bd=170;for(const k in NPC){const n=NPC[k];const p=nearestP(n.x,n.y);if(!p)continue;const d=Math.hypot(p.x-n.x,p.y-n.y)-(k===TAGK?25:0);if(d<bd){bd=d;bk=k;}}if(bk!==TAGK){TAGK=bk;TAGA=0;}TAGA=Math.min(1,TAGA+.08);for(const k in NPC){if(k!==bk)continue;const n=NPC[k];const s=P3(n.x,n.y,(n.z||0)+(k==='pi'?40:100));if(!s)continue;
  ctx.font=`700 12px "${FD}", system-ui, sans-serif`;const w=Math.max(ctx.measureText(n.n).width,ctx.measureText(n.r).width)+20;ctx.globalAlpha=.92*TAGA;ctx.fillStyle='rgba(14,11,26,.8)';rr(ctx,s[0]-w/2,s[1]-30,w,30,9);ctx.fill();ctx.strokeStyle=n.col;ctx.lineWidth=2;ctx.stroke();
  txt(ctx,n.n,s[0],s[1]-19,12,'#fff','center',700);txt(ctx,n.r,s[0],s[1]-7,9.5,'rgba(255,255,255,.7)','center',700);ctx.globalAlpha=1;}}};

/* ---------- interfaz extra: pista, salto, mesa de análisis, avisos, HUD translúcido ---------- */
(function(){const st=document.createElement('style');st.textContent=`
#hud .card{background:rgba(12,10,24,.5);-webkit-backdrop-filter:blur(7px);backdrop-filter:blur(7px);box-shadow:none;border:1px solid rgba(255,255,255,.1);color:#efeaff}
#hud .tl{left:0;top:0;right:0;max-width:none;pointer-events:none}
#hud .roomchip{display:flex;align-items:baseline;gap:.75em;border:0;border-bottom:1px solid rgba(255,255,255,.08);border-radius:0;padding:.42em 11.5em .48em 1.1em;background:linear-gradient(180deg,rgba(10,8,20,.62),rgba(10,8,20,.34));-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px)}
#hud .roomchip .rn{color:var(--room);font-size:.68em;white-space:nowrap}#hud .roomchip .rt{color:#fff;font-size:.95em;white-space:nowrap}#hud .roomchip .rg{color:rgba(239,234,255,.82);font-size:.84em;margin:0;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#hud .roomchip .rg::before{content:"◆";color:#7fe0b0;margin-right:.45em;font-size:.8em}
#hud .tr{top:.32em;right:.6em;z-index:2}#hud .ib{width:2.2em;height:2.2em;border-radius:10px;background:rgba(255,255,255,.12);box-shadow:none;border:1px solid rgba(255,255,255,.14)}#hud .ib svg *{stroke:#fff}#hud #bPause svg rect{fill:#fff}#hud #bPause svg *{stroke:none}
#hud .pcard{padding:.2em .6em .2em .2em;bottom:1.2%;opacity:.92}#hud .pcard.b{padding:.2em .2em .2em .6em}#hud .pcard .face{width:2.2em;height:2.2em;background:rgba(255,255,255,.14)!important}#hud .pcard .face img{width:2.2em;height:2.2em}
#hud .pcard .ky,#hud .pcard .hold{color:rgba(239,234,255,.7)}#hud .pcard.a .nm{color:#7fe0b0}#hud .pcard.b .nm{color:#8fc8ff}
#hud .bc{bottom:1.2%;gap:.3em}#hud .map{width:8.4em;padding:.2em .35em}#hud .inv{padding:.2em}#hud .slot{width:2.2em;height:2.2em;background:rgba(255,255,255,.06);border:1px dashed rgba(255,255,255,.22)}#hud .slot.has{background:rgba(255,255,255,.9);border:1px solid #fff}
#hud #sub{top:auto;bottom:10.5%;left:50%;max-width:56%;background:rgba(10,8,20,.7);border:1px solid rgba(255,255,255,.12);color:#fff;font-size:1em;padding:.5em 1em;border-radius:12px}
#hud #sub .who{font-size:.7em}
#hud #card{background:rgba(22,18,38,.95);color:#efeaff;border:1px solid rgba(255,255,255,.14)}
:root{--ink:#efeaff;--ink2:#b9b0d6;--card:rgba(24,20,40,.95);--card2:rgba(255,255,255,.09);--line:rgba(255,255,255,.2)}
.card{border:1px solid rgba(255,255,255,.12);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}.btn{color:var(--ink)}.btn.primary{color:#24313a}kbd{color:#24313a}.mb.primary,.mb.primary small{color:#24313a}.mb .ic{background:rgba(255,255,255,.1)}.mb.primary .ic{background:rgba(0,0,0,.1)}
#sub .who{background:rgba(255,255,255,.14)}.slot.has{border-color:#fff}
#hud .slot:not(.has){display:none}#hud .inv:not(:has(.slot.has)){display:none}
#hud.vet .pcard .ky{display:none}
#mMain{background:rgba(14,11,26,.5);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.08);border-radius:22px;padding:1.4em 2em 1.6em!important;box-shadow:0 20px 60px rgba(0,0,0,.35)}
body #menu{background:linear-gradient(90deg,rgba(10,8,20,.55) 0%,rgba(10,8,20,.2) 40%,rgba(10,8,20,0) 60%),linear-gradient(0deg,rgba(10,8,20,.6) 0%,rgba(10,8,20,0) 24%)!important}
.radio .rtxt{min-height:0!important}.rtxt.rfx{animation:rfx .9s steps(1) both}@keyframes rfx{0%{opacity:0}10%{opacity:.7}18%{opacity:.15}30%{opacity:.9}40%{opacity:.4}55%,100%{opacity:1}}
.stage.cine #sub,#stage.cine #sub,.cine #hud #sub{bottom:16%!important}
#hud #sub{max-width:66%;line-height:1.3;font-size:.95em}
body.panelOpen #hud #sub,body.panelOpen #tourCap{display:none}
.banner{background:linear-gradient(90deg,transparent,rgba(10,8,20,.45) 25%,rgba(10,8,20,.45) 75%,transparent)}
#bHint{background:rgba(58,166,90,.55)!important}#bJump{position:absolute;right:3%;bottom:24%;width:4.2em;height:4.2em;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:rgba(12,10,24,.45);color:#fff;font-family:var(--f-disp);font-weight:700;font-size:1em;z-index:3}
#toast{position:absolute;left:50%;top:9%;transform:translate(-50%,-20px);opacity:0;pointer-events:none;background:rgba(12,10,24,.78);border:1px solid rgba(180,140,255,.6);border-radius:12px;padding:.5em 1em;text-align:center;color:#fff;font-weight:700;z-index:4}
#toast b{display:block;font-family:var(--f-disp);color:#c9b2ff;font-size:.75em;letter-spacing:.12em;text-transform:uppercase}#toast small{display:block;color:rgba(255,255,255,.7);font-size:.75em}
#toast.go{animation:toastIn 4.2s ease both}@keyframes toastIn{0%{opacity:0;transform:translate(-50%,-20px)}8%,85%{opacity:1;transform:translate(-50%,0)}100%{opacity:0;transform:translate(-50%,-10px)}}
#tourCap{position:absolute;left:50%;bottom:21%;transform:translateX(-50%);background:rgba(12,10,24,.78);border:1px solid rgba(127,224,176,.55);border-radius:12px;padding:.45em .9em;color:#fff;font-weight:700;font-size:.95em;max-width:60%;text-align:center;z-index:4;pointer-events:none}
#tourCap b{color:#7fe0b0;font-family:var(--f-disp);margin-right:.4em}#tourCap small{display:block;color:rgba(255,255,255,.55);font-size:.72em;margin-top:.15em}
#anUI{position:absolute;inset:0;display:grid;place-items:center;background:rgba(10,8,20,.72);z-index:6}#anUI[hidden]{display:none}
#anUI .cp{background:#fbf7ee;border-radius:18px;padding:1em 1.2em;width:min(50em,94%);max-height:94%;overflow:auto;box-shadow:0 10px 0 rgba(0,0,0,.3);color:#24313a}
#anUI h2{font-family:var(--f-disp);margin:0;font-size:1.35em}#anUI .q{margin:.15em 0 .6em;color:#56656f;font-weight:700;font-size:.92em}
#anUI .lbl{font-family:var(--f-disp);font-size:.78em;letter-spacing:.08em;text-transform:uppercase;color:#8d6ad8;margin:.5em 0 .3em}
#anCols{display:grid;grid-template-columns:1fr 1fr;gap:.7em}.acol{border:3px solid #e2dccd;border-radius:14px;padding:.45em;background:#fff}.acol.on{border-color:#f2b23a}
.acol h3{margin:0 0 .3em;display:flex;align-items:center;gap:.45em;font-family:var(--f-disp);font-size:1em}.acol h3 img{width:2.1em;height:2.1em;border-radius:50%;background:#e7def8}
.astep{display:flex;gap:.5em;align-items:center;width:100%;border:2px solid transparent;background:#f6f1e6;border-radius:10px;padding:.28em .5em;margin:.18em 0;font:inherit;color:inherit;cursor:pointer;text-align:left}
.astep:hover{border-color:#d9cfb8}.astep.on{border-color:#e2574c;background:#ffe9e5}.astep .n{font-size:.72em;color:#56656f;font-weight:700;min-width:3.6em}.astep .eq{font-family:var(--f-disp);font-weight:700;font-size:1.08em}
#anWhy{display:grid;grid-template-columns:1fr 1fr;gap:.4em}.awhy{border:2px solid #e2dccd;background:#fff;border-radius:10px;padding:.4em .6em;font:inherit;color:inherit;cursor:pointer;text-align:left;font-weight:700;font-size:.88em}.awhy.on{border-color:#f2b23a;box-shadow:0 0 0 3px rgba(242,178,58,.3)}
#anFb{min-height:2.4em;margin:.6em 0 .2em;font-weight:700}#anFb.bad{color:#c0392b}#anFb.ok{color:#2e7d4f}
#anUI .row{display:flex;gap:.6em;justify-content:flex-end;flex-wrap:wrap}
body #anUI .cp{background:rgba(24,20,40,.97);color:#efeaff;border:1px solid rgba(255,255,255,.14)}body #anUI .q,body .astep .n{color:#b9b0d6}body .acol,body .awhy{background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.16)}body .astep{background:rgba(255,255,255,.07)}body .astep:hover{border-color:rgba(255,255,255,.3)}body .astep.on{background:rgba(226,87,76,.22)}body #anUI .lbl{color:#c9b2ff}body .acol h3 img{background:rgba(255,255,255,.15)}
@media (max-width:640px){#anCols,#anWhy{grid-template-columns:1fr}#hud .roomchip .rg{display:none}}`;document.head.appendChild(st);
 const stg=$('stage');stg.insertAdjacentHTML('beforeend',`<div id="toast" aria-live="polite"></div><div id="tourCap" hidden aria-live="polite"></div><button id="bJump" class="pe" hidden aria-label="Saltar">Saltar</button>
 <div id="anUI" hidden role="dialog" aria-label="Mesa de análisis"><div class="cp"><h2>Mesa de análisis</h2><p class="q" id="anQ"></p>
 <div class="lbl">1 · Toquen el primer paso con error</div><div id="anCols"></div><div class="lbl">2 · ¿Por qué ese paso está mal?</div><div id="anWhy"></div><p id="anFb" aria-live="polite"></p>
 <div class="row"><button class="btn" id="anX">Cerrar</button><button class="btn primary" id="anGo">Comprobar</button></div></div></div>`);
 $('bLog').insertAdjacentHTML('beforebegin',`<button class="ib pe" id="bHint" aria-label="Pedir pista a Oopi" title="Pista (H)"><svg viewBox="0 0 24 24" fill="none" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M9.5 9.5a2.6 2.6 0 1 1 3.4 2.5c-.6.2-.9.7-.9 1.3v.4M12 17h.01"/></svg></button>`);
 $('bHint').onclick=()=>{auInit();if(mode==='play')giveHint();};
 $('bJump').addEventListener('pointerdown',e=>{e.preventDefault();auInit();doJump(PL[S.tapP]||PL[0]);});
 addEventListener('keydown',e=>{if(!$('anUI').hidden){if(e.key==='Escape'){closeAn();e.preventDefault();e.stopImmediatePropagation();}return;}
  if(mode!=='play'||!$('pause').hidden||!$('ending').hidden)return;const k=e.key.toLowerCase();if(k==='h'&&!e.repeat){giveHint();return;}
  if(e.repeat)return;if(k===' '&&!PL.some(p=>p.dial&&(solo||p.i===0))){e.preventDefault();e.stopImmediatePropagation();doJump(PL[0]);return;}
  if((k==='0'||k==='control')&&!solo&&PL[1]&&!PL[1].dial){e.preventDefault();doJump(PL[1]);}},true);
 cv.addEventListener('pointerdown',e=>{if(mode!=='play'||!G3||trans)return;const[sx,sy]=toScreen(e);const s=P3(OO.x,OO.y,OO.h+10);if(s&&Math.hypot(sx-s[0],sy-s[1])<30){e.stopImmediatePropagation();auInit();giveHint();}},true);
 setInterval(()=>{const j=$('bJump');if(j)j.hidden=!(mode==='play'&&touchUsed&&S.room===4);},400);})();
const _openLog=openLog;openLog=function(){_openLog();ensureCase();const C=S.case;const it=[['Martina',resM(),'martina'],['Emma',resE(),'emma']].map(([n,v,k])=>`<li><b>${n}</b>: ${C.clues[k]?'obtuvo x = '+nf(v):'resultado desconocido'}</li>`).join('');
 $('logBody').insertAdjacentHTML('afterbegin',`<div style="background:#efe8ff;border-radius:12px;padding:.6em .9em;margin-bottom:.8em"><b>Caso X · pistas ${nClues()}/4</b>${C.clues.caso?`<p style="margin:.3em 0">Ecuación del seguro: <b>${eqT()}</b></p>`:''}<ul style="margin:.3em 0 0;padding-left:1.2em">${it}</ul>${C.solved?`<p style="margin:.4em 0 0;color:#2e7d4f;font-weight:700">Resuelto: la hoja de ${TECH[P.bad]} tiene el error en el paso 2 (juntó ${P.a}x y ${P.b}).</p>`:''}</div>`);
 $('logBody').innerHTML=$('logBody').innerHTML.replace(/Sala 5 ·/g,'Exterior ·');};
