// One street in Tampa Bay, rendered in 3D once per light source (moon, porch lights, dawn, sun, headlights),
// then added back together here at whatever time of day the page asks for. No libraries.
(()=>{
'use strict';
const PLATES={"L":{"w":2048,"h":1304,"horizon":0.66422,"tu":0.44942,"td":0.22719,"tw":1.06342,"side":[[0.64553,0.57887],[0.90631,0.59003],[0.91067,0.75413],[0.65729,0.76914]],"refl":[[0.64553,1.12108],[0.90631,1.06132],[0.91067,0.89886],[0.65729,0.93804]],"split":0.57553,"shift":0,"foe":[0.7,0.6],"pivot":0.36},"P":{"w":1080,"h":1628,"horizon":0.51686,"tu":0.39997,"td":0.37388,"tw":0.51351,"side":[[0.40126,0.44302],[0.90215,0.45606],[0.91008,0.59047],[0.42504,0.6074]],"refl":[[0.40126,0.91211],[0.90215,0.8423],[0.91008,0.70898],[0.42504,0.75316]],"split":0.46206,"shift":0.20709,"foe":[0.55,0.52],"pivot":0.36}};
const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS=`
precision highp float;
uniform sampler2D tM,tL,tD,tS,tB,tX,tW,tN;
uniform vec4 uMap,uTan,uMove;
uniform vec2 uFoe;
uniform vec3 uFar,uNear,uTone;
uniform mat3 uH,uR;
uniform float uT,uTime,uFlip,uH2,uWipe;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;a*=.5;}return s;}
vec3 g(vec3 c){return pow(c,vec3(2.2));}
vec3 sky(vec2 uv){
  float te=(uTan.x-uv.y)*uTan.y,ta=(uv.x-.5)*uTan.z+uTan.w;
  float e=clamp(te/.404,0.,1.),x=clamp(ta/1.063+.5,0.,1.),up=clamp(te/.95,0.,1.);
  float a=smoothstep(.06,.5,uTime),b=smoothstep(.5,1.,uTime);
  vec3 n=vec3(.011,.024,.062)*(1.-e)*(1.-e)+vec3(.0042,.0105,.031);
  vec3 w=vec3(.62,.21,.12)*pow(1.-e,3.)*(1.-.60*x)+vec3(.036,.064,.165);
  // morning: gold on the water, then peach, then clear blue
  vec3 m=mix(vec3(1.75,.82,.30),vec3(1.12,.50,.36),smoothstep(0.,.42,e));
  m=mix(m,vec3(.30,.44,.74),smoothstep(.22,1.05,e))*(1.-.30*x*(1.-e))+vec3(.02,.05,.12)*e;
  m=mix(m,vec3(.17,.33,.70),up*.75);
  vec3 c=mix(mix(n,w,a),m,b);
  // two decks of cloud laid out on a flat ceiling, so they stretch toward the horizon
  vec2 q=vec2(ta*1.15,1.)/(max(te,0.)+.17);
  float lo=fbm(q*vec2(.62,1.05)+vec2(uT*.010+4.,uT*.003)),hi=fbm(q*vec2(.34,2.3)+vec2(uT*.005+9.,2.7));
  float gate=smoothstep(.012,.15,te);
  float cm=smoothstep(.46,.78,lo)*gate*(1.-.45*smoothstep(.45,1.1,te)),ch=smoothstep(.50,.86,hi)*gate;
  c+=cm*mix(vec3(.010,.015,.030),vec3(.26,.095,.085)*(1.-.5*x),a)*(1.-b);
  float under=smoothstep(.30,.72,fbm(q*vec2(.62,1.05)+vec2(uT*.010+4.04,uT*.003-.16)));
  vec3 lit=mix(vec3(1.75,.70,.34),vec3(1.30,.86,.74),clamp(e*.8+x*.35,0.,1.));
  c=mix(c,mix(lit,c*.80+vec3(.10,.06,.10),under*.55),b*clamp(cm*.95+ch*.42,0.,.92));
  float st=0.;
  for(int i=0;i<2;i++){float k=i==0?31.:58.;vec2 s=vec2(ta,te)*k,o=floor(s),f=fract(s)-.5;float h=h21(o+float(i)*17.3);
    vec2 j=(vec2(h21(o+3.1),h21(o+7.7))-.5)*.72;float r=(i==0?.050:.056)*(.55+.9*h21(o+1.7));
    st+=step(.80,h)*smoothstep(r,0.,length(f-j))*(.62+.38*sin(uT*(.7+h*2.)+h*50.))*(i==0?1.:.55);}
  c+=vec3(.75,.85,1.)*st*.66*(1.-smoothstep(.10,.42,uTime))*smoothstep(.03,.30,te)*(1.-cm);
  float d=length(vec2(ta+.56,(te-.02)*1.4));
  c+=vec3(1.6,.70,.22)*exp(-d*4.6)*(.16*a*(1.-b)+1.25*b);
  return c;
}
void main(){
  vec2 fc=vec2(gl_FragCoord.x,uFlip>0.?uFlip-gl_FragCoord.y:gl_FragCoord.y);
  vec2 s=(fc-uMap.xy)/uMap.zw,uv=s;
  // how far each point slides comes from its own soft map: things move whole, and only the scenery right behind them stretches.
  // reading it straight from the hard-edged depth in tX tears posts, palms and rooflines apart
  float n=0.;
  for(int i=0;i<5;i++){
    n=texture2D(tN,clamp(uv,0.,1.)).r;
    uv=s-uMove.xy*(n-uMove.w)-(s-uFoe)*uMove.z*n;
  }
  vec3 dt=texture2D(tX,clamp(uv,0.,1.)).rgb;
  float sw=clamp((.5-dt.b)*2.,0.,1.),wa=clamp((dt.b-.52)*2.08,0.,1.)*step(uTan.x,uv.y);
  float gust=.72+.28*sin(uT*.31+uv.x*2.);
  uv.x+=sw*gust*.0021*(sin(uT*.92+uv.x*9.)+.5*sin(uT*2.1+uv.y*15.+uv.x*23.));
  uv.y+=sw*gust*.0010*sin(uT*1.33+uv.x*17.);
  float dy=max(uv.y-uTan.x,.004);
  vec2 wp=vec2((uv.x-.5)/dy*2.6,1.15/dy);
  float r1=ns(wp*vec2(1.,1.9)+vec2(uT*.35,uT*.8))-.5,r2=ns(wp*vec2(2.3,4.1)-vec2(uT*.5,uT*1.1))-.5;
  float am=mix(.0011,.0046,smoothstep(.02,.30,dy))*wa;
  uv+=vec2(r2*.7,(r1+r2*.5)*1.5)*am;
  vec2 cu=clamp(uv,0.,1.);
  float inn=smoothstep(-.001,.001,uv.y);
  vec3 dd=texture2D(tX,cu).rgb;
  float al=min(dd.r*2.,1.)*inn,mk=clamp(dd.r*2.-1.,0.,1.)*inn;
  float sp=smoothstep(uH2-.035,uH2+.035,uv.y);
  vec3 c=vec3(0.);
  if(uFar.x>0.)c+=g(texture2D(tM,cu).rgb)*.16*uFar.x;
  if(uFar.y>0.)c+=g(texture2D(tL,cu).rgb)*2.6*uFar.y;
  if(uFar.z>0.)c+=g(texture2D(tD,cu).rgb)*uFar.z;
  if(uNear.x>0.)c+=g(texture2D(tS,cu).rgb)*2.6*uNear.x;
  c+=g(texture2D(tB,cu).rgb)*3.*mix(uNear.y,uNear.z,sp);
  c*=inn;
  vec3 wq=uH*vec3(uv,1.);vec2 wu=wq.xy/wq.z;
  if(mk>.01&&wu.x>0.&&wu.x<1.&&wu.y>0.&&wu.y<1.){vec4 k=texture2D(tW,wu);
    // the lettering goes on from nose to tail behind a moving glint
    float e=uWipe*1.32-.12-wu.x-(wu.y-.5)*.12;c*=mix(vec3(1.),g(k.rgb/max(k.a,.001))/.72,k.a*mk*smoothstep(0.,.02,e));c*=1.+mk*1.5*exp(-e*e*620.)*step(.001,uWipe)*step(uWipe,.999);}
  wq=uR*vec3(uv,1.);wu=wq.xy/wq.z;
  if(wa>.02&&wu.x>0.&&wu.x<1.&&wu.y>0.&&wu.y<1.){vec4 k=texture2D(tW,wu);c*=mix(vec3(1.),g(k.rgb/max(k.a,.001))/.72,k.a*smoothstep(.15,.8,wa)*.86*smoothstep(0.,.02,uWipe*1.32-.12-wu.x));}
  vec3 sk=vec3(0.);if(al<.999)sk=sky(s-uMove.xy*(-uMove.w));
  float b=smoothstep(.5,1.,uTime);
  float hz=al*smoothstep(.42,.10,dd.g)*(.05+.10*smoothstep(.2,.6,uTime)+.16*b)*(1.-wa*.6);
  if(hz>.001)c=mix(c,al*sky(vec2(uv.x,uTan.x-.012)),hz);
  c+=wa*step(dy,.12)*max(r1+r2*.6,0.)*vec3(.9,.45,.22)*.16*b;
  c+=sk*(1.-al);
  vec2 v=(fc/uTone.xy-.5);c*=1.-uTone.z*dot(v,v);
  c*=.62;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
  c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));
  c+=(h21(fc+fract(uT)*61.)-.5)*(1.7/255.);
  gl_FragColor=vec4(c,1.);
}`;

const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
// how much of each light there is, from 2 a.m. (0) to 7:30 a.m. (1)
const light=t=>({
  moon:Math.max(0,5.5*(1-ss(.08,.62,t))),
  lamps:1-ss(.56,.82,t),
  dawn:.22*ss(.18,.5,t)+.74*ss(.5,.98,t),
  sun:1.05*ss(.70,1,t),
  bed:ss(.40,.455,t)*(1-ss(.80,.95,t)),
  heads:.32*ss(.80,.90,t)
});
// homography that takes the four corners q (TL,TR,BR,BL) to the unit square, column-major for GLSL
function toUnit(q){
  const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q,dx1=x1-x2,dx2=x3-x2,sx=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,sy=y0-y1+y2-y3;
  const D=dx1*dy2-dx2*dy1,g=(sx*dy2-dx2*sy)/D,h=(dx1*sy-sx*dy1)/D;
  const a=x1-x0+g*x1,b=x3-x0+h*x3,c=x0,d=y1-y0+g*y1,e=y3-y0+h*y3,f=y0;
  const A=e-f*h,B=c*h-b,C=b*f-c*e,E=f*g-d,F=a-c*g,G=c*d-a*f,H=d*h-e*g,I=b*g-a*h,J=a*e-b*d;
  return new Float32Array([A,E,H,B,F,I,C,G,J]);
}

class Scene{
  constructor(canvas,key,base){
    this.c=canvas;this.key=key;this.p=PLATES[key];this.base=base;this.time=0;this.goal=0;this.pan=[0,0];this.pg=[0,0];this.dolly=0;this.dg=0;this.q=(navigator.deviceMemory||8)<=4?.75:1;this.slow=0;this.on=false;this.wipe=1;this.lim=matchMedia('(pointer:fine)').matches?26:40;
    const o={alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance',preserveDrawingBuffer:false};
    const gl=this.gl=canvas.getContext('webgl2',o)||canvas.getContext('webgl',o);
    if(!gl)throw Error('no webgl');
    this.par=gl.getExtension('KHR_parallel_shader_compile');
    const P=this.prog=gl.createProgram();this.sh=[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]].map(([t,s])=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);gl.attachShader(P,x);return x});gl.linkProgram(P);
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.on=false;canvas.classList.remove('live');this.dead=true});
  }
  // shaders compile in the background where the browser allows it, so a slow phone never freezes on them
  async ready(){
    const gl=this.gl,P=this.prog;
    if(this.par)while(!gl.getProgramParameter(P,this.par.COMPLETION_STATUS_KHR)){if(gl.isContextLost())throw Error('context lost');await new Promise(r=>setTimeout(r,24))}
    if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(P)||this.sh.map(x=>gl.getShaderInfoLog(x)).join());
    gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    const l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
    this.u={};for(let i=0,n=gl.getProgramParameter(P,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(P,i);this.u[a.name]=gl.getUniformLocation(P,a.name)}
    ['tM','tL','tD','tS','tB','tX','tW','tN'].forEach((n,i)=>gl.uniform1i(this.u[n],i));
    const p=this.p;
    gl.uniform4f(this.u.uTan,p.horizon,p.tu+p.td,p.tw,p.shift);gl.uniform1f(this.u.uH2,p.split);
    gl.uniformMatrix3fv(this.u.uH,false,toUnit(p.side));gl.uniformMatrix3fv(this.u.uR,false,toUnit(p.refl));
  }
  async load(){
    const gl=this.gl,k=this.key.toLowerCase();
    const get=async (n,x='avif')=>{const r=await fetch(`${this.base}${k}-${n}.${x}`);if(!r.ok)throw Error(n);const b=await r.blob();
      try{return await createImageBitmap(b,{colorSpaceConversion:'none',premultiplyAlpha:'none'})}catch(e){const i=new Image;i.src=URL.createObjectURL(b);await i.decode();return i}};
    const [,...im]=await Promise.all([this.ready(),...['moon','lamps','dawn','sun','local','data'].map(n=>get(n)),get('move','webp')]);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
    for(let i=0;i<7;i++){
      gl.activeTexture(gl.TEXTURE0+(i<6?i:7));gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im[i]);
      for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
      im[i].close&&im[i].close();
      await new Promise(r=>setTimeout(r));
    }
    this.wrapTex=gl.createTexture();this.setWrap(this.wrapSrc);this.loaded=true;
  }
  setWrap(cv){
    this.wrapSrc=cv;const gl=this.gl;if(!cv||!this.wrapTex)return;
    gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_2D,this.wrapTex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cv);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
    gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    const x=gl.getExtension('EXT_texture_filter_anisotropic');if(x)gl.texParameterf(gl.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,4);
    this.dirty=true;
  }
  resize(){
    const r=this.c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,r.width<700?2:1.6)*this.q,w=Math.max(2,Math.round(r.width*d)),h=Math.max(2,Math.round(r.height*d));
    if(this.c.width!==w||this.c.height!==h){this.c.width=w;this.c.height=h}
    this.d=d;this.dirty=true;
  }
  draw(W,H,map,t,now,mv,flip,vig){
    const gl=this.gl,u=this.u,l=light(t);
    gl.viewport(0,0,W,H);
    gl.uniform4f(u.uMap,...map);gl.uniform1f(u.uFlip,flip?H:0);gl.uniform1f(u.uTime,t);gl.uniform1f(u.uT,now);gl.uniform1f(u.uWipe,this.wipe);
    gl.uniform3f(u.uFar,l.moon,l.lamps,l.dawn);gl.uniform3f(u.uNear,l.sun,l.bed,l.heads);
    gl.uniform4f(u.uMove,...mv);gl.uniform2f(u.uFoe,this.p.foe[0],this.p.foe[1]);gl.uniform3f(u.uTone,W,H,vig);
    gl.drawArrays(gl.TRIANGLES,0,3);
  }
  // plate fills the width and sits on the bottom edge; whatever is above it is open sky
  map(W,H){const p=this.p,Pw=W*1.03,Ph=Pw*p.h/p.w;return[(W-Pw)/2,H-Ph+Math.max(0,Ph-H)*(this.key==='P'?.9:.35),Pw,Ph]}
  frame(ts){
    if(!this.on||!this.loaded||this.dead)return;
    const now=ts/1000,dtm=Math.min(.1,now-(this.last||now));
    const k=1-Math.exp(-dtm*7),k2=1-Math.exp(-dtm*3.2);
    this.time+=(this.goal-this.time)*k;if(Math.abs(this.goal-this.time)<.0004)this.time=this.goal;
    // the page already eases the scroll, so the camera only takes the edge off
    this.dolly+=(this.dg-this.dolly)*(1-Math.exp(-dtm*20));if(Math.abs(this.dg-this.dolly)<.00002)this.dolly=this.dg;
    for(const i of[0,1]){this.pan[i]+=(this.pg[i]-this.pan[i])*k2;if(Math.abs(this.pg[i]-this.pan[i])<.002)this.pan[i]=this.pg[i]}
    if(this.wipe<1&&this.wipeT&&now>this.wipeT){this.wipe=ss(0,1,(now-this.wipeT)/1.25);this.dirty=true}
    // anything on the move gets every frame; a street at rest only needs every other one
    const busy=this.time!==this.goal||this.dolly!==this.dg||this.pan[0]!==this.pg[0]||this.pan[1]!==this.pg[1]||this.dirty;
    this.odd=!this.odd;
    // a new size wipes the canvas, so it has to come before the drawing, never after
    const cost=ts-(this.lts||ts);if(busy&&this.wasBusy&&cost>0){this.slow=this.slow*.94+(cost>this.lim?1:0)*.06;if(this.slow>.7&&this.q>.55){this.q*=.8;this.slow=0;this.resize()}}
    if(busy||this.odd)this.render(now);
    this.wasBusy=busy;this.lts=ts;this.last=now;
    this.raf=requestAnimationFrame(x=>this.frame(x));
  }
  render(now=0){
    const W=this.c.width,H=this.c.height,m=this.map(W,H);this.dirty=false;
    const drift=this.still?0:.002*Math.sin(now*.23);
    this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,null);
    this.draw(W,H,m,this.time,now,[this.pan[0]*-.010+drift,this.pan[1]*-.005,this.dolly,this.p.pivot],true,0);
  }
  start(){if(this.on||this.dead)return;this.on=true;this.last=0;this.lts=0;this.dirty=true;if(this.still){this.time=this.goal;this.render(0);this.on=false;return}this.raf=requestAnimationFrame(x=>this.frame(x))}
  stop(){this.on=false;cancelAnimationFrame(this.raf)}
  // a few old drivers fail without saying so: look at the paint on the van before showing the canvas
  sane(){
    const gl=this.gl,p=this.p.side,W=this.c.width,H=this.c.height,m=this.map(W,H),a=new Uint8Array(4);this.render(this.still?0:performance.now()/1000);
    gl.readPixels(clamp(m[0]+(p[0][0]+p[2][0])/2*m[2],0,W-1)|0,clamp(H-m[1]-(p[0][1]+p[2][1])/2*m[3],0,H-1)|0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,a);return a[0]+a[1]+a[2]>24;
  }
  // a still of the same street for the phone and the before/after: drawn here, copied out, then the street is put back
  shot(cv,{t=1,box=[0,0,1,1],vig=.2,now=3}={}){
    if(!this.loaded||this.dead)return false;
    const C=this.c,W=cv.width,H=cv.height,w=C.width,h=C.height,Pw=W/(box[2]-box[0]),Ph=Pw*this.p.h/this.p.w,z=this.wipe,small=w<W||h<H;
    if(small){C.width=Math.max(w,W);C.height=Math.max(h,H)}
    this.wipe=1;this.draw(W,H,[-box[0]*Pw,-box[1]*Ph,Pw,Ph],t,now,[0,0,0,0],true,vig);this.wipe=z;
    cv.getContext('2d').drawImage(C,0,C.height-H,W,H,0,0,W,H);
    if(small){C.width=w;C.height=h}
    this.render(this.still?0:this.last||now);return true;
  }
}
// the lettering on the side of the van, in centimetres (440 x 150)
const fit=(x,name,w,h,max,font)=>{
  const words=name.split(/\s+/).filter(Boolean),n=words.length;let best={s:0,l:[name]};
  const cut=(from,left)=>{if(left===1)return[[words.slice(from).join(' ')]];const o=[];for(let i=from+1;i<=n-left+1;i++)for(const r of cut(i,left-1))o.push([words.slice(from,i).join(' '),...r]);return o};
  x.font=font(100);
  for(let k=1;k<=Math.min(3,n);k++)for(const l of cut(0,k)){const s=Math.min(max,w/Math.max(...l.map(t=>x.measureText(t).width))*100,h/(k*.86+.0));if(s>best.s+.01)best={s,l}}
  return best};
function livery(cv,{name,line,phone,accent='#FF6A13',ink='#0B2A4A',icon}){
  const x=cv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);x.setTransform(cv.width/440,0,0,cv.height/150,0,0);
  const poly=(c,...p)=>{x.fillStyle=c;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.fill()};
  // rear block and sill stripe share the same 18 degree lean
  poly(accent,[452,-6],[421,-6],[377,130],[24,130],[20,142],[452,156]);
  poly(ink,[411,-6],[404,-6],[360,130],[367,130]);
  x.textBaseline='alphabetic';x.textAlign='left';
  const black=s=>'900 expanded '+s+'px Archivo, "Arial Black", sans-serif';
  const f=fit(x,name,200,62,38,black);x.fillStyle=ink;x.font=black(f.s);
  const lh=f.s*.86,top=9+(62-(lh*(f.l.length-1)+f.s*.72))/2;
  f.l.forEach((t,i)=>x.fillText(t,166,top+f.s*.72+i*lh));
  let s=12.4;x.font='700 '+s+'px Archivo, Arial, sans-serif';const lw=x.measureText(line).width;if(lw>192){s*=192/lw;x.font='700 '+s+'px Archivo, Arial, sans-serif'}
  x.fillText(line,166.5,86.5);
  x.font='800 semi-expanded 20px Archivo, Arial, sans-serif';x.fillStyle=ink;x.fillText(phone,166,117);
  if(icon){x.save();x.translate(411,52);x.scale(1.02,1.02);const p=new Path2D(icon.d);const ic=icon.c||'#fff';if(icon.f){x.fillStyle=ic;x.fill(p)}else{x.strokeStyle=ic;x.lineWidth=2.4;x.lineCap=x.lineJoin='round';x.stroke(p)}x.restore()}
}
Scene.livery=livery;
window.HFScene=Scene;window.HFPlates=PLATES;
})();
