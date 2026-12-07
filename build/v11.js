/* ================= v11: problemas aleatorios, Actividad 6.2 en la cámara de rescate, recorridos guiados de Oopi ================= */
// Cada partida sortea sus números: así cada equipo tiene ecuaciones distintas y no sirve copiar al vecino.
function rollP(){const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const p={};let ok=false;
 for(let k=0;k<800&&!ok;k++){p.a=R(3,6);p.b=R(5,14);p.x=R(24,95);p.T=p.a*p.x+p.b;const g=p.a+p.b;ok=p.T%g!==0&&(p.T*100)%g===0&&p.T<=600;}
 if(!ok){p.a=3;p.b=9;p.x=82;p.T=255;}p.w=p.T/(p.a+p.b);
 p.q=R(2,9);p.Tq=p.a*p.q+p.b;
 p.b1=R(5,15);p.x1=R(6,19);p.c1=p.x1+p.b1;
 do{p.a2=R(2,5);p.x2=R(3,9);p.b2=R(2,9);p.c2=p.a2*p.x2-p.b2;}while(p.c2<4);
 do{p.a3=R(2,3);p.x3=R(3,6);p.b3=R(4,9);}while(p.x3===p.a3);p.c3=p.a3*p.x3+p.b3;
 p.bad=R(0,1);
 p.ah=R(2,4);p.xh=R(3,9);p.bh=R(2,9);p.ch=p.ah*p.xh+p.bh;
 p.ag=R(2,5);p.xg=R(3,9);p.bg=R(2,9);p.cg=p.ag*p.xg+p.bg;
 const o=[0,1,2,3];for(let i=3;i>0;i--){const j=R(0,i);[o[i],o[j]]=[o[j],o[i]];}p.whyO=o;
 P=p;return p;}
const PANX=[365,608],PANW=232,PANH=96,DESK={x:236,y:432,w:200,h:70};
function resol(){const a=P.a,b=P.b,Tt=P.T,g=a+b;
 const ok=[`${Tt} = ${a}·x + ${b}`,`${Tt} − ${b} = ${a}·x`,`${Tt-b} = ${a}·x`,`${Tt-b} : ${a} = ${a}·x : ${a}`,`${P.x} = x`];
 const bad=[`${Tt} = ${a}·x + ${b}`,`${Tt} = ${g}·x`,`${Tt} : ${g} = ${g}·x : ${g}`,`${nf(P.w)} = x`];
 return P.bad===0?[bad,ok]:[ok,bad];}
function setWords(){const a=P.a,b=P.b;WORDS.splice(0,WORDS.length,`Restamos ${b}`,`Sumamos ${b}`,'a ambos miembros','solo al miembro derecho',`para cancelar el + ${b}`,`para juntar ${a}x + ${b} en ${a+b}x`,'y así la igualdad se conserva','y así la igualdad cambia');}
function applyP(){setWords();
 S.r2.bench=mkBench({a:1,b:P.b1},{a:0,b:P.c1},P.x1);
 S.r3.L={a:P.a3,b:P.b3};S.r3.R={a:0,b:P.c3};S.r3.snap={L:{...S.r3.L},R:{...S.r3.R}};S.r3.tools={};
 Object.assign(S.r4,{rev:[0,0],revK:[[],[]],revWho:0,an:{who:-1,step:-1,why:-1}});S.r1.quiz=0;
 for(let i=ITEMS.length-1;i>=0;i--)if(ITEMS[i].kind==='cyl')ITEMS.splice(i,1);
 const vals=[P.x3,P.a3*P.x3,P.a3,P.x3+P.a3];for(let i=0;i<vals.length;i++)while(vals.indexOf(vals[i])<i||vals[i]<1)vals[i]++;
 vals.sort(()=>Math.random()-.5).forEach((v,i)=>ITEMS.push(mkItem('cyl','c'+v,'Cilindro '+v,2,822+(i%2)*40,170+((i/2)|0)*28,{val:v})));
 INV.registro.d=`Registro de X: guarda las dos resoluciones (Martina y Emma) de ${eqT()} y la que usó X. Se reproduce en el proyector de la cámara de rescate.`;
 INV.extractor.d='Herramienta de restar: cada golpe sobre un platillo de la balanza quita 1 cubo. Hay que hacer lo mismo en el otro platillo.';
 INV.repartidor.d='Herramienta de dividir: parte un platillo en grupos iguales y deja uno. Hay que repartir igual en el otro platillo.';}
XLOGS.splice(0,3,['Bip. Registro de X, unidad de mantenimiento.','El seguro de la cámara de rescate pide una posición: la x de la ecuación de este archivo.','Martina y Emma me dejaron sus resoluciones. ¡Qué bien! No tendré que pensar.'],
 ['Bip-bop. El motor del taller guarda el extractor y el repartidor, pero está atascado.','«Lo que haces en un miembro, hazlo en el otro»… eso decía Emma.','Las dos hojas dan resultados distintos. Usaré la que termina más rápido.'],
 ['Bip… La balanza se inclina cuando cambio un solo platillo.','¿Comprobar el resultado? Eso es perder el tiempo. Voy directo.','A la cámara de rescate.']);
BARKS.splice(0,4,[[0,'Mira: huellas de X. Todavía brillan.']],[[1,'El motor está atascado… y guarda herramientas.']],[[0,'Una balanza gigante.']],[[1,'¡Ahí está X, dentro de la cápsula!']]);

/* ---------- bocadillos con enfriamiento (no repetir ni saturar) ---------- */
const _say=say;say=function(p,text,sec){if(!p)return;if(p.bubble&&p.bubble.text===text)return;if(p.sayT&&T-p.sayT<2.2&&p.bubble)return;p.sayT=T;_say(p,text,sec);};

/* ---------- objetos de las salas ---------- */
const _buildObjs=buildObjs;buildObjs=function(){_buildObjs();
 const sc=OBJ[0].find(o=>o.id==='scanner');sc.verb=()=>S.r1.done&&(S.r1.quiz||0)<2?'Responder la prueba':'Leer el escáner';sc.use=p=>scannerUse(p);
 const pil=OBJ[2].find(o=>o.id==='pillar');pil.use=()=>sub('Balanza',S.r3.solved?`x = ${P.x3}: una cápsula equilibra ${P.x3} cubos.`:balanceText(),4,ROOMCOL[2]);
 const hE=OBJ[2].find(o=>o.id==='hookE'),hR=OBJ[2].find(o=>o.id==='hookR'),pl3=OBJ[2].find(o=>o.id==='placa3');hE.x=292;hR.x=348;pl3.x=128;
 const o4={kind:'r4'};
 OBJ[3]=[
  O('proj',96,58,168,90,{verb:()=>!S.inv.includes('registro')||S.r4.playing?null:S.r4.played?'Repetir el registro':'Activar el proyector',use:p=>projUse(p)}),
  O('desk',DESK.x,DESK.y,DESK.w,DESK.h,{verb:()=>S.r4.errFound?'Ver el análisis':S.r4.played?'Analizar las resoluciones':S.inv.includes('registro')?'Mesa de análisis':null,use:p=>{if(!S.r4.played){sub('Mesa de análisis',S.r4.playing?'Esperen a que el proyector muestre las dos resoluciones completas.':'Primero activen el proyector para ver las dos resoluciones.',4,ROOMCOL[3]);return;}p.actT=.4;openAn();}}),
  O('bench4',150,462,250,64,{verb:()=>'Mirar banco de reconstrucción',use:()=>S.r4.bench?benchLook(S.r4.bench,'Banco'):sub('Banco de reconstrucción','Sin energía. Primero encuentren el error en la mesa de análisis.',4,ROOMCOL[3])}),
  O('st4L',88,462,50,64,{verb:()=>S.r4.bench&&!S.r4.lock1?'Operar miembro izquierdo':null,use:p=>stationUse(p,'L',S.r4.bench,o4)}),
  O('st4R',410,462,50,64,{verb:()=>S.r4.bench&&!S.r4.lock1?'Operar miembro derecho':null,use:p=>stationUse(p,'R',S.r4.bench,o4)}),
  O('lev4',470,488,28,28,{verb:()=>S.r4.bench&&!S.r4.lock1&&S.r4.bench.hist.length?'Palanca de retorno':null,use:p=>benchUndo(S.r4.bench,p,'lev4')}),
  O('capsule',720,130,184,284,{verb:()=>'Mirar cápsula',use:()=>sub('Cápsula',S.r4.lock1?(S.r4.lock2?'¡Abierta!':'Falta el segundo seguro: comprobar el valor y justificar la corrección.'):'Dos seguros la sellan. El primero cede cuando reconstruyan la resolución correcta en el banco.',4.5,ROOMCOL[3])}),
  O('dial',672,296,36,46,{verb:()=>S.r4.lock1&&!S.r4.checked?'Girar dial del seguro':null,use:p=>capDialUse(p)}),
  O('console',540,470,170,60,{verb:()=>!S.r4.lock1?'Leer consola':S.r4.justified?'Leer consola':'Armar justificación',use:p=>consoleUse(p)}),
  O('plant',60,100,0,0,{solid:false,floor:true,draw:()=>{}})];
 solidCache={};};

/* ---------- Sala 1: etiquetas, abrazaderas y prueba de lectura ---------- */
function r1Place(p,k){const r=S.r1,it=p.hold;if(!it)return;const isRail=k[0]==='m';const a=P.a,b=P.b;
 const reject=msg=>{r.bad=1;S.errors++;SFX.err();emote(p,'?');r.disp='✕ REVISA LA PISTA';sub('Escáner',msg,4.6,ROOMCOL[0]);throwBack(p,it,k);};
 if(it.kind==='tag'&&isRail)return reject('Las etiquetas van sobre los símbolos, no en los rieles.');
 if(it.kind==='clamp'&&!isRail)return reject('Las abrazaderas van en los rieles, sobre los miembros.');
 if(it.kind==='tag'){if(k==='n3x')return reject(it.t==='coef'?`¿Qué número multiplica a x? Va solo sobre el ${a}.`:it.t==='inc'?`La incógnita es solo la letra; ${a}x es un término completo.`:'Un término independiente no lleva x.');
  if(!ZOK[it.t].includes(k))return reject(it.t==='coef'?`El coeficiente es el número que multiplica a x: el ${a}.`:it.t==='inc'?'La incógnita es la letra cuyo valor buscamos.':k==='n3'?`El ${a} multiplica a la x: es el coeficiente. Un término independiente va solo.`:'Un término independiente es un número solo, sin x.');}
 if(it.kind==='clamp'){if(!['n3','nx','n9','n255'].every(z=>r.slots[z]))return reject('Primero las cuatro etiquetas. Luego las abrazaderas.');
  if(k==='m3x'||k==='m9')return reject(k==='m3x'?`Un miembro es todo lo que está a un lado del =. ¿Y el + ${b}?`:`El ${b} solo es un término. El miembro llega hasta el signo =.`);}
 placeIn(p,it,k,zoneCenter(0,'z'+k));r.bad=0;r.pulse[k]=1;SFX.place();sparks(it.x,it.y,10,ROOMCOL[0]);punch(.03);
 r.disp=scannerDisp();sub('Escáner',it.kind==='tag'?`«${it.label}» reconocida. Lector encendido.`:k==='mL'?`Miembro izquierdo sujeto: ${fmtLin(a,b)}.`:`Miembro derecho sujeto: ${P.T}.`,3,ROOMCOL[0]);
 if(['n3','nx','n9','n255','mL','mR'].every(z=>r.slots[z]))r1Done();}
function r1Done(){const r=S.r1;r.done=true;r.quiz=0;r.disp='PRUEBA 1/2';ITEMS.filter(i=>i.room===0&&i.slot).forEach(i=>i.locked=true);SFX.scanner();S.shake=.4;punch(.06);
 later(.2,()=>sub('Escáner',`Ecuación leída: ${fmtLin(P.a,P.b)} = ${P.T}. Para abrir la puerta, una prueba de lectura en el escáner: ¿cuánto vale ${fmtLin(P.a,P.b)} si x = ${P.q}?`,6.5,ROOMCOL[0]));
 later(1,()=>{addInv('lectores');addLog('lectura','Lectura del escáner',`Miembro izquierdo: ${fmtLin(P.a,P.b)} (coeficiente ${P.a}, incógnita x, término independiente ${P.b}). Miembro derecho: ${P.T}.`);confetti(480,200,24);});}
function scannerUse(p){const r=S.r1;if(!r.done){sub('Escáner',scannerHint(),4.5,ROOMCOL[0]);return;}
 if((r.quiz||0)>=2){sub('Escáner',`Lectura guardada: miembro izquierdo ${fmtLin(P.a,P.b)} · miembro derecho ${P.T}. Si x = ${P.q}, vale ${P.Tq}; si x = 0, vale ${P.b}.`,5,ROOMCOL[0]);return;}
 const xv=r.quiz===0?P.q:0,ans=P.a*xv+P.b;
 openDial(p,{kind:'num',big:true,title:`Prueba ${r.quiz+1}/2 · si x = ${xv}`,n:r.quizN||0,min:0,max:400,preview:(op,n)=>`${P.a}·${xv} + ${P.b} = ${n} ?`,ok:(op,n)=>{r.quizN=n;
  if(n===ans){r.quiz++;r.quizN=0;SFX.ok();emote(p,'ok');punch(.04);
   if(r.quiz===1){r.disp='PRUEBA 2/2';sub('Escáner',`¡Correcto! ${P.a}·${xv} + ${P.b} = ${P.a*xv} + ${P.b} = ${ans}. Última pregunta: ¿y si x = 0?`,5.5,ROOMCOL[0]);}
   else{r.disp='CALIBRADO';sub('Escáner',`¡Exacto! Con x = 0 solo queda el término independiente: ${P.b}. Es el valor de partida. Puerta abierta.`,6,ROOMCOL[0]);addLog('prueba','Prueba de lectura',`Si x = ${P.q}: ${P.a}·${P.q} + ${P.b} = ${P.Tq}. Si x = 0: queda ${P.b}, el término independiente.`);later(1,()=>{openDoor(0);say(PLi(1),'¡La puerta! Sigamos las huellas.');});}}
  else{S.errors++;SFX.err();emote(p,'?');const m=n===P.a*xv&&xv?`Calcularon ${P.a}·${xv} = ${n}, pero falta sumar el ${P.b}.`:n===P.a+xv+P.b?`${P.a}·${xv} significa ${P.a} por ${xv}, no ${P.a} + ${xv}.`:xv===0&&n===P.a+P.b?`Si x = 0, entonces ${P.a}·0 = 0. ¿Qué queda?`:xv===0&&n===0?`${P.a}·0 = 0, pero el + ${P.b} sigue ahí.`:`${n} no es. Primero ${P.a}·${xv}; después súmenle ${P.b}.`;sub('Escáner',m,5,ROOMCOL[0]);}}});}

/* ---------- bancos (Sala 2 y reconstrucción) ---------- */
function stationUse(p,side,B,cfg){if(!B)return;openDial(p,{kind:'op',title:'Miembro '+(side==='L'?'izquierdo':'derecho'),op:0,n:1,min:1,max:20,preview:(op,n)=>prevSide(fmtLin(B[side].a,B[side].b),op,n),ok:(op,n)=>benchApply(p,B,side,op,n,cfg)});}
function benchApply(p,B,side,op,n,cfg){const room=cfg.kind==='r2'?1:3;const who=room===1?'Banco de pruebas':'Banco de reconstrucción',col=ROOMCOL[room];
 const ns=opApply(B[side],op,n);if(!ns){SFX.err();emote(p,'?');sub(who,`Al dividir entre ${n} quedarían piezas partidas. Prueba otra operación.`,4,col);return;}
 if(B.pending){const pe=B.pending;
  if(pe.side===side){SFX.err();emote(p,'?');sub(who,`Este miembro ya cambió (${opSym(pe.op)}${pe.n}). Ahora le toca al otro miembro.`,4,col);return;}
  if(pe.op!==op||pe.n!==n){SFX.err();S.errors++;emote(p,'?');jam(room);sub(who,`El otro miembro recibió ${opSym(pe.op)}${pe.n}. Para conservar la igualdad, este necesita lo mismo.`,4.5,col);return;}
  B[side]=ns;B.pending=null;piston(room,side);const prev=B.hist[B.hist.length-1];
  const rec={from:fmtLin(prev.L.a,prev.L.b)+' = '+fmtLin(prev.R.a,prev.R.b),op,n,to:fmtLin(B.L.a,B.L.b)+' = '+fmtLin(B.R.a,B.R.b)};
  if(cfg.kind==='r4'&&B.log.length===0&&!(op==='sub'&&n===P.b)){later(.5,()=>{const h=B.hist.pop();B.L=h.L;B.R=h.R;B.pending=null;B.log=h.log;SFX.err();sub(who,`${OPS.find(o=>o[0]===op)[2]} ${n} conserva la igualdad, pero no sigue la resolución correcta. Primero hay que quitar el + ${P.b} de los dos miembros.`,5.5,col);});SFX.creak();return;}
  B.log.push(rec);SFX.ok();emote(p,'ok');punch(.03);
  if(B.L.a===1&&B.L.b===0&&B.R.a===0){benchSolved(room,B);return;}
  sub(who,iso(B)<iso(prev)?`¡Igualdad conservada! ${rec.to}. La x quedó más sola.`:`La igualdad se conserva (${rec.to}), pero la x no quedó más sola. ¿Qué deshace lo que la acompaña?`,4.5,col);return;}
 B.hist.push(JSON.parse(JSON.stringify({L:B.L,R:B.R,log:B.log})));B[side]=ns;B.pending={side,op,n};piston(room,side);SFX.creak();jam(room,.5);
 sub(who,`Solo cambió el miembro ${side==='L'?'izquierdo':'derecho'} (${opSym(op)}${n}): la igualdad se rompió. ¿Qué necesita el otro miembro?`,5,col);
 const o=other(p);if(o&&!o.dial)say(o,side==='L'?'¡Me toca el derecho!':'¡Me toca el izquierdo!',2.2);else if(!o)later(.6,()=>say(p,side==='L'?'Ahora, la estación derecha.':'Ahora, la estación izquierda.',2.4));}
function benchSolved(room,B){SFX.big();S.shake=.4;punch(.06);
 if(room===1){const r=S.r2;sub('Banco de pruebas',`Calibración lograda: x = ${B.R.b}. ¡Sale una pieza del motor!`,4,ROOMCOL[1]);confetti(480,260,18);
  const it=mkItem('gear','gear'+r.cal,r.cal===0?'Pieza A':'Pieza B',1,480,300);spawnPop(it,r.cal?430:540,376);r.cal++;r.wait=true;
  if(r.cal<2)later(1.8,()=>{r.wait=false;r.bench=mkBench({a:P.a2,b:-P.b2},{a:0,b:P.c2},P.x2);sub('Banco de pruebas',`Segunda calibración: ${fmtLin(P.a2,-P.b2)} = ${P.c2}. Ahora son dos pasos: primero el −${P.b2}, después el ${P.a2} que multiplica.`,5.5,ROOMCOL[1]);});
  addLog('cal'+r.cal,'Calibración '+r.cal,B.log.map(l=>l.from+' → '+l.to).join(' · '));}
 else{const r=S.r4;r.lock1=true;SFX.lock();sparks(760,280,16,ROOMCOL[3]);confetti(300,450,16);addLog('corregido','Resolución correcta',`${P.T} = ${P.a}x + ${P.b} → ${P.T} − ${P.b} = ${P.a}x → ${P.T-P.b} = ${P.a}x → ${P.T-P.b} : ${P.a} = x → x = ${P.x}.`);
  sub('Banco de reconstrucción',`Resolución correcta: ${fmtLin(P.a,P.b)} = ${P.T} → ${P.a}x = ${P.T-P.b} → x = ${P.x}. ¡El primer seguro cede!`,5.5,ROOMCOL[3]);later(1.2,()=>say(PL[0],'Ahora: comprobar en el dial y justificar en la consola.',3.5));}}

/* ---------- Sala 3: balanza, herramientas y lector ---------- */
function afterBal(p,side){const r=S.r3;const bal=wgt(r.L)===wgt(r.R);r.tilt=clamp((wgt(r.R)-wgt(r.L))*1.1,-15,15);
 if(bal){r.snap=JSON.parse(JSON.stringify({L:r.L,R:r.R}));r.count={L:0,R:0};SFX.ok();if(r.warn){sub('Balanza',`Equilibrio recuperado: ${fmtLin(r.L.a,r.L.b)} = ${fmtLin(r.R.a,r.R.b)}. Lo mismo en los dos platillos.`,4,ROOMCOL[2]);r.warn=false;emote(p,'ok');}
  if(r.L.a===1&&r.L.b===0&&r.R.a===0){r.solved=true;SFX.big();S.shake=.4;punch(.06);confetti(480,280,22);sub('Balanza',`x = ${P.x3}. Una cápsula equilibra ${P.x3} cubos. El lector de comprobación tiene energía.`,5,ROOMCOL[2]);addLog('valor','Balanza',`${fmtLin(P.a3,P.b3)} = ${P.c3} → ${P.a3}x = ${P.c3-P.b3} → x = ${P.x3} (un grupo de cada lado).`);later(.6,()=>say(PLi(1),`¡x vale ${P.x3}! Al lector.`,2.6));later(2.2,()=>oopiSay(`Ahora tomen el cilindro con el valor ${P.x3} de la bandeja de valores y llévenlo al lector para comprobar.`,5.5,false,true));}}
 else if(!r.warn){r.warn=true;S.shake=Math.max(S.shake,.25);SFX.creak();sub('Balanza','La balanza se inclinó. ¿Qué debe ocurrir en el otro platillo para conservar el equilibrio?',5,ROOMCOL[2]);const o=other(p);say(o||p,o?'¡Se inclina! Hagamos lo mismo del otro lado.':'Se inclinó... falta el otro platillo.',2.6);}}
function lectorUse(p){const r=S.r3,A=P.a3,Bb=P.b3,Cc=P.c3;if(!p.hold||p.hold.kind!=='cyl'){sub('Lector',!r.solved?'Sin energía. Se activa cuando la balanza muestre el valor de x.':r.checked?`Comprobado: ${A}(${P.x3}) + ${Bb} = ${Cc}.`:`Traigan un cilindro de la bandeja de valores: el lector reemplaza la x en ${fmtLin(A,Bb)} = ${Cc}.`,4.5,ROOMCOL[2]);return;}
 if(!r.solved){SFX.err();sub('Lector','Sin energía. Primero obtengan el valor de x en la balanza.',4,ROOMCOL[2]);return;}
 if(r.lect&&r.lect.run)return;const it=p.hold;p.hold=null;it.carrier=null;it.x=810;it.y=430;it.slot='lector';r.lect={v:it.val,step:0,run:true,it};SFX.glass();hudDirty=true;
 const st=RM?.2:.8;later(st,()=>{r.lect.step=1;SFX.beep();});later(st*2,()=>{r.lect.step=2;SFX.beep();});
 later(st*3,()=>{r.lect.step=3;r.lect.run=false;if(A*it.val+Bb===Cc){r.checked=true;SFX.big();punch(.05);confetti(810,380,18);sub('Lector',`${A}(${it.val}) + ${Bb} = ${Cc}: los dos miembros coinciden. Se libera el registro de X.`,5,ROOMCOL[2]);it.locked=true;
   later(.8,()=>{addInv('registro');addLog('registro','Registro de X',INV.registro.d);});later(1.4,()=>{openDoor(2);say(PL[0],'¡Tenemos el registro de X!',2.6);});}
  else{SFX.err();S.errors++;const v=A*it.val+Bb;sub('Lector',`${A}(${it.val}) + ${Bb} = ${v} ≠ ${Cc}. ${it.val===A*P.x3?`Ojo: ${it.val} es lo que vale ${A}x, no x.`:it.val===A?`${A} es el coeficiente, no el valor de x.`:'Ese valor no conserva la igualdad.'}`,5,ROOMCOL[2]);later(1.2,()=>{it.slot=null;it.anim={fx:810,fy:430,tx:760,ty:500,t:0,d:.45,hz:30};r.lect=null;SFX.drop();});}});}
const _hookUse=hookUse;hookUse=function(p,t){_hookUse(p,t);const r=S.r3;r.tools=r.tools||{};if(p.hold&&p.hold.kind==='tool'&&!r.tools[t]){r.tools[t]=1;
 oopiSay(t==='ext'?`¡Extractor en mano! Úsenlo sobre un platillo: quita 1 cubo por golpe. Después, lo mismo en el otro platillo.`:`¡Repartidor en mano! Úsenlo sobre un platillo y elijan en cuántos grupos iguales partirlo: se queda un grupo. Igual en el otro.`,6,false,true);}};
const _pick=pick;pick=function(p,it){_pick(p,it);if(it.kind==='cyl'&&S.room===2&&p.hold===it){const r=S.r3;r.cylTip=r.cylTip||0;if(!r.solved){if(!r.cylNo){r.cylNo=1;oopiSay('Ese es un cilindro de valor. Primero hallen x en la balanza: el lector todavía no tiene energía.',5,false,true);}}
 else if(r.cylTip<1){r.cylTip++;oopiSay(`Cilindro ${it.val}: el lector va a calcular ${P.a3}(${it.val}) + ${P.b3}. Si da ${P.c3}, ese es el valor de x.`,5.5,false,true);}}};

/* ---------- Sala 4: Actividad 6.2 — dos resoluciones, una con error ---------- */
function projUse(p){const r=S.r4;if(r.playing)return;r.tok++;const tok=r.tok,fast=r.played;r.playing=true;r.played=false;r.rev=[0,0];r.revK=[[],[]];
 const RES=resol(),step=fast?.8:1.5;let t=0;const ev=[];const say4=(who,txt,d)=>{ev.push([t,()=>sayQ([{who,text:txt,sec:d-.1,col:ROOMCOL[3]}])]);t+=d;};
 say4('X',`Bip. Para abrir el seguro necesitaba la posición x que cumple ${eqT()}.`,fast?3:4.5);
 say4('X','Martina y Emma me dejaron sus resoluciones. Primero, la de Martina…',fast?2.4:3.4);
 RES[0].forEach((l,k)=>{ev.push([t,()=>{r.revWho=0;r.rev[0]=k+1;r.revK[0][k]=0;SFX.laser();}]);t+=step;});
 say4('X','Ahora, la de Emma…',fast?1.8:2.6);
 RES[1].forEach((l,k)=>{ev.push([t,()=>{r.revWho=1;r.rev[1]=k+1;r.revK[1][k]=0;SFX.laser();}]);t+=step;});
 say4('X',`Dos resultados distintos: ${nf(resM())} y ${nf(resE())}. Elegí la hoja más corta, la de ${TECH[P.bad]}, y quise marcar x = ${nf(P.w)}…`,5);
 say4('X','¡Bip! El dial solo acepta posiciones enteras. ¡El seguro se trabó y la cápsula se cerró conmigo dentro!',4.5);
 ev.push([t,()=>{r.playing=false;r.played=true;addLog('x4','X · registro',`Resolución de Martina: ${resol()[0].join(' → ')}. Resolución de Emma: ${resol()[1].join(' → ')}. X usó la de ${TECH[P.bad]}.`,true);
  if(!r.errFound)later(.6,()=>oopiSay(`Su misión: descubrir qué resolución tiene un error, en qué paso y por qué. Pista: ¿una posición puede valer ${nf(P.w)}? Vayan a la mesa de análisis, a la izquierda.`,7,false,true));}]);
 ev.forEach(([at,fn])=>later(at,()=>{if(S.r4.tok===tok)fn();}));}
function openAn(){const r=S.r4,an=r.an||(r.an={who:-1,step:-1,why:-1});const RES=resol(),ui=$('anUI');
 $('anQ').innerHTML=`El seguro pide la posición x que cumple <b>${eqT()}</b>. Martina y Emma llegaron a resultados distintos: una de las dos resoluciones tiene un error.`;
 $('anCols').innerHTML=[0,1].map(w=>`<div class="acol${an.who===w?' on':''}"><h3><img src="${NPCIMG[w?'dora':'lia']||''}" alt="">${TECH[w]}</h3>${RES[w].map((l,k)=>`<button class="astep${an.who===w&&an.step===k?' on':''}" data-w="${w}" data-k="${k}"><span class="n">Paso ${k+1}</span><span class="eq">${l}</span></button>`).join('')}</div>`).join('');
 const W=[`${P.a}·x y ${P.b} no son términos semejantes: no se pueden sumar.`,`Se restó ${P.b} en un solo miembro.`,`Había que multiplicar por ${P.a+P.b} en vez de dividir.`,`El resultado tiene coma, y eso siempre está mal.`];
 $('anWhy').innerHTML=P.whyO.map(i=>`<button class="awhy${an.why===i?' on':''}" data-i="${i}">${W[i]}</button>`).join('');
 if(r.errFound){$('anFb').className='ok';$('anFb').textContent=`Resuelto: en la hoja de ${TECH[P.bad]}, el paso 2 junta ${P.a}·x y ${P.b} como si fueran ${P.a+P.b}·x. No son términos semejantes.`;}
 ui.querySelectorAll('.astep').forEach(b=>b.onclick=()=>{if(r.errFound)return;an.who=+b.dataset.w;an.step=+b.dataset.k;SFX.click();$('anFb').textContent='';openAn();});
 ui.querySelectorAll('.awhy').forEach(b=>b.onclick=()=>{if(r.errFound)return;an.why=+b.dataset.i;SFX.click();$('anFb').textContent='';openAn();});
 $('anGo').textContent=r.errFound?'Listo':'Comprobar';ui.hidden=false;if(!openAn.o){openAn.o=1;SFX.open();setTimeout(()=>{const f=ui.querySelector('.astep');f&&f.focus();},40);}}
function closeAn(){$('anUI').hidden=true;openAn.o=0;SFX.close();cv.focus({preventScroll:true});}
function anSubmit(){const r=S.r4,an=r.an,fb=$('anFb');if(r.errFound){closeAn();return;}fb.className='bad';const g=P.a+P.b;
 if(an.who<0){fb.textContent='Toquen el paso donde aparece el primer error, en una de las dos resoluciones.';SFX.err();return;}
 let m='';
 if(an.who!==P.bad)m=`Comprueben la de ${TECH[an.who]}: ${P.a}·${P.x} + ${P.b} = ${P.a*P.x} + ${P.b} = ${P.T} ✓. Esa resolución cumple la igualdad: está bien. Revisen la otra.`;
 else if(an.step===0)m='El paso 1 solo copia la ecuación tal cual. El error aparece después.';
 else if(an.step===2)m=`Dividir los dos miembros entre ${g} conserva la igualdad. Pero ¿de dónde salió ${g}·x? Miren el paso anterior.`;
 else if(an.step===3)m=`${nf(P.w)} es consecuencia de un paso anterior. ¿Cuál fue el PRIMER paso con error?`;
 else if(an.why<0){fb.className='';fb.textContent='Bien visto el paso. Ahora elijan por qué está mal.';SFX.click();return;}
 else if(an.why===1)m=`En el paso 2 no se restó nada: ${P.T} = ${P.a}·x + ${P.b} pasó a ser ${P.T} = ${g}·x. ¿Qué se hizo con ${P.a}·x y ${P.b}?`;
 else if(an.why===2)m='Dividir los dos miembros por el mismo número está bien. El problema está antes de dividir.';
 else if(an.why===3)m='La coma es una buena señal de alarma (una posición debe ser entera), pero no explica dónde está el error ni por qué.';
 if(m){fb.textContent=m;SFX.err();S.errors++;return;}
 r.errFound=true;ensureCase().solved=true;fb.className='ok';fb.textContent=`¡Exacto! ${P.a}·x significa «${P.a} por un número desconocido»: no se puede sumar con ${P.b}. Por eso ${P.a}·x + ${P.b} no es ${g}·x. ¡El banco de reconstrucción tiene energía!`;
 SFX.big();S.shake=.4;punch(.05);confetti(DESK.x+60,DESK.y+26,30);r.bench=mkBench({a:P.a,b:P.b},{a:0,b:P.T},P.x);
 addLog('error','Error encontrado',`Hoja de ${TECH[P.bad]}, paso 2: ${P.T} = ${P.a}·x + ${P.b} → ${P.T} = ${g}·x ✕. ${P.a}·x y ${P.b} no son términos semejantes, no se pueden sumar. Además, una posición no puede valer ${nf(P.w)}.`);
 const col=INK[P.bad?2:0];later(1.6,()=>{closeAn();subSeq([{who:'Oopi',text:`¡Caso resuelto! El error está en el paso 2 de ${TECH[P.bad]}: juntó ${P.a}x y ${P.b}. Ahora reconstruyan la resolución correcta en el banco: primero resten ${P.b} en los dos miembros.`,sec:6.5,col:'#3aa65a'},
  {who:TECH[P.bad]+' (radio)',text:`Ay… junté el ${P.a}x con el ${P.b} como si fueran lo mismo. ¡Con razón me dio con coma! Perdón, X.`,sec:5,col}]);oopiLast=T;hudDirty=true;});}
function capDialUse(p){const r=S.r4,A=P.a,Bb=P.b,Tt=P.T;openDial(p,{kind:'num',big:true,title:'Dial del seguro · posición x',n:r.dialV??0,min:0,max:Math.max(120,P.x+30),preview:(op,n)=>`${A}(${n}) + ${Bb} = ${A*n+Bb}`,ok:(op,n)=>{r.dialV=n;const v=A*n+Bb;
 if(v===Tt){r.checked=true;SFX.ok();punch(.04);sub('Dial',`${A}(${n}) + ${Bb} = ${A*n} + ${Bb} = ${Tt}. ¡Comprobado en la ecuación original!`,5,ROOMCOL[3]);addLog('comp','Comprobación',`${A}(${n}) + ${Bb} = ${A*n} + ${Bb} = ${Tt} ✓`);checkLock2();}
 else{SFX.err();S.errors++;emote(p,'?');sub('Dial',`${A}(${n}) + ${Bb} = ${v} ≠ ${Tt}. ${v<Tt?'Falta: prueben un número mayor.':'Se pasa: prueben uno menor.'} (El banco ya les dio x.)`,4.5,ROOMCOL[3]);}}});}
function consoleUse(p){const r=S.r4;if(!r.lock1){sub('Consola','Bloqueada hasta que el primer seguro ceda.',3.5,ROOMCOL[3]);return;}
 if(r.justified){sub('Consola',`«Restamos ${P.b} a ambos miembros para cancelar el + ${P.b}, y así la igualdad se conserva.» (No se puede juntar ${P.a}x con ${P.b}: no son términos semejantes.)`,5.5,ROOMCOL[3]);return;}
 openDial(p,{kind:'word',title:'Placas de texto · ranura '+(Math.min(4,r.slots.filter(v=>v!==null).length+1))+' de 4',n:0,min:0,max:WORDS.length-1,preview:()=>r.slots.filter(v=>v!==null).map(i=>WORDS[i]).join(' ')||'(frase vacía)',
  ok:(op,n)=>{const i=r.slots.indexOf(null);if(i<0)return;r.slots[i]=n;r.cmsg='';SFX.place();if(r.slots.every(v=>v!==null))judgePhrase();else consoleUse(p);},
  del:()=>{for(let i=3;i>=0;i--)if(r.slots[i]!==null){r.slots[i]=null;r.cmsg='';SFX.drop();break;}}});}
function judgePhrase(){const r=S.r4,ph=r.slots;const sentence=ph.map(i=>WORDS[i]).join(' ');let m='';
 if(ph.includes(1))m=`Sumar ${P.b} no cancela el + ${P.b}: hace falta la operación inversa.`;else if(ph.includes(3))m='Si cambias un solo miembro, la igualdad se rompe.';else if(ph.includes(5))m=`¡Ese fue justo el error! ${P.a}x y ${P.b} no son términos semejantes: no se pueden juntar en ${P.a+P.b}x.`;else if(ph.includes(7))m='La operación debe conservar la igualdad, no cambiarla.';else if(ph.join()!==PH_OK.join())m='Las piezas son correctas; ordénenlas: qué hicimos, dónde, para qué y qué se conserva.';
 if(m){SFX.err();S.errors++;r.cmsg='bad';sub('Consola',`«${sentence}» — ${m} Usa «Quitar» en la consola para cambiar placas.`,6,ROOMCOL[3]);return;}
 r.justified=true;r.cmsg='ok';SFX.ok();punch(.04);sub('Consola',`«${sentence}.» Justificación aceptada: así se elimina el + ${P.b} sin juntarlo con ${P.a}x.`,5.5,ROOMCOL[3]);addLog('frase','Justificación',sentence+'.');checkLock2();}

/* ---------- objetivos en pantalla ---------- */
goal=function(){const s=S;if(s.room===4)return extGoal();switch(s.room){
 case 0:return !s.r1.done?(['n3','nx','n9','n255'].every(z=>s.r1.slots[z])?'Sujeten cada miembro con una abrazadera.':'Lleven cada etiqueta a su símbolo.'):(s.r1.quiz||0)<2?`Prueba de lectura ${(s.r1.quiz||0)+1}/2: respondan en el escáner.`:'Puerta abierta: sigan las huellas.';
 case 1:return s.r2.started?'Herramientas listas: a la balanza.':s.r2.installed>=2?'Arranquen el motor.':ITEMS.some(i=>i.kind==='gear'&&i.room===1)?'Lleven la pieza al motor.':`Calibración ${Math.min(2,s.r2.cal+1)}/2: dejen sola a la x en el banco.`;
 case 2:return s.r3.checked?'Registro libre: a la cámara de rescate.':s.r3.solved?`Comprueben x = ${P.x3} en el lector con un cilindro.`:'Equilibren la balanza hasta dejar una sola x.';
 case 3:return s.ended?'X está a salvo.':!s.r4.played?(s.r4.playing?'Miren las dos resoluciones en la pared.':'Activen el proyector: dos resoluciones.'):!s.r4.errFound?'Mesa de análisis: ¿qué paso tiene el error y por qué?':!s.r4.lock1?'Reconstruyan la resolución correcta en el banco.':'Comprueben en el dial y justifiquen en la consola.';}};

/* ---------- final y registro para la socialización ---------- */
function showEnding(v){const e=$('ending');e.hidden=false;subQ=[];subUntil=0;$('sub').hidden=true;const mins=Math.max(1,Math.round((performance.now()-S.start)/60000));const RES=resol(),g=P.a+P.b;
 if(v==='main')$('endBody').innerHTML=`<h2 style="font-size:2em;margin-bottom:.2em">¡X está a salvo!</h2><p style="margin-top:0;color:var(--ink2)">X despertó, corrió hacia ${PNAME[X.target]} y la estación volvió a encenderse. Caso resuelto: la resolución de <b>${TECH[P.bad]}</b> tenía el error en el <b>paso 2</b>: juntó ${P.a}x y ${P.b}, que no son términos semejantes. La posición correcta era <b>x = ${P.x}</b>. Tiempo de misión: ${mins} min · pistas: ${nClues()}/4 · intentos corregidos: ${S.errors}.</p>
  <div class="row"><button class="btn primary" id="eLog">Ver el registro para conversar</button><button class="btn" id="eFree">Seguir explorando</button><button class="btn" id="eMenu">Menú principal</button></div>`;
 else $('endBody').innerHTML=`<h2>Registro para la socialización</h2><div class="recap">
  <div class="rc"><h4>Resolución de ${TECH[P.bad]} ✕</h4><div class="m">${RES[P.bad].join('<br>')}</div><p>Paso 2: ${P.a}·x y ${P.b} no son términos semejantes; no se pueden sumar para dar ${g}·x. Además, una posición no puede valer ${nf(P.w)}.</p></div>
  <div class="rc"><h4>Resolución de ${TECH[1-P.bad]} ✓</h4><div class="m">${RES[1-P.bad].join('<br>')}</div><p>Se restó ${P.b} en los dos miembros y luego se dividió entre ${P.a} en los dos.</p></div>
  <div class="rc"><h4>Comprobación</h4><div class="m">${P.a}·${P.x} + ${P.b} = ${P.a*P.x} + ${P.b} = ${P.T} ✓</div><p>Con x = ${nf(P.w)}: ${P.a}·${nf(P.w)} + ${P.b} = ${nf(P.a*P.w+P.b)} ≠ ${P.T}.</p></div>
  <div class="rc"><h4>Justificación</h4><p style="color:var(--ink);font-size:1em;font-weight:700">«Restamos ${P.b} a ambos miembros para cancelar el + ${P.b}, y así la igualdad se conserva.»</p></div>
  <div class="rc wide"><h4>Para conversar</h4><p style="color:var(--ink)">¿Cuál resolución es correcta? ¿Por qué? · ¿Cómo podemos verificar el resultado? · ¿Qué error aparece en la resolución incorrecta? · ¿Cuánto vale ${P.a} por x si no conocemos x? ¿Se puede sumar con ${P.b}? · Practiquen: 2n + 1 = 627 · 10p − 15 = 675 · 36 − 4b = 80 · 420 = 140 + 21q.</p></div></div>
  <div class="row" style="margin-top:.8em"><button class="btn" id="eBack">← Volver</button><button class="btn" id="eFree">Seguir explorando</button><button class="btn primary" id="eMenu">Menú principal</button></div>`;
 const b=id=>$(id);if(b('eLog'))b('eLog').onclick=()=>{SFX.click();showEnding('recap');};if(b('eBack'))b('eBack').onclick=()=>showEnding('main');b('eFree').onclick=()=>{e.hidden=true;cv.focus();};b('eMenu').onclick=()=>{toMenu();};setTimeout(()=>{const f=e.querySelector('.btn.primary');f&&f.focus();},40);}

/* ---------- recorridos guiados de Oopi: explica cada sala volando hasta cada máquina ---------- */
const TOUR=[
 [[480,272,40,'Placas','Estas placas forman la ecuación del seguro. Cada símbolo necesita su etiqueta.'],[300,474,10,'Etiquetas','Hay etiquetas en el suelo y dentro de los archivadores: ábranlos. Tómenlas con E.',[[300,474,30,'Incógnita']]],[60,440,70,'Abrazaderas','Después, las abrazaderas del soporte sujetan cada miembro completo, en los rieles de arriba.'],[480,110,90,'Escáner','El escáner revisa todo. Al final hace una prueba de lectura.']],
 [[480,262,60,'Banco de pruebas','El banco es una ecuación: el platillo izquierdo es un miembro y el derecho, el otro.'],[278,262,50,'Estaciones','Cada estación (IZQ y DER) aplica una operación a su miembro: elijan + − × ÷ y el número.'],[680,262,50,'Lo mismo en los dos','Lo que hace una estación lo tiene que hacer la otra. Si no, la aguja se pone roja.',[[278,262,70,'− 5'],[680,262,70,'− 5']]],[480,332,30,'Palanca','¿Se equivocaron? La palanca vuelve a la última igualdad.'],[738,120,110,'Motor','Cada calibración suelta una pieza. Con dos piezas, el motor arranca y entrega las herramientas.']],
 [[480,300,100,'Balanza','La balanza es una igualdad: cápsulas x y cubos de una unidad. Si está recta, los dos platillos pesan lo mismo.'],[345,120,80,'Herramientas','En el soporte: el extractor (−) quita 1 cubo por golpe; el repartidor (÷) parte un platillo en grupos iguales. Tómenlos con E.'],[300,307,50,'Úsenlas sobre los platillos','Siempre lo mismo en los dos platillos, para que la balanza no se incline.',[[300,307,80,'−1'],[660,307,80,'−1']]],[848,180,40,'Valores de x','Cuando sepan x, tomen de esta bandeja el cilindro con ese número…'],[810,430,60,'Lector','…y llévenlo al lector: reemplaza la x y comprueba si se cumple la igualdad.']],
 [[180,103,90,'Proyector','El proyector muestra las dos resoluciones del registro de X: la de Martina y la de Emma.'],[468,90,70,'Pantallas','Los pasos aparecen aquí, uno por uno. Su misión: descubrir cuál resolución tiene un error.'],[130,192,60,'Mesa de análisis','En esta mesa marcan el primer paso con error y explican por qué.'],[275,494,60,'Banco','Después reconstruyen la resolución correcta en el banco…'],[690,400,70,'Dial y consola','…comprueban x en el dial del seguro y justifican en la consola. ¡Y X queda libre!']]];
function startTour(ri){if(ri>3||!TOUR[ri]||S.tours&&S.tours[ri])return;S.tours=S.tours||{};S.tours[ri]=1;OO.tour={ri,t:0,i:-1,stop:null};}
function tourTick(dt){const tu=OO.tour,cap=$('tourCap');if(!tu){if(cap&&!cap.hidden)cap.hidden=true;return;}
 if(tu.ri!==S.room||mode!=='play'||S.ended){OO.tour=null;return;}if(S.cine||trans)return;tu.t+=dt;const L=TOUR[tu.ri],D=4.6;const i=Math.floor(tu.t/D);
 if(i>=L.length){OO.tour=null;cap.hidden=true;later(.3,()=>oopiSay('¡Listo! '+goal()+' Si se atascan, pulsen H.',5,false,true));return;}
 if(i!==tu.i){tu.i=i;const s=L[i];tu.stop=[s[0],s[1],s[2],s[5]];cap.innerHTML=`<b>${s[3]}</b>${s[4]}<small>Oopi explica la sala · ${i+1}/${L.length}</small>`;cap.hidden=false;play('select',.35,1.7);later(.1,()=>play('select',.3,2.2));OO.say=1.2;}}
const _render11=render;render=function(){_render11();const tu=OO.tour;if(mode==='play'&&tu&&tu.stop&&tu.stop[3]&&tu.ri===S.room&&!trans){const bob=Math.sin(T*4)*4;tu.stop[3].forEach(([x,y,h,l],k)=>{const s=P3(x,y,h);if(!s)return;ctx.font=`700 15px "${FD}", system-ui, sans-serif`;const w=ctx.measureText(l).width+22;ctx.globalAlpha=.6+.4*Math.abs(Math.sin(T*3+k));ctx.fillStyle='rgba(12,10,24,.82)';rr(ctx,s[0]-w/2,s[1]-26+bob,w,26,13);ctx.fill();ctx.strokeStyle='#7fe0b0';ctx.lineWidth=2;ctx.stroke();txt(ctx,l,s[0],s[1]-13+bob,15,'#d6ffe9','center',700);ctx.globalAlpha=1;});}};

/* ---------- animación de las pantallas y reinicio ---------- */
const _update11=update;update=function(dt){_update11(dt);const r=S.r4;if(r&&r.revK)for(const a of r.revK)for(let k=0;k<a.length;k++)if(a[k]!==undefined&&a[k]<1)a[k]=Math.min(1,a[k]+dt*2.5);};
const _reset11=reset;reset=function(){rollP();_reset11();applyP();OO.tour=null;OO.mood=0;OO.go=null;};
(function(){const ui=$('anUI');ui.addEventListener('keydown',e=>{if(e.key!=='Escape')e.stopPropagation();});$('anX').onclick=closeAn;$('anGo').onclick=anSubmit;})();
reset();
let PLAYT=0;const _update12=update;update=function(dt){_update12(dt);if(mode==='play'){PLAYT+=dt;if(PLAYT>90){const h=document.getElementById('hud');if(h&&!h.classList.contains('vet'))h.classList.add('vet');}}
 document.body.classList.toggle('panelOpen',!!document.querySelector('.overlay.dim:not([hidden]),#anUI:not([hidden])'));};
