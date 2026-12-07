/* Motor 2.5D propio: WebGL2, sombras PCF, luces puntuales, piel esquelética, bloom y viñeta. */
const M4={
 id(){const m=new Float32Array(16);m[0]=m[5]=m[10]=m[15]=1;return m;},
 mul(a,b,o=new Float32Array(16)){for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s;}return o;},
 persp(fov,asp,n,f){const t=1/Math.tan(fov/2),m=new Float32Array(16);m[0]=t/asp;m[5]=t;m[10]=(f+n)/(n-f);m[11]=-1;m[14]=2*f*n/(n-f);return m;},
 ortho(l,r,b,t,n,f){const m=M4.id();m[0]=2/(r-l);m[5]=2/(t-b);m[10]=-2/(f-n);m[12]=-(r+l)/(r-l);m[13]=-(t+b)/(t-b);m[14]=-(f+n)/(f-n);return m;},
 look(e,c,u){let z=[e[0]-c[0],e[1]-c[1],e[2]-c[2]];let l=Math.hypot(...z);z=z.map(v=>v/l);let x=[u[1]*z[2]-u[2]*z[1],u[2]*z[0]-u[0]*z[2],u[0]*z[1]-u[1]*z[0]];l=Math.hypot(...x);x=x.map(v=>v/l);
  const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];const m=M4.id();
  m[0]=x[0];m[4]=x[1];m[8]=x[2];m[1]=y[0];m[5]=y[1];m[9]=y[2];m[2]=z[0];m[6]=z[1];m[10]=z[2];
  m[12]=-(x[0]*e[0]+x[1]*e[1]+x[2]*e[2]);m[13]=-(y[0]*e[0]+y[1]*e[1]+y[2]*e[2]);m[14]=-(z[0]*e[0]+z[1]*e[1]+z[2]*e[2]);return m;},
 // T * Ry * Rx * Rz * S
 trs(x,y,z,ry=0,sx=1,sy=sx,sz=sx,rx=0,rz=0){const m=new Float32Array(16);
  const cy=Math.cos(ry),sny=Math.sin(ry),cx=Math.cos(rx),snx=Math.sin(rx),cz=Math.cos(rz),snz=Math.sin(rz);
  // R = Ry*Rx*Rz
  const r00=cy*cz+sny*snx*snz,r01=-cy*snz+sny*snx*cz,r02=sny*cx,r10=cx*snz,r11=cx*cz,r12=-snx,r20=-sny*cz+cy*snx*snz,r21=sny*snz+cy*snx*cz,r22=cy*cx;
  m[0]=r00*sx;m[1]=r10*sx;m[2]=r20*sx;m[4]=r01*sy;m[5]=r11*sy;m[6]=r21*sy;m[8]=r02*sz;m[9]=r12*sz;m[10]=r22*sz;m[12]=x;m[13]=y;m[14]=z;m[15]=1;return m;},
 inv(m){const a=m,o=new Float32Array(16);
  const b00=a[0]*a[5]-a[1]*a[4],b01=a[0]*a[6]-a[2]*a[4],b02=a[0]*a[7]-a[3]*a[4],b03=a[1]*a[6]-a[2]*a[5],b04=a[1]*a[7]-a[3]*a[5],b05=a[2]*a[7]-a[3]*a[6],
  b06=a[8]*a[13]-a[9]*a[12],b07=a[8]*a[14]-a[10]*a[12],b08=a[8]*a[15]-a[11]*a[12],b09=a[9]*a[14]-a[10]*a[13],b10=a[9]*a[15]-a[11]*a[13],b11=a[10]*a[15]-a[11]*a[14];
  let d=b00*b11-b01*b10+b02*b09+b03*b08-b04*b07+b05*b06;if(!d)return M4.id();d=1/d;
  o[0]=(a[5]*b11-a[6]*b10+a[7]*b09)*d;o[1]=(a[2]*b10-a[1]*b11-a[3]*b09)*d;o[2]=(a[13]*b05-a[14]*b04+a[15]*b03)*d;o[3]=(a[10]*b04-a[9]*b05-a[11]*b03)*d;
  o[4]=(a[6]*b08-a[4]*b11-a[7]*b07)*d;o[5]=(a[0]*b11-a[2]*b08+a[3]*b07)*d;o[6]=(a[14]*b02-a[12]*b05-a[15]*b01)*d;o[7]=(a[8]*b05-a[10]*b02+a[11]*b01)*d;
  o[8]=(a[4]*b10-a[5]*b08+a[7]*b06)*d;o[9]=(a[1]*b08-a[0]*b10-a[3]*b06)*d;o[10]=(a[12]*b04-a[13]*b02+a[15]*b00)*d;o[11]=(a[9]*b02-a[8]*b04-a[11]*b00)*d;
  o[12]=(a[5]*b07-a[4]*b09-a[6]*b06)*d;o[13]=(a[0]*b09-a[1]*b07+a[2]*b06)*d;o[14]=(a[13]*b01-a[12]*b03-a[14]*b00)*d;o[15]=(a[8]*b03-a[9]*b01+a[10]*b00)*d;return o;},
 xf(m,x,y,z,w=1){return[m[0]*x+m[4]*y+m[8]*z+m[12]*w,m[1]*x+m[5]*y+m[9]*z+m[13]*w,m[2]*x+m[6]*y+m[10]*z+m[14]*w,m[3]*x+m[7]*y+m[11]*z+m[15]*w];}
};
function quatMat(t,q,o,off){const[x,y,z,w]=q;o[off]=1-2*(y*y+z*z);o[off+1]=2*(x*y+z*w);o[off+2]=2*(x*z-y*w);o[off+3]=0;o[off+4]=2*(x*y-z*w);o[off+5]=1-2*(x*x+z*z);o[off+6]=2*(y*z+x*w);o[off+7]=0;
 o[off+8]=2*(x*z+y*w);o[off+9]=2*(y*z-x*w);o[off+10]=1-2*(x*x+y*y);o[off+11]=0;o[off+12]=t[0];o[off+13]=t[1];o[off+14]=t[2];o[off+15]=1;}

const E=(()=>{
let gl,cv,W=960,H=600,DPR=1,progs={},meshes={},tex={},white,list=[],trans=[],cam={vp:M4.id(),v:M4.id(),p:M4.id(),eye:[0,0,0]},
 fb={},SM=2048,lightVP=M4.id(),lights=[],env={},ok=false,pack=null,bin=null,stats={draws:0};
const VS=`#version 300 es
layout(location=0)in vec3 a_p;layout(location=1)in vec4 a_n;layout(location=2)in vec2 a_t;layout(location=3)in uvec4 a_j;layout(location=4)in vec4 a_w;
uniform mat4 u_vp,u_m,u_lvp;uniform mat4 u_j[8];uniform int u_sk;uniform vec4 u_uv;
out vec3 v_w;out vec3 v_n;out vec2 v_t;out vec4 v_l;
void main(){vec4 p=vec4(a_p,1.);vec3 n=a_n.xyz;
 if(u_sk==1){mat4 s=u_j[a_j.x]*a_w.x+u_j[a_j.y]*a_w.y+u_j[a_j.z]*a_w.z+u_j[a_j.w]*a_w.w;p=s*p;n=mat3(s)*n;}
 vec4 w=u_m*p;v_w=w.xyz;v_n=mat3(u_m)*n;v_t=a_t*u_uv.zw+u_uv.xy;v_l=u_lvp*w;gl_Position=u_vp*w;}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 v_w;in vec3 v_n;in vec2 v_t;in vec4 v_l;
uniform sampler2D u_tex;uniform sampler2DShadow u_sm;uniform vec3 u_tint,u_emit,u_ldir,u_lcol,u_sky,u_gnd,u_cam,u_rim;uniform float u_alpha,u_unlit,u_rec,u_glow,u_cut,u_et;
uniform vec4 u_pl[8];uniform vec3 u_plc[8];uniform int u_npl;uniform vec2 u_smt;
out vec4 o;
float shad(vec3 N){vec3 c=v_l.xyz/v_l.w*.5+.5;if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.)return 1.;float b=.0012+.002*(1.-abs(dot(N,u_ldir)));float s=0.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=texture(u_sm,vec3(c.xy+vec2(i,j)*u_smt*1.3,c.z-b));return s/9.;}
void main(){vec4 tx=texture(u_tex,v_t);if(tx.a<u_cut)discard;vec3 base=tx.rgb*u_tint;
 float em=clamp(max(u_emit.r,max(u_emit.g,u_emit.b))*1.4,0.,1.);
 if(u_unlit>.5){o=vec4(base+u_emit,u_alpha<1.?u_alpha*tx.a:max(em,u_glow));return;}
 vec3 N=normalize(v_n);vec3 V=normalize(u_cam-v_w);float nl=dot(N,-u_ldir);
 float d=smoothstep(-.05,.55,nl);float sh=u_rec>.5?shad(N):1.;
 vec3 amb=mix(u_gnd,u_sky,N.y*.5+.5);
 vec3 col=base*(amb+u_lcol*d*mix(.18,1.,sh));
 for(int i=0;i<8;i++){if(i>=u_npl)break;vec3 L=u_pl[i].xyz-v_w;float dd=length(L);float at=clamp(1.-dd/u_pl[i].w,0.,1.);at*=at;col+=base*u_plc[i]*at*(.35+.65*max(dot(N,L/dd),0.));}
 float rim=pow(1.-max(dot(N,V),0.),3.);col+=u_rim*rim*.55*(.4+.6*sh);
 col+=u_emit+base*u_et;o=vec4(col,u_alpha<1.?u_alpha*tx.a:max(em,u_glow));}`;
const SVS=`#version 300 es
layout(location=0)in vec3 a_p;layout(location=3)in uvec4 a_j;layout(location=4)in vec4 a_w;uniform mat4 u_vp,u_m;uniform mat4 u_j[8];uniform int u_sk;
void main(){vec4 p=vec4(a_p,1.);if(u_sk==1){mat4 s=u_j[a_j.x]*a_w.x+u_j[a_j.y]*a_w.y+u_j[a_j.z]*a_w.z+u_j[a_j.w]*a_w.w;p=s*p;}gl_Position=u_vp*u_m*p;}`;
const SFS=`#version 300 es
precision mediump float;out vec4 o;void main(){o=vec4(1);}`;
const QVS=`#version 300 es
layout(location=0)in vec2 a_p;out vec2 v;void main(){v=a_p*.5+.5;gl_Position=vec4(a_p,0,1);}`;
const BRIGHT=`#version 300 es
precision mediump float;in vec2 v;uniform sampler2D u_t;uniform vec2 u_px;out vec4 o;
void main(){vec3 c=vec3(0);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)c+=texture(u_t,v+vec2(i,j)*u_px).rgb;c/=9.;float l=max(c.r,max(c.g,c.b));float m=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)m+=texture(u_t,v+vec2(i,j)*u_px).a;m/=9.;o=vec4(c*(m*.6+smoothstep(.98,1.,l)*.2),1);}`;
const BLUR=`#version 300 es
precision mediump float;in vec2 v;uniform sampler2D u_t;uniform vec2 u_d;out vec4 o;
void main(){vec3 c=texture(u_t,v).rgb*.227;c+=(texture(u_t,v+u_d*1.385).rgb+texture(u_t,v-u_d*1.385).rgb)*.316;c+=(texture(u_t,v+u_d*3.231).rgb+texture(u_t,v-u_d*3.231).rgb)*.07;o=vec4(c,1);}`;
const COMP=`#version 300 es
precision mediump float;in vec2 v;uniform sampler2D u_s,u_b;uniform float u_bl,u_time,u_fade;uniform vec3 u_grade;out vec4 o;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 c=texture(u_s,v).rgb+texture(u_b,v).rgb*u_bl;
 c=mix(c,c*c*(3.-2.*c),.18);c+=u_grade*(1.-c)*.03;
 vec2 q=v-.5;q.x*=1.2;float vg=smoothstep(.95,.32,length(q));c*=mix(.62,1.,vg);
 c+=(h(v*913.+u_time)-.5)*.022;c*=u_fade;o=vec4(c,1);}`;

function sh(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s;}
function prog(vs,fs){const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,vs));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));
 const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name.replace('[0]','')]=gl.getUniformLocation(p,a.name);}return{p,u};}
function texFrom(img,opt={}){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
 const mip=opt.mip!==false;if(mip)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,opt.near?gl.NEAREST:gl.LINEAR);
 const wr=opt.repeat?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,wr);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,wr);return t;}
function upd(t,img){gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.generateMipmap(gl.TEXTURE_2D);}
function mkVAO(buf,ibuf,stride,sk,vo){const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,stride,vo);
 gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.BYTE,true,stride,vo+12);
 gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,2,gl.UNSIGNED_SHORT,true,stride,vo+16);
 if(sk){gl.enableVertexAttribArray(3);gl.vertexAttribIPointer(3,4,gl.UNSIGNED_BYTE,stride,vo+20);gl.enableVertexAttribArray(4);gl.vertexAttribPointer(4,4,gl.UNSIGNED_BYTE,true,stride,vo+24);}
 else{gl.disableVertexAttribArray(3);gl.disableVertexAttribArray(4);gl.vertexAttribI4ui(3,0,0,0,0);gl.vertexAttrib4f(4,1,0,0,0);}
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ibuf);gl.bindVertexArray(null);return v;}
// procedural geometry in the same vertex layout
function geo(P,N,T,I,name,b){const n=P.length/3,stride=20,buf=new ArrayBuffer(n*stride),dv=new DataView(buf);
 for(let i=0;i<n;i++){const o=i*stride;dv.setFloat32(o,P[i*3],true);dv.setFloat32(o+4,P[i*3+1],true);dv.setFloat32(o+8,P[i*3+2],true);
  dv.setInt8(o+12,Math.round(N[i*3]*127));dv.setInt8(o+13,Math.round(N[i*3+1]*127));dv.setInt8(o+14,Math.round(N[i*3+2]*127));
  dv.setUint16(o+16,Math.round(Math.min(1,Math.max(0,T[i*2]))*65535),true);dv.setUint16(o+18,Math.round(Math.min(1,Math.max(0,T[i*2+1]))*65535),true);}
 const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,buf,gl.STATIC_DRAW);const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);
 meshes[name]={prims:[{vao:mkVAO(vb,ib,stride,0,0),ic:I.length,sk:0}],min:b[0],max:b[1],tex:'w'};}
function mkBox(){const P=[],N=[],T=[],I=[];const F=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
 F.forEach(n=>{const u=n[1]?[1,0,0]:[0,1,0];const v=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]];const b=P.length/3;
  [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,c])=>{P.push(.5*(n[0]+a*u[0]+c*v[0]),.5*(n[1]+a*u[1]+c*v[1])+.5,.5*(n[2]+a*u[2]+c*v[2]));N.push(...n);T.push((a+1)/2,(1-c)/2);});I.push(b,b+1,b+2,b,b+2,b+3);});
 // ensure CCW from outside
 for(let i=0;i<I.length;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3;const e1=[P[b]-P[a],P[b+1]-P[a+1],P[b+2]-P[a+2]],e2=[P[c]-P[a],P[c+1]-P[a+1],P[c+2]-P[a+2]];const cr=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]];if(cr[0]*N[a]+cr[1]*N[a+1]+cr[2]*N[a+2]<0){const t=I[i+1];I[i+1]=I[i+2];I[i+2]=t;}}
 geo(P,N,T,I,'box',[[-.5,0,-.5],[.5,1,.5]]);}
function mkCyl(seg=40,name='cyl',top=1){const P=[],N=[],T=[],I=[];for(let i=0;i<=seg;i++){const a=i/seg*Math.PI*2,x=Math.cos(a)*.5,z=Math.sin(a)*.5;P.push(x,0,z,x*top,1,z*top);N.push(x*2,0,z*2,x*2,0,z*2);T.push(i/seg,1,i/seg,0);}
 for(let i=0;i<seg;i++){const a=i*2;I.push(a,a+1,a+2,a+1,a+3,a+2);}
 [1,0].forEach(y=>{const c=P.length/3;P.push(0,y,0);N.push(0,y?1:-1,0);T.push(.5,.5);for(let i=0;i<=seg;i++){const a=i/seg*Math.PI*2,r=y?.5*top:.5;P.push(Math.cos(a)*r,y,Math.sin(a)*r);N.push(0,y?1:-1,0);T.push(.5+Math.cos(a)*.5,.5+Math.sin(a)*.5);}
  for(let i=0;i<seg;i++)y?I.push(c,c+2+i,c+1+i):I.push(c,c+1+i,c+2+i);});
 geo(P,N,T,I,name,[[-.5,0,-.5],[.5,1,.5]]);}
function mkSphere(seg=16,name='sph'){const P=[],N=[],T=[],I=[];for(let j=0;j<=seg;j++){const v=j/seg,th=v*Math.PI;for(let i=0;i<=seg;i++){const u=i/seg,ph=u*Math.PI*2;const x=Math.sin(th)*Math.cos(ph),y=Math.cos(th),z=Math.sin(th)*Math.sin(ph);P.push(x*.5,y*.5+.5,z*.5);N.push(x,y,z);T.push(u,v);}}
 for(let j=0;j<seg;j++)for(let i=0;i<seg;i++){const a=j*(seg+1)+i,b=a+seg+1;I.push(a,a+1,b,a+1,b+1,b);}geo(P,N,T,I,name,[[-.5,0,-.5],[.5,1,.5]]);}
function mkPlane(){geo([-.5,0,-.5,.5,0,-.5,.5,0,.5,-.5,0,.5],[0,1,0,0,1,0,0,1,0,0,1,0],[0,0,1,0,1,1,0,1],[0,2,1,0,3,2],'plane',[[-.5,0,-.5],[.5,0,.5]]);
 geo([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],[0,0,1,0,0,1,0,0,1,0,0,1],[0,1,1,1,1,0,0,0],[0,1,2,0,2,3],'quad',[[-.5,0,0],[.5,1,0]]);}
function mkTorus(R=.38,r=.12,s1=24,s2=10){const P=[],N=[],T=[],I=[];for(let i=0;i<=s1;i++){const a=i/s1*Math.PI*2;for(let j=0;j<=s2;j++){const b=j/s2*Math.PI*2;const cx=Math.cos(a),cz=Math.sin(a);P.push((R+r*Math.cos(b))*cx,r*Math.sin(b),(R+r*Math.cos(b))*cz);N.push(Math.cos(b)*cx,Math.sin(b),Math.cos(b)*cz);T.push(i/s1,j/s2);}}
 for(let i=0;i<s1;i++)for(let j=0;j<s2;j++){const a=i*(s2+1)+j,b=a+s2+1;I.push(a,a+1,b,a+1,b+1,b);}geo(P,N,T,I,'torus',[[-.5,-.12,-.5],[.5,.12,.5]]);}

function mkFB(w,h,o={}){const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);const r={f,w,h};
 if(o.msaa){const s=Math.min(4,gl.getParameter(gl.MAX_SAMPLES));r.c=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,r.c);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,s,gl.RGBA8,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,r.c);
  r.d=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,r.d);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,s,gl.DEPTH_COMPONENT24,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,r.d);}
 else if(o.depth){r.t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,r.t);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,w,h);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,r.t,0);}
 else{r.t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,r.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,r.t,0);}
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);return r;}
let quadVAO;
function resize(w,h,dpr){W=w;H=h;DPR=Math.min(2,dpr||1);const pw=Math.round(w*DPR),ph=Math.round(h*DPR);if(cv.width===pw&&cv.height===ph&&fb.ms)return;cv.width=pw;cv.height=ph;
 ['ms','sc','b1','b2'].forEach(k=>{if(fb[k]){gl.deleteFramebuffer(fb[k].f);}});
 fb.ms=mkFB(pw,ph,{msaa:1});fb.sc=mkFB(pw,ph);const bw=Math.max(1,pw>>2),bh=Math.max(1,ph>>2);fb.b1=mkFB(bw,bh);fb.b2=mkFB(bw,bh);}
function init(canvas,pk,binBuf,imgs){cv=canvas;gl=cv.getContext('webgl2',{antialias:false,alpha:false,premultipliedAlpha:false,powerPreference:'high-performance',preserveDrawingBuffer:false});if(!gl)return false;
 progs.m=prog(VS,FS);progs.s=prog(SVS,SFS);progs.br=prog(QVS,BRIGHT);progs.bl=prog(QVS,BLUR);progs.co=prog(QVS,COMP);
 pack=pk;bin=binBuf;const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Uint8Array(binBuf),gl.STATIC_DRAW);
 const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint8Array(binBuf),gl.STATIC_DRAW);
 for(const k in pk.models){const m=pk.models[k];meshes[k]={tex:m.tex,min:m.min,max:m.max,prims:m.prims.map(p=>({vao:mkVAO(vb,ib,p.sk?28:20,p.sk,p.vo),ic:p.ic,io:p.io,sk:p.sk}))};}
 for(const k in imgs)tex[k]=texFrom(imgs[k],{near:true,mip:false});
 const wc=document.createElement('canvas');wc.width=wc.height=4;const g=wc.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,4,4);tex.w=texFrom(wc,{mip:false});
 mkBox();mkCyl();mkCyl(20,'cone',0);mkCyl(6,'hex');mkSphere();mkPlane();mkTorus();
 quadVAO=gl.createVertexArray();gl.bindVertexArray(quadVAO);const qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindVertexArray(null);
 fb.sm=mkFB(SM,SM,{depth:1});ok=true;return true;}

// camera: target point, pitch, distance, fov
let VOX=0,VOY=0,VH0=0,VFW=0,VFH=0;function view(ox,oy,h0,fw,fh){VOX=ox;VOY=oy;VH0=h0;VFW=fw;VFH=fh;}
const vOn=()=>VH0&&W===VFW&&H===VFH;
function setCam(tx,ty,tz,pitch,dist,fov,yaw=0){const e=[tx+Math.sin(yaw)*Math.cos(pitch)*dist,ty+Math.sin(pitch)*dist,tz+Math.cos(yaw)*Math.cos(pitch)*dist];
 cam.v=M4.look(e,[tx,ty,tz],[0,1,0]);cam.p=M4.persp(fov,W/H,dist*.2,dist*3);if(vOn()){const k=VH0/H;cam.p[0]*=k;cam.p[5]*=k;}cam.vp=M4.mul(cam.p,cam.v);cam.ivp=M4.inv(cam.vp);cam.eye=e;cam.tgt=[tx,ty,tz];}
function project(x,y,z){const c=M4.xf(cam.vp,x,y,z);if(c[3]<=0)return null;const o=vOn();return[(c[0]/c[3]*.5+.5)*W-(o?VOX:0),(1-(c[1]/c[3]*.5+.5))*H-(o?VOY:0),c[2]/c[3]];}
function ray(sx,sy,planeY=0){if(vOn()){sx+=VOX;sy+=VOY;}const nx=sx/W*2-1,ny=1-sy/H*2;const a=M4.xf(cam.ivp,nx,ny,-1),b=M4.xf(cam.ivp,nx,ny,1);const p0=[a[0]/a[3],a[1]/a[3],a[2]/a[3]],p1=[b[0]/b[3],b[1]/b[3],b[2]/b[3]];
 const t=(planeY-p0[1])/(p1[1]-p0[1]);return[p0[0]+(p1[0]-p0[0])*t,planeY,p0[2]+(p1[2]-p0[2])*t];}
function setLight(dir,col,box){const l=Math.hypot(...dir);env.ldir=dir.map(v=>v/l);env.lcol=col;const c=[(box[0]+box[1])/2,0,(box[2]+box[3])/2];const R=Math.hypot(box[1]-box[0],box[3]-box[2])*.6;
 const e=[c[0]-env.ldir[0]*R*2,c[1]-env.ldir[1]*R*2,c[2]-env.ldir[2]*R*2];const v=M4.look(e,c,[0,1,0]);lightVP=M4.mul(M4.ortho(-R,R,-R,R,R*.5,R*3.5),v);}
function setEnv(o){Object.assign(env,o);}
function begin(){list=[];trans=[];lights=[];stats.draws=0;}
function draw(key,m,o={}){const me=typeof key==='string'?meshes[key]:key;if(!me)return;const d={me,m,o};(o.alpha!==undefined&&o.alpha<1||o.blend)?trans.push(d):list.push(d);}
function light(x,y,z,r,col){if(lights.length<24)lights.push([x,y,z,r,col]);}
const I4=M4.id(),UV0=[0,0,1,1];
function bindDraw(P,d,shadow){const{me,m,o}=d;gl.uniformMatrix4fv(P.u.u_m,false,m);
 if(!shadow){const t=o.tex?(typeof o.tex==='string'?tex[o.tex]:o.tex):tex[me.tex]||tex.w;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);
  const ti=o.tint||[1,1,1];gl.uniform3f(P.u.u_tint,ti[0],ti[1],ti[2]);const em=o.emit||[0,0,0];gl.uniform3f(P.u.u_emit,em[0],em[1],em[2]);gl.uniform1f(P.u.u_alpha,o.alpha??1);gl.uniform1f(P.u.u_unlit,o.unlit?1:0);gl.uniform1f(P.u.u_rec,o.noRecv?0:1);gl.uniform1f(P.u.u_glow,o.glow||0);gl.uniform1f(P.u.u_cut,o.cut??.35);gl.uniform1f(P.u.u_et,o.et||0);
  const uv=o.uv||UV0;gl.uniform4f(P.u.u_uv,uv[0],uv[1],uv[2],uv[3]);}
 for(const pr of me.prims){gl.uniform1i(P.u.u_sk,pr.sk&&o.joints?1:0);if(pr.sk&&o.joints)gl.uniformMatrix4fv(P.u.u_j,false,o.joints);gl.bindVertexArray(pr.vao);gl.drawElements(gl.TRIANGLES,pr.ic,gl.UNSIGNED_SHORT,pr.io||0);stats.draws++;}}
function end(t,fade=1){if(!ok)return;const pw=cv.width,ph=cv.height;
 // sombra
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb.sm.f);gl.viewport(0,0,SM,SM);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);gl.disable(gl.BLEND);
 let P=progs.s;gl.useProgram(P.p);gl.uniformMatrix4fv(P.u.u_vp,false,lightVP);for(const d of list)if(d.o.cast!==false)bindDraw(P,d,true);
 // escena
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb.ms.f);gl.viewport(0,0,pw,ph);const bg=env.bg||[.08,.07,.12];gl.clearColor(bg[0],bg[1],bg[2],0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 P=progs.m;gl.useProgram(P.p);gl.uniformMatrix4fv(P.u.u_vp,false,cam.vp);gl.uniformMatrix4fv(P.u.u_lvp,false,lightVP);gl.uniform3fv(P.u.u_ldir,env.ldir);gl.uniform3fv(P.u.u_lcol,env.lcol);
 gl.uniform3fv(P.u.u_sky,env.sky||[.5,.5,.6]);gl.uniform3fv(P.u.u_gnd,env.gnd||[.2,.2,.25]);gl.uniform3fv(P.u.u_rim,env.rim||[.3,.3,.4]);gl.uniform3fv(P.u.u_cam,cam.eye);gl.uniform2f(P.u.u_smt,1/SM,1/SM);
 const pl=new Float32Array(32),pc=new Float32Array(24);let LL=lights;if(LL.length>8){const tx=cam.tgt?cam.tgt[0]:cam.eye[0],tz=cam.tgt?cam.tgt[2]:cam.eye[2];LL=lights.map((l,i)=>[l,Math.hypot(l[0]-tx,l[2]-tz)-l[3]*.5+i*.01]).sort((a,b)=>a[1]-b[1]).slice(0,8).map(a=>a[0]);}LL.forEach((l,i)=>{pl.set([l[0],l[1],l[2],l[3]],i*4);pc.set(l[4],i*3);});gl.uniform4fv(P.u.u_pl,pl);gl.uniform3fv(P.u.u_plc,pc);gl.uniform1i(P.u.u_npl,LL.length);
 gl.uniform1i(P.u.u_tex,0);gl.uniform1i(P.u.u_sm,1);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,fb.sm.t);
 for(const d of list){if(d.o.noCull)gl.disable(gl.CULL_FACE);if(d.o.poly){gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(-1,-d.o.poly);}bindDraw(P,d,false);if(d.o.noCull)gl.enable(gl.CULL_FACE);if(d.o.poly)gl.disable(gl.POLYGON_OFFSET_FILL);}
 if(trans.length){gl.enable(gl.BLEND);gl.depthMask(false);trans.forEach(d=>{const c=M4.xf(cam.vp,d.m[12],d.m[13],d.m[14]);d.z=c[2]/c[3];});trans.sort((a,b)=>(a.o.order||0)-(b.o.order||0)||b.z-a.z);
  for(const d of trans){if(d.o.add)gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ONE,gl.ONE);else gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);if(d.o.noCull)gl.disable(gl.CULL_FACE);if(d.o.noDepth)gl.disable(gl.DEPTH_TEST);if(d.o.poly){gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(-1,-d.o.poly);}
   bindDraw(P,d,false);gl.enable(gl.CULL_FACE);gl.enable(gl.DEPTH_TEST);gl.disable(gl.POLYGON_OFFSET_FILL);}
  gl.depthMask(true);gl.disable(gl.BLEND);}
 gl.bindVertexArray(null);
 // resolver MSAA
 gl.bindFramebuffer(gl.READ_FRAMEBUFFER,fb.ms.f);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,fb.sc.f);gl.blitFramebuffer(0,0,pw,ph,0,0,pw,ph,gl.COLOR_BUFFER_BIT,gl.NEAREST);
 // bloom
 gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.bindVertexArray(quadVAO);
 const bw=fb.b1.w,bh=fb.b1.h;gl.bindFramebuffer(gl.FRAMEBUFFER,fb.b1.f);gl.viewport(0,0,bw,bh);P=progs.br;gl.useProgram(P.p);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,fb.sc.t);gl.uniform1i(P.u.u_t,0);gl.uniform2f(P.u.u_px,1/pw*2,1/ph*2);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 P=progs.bl;gl.useProgram(P.p);gl.uniform1i(P.u.u_t,0);for(let k=0;k<2;k++){gl.bindFramebuffer(gl.FRAMEBUFFER,fb.b2.f);gl.bindTexture(gl.TEXTURE_2D,fb.b1.t);gl.uniform2f(P.u.u_d,(1+k)/bw,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb.b1.f);gl.bindTexture(gl.TEXTURE_2D,fb.b2.t);gl.uniform2f(P.u.u_d,0,(1+k)/bh);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,pw,ph);P=progs.co;gl.useProgram(P.p);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,fb.sc.t);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,fb.b1.t);
 gl.uniform1i(P.u.u_s,0);gl.uniform1i(P.u.u_b,1);gl.uniform1f(P.u.u_bl,env.bloom??.9);gl.uniform1f(P.u.u_time,t%10);gl.uniform1f(P.u.u_fade,fade);const gr=env.grade||[.5,.4,.9];gl.uniform3f(P.u.u_grade,gr[0],gr[1],gr[2]);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.bindVertexArray(null);}

// ---------- animación esquelética ----------
const RIG={};
function rigInit(){const r=pack.rig;RIG.n=r.names.length;RIG.par=r.parent;RIG.rest=r.rest;RIG.ibm=r.ibm.map(a=>new Float32Array(a));RIG.clips={};
 for(const k in pack.clips){const c=pack.clips[k];RIG.clips[k]={nf:c.nf,dur:c.dur,d:new Float32Array(bin,c.o,c.nf*RIG.n*7)};}RIG.idx=Object.fromEntries(r.names.map((n,i)=>[n,i]));}
function sample(clip,t,loop,out){const c=RIG.clips[clip];const n=RIG.n;let f=(loop?((t%c.dur)+c.dur)%c.dur:Math.min(t,c.dur))*30;let f0=Math.floor(f),u=f-f0;if(f0>=c.nf-1){f0=c.nf-1;u=0;}const f1=Math.min(c.nf-1,f0+1);
 for(let j=0;j<n;j++){const a=(f0*n+j)*7,b=(f1*n+j)*7;for(let k=0;k<3;k++)out[j*7+k]=c.d[a+k]+(c.d[b+k]-c.d[a+k])*u;
  let dot=0;for(let k=3;k<7;k++)dot+=c.d[a+k]*c.d[b+k];const s=dot<0?-1:1;let l=0;for(let k=3;k<7;k++){out[j*7+k]=c.d[a+k]+(c.d[b+k]*s-c.d[a+k])*u;l+=out[j*7+k]**2;}l=Math.sqrt(l)||1;for(let k=3;k<7;k++)out[j*7+k]/=l;}return out;}
function blend(a,b,w,mask,out=a){const n=RIG.n;for(let j=0;j<n;j++){const ww=mask?(mask[j]?w:0):w;if(ww<=0){if(out!==a)for(let k=0;k<7;k++)out[j*7+k]=a[j*7+k];continue;}
  for(let k=0;k<3;k++)out[j*7+k]=a[j*7+k]+(b[j*7+k]-a[j*7+k])*ww;let dot=0;for(let k=3;k<7;k++)dot+=a[j*7+k]*b[j*7+k];const s=dot<0?-1:1;let l=0;
  for(let k=3;k<7;k++){out[j*7+k]=a[j*7+k]+(b[j*7+k]*s-a[j*7+k])*ww;l+=out[j*7+k]**2;}l=Math.sqrt(l)||1;for(let k=3;k<7;k++)out[j*7+k]/=l;}return out;}
function joints(pose,out=new Float32Array(16*8)){const n=RIG.n,G=new Float32Array(16*n),L=new Float32Array(16);
 for(let j=0;j<n;j++){quatMat([pose[j*7],pose[j*7+1],pose[j*7+2]],[pose[j*7+3],pose[j*7+4],pose[j*7+5],pose[j*7+6]],L,0);const p=RIG.par[j];
  if(p<0)G.set(L,j*16);else G.set(M4.mul(G.subarray(p*16,p*16+16),L),j*16);out.set(M4.mul(G.subarray(j*16,j*16+16),RIG.ibm[j]),j*16);}return out;}
function newPose(){return new Float32Array(RIG.n*7);}
return{init,resize,view,setCam,project,ray,setLight,setEnv,begin,draw,light,end,texFrom,upd,rigInit,sample,blend,joints,newPose,get meshes(){return meshes},get RIG(){return RIG},stats,cam,get gl(){return gl}};
})();
