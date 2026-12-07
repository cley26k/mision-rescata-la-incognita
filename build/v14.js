/* ================= v14: historia clara, diálogos con clic, guías por sala, mundo lineal, salas rediseñadas y final con estadísticas ================= */

/* ---------- estilos y elementos nuevos ---------- */
(function(){const st=document.createElement('style');st.textContent=`
#stage{border-radius:0!important}
.inc i,#splash .go{animation:none!important;transform:none!important}
#sub{cursor:pointer}
#sub.wait{padding-bottom:1.7em!important}
#sub.wait::after{content:'Clic, E o Enter para seguir ▸';position:absolute;right:1.1em;bottom:.45em;font-size:.72em;font-weight:700;letter-spacing:.04em;color:#c9b2ff;animation:subNext 1.2s ease-in-out infinite}
@keyframes subNext{50%{opacity:.35;transform:translateX(3px)}}
.gdv{position:absolute;inset:0;z-index:40;display:grid;place-items:center;background:rgba(8,6,18,.72);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);padding:max(16px,2.5%)}
.gdv[hidden]{display:none}
.gcard{position:relative;width:min(44em,100%);max-height:100%;overflow:auto;background:rgba(24,20,40,.97);color:#efeaff;border:1px solid rgba(255,255,255,.14);border-radius:22px;box-shadow:0 24px 70px rgba(0,0,0,.5);padding:1.5em 1.7em 1.2em}
.gcard .gk{font-family:var(--f-disp);font-size:.74em;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#c9b2ff}
.gcard h2{margin:.25em 0 .5em;font-size:1.6em;line-height:1.15}
.gcard .gb{display:grid;grid-template-columns:auto 1fr;gap:1.1em;align-items:start}
.gcard .gb.noimg{grid-template-columns:1fr}
.gcard .gi{width:6.4em;height:6.4em;border-radius:18px;background:#2c2448;display:grid;place-items:center;overflow:hidden;box-shadow:inset 0 0 0 2px rgba(255,255,255,.08)}
.gcard .gi img{width:100%;height:100%;object-fit:cover}
.gcard .gi.big span{font-size:3em;font-weight:800;color:#ffd27a;line-height:1}
.gcard .gt{font-size:1.08em;line-height:1.5}
.gcard .gt p{margin:0 0 .7em}
.gcard .gt b{color:#ffd27a}
.gcard .gt .eqx{display:inline-block;font-family:var(--f-disp);font-weight:700;font-size:1.15em;background:rgba(255,255,255,.08);border-radius:10px;padding:.15em .55em;letter-spacing:.03em}
.gcard .chips{display:flex;flex-wrap:wrap;gap:.45em;margin:.3em 0 .6em}
.gcard .chip{border-radius:999px;padding:.25em .8em;font-weight:700;font-size:.92em;background:rgba(255,255,255,.08)}
.gcard .gf{display:flex;align-items:center;gap:.6em;margin-top:1em}
.gcard .dots{display:flex;gap:.35em;margin-right:auto}
.gcard .dots i{width:.55em;height:.55em;border-radius:50%;background:rgba(255,255,255,.22)}
.gcard .dots i.on{background:#ffd27a}
.gcard .gx{position:absolute;right:.8em;top:.7em;width:2.2em;height:2.2em;border-radius:50%;border:0;background:rgba(255,255,255,.08);color:#efeaff;font-size:1em;cursor:pointer}
.gcard .gl{list-style:none;padding:0;margin:.2em 0 0;display:grid;gap:.4em}
.gcard .gl button{width:100%;text-align:left;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#efeaff;border-radius:12px;padding:.6em .9em;font:inherit;font-weight:700;cursor:pointer}
.gcard .gl button:hover,.gcard .gl button:focus-visible{border-color:#ffd27a;outline:none}
#hintCard .gcard{border-top:6px solid #3aa65a;width:min(34em,100%)}
#hintCard .gk{color:#7fe0b0}
#endV{position:absolute;inset:0;z-index:38;display:flex;flex-direction:column;justify-content:space-between;align-items:center;pointer-events:none;padding:max(14px,2.4%) max(16px,3%)}
#endV[hidden]{display:none}
#endV .et{pointer-events:auto;text-align:center;background:rgba(14,11,26,.72);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.12);border-radius:22px;padding:.8em 1.6em;color:#fff}
#endV .et h2{margin:0;font-size:2.1em;line-height:1.1}
#endV .et p{margin:.3em 0 0;color:#d8d0f2;font-weight:700}
#endV .eb{pointer-events:auto;width:min(46em,100%);background:rgba(14,11,26,.86);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.12);border-radius:22px;padding:1em 1.3em;color:#efeaff}
#endV .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:.6em}
#endV .stat{background:rgba(255,255,255,.06);border-radius:14px;padding:.55em .5em;text-align:center}
#endV .stat b{display:block;font-family:var(--f-disp);font-size:1.7em;color:#ffd27a;line-height:1.1}
#endV .stat span{font-size:.82em;color:#cfc6ea;font-weight:700}
#endV .row{display:flex;gap:.6em;justify-content:center;margin-top:.8em;flex-wrap:wrap}
#endV .why{margin:.7em 0 0;font-size:.95em;line-height:1.45;color:#d8d0f2}
@media (max-width:640px){#endV .stats{grid-template-columns:repeat(2,1fr)}.gcard .gb{grid-template-columns:1fr}.gcard .gi{width:4.6em;height:4.6em}}
#bGuide svg{width:1.2em;height:1.2em}
`;document.head.appendChild(st);
 const mk=(id,html)=>{const d=document.createElement('div');d.id=id;d.className='gdv';d.hidden=true;d.innerHTML=html;stage.appendChild(d);return d;};
 mk('guide','<div class="gcard" role="dialog" aria-modal="true"><button class="gx" aria-label="Cerrar">✕</button><div class="gk"></div><h2></h2><div class="gb"><div class="gi"></div><div class="gt"></div></div><div class="gf"><div class="dots"></div><button class="btn" data-a="prev">← Atrás</button><button class="btn primary" data-a="next">Siguiente →</button></div></div>');
 mk('hintCard','<div class="gcard" role="dialog" aria-modal="true"><div class="gk">Pista de Oopi</div><h2></h2><div class="gb noimg"><div class="gt"></div></div><div class="gf"><div class="dots"></div><button class="btn primary" data-a="ok">Entendido</button></div></div>');
 const ev=document.createElement('div');ev.id='endV';ev.hidden=true;stage.appendChild(ev);
 const bl=$('bLog');if(bl)bl.insertAdjacentHTML('beforebegin','<button class="ib pe" id="bGuide" title="Instrucciones (I)" aria-label="Instrucciones"><svg viewBox="0 0 24 24" fill="none" stroke="#24313a" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5C6.5 4 9.5 4 12 6c2.5-2 5.5-2 8-.5V19c-2.5-1.5-5.5-1.5-8 .5-2.5-2-5.5-2-8-.5z"/><path d="M12 6v13.5"/></svg></button>');
})();

/* ---------- pantalla completa: el escenario ocupa toda la ventana y la cámara muestra más mundo en los bordes ---------- */
var VX=0,VY=0,VW=W,VH=H;
fit=function(){const iw=Math.max(320,innerWidth),ih=Math.max(240,innerHeight);const s=Math.min(iw/W,ih/H);VW=iw/s;VH=ih/s;VX=(VW-W)/2;VY=(VH-H)/2;
 stage.style.width=iw+'px';stage.style.height=ih+'px';stage.style.setProperty('--u',s.toFixed(3));const dpr=Math.min(2,devicePixelRatio||1);SCALE=s*dpr;
 cv.width=Math.round(VW*SCALE);cv.height=Math.round(VH*SCALE);if(G3){E.resize(VW,VH,Math.min(1.6,SCALE));E.view(VX,VY,H,VW,VH);}};
toScreen=function(e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*VW-VX,(e.clientY-r.top)/r.height*VH-VY];};
addEventListener('resize',()=>fit());

/* ---------- diálogos: más lentos, y las conversaciones esperan un clic ---------- */
var SUBW=null;
function subDur(s){return Math.max(s.sec||3,2.2+s.text.length/11);}
const _sub14=sub,_subSeq14=subSeq;
sub=function(who,text,sec,col){if(SUBW&&mode==='play'){subQ.push({who,text,sec:sec||3.6,col});return;}SUBW=null;_sub14(who,text,sec,col);};
subSeq=function(lines){SUBW=null;_subSeq14(lines);};
updSub=function(){const el=$('sub');if(SUBW)return;if(T<subUntil)return;
 if(subQ.length){const s=subQ.shift();$('subWho').textContent=s.who;$('subWho').style.background=s.col||'#24313a';$('subTxt').textContent=s.text;el.hidden=false;el.style.animation='none';void el.offsetHeight;el.style.animation='';
  el.classList.toggle('wait',!!s.wait);if(s.wait){SUBW=s;subUntil=T+1e6;}else subUntil=T+subDur(s);if(s.fn)s.fn();if(typeof babble==='function')babble(s.who,s.text.length);}
 else{el.hidden=true;el.classList.remove('wait');}};
function subNext(){if(SUBW){SUBW=null;subUntil=0;SFX.click();return true;}if(!$('sub').hidden&&subQ.length){subUntil=0;return true;}return false;}
function talking(){return !!SUBW;}
// una conversación: cada línea espera a que el jugador la lea
function talkSeq(lines){subSeq(lines.map(l=>Object.assign({},l,{wait:true})));}
$('sub').addEventListener('pointerdown',e=>{if(subNext()){e.stopPropagation();e.preventDefault();}});

/* ---------- guía por páginas (historia, instrucciones de cada sala) ---------- */
var GD=null;
function openGuide(pages,o={}){const g=$('guide');GD={pages,i:0,o};g.hidden=false;drawGuide();SFX.open();setTimeout(()=>{const b=g.querySelector('[data-a="next"]');b&&b.focus();},30);}
function drawGuide(){const g=$('guide'),pg=GD.pages[GD.i],n=GD.pages.length;
 g.querySelector('.gk').textContent=pg.k||GD.o.k||'';g.querySelector('h2').textContent=pg.t;
 const gi=g.querySelector('.gi'),gb=g.querySelector('.gb');gb.classList.toggle('noimg',!pg.img&&!pg.big);gi.className='gi'+(pg.big?' big':'');gi.innerHTML=pg.img?`<img src="${pg.img}" alt="">`:pg.big?`<span>${pg.big}</span>`:'';
 g.querySelector('.gt').innerHTML=pg.h;g.querySelector('.dots').innerHTML=GD.pages.map((_,i)=>`<i class="${i===GD.i?'on':''}"></i>`).join('');
 const pv=g.querySelector('[data-a="prev"]'),nx=g.querySelector('[data-a="next"]');pv.hidden=GD.i===0;nx.textContent=GD.i<n-1?'Siguiente →':(GD.o.last||'¡Entendido!');
 g.querySelector('.gx').hidden=!!GD.o.noClose;
 g.querySelectorAll('.gl button').forEach(b=>b.onclick=()=>{SFX.click();const f=GUIDE_PICK[b.dataset.g];if(f)f();});}
function guideStep(d){if(!GD)return;const n=GD.pages.length;if(d>0&&GD.i>=n-1){closeGuide(true);return;}GD.i=clamp(GD.i+d,0,n-1);SFX.click();drawGuide();}
function closeGuide(done){const g=$('guide');if(!GD)return;const o=GD.o;GD=null;g.hidden=true;SFX.close();cv.focus({preventScroll:true});if(o.onClose)o.onClose(!!done);}
(function(){const g=$('guide');g.querySelector('[data-a="prev"]').onclick=()=>guideStep(-1);g.querySelector('[data-a="next"]').onclick=()=>guideStep(1);g.querySelector('.gx').onclick=()=>closeGuide(false);
 const h=$('hintCard');h.querySelector('[data-a="ok"]').onclick=()=>closeHint();})();
const GUIDE_PICK={};
// índice: todas las instrucciones vistas, para volver a leerlas
function openGuideIndex(){const L=[['story','La historia de X']];if(S.case&&S.case.talked&&S.case.talked.ibarra||S.room<4)L.push(['ext','Afuera: el camino']);[0,1,2,3].forEach(i=>{if(S.visited[i])L.push(['r'+i,`Sala ${i+1}: ${ROOMNAME[i]}`]);});L.push(['ctl','Controles']);
 L.forEach(([k])=>GUIDE_PICK[k]=()=>{closeGuide(false);later(.05,()=>openGuide(guidePages(k),{k:'Instrucciones',onClose:()=>{}}));});
 openGuide([{t:'Instrucciones',k:'Para volver a leer',h:'<p>Elige qué quieres repasar. Siempre puedes volver aquí con el botón del libro (arriba a la derecha) o con la tecla <b>I</b>.</p><ul class="gl">'+L.map(([k,t])=>`<li><button data-g="${k}">${t}</button></li>`).join('')+'</ul>'}],{k:'Instrucciones',last:'Cerrar'});}
$('bGuide')&&($('bGuide').onclick=()=>{if(mode==='play'&&!S.ended)openGuideIndex();});

// teclado: la guía, la pista y las conversaciones capturan las teclas antes que el juego
var REPT=0;addEventListener('keydown',e=>{const k=e.key;if(e.repeat&&mode==='play'&&PL.some(p=>p.dial)){const n=performance.now();if(n-REPT<220){e.stopImmediatePropagation();e.preventDefault();return;}REPT=n;}
 if(GD){if(['ArrowRight','Enter',' ','e','E'].includes(k)){if(document.activeElement&&document.activeElement.tagName==='BUTTON'&&$('guide').contains(document.activeElement)&&(k==='Enter'||k===' ')){e.stopImmediatePropagation();return;}guideStep(1);}else if(k==='ArrowLeft')guideStep(-1);else if(k==='Escape'&&!GD.o.noClose)closeGuide(false);e.stopImmediatePropagation();e.preventDefault();return;}
 if(!$('hintCard').hidden){if(['Enter',' ','Escape','e','E','h','H'].includes(k)){closeHint();}e.stopImmediatePropagation();e.preventDefault();return;}
 if(mode==='play'&&SUBW){if(['Enter',' ','e','E','0'].includes(k)){subNext();e.stopImmediatePropagation();e.preventDefault();return;}
  if(['w','a','s','d','W','A','S','D','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k)){e.stopImmediatePropagation();e.preventDefault();return;}}
 if(mode==='play'&&(k==='i'||k==='I')&&!S.ended&&!PL.some(p=>p.dial)){openGuideIndex();e.stopImmediatePropagation();e.preventDefault();}},true);
cv.addEventListener('pointerdown',e=>{if(mode==='play'&&SUBW){subNext();e.stopImmediatePropagation();e.preventDefault();}},true);

/* ---------- pistas: después de varios intentos fallidos aparece una tarjeta que explica qué hacer ---------- */
function showHintCard(title,text,lvl,max){const h=$('hintCard');h.querySelector('h2').textContent=title;h.querySelector('.gt').innerHTML=`<p>${text}</p>`;h.querySelector('.dots').innerHTML=Array.from({length:max},(_,i)=>`<i class="${i<=lvl?'on':''}"></i>`).join('');h.hidden=false;play('select',.4,1.9);later(.12,()=>play('select',.35,2.4));setTimeout(()=>{const b=h.querySelector('[data-a="ok"]');b&&b.focus();},30);}
function closeHint(){$('hintCard').hidden=true;SFX.close();cv.focus({preventScroll:true});}
giveHint=function(auto){const H=S.hint,k=stageKey(),L=hintsFor(k);if(!L){oopiSay('¡Vamos bien! Sigue así.',4,true);return;}const lv=Math.min(H.lvl,L.length-1);
 S.hintsUsed=(S.hintsUsed||0)+1;(S.hintStages=S.hintStages||{})[k]=1;
 showHintCard(auto?'¿Te ayudo? Esto es lo que hay que hacer':'Pista '+(lv+1)+' de '+L.length,L[lv],lv,L.length);
 H.lvl=Math.min(L.length-1,H.lvl+1);H.since=T;H.offer=true;};
oopiOnError=function(){OO.mood=2.2;OO.go={t:1.6};play('retro',.35,.6);later(.12,()=>play('retro',.3,.5));const k=stageKey(),H=S.hint;const n=S.errors-H.err;
 (S.errStages=S.errStages||{})[k]=(S.errStages[k]||0)+1;
 if(n>=2){H.err=S.errors;later(1.4,()=>{if(stageKey()===k&&!S.ended)giveHint(true);});}
 else if(ERRTIP[k])later(1.2,()=>{if(stageKey()===k)oopiSay('¡Ups! '+ERRTIP[k],6,false,true);});};

/* ---------- la historia: quién es X, qué pasó y por qué importa ---------- */
const IMG=id=>{const el=$(id);return el&&el.src&&el.src.startsWith('data:')?el.src:'';};
function guidePages(k){const eq1=R1E&&R1E[0]?r1EqTxt(0):'';
 if(k==='story')return[
  {k:'La historia · 1 de 5',t:'Este es X',img:IMG('logoX'),h:'<p><b>X</b> es el robot de mantenimiento de la <b>Estación Álgebra</b>, una base científica en medio del bosque.</p><p>Cada noche enciende las luces, revisa los motores, riega el invernadero y ayuda a todo el mundo. Es el robot más querido de la estación…</p><p>…pero tiene un defecto: <b>siempre quiere hacerlo todo rápido</b>, y casi nunca comprueba lo que hace.</p>'},
  {k:'La historia · 2 de 5',t:'Anoche pasó algo',img:IMG('logoX'),h:'<p>Anoche X tenía que reparar la <b>cámara de rescate</b>, en lo más hondo del búnker. Para entrar, el seguro de la puerta pide un número: <b>la solución de una ecuación</b>.</p><p>Martina y Emma resolvieron esa ecuación por separado y le dejaron sus hojas. ¡Pero les dio resultados distintos!</p><p>X eligió la hoja más corta, <b>sin comprobarla</b>. El seguro se trabó… y X quedó <b>encerrado dentro de la cápsula</b>.</p>'},
  {k:'La historia · 3 de 5',t:'¿Por qué hay que salvarlo?',img:IMG('faceCtl'),h:'<p>Sin X, la estación <b>se apaga al amanecer</b>: las luces, la calefacción, el invernadero de Martina, la cocina de Bruno y la radio de Emma.</p><p>Y X está solo, a oscuras, esperando que alguien lo saque.</p><p>La Dra. Ibarra, directora de la estación, pidió ayuda a las mejores técnicas: <b>ustedes</b>.</p>'},
  {k:'La historia · 4 de 5',t:'Su misión',img:IMG('faceA'),h:'<p><b>Afuera:</b> sigan el camino iluminado. Hablen con la Dra. Ibarra y con quienes vieron a X anoche: Martina, Bruno y Emma. Cada uno les dará una pista.</p><p><b>En el búnker:</b> hay cuatro salas. Cada una tiene una máquina que solo se repara con álgebra. Al entrar a cada sala, una guía les explica el desafío paso a paso.</p><p><b>Al final:</b> descubran qué resolución tenía el error y por qué. Así abrirán la cápsula y X quedará libre.</p>'},
  {k:'La historia · 5 de 5',t:'Cómo se juega',big:'◆',h:solo?'<p><b>Moverse:</b> WASD o flechas · <b>Usar / hablar:</b> E o Enter · <b>Saltar:</b> Espacio.</p><p><b>Leer los diálogos:</b> clic, E o Enter para pasar a la siguiente línea.</p><p>El <b>rombo verde</b> y las <b>flechas del camino</b> marcan a dónde ir. ¿Atascadas? Pulsen <b>H</b> para pedir una pista. Con <b>I</b> vuelven a leer cualquier instrucción.</p><p>En tableta: toquen el suelo para caminar y un objeto para usarlo.</p>':'<p><b>Nia:</b> WASD para moverse, E para usar, Espacio para saltar. <b>Teo:</b> flechas, Enter para usar, 0 para saltar.</p><p><b>Diálogos:</b> clic, E o Enter para seguir.</p><p>El <b>rombo verde</b> y las <b>flechas del camino</b> marcan a dónde ir. <b>H</b> pide una pista; <b>I</b> abre las instrucciones.</p>'}];
 if(k==='ext')return[
  {k:'Afuera',t:'Sigan el camino',big:'➜',h:'<p>El camino iluminado recorre toda la estación, parada por parada:</p><div class="chips"><span class="chip">1 · Campamento (Dra. Ibarra)</span><span class="chip">2 · Invernadero (Martina)</span><span class="chip">3 · Camión de arepas (Bruno)</span><span class="chip">4 · Antena (Emma)</span><span class="chip">5 · Búnker</span></div><p>Las <b>flechas brillantes</b> del suelo apuntan a la próxima parada. Hablen con cada persona (E) y lean con calma: cada una aporta una pista.</p><p>Si se cruzan con Glorp, el turista espacial, tiene un acertijo opcional.</p>'}];
 if(k==='ctl')return[guidePages('story')[4]];
 if(k==='r0')return[
  {k:'Sala 1 · Archivo',t:'El escáner necesita leer ecuaciones',big:'1',h:`<p>La puerta del archivo se abre cuando el escáner logra <b>leer tres ecuaciones</b>. Para leerlas, cada parte de la ecuación debe tener su <b>etiqueta</b>.</p><p>La primera es: <span class="eqx">${eq1}</span></p>`},
  {k:'Sala 1 · Archivo',t:'Las partes de una ecuación',big:'x',h:`<p><b>Incógnita:</b> la letra; es el valor que no conocemos (aquí, <b>x</b>).</p><p><b>Coeficiente:</b> el número que <b>multiplica</b> a la incógnita. En ${R1E[0].a}x, el coeficiente es ${R1E[0].a}.</p><p><b>Término independiente:</b> un número <b>solo, sin x</b>. Puede haber uno a cada lado del signo =.</p><p>El signo <b>=</b> separa los dos <b>miembros</b> de la ecuación.</p>`},
  {k:'Sala 1 · Archivo',t:'Cómo se juega',big:'E',h:'<p>1. Toma una etiqueta del suelo con <b>E</b> (o tócala).</p><p>2. Llévala hasta la placa del símbolo que nombra y pulsa <b>E</b> para colocarla.</p><p>3. Faltan etiquetas: <b>abran los archivadores</b> de la pared.</p><p>Si se equivocan, la etiqueta rebota y el escáner explica por qué.</p>'},
  {k:'Sala 1 · Archivo',t:'¡Ojo con el orden!',big:'⇄',h:`<p>Las tres ecuaciones están escritas en <b>distinto orden</b>: a veces la x está a la izquierda del =, a veces a la derecha, y el término independiente puede ir antes o después.</p><p>No memoricen posiciones: <b>miren qué hace cada número</b>. ¿Multiplica a la x? ¿Está solo?</p>`}];
 if(k==='r1')return[
  {k:'Sala 2 · Taller',t:'El banco de pruebas',big:'⚖',h:'<p>El motor del taller está atascado. Para liberarlo hay que <b>calibrar el banco de pruebas</b> dos veces.</p><p>El banco es una ecuación: el platillo <b>izquierdo</b> es un miembro y el <b>derecho</b>, el otro. La pantalla grande muestra la ecuación actual.</p>'},
  {k:'Sala 2 · Taller',t:'Lo mismo en los dos miembros',big:'=',h:'<p>Cada <b>estación</b> (IZQ y DER) aplica una operación a su miembro: elijan + − × ÷ y el número.</p><p>Lo que hace una estación, <b>lo tiene que hacer la otra</b>. Si solo cambia un lado, la igualdad se rompe y la aguja se pone roja.</p><p>El objetivo: dejar la <b>x sola</b> en un lado. ¿Se equivocaron? La <b>palanca de retorno</b> vuelve a la última igualdad.</p>'},
  {k:'Sala 2 · Taller',t:'Piezas y motor',big:'⚙',h:'<p>Cada calibración suelta una <b>pieza</b>. Llévenla al motor del fondo. Con las dos piezas, arranquen el motor: les entregará los <b>martillos</b> que necesitarán en la sala de la balanza.</p>'}];
 if(k==='r2')return[
  {k:'Sala 3 · Balanza',t:'La balanza es una igualdad',big:'⚖',h:'<p>Las <b>cápsulas violetas</b> son x (no sabemos cuánto pesan) y los <b>cubos azules</b> valen 1. Si la balanza está recta, los dos platillos pesan lo mismo: es una ecuación.</p><p>Hay que resolver <b>tres ecuaciones</b> hasta dejar <b>una sola cápsula</b> frente a sus cubos.</p>'},
  {k:'Sala 3 · Balanza',t:'Para qué sirven los martillos',big:'🔨',h:'<p>No se pueden mover las pesas con las manos: la balanza solo cambia con los <b>martillos</b> que trajeron del taller. Están colgados en el soporte de la pared izquierda.</p><p><b>Martillo extractor (−1):</b> cada golpe quita <b>1 cubo</b> de un platillo. Sirve para quitar los números sueltos.</p><p><b>Martillo repartidor (÷):</b> parte todo lo de un platillo en <b>grupos iguales</b> y deja uno. Sirve cuando hay varias x.</p>'},
  {k:'Sala 3 · Balanza',t:'La regla de oro',big:'=',h:'<p>Lo que le hagan a un platillo, <b>háganselo al otro</b>. Si no, la balanza se inclina.</p><p>1. Tomen un martillo del soporte (E).<br>2. Úsenlo sobre un platillo (E).<br>3. Hagan lo mismo en el otro platillo.<br>4. Repitan hasta que quede <b>x = un número</b>.</p><p>Para cambiar de martillo, cuélguenlo de nuevo en el soporte. La <b>palanca</b> vuelve al último equilibrio.</p>'}];
 if(k==='r3')return[
  {k:'Sala 4 · Cámara de rescate',t:'¡Aquí está X!',img:IMG('logoX'),h:`<p>X está dentro de la cápsula. El seguro pide la x que cumple <span class="eqx">${eqT()}</span>.</p><p>Martina y Emma resolvieron esa ecuación y llegaron a resultados distintos. <b>Una de las dos resoluciones tiene un error.</b></p>`},
  {k:'Sala 4 · Cámara de rescate',t:'Paso 1: miren las resoluciones',big:'▶',h:'<p>Usen el <b>proyector</b> (al fondo a la izquierda). Muestra el registro de X: las dos resoluciones aparecen en las pantallas de la pared, paso por paso.</p>'},
  {k:'Sala 4 · Cámara de rescate',t:'Paso 2: encuentren el error',big:'?',h:'<p>En la <b>mesa de análisis</b> marquen el <b>primer paso</b> que está mal y elijan <b>por qué</b> está mal.</p><p>Consejo: comprueben cada resultado reemplazando la x en la ecuación original. Una posición del seguro tiene que ser un número entero.</p>'},
  {k:'Sala 4 · Cámara de rescate',t:'Paso 3: completen la frase',big:'✎',h:'<p>En la <b>consola</b> armen la frase que explica el paso correcto: <b>qué se hizo</b>, <b>dónde</b>, <b>para qué</b> y <b>qué se conserva</b>.</p><p>Con la frase correcta, la cápsula se abre y X queda libre.</p>'}];
 return[];}
function openStory(){if(RM&&0)return false;const done=()=>{$('bGo').onclick();};openGuide(guidePages('story'),{k:'La historia',last:'¡A rescatar a X!',noClose:true,onClose:()=>done()});return true;}
// guía automática la primera vez que se entra a cada sala (y afuera, después de hablar con Ibarra)
function roomGuide(ri){S.guides=S.guides||{};const k=ri===4?'ext':'r'+ri;if(S.guides[k])return;S.guides[k]=1;later(ri===4?.4:1.6,()=>{if(mode!=='play'||S.ended)return;openGuide(guidePages(k),{k:'Instrucciones',onClose:()=>{hudDirty=true;}});});}
startTour=function(){};

/* ---------- afuera: historia primero, paradas en orden y un solo camino ---------- */
CLD.caso=()=>({t:'El caso de X',d:'X, el robot de mantenimiento, quedó encerrado en la cápsula de la cámara de rescate. Para abrir el seguro usó una de dos resoluciones (la de Martina o la de Emma) sin comprobarla. Sin X, la estación se apaga al amanecer. Hay que hablar con Martina, Bruno y Emma y bajar al búnker.'});
Object.assign(TALK,{
 ibarra:[[['Dra. Ibarra','¡Qué bueno que llegaron! Soy la Dra. Ibarra, directora de la Estación Álgebra.'],
   ['Dra. Ibarra','¿Ven las luces del camino, el invernadero, la antena? Todo eso lo mantiene X, nuestro robot. Es incansable… y muy apurado.'],
   ['Dra. Ibarra','Anoche X bajó al búnker a reparar la cámara de rescate. El seguro de la puerta se abre con un número: la solución de una ecuación.',()=>addClue('caso')],
   ['Dra. Ibarra','Martina y Emma le dejaron sus resoluciones, pero les dio distinto. X eligió una sin comprobarla… el seguro se trabó y quedó encerrado dentro de la cápsula.'],
   ['Dra. Ibarra','Si no lo sacamos antes del amanecer, la estación se apaga entera: luces, calefacción, el invernadero, todo.'],
   ['Dra. Ibarra','Sigan el camino iluminado. Hablen con Martina en el invernadero, con Bruno en su camión y con Emma en la antena: los tres vieron a X anoche.'],
   ['Oopi','¡Bip! Soy Oopi, su dron guía. Las flechas del suelo marcan la próxima parada. Si se atascan, pulsen H.']],
  [['Dra. Ibarra','Sigan las flechas del camino: Martina, después Bruno y después Emma. X cuenta con ustedes.']],
  [['Dra. Ibarra','Recuerden: no buscamos culpables, buscamos el paso con error. Así aprendemos todos.']]],
 lia:[[['Martina','¡Hola! Soy Martina, la jardinera. Sin X, mis plantas se quedan sin agua ni luz… ¡pobrecitas!'],
   ['Martina',()=>`Anoche X vino corriendo: necesitaba resolver la ecuación del seguro, ${eqT()}.`],
   ['Martina',()=>`Yo la resolví rapidísimo, en pocos pasos: me dio x = ${nf(resM())}. Le di mi hoja. Aquí tienen una copia.`,()=>addClue('martina')],
   ['Martina','Ahora vayan al camión de arepas: Bruno sabe cómo cuenta piezas el seguro. Sigan el camino.']],
  [['Martina','Las raíces crecen hacia abajo y las ecuaciones se resuelven hacia la x. Todo tiene su dirección.']],[['Martina','Pi siempre duerme junto al campamento. Ese gato sabe más de lo que parece.']]],
 bruno:[[['Bruno','¡Hola! Soy Bruno, el cocinero. X me ayuda cada mañana a contar las arepas… hoy nadie me ayudó.'],
   ['Bruno',()=>`El seguro funciona como mi torre de arepas: en la fila 0 hay ${P.b} y cada fila suma ${P.a}. Por eso la ecuación es ${eqT()}.`],
   ['Bruno','Y ojo: una fila con media arepa no existe. Las posiciones se cuentan enteras: 0, 1, 2, 3… Les doy mi receta anotada.',()=>addClue('formula')],
   ['Bruno','Ahora suban a la antena: Emma habló con X por radio anoche.']],
  [['Bruno','¿Saben por qué la x nunca come arepas? Porque siempre está despejada. ¡Ja!']],[['Bruno','Una fila con media arepa… no existe. Las posiciones se cuentan enteras: 0, 1, 2, 3…']]],
 dora:[[['Emma','¡Llegaron hasta aquí arriba! Soy Emma. Desde la antena se ve toda la estación… y la señal de X sale del búnker.'],
   ['Emma',()=>`Yo resolví la misma ecuación con calma, paso a paso: x = ${nf(resE())}. ${P.bad===1?'Quería comprobarlo… pero me llamaron por radio y se me olvidó.':'Y después lo comprobé, como siempre.'}`,()=>addClue('emma')],
   ['Emma','X eligió una de las dos hojas. Una tiene un error. Abajo, en el búnker, van a descubrir cuál.'],
   ['Emma','Les mando el código de la compuerta por radio. ¡Vayan al búnker, X los espera!']],
  [['Emma','Comprobar es fácil: se reemplaza la x en la ecuación original y se mira si los dos miembros dan lo mismo.']],[['Emma','Para bajar, por la escalera. O saltan… pero luego no me culpen.']]]});
const NPCCLUE={lia:'martina',bruno:'formula',dora:'emma'},CLUEWHO={martina:'Martina, en el invernadero',formula:'Bruno, en el camión de arepas',emma:'Emma, arriba de la antena'};
const _talk14=talk;talk=function(id,p){const C=ensureCase(),n=NPC[id];
 const redirect=t=>{n.talkT=4;n.face=p;talkSeq([{who:n.n,text:t,col:n.col}]);};
 if(NPCCLUE[id]&&!C.talked.ibarra)return redirect('¡Hola! Primero hablen con la Dra. Ibarra en el campamento: ella les cuenta qué le pasó a X.');
 const mine=NPCCLUE[id],need=CLUE3.find(k=>!C.clues[k]);
 if(mine&&!C.clues[mine]&&need!==mine)return redirect(`¡Hola! Todavía no es mi turno: primero vayan con ${CLUEWHO[need]}. Sigan las flechas del camino.`);
 _talk14(id,p);if(id!=='glorp')subQ.forEach(q=>q.wait=true);
 if(id==='ibarra'&&!S.guideExtQ){S.guideExtQ=1;const n0=subQ.length;const last=subQ[n0-1];if(last){const fn=last.fn;last.fn=()=>{fn&&fn();later(.1,()=>{const w=()=>{if(SUBW||subQ.length)return later(.3,w);roomGuide(4);};w();});};}}};
function clueOk(k){const C=ensureCase();if(C.clues[k])return true;const W={martina:'la hoja de Martina',formula:'la pizarra de Bruno',emma:'la hoja de Emma'}[k];
 if(!C.talked.ibarra){sub('Oopi',`Esa es ${W}. Primero hablen con la Dra. Ibarra en el campamento: ella les explica el caso.`,5,'#3aa65a');return false;}
 const need=CLUE3.find(c=>!C.clues[c]);if(need!==k){sub('Oopi',`Esa es ${W}, pero todavía no toca: primero vayan con ${CLUEWHO[need]}. Sigan las flechas.`,5,'#3aa65a');return false;}return true;}
function openHatch(p){const C=ensureCase();C.hatch=true;SFX.lock();S.shake=.6;punch(.05);sparks(1170,330,16,'#7fe0b0');fx({k:'ring',ri:4,x:1100,y:320,col:'#7fe0b0',r:200,dur:1.2});
 talkSeq([{who:'Compuerta',text:'Código de Emma aceptado. Abriendo el búnker…',col:'#3aa65a'},{who:'Oopi',text:'¡Bip! Adentro hay cuatro salas. En cada una les explico el desafío con calma antes de empezar. ¡Vamos por X!',col:'#3aa65a'}]);hudDirty=true;}
extGoal=function(){const C=ensureCase(),k=stageKey();const need=CLUE3.find(c=>!C.clues[c]);
 return {e_talk:'Sigue el camino hasta el campamento y habla con la Dra. Ibarra.',e_inks:need?`Parada ${inks()+2} de 5: habla con ${CLUEWHO[need]}.`:'',e_hatch:'Parada 5 de 5: vuelve al búnker y usa el teclado de la compuerta.',e_go:'La compuerta está abierta: entra al búnker.'}[k]||'Sigue el camino.';};
const _stageTarget14=stageTarget;stageTarget=function(k){if(k==='e_inks'){const C=ensureCase();const need=CLUE3.find(c=>!C.clues[c]);
  const L={martina:[4,NPC.lia.x,NPC.lia.y,90],formula:[4,NPC.bruno.x,NPC.bruno.y,100],emma:[4,...((PL[0].z||0)>120?[NPC.dora.x,NPC.dora.y,210]:[1731,420,90])]};if(need)return L[need];}
 return _stageTarget14(k);};
const _hintsFor14=hintsFor;hintsFor=function(k){const C=ensureCase();const need=CLUE3.find(c=>!C.clues[c]);
 if(k==='e_inks')return[`Sigan las flechas brillantes del camino hasta ${CLUEWHO[need]}.`,'Acérquense a la persona y pulsen E para hablar. Lean cada línea y pulsen E, Enter o hagan clic para seguir.',need==='emma'?'Emma está arriba de la antena: suban por la escalera (acérquense y mantengan ↑ o W).':'El rombo verde flota sobre la persona con la que tienen que hablar.'];
 if(k==='e_hatch')return['Ya tienen las tres pistas. Vuelvan al búnker siguiendo el camino.','El teclado está a la derecha de la gran puerta del búnker.','Acérquense al teclado y pulsen E: Emma ya les dio el código.'];
 if(k==='e_talk')return['La Dra. Ibarra está en el campamento, al principio del camino.','Sigan las flechas del suelo: llevan al campamento.','Acérquense a la Dra. Ibarra (en su silla, junto a la carpa) y pulsen E.'];
 return _hintsFor14(k);};

// flechas brillantes en el camino hacia la próxima parada
const STOPI={e_talk:3,martina:10,formula:16,emma:21,e_hatch:25,e_go:25};
function trailTarget(){const k=stageKey();if(k==='e_inks'){const C=ensureCase();const need=CLUE3.find(c=>!C.clues[c]);return STOPI[need];}return STOPI[k];}
function trailPos(x,y){let best=1e9,bs=0;for(let i=0;i<TRAIL.length-1;i++){const[a,b]=TRAIL[i],[c,d]=TRAIL[i+1];const L2=(c-a)**2+(d-b)**2||1;const t=clamp(((x-a)*(c-a)+(y-b)*(d-b))/L2,0,1);const dd=Math.hypot(x-a-t*(c-a),y-b-t*(d-b));if(dd<best-1){best=dd;bs=i+t;}}return[bs,best];}
function trailPt(sp){const i=clamp(Math.floor(sp),0,TRAIL.length-2),t=sp-i;const[a,b]=TRAIL[i],[c,d]=TRAIL[i+1];return[a+(c-a)*t,b+(d-b)*t,Math.atan2(d-b,c-a)];}
function arrowTex(){return label('trailArrow',64,64,(g,w,h)=>{g.fillStyle='#fff';g.beginPath();g.moveTo(w*.12,h*.22);g.lineTo(w*.62,h*.5);g.lineTo(w*.12,h*.78);g.lineTo(w*.3,h*.5);g.closePath();g.fill();g.beginPath();g.moveTo(w*.42,h*.22);g.lineTo(w*.92,h*.5);g.lineTo(w*.42,h*.78);g.lineTo(w*.6,h*.5);g.closePath();g.fill();});}
function drawTrail(){if(S.cine||!PL.length)return;const ti=trailTarget();if(ti==null)return;const p=PL[0];const[s0,d0]=trailPos(p.x,p.y);const dir=Math.sign(ti-s0);if(Math.abs(ti-s0)<.15)return;
 // longitud de cada tramo para avanzar en píxeles
 const segL=i=>{const[a,b]=TRAIL[i],[c,d]=TRAIL[i+1];return Math.hypot(c-a,d-b)||1;};
 let sp=s0,acc=0,k=0;const ph=(T*60)%46;const step=46,maxD=560;let todo=ph+18;
 while(k<14){const i=clamp(Math.floor(sp+(dir<0?-1e-6:0)),0,TRAIL.length-2);const L=segL(i);const ds=dir*todo/L;let ns=sp+ds;
  const lim=dir>0?Math.min(ti,i+1):Math.max(ti,i);if((dir>0&&ns>lim)||(dir<0&&ns<lim)){acc+=Math.abs(lim-sp)*L;todo-=Math.abs(lim-sp)*L;sp=lim;if(Math.abs(sp-ti)<1e-4)break;continue;}
  acc+=todo;sp=ns;todo=step;if(acc>maxD)break;const[x,y,an]=trailPt(sp);const a2=dir>0?an:an+Math.PI;const fade=Math.min(1,(maxD-acc)/160);
  E.draw('plane',M4.trs(OX+x,1.4,y,-a2,26,1,26),{tex:arrowTex(),tint:C('#ffe08a'),unlit:true,alpha:(.55+.35*Math.sin(T*5-k*.6))*fade,add:true,cast:false,order:3});k++;}}
const _drawExt14=drawExt;drawExt=function(active,dt){_drawExt14(active,dt);if(active&&mode==='play')drawTrail();};

/* ---------- Sala 1: solo etiquetar las partes de tres ecuaciones, cada una en distinto orden ---------- */
var R1E=[],R1OPS=[];
function r1Roll(){const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const e2={a:R(2,9),x:R(3,12),b:R(2,19)};e2.c=e2.a*e2.x+e2.b;let e3;do{e3={a:R(2,9),x:R(3,12),b:R(2,19)};e3.c=e3.a*e3.x+e3.b;}while(e3.a===e2.a);
 R1E=[{a:P.a,b:P.b,c:P.T,ord:0},{...e2,ord:1},{...e3,ord:2}];}
// fichas de cada ecuación: ord 0 → ax + b = c · ord 1 → c = b + ax · ord 2 → b + ax = c
function r1Tokens(i){const e=R1E[i],A={s:String(e.a),t:'coef'},X1={s:'x',t:'inc'},Bt={s:String(e.b),t:'ti'},Ct={s:String(e.c),t:'ti'},pl={op:'+'},eq={op:'='};
 return [[A,X1,pl,Bt,eq,Ct],[Ct,eq,Bt,pl,A,X1],[Bt,pl,A,X1,eq,Ct]][e.ord];}
function r1EqTxt(i){if(!R1E[i])return '';return r1Tokens(i).map((t,k,a)=>t.op?` ${t.op} `:(t.t==='inc'&&a[k-1]&&a[k-1].t==='coef'?'x':t.s)).join('').replace(/\s+/g,' ').trim();}
function r1Count(){return ['s0','s1','s2','s3'].filter(k=>S.r1.slots[k]).length;}
function r1Layout(){const r=S.r1,i=r.eq||0,tk=r1Tokens(i);const wOf=t=>t.op?54:t.s.length>2?100:t.s==='x'?64:(t.s.length>1?78:64);const gap=8;
 const tot=tk.reduce((a,t)=>a+wOf(t),0)+gap*(tk.length-1);let x=480-tot/2;R1OPS=[];let n=0;
 OBJ[0]=OBJ[0].filter(o=>o.kind!=='plate');
 tk.forEach(t=>{const w=wOf(t);if(t.op)R1OPS.push([t.op,x+w/2]);else{const k='s'+n++;OBJ[0].push(O('z'+k,x,240,w,66,{solid:false,zone:true,k,sym:t.s,tt:t.t,kind:'plate',draw:()=>{},verb:p=>p.hold&&p.hold.kind==='tag'&&!S.r1.done&&!S.r1.lock&&!S.r1.slots[k]?'Colocar etiqueta':null,use:p=>r1Place(p,k)}));}x+=w+gap;});
 solidCache={};}
const TAGN={inc:'incógnita',coef:'coeficiente',ti:'término independiente'};
r1Place=function(p,k){const r=S.r1,it=p.hold;if(!it||it.kind!=='tag'||r.lock||r.done)return;const z=OBJ[0].find(o=>o.id==='z'+k);if(!z)return;
 if(it.t!==z.tt){r.bad=1;S.errors++;SFX.err();emote(p,'?');r.disp='✕ REVISA';
  const m=it.t==='inc'?`La incógnita es la letra: el valor que no conocemos. El ${z.sym} es un número.`:
   it.t==='coef'?(z.tt==='inc'?'La x es la incógnita. El coeficiente es el número que la multiplica, pegado a la x.':`El ${z.sym} está solo, sin x: es un término independiente. El coeficiente es el número pegado a la x, el que la multiplica.`):
   (z.tt==='coef'?`El ${z.sym} está pegado a la x: la multiplica, así que es el coeficiente. Un término independiente va solo, sin x.`:'La x no es un número: es la incógnita.');
  sub('Escáner',m,6,ROOMCOL[0]);throwBack(p,it,k);return;}
 placeIn(p,it,k,zoneCenter(0,'z'+k));r.bad=0;r.pulse[k]=1;SFX.place();sparks(it.x,it.y,10,ROOMCOL[0]);punch(.03);const n=r1Count();r.disp=`ETIQUETAS ${n}/4`;
 sub('Escáner',`¡Bien! El ${z.sym} es ${z.tt==='ti'?'un ':'el '}${TAGN[z.tt]}.`,3,ROOMCOL[0]);
 if(n>=4)r1RoundDone();};
function r1RoundDone(){const r=S.r1,e=r.eq||0;r.lock=true;SFX.scanner();S.shake=.3;punch(.05);confetti(480,250,20);r.disp=`ECUACIÓN ${e+1}/3 LEÍDA`;
 const E0=R1E[e];addLog('r1e'+e,`Ecuación ${e+1} leída`,`${r1EqTxt(e)} · incógnita x · coeficiente ${E0.a} · términos independientes ${E0.b} y ${E0.c}.`);
 if(e<2){talkSeq([{who:'Escáner',text:`Ecuación ${e+1} de 3 leída: ${r1EqTxt(e)}. Incógnita x, coeficiente ${E0.a}, términos independientes ${E0.b} y ${E0.c}.`,col:ROOMCOL[0]},
   {who:'Escáner',text:`Siguiente ecuación: ${r1EqTxt(e+1)}. ¡Ojo, está escrita en otro orden! Las etiquetas vuelven al suelo.`,col:ROOMCOL[0],fn:()=>{
   ITEMS.filter(i=>i.room===0&&i.kind==='tag').forEach((it,j)=>{const tx=300+j*120,ty=430+(j%2)*36;it.slot=null;it.slotK=null;it.locked=false;it.carrier=null;it.anim={fx:it.x,fy:it.y,tx,ty,t:0,d:.6,hz:50};it.x=tx;it.y=ty;});
   r.slots={};r.pulse={};r.eq=e+1;r1Layout();r.lock=false;r.disp='ETIQUETAS 0/4';SFX.whoosh();hudDirty=true;}}]);}
 else r1Done();}
r1Done=function(){const r=S.r1;r.done=true;r.lock=false;r.disp='¡3 ECUACIONES!';ITEMS.filter(i=>i.room===0&&i.slot).forEach(i=>i.locked=true);SFX.big();S.shake=.4;punch(.06);confetti(480,200,30);
 talkSeq([{who:'Escáner',text:'¡Tres ecuaciones leídas! Ya saben reconocer la incógnita, el coeficiente y los términos independientes, estén donde estén.',col:ROOMCOL[0],fn:()=>later(.3,()=>{openDoor(0);})},{who:'Oopi',text:'¡La puerta se abrió! Sigamos las huellas de X hasta el taller.',col:'#3aa65a'}]);};
scannerHint=function(){return S.r1.done?'Las tres ecuaciones ya fueron leídas.':`Ecuación ${(S.r1.eq||0)+1} de 3: ${r1EqTxt(S.r1.eq||0)}. Coloquen cada etiqueta sobre su parte (${r1Count()}/4).`;};

/* ---------- Sala 3: tres ecuaciones en la balanza, con los martillos bien explicados (sin cilindros ni lector) ---------- */
var R3E=[];
function r3Roll(){const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const e1={a:1,x:R(3,8),b:R(3,6)},e2={a:R(2,3),x:R(3,6),b:0},e3={a:R(2,3),x:R(3,5),b:R(3,7)};[e1,e2,e3].forEach(e=>e.c=e.a*e.x+e.b);R3E=[e1,e2,e3];}
function r3Eq(i){const e=R3E[i];return `${fmtLin(e.a,e.b)} = ${e.c}`;}
function r3Load(i){const r=S.r3,e=R3E[i];r.eqi=i;r.L={a:e.a,b:e.b};r.R={a:0,b:e.c};r.snap=JSON.parse(JSON.stringify({L:r.L,R:r.R}));r.solved=false;r.tilt=0;r.warn=false;r.count={L:0,R:0};r.split=null;P.a3=e.a;P.b3=e.b;P.c3=e.c;P.x3=e.x;}
afterBal=function(p,side){const r=S.r3;const bal=wgt(r.L)===wgt(r.R);r.tilt=clamp((wgt(r.R)-wgt(r.L))*1.1,-15,15);
 if(bal){r.snap=JSON.parse(JSON.stringify({L:r.L,R:r.R}));r.count={L:0,R:0};SFX.ok();if(r.warn){sub('Balanza',`Equilibrio recuperado: ${fmtLin(r.L.a,r.L.b)} = ${fmtLin(r.R.a,r.R.b)}. Lo mismo en los dos platillos.`,4,ROOMCOL[2]);r.warn=false;emote(p,'ok');}
  if(r.L.a===1&&r.L.b===0&&r.R.a===0)r3Solved();}
 else if(!r.warn){r.warn=true;S.shake=Math.max(S.shake,.25);SFX.creak();sub('Balanza','La balanza se inclinó: cambió un solo platillo. Hagan lo mismo en el otro platillo para recuperar el equilibrio.',6,ROOMCOL[2]);const o=other(p);say(o||p,o?'¡Se inclina! Hagamos lo mismo del otro lado.':'Se inclinó... falta el otro platillo.',2.6);}};
function r3Solved(){const r=S.r3,i=r.eqi||0,e=R3E[i];r.solved=true;SFX.big();S.shake=.4;punch(.06);confetti(480,280,22);
 addLog('bal'+i,`Balanza · ecuación ${i+1}`,`${r3Eq(i)} → x = ${e.x}.`);
 if(i<2){talkSeq([{who:'Balanza',text:`¡x = ${e.x}! Una cápsula equilibra ${e.x} cubos. Ecuación ${i+1} de 3 resuelta.`,col:ROOMCOL[2]},
   {who:'Balanza',text:`Siguiente ecuación: ${r3Eq(i+1)}. ${R3E[i+1].b?'Tiene cápsulas y cubos sueltos: van a necesitar los dos martillos.':'Ahora no hay cubos sueltos, pero hay varias cápsulas: ¿qué martillo las reparte?'}`,col:ROOMCOL[2],fn:()=>{r3Load(i+1);SFX.whoosh();hudDirty=true;}}]);}
 else{r.checked=true;talkSeq([{who:'Balanza',text:`¡x = ${e.x}! Las tres ecuaciones están resueltas. La balanza libera el registro de X.`,col:ROOMCOL[2],fn:()=>{addInv('registro');addLog('registro','Registro de X',INV.registro.d);}},
   {who:'Oopi',text:'¡Tenemos el registro de X! Ahí está grabado lo que pasó anoche. La puerta a la cámara de rescate está abierta.',col:'#3aa65a',fn:()=>openDoor(2)}]);}}
lectorUse=function(){};
const _hookUse14=hookUse;hookUse=function(p,t){const had=!!(p.hold);_hookUse14(p,t);};
function drawR3Board(){if(S.room!==2&&!(trans&&(trans.to===2||trans.from===2)))return;const r=S.r3;
 B(770,486,0,10,10,40,'#3b4450');B(770,482,0,110,26,6,'#3b4450');
 SCR('r3board',770,488,40,150,88,.3,320,188,(g,w,h)=>{crt(g,w,h);txt(g,'ECUACIONES · MARTILLOS − Y ÷',w/2,22,17,'#9fd8ff','center',700);
  R3E.forEach((e,i)=>{const y=62+i*44,cur=i===(r.eqi||0)&&!r.checked,done=i<(r.eqi||0)||r.checked||(i===(r.eqi||0)&&r.solved);if(cur){g.fillStyle='rgba(47,143,216,.28)';rr(g,12,y-19,w-24,38,8);g.fill();}
   txt(g,(i+1)+'',30,y,18,'#8ab4d8','center',700);fitTxt(g,r3Eq(i),w/2-10,y,26,done?'#7fe0b0':cur?'#ffe2a6':'#6f7c99',w-120,700);txt(g,done?`x = ${e.x} ✓`:cur?'◀ ahora':'',w-46,y,16,done?'#7fe0b0':'#ffe2a6','center',700);});},{glow:.5});
 SCR('tools',119,Y0+8,132,150,40,0,300,80,(g,w,h)=>{crt(g,w,h,'#1c1830');txt(g,'MARTILLOS',w/2,18,16,'#ffd27a','center',700);txt(g,'−  quita 1 cubo     ÷  reparte en grupos',w/2,52,17,'#efe9ff','center',700);},{glow:.4});}
const _room2_14=room2;room2=function(dt){_room2_14(dt);drawR3Board();};

/* ---------- Sala 4: solo encontrar el error y completar la frase ---------- */
function projUse(p){const r=S.r4;if(r.playing)return;r.tok++;const tok=r.tok,fast=r.played;r.playing=true;r.played=false;r.rev=[0,0];r.revK=[[],[]];
 const RES=resol(),step=fast?1:2.2;let t=0;const ev=[];const say4=(who,txt)=>{const d=subDur({text:txt,sec:3})+.3;ev.push([t,()=>sayQ([{who,text:txt,sec:d-.2,col:ROOMCOL[3]}])]);t+=d;};
 say4('X',`Bip. Para abrir el seguro necesitaba la posición x que cumple ${eqT()}.`);
 say4('X','Martina y Emma me dejaron sus resoluciones. Primero, la de Martina…');
 RES[0].forEach((l,k)=>{ev.push([t,()=>{r.revWho=0;r.rev[0]=k+1;r.revK[0][k]=0;SFX.laser();}]);t+=step;});
 say4('X','Ahora, la de Emma…');
 RES[1].forEach((l,k)=>{ev.push([t,()=>{r.revWho=1;r.rev[1]=k+1;r.revK[1][k]=0;SFX.laser();}]);t+=step;});
 say4('X',`Dos resultados distintos: ${nf(resM())} y ${nf(resE())}. Elegí la hoja más corta, la de ${TECH[P.bad]}, y quise marcar x = ${nf(P.w)}… sin comprobar.`);
 say4('X','¡Bip! El seguro solo acepta posiciones enteras. Se trabó y la cápsula se cerró conmigo dentro. ¡Ayuda!');
 ev.push([t,()=>{r.playing=false;r.played=true;addLog('x4','X · registro',`Resolución de Martina: ${resol()[0].join(' → ')}. Resolución de Emma: ${resol()[1].join(' → ')}. X usó la de ${TECH[P.bad]}.`,true);
  if(!r.errFound)later(.6,()=>talkSeq([{who:'Oopi',text:`Su misión: descubrir qué resolución tiene un error, en qué paso y por qué. Pista: ¿una posición puede valer ${nf(P.w)}?`,col:'#3aa65a'},{who:'Oopi',text:'Vayan a la mesa de análisis, en el centro de la sala, y marquen el primer paso con error.',col:'#3aa65a'}]));}]);
 ev.forEach(([at,fn])=>later(at,()=>{if(S.r4.tok===tok)fn();}));}
anSubmit=function(){const r=S.r4,an=r.an,fb=$('anFb');if(r.errFound){closeAn();return;}fb.className='bad';const g=P.a+P.b;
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
 r.errFound=true;r.lock1=true;r.checked=true;ensureCase().solved=true;fb.className='ok';fb.textContent=`¡Exacto! ${P.a}·x significa «${P.a} por un número desconocido»: no se puede sumar con ${P.b}. Por eso ${P.a}·x + ${P.b} no es ${g}·x. ¡El primer seguro cede!`;
 SFX.big();SFX.lock();S.shake=.4;punch(.05);confetti(DESK.x+DESK.w/2,DESK.y+26,30);
 addLog('error','Error encontrado',`Hoja de ${TECH[P.bad]}, paso 2: ${P.T} = ${P.a}·x + ${P.b} → ${P.T} = ${g}·x ✕. ${P.a}·x y ${P.b} no son términos semejantes, no se pueden sumar. La resolución correcta: ${resol()[1-P.bad].join(' → ')}.`);
 const col=INK[P.bad?2:0];later(1.8,()=>{closeAn();talkSeq([{who:'Oopi',text:`¡Error encontrado! Está en el paso 2 de ${TECH[P.bad]}: juntó ${P.a}x y ${P.b}, que no son términos semejantes. La resolución correcta es la de ${TECH[1-P.bad]}: x = ${P.x}.`,col:'#3aa65a'},
  {who:TECH[P.bad]+' (radio)',text:`Ay… junté el ${P.a}x con el ${P.b} como si fueran lo mismo. ¡Con razón me dio con coma! Perdón, X.`,col},
  {who:'Oopi',text:`Último paso: en la consola, armen la frase que explica el paso correcto (qué se hizo con el ${P.b}, dónde, para qué y qué se conserva). ¡Y X queda libre!`,col:'#3aa65a'}]);oopiLast=T;hudDirty=true;});};
consoleUse=function(p){const r=S.r4;if(!r.errFound){sub('Consola','Bloqueada. Primero encuentren el error en la mesa de análisis.',4,ROOMCOL[3]);return;}
 if(r.justified){sub('Consola',`«Restamos ${P.b} a ambos miembros para cancelar el + ${P.b}, y así la igualdad se conserva.»`,5.5,ROOMCOL[3]);return;}
 openDial(p,{kind:'word',title:'Frase · ranura '+(Math.min(4,r.slots.filter(v=>v!==null).length+1))+' de 4: '+['qué se hizo','dónde','para qué','qué se conserva'][Math.min(3,r.slots.filter(v=>v!==null).length)],n:0,min:0,max:WORDS.length-1,preview:()=>r.slots.filter(v=>v!==null).map(i=>WORDS[i]).join(' ')||'(frase vacía)',
  ok:(op,n)=>{const i=r.slots.indexOf(null);if(i<0)return;r.slots[i]=n;r.cmsg='';SFX.place();if(r.slots.every(v=>v!==null))judgePhrase();else consoleUse(p);},
  del:()=>{for(let i=3;i>=0;i--)if(r.slots[i]!==null){r.slots[i]=null;r.cmsg='';SFX.drop();break;}}});};

/* ---------- objetos de las salas ---------- */
const _buildObjs14=buildObjs;buildObjs=function(){_buildObjs14();
 OBJ[0]=OBJ[0].filter(o=>o.kind!=='rail'&&o.kind!=='term'&&o.id!=='rack');
 const sc=OBJ[0].find(o=>o.id==='scanner');sc.verb=()=>'Leer el escáner';sc.use=()=>sub('Escáner',scannerHint(),5,ROOMCOL[0]);
 if(R1E.length)r1Layout();
 const lv=OBJ[1].find(o=>o.id==='lev2');if(lv){lv.x=724;lv.y=318;}
 OBJ[2]=OBJ[2].filter(o=>o.id!=='lector'&&o.id!=='cyltray');
 const pil=OBJ[2].find(o=>o.id==='pillar');pil.use=()=>sub('Balanza',`Ecuación ${(S.r3.eqi||0)+1} de 3: ${balanceText()} Usen los martillos del soporte (pared izquierda).`,5,ROOMCOL[2]);
 OBJ[3]=OBJ[3].filter(o=>!['bench4','st4L','st4R','lev4','dial'].includes(o.id));
 const cap=OBJ[3].find(o=>o.id==='capsule');cap.use=()=>sub('Cápsula',S.r4.lock2?'¡Abierta!':S.r4.lock1?'El primer seguro cedió. Falta el segundo: completen la frase en la consola.':'Dos seguros la sellan. El primero cede cuando encuentren el error en la mesa de análisis; el segundo, con la frase correcta en la consola.',5,ROOMCOL[3]);
 const co=OBJ[3].find(o=>o.id==='console');co.verb=()=>!S.r4.errFound?'Leer consola':S.r4.justified?'Leer consola':'Armar la frase';
 solidCache={};};
$('anGo').onclick=()=>anSubmit();

/* ---------- objetivos, etapas y pistas ---------- */
const _goal14=goal;goal=function(){const s=S;if(s.room===4)return extGoal();
 if(s.room===0)return s.r1.done?'¡Puerta abierta! Sigan las huellas de X.':`Ecuación ${(s.r1.eq||0)+1} de 3: ${r1EqTxt(s.r1.eq||0)} · pongan cada etiqueta en su parte (${r1Count()}/4).`;
 if(s.room===2)return s.r3.checked?'Registro libre: a la cámara de rescate.':`Balanza · ecuación ${(s.r3.eqi||0)+1} de 3: ${r3Eq(s.r3.eqi||0)}. Usen los martillos hasta dejar x sola.`;
 if(s.room===3)return s.ended?'X está a salvo.':!s.r4.played?(s.r4.playing?'Miren las dos resoluciones en la pared.':'Activen el proyector: dos resoluciones.'):!s.r4.errFound?'Mesa de análisis: ¿qué paso tiene el error y por qué?':'Consola: completen la frase que explica el paso correcto.';
 return _goal14();};
const _stageKey14=stageKey;stageKey=function(){const s=S;if(s.ended)return 'end';if(s.room===4||!ensureCase().hatch)return _stageKey14();
 if(s.room===0)return s.r1.done?'door':'r0_tags';
 if(s.room===2)return s.r3.checked?'door':s.r3.solved?'r2_wait':!PL.some(p=>p.hold&&p.hold.kind==='tool')&&s.r3.L.b===P.b3&&s.r3.L.a===P.a3?'r2_tool':'r2_bal';
 if(s.room===3)return !s.r4.played?'r3_play':!s.r4.errFound?'r3_err':!s.r4.justified?'r3_frase':'end';
 return _stageKey14();};
const _hintsFor14b=hintsFor;hintsFor=function(k){const e=R1E[S.r1.eq||0];
 if(k==='r0_tags'&&e)return[`Cada etiqueta nombra una parte de ${r1EqTxt(S.r1.eq||0)}. Miren qué hace cada número: ¿está pegado a la x o va solo?`,`La x es la incógnita. El ${e.a}, pegado a la x, la multiplica: es el coeficiente. El ${e.b} y el ${e.c} van solos: son términos independientes.`,`Lleven «Incógnita» a la placa x, «Coeficiente» a la placa ${e.a} y las dos de «Término independiente» a ${e.b} y a ${e.c}. Si faltan etiquetas, abran los archivadores.`];
 if(k==='r2_tool'||k==='r2_bal'){const r=S.r3,q=R3E[r.eqi||0];if(!q)return _hintsFor14b(k);const eq=r3Eq(r.eqi||0);
  const tool=PL.some(p=>p.hold&&p.hold.kind==='tool')?'':'Primero tomen un martillo del soporte de la pared izquierda (E). ';
  if(q.b===0)return[`${tool}En ${eq} hay ${q.a} cápsulas iguales y ningún cubo suelto. ¿Qué martillo parte un platillo en grupos iguales?`,`Usen el martillo repartidor (÷) en un platillo y elijan ${q.a} grupos. Después, lo mismo en el otro platillo.`,`${eq} → repartir entre ${q.a} en los dos platillos → x = ${q.c} ÷ ${q.a} = ${q.x}.`];
  if(q.a===1)return[`${tool}En ${eq} la x está acompañada por ${q.b} cubos sueltos. ¿Qué martillo quita cubos?`,`Usen el martillo extractor (−1): quiten ${q.b} cubos del platillo izquierdo y ${q.b} del derecho.`,`${eq} → x + ${q.b} − ${q.b} = ${q.c} − ${q.b} → x = ${q.x}.`];
  return[`${tool}En ${eq} primero quiten los ${q.b} cubos sueltos (martillo extractor) y después repartan (martillo repartidor).`,`Extractor: ${q.b} golpes en cada platillo → ${q.a}x = ${q.c-q.b}. Luego repartidor: ${q.a} grupos en cada platillo.`,`${eq} → ${q.a}x = ${q.c-q.b} → x = ${q.x}.`];}
 if(k==='r3_frase')return['La frase explica el paso correcto: qué se hizo, dónde, para qué y qué se conserva.',`Para quitar el + ${P.b} se usa la operación inversa (restar) en los dos miembros.`,`Frase: «Restamos ${P.b} · a ambos miembros · para cancelar el + ${P.b} · y así la igualdad se conserva».`];
 if(k==='r3_err')return[`Una posición tiene que ser un número entero (0, 1, 2…). ¿Qué resultado no puede ser una posición?`,`¿Cuánto vale ${P.a}·x? Como x es desconocido, ¿se puede sumar ${P.a}·x con ${P.b}?`,`En la hoja de ${TECH[P.bad]}, el paso 2 junta ${P.a}·x + ${P.b} como ${P.a+P.b}·x. Marquen ese paso en la mesa de análisis y elijan «no son términos semejantes».`];
 return _hintsFor14b(k);};
Object.assign(ERRTIP,{r0_tags:'Miren qué hace cada número: si está pegado a la x la multiplica (coeficiente); si va solo, es un término independiente.',r3_frase:'La frase debe decir qué se hizo, dónde, para qué y qué se conserva.'});
const _stageTarget14b=stageTarget;stageTarget=function(k){if(k==='r3_frase')return[3,625,500,90];if(k==='r3_err')return[3,DESK.x+DESK.w/2,DESK.y+DESK.h/2,90];if(k==='r2_wait')return null;return _stageTarget14b(k);};
progress=function(){const ri=S.room;return ri===0?((S.r1.eq||0)*4+r1Count())/12:ri===1?(S.r2.installed+S.r2.cal)/4:ri===2?((S.r3.eqi||0)+(S.r3.solved?1:0))/3:(S.r4.errFound?.5:0)+(S.r4.justified?.5:0);};

/* ---------- al entrar a cada sala: guía paso a paso (y nada de radios encima) ---------- */
const _enterRoom14=enterRoom;enterRoom=function(){ensureCase();S.case.radio=S.case.radio||{};[0,1,2,3].forEach(i=>S.case.radio[i]=1);_enterRoom14();if(mode==='play'&&S.room<4)roomGuide(S.room);};
function introCine(){if(RM)return;CIN={t:0,dur:9};S.cine=true;
 later(.4,()=>sub('Estación Álgebra','Medianoche. Las luces de la estación parpadean: sin X, nadie revisa los motores.',4.2,'#8d6ad8'));
 later(4.8,()=>sub('Dra. Ibarra (radio)','Técnicas, las espero en el campamento. Sigan el camino iluminado.',4,'#8d6ad8'));later(2.4,()=>SFX.whoosh());}

/* ---------- final: estadísticas, personajes bailando y volver a intentar ---------- */
function fmtTime(ms){const s=Math.max(0,Math.round(ms/1000));return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;}
showEnding=function(v){$('ending').hidden=true;subQ=[];subUntil=0;SUBW=null;$('sub').hidden=true;$('hud').hidden=true;S.dance=true;
 const st=S.stages||{},keys=Object.keys(st),clean=keys.filter(k=>!(S.errStages||{})[k]&&!(S.hintStages||{})[k]).length;
 const e=$('endV');e.innerHTML=`<div class="et"><h2>¡X está a salvo!</h2><p>La estación vuelve a encenderse. ¡Gracias, técnicas!</p></div>
 <div class="eb"><div class="stats"><div class="stat"><b>${fmtTime(performance.now()-S.start)}</b><span>tiempo</span></div><div class="stat"><b>${S.errors}</b><span>respuestas incorrectas</span></div><div class="stat"><b>${S.hintsUsed||0}</b><span>pistas usadas</span></div><div class="stat"><b>${clean}/${keys.length||1}</b><span>retos sin errores ni pistas</span></div></div>
 <p class="why">El error estaba en el <b>paso 2</b> de la hoja de <b>${TECH[P.bad]}</b>: juntó ${P.a}x y ${P.b}, que no son términos semejantes. La respuesta correcta era <b>x = ${P.x}</b>: ${P.a}·${P.x} + ${P.b} = ${P.T} ✓.</p>
 <div class="row"><button class="btn primary" id="eRetry">↻ Volver a intentar</button><button class="btn" id="eRecap">Lo que aprendimos</button><button class="btn" id="eMenu2">Menú principal</button></div></div>`;
 e.hidden=false;$('eRetry').onclick=()=>{SFX.click();retryMission();};$('eMenu2').onclick=()=>{SFX.click();e.hidden=true;S.dance=false;toMenu();};
 $('eRecap').onclick=()=>{SFX.click();openGuide([{k:'Lo que aprendimos',t:'Las dos resoluciones',big:'✎',h:`<p><b>${TECH[P.bad]} ✕</b><br>${resol()[P.bad].join(' → ')}</p><p><b>${TECH[1-P.bad]} ✓</b><br>${resol()[1-P.bad].join(' → ')}</p><p>${P.a}·x y ${P.b} no son términos semejantes: no se pueden sumar.</p>`},
  {k:'Lo que aprendimos',t:'Comprobar siempre',big:'✓',h:`<p>Reemplazamos la x en la ecuación original: ${P.a}·${P.x} + ${P.b} = ${P.a*P.x} + ${P.b} = ${P.T} ✓.</p><p>Con x = ${nf(P.w)} no da: ${P.a}·${nf(P.w)} + ${P.b} = ${nf(P.a*P.w+P.b)} ≠ ${P.T}.</p><p>«Restamos ${P.b} a ambos miembros para cancelar el + ${P.b}, y así la igualdad se conserva.»</p>`},
  {k:'Lo que aprendimos',t:'Para conversar',big:'?',h:'<p>¿Cuál resolución es correcta? ¿Por qué? · ¿Cómo podemos verificar el resultado? · ¿Qué error aparece en la resolución incorrecta?</p><p>Practiquen: 2n + 1 = 627 · 10p − 15 = 675 · 36 − 4b = 80 · 420 = 140 + 21q.</p>'}],{k:'Lo que aprendimos',last:'Cerrar'});};
 setTimeout(()=>{const f=$('eRetry');f&&f.focus();},40);
 const L=[[PL[0],'¡Lo logramos!'],[PL[1]||PL[0],'¡Volvamos a intentarlo!']];L.forEach(([p,t],i)=>later(.5+i*3.6,()=>{if(S.dance)say(p,t,3.2);}));};
let RETRY=false;
function retryMission(){$('endV').hidden=true;S.dance=false;RETRY=true;startMission(solo);}
const _openStory14=openStory;openStory=function(){if(RETRY){RETRY=false;later(.1,()=>$('bGo').onclick());return true;}return _openStory14();};
const _toMenu14=toMenu;toMenu=function(){$('endV').hidden=true;S.dance=false;if(GD)closeGuide(false);$('hintCard').hidden=true;_toMenu14();};

/* ---------- bucle: congelar durante diálogos, registrar retos, baile final ---------- */
const _update14=update;update=function(dt){if(SUBW&&mode==='play'){for(const k in keys)keys[k]=false;PL.forEach(p=>{p.path=null;});}
 _update14(dt);
 if(mode==='play'&&!S.ended){const k=stageKey();if(S.curStage!==k){if(S.curStage&&/^(r\d|e_hatch)/.test(S.curStage))(S.stages=S.stages||{})[S.curStage]=1;S.curStage=k;}}
 if(S.dance){S.dT=(S.dT||0)+dt;const ph=S.dT;PL.forEach((p,i)=>{p.ang+=dt*(i?-2.2:2.2);if(((ph+i*.4)%1.3)<dt*1.2)p.hop=1;if(((ph+i*.7)%2.6)<dt*1.2)p.emote={k:'ok',t:0,life:1.4};});if(X&&((ph+.2)%1.1)<dt*1.2)X.hop=1;if(X)X.ang+=dt*1.6;}};
const _reset14=reset;reset=function(){_reset14();r1Roll();r3Roll();S.r1.eq=0;S.r1.lock=false;buildObjs();r1Layout();r3Load(0);
 for(let i=ITEMS.length-1;i>=0;i--)if(ITEMS[i].kind==='cyl')ITEMS.splice(i,1);
 INV.extractor.d='Martillo extractor (−1): cada golpe sobre un platillo de la balanza quita 1 cubo. Hay que hacer lo mismo en el otro platillo.';INV.repartidor.d='Martillo repartidor (÷): parte un platillo en grupos iguales y deja uno. Hay que repartir igual en el otro platillo.';
 S.hintsUsed=0;S.hintStages={};S.errStages={};S.stages={};S.curStage='';S.dance=false;S.dT=0;S.guides={};S.guideExtQ=0;SUBW=null;GHD=0;};
const _bGo14=$('bGo').onclick;$('bGo').onclick=()=>{_bGo14();S.start=performance.now();};
reset();fit();
window.__mision.v14={get trans(){return trans},get CIN(){return CIN},get OXv(){return OX},get R1E(){return R1E},get R3E(){return R3E},get GD(){return GD},get SUBW(){return SUBW},subNext,r1Count,r1EqTxt,r3Eq,trailTarget,trailPos,stageKey:()=>stageKey(),guideStep,closeGuide,closeHint,openGuideIndex,get VW(){return VW},get VH(){return VH},inks:()=>inks(),talk:(id)=>talk(id,PL[0]),giveHint:()=>giveHint(false)};
