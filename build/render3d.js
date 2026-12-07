/* ================= render 2.5D (WebGL) ================= */
const RS=1000;// separación entre salas en el mundo 3D
const GLC=$('gl');let G3=false,SCALE=1,FR=0;
const LEVER={};function leverPull(id){LEVER[id]=1;}
let tapMark=null;
// los objetos conservan su función draw del 2D, pero el render 3D los dibuja por id
function drawPlate(){}function drawRail(){}function drawCab(){}function drawScanner(){}function drawPlaque(){}function drawRack(){}function drawBeacon(){}function prop(){}function drawTerm(){}
function drawMotor(){}function drawBench2(){}function drawBench4(){}function drawStation(){}function drawLever(){}function drawPoster(){}function drawTray(){}function drawBalance(){}function drawHook(){}
function drawLector(){}function drawCylTray(){}function drawProjector(){}function drawGate(){}function drawCapsule(){}function drawDialPed(){}function drawConsole(){}
const HX={};function C(h){if(HX[h])return HX[h];const n=parseInt(h.slice(1),16);return HX[h]=[(n>>16)/255,(n>>8&255)/255,(n&255)/255];}
const mulc=(c,k)=>[c[0]*k,c[1]*k,c[2]*k];
let OX=0;// desplazamiento x de la sala que se dibuja
// caja: centro x,y (suelo), altura base h, tamaño w (x) d (y) ht (alto)
function B(x,y,h,w,d,ht,col,o={}){E.draw(o.mesh||'box',M4.trs(OX+x,h,y,o.ry||0,w,ht,d,o.rx||0,o.rz||0),Object.assign({tint:typeof col==='string'?C(col):col},o));}
function MD(key,x,y,h,s,ry=0,o={}){E.draw(key,M4.trs(OX+x,h,y,ry,s*(o.sx||1),s*(o.sy||1),s*(o.sz||1),o.rx||0,o.rz||0),o);}
function P3(x,y,h,ri=S.room){return E.project(ri*RS+x,h,y);}
const CHARK=['c:character-female-b','c:character-male-e'];
const ROOM3=[{floor:'#4a3a2e',tile:'#56443a',wt:[1,.88,.74],acc:'#f2b23a',wall:['s:wall','s:wall-window','s:wall-detail','s:wall','s:wall-banner','s:wall','s:wall','s:wall-banner','s:wall','s:wall-detail','s:wall-window'],l:[[230,70,330,'#ffb347',.75],[700,70,330,'#7fd4ff',.55]]},
 {floor:'#3b3a3f',tile:'#46454b',wt:[.92,.9,.88],acc:'#f08a32',wall:['s:wall','s:wall-detail','s:wall-window','s:wall','s:wall','s:wall','s:wall-detail','s:wall','s:wall','s:wall','s:wall-window'],l:[[470,80,300,'#ff9a4a',.8],[760,90,180,'#ffcf6a',.55]]},
 {floor:'#24384f',tile:'#2b4561',wt:[.78,.9,1.08],acc:'#2f8fd8',wall:['s:wall-window','s:wall','s:wall-banner','s:wall','s:wall-detail','s:wall','s:wall-detail','s:wall','s:wall-banner','s:wall','s:wall-window'],l:[[480,110,260,'#6fc0ff',.8],[810,70,400,'#9fe8ff',.5]]},
 {floor:'#3c2631',tile:'#482d3a',wt:[1.06,.8,.84],acc:'#8d6ad8',wall:['s:wall','s:wall-window','s:wall','s:wall-detail','s:wall','s:wall-banner','s:wall','s:wall','s:wall-window','s:wall-detail','s:wall'],l:[[812,120,282,'#b48cff',.95],[300,70,380,'#7fd4ff',.45]]}];

/* ---------- texturas de suelo (estáticas) y calcas dinámicas ---------- */
const DSC=1.25;const floorT=[];let decal={c:null,g:null,t:null};
function paintFloor(ri){const c=document.createElement('canvas');c.width=W*DSC;c.height=H*DSC;const g=c.getContext('2d');g.scale(DSC,DSC);const R=ROOM3[ri],acc=ROOMCOL[ri];
 g.fillStyle=shade(R.floor,-.25);g.fillRect(0,0,W,H);const TS=48;
 for(let y=Y0;y<Y1;y+=TS)for(let x=X0;x<X1;x+=TS){const v=hash(x+ri*7,y);g.fillStyle=v<.5?R.tile:R.floor;g.fillRect(x+1,y+1,TS-2,TS-2);
  g.fillStyle='rgba(255,255,255,.06)';g.fillRect(x+1,y+1,TS-2,2);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x+1,y+TS-3,TS-2,2);
  if(v>.9){g.fillStyle='rgba(0,0,0,.22)';for(let k=0;k<5;k++)g.fillRect(x+10,y+12+k*5,TS-20,2);}else if(v>.83){g.fillStyle='rgba(255,255,255,.05)';rr(g,x+8,y+8,TS-16,TS-16,6);g.fill();g.fillStyle='rgba(0,0,0,.25)';[[10,10],[TS-12,10],[10,TS-12],[TS-12,TS-12]].forEach(([a,b])=>{circ(g,x+a,y+b,1.6);g.fill();});}}
 // juntas y desgaste
 g.globalAlpha=.045;for(let i=0;i<14;i++){const x=X0+hash(i,ri+3)*(X1-X0),y=Y0+hash(ri,i+9)*(Y1-Y0);g.fillStyle=i%2?'#000':'#fff';ell(g,x,y,10+hash(i,i)*30,4+hash(i,2)*10);g.fill();}g.globalAlpha=1;
 // cables
 g.lineCap='round';[[[X0,180],[160,230],[250,300]],[[X1,470],[780,430],[700,330]],[[300,Y0],[330,140],[420,150]]].forEach((pts,k)=>{g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=9;g.beginPath();g.moveTo(pts[0][0],pts[0][1]+3);g.quadraticCurveTo(pts[1][0],pts[1][1]+3,pts[2][0],pts[2][1]+3);g.stroke();g.strokeStyle=k===1?'#3c4a66':'#2a2438';g.lineWidth=6;g.beginPath();g.moveTo(...pts[0]);g.quadraticCurveTo(...pts[1],...pts[2]);g.stroke();g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=1.5;g.stroke();});
 // franjas de peligro en las puertas
 [[X1-30,ri<3],[X0,ri>0]].forEach(([x,on])=>{if(!on)return;g.save();g.beginPath();g.rect(x,DY0+6,30,DOOR-12);g.clip();for(let k=-4;k<12;k++){g.fillStyle=k%2?'#2b2733':'#e8b23a';g.beginPath();g.moveTo(x,DY0+k*12);g.lineTo(x+30,DY0+k*12-20);g.lineTo(x+30,DY0+k*12-8);g.lineTo(x,DY0+k*12+12);g.fill();}g.restore();});
 const zone=[[248,168,446,186],[230,200,500,150],[200,226,560,190],null][ri];if(zone){g.save();g.globalAlpha=.6;g.strokeStyle=acc;g.lineWidth=4;g.setLineDash([16,10]);rr(g,zone[0],zone[1],zone[2],zone[3],18);g.stroke();g.globalAlpha=.06;g.fillStyle=acc;g.fill();g.restore();}
 if(ri===3){g.save();g.globalAlpha=.16;g.strokeStyle='#c9b2ff';g.lineWidth=3;for(let r=110;r<200;r+=26){circ(g,812,282,r);g.stroke();}g.restore();}
 // oclusión junto a los muros
 let gr=g.createLinearGradient(0,Y0,0,Y0+60);gr.addColorStop(0,'rgba(5,4,12,.55)');gr.addColorStop(1,'rgba(5,4,12,0)');g.fillStyle=gr;g.fillRect(X0,Y0,X1-X0,60);
 gr=g.createLinearGradient(X0,0,X0+40,0);gr.addColorStop(0,'rgba(5,4,12,.45)');gr.addColorStop(1,'rgba(5,4,12,0)');g.fillStyle=gr;g.fillRect(X0,Y0,40,Y1-Y0);
 gr=g.createLinearGradient(X1,0,X1-40,0);gr.addColorStop(0,'rgba(5,4,12,.45)');gr.addColorStop(1,'rgba(5,4,12,0)');g.fillStyle=gr;g.fillRect(X1-40,Y0,40,Y1-Y0);
 
 return E.texFrom(c);}
function paintDecal(ri){const g=decal.g;g.setTransform(DSC,0,0,DSC,0,0);g.clearRect(0,0,W,H);
 if(!S.ended)FP[ri].forEach(([x,y,a],i)=>{const pulse=.25+.45*Math.max(0,Math.sin(T*2.4-i*.4));g.save();g.translate(x,y);g.rotate(a);g.fillStyle=`rgba(190,160,255,${pulse*.7})`;ell(g,2,0,5,2.6);g.fill();ell(g,-5,0,2.6,2.2);g.fill();g.restore();});
 if(ri===0){const r=S.r1;OBJ[0].forEach(o=>{if(o.kind==='plate'){const on=!!r.slots[o.k],pu=r.pulse[o.k]||0;g.fillStyle=on?'#1f5a45':'#262f45';rr(g,o.x,o.y,o.w,o.h,10);g.fill();g.lineWidth=3;g.strokeStyle=on?'#7fe0b0':'rgba(242,178,58,.8)';g.stroke();
   g.save();g.shadowColor=on?'#7fe0b0':'#f2b23a';g.shadowBlur=16;txt(g,o.sym,o.x+o.w/2,o.y+o.h/2-6,o.sym.length>2?32:40,on?'#d5fbe6':'#ffe2a6','center',700);g.restore();
   if(pu>0){g.strokeStyle=`rgba(127,224,176,${pu})`;g.lineWidth=4;rr(g,o.x-(1-pu)*16,o.y-(1-pu)*16,o.w+(1-pu)*32,o.h+(1-pu)*32,14);g.stroke();}}
  else if(o.kind==='rail'){const on=!!r.slots[o.k];if(!on){g.save();g.globalAlpha=.95;g.shadowColor='#f2b23a';g.shadowBlur=8;txt(g,o.lab,o.x+o.w/2,o.y+17,19,'#ffd88a','center',700);g.restore();}}
  else if(o.kind==='term'){g.strokeStyle='rgba(242,178,58,.75)';g.setLineDash([6,5]);g.lineWidth=2.5;rr(g,o.x+2,o.y+2,o.w-4,o.h-4,8);g.stroke();g.setLineDash([]);txt(g,`término ${P.a}x`,o.x+o.w/2,o.y+o.h/2,16,'#ffd88a','center',700);}});
  R1OPS.forEach(([s,x])=>{g.save();g.shadowColor='#f2b23a';g.shadowBlur=12;txt(g,s,x,264,38,'#ffe2a6','center',700);g.restore();});
  if(r.done){const sw=(T*.6)%1;g.fillStyle=`rgba(255,200,90,${.35*(1-Math.abs(sw-.5)*2)})`;g.fillRect(262+sw*410-5,236,10,72);}}
 const bc=OBJ[ri].find(o=>o.id==='beacon');if(bc){const pul=(T*.8)%1;g.strokeStyle=`rgba(180,140,255,${.7*(1-pul)})`;g.lineWidth=3;circ(g,bc.x+14,bc.y+13,14+pul*26);g.stroke();}
 if(ri===S.room&&mode==='play'){PL.forEach(p=>{g.save();g.globalAlpha=.75;g.strokeStyle=PCOL[p.i];g.lineWidth=3;ell(g,p.x,p.y,19,14);g.stroke();g.restore();
   if(p.focus&&!p.dial&&!S.cine){const f=p.focus;g.save();g.setLineDash([9,6]);g.lineDashOffset=-T*30;g.strokeStyle=PCOL[p.i];g.lineWidth=3.5;if(f.o){const o=f.o;rr(g,o.x-6,o.y-6,o.w+12,o.h+12,12);g.stroke();}else if(f.it){ell(g,f.it.x,f.it.y,24,16);g.stroke();}g.restore();}});
  if(touchUsed&&PL.length>1){const p=PL[S.tapP];g.strokeStyle='#fff';g.lineWidth=2.5;g.setLineDash([4,4]);ell(g,p.x,p.y,26,18);g.stroke();g.setLineDash([]);}
  if(tapMark&&T-tapMark.t<.6){const a=1-(T-tapMark.t)/.6;g.strokeStyle=PCOL[tapMark.p];g.globalAlpha=a;g.lineWidth=3;ell(g,tapMark.x,tapMark.y,6+16*(1-a),4+11*(1-a));g.stroke();g.globalAlpha=1;}}
 if(ri===3){const r=S.r4;OBJ[3].filter(o=>o.id.startsWith('gate')).forEach((o,g0)=>{const on=r.readAt===g0;g.save();g.strokeStyle=on?'rgba(242,178,58,.8)':'rgba(141,106,216,.45)';g.lineWidth=on?5:2.5;g.setLineDash(on?[]:[6,6]);g.beginPath();g.moveTo(o.x+10,o.y+12);g.lineTo(o.x+o.w-10,o.y+12);g.stroke();g.restore();});}}

/* ---------- atlas de pantallas (texturas dinámicas) ---------- */
const PA={W:2048,H:1024,s:{},x:0,y:0,row:0,c:null,g:null,t:null,draw:false};
function pslot(name,w,h){let s=PA.s[name];if(s)return s;if(PA.x+w>PA.W){PA.x=0;PA.y+=PA.row+2;PA.row=0;}s=PA.s[name]={x:PA.x,y:PA.y,w,h,uv:[PA.x/PA.W,PA.y/PA.H,w/PA.W,h/PA.H]};PA.x+=w+2;PA.row=Math.max(PA.row,h);return s;}
// pantalla en el mundo: centro x,y; altura base h; tamaño ancho wd y alto ht (mundo); inclinación hacia atrás; fn dibuja en coords de pantalla (pw×ph)
function SCR(name,x,y,h,wd,ht,tilt,pw,ph,fn,o={}){const sc=2,s=pslot(name,pw*sc,ph*sc);
 if(PA.draw){const g=PA.g;g.save();g.beginPath();g.rect(s.x,s.y,s.w,s.h);g.clip();g.clearRect(s.x,s.y,s.w,s.h);g.translate(s.x,s.y);g.scale(sc,sc);fn(g,pw,ph);g.restore();}
 E.draw('quad',M4.trs(OX+x,h,y,o.ry||0,wd,ht,1,-tilt),Object.assign({tex:PA.t,uv:s.uv,unlit:true,tint:[.9,.88,.86],glow:(o.glow??.2)*.4,cut:.02,noCull:true},o.add?{alpha:o.alpha??.9,add:true,order:2}:o.alpha!==undefined?{alpha:o.alpha,order:2}:{}));}
function crt(g,w,h,bg='#101a26'){g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.045)';for(let k=1;k<h;k+=3)g.fillRect(0,k,w,1);const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'rgba(255,255,255,.1)');gr.addColorStop(.5,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);}
function cardBg(g,w,h,stroke){g.fillStyle='#fbf7ee';rr(g,1.5,1.5,w-3,h-3,10);g.fill();g.lineWidth=3;g.strokeStyle=stroke;g.stroke();}

/* ---------- etiquetas estáticas para objetos ---------- */
const LBL={};function label(key,w,h,fn){if(LBL[key])return LBL[key];const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return LBL[key]=E.texFrom(c);}
function tagTex(t){return label('tag'+t,256,112,(g,w,h)=>{g.fillStyle='#fbf7ee';rr(g,0,0,w,h,16);g.fill();g.fillStyle={inc:'#8d6ad8',coef:'#f08a32',ti:'#2f8fd8'}[t];rr(g,0,0,48,h,16);g.fill();g.fillRect(30,0,18,h);
 txt(g,{inc:'x',coef:'×',ti:'#'}[t],24,h/2+2,40,'#fff','center',700);fitTxt(g,{inc:'INCÓGNITA',coef:'COEFICIENTE',ti:'TÉRM. INDEP.'}[t],152,h/2+2,40,'#24313a',190,700);});}
function plaqueTex(){return label('plq0',256,128,(g,w,h)=>{g.fillStyle='#d9a15c';rr(g,0,0,w,h,14);g.fill();g.fillStyle='rgba(90,50,20,.5)';for(let i=0;i<4;i++)g.fillRect(28,24+i*22,w-56-hash(i,3)*60,8);g.fillStyle='#fff3d1';circ(g,12,12,5);g.fill();circ(g,w-12,12,5);g.fill();});}
function cylTex(v){return label('cyl'+v,128,128,(g,w,h)=>{g.fillStyle='#d6f0ff';g.fillRect(0,0,w,h);g.fillStyle='#9fd8ff';circ(g,64,64,58);g.fill();txt(g,String(v),64,68,64,'#1f5d7a','center',700);});}
function signTex(k,a,b,col){return label('sign'+k,256,128,(g,w,h)=>{g.fillStyle='#fbf7ee';rr(g,0,0,w,h,14);g.fill();g.fillStyle=col;g.fillRect(0,0,w,14);txt(g,a,w/2,52,38,col,'center',700);if(b)txt(g,b,w/2,96,38,col,'center',700);});}

/* ---------- personajes ---------- */
const ARMS=[0,0,0,0,1,1,0];// máscara: brazos (índices según el rig: root,leg-l,leg-r,torso,arm-l,arm-r,head)
function rigMask(){const n=E.RIG.n,m=new Array(n).fill(0);['arm-left','arm-right'].forEach(k=>{if(k in E.RIG.idx)m[E.RIG.idx[k]]=1;});return m;}
let MASK=null;
function animState(a,clip,loop=true,speed=1){if(!a.clip){a.clip=clip;a.t=0;}if(a.clip!==clip){a.prev=a.clip;a.pt=a.t;a.ploop=a.loop;a.clip=clip;a.t=0;a.fade=0;}a.loop=loop;a.speed=speed;}
function animPose(a,dt,holdW){a.t+=dt*(a.speed||1);a.pose=a.pose||E.newPose();E.sample(a.clip,a.t,a.loop,a.pose);
 if(a.prev&&a.fade<1){a.fade=Math.min(1,a.fade+dt/.16);a.pt+=dt;a.pp=a.pp||E.newPose();E.sample(a.prev,a.pt,a.ploop,a.pp);a.mix=a.mix||E.newPose();E.blend(a.pp,a.pose,ease(a.fade),null,a.mix);a.out=a.mix;}else{a.prev=null;a.out=a.pose;}
 if(holdW>0){a.hp=a.hp||E.newPose();E.sample('holding-both',1,true,a.hp);a.ho=a.ho||E.newPose();E.blend(a.out,a.hp,holdW,MASK||(MASK=rigMask()),a.ho);return E.joints(a.ho,a.J||(a.J=new Float32Array(128)));}
 return E.joints(a.out,a.J||(a.J=new Float32Array(128)));}
let lastT3=0;const CLS=-1;
function qx(o,j,th){o[j*7+3]=Math.sin(th/2);o[j*7+4]=0;o[j*7+5]=0;o[j*7+6]=Math.cos(th/2);}
function qz(o,j,th){o[j*7+3]=0;o[j*7+4]=0;o[j*7+5]=Math.sin(th/2);o[j*7+6]=Math.cos(th/2);}
function climbJ(a,ph){a.cp=a.cp||E.newPose();E.sample('idle',0,true,a.cp);const I=E.RIG.idx,o=a.cp,s1=Math.sin(ph),s2=Math.sin(ph+Math.PI);
 if('arm-left' in I)qz(o,I['arm-left'],(1.95+.55*s1));if('arm-right' in I)qz(o,I['arm-right'],-(1.95+.55*s2));
 if('leg-left' in I)qx(o,I['leg-left'],CLS*(.15+.55*Math.max(0,s2)));if('leg-right' in I)qx(o,I['leg-right'],CLS*(.15+.55*Math.max(0,s1)));
 if('head' in I)qx(o,I['head'],-CLS*.25);return E.joints(o,a.J||(a.J=new Float32Array(128)));}
function drawTech3(p,dt){p.an=p.an||{};const a=p.an;const hop=p.hop>0?Math.sin(p.hop*Math.PI):0;
 let clip='idle',loop=true,sp=1;
 if(p.climb){clip='idle';}else if((p.z||0)>2&&!(S.room===4&&groundAt(p.x,p.y,p.z)>=p.z-1)){clip=p.vz>0?'jump':'fall';loop=p.vz<=0;}else if(p.hop>0){clip='jump';loop=false;}else if(p.moving){clip=p.running?'sprint':'walk';sp=p.hold?1.05:1.15;}
 else if(p.emote&&p.emote.k==='ok'&&p.emote.t<1.2){clip='emote-yes';loop=false;}else if(p.emote&&p.emote.k==='?'&&p.emote.t<1.2){clip='emote-no';loop=false;}
 else if(p.actT>0){clip=p.hold?'idle':'interact-right';loop=false;sp=1.6;}else if(p.dial){clip='interact-right';loop=true;sp=.6;}
 animState(a,clip,loop,sp);a.hw=lerp(a.hw||0,p.hold?1:0,Math.min(1,dt*10));
 const J=p.climb?(animPose(a,dt,0),climbJ(a,p.climbPh||0)):animPose(a,dt,a.hw);const ry=Math.PI/2-p.ang;const sq=p.land>0?p.land*.08:0;
 MD(CHARK[p.i],p.x,p.y,hop*14+(p.z||0)+(p.climb?Math.abs(Math.sin(p.climbPh||0))*2:0),86,ry,{joints:J,sx:1+sq,sy:1-sq*1.4,sz:1+sq});
 if(p.hold){const fx=Math.cos(p.ang),fy=Math.sin(p.ang);drawItem3(p.hold,p.x+fx*24,p.y+fy*24,28+hop*14+(p.z||0),true,ry);}}
function drawX3(x,dt,holo,hx,hy,hh){x.an=x.an||{};const a=holo?(x.anH||(x.anH={})):x.an;let clip='idle',loop=true;
 if(holo){clip='emote-yes';}else if(x.mode==='sleep'){clip='sit';loop=false;}else if(x.mode==='wake'){clip='idle';}else if(x.mode==='run'){clip='sprint';}else if(x.hop>0){clip='jump';loop=false;}else if(x.mode==='follow'){const tp=PLi(x.target);clip=Math.hypot(tp.x-x.x,tp.y-x.y)>44?'walk':'idle';}
 animState(a,clip,loop,1);const J=animPose(a,dt,0);const hop=x.hop>0?Math.sin(x.hop*Math.PI):0;
 const px=holo?hx:x.x,py=holo?hy:x.y,ph=holo?hh:hop*12+(x.mode==='sleep'?10:0);const ry=holo?Math.sin(T)*.5:Math.PI/2-x.ang;
 if(holo){const fl=.45+.2*Math.sin(T*20)*(hash((T*12)|0,2)>.85?1:.2);MD('c:character-robot',px,py,ph,62,ry,{joints:J,alpha:fl*.7,add:true,unlit:true,tint:[.45,.3,.95],emit:[.05,.02,.15],cast:false});return;}
 MD('c:character-robot',px,py,ph,80,ry,{joints:J,emit:x.eye>0?[0.05*x.eye,.12*x.eye,.18*x.eye]:[0,0,0]});
 if(x.eye>0)E.light(OX+px,60,py,120,[.3*x.eye,.8*x.eye,1*x.eye]);}

/* ---------- objetos cargables ---------- */
function drawItem3(it,x,y,h,held,ry=0){const sq=it.land>0?it.land:0;const s=1+sq*.2;
 if(it.kind==='tag'){if(held){const fx=Math.sin(ry),fz=Math.cos(ry);E.draw('quad',M4.trs(OX+x+fx*1.6,h,y+fz*1.6,ry,38,17,1,-.15),{tex:tagTex(it.t),noCull:true,et:.2});B(x,y,h-1,40,2.5,19,'#c9c1ad',{rx:-.15,ry});}
  else{const bob=Math.max(0,Math.sin(T*2.4+x))*3;B(x,y,h+bob,48*s,24*s,7,'#c9c1ad');E.draw('quad',M4.trs(OX+x,h+7.2+bob,y+6.5,0,44*s,20*s,1,-1.05),{tex:tagTex(it.t),et:.35,noCull:true});E.draw('box',M4.trs(OX+x,h+.6,y,0,56*s,.5,30*s),{tint:C({inc:'#b48cff',coef:'#ffb066',ti:'#6fc0ff'}[it.t]||'#fff'),alpha:.18+.12*Math.sin(T*3+x),add:true,unlit:true,cast:false,order:2});}}
 else if(it.kind==='clamp'){const sc=held?.75:1,ox=Math.cos(ry)*16*sc,oz=-Math.sin(ry)*16*sc;B(x,y,h,40*sc,10*sc,8*sc,'#b9c4cc',{ry});B(x-ox,y-oz,h,8*sc,10*sc,18*sc,'#9aa6ae',{ry});B(x+ox,y+oz,h,8*sc,10*sc,18*sc,'#9aa6ae',{ry});B(x,y,h+8,10,8,5,ROOMCOL[0],{emit:mulc(C(ROOMCOL[0]),.2)});}
 else if(it.kind==='gear'){E.draw('f:cog-a',gearM(OX+x,h+14,y,26,T*(held?2:.4)),{tex:'w',tint:C('#7fe0b0'),et:.25});}
 else if(it.kind==='tool'){B(x,y,h,7,7,22,'#c9d1d6',{mesh:'cyl'});if(it.t==='extractor'){B(x,y,h+20,22,14,14,'#f08a32');E.draw('plane',M4.trs(OX+x,h+34.5,y,0,20,1,12),{tex:signTex('ext','−','','#f08a32'),et:.3});}
  else{B(x,y,h+18,26,26,16,'#f08a32',{mesh:'cone'});}}
 else if(it.kind==='cyl'){B(x,y,h,28,28,26,'#9fd8ff',{mesh:'cyl',et:.15});E.draw('plane',M4.trs(OX+x,h+26.4,y,0,27,1,27),{tex:cylTex(it.val),et:.45});E.draw('quad',M4.trs(OX+x,h+5,y+14.6,0,22,17,1),{tex:cylTex(it.val),et:.45});}}

/* ---------- utilidades de máquinas ---------- */
function gearM(x,h,z,s,ang){return M4.mul(M4.trs(x,h,z,0,1,1,1,Math.PI/2,0),M4.trs(0,0,0,ang,s,s,s));}
function bevelBox(x,y,h,w,d,ht,col,acc){B(x,y,h,w,d,ht,col);if(acc)B(x,y+d/2-1,h+4,w*.92,2.5,5,acc,{emit:mulc(C(acc),.25)});}
function ledB(x,y,h,col,on,r=5){B(x,y,h,r,r,r,on?col:'#3a3448',{mesh:'sph',emit:on?mulc(C(col),.9):[0,0,0],glow:on?1:0});}
function stack3(cx,cy,h,a,b,maxW){// cápsulas x (azul claro) y unidades; con números grandes usa bloques de base 10 (placas de 100, barras de 10, cubos de 1)
 const cw=13,gap=3,neg=b<0,nb=Math.abs(b),col=neg?'#e2574c':'#2f8fd8',em=neg?[.12,0,0]:[0,.04,.1];
 if(nb<=30){const cols=Math.ceil(nb/5);const tot=a*(cw+gap)+cols*(10+gap);const sc=Math.min(1,maxW/Math.max(1,tot));let x=cx-tot*sc/2;
  for(let i=0;i<a;i++){B(x+cw*sc/2,cy,h,cw*sc,cw*sc,24*sc,'#eaf6fc',{mesh:'cyl'});B(x+cw*sc/2,cy,h+24*sc,cw*sc,cw*sc,7*sc,'#8d6ad8',{mesh:'sph'});x+=(cw+gap)*sc;}
  for(let k=0;k<cols;k++){const nn=Math.min(5,nb-k*5);for(let j=0;j<nn;j++)B(x+5*sc,cy+(j%2?3:-3)*sc,h+j*8*sc,10*sc,10*sc,7.5*sc,col,{emit:em});x+=(10+gap)*sc;}return;}
 const hu=Math.floor(nb/100),te=Math.floor(nb%100/10),un=nb%10;const uc=Math.ceil(un/5);
 const tot=a*(cw+gap)+(hu?30+gap:0)+te*(6+gap)+uc*(8+gap);const sc=Math.min(1,maxW/Math.max(1,tot));let x=cx-tot*sc/2;
 for(let i=0;i<a;i++){B(x+cw*sc/2,cy,h,cw*sc,cw*sc,24*sc,'#eaf6fc',{mesh:'cyl'});B(x+cw*sc/2,cy,h+24*sc,cw*sc,cw*sc,7*sc,'#8d6ad8',{mesh:'sph'});x+=(cw+gap)*sc;}
 if(hu){for(let k=0;k<hu;k++)B(x+15*sc,cy,h+k*4.2*sc,30*sc,30*sc,3.6*sc,k%2?'#5aa0e6':col,{emit:em});x+=(30+gap)*sc;}
 for(let k=0;k<te;k++){B(x+3*sc,cy,h,6*sc,30*sc,6*sc,col,{emit:em});B(x+3*sc,cy,h+6*sc,6.4*sc,1,.6,'#bfe8ff');x+=(6+gap)*sc;}
 for(let k=0;k<uc;k++){const nn=Math.min(5,un-k*5);for(let j=0;j<nn;j++)B(x+4*sc,cy,h+j*7*sc,8*sc,8*sc,6.2*sc,col,{emit:em});x+=(8+gap)*sc;}}
function rod(ax,ah,ay,bx,bh,by,th,col){const dx=bx-ax,dh=bh-ah,dy=by-ay,L=Math.hypot(dx,dh,dy)||1;E.draw('box',M4.trs(OX+ax,ah,ay,0,th,L,th,Math.atan2(dy/L,dh/L),-Math.asin(clamp(dx/L,-1,1))),{tint:C(col),cast:false});}
function pan3(x,y,h,r,col){B(x,y,h,r*2,r*1.4,6,col,{mesh:'cyl'});B(x,y,h+5,r*1.8,r*1.25,2,'#2b2a3f',{mesh:'cyl'});}

/* ---------- salas ---------- */
function drawShell(ri){const R=ROOM3[ri],acc=C(ROOMCOL[ri]);
 B(480,326,-60,X1-X0+70,Y1-Y0+96,60,'#27233a');B(480,Y1+40,-4,X1-X0+70,4,4,ROOMCOL[ri],{emit:mulc(acc,.6),glow:.8});
 E.draw('plane',M4.trs(OX+480,0.5,300,0,W,1,H),{tex:floorT[ri]});
 if(ri===S.room)E.draw('plane',M4.trs(OX+480,1.2,300,0,W,1,H),{tex:decal.t,alpha:.999,cut:.01,et:.35,order:-1,cast:false});
 const pw=(X1-X0)/11;R.wall.forEach((k,i)=>MD(k,X0+pw*(i+.5),Y0-12,0,1,0,{sx:pw,sy:96,sz:80,tint:R.wt}));
 B(480,Y0-14,96,X1-X0+30,30,6,'#2d2840');B(480,Y0+2,90,X1-X0,3,3,ROOMCOL[ri],{emit:mulc(acc,.7),glow:.9});
 [[X0-12,Math.PI/2,ri>0],[X1+12,-Math.PI/2,ri<3]].forEach(([x,r,door])=>{const seg=(DY0-Y0)/2;for(let i=0;i<2;i++){MD('s:wall',x,Y0+seg*(i+.5),0,1,r,{sx:seg,sy:72,sz:80,tint:ROOM3[ri].wt});MD('s:wall',x,DY1+seg*(i+.5),0,1,r,{sx:seg,sy:72,sz:80,tint:ROOM3[ri].wt});}
  if(door)MD('s:wall-door-wide',x,DCY,0,1,r,{sx:DOOR,sy:72,sz:80,tint:ROOM3[ri].wt});else MD('s:wall',x,DCY,0,1,r,{sx:DOOR,sy:72,sz:80,tint:ROOM3[ri].wt});B(x,(Y0+Y1)/2,72,26,Y1-Y0+24,5,'#2d2840');});
 // puerta derecha (hacia la sala siguiente) y pasarela
 if(ri<3){const st=S.doors[ri],k=easeBack(clamp(st.k,0,1)),bolt=clamp(st.bolt,0,1),half=DOOR/2;
  [-1,1].forEach(sd=>B(X1+12,DCY+sd*(half/2+k*(half-6)),0,10,half,60,'#b9c4cc',{emit:[0,0,0]}));
  [-1,1].forEach(sd=>B(X1+6,DCY+sd*(half/2+k*(half-6)),40,2,half*.8,6,ROOMCOL[ri+1],{emit:mulc(C(ROOMCOL[ri+1]),.5)}));
  if(k<.05)B(X1+4-bolt*14,DCY,26,16,12,10,'#6f7c85');ledB(X1+2,DY0-14,62,st.open?'#3aa65a':'#e2574c',true,9);
  if(st.open)E.light(OX+X1+20,40,DCY,160*Math.min(1,k),mulc(C(ROOMCOL[ri+1]),.9));
  B((X1+RS+X0)/2,DCY,-8,RS+X0-X1,DOOR+24,8,'#2d2840');[-1,1].forEach(sd=>{B((X1+RS+X0)/2,DCY+sd*(DOOR/2+10),0,RS+X0-X1-24,4,26,'#4a4560');B((X1+RS+X0)/2,DCY+sd*(DOOR/2+10),26,RS+X0-X1-24,6,3,ROOMCOL[ri+1],{emit:mulc(C(ROOMCOL[ri+1]),.4)});});}
 if(ri>0){const st=S.doors[ri-1],k=easeBack(clamp(st.k,0,1)),half=DOOR/2;[-1,1].forEach(sd=>B(X0-12,DCY+sd*(half/2+k*(half-6)),0,10,half,60,'#b9c4cc'));}
 [180,480,780].forEach((x,i)=>{const fl=i===2&&hash((T*9)|0,ri)>.8?.08:1;B(x,Y0+3,62,40,6,10,'#2d2840');B(x,Y0+6,63,34,3,6,ROOMCOL[ri],{emit:mulc(acc,.9*fl),glow:fl});});
 if(ri===S.room&&!RM)for(let i=0;i<10;i++){const hh=10+((hash(i,ri+3)*150+T*(5+hash(i,8)*6))%150);const x=X0+40+hash(i,ri+1)*(X1-X0-80)+Math.sin(T*.4+i)*12,y=Y0+40+hash(ri,i+2)*(Y1-Y0-60);B(x,y,hh,2.4,2.4,2.4,'#fff6dd',{mesh:'sph',unlit:true,add:true,alpha:.12+.1*Math.sin(T*1.3+i*1.7),cast:false,order:3});}
 R.l.forEach(([x,h,y,c,k])=>E.light(OX+x,h,y,520,mulc(C(c),k*(.55+.45*S.lightUp)+(ri===3&&S.lightUp>0?.3*S.lightUp:0))));}

function room0(dt){const r=S.r1;
 // escáner
 const sc=OBJ[0].find(o=>o.id==='scanner');bevelBox(480,96,0,220,40,70,'#a9b5bb','#f2b23a');B(480,96,70,200,30,8,'#7c8794');
 [[380,1],[580,-1]].forEach(([x,sd])=>{B(x,104,0,22,22,96,'#8b979f',{mesh:'cyl'});const k=r.arm;E.draw('box',M4.trs(OX+x,90,104,0,10,70,10,.9+k*.35,sd*.5),{tint:C('#b9c4cc')});ledB(x,104,98,ROOMCOL[0],k>.95||Math.sin(T*6+sd)>.3,10);});
 SCR('scan',480,118,74,190,58,.55,260,80,(g,w,h)=>{crt(g,w,h);fitTxt(g,r.done?'3 ECUACIONES LEÍDAS':r1EqTxt(r.eq||0),w/2,28,26,'#ffe2a6',w-20,700);txt(g,r.disp,w/2,58,14,r.bad?'#ff9b8f':'#7fe0b0','center',700);
  const n=r1Count();for(let i=0;i<4;i++){g.fillStyle=n>i||r.done?'#7fe0b0':'#3b4a5a';circ(g,w/2-45+i*30,72,4);g.fill();}},{glow:.6});
 if(r.arm>.95)E.light(OX+480,60,270,300,[.9,.6,.2]);
 // archivadores
 ['cabL1','cabL2','cabR1','cabR2'].forEach(id=>{const o=OBJ[0].find(o=>o.id===id),open=r.cab[id],k=open?easeBack(clamp(r.cabK[id]||0,0,1)):0;const cx=o.x+o.w/2;
  B(cx,o.y+o.h/2-6,0,o.w,o.h-20,74,'#8fa3ad');for(let i=0;i<3;i++){const dz=i===1?k*26:0;B(cx,o.y+o.h-16+dz,8+i*22,o.w-10,8,18,i===1&&open?'#c9d6dc':'#7e939e');B(cx,o.y+o.h-11+dz,15+i*22,18,3,4,'#fffbe6');}
  if(open)for(let i=0;i<3;i++)B(cx-12+i*12,o.y+o.h-10+k*26,38,8,10,5,'#fffbe6');ledB(o.x+o.w-9,o.y+o.h-14,74,ROOMCOL[0],!open&&Math.sin(T*3+o.x)>0,4);});
 // placa
 const pl=OBJ[0].find(o=>o.id==='placa1');E.draw('quad',M4.trs(OX+pl.x+pl.w/2,40,Y0+1,0,pl.w,40,1),{tex:plaqueTex(),et:.2});
 // soporte de abrazaderas (pared izquierda)
 const rk=OBJ[0].find(o=>o.id==='rack');if(rk){B(rk.x+8,rk.y+rk.h/2,0,16,rk.h,80,'#6d7b84');for(let i=0;i<2;i++){B(rk.x+18,rk.y+22+i*50,40,14,8,6,'#4a555c');if(r.rack>i)drawItem3({kind:'clamp'},rk.x+30,rk.y+22+i*50,26,false);}}
 // rieles y placas (relieve)
 OBJ[0].forEach(o=>{if(o.kind==='rail'){const on=!!r.slots[o.k];const col=on?'#3aa65a':'#8b979f';B(o.x+3,o.y+o.h/2,0,5,o.h,10,col);B(o.x+o.w-3,o.y+o.h/2,0,5,o.h,10,col);B(o.x+o.w/2,o.y+5,8,o.w,5,4,col,{emit:on?[.05,.3,.15]:[0,0,0]});}
  else if(o.kind==='plate'){B(o.x+o.w/2,o.y-2,0,o.w,4,5,'#585070');B(o.x+o.w/2,o.y+o.h+2,0,o.w,4,5,'#585070');}});
 MD('f:box-large',828,504,0,46,.3);MD('f:box-small',870,470,0,30,.8);MD('s:container-tall',880,130,0,46);MD('s:computer-system',200,110,0,62);MD('f:warning-orange',90,200,0,26);}
function room1(dt){const r=S.r2;
 // motor con engranajes reales
 const jig=r.jam>0?Math.sin(T*70)*2*r.jam:0;const a=r.ang,wob=r.started?0:Math.sin(T*3)*.02;
 bevelBox(738+jig,96,0,284,46,96,'#a9b5bb','#f08a32');B(738+jig,120,8,250,4,80,'#2b2a3f');
 [[668,40,30,a+wob,'#f08a32'],[720,30,20,-a*1.6,'#f2b23a'],[762,52,24,a*1.3,'#d9733a'],[812,34,20,-a*1.55,'#f2b23a'],[848,56,14,a*2.3,'#f08a32']].forEach(([x,h,s,ang,c])=>E.draw('f:cog-a',gearM(OX+x+jig,30+h,124,s*2.2,ang),{tex:'w',tint:C(c)}));
 for(let i=0;i<2;i++){const px=700+i*80;B(px,128,6,46,10,18,'#4a555c');if(r.installed>i)E.draw('f:cog-a',gearM(OX+px,15,136,18,a*2),{tex:'w',tint:C('#7fe0b0'),et:.3});else ledB(px,136,14,'#e2574c',Math.sin(T*4)>0,6);}
 ledB(866,120,80,r.started?'#7fe0b0':'#e2574c',true,8);MD('f:pipe-large-long',620,92,96,30,0,{rz:Math.PI/2});
 if(r.started)E.light(OX+738,90,160,260,[1,.6,.25]);
 // banco de pruebas
 drawBench3(OBJ[1].find(o=>o.id==='bench'),S.r2.bench,1,S.r2.cal>=2);
 ['stL','stR'].forEach((id,i)=>drawStation3(OBJ[1].find(o=>o.id===id),i,S.r2.bench));drawLever3(OBJ[1].find(o=>o.id==='lev2'));
 const po=OBJ[1].find(o=>o.id==='poster');E.draw('quad',M4.trs(OX+po.x+po.w/2,30,Y0+1,0,po.w,50,1),{tex:signTex('inv','+ ↔ −','× ↔ ÷','#f08a32'),et:.3});
 const tr=OBJ[1].find(o=>o.id==='tray');B(tr.x+tr.w/2,tr.y+tr.h/2,0,tr.w,tr.h,8,'#6d7b84');
 MD('f:box-long',808,500,0,40,.2);MD('s:container',96,118,0,48);MD('f:hopper-round',190,112,0,52);MD('f:conveyor-stripe',300,112,0,52,Math.PI/2);MD('f:cone',880,520,0,20);}
function drawBench3(o,B0,room,done){const cx=o.x+o.w/2,cy=o.y+o.h/2;const col=room===1?'#c88a4b':'#8d8aa8';
 B(cx,cy,0,o.w,o.h,28,col);B(cx,cy+o.h/2-1,6,o.w*.96,2,4,ROOMCOL[room],{emit:mulc(C(ROOMCOL[room]),.3)});
 [[o.x+o.w*.27,'L'],[o.x+o.w*.73,'R']].forEach(([x,s])=>{const pist=room===1?S.r2.piston[s]:0;const warn=B0&&B0.pending&&B0.pending.side===s;
  B(x,cy,28,14,14,8+pist*10,'#6f7c85',{mesh:'cyl'});pan3(x,cy,34+pist*10,o.w*.2,warn?'#e2574c':B0?'#3b3a52':'#4a4866');if(!B0){E.draw('torus',M4.trs(OX+x,36,cy,0,o.w*.205,3,o.w*.205),{tint:C('#b9c4cc')});E.draw('cyl',M4.trs(OX+x,37,cy,0,o.w*.16,.4,o.w*.16),{tint:C(ROOMCOL[room]),unlit:true,alpha:.12+.08*Math.sin(T*1.5),add:true,cast:false,order:3});}if(B0)stack3(x,cy,40+pist*10,B0[s].a,B0[s].b,o.w*.34);});
 if(B0){const st=room===1?S.r2:S.r4;const tgt=B0.pending?(B0.pending.side==='L'?.8:-.8):0;st.needleV+=(tgt-st.needle)*.25;st.needleV*=.78;st.needle+=st.needleV;
  B(cx,cy,28,26,26,10,'#fbf7ee',{mesh:'cyl'});B(cx,cy-4,38,3,16,3,B0.pending?'#e2574c':'#3aa65a',{ry:-st.needle});}
 const txt0=B0?`${fmtLin(B0.L.a,B0.L.b)} ${B0.pending?'≠':'='} ${fmtLin(B0.R.a,B0.R.b)}`:(done?'CALIBRADO':'SIN ENERGÍA');
 if(room===1){const st=S.r2;B(cx,o.y+o.h+3,0,344,6,62,'#2b2a3f');SCR('bench1big',cx,o.y+o.h+7,4,332,56,0,640,108,(g,w,h)=>{crt(g,w,h);txt(g,B0?`CALIBRACIÓN ${Math.min(2,st.cal+1)} DE 2`:'BANCO DE PRUEBAS',86,18,15,'#9fd8ff','center',700);txt(g,B0?(B0.pending?'¡falta el otro miembro!':'deja la x sola'):(done?'¡listo!':''),w-90,18,15,B0&&B0.pending?'#ff9b8f':'#7fe0b0','center',700);fitTxt(g,txt0,w/2,66,50,B0?(B0.pending?'#ff9b8f':'#ffe2c6'):'#8b979f',w-30,700);},{glow:.55});}
 else{const sx=cx,sw=Math.min(220,o.w*.7);B(sx,o.y+o.h+3,0,sw+10,6,26,'#2b2a3f');SCR('bench'+room,sx,o.y+o.h+7,3,sw,22,0,300,30,(g,w,h)=>{crt(g,w,h);fitTxt(g,txt0,w/2,h/2+1,22,B0?(B0.pending?'#ff9b8f':'#ffe2c6'):'#8b979f',w-16,700);},{glow:.5});}
}
const fr0=o=>o.y>400;
function drawStation3(o,side,B0){const cx=o.x+o.w/2,cy=o.y+o.h/2;B(cx,cy,0,o.w,o.h*.7,40,'#5a6670');B(cx,cy,38,o.w+4,o.h*.7+4,3,'#3b4450');B(cx,cy-o.h*.3,42,o.w-12,5,24,'#1b1530',{rx:-.35,emit:mulc(C(PCOL[side]),.18)});B(cx+(side?-1:1)*(o.w/2+38),cy+6,0,76,6,3,'#2b2733');B(cx+o.w*.34,cy+o.h*.15,40,3,3,16,'#c9d1d6',{rx:-.5});B(cx+o.w*.34,cy+o.h*.15+7,54,6,6,6,'#e2574c',{mesh:'sph'});B(cx,cy+o.h*.35-2,4,o.w-8,3,8,PCOL[side],{emit:mulc(C(PCOL[side]),.35)});
 const busy=PL.some(p=>p.dial&&p.dial.stn===o.id);const a=busy?T*4:(B0&&B0.pending&&B0.pending.side===(side?'R':'L')?1.2:0);
 B(cx,cy,40,26,26,6,'#4a555c',{mesh:'cyl'});B(cx,cy-6,46,4,12,4,'#fbf7ee',{ry:a});ledB(cx,cy-o.h*.3,40,'#7fe0b0',!!B0,5);
 E.draw('plane',M4.trs(OX+cx,40.5,cy+o.h*.25,0,o.w-14,1,10),{tex:signTex(side?'der':'izq',side?'DER':'IZQ','',PCOL[side]),et:.3});}
function drawLever3(o){const k=LEVER[o.id]||0;const cx=o.x+o.w/2,cy=o.y+o.h/2;B(cx,cy,0,o.w,o.h,8,'#6d7b84');B(cx,cy,8,5,5,26,'#c9d1d6',{rx:-.6+k*1.6});
 const a=-.6+k*1.6;B(cx,cy-Math.sin(a)*26,8+Math.cos(a)*26,12,12,12,'#e2574c',{mesh:'sph'});}
function room2(dt){const r=S.r3,t=r.tiltV;const cx=480;
 // balanza
 const BZ=258,BH=92;B(cx,BZ-30,0,90,70,12,'#6d7b84',{mesh:'cyl'});B(cx,BZ-24,12,24,24,BH-12,'#a9b5bb',{mesh:'cyl'});B(cx,BZ-24,BH-8,14,40,14,'#8b979f');
 const ang=-t*Math.PI/180*1.6;E.draw('box',M4.trs(OX+cx,BH-5,BZ,0,370,10,12,0,ang),{tint:C('#f2b23a')});B(cx,BZ+6,BH-10,20,20,20,'#4a555c',{mesh:'sph'});B(cx,BZ+12,BH-2,3,3,16,'#fbf7ee',{rz:ang*2.5});
 ['L','R'].forEach((s,i)=>{const sd=i?1:-1;const ex=cx+sd*180*Math.cos(ang),ey=BH+sd*180*Math.sin(ang);const px=cx+sd*180,py=304;const ph=Math.max(4,ey-72);
  [[-46,0],[46,0],[0,-26]].forEach(([dx,dz])=>rod(px+dx,ph+6,py+dz,ex,ey,BZ,2.2,'#8b979f'));B(ex,BZ,ey-4,10,10,10,'#4a555c',{mesh:'sph'});
  pan3(px,py,ph,74,'#c9d1d6');
  const sp=r.split&&r.split.side===s?r.split:null;
  if(sp){const n=sp.n,ga=sp.before.a/n,gb=sp.before.b/n,gw=120/n;for(let k=0;k<n;k++){if(k===0||(T%1.2)<.9)stack3(px-60+gw*k+gw/2,py,ph+8,ga,gb,gw-6);if(k<n-1)B(px-60+gw*(k+1),py,ph+8,2,50,14,'#9fd8ff',{emit:[.2,.4,.6],alpha:.6});}}
  else stack3(px,py,ph+8,r[s].a,r[s].b,120);
  SCR('pan'+s,px+sd*118,py+20,ph+18,74,30,.5,148,60,(g,w,h)=>{cardBg(g,w,h,'#2f8fd8');fitTxt(g,fmtLin(r[s].a,r[s].b),w/2,r.count[s]?24:h/2+1,28,'#24313a',w-16,700);if(r.count[s])txt(g,`${MINUS}${r.count[s]}`,w/2,48,18,'#e2574c','center',700);});});
 const bal=wgt(r.L)===wgt(r.R);const s0=r.solved?`x = ${P.x3}`:`${fmtLin(r.L.a,r.L.b)} ${bal?'=':'≠'} ${fmtLin(r.R.a,r.R.b)}`;
 SCR('bal',cx,BZ-44,BH+34,150,28,.3,300,56,(g,w,h)=>{crt(g,w,h);fitTxt(g,s0,w/2,h/2+2,32,bal?'#d7f2ff':'#ff9b8f',w-20,700);},{glow:.55});
 drawLever3(OBJ[2].find(o=>o.id==='lev3'));
 // soportes de herramientas
 ['hookE','hookR'].forEach(id=>{const o=OBJ[2].find(o=>o.id===id),t=id==='hookE'?'ext':'rep';const cx2=o.x+o.w/2;B(cx2,Y0+6,20,o.w,10,70,'#6d7b84');B(cx2,Y0+14,62,8,14,4,'#4a555c');
  if(S.inv.includes(t==='ext'?'extractor':'repartidor')&&S.r3.hooks[t])drawItem3({kind:'tool',t:t==='ext'?'extractor':'repartidor'},cx2,Y0+22,30,false);
  E.draw('quad',M4.trs(OX+cx2,8,Y0+12,0,24,12,1),{tex:signTex('h'+t,t==='ext'?'−':'÷','','#24313a'),et:.3});});
 // lector
 const lo=OBJ[2].find(o=>o.id==='lector');if(lo){const lx=lo.x+lo.w/2-22,ly=lo.y+lo.h/2;B(lx,ly+8,0,lo.w*.8,lo.h*.55,34,'#5a6670');B(lx,ly+8,34,lo.w*.84,lo.h*.6,3,'#3b4450');B(lx,ly+8,37,30,30,4,'#1b1530',{mesh:'cyl',emit:[.05,.15,.3]});B(lx,ly-26,0,lo.w*.9,20,56,'#a9b5bb');
 SCR('lect',lx,ly-14,40,72,32,.5,144,60,(g,w,h)=>{crt(g,w,h);fitTxt(g,r.checked?`${P.c3} = ${P.c3}`:r.solved?`${P.a3}(?) + ${P.b3} = ${P.c3}`:'SIN ENERGÍA',w/2,h/2+2,r.solved?22:18,r.checked?'#7fe0b0':'#9fd8ff',w-10,700);},{glow:.6});
 ledB(lx+30,ly-18,56,r.checked?'#7fe0b0':r.solved?'#2f8fd8':'#e2574c',true,7);
 const L=r.lect;if(L){const v=L.v,A=P.a3,Bb=P.b3,Cc=P.c3,lines=[`${A}(${v}) + ${Bb} = ${Cc}`,`${A*v} + ${Bb} = ${Cc}`,`${A*v+Bb} ${A*v+Bb===Cc?'=':'≠'} ${Cc}`];const sx=lines[Math.min(2,Math.max(0,L.step-1))];const okk=A*v+Bb===Cc;
  SCR('lectpop',lx-40,ly-40,110,230,56,.2,260,64,(g,w,h)=>{cardBg(g,w,h,L.step>=3?(okk?'#3aa65a':'#e2574c'):'#2f8fd8');fitTxt(g,L.step===0?lines[0]:sx+(L.step>=3?(okk?' ✓':' ✕'):''),w/2,26,26,'#24313a',w-20,700);const lw=Math.min(200,(A*v+Bb)/(Cc*2)*200);g.fillStyle='#2f8fd8';rr(g,30,44,L.step>=3?lw:0,7,3);g.fill();});
  drawItem3(L.it,lx,ly+18,22,false);}}
 const ct=OBJ[2].find(o=>o.id==='cyltray');if(ct){B(ct.x+ct.w/2,ct.y+ct.h/2,0,ct.w,ct.h,8,'#6d7b84');E.draw('quad',M4.trs(OX+ct.x+ct.w/2,8,ct.y-2,0,70,16,1),{tex:signTex('val','VALORES DE x','','#2f8fd8'),et:.3});}
 const pl=OBJ[2].find(o=>o.id==='placa3');E.draw('quad',M4.trs(OX+pl.x+pl.w/2,40,Y0+1,0,pl.w,40,1),{tex:plaqueTex(),et:.2});
 MD('s:container',122,448,0,50);MD('f:pipe-large',860,520,0,40,Math.PI/2);MD('s:computer-wide',650,110,0,90);}
function room3(dt){const r=S.r4;
 // proyector
 const po=OBJ[3].find(o=>o.id==='proj');const px=po.x+po.w/2;B(px,116,0,70,46,30,'#3b3552');B(px,112,30,124,64,36,'#5b5577');B(px,112,66,128,68,4,'#7a6890');E.draw('cyl',M4.trs(OX+px,48,84,0,34,18,34,Math.PI/2,0),{tint:C('#2b2733')});
 const on=r.playing||S.inv.includes('registro');B(px,74,40,24,4,24,'#bfe8ff',{mesh:'cyl',rx:Math.PI/2,emit:on?[.4,.35,.8]:[.05,.05,.1],glow:on?1:0});if(r.playing)E.draw('cone',M4.trs(OX+px,48,74,0,200,-(74-Y0)*1.1,60,Math.PI/2,0),{tint:C('#c9b2ff'),alpha:.08,add:true,unlit:true,cast:false,order:3,noCull:true});
 [px-38,px+38].forEach((x,i)=>E.draw('torus',M4.trs(OX+x,96,118,0,36,36,36,Math.PI/2,r.reel*(i?1:-1)),{tint:C('#2b2733')}));ledB(px+50,146,40,'#c9b2ff',on,7);
 // pantallas de pared: las dos resoluciones (Martina y Emma), paso a paso
 const RES=resol();[0,1].forEach(who=>{const px=PANX[who],L=RES[who],shown=r.rev?r.rev[who]:0;const bad=who===P.bad,mark=r.errFound;
  B(px,Y0+3,4,PANW+10,5,PANH+8,'#2d2840');
  SCR('res'+who,px,Y0+7,8+PANH/2,PANW,PANH,0,300,124,(g,w,h)=>{g.fillStyle='#1b1630';rr(g,1,1,w-2,h-2,10);g.fill();g.strokeStyle=mark?(bad?'#e2574c':'#7fe0b0'):INK[who?2:0];g.lineWidth=3;g.stroke();g.fillStyle='rgba(255,255,255,.04)';for(let y=2;y<h;y+=4)g.fillRect(0,y,w,1);
   g.fillStyle=mark?(bad?'#c0392b':'#2e7d4f'):INK[who?2:0];rr(g,8,5,w-16,17,6);g.fill();txt(g,mark?TECH[who].toUpperCase()+(bad?' · ✕ PASO 2 CON ERROR':' · ✓ CORRECTA'):'RESOLUCIÓN DE '+TECH[who].toUpperCase(),w/2,14,11,'#fff','center',700);
   if(!shown){txt(g,r.playing?'…':'— sin datos —',w/2,h/2+10,14,'#6f6890','center',700);return;}
   for(let k=0;k<Math.min(shown,L.length);k++){const y=36+k*17.4,isE=mark&&bad&&k===1;const kk=r.revK?clamp(r.revK[who][k]||1,0,1):1;g.globalAlpha=kk;
    txt(g,(k+1)+'',16,y,10,'#8a82ad','center',700);fitTxt(g,L[k],w/2+6,y,17,isE?'#ff9b8f':k===L.length-1&&mark?(bad?'#ff9b8f':'#c9f7d8'):'#efe9ff',w-50,700);
    if(isE){g.strokeStyle='#e2574c';g.lineWidth=2.5;g.beginPath();g.moveTo(34,y+1);g.lineTo(w-20,y-1);g.stroke();txt(g,'✕',w-14,y,14,'#e2574c','center',700);}g.globalAlpha=1;}
},{glow:.35});
  if(r.playing&&shown<L.length&&r.revWho===who){const k=(T*2)%1;E.draw('box',M4.trs(OX+(px+180)/2,60+k*4,(Y0+112)/2,0,Math.abs(px-180),2,2,0,0),{tint:C('#c9b2ff'),unlit:true,alpha:.25,add:true,cast:false,order:3});}});
 // mesa de análisis (a la izquierda, junto al proyector)
 {const d=DESK,cx=d.x+d.w/2,cy=d.y+d.h/2;B(cx,cy,0,d.w,d.h,34,'#5b4a66');B(cx,cy,34,d.w+6,d.h+6,3,'#7a6890');[[d.x+8,d.y+8],[d.x+d.w-8,d.y+8],[d.x+8,d.y+d.h-8],[d.x+d.w-8,d.y+d.h-8]].forEach(([x,y])=>B(x,y,0,5,5,34,'#3b3552'));
  B(cx-26,cy,37,34,24,1,'#fbf7ee',{rz:.08});B(cx-26,cy,38,30,2,1,INK[0]);B(cx+8,cy,37,34,24,1,'#fbf7ee',{rz:-.06});B(cx+8,cy,38,30,2,1,INK[2]);
  B(cx+40,cy-10,37,4,4,26,'#8b979f');B(cx+40,cy-4,62,14,10,6,'#f2b23a',{emit:[.6,.4,.1],glow:.6});E.light(OX+cx,70,cy,120,[1,.8,.5]);
  const live=S.inv.includes('registro')&&r.played&&!r.errFound;SCR('desk',cx,d.y+d.h+2,30,134,26,.5,240,46,(g,w,h)=>{crt(g,w,h,r.errFound?'#123522':'#1c1830');txt(g,r.errFound?'ANÁLISIS ✓':'MESA DE ANÁLISIS',w/2,h/2+1,22,r.errFound?'#7fe0b0':live?'#ffe2a6':'#8b84a6','center',700);},{glow:.5});
  if(live)ledB(cx,cy,72,'#f2b23a',Math.sin(T*6)>0,9);}
 if(OBJ[3].find(o=>o.id==='bench4'))drawBench3(OBJ[3].find(o=>o.id==='bench4'),S.r4.bench,3,S.r4.lock1);if(OBJ[3].find(o=>o.id==='st4L')){['st4L','st4R'].forEach((id,i)=>drawStation3(OBJ[3].find(o=>o.id===id),i,S.r4.bench));drawLever3(OBJ[3].find(o=>o.id==='lev4'));}
 // cápsula de rescate
 const cx=812,cy=270;B(cx,cy,0,158,158,18,'#8d8aa8',{mesh:'cyl'});B(cx,cy,18,134,134,4,'#3b3552',{mesh:'cyl'});
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2+T*.6;ledB(cx+Math.cos(a)*72,cy+Math.sin(a)*72*.9,16,'#c9b2ff',(i+((T*6)|0))%3===0||S.ended,5);}
 B(cx,cy,132,144,144,14,'#8d8aa8',{mesh:'cyl'});B(cx,cy,130,126,126,4,'#c9b2ff',{mesh:'cyl',emit:[.3,.2,.5],glow:.7});
 [[-1,r.lk1,r.lock1],[1,r.lk2,r.lock2]].forEach(([sd,k,on])=>{const bx=cx+sd*(64+k*30);B(bx,cy+34,0,22,22,124,on?'#7fbf98':'#c9d1d6');for(let i=0;i<3;i++)B(bx,cy+46,22+i*32,14,2,12,'#6f7c85');ledB(bx,cy+34,130,on?'#7fe0b0':'#e2574c',true,9);
  E.draw('plane',M4.trs(OX+bx,124.5,cy+34,0,16,1,16),{tex:signTex('lk'+sd,sd<0?'1':'2','','#24313a'),et:.3});});
 if(S.r4.cap<1){const k=ease(S.r4.cap);B(cx,cy,22+k*120,100,100,108,'#bfe0ff',{mesh:'cyl',alpha:.22*(1-k),emit:[.05,.08,.14],order:5,cast:false});B(cx-30,cy+46,30+k*140,6,6,100,'#ffffff',{alpha:.35*(1-k),unlit:true,order:6,cast:false});}
 E.light(OX+cx,120,cy,240,mulc(C('#b48cff'),.9+S.lightUp*.6));if(S.r4.cap<1)E.light(OX+cx,60,cy+30,150,[.75,.9,1.1]);
 if(S.lightUp>0)for(let i=0;i<7;i++){const a=i/7*Math.PI*2+T*.25;E.draw('box',M4.trs(OX+cx+Math.cos(a)*40,20,cy+Math.sin(a)*30,-a+Math.PI/2,10,300,2,0,.32),{tint:C(i%2?'#ffffff':'#c9b2ff'),unlit:true,alpha:.1*S.lightUp,add:true,cast:false,order:3,noCull:true});}
 // dial y consola
 const dl=OBJ[3].find(o=>o.id==='dial');if(dl){const dx=dl.x+dl.w/2,dy=dl.y+dl.h/2;B(dx,dy,0,30,30,34,'#8d8aa8',{mesh:'cyl'});B(dx,dy,34,22,22,6,'#3b3552',{mesh:'cyl'});
 SCR('dial',dx,dy+8,46,40,28,.9,60,42,(g,w,h)=>{crt(g,w,h,'#1c1830');txt(g,r.dialV==null?'?':String(r.dialV),w/2,h/2+2,28,r.checked?'#7fe0b0':r.lock1?'#e7dcff':'#8b84a6','center',700);},{glow:.7});ledB(dx,dy+16,4,r.checked?'#7fe0b0':'#e2574c',true,5);}
 const co=OBJ[3].find(o=>o.id==='console');const ccx=co.x+co.w/2,ccy=co.y+co.h/2;MD('s:computer-wide',ccx,ccy+6,0,120);
 const words=r.slots.map(i=>i!==null?WORDS[i]:'____');
 const nf=r.slots.filter(v=>v!==null).length;SCR('cons',ccx,ccy-30,52,150,36,.6,300,74,(g,w,h)=>{cardBg(g,w,h,r.cmsg==='ok'?'#3aa65a':r.cmsg==='bad'?'#e2574c':ROOMCOL[3]);if(!nf&&!r.justified){txt(g,'FRASE 0/4',w/2,26,24,'#56656f','center',700);g.setLineDash([5,4]);g.lineWidth=2.5;g.strokeStyle='#a99fc4';for(let i=0;i<4;i++){rr(g,22+i*66,44,56,20,6);g.stroke();}g.setLineDash([]);return;}[words.slice(0,2).join(' '),words.slice(2).join(' ')].forEach((l,i)=>fitTxt(g,l,w/2,22+i*26,19,'#24313a',w-20,700,FB));for(let i=0;i<4;i++){g.fillStyle=r.justified||r.slots[i]!==null?'#3aa65a':'#c9c1ad';circ(g,w/2-45+i*30,66,4);g.fill();}});
 MD('s:container-tall',890,520,0,44);MD('f:pipe-glass-large',880,470,0,36);}

function drawBeacon3(ri){const b=OBJ[ri].find(o=>o.id==='beacon');if(!b)return;const bx2=b.x+14,by2=b.y+13;B(bx2,by2,0,26,26,6,'#3b3552',{mesh:'cyl'});B(bx2,by2,6,18,18,2,'#c9b2ff',{mesh:'cyl',unlit:true,emit:[.4,.3,.8],glow:.8});E.draw('cone',M4.trs(OX+bx2,6,by2,0,30,44,30),{tint:C('#c9b2ff'),alpha:.12,add:true,unlit:true,cast:false,order:3,noCull:true});MD('c:character-robot',bx2,by2,12+Math.sin(T*2)*2,40,T*.6,{tint:[.75,.6,1.1],emit:[.25,.15,.45],alpha:.6+.15*Math.sin(T*9),cast:false,order:4});ledB(bx2+14,by2+10,6,'#e2574c',Math.sin(T*4)>0,4);E.light(OX+b.x+14,30,b.y+13,90,[.5,.3,.9]);
 if(logHolo&&logHolo.room===ri){E.draw('cone',M4.trs(OX+b.x+14,20,b.y+13,0,46,70,46),{tint:C('#8d6ad8'),alpha:.18,add:true,unlit:true,cast:false,order:1});drawX3(X,1/60,true,b.x+14,b.y+13,26);}}

function drawParts3(){parts.forEach(p=>{if(p.y0===undefined){p.y0=p.y;p.hb=p.hb??(p.k==='puff'?(p.r<5?3:20):p.k==='unit'?30:28);}const a=clamp(p.life/p.max,0,1);const x=p.x,z=p.y0+(p.y-p.y0)*.3,h=Math.max(2,p.hb+(p.y0-p.y));
 if(p.k==='puff')B(x,z,h,p.r*2*(1.8-a*.8),p.r*2*(1.8-a*.8),p.r*2*(1.8-a*.8),'#ffffff',{mesh:'sph',alpha:.35*a,unlit:true,cast:false,order:4});
 else if(p.k==='spark')B(x,z,h,4,4,4,p.col,{emit:mulc(C(p.col.length===7?p.col:'#ffd36b'),1),unlit:true,glow:1,alpha:a,add:true,cast:false,order:4});
 else if(p.k==='conf'||p.k==='paper')B(x,z,h,p.r*2,p.r,1.5,p.col,{rx:p.rot,rz:p.rot*.7,ry:p.rot*.3,alpha:Math.min(1,a*2),cast:false,et:.3});
 else if(p.k==='unit')B(x,z,h,10,10,7,'#2f8fd8',{alpha:a,cast:false});});}

function drawRoom3(ri,active,dt){OX=ri*RS;drawShell(ri);[room0,room1,room2,room3][ri](dt);drawBeacon3(ri);
 ITEMS.forEach(it=>{if(it.room!==ri||it.carrier!==null||it.slot==='lector')return;const z=it.anim?Math.sin(clamp(it.anim.t/it.anim.d,0,1)*Math.PI)*(it.anim.hz||28):it.slot?0:Math.sin(T*2+it.ph)*1.5+2;
  const base=it.slot&&ri===0?(it.kind==='clamp'?6:0.5):ri===2&&!it.slot&&!it.anim&&it.x>790&&it.y<230?8:0;drawItem3(it,it.x,it.y,base+z,false,0);
  if(!it.slot&&!it.anim&&((T+it.ph)%3.2)<.5){const k=((T+it.ph)%3.2)/.5;B(it.x,it.y,base+z+8,4,4,4,'#ffffff',{mesh:'sph',emit:[1,1,1],glow:1,alpha:1-k,add:true,cast:false});}});
 if(active&&mode!=='menu')PL.forEach(p=>drawTech3(p,dt));
 if(mode==='menu'&&ri===3)drawMenuActors(dt);
 if(ri===3||(X.mode==='follow'&&active))drawX3(X,dt,false);
 drawFX(ri,dt);drawLife(ri,dt);
 if(active)drawParts3();}

const MA=[{k:CHARK[0],x:770,y:410,a:Math.PI*.42,an:{}},{k:CHARK[1],x:850,y:425,a:Math.PI*.58,an:{}}];
function drawMenuActors(dt){MA.forEach((m,i)=>{const cyc=(T*.25+i*.5)%3;animState(m.an,cyc<.35?'emote-yes':cyc<1.6?'idle':'interact-right',cyc>=.35,1);const J=animPose(m.an,dt,0);MD(m.k,m.x,m.y,0,86,Math.PI/2-m.a,{joints:J});});
}
/* ---------- cámara ---------- */
const CAM3={fx0:480,x:480,y:300,yaw:0,pitch:.74,dist:1080,fov:.52};
function camUpdate(){let base=(mode==='menu'?3:S.room)*RS;if(trans){const k=ease(clamp(trans.k,0,1));base=RM?(k<.5?trans.from:trans.to)*RS:lerp(trans.from*RS,trans.to*RS,k);}
 const sh=S.shake>0&&!RM?(Math.random()-.5)*S.shake*10:0;const menu=mode==='menu';
 const yaw=menu?Math.sin(T*.15)*.22:0,pitch=menu?.62+Math.sin(T*.1)*.04:.74;
 let fx=cam.x,fy=cam.y;if(!menu&&cam.ts<1.01&&PL&&PL.length){const ax=PL.reduce((a,p)=>a+p.x,0)/PL.length,ay=PL.reduce((a,p)=>a+p.y,0)/PL.length;const spread=PL.length>1?Math.abs(PL[0].x-PL[1].x):0;const lim=S.room===3?0:Math.max(0,80-spread*.3);CAM3.fx=lerp(CAM3.fx??480,480+clamp(ax-480,-lim,lim),RM?1:.06);CAM3.fy=lerp(CAM3.fy??300,S.room===3?300:300+clamp(ay-330,-30,20),RM?1:.06);fx=CAM3.fx;fy=CAM3.fy;}
 if(CIN){const k=clamp(CIN.t/CIN.dur,0,1),u=ease(clamp((k-.28)/.6,0,1));const cx=lerp(3*RS+812,0+CAM3.fx0,u),cz=lerp(282,330,u);E.setCam(cx,0,cz+lerp(30,44,u),lerp(.5,.74,u),lerp(560,965,u),.52,lerp(Math.sin(CIN.t*.6)*.4-.2,0,u));return;}
 if(S.ended&&S.cine&&S.room===3){FIN.t+=1/60;E.setCam(3*RS+700,0,300,.68,lerp(1000,800,Math.min(1,FIN.t/3)),.52,Math.sin(FIN.t*.3)*.32);return;}
 const z=(1+(cam.s-1)*.6)*(1+S.punch*1.2);E.setCam(base+fx+sh,0,fy+(menu?30:20)+sh*.5,pitch,(menu?1000:S.room===3?1090:965)/z,.52,yaw);}

/* ---------- UI en pantalla (canvas 2D encima) ---------- */
function headOf(p,h=96){const s=P3(p.x,p.y,h+(p.z||0));return s||[p.x,p.y];}
function render(){const now=performance.now()/1000;const dt=clamp(now-(render.l||now),0,.05);render.lc=render.l||now;render.l=now;FR++;
 ctx.setTransform(SCALE,0,0,SCALE,0,0);ctx.clearRect(0,0,W,H);if(!G3)return;
 const lu=S.lightUp;E.begin();E.setEnv({sky:lerpC(C('#4a4672'),C('#5f5b88'),lu),gnd:lerpC(C('#1c1624'),C('#2a2232'),lu),rim:C('#6a5cff'),bg:C('#0e0c18'),grade:[1,.55,.95],bloom:.6});
 if(CIN){CIN.t+=clamp(now-(render.lc||now),0,.25);if(CIN.t>=CIN.dur){CIN=null;S.cine=false;}}
 stage.classList.toggle('cine',!!(CIN||(S.cine&&S.ended)));if(mode==='play')watchEvents();
 const showR=mode==='menu'?3:trans&&trans.fade?(trans.k<.5?trans.from:trans.to):S.room;if(showR===4)extEnv();
 camUpdate();const ri=S.room;E.setLight(showR===4?[0.45,-1.1,-0.5]:[0.5,-1.15,-0.42],showR===4?[.5,.58,.85]:mulc([1,.88,.74],.66+lu*.1),lightBox(showR));
 PA.draw=FR%2===0;
 if(FR%2===1||!decal.t)paintDecal(mode==='menu'?3:ri);
 if(CIN){if(ri===4)drawRoom3(4,true,dt);else for(let i=3;i>=0;i--)drawRoom3(i,i===ri,dt);}else if(trans){drawRoom3(trans.from,false,dt);drawRoom3(trans.to,true,dt);}else drawRoom3(mode==='menu'?3:ri,true,dt);
 if(FR%2===1)E.upd(decal.t,decal.c);if(PA.draw)E.upd(PA.t,PA.c);
 E.end(T,fadeK());
 // capa de interfaz
 if(mode==='play'&&!trans&&$('ending').hidden){
  const tags=[];PL.forEach(p=>{const hd=headOf(p);let top=hd[1]-14;if(p.focus&&!p.dial&&!S.cine){ctx.font=`700 13px "${FD}", system-ui, sans-serif`;const w=ctx.measureText(p.focus.verb).width+40;tags.push({p,k:'f',x:clamp(hd[0],w/2+6,W-w/2-6),y:top,w,h:28,hx:hd[0]});top-=36;}
   if(p.bubble){ctx.font=`700 13px "${FB}", system-ui, sans-serif`;const w=Math.min(270,ctx.measureText(p.bubble.text).width+24);tags.push({p,k:'b',x:clamp(hd[0],w/2+6,W-w/2-6),y:top-6,w,h:30,hx:hd[0]});}});
  for(let it=0;it<3;it++)for(let i=0;i<tags.length;i++)for(let j=i+1;j<tags.length;j++){const a=tags[i],b=tags[j];if(a.p===b.p)continue;if(Math.abs(a.x-b.x)<(a.w+b.w)/2+4&&Math.abs(a.y-b.y)<(a.h+b.h)/2+3){b.y=a.y-(a.h+b.h)/2-4;tags.filter(t=>t.p===b.p&&t!==b&&t.y<b.y+1).forEach(t=>t.y=b.y-(b.h+t.h)/2-4);}}
  tags.forEach(t=>{if(t.k==='f')drawFocus(t.p,t.x,t.y,t.w);else drawBubble(t.x,t.y,t.p.bubble,PCOL[t.p.i],t.w,t.hx);});
  PL.forEach(p=>{if(p.dial)drawDial(p);});PL.forEach(p=>{if(p.emote)drawEmote(p);});}
 if(S.room===3&&X.mode==='sleep'&&mode!=='menu'){const s=P3(X.x,X.y,96);if(s){ctx.globalAlpha=.6+Math.sin(T*2)*.3;txt(ctx,'z',s[0]+16,s[1]-(T*8%12),15,'#e7dcff','center',700);txt(ctx,'z',s[0]+26,s[1]-10-((T*8+6)%12),11,'#e7dcff','center',700);ctx.globalAlpha=1;}}}
function lerpC(a,b,k){return[lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)];}
function drawFocus(p,bx,by,tw){const f=p.focus,col=PCOL[p.i];const key=solo?'E':p.i?'⏎':'E';const pop=Math.min(1,(f.t||0)*8);const s=easeBack(pop);ctx.save();ctx.translate(bx,by);ctx.scale(s,s);
 ctx.fillStyle='rgba(10,8,20,.35)';rr(ctx,-tw/2+2,-12,tw,28,14);ctx.fill();ctx.fillStyle='#fbf7ee';rr(ctx,-tw/2,-15,tw,28,14);ctx.fill();ctx.lineWidth=2.5;ctx.strokeStyle=col;ctx.stroke();
 ctx.fillStyle=col;circ(ctx,-tw/2+14,-1,10);ctx.fill();txt(ctx,key,-tw/2+14,0,12,'#fff','center',700);txt(ctx,f.verb,12,0,13,'#24313a','center',700);ctx.restore();}
function drawBubble(bx,by,b,col,tw,x){const a=clamp(Math.min(b.t*6,(b.life-b.t)*3),0,1);if(a<=0)return;ctx.save();ctx.globalAlpha=a;by=Math.max(70,by);const s=easeBack(Math.min(1,b.t*5));ctx.translate(bx,by);ctx.scale(s,s);
 ctx.fillStyle='rgba(10,8,20,.35)';rr(ctx,-tw/2+2,-13,tw,30,12);ctx.fill();ctx.fillStyle='#fff';rr(ctx,-tw/2,-16,tw,30,12);ctx.fill();ctx.lineWidth=2.5;ctx.strokeStyle=col;ctx.stroke();const tx=clamp(x-bx,-tw/2+14,tw/2-14);ctx.beginPath();ctx.moveTo(tx-6,13);ctx.lineTo(tx,21);ctx.lineTo(tx+6,13);ctx.fillStyle='#fff';ctx.fill();
 fitTxt(ctx,b.text,0,-1,13,'#24313a',tw-16,700,FB);ctx.restore();}
function drawEmote(p){const e=p.emote;const a=clamp(e.t*4,0,1)*clamp((e.life-e.t)*3,0,1);const hd=headOf(p,80);ctx.save();ctx.globalAlpha=a;const x=hd[0]+22,y=hd[1]-Math.sin(clamp(e.t*4,0,1)*Math.PI)*6;disc(ctx,x,y,11,e.k==='?'?'#e2574c':e.k==='!'?'#f2b23a':'#3aa65a',{sh:2,lw:2.5});txt(ctx,e.k==='ok'?'✓':e.k,x,y+1,13,'#fff','center',700);ctx.restore();}

/* ---------- arranque del motor 3D ---------- */
function b64buf(s){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer;}
function init3D(done){const imgs={};let n=0;const ks=Object.keys(TEXB);ks.forEach(k=>{const im=new Image();im.onload=()=>{if(++n===ks.length)go();};im.src=TEXB[k];imgs[k]=im;});
 function go(){try{if(!E.init(GLC,PACK3,b64buf(BIN3),imgs))throw new Error('webgl2');}catch(err){console.error(err);$('nogl').hidden=false;return;}E.rigInit();
  PA.c=document.createElement('canvas');PA.c.width=PA.W;PA.c.height=PA.H;PA.g=PA.c.getContext('2d');PA.t=E.texFrom(PA.c);
  decal.c=document.createElement('canvas');decal.c.width=W*DSC;decal.c.height=H*DSC;decal.g=decal.c.getContext('2d');decal.t=E.texFrom(decal.c);
  for(let i=0;i<4;i++)floorT[i]=paintFloor(i);G3=true;fit();portraits();done&&done();}}
// retratos renderizados con el propio motor
function portraits(){const shots=[['faceA','c:character-female-b','#d9f2e0'],['faceB','c:character-male-e','#d6e9f8'],['faceCtl','c:character-female-e','#e7def8'],['logoX','c:character-robot','#e7def8']];
 const pose=E.newPose();E.sample('idle',.2,true,pose);const J=E.joints(pose);E.resize(256,256,1);
 shots.forEach(([id,k,bg])=>{E.begin();E.setEnv({sky:[.85,.82,.95],gnd:[.35,.3,.4],rim:[.5,.45,.9],bg:bg?C(bg):[0,0,0],grade:[1,.6,.9],bloom:.2});E.setLight([0.4,-1,-0.8],[.9,.85,.8],[-100,100,-100,100]);
  E.setCam(0,k==='c:character-robot'?52:50,0,.14,k==='c:character-robot'?120:105,.5,-.35);E.draw(k,M4.trs(0,0,0,0,86),{joints:J});E.end(0,1);
  const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.drawImage(GLC,0,0,256,256,0,0,128,128);const el=$(id);if(el)el.src=c.toDataURL();});
 GLC.width=0;fit();}

/* ================= v7: efectos, vida, cinemáticas y sonido por sala ================= */
const FX=[];
function fx(o){if(RM&&o.k!=='ring')return;FX.push(Object.assign({t:0},o));}
function play3(k,x,y,v=1,rate=1,ri=S.room){if(!AU.c||!AU.buf[k]||ri!==S.room)return;const A=AU.c,s=A.createBufferSource();s.buffer=AU.buf[k];s.playbackRate.value=rate;const g=A.createGain();
 const lx=PL&&PL.length?PL.reduce((a,p)=>a+p.x,0)/PL.length:480,ly=PL&&PL.length?PL.reduce((a,p)=>a+p.y,0)/PL.length:300;g.gain.value=v*clamp(1.25-Math.hypot(x-lx,y-ly)/650,.3,1);s.connect(g);
 if(A.createStereoPanner){const pn=A.createStereoPanner();const sp=P3(x,y,20);pn.pan.value=sp?clamp(sp[0]/W*2-1,-1,1)*.75:0;g.connect(pn);pn.connect(AU.sfxG);}else g.connect(AU.sfxG);s.start();}
SFX.step=function(p){if(p)play3('step'+((Math.random()*3)|0),p.x,p.y,.2,1+Math.random()*.15);else play('step0',.18);};
function drawFX(ri,dt){for(let i=FX.length-1;i>=0;i--){const f=FX[i];f.t+=dt;const k=f.t/f.dur;if(k>=1){FX.splice(i,1);continue;}if(f.ri!==ri)continue;const c=C(f.col||'#ffffff');
 if(f.k==='ring'){const r=(f.r||160)*ease(k);E.draw('torus',M4.trs(OX+f.x,(f.h||3),f.y,0,r*2,(f.th||20),r*2*(f.sq||1)),{tint:c,unlit:true,emit:mulc(c,.6),alpha:.7*(1-k),add:true,cast:false,order:3});}
 else if(f.k==='pillar'){const a=Math.sin(k*Math.PI);E.draw('cyl',M4.trs(OX+f.x,0,f.y,0,(f.r||90)*(1+k*.3),f.hh||320,(f.r||90)*(1+k*.3)),{tint:c,unlit:true,alpha:.22*a,add:true,cast:false,order:3,noCull:true});E.light(OX+f.x,80,f.y,260*a,mulc(c,1.2*a));}
 else if(f.k==='sweep'){const x=lerp(f.x0,f.x1,ease(k));E.draw('quad',M4.trs(OX+x,0,f.y,Math.PI/2,f.w||90,f.hh||90,1),{tint:c,unlit:true,alpha:.45*Math.sin(k*Math.PI),add:true,cast:false,order:3,noCull:true});E.light(OX+x,40,f.y,160,mulc(c,.9));if(Math.random()<dt*20)sparks(x,f.y+(Math.random()-.5)*60,2,f.col);}}}
// eventos de éxito (detectados por cambio de estado)
const EVW=[
 ['r1',()=>S.r1.done,0,()=>{fx({k:'sweep',ri:0,x0:262,x1:690,y:272,col:'#ffcf6a',dur:1.6});fx({k:'ring',ri:0,x:480,y:272,col:'#f2b23a',r:300,sq:.45,dur:1.2});play3('laser',480,272,.6,.8);}],
 ['motor',()=>S.r2.started,1,()=>{fx({k:'ring',ri:1,x:738,y:150,col:'#f08a32',r:220,dur:1.2});fx({k:'pillar',ri:1,x:738,y:120,col:'#ffb060',r:120,hh:200,dur:1.4});}],
 ['cal1',()=>S.r2.cal>=1,1,()=>fx({k:'ring',ri:1,x:480,y:262,col:'#7fe0b0',r:180,sq:.5,dur:1})],
 ['cal2',()=>S.r2.cal>=2,1,()=>{fx({k:'ring',ri:1,x:480,y:262,col:'#7fe0b0',r:260,sq:.5,dur:1.2});fx({k:'pillar',ri:1,x:480,y:262,col:'#7fe0b0',r:150,hh:160,dur:1.2});}],
 ['bal',()=>S.r3.solved,2,()=>{fx({k:'ring',ri:2,x:480,y:280,col:'#6fc0ff',r:320,sq:.6,dur:1.4});fx({k:'pillar',ri:2,x:480,y:230,col:'#9fe8ff',r:80,hh:260,dur:1.6});play3('bell',480,280,.4,1.2);}],
 ['lect',()=>S.r3.checked,2,()=>{fx({k:'ring',ri:2,x:810,y:430,col:'#7fe0b0',r:120,dur:1});play3('bell',810,430,.35,1.5);}],
 ['holo',()=>S.r4.errFound,3,()=>fx({k:'ring',ri:3,x:130,y:192,col:'#7fe0b0',r:120,dur:.9})],
 ['lock1',()=>S.r4.lock1,3,()=>{fx({k:'pillar',ri:3,x:736,y:322,col:'#7fe0b0',r:40,hh:220,dur:1.2});fx({k:'ring',ri:3,x:812,y:282,col:'#7fe0b0',r:150,dur:1.2});}],
 ['lock2',()=>S.r4.lock2,3,()=>{fx({k:'pillar',ri:3,x:888,y:322,col:'#7fe0b0',r:40,hh:220,dur:1.2});fx({k:'ring',ri:3,x:812,y:282,col:'#b48cff',r:220,dur:1.4});}],
 ['d0',()=>S.doors[0].open,0,()=>fx({k:'ring',ri:0,x:X1,y:DCY,col:'#f08a32',r:120,dur:1})],
 ['d1',()=>S.doors[1].open,1,()=>fx({k:'ring',ri:1,x:X1,y:DCY,col:'#2f8fd8',r:120,dur:1})],
 ['d2',()=>S.doors[2].open,2,()=>fx({k:'ring',ri:2,x:X1,y:DCY,col:'#b48cff',r:120,dur:1})],
];let EVS={s:null,prev:{}};
function watchEvents(){if(EVS.s!==S){EVS={s:S,prev:{}};EVW.forEach(([k,f])=>EVS.prev[k]=!!f());FX.length=0;return;}EVW.forEach(([k,f,ri,go])=>{const v=!!f();if(v&&!EVS.prev[k])go();EVS.prev[k]=v;});}
// vida ambiental: dron con foco, chispas de un cable roto, vapor y goteo
const LIFE={spark:[[118,182],[880,436],[114,520],[560,540]],steam:[[880,150],[300,118],[860,500],[640,118]],nS:2,nV:3,nD:4};
function drawLife(ri,dt){if(mode==='menu'&&ri!==3)return;const a=T*.22+ri*1.7,dx=480+Math.cos(a)*320,dy=230+Math.sin(a*2)*70,dh=128+Math.sin(T*1.7+ri)*8;const ang=Math.atan2(Math.cos(a*2)*140,-Math.sin(a)*320);
 MD('f:oopi',dx,dy,dh,26,Math.PI/2-ang,{});E.draw('cone',M4.trs(OX+dx,0,dy,0,90,dh,90),{tint:C('#fff1c4'),alpha:.06,add:true,unlit:true,cast:false,order:2});B(dx,dy,dh-4,6,6,6,'#fff1c4',{mesh:'sph',unlit:true,emit:[1,.9,.6],glow:1});
 if(ri!==S.room||mode!=='play'||RM)return;LIFE.nS-=dt;LIFE.nV-=dt;LIFE.nD-=dt;
 if(LIFE.nS<=0){LIFE.nS=2+Math.random()*3;const[x,y]=LIFE.spark[ri];sparks(x,y,5+(Math.random()*5|0),'#ffd36b');play3('tick',x,y,.25,1.8+Math.random()*.4);if(Math.random()<.5)later(.12,()=>sparks(x,y,3,'#ffd36b'));}
 if(LIFE.nV<=0){LIFE.nV=3+Math.random()*3;const[x,y]=LIFE.steam[ri];puff(x,y,3);play3('force',x,y,.08,.5);}
 if(LIFE.nD<=0){LIFE.nD=3+Math.random()*4;if(ri>=2)play3('tick',300+Math.random()*400,150,.12,.45+Math.random()*.1);}}
// cinemática de entrada
let CIN=null;
function introCine(){if(RM)return;CIN={t:0,dur:5.4};S.cine=true;later(.3,()=>sub('Control','Estación Álgebra, 23:58. X dejó de responder justo después de que alguien corrigiera su registro. Encuéntrenlo.',5,ROOMCOL[3]));later(1.9,()=>SFX.whoosh());}
function skipCine(){if(CIN&&CIN.t>.4)CIN.t=CIN.dur;}
addEventListener('keydown',()=>skipCine(),true);addEventListener('pointerdown',()=>skipCine(),true);
// música por sala (crece con el progreso)
const MUS=[{ch:[[261.6,329.6,392,493.9],[220,261.6,329.6,392],[174.6,220,261.6,329.6],[196,246.9,293.7,392]],pen:[523.3,587.3,659.3,784,880,1046.5],bar:6.4,kick:0},
 {ch:[[146.8,220,261.6,329.6],[130.8,196,261.6,329.6],[164.8,246.9,293.7,392],[146.8,220,293.7,349.2]],pen:[587.3,659.3,698.5,784,880],bar:4.8,kick:1},
 {ch:[[174.6,261.6,349.2,440],[196,293.7,392,493.9],[164.8,246.9,329.6,440],[174.6,220,329.6,392]],pen:[698.5,784,880,987.8,1046.5],bar:7.2,kick:0},
 {ch:[[110,164.8,220,261.6],[87.3,174.6,220,261.6],[98,146.8,196,246.9],[82.4,164.8,207.7,246.9]],pen:[440,493.9,523.3,659.3,830.6],bar:6.4,kick:2}];
function progress(){const ri=S.room;return ri===0?['n3','nx','n9','n255'].filter(z=>S.r1.slots[z]).length/4:ri===1?(S.r2.installed+S.r2.cal)/4:ri===2?(S.r3.solved?.6:0)+(S.r3.checked?.4:0):(S.r4.errFound?.25:0)+(S.r4.lock1?.35:0)+(S.r4.lock2?.4:0);}
function kick(at,v){const A=AU.c,o=A.createOscillator();o.type='sine';o.frequency.setValueAtTime(90,at);o.frequency.exponentialRampToValueAtTime(38,at+.18);const g=A.createGain();g.gain.setValueAtTime(v,at);g.gain.exponentialRampToValueAtTime(.0001,at+.3);o.connect(g);g.connect(AU.musG);o.start(at);o.stop(at+.32);}
music=function(){if(!AU.c||!AU.mus)return;const A=AU.c;if(A.currentTime<AU.next-.2)return;const at=Math.max(AU.next,A.currentTime+.05);const win=S&&S.lightUp>.1;
 const M=win?MUS[0]:MUS[mode==='play'?S.room:0];const pr=mode==='play'&&!win?progress():win?1:.3;const oct=win?1:.5;
 pad(M.ch[AU.bar%4].map(f=>f*oct),at,M.bar*1.12,(win?.03:.02)+pr*.008);const n=2+Math.round(pr*4)+(win?2:0);for(let i=0;i<n;i++)pluck(M.pen[(hash(AU.bar,i)*M.pen.length)|0]*oct*(S.room===3&&!win?1:1),at+.4+i*(M.bar/n),.018+pr*.008);
 if(mode==='play'&&M.kick&&!win&&pr>0){const beats=M.kick===1?8:4;for(let i=0;i<beats;i++)kick(at+i*M.bar/beats,.05+pr*.04);}
 AU.bar++;AU.next=at+M.bar;};
const _enterRoom=enterRoom;enterRoom=function(){_enterRoom();if(AU.c){AU.next=AU.c.currentTime+.1;if(AU.hum)AU.hum.playbackRate.setTargetAtTime([1,.75,1.25,.62][S.room],AU.c.currentTime,.6);}};
// final ampliado
const _finale=finale;finale=function(){_finale();FIN.t=0;FIN.on=true;
 later(1.2,()=>fx({k:'pillar',ri:3,x:812,y:282,col:'#c9b2ff',r:150,hh:380,dur:2.4}));
 later(4.1,()=>{fx({k:'ring',ri:3,x:812,y:282,col:'#ffffff',r:420,dur:1.6});});
 [6.6,7.1,7.6,8.1].forEach((t,i)=>later(t,()=>{const x=[300,520,700,420][i],y=[200,170,220,260][i];parts.push(...Array.from({length:26},(_,k)=>{const a=k/26*Math.PI*2;return{k:'spark',x,y,vx:Math.cos(a)*170,vy:Math.sin(a)*170-60,life:1.1,max:1.1,r:3,col:['#ffd36b','#7fe0b0','#b48cff','#6fd0ff'][i],hb:140};}));play3('bong',x,y,.35,1.2+i*.1);}));};
const FIN={t:0,on:false};
