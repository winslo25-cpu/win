/* Studio WIN stage. One liquid WIN drawn as a distance field on a single quad, no libraries.
   Sections of the page set its state:
   #top the whole word, #jobs one letter per field, #make the word being built pass by pass,
   #open the letters grow over the screen and the first work appears, #contact the word again. */
(function(){
"use strict";
var cv=document.getElementById('stage'),root=document.documentElement,gl=cv.getContext('webgl',{antialias:false,powerPreference:'high-performance'});
function flat(){root.classList.remove('is-3d');root.classList.add('no-3d')}
if(!gl){flat();return}
var FS=`precision highp float;uniform vec2 res;uniform float t,metal,glass,film,fire,gel,rough,melt,zoom,lift,air,grow,show,dim,asp,pan,pass,det,sun,hue,tone;uniform vec3 who;uniform vec3 m;vec3 mc;uniform sampler2D pic;
float cap(vec3 p,vec2 a,vec2 b,float r){vec2 q=p.xy-a,d=b-a;float h=clamp(dot(q,d)/dot(d,d),0.,1.);vec2 e=q-d*h;return length(vec3(e,p.z*mix(.82,1.7,grow)))-r;}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float hash(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p=mat3(0.,.8,.6,-.8,.36,-.48,-.6,-.48,.64)*p*2.03+3.1;a*=.5;}return v/.94;}
float map(vec3 p){
 vec3 q=p;float w=melt;
 q.x+=sin(q.y*1.7+t*.9)*w*.55;q.y+=sin(q.x*1.5-t*.75)*w*.5;q.z+=sin(q.x*1.2+q.y*1.4+t*.6)*w*.8;
 float r=.36+grow*1.75,k=.1+melt*.35+grow*.9;
 float d=cap(q,vec2(-3.45,1.15),vec2(-2.75,-1.15),r);
 d=smin(d,cap(q,vec2(-2.75,-1.15),vec2(-2.05,.75),r),k);
 d=smin(d,cap(q,vec2(-2.05,.75),vec2(-1.35,-1.15),r),k);
 d=smin(d,cap(q,vec2(-1.35,-1.15),vec2(-.65,1.15),r),k);
 d+=(1.-who.x)*1.1;
 d=smin(d,cap(q,vec2(.42,1.15),vec2(.42,-1.15),r)+(1.-who.y)*1.1,k);
 float e=cap(q,vec2(1.5,-1.15),vec2(1.5,1.15),r);
 e=smin(e,cap(q,vec2(1.5,1.15),vec2(3.3,-1.15),r),k);
 e=smin(e,cap(q,vec2(3.3,-1.15),vec2(3.3,1.15),r),k);
 d=smin(d,e+(1.-who.z)*1.1,k);
 vec3 R=max(.13*m.z,.01)*vec3(1.);float b=(length((p-mc)/R)-1.)*min(R.x,min(R.y,R.z))+max(1.-m.z,0.)*1.1;
 d=smin(d,b,mix(.001,.34,min(m.z,1.)));
 if(rough>.01){vec3 z=mat3(0.,.8,.6,-.8,.36,-.48,-.6,-.48,.64)*p;d+=(noise(z*4.2)-.5)*.075*rough+(noise(z.zxy*9.5)-.5)*.022*rough;}
 return d*mix(.8,.45,grow);}
vec3 nor(vec3 p){vec2 e=vec2(.0025,-.0025);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
float box(vec3 d,vec3 c,vec3 u,vec2 s,float f){float k=dot(d,c);if(k<=0.)return 0.;vec3 v=cross(c,u);vec2 q=abs(vec2(dot(d,v),dot(d,u))/k)-s;return smoothstep(f,-f,max(q.x,q.y));}
vec3 env(vec3 d){
 float a=sun;d.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*d.xz;
 vec3 c=vec3(.004)+vec3(.16,.17,.19)*pow(smoothstep(-.05,.75,d.y),2.)+vec3(.09,.092,.1)*pow(smoothstep(.1,-.8,d.y),1.5);c+=vec3(.55,.57,.62)*pow(max(dot(d,normalize(vec3(-.55,.5,.75))),0.),9.);
 c+=vec3(1.5)*box(d,normalize(vec3(.1,1.,.35)),vec3(1,0,0),vec2(.95,.22),.09);
 c+=vec3(1.15,1.18,1.25)*box(d,normalize(vec3(-1.,.25,.55)),vec3(0,1,0),vec2(.12,1.1),.05);
 c+=vec3(.95,.93,.9)*box(d,normalize(vec3(1.,.1,.35)),vec3(0,1,0),vec2(.07,1.2),.04);
 c+=vec3(.42)*box(d,normalize(vec3(.4,-1.,.2)),vec3(1,0,0),vec2(.7,.1),.12);
 c+=vec3(.7)*box(d,normalize(vec3(.3,.15,-1.)),vec3(0,1,0),vec2(.5,.08),.06);
 return c;}
/* the colours of the light on the first screen: ice, violet, warm pearl, green, teal and round again. tone 0 is the ice of the last pass */
vec3 ink(float x){x=fract(x)*5.;vec3 c=vec3(0.);float w;
 w=max(1.-min(x,5.-x),0.);c+=vec3(.5,.74,1.1)*w*w*(3.-2.*w);w=max(1.-abs(x-1.),0.);c+=vec3(.66,.42,1.3)*w*w*(3.-2.*w);w=max(1.-abs(x-2.),0.);c+=vec3(1.2,.78,.48)*w*w*(3.-2.*w);w=max(1.-abs(x-3.),0.);c+=vec3(.5,1.15,.3)*w*w*(3.-2.*w);w=max(1.-abs(x-4.),0.);c+=vec3(.16,1.02,.95)*w*w*(3.-2.*w);
 return c;}
vec3 dye(float x){return mix(vec3(1.),ink(x)/vec3(.5,.74,1.1),tone);}
/* low light in the room: a cool key from the upper left and a warm counter light, in the colours of the material */
vec3 room(vec2 p){p.x/=min(1.,res.x/res.y*1.5);
 float w=noise(vec3(p*1.5+vec2(t*.035,-t*.02),t*.05)),q=noise(vec3(p*3.2-vec2(t*.05,0.),t*.07+7.));
 float A=exp(-4.6*dot(p-vec2(-.38,.24),p-vec2(-.38,.24)))*(.1+1.5*w*w),B=exp(-5.5*dot(p-vec2(.4,-.06),p-vec2(.4,-.06)))*(.08+2.2*(1.-w)*q);
 vec3 y=dye(hue+p.x*.4);vec3 a=metal*vec3(.3,.37,.55)+glass*vec3(.14,.25,.66)*y+film*vec3(.32,.15,.78)+gel*vec3(.05,.5,.36),b=metal*vec3(.4,.27,.2)+glass*vec3(.2,.38,.6)*y+film*vec3(.78,.16,.42)+gel*vec3(.42,.6,.06);
 return (a*A+b*B)*.105*air;}
vec3 spec(float x){return .5+.5*cos(6.2832*(x+vec3(0.,.33,.67)));}
void main(){
 float sw=pass>2.999?1.:step(2.,floor(pass))*step(gl_FragCoord.x/res.x,fract(pass)*1.04-.02);/* where the last pass has already been */
 vec2 uv=(gl_FragCoord.xy*2.-res)/res.x*zoom;uv.y-=lift*zoom;uv.x+=pan;
 vec3 ro=vec3(0,0,9.),rd=normalize(vec3(uv*4.55,-9.));
 vec2 o=vec2(clamp(m.x,-4.5,4.5)*.045,-clamp(m.y,-3.,3.)*.05)+vec2(sin(t*.35)*.12,cos(t*.28)*.04);
 mat3 ry=mat3(cos(o.x),0.,-sin(o.x),0.,1.,0.,sin(o.x),0.,cos(o.x)),rx=mat3(1.,0.,0.,0.,cos(o.y),sin(o.y),0.,-sin(o.y),cos(o.y));
 ro=ry*rx*ro;rd=ry*rx*rd;vec3 md=ry*rx*normalize(vec3(m.xy,-9.));mc=ro+md*((.35-ro.z)/md.z);
 float s=mix(7.3,6.,grow),d=0.,near=9.;bool hit=false;
 for(int i=0;i<72;i++){vec3 p=ro+rd*s;d=map(p);near=min(near,d);if(d<.0016){hit=true;break;}s+=d;if(s>12.6)break;}
 vec3 c=vec3(0);vec2 bend=vec2(0);float rim=1.;
 if(hit){
  vec3 p=ro+rd*s,n=nor(p),v=-rd;float mt=0.;
  /* the last pass is clear glass: the light goes in, crosses the letter, leaves at the back and splits a little */
  if(det>.001){mt=det*sw;}
  bend=n.xy;rim=max(dot(n,v),0.);float fr=pow(1.-max(dot(n,v),0.),4.);vec3 r=reflect(rd,n);vec3 e=env(r);
  float ao=clamp(map(p+n*.28)/.224,0.,1.);
  vec3 cm=e*1.15*(.35+.65*ao)+.004;
  vec3 cg=vec3(0);
  for(int i=0;i<3;i++){float ior=1./(1.28+.07*float(i));vec3 q=refract(rd,n,ior);vec3 n2=normalize(vec3(n.xy*-.75,-1.)+.22*sin(p.yzx*3.+t*.4));vec3 g=env(normalize(q+n2*.55));cg[i]=g[i];}
  cg=pow(cg,vec3(1.35))*1.25+e*(.1+.9*fr)+vec3(.004,.005,.007)+fr*.12;
  float ph=dot(n,v)*1.15+p.y*.12+p.x*.05+t*.04;
  vec3 ir=mix(vec3(.12,.2,.95),mix(vec3(.95,.2,.55),vec3(.35,.95,.95),.5+.5*sin(ph*7.)),.5+.5*sin(ph*4.+1.));vec3 cf=(ir*(.02+.75*pow(1.-max(dot(n,v),0.),1.8))+e*(.3+1.1*ir))*(.4+.6*ao);
  vec3 lp=p*1.7-vec3(0,t*.3,0);float h=fbm(lp+1.6*vec3(noise(lp*.8+4.),noise(lp*.8+9.),0.));
  float cr=smoothstep(.46,.62,h);
  vec3 cl=mix(vec3(.012,.009,.009)+e*.07,mix(vec3(1.1,.13,.015),vec3(1.7,.8,.28),smoothstep(.56,.76,h)),cr);
  float nv=max(dot(n,v),0.),key=max(dot(n,normalize(vec3(-.45,.8,.55))),0.),gm=smoothstep(-1.5,1.5,p.y+.5*sin(p.x*1.1+t*.35));
  vec3 gc=mix(vec3(.55,1.,.05),vec3(.05,.85,.45),gm),cj=gc*(.16+.5*key*key+.95*pow(1.-nv,1.7))*(.45+.55*ao)+vec3(.9,1.,.6)*pow(1.-nv,3.5)*.8+vec3(1.)*(.55*pow(max(dot(r,normalize(vec3(-.35,.85,.5))),0.),14.)+.12*pow(max(dot(r,normalize(vec3(.9,.1,.45))),0.),10.))+e*(.05+.5*fr);
  c=cm*metal+cg*glass+cf*film+cl*fire+cj*gel;
  if(mt>.001){vec3 ri=refract(rd,n,.69),pb=p-n*.03;float dd=0.;for(int i=0;i<18;i++){dd=-map(pb);if(dd<.004)break;pb+=ri*max(dd,.012);}
   vec3 nb=-nor(pb),g=vec3(0);float th=length(pb-p);
   for(int i=0;i<3;i++){float k=1.4+.07*float(i);vec3 o=refract(ri,nb,k);if(dot(o,o)<.01)o=reflect(ri,nb);vec3 q=env(normalize(o));g[i]=q[i];}
   float f1=pow(1.-nv,3.),f2=pow(1.-max(dot(-ri,nb),0.),3.);
   vec3 tint=mix(vec3(.62,.86,1.2),vec3(.95,.86,1.25),.5+.5*sin(p.x*.9+p.y*.7+t*.12));vec3 dq=dye(hue+p.x*.05+p.y*.03);tint*=mix(vec3(1.),dq,.75);
   vec3 cw=pow(g,vec3(1.45))*tint*(1.35*exp(-th*.35))+vec3(.004,.008,.016)+e*(.12+1.2*f1)+vec3(.5,.74,1.1)*dq*(pow(1.-nv,3.6)*.85+tone*(.025+.34*pow(1.-nv,1.8)))+tint*f2*.07+vec3(1.)*(.9*pow(max(dot(r,normalize(vec3(-.35,.85,.5))),0.),40.)+.25*pow(max(dot(r,normalize(vec3(.8,-.3,.5))),0.),24.));
   c=mix(c,cw,mt*glass);}
  vec2 rp=gl_FragCoord.xy/res.y-.5*vec2(res.x/res.y,1.);c+=sw*room(rp*.9-n.xy*.45)*(glass*3.+.6*(metal+film));if(pass>2.999)c+=metal*who.y*(1.-who.x)*(1.-who.z)*(c*.45+vec3(.95,.97,1.)*.55*pow(1.-nv,2.2));
  if(pass<2.999){float f=fract(pass),id=floor(pass)+step(gl_FragCoord.x/res.x,f*1.04-.02);if(id>.5&&id<1.5)id=2.;/* three passes: the wire goes straight to the light */
   float lit=max(dot(n,normalize(vec3(-.5,.75,.6))),0.);
   if(id<.5){float px=res.x/(zoom*9.1),a=abs(fract(p.y*7.)-.5)/7.,b=abs(fract(p.x*7.)-.5)/7.,l=(1.-smoothstep(.0,1.6,a*px/max(length(vec2(n.x,n.z)),.2)))+(1.-smoothstep(0.,1.6,b*px/max(length(n.yz),.2)));c=vec3(.42)*min(l,1.)+.9*pow(fr,1.1);}
   else if(id<1.5)c=vec3(.13,.135,.15)*(.1+.9*lit*lit)*(.3+.7*ao)+vec3(.34,.36,.42)*pow(1.-nv,2.6)*(.35+.65*key)+vec3(.3)*pow(max(dot(r,normalize(vec3(-.35,.85,.5))),0.),7.);
   else if(id<2.5)c=vec3(dot(cm,vec3(.3,.5,.2)));
  }
 }
 float gl=exp(-max(near,0.)*4.5)*(hit?0.:1.);
vec3 halo=fire*vec3(.2,.03,.004)+gel*vec3(.55,1.,.05)*.045+film*vec3(.018,.014,.03)+(metal+glass)*vec3(.0012)+metal*who.y*(1.-who.x)*(1.-who.z)*vec3(.05,.053,.06)+det*sw*(film*vec3(.05,.022,.1)+glass*vec3(.02,.034,.06)*dye(hue+uv.x*.23));
 float px=9.1*zoom/res.x;if(hit)c=mix(halo,c,mix(min(smoothstep(.0,.22,rim),smoothstep(0.,px*1.6,.2*rim*rim)),1.,grow));
if(!hit){vec2 bp=gl_FragCoord.xy/res.y-.5*vec2(res.x/res.y,1.);c+=room(bp)*.08;}
 c+=gl*(fire*vec3(.2,.03,.004)+gel*vec3(.55,1.,.05)*.045+film*vec3(.018,.014,.03)+(metal+glass)*vec3(.0012)+metal*who.y*(1.-who.x)*(1.-who.z)*vec3(.05,.053,.06)+det*sw*(film*vec3(.05,.022,.1)+glass*vec3(.02,.034,.06)*dye(hue+uv.x*.23)));
 c=c/(1.+c*.28);c=pow(max(c,0.),vec3(.4545))*dim;
 if(show>.001){float ra=res.x/res.y/asp;vec2 pv=(gl_FragCoord.xy/res-.5)*vec2(min(1.,ra),min(1.,1./ra));pv=(pv-bend*.42*(1.-show))*mix(.8,1.,show)+.5;
  float w=hit?smoothstep(0.,.6,show):smoothstep(.55,1.,show);c=mix(c,texture2D(pic,clamp(pv,.002,.998)).rgb,w);}
c+=(hash(vec3(gl_FragCoord.xy,t))-.5)*.018;
  if(pass<2.999){float f=fract(pass)*1.04-.02;c+=.5*(1.-smoothstep(.6,1.4,abs(gl_FragCoord.x-f*res.x)))*step(.001,fract(pass))*smoothstep(1.95,1.75,abs(uv.y*4.55));}
 gl_FragColor=vec4(c,1.);}`;
function sh(k,s){var o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);return o}
var pr,loc={},lost=0;
function build(){pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){console.warn(gl.getProgramInfoLog(pr));return false}
gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'p');var at=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
['res','t','m','metal','glass','film','fire','gel','rough','melt','zoom','lift','air','grow','show','dim','asp','pic','pan','pass','det','sun','hue','tone','who'].forEach(function(n){loc[n]=gl.getUniformLocation(pr,n)});
gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,1,1,0,gl.RGB,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0]));return true}
if(!build()){flat();return}
/* a phone takes the graphics memory back now and then: wait for it and draw on, the plain page only if it never returns */
cv.addEventListener('webglcontextlost',function(e){e.preventDefault();clearTimeout(lost);lost=setTimeout(flat,8000)});
cv.addEventListener('webglcontextrestored',function(){clearTimeout(lost);lost=0;if(!build()){flat();return}root.classList.remove('no-3d');root.classList.add('is-3d');if(picOk)tex();size()});
/* materials */
var KEYS=['metal','glass','film','fire','gel','rough'],now={metal:0,glass:0,film:1,fire:0,gel:0,rough:0,melt:.3},want={metal:0,glass:0,film:1,fire:0,gel:0,rough:0,melt:.3},pace=1,kick=0;
var MOODS={chrome:['액체 금속',{metal:1}],glass:['유리',{glass:1}],film:['오로라',{film:1}],gel:['젤리',{gel:1}],fire:['용암',{fire:1,rough:.25}],ice:['얼음',{glass:1,rough:.32}],rock:['거친 쇠',{metal:.55,rough:1}]};
var WORDS=[['gel',/gel|jelly|candy|soft|neon|젤리|젤|캔디|사탕|말랑|네온|푸딩|탱글/],['fire',/lava|fire|hot|용암|불꽃|불길|불처럼|불타|뜨거|마그마|화산|타오|태양|여름/],['ice',/\bice|frozen|cold|얼음|얼어|겨울|차가|빙하|서리|눈꽃/],['film',/aurora|dream|비눗|무지개|오로라|홀로그램|몽환|꿈|진주|우주|신비/],['glass',/glass|water|clear|유리|투명|수정|크리스탈|물처럼|물방울|맑|바다|빗물/],['rock',/rock|stone|iron|거친|돌|바위|녹슨|운석|쇠|강철/],['chrome',/chrome|metal|mirror|금속|크롬|수은|은색|은빛|거울|메탈/]];
function mood(k){KEYS.forEach(function(n){want[n]=MOODS[k][1][n]||0});kick=.55}
function direct(s){s=s.toLowerCase();var w=WORDS.filter(function(x){return x[1].test(s)})[0],o=[];if(w){mood(w[0]);o.push(MOODS[w[0]][0]);want.melt=.1;pace=1}
 if(/melt|flow|녹아|녹은|녹는|흘러|흐르|출렁|일렁/.test(s)){want.melt=.42;o.push('흐르게')}else if(/solid|hard|단단|굳|또렷|정지/.test(s)){want.melt=.015;o.push('단단하게')}
 if(/slow|calm|느리|느린|천천|잔잔|고요/.test(s)){pace=.4;o.push('천천히')}else if(/fast|wild|빠르|빠른|빨리|격렬|세게/.test(s)){pace=2.2;o.push('빠르게')}dirty=3;return o}
/* first work, shown on the surface */
var im=document.getElementById('first'),picOk=false;
function tex(){gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.uniform1f(loc.asp,im.naturalWidth/im.naturalHeight);picOk=true;dirty=3}
if(im.complete&&im.naturalWidth)tex();else im.addEventListener('load',tex);
/* size: starts sharp and gives up a little when frames run late, never enough to show pixels.
   Safari runs embedded or battery-saving pages at 30 frames, so 33ms is not late. */
var painted=false,W=0,H=0,sharp=0,scale=1,slow=0,dirty=3;
var PAD=40;
/* V is the height that is visible while the phone's bars are showing; the canvas is taller than that */
var V=0,vh=document.createElement('i');vh.style.cssText='position:fixed;top:0;visibility:hidden;pointer-events:none;height:100svh;height:calc(var(--svh,1svh)*100)';root.appendChild(vh);
function up(f){return (H/2-f*V)*2/W}
function size(){W=cv.clientWidth||innerWidth;V=vh.offsetHeight||innerHeight;var iv=document.querySelector('.in-view');if(iv)PAD=parseFloat(getComputedStyle(iv).paddingLeft)||40;H=cv.clientHeight||innerHeight;var r=devicePixelRatio||1,por=W<=720,d=Math.max(Math.min(r,por?1.5:1),Math.min(r,por?2.25:1.6)*scale);sharp=d;var a=Math.round(W*d),b=Math.round(H*d);dirty=3;if(cv.width!==a||cv.height!==b){cv.width=a;cv.height=b;gl.viewport(0,0,a,b);if(painted&&!lost&&!forced)draw(0)}else gl.viewport(0,0,a,b)}
addEventListener('resize',size);
/* a browser inside another app (Instagram, Kakao) can settle its size after the page has started, without telling it */
if(window.ResizeObserver){var ro_=new ResizeObserver(function(){if(cv.clientWidth!==W||cv.clientHeight!==H||vh.offsetHeight!==V)size()});ro_.observe(cv);ro_.observe(vh)}
/* pointer: a drop that joins the letters */
var P={x:0,y:0,on:0,sx:0,sy:0,s:0};
addEventListener('pointermove',function(e){P.x=e.clientX/W*2-1;P.y=1-e.clientY/H*2;P.on=e.target.closest&&e.target.closest("a,button,input,textarea,label,#about,#work,#director")?0:1;dirty=3},{passive:true});
root.addEventListener('pointerleave',function(){P.on=0;dirty=3});addEventListener('pointerup',function(e){if(e.pointerType==='touch')P.on=0});addEventListener('pointercancel',function(){P.on=0});
/* page position to stage state */
var $=function(i){return document.getElementById(i)},top_=$('top'),jobs=$('jobs'),make=$('make'),open_=$('open'),work=$('work'),contact=$('contact'),about=$('about'),forced=null,away=false;
function cl(x){return Math.max(0,Math.min(1,x))}function ss(a,b,x){x=cl((x-a)/(b-a));return x*x*(3-2*x)}function mix(a,b,k){return a+(b-a)*k}
function box(e){return e?e.getBoundingClientRect():null}
/* W, I and N stand for the three fields; each gets its own centre and material */
var JOB=[{x:-2.05,k:.5,who:[1,0,0],m:{film:1},melt:.26},{x:.42,k:.15,who:[0,1,0],m:{metal:1},melt:.34},{x:2.4,k:.41,who:[0,0,1],m:{gel:1},melt:.3}];
var ALL=[1,1,1];
/* the three passes, 0 to 2, play by themselves in one scene: about two seconds, and nothing waits for them.
   Coming back up the word is already finished. A press on a name holds that pass */
var seq=0,since=0,go2=-1;
function step(){var n=performance.now(),t;if(forced||still)return 2;
 if(mode!=='make'&&n-seen>400){seq=0;since=n;go2=-1}seen=n;
 if(go2>=0)return go2;if(seq===2)return 2;
 t=(n-since)/1000;if(t>1.9)seq=2;return ss(.5,1.05,t)+ss(1.2,1.75,t)}
var seen=0;
/* W, I and N hold the same way: a flick past them still shows each word with its line before the passes begin.
   Three stands for the passes. Going back up they give way sooner */
var job=-1,jobAt=0,jobSeen=0;
function word(to){var n=performance.now();if(forced||still)return to;
 if(job<0||n-jobSeen>400){job=to<3&&job>=0?to:job<0?0:to;jobAt=n}
 jobSeen=n;
 if(to!==job&&n-jobAt>(to>job?420:300)){job+=to>job?1:-1;jobAt=n;if(job===3&&to===3){seq=0;since=seen=n}}
 return job}
function read(){var q={mode:'top',k:0,pass:2},a=box(jobs),b=box(make),c=box(open_),d=box(work),e=box(contact);if(!a)return q;
 if(e.top<H*.85){job=3;q.mode='contact';return q}
 if(d.top<=0){job=3;q.mode='hide';return q}
 if(c.top<=H*.35){job=3;seq=2;go2=-1;seen=performance.now();jobSeen=performance.now();q.mode='open';q.k=cl(-c.top/(c.height-H*1.6));return q}
 if(b.top<=H*.5){if(b.bottom<H*.5){job=3;seq=2;jobSeen=seen=performance.now()}if((q.i=word(3))<3){q.mode='job';return q}q.mode='make';q.pass=step();return q}
 if(a.top<=H*.5){q.mode='job';q.i=word(Math.max(0,Math.min(2,Math.floor((H*.5-a.top)/(a.height/3)))));if(q.i>2)q.i=2;return q}
 job=-1;return q}
var S={air:0,zoom:1.1,lift:.085,pan:0,dim:1,a:1,b:1,c:1},K=0,PASS=2,mode='top',still=matchMedia('(prefers-reduced-motion: reduce)').matches,time=0,last=0;
/* the last pass lands on one material and keeps it all the way into the letter */
var CLEAR={glass:1},DET=1;
/* the lights circle the word. On the clear glass they stay near the angle where they cross it as bright bands,
   in the last pass and in the contact alike. They get there while the word is still a wire and a plain form */
var SUN=2.25,TONE=1;
function sun(dt,glass,snap){if(!glass){SUN+=dt*.12;return}var d=2.25+.14*Math.sin(time*.3)-SUN;d-=6.2832*Math.round(d/6.2832);SUN+=d*(snap?1:1-Math.exp(-dt*1.6))}
function aim(q){var as=W/H,por=W<=720,full=Math.max(por?1:1.1,.67*as/1.05),t={zoom:full,lift:por?up(.42):.085,pan:0,dim:1,who:ALL,m:want,melt:want.melt};
 if(q.mode==='job'){/* the letter stands at the left edge and the page sets the rest of its word beside it */
  var j=JOB[q.i],u=por?Math.min(H,W*.82):Math.min(H,W*.62),pad=PAD+(por?W*.024:0);t.zoom=.83*W/u;t.pan=j.x/4.55-((pad+j.k*u/2)*2/W-1)*t.zoom;t.lift=por?up(.33):.28*H/W;t.who=j.who;t.m=j.m;t.melt=j.melt}
 if(q.mode==='make'){t.zoom=full*(por?1:1.38);t.lift=por?up(.32):.15;t.m=CLEAR;t.melt=.3;
  /* desktop: the word and its text are one group, set a little above the middle of what the header leaves.
     On short windows the word gives way */
  if(!por){var h2=make.querySelector('h2'),pin=h2.parentNode,tr=pin.querySelector('.trio'),tx=tr.offsetTop+tr.offsetHeight-h2.offsetTop,gap=Math.max(26,Math.min(60,H*.05)),room=H-76-34,h=.39*W/t.zoom;
   if(h+gap+tx>room){h=Math.max(H*.2,room-gap-tx);t.zoom=.39*W/h}
   var y0=76+Math.max(0,room-h-gap-tx)*.42,pt=Math.round(y0+h+gap)+'px';t.lift=(H/2-(y0+h/2))*2/W;if(pin.style.paddingTop!==pt)pin.style.paddingTop=pt}
  else if(make.firstElementChild.style.paddingTop)make.firstElementChild.style.paddingTop=''}
 if(q.mode==='open'){t.m=CLEAR;t.melt=.3}
 if(q.mode==='contact'){if(mode!=='contact')S.air=0;t.zoom=full*(por?1.1:2.05);t.lift=por?above():beside();t.pan=por?0:-.5*t.zoom;/* the same clear glass and light the last pass ends on */t.m=CLEAR;t.melt=.3}
 return t}
var cur={},beat=0,rush=0,oldY=scrollY;
/* phones: the word stands above the first line of the contact and travels with it, so the two never meet */
var title=document.getElementById('does')||contact.querySelector('h2');
/* desktop: it stands level with the words beside it */
function beside(){var r=contact.firstElementChild.getBoundingClientRect();return Math.max(-1.2,(H/2-(r.top+r.bottom)/2)*2/W)}
function above(){var y=title.getBoundingClientRect().top;return (H/2-(y-W*.19-46))*2/W}
/* the opening: Hello comes up whole, in one move. Its o then runs back over the word and out again,
   and Studio is drawn out from behind it. The word comes a little closer and dissolves
   into the metal, and the camera draws back until the metal is WIN */
var intro=root.classList.contains('hello')&&!still&&scrollY<10?0:9,HI=document.getElementById('hi'),greet=intro<9,
 HEY=HI.children[0],WORD=HI.children[1],ink=document.createElement('canvas').getContext('2d'),FS_=0,HEY_,WORD_,ready=false;
now.film=want.film=0;now.glass=want.glass=1;
/* it waits for the typeface, a second and a half at the most */
function go_(){ready=true;FS_=0}
if(document.fonts&&document.fonts.load)document.fonts.load('500 40px Anybody','Hello').then(go_,go_);else go_();setTimeout(go_,1500);
/* where every letter stands at full width, from the middle of the screen */
function places(e){var l=[].slice.call(e.children),x=HI.getBoundingClientRect().left+W/2;l.forEach(function(n){n.style.transform=n.style.clipPath='none';n.style.fontVariationSettings='"wdth" 126'});return l.map(function(n){var q=n.getBoundingClientRect();return{n:n,l:q.left-x,r:q.right-x,c:(q.left+q.right)/2-x}})}
/* a letter is seen only to the left of the o */
function behind(p,edge,dx){var over=p.r+dx-edge;p.n.style.opacity=over<p.r-p.l?1:0;p.n.style.transform=dx?'translateX('+dx.toFixed(1)+'px)':'none';p.n.style.clipPath=over>0?'inset(-30% '+over.toFixed(1)+'px -30% -30%)':'none'}
function swing(x){return x<.5?8*x*x*x*x:1-Math.pow(2-2*x,4)/2}
function out(x){return x>=1?1:1-Math.pow(2,-10*x)}
/* the middle of the o at a time c */
function run(c){var o=HEY_[4],s=WORD_[0].l+(o.r-o.l)/2;return c<1.04?mix(o.c,s,swing(cl((c-.7)/.34))):mix(s,WORD_[5].c,1-Math.pow(1-cl((c-1.04)/.62),4))}
function opening(dt,t){if(ready)intro+=dt;var a=intro-1.2,shift=cv.getBoundingClientRect().top-HI.getBoundingClientRect().top,fs=Math.round(Math.min(150,W*.15));
 if(fs!==FS_){FS_=fs;HI.style.setProperty('--hi',fs+'px');WORD_=places(WORD);HEY_=places(HEY)}
 /* the word is measured, so its middle is the middle of WIN: mid is that point on the screen */
 ink.font='500 '+FS_+'px '+getComputedStyle(WORD).fontFamily;var m=ink.measureText('l'),cap=m.actualBoundingBoxAscent,off=((m.fontBoundingBoxAscent||cap)-(m.fontBoundingBoxDescent||0))/2,mid=shift+H/2-t.lift*W/2;
 var k=cl((a-.55)/.5),on=a<1.02,back=1-Math.pow(1-cl((a-.84)/1.56),3.2);
 S.lift=t.lift;S.dim=1;S.a=S.b=S.c=a>.68?1:0;S.zoom=t.zoom*(a>.68?Math.exp(-2.5*(1-back)):1);S.pan=a>.68?-.02*(1-back):0;now.melt=mix(1,t.melt,ss(.9,2.3,a));cv.style.opacity=a<.68?1:ss(.68,1.04,a);
 WORD.style.opacity=on?1-ss(.7,1,a):0;
 if(a<.8){var c=intro,up=out(cl((c-.05)/.62)),o=HEY_[4],x=run(c),v=Math.min(1,Math.abs(run(c+.012)-run(c-.012))/(FS_*.2)),sx=1+.3*v,edge=x-(o.r-o.l)/2*sx,got=c>1.68;
  if(c<.7)HEY_.forEach(function(p){p.n.style.opacity=ss(.05,.2,c);p.n.style.clipPath='none';p.n.style.transform='translateY('+(.42*(1-up)).toFixed(3)+'em)';p.n.style.fontVariationSettings='"wdth" '+Math.round(mix(74,126,up))});
  else{HEY_.forEach(function(p,i){p.n.style.fontVariationSettings='"wdth" 126';if(i<4){if(c<1.04)behind(p,edge,0);else p.n.style.opacity=0}});
   o.n.style.opacity=got?0:1;o.n.style.transform='translateX('+(x-o.c).toFixed(1)+'px) scale('+sx.toFixed(3)+','+(1-.14*v).toFixed(3)+')'}
  WORD_.forEach(function(p,i){if(i===5){p.n.style.opacity=got?1:0;return}if(c<1.04)p.n.style.opacity=0;else behind(p,got?1e4:edge,FS_*.3*Math.pow(1-cl((edge-p.l)/FS_),2)*(1-ss(1.12,1.5,c)))})}
 HEY.style.opacity=a<.8?1:0;
 if(on){HEY.style.top=WORD.style.top=(mid-off+cap/2).toFixed(1)+'px';WORD.style.transformOrigin='50% '+(FS_/2+off-cap/2).toFixed(1)+'px';
  WORD.style.transform='scale('+Math.exp(.8*k*k).toFixed(3)+')'}
 if(a>2.1)opened();if(a>2.6){intro=9;cv.style.opacity=''}}
function opened(){if(root.classList.contains('gate')){root.classList.remove('hello');root.classList.add('asks');return}if(cur.open)return;cur.open=1;root.classList.add('opened');root.classList.remove('hello');setTimeout(function(){root.classList.remove('opening','opened')},2200)}
function draw(dt,snap){var q=forced?forced.q:read();if(q.mode==='hide')q={mode:'open',k:1,pass:2};
 /* the contact scene starts settled: it was covered by the works until now */
 var jump=(q.mode==='contact')!==(mode==='contact');mode=q.mode;
 var t=aim(q),go=Math.abs(scrollY-oldY)/H;oldY=scrollY;if(dt)rush=Math.max(rush*Math.exp(-dt*2.5),Math.min(1,go/dt*.6));var k=snap||jump?1:1-Math.exp(-dt*(3.2+11*rush)),f=snap?1:1-Math.exp(-dt*6),s=snap||jump?1:1-Math.exp(-dt*9);
 if(forced)for(var n in forced.o)t[n]=forced.o[n];
 K=mix(K,q.mode==='open'?q.k:0,s);PASS=q.mode==='make'?(PASS===2&&q.pass<1&&go2<0?q.pass:mix(PASS,q.pass,s)):2;if(PASS>1.995)PASS=2;
 S.zoom=mix(S.zoom,t.zoom,k);S.lift=mix(S.lift,t.lift,q.mode==='contact'?1:k);S.pan=mix(S.pan,t.pan,k);S.dim=mix(S.dim,t.dim,k);S.a=mix(S.a,t.who[0],k);S.b=mix(S.b,t.who[1],k);S.c=mix(S.c,t.who[2],k);
 /* the drop sits under the pointer and grows there, it does not fly in from the middle */var pf=snap||P.s<.03?1:1-Math.exp(-dt*20);P.sx=mix(P.sx,P.x,pf);P.sy=mix(P.sy,P.y,pf);P.s=mix(P.s,still||K>.02||q.mode==='make'?0:P.on,f);
 DET=mix(DET,q.mode==='job'?0:1,snap||jump?1:1-Math.exp(-dt*5));TONE=mix(TONE,q.mode==='top'?1:0,snap||jump?1:1-Math.exp(-dt*3));gl.uniform1f(loc.tone,forced&&forced.o.tone!==undefined?forced.o.tone:TONE);gl.uniform1f(loc.hue,forced&&forced.o.hue!==undefined?forced.o.hue:time/26);gl.uniform1f(loc.det,forced&&forced.o.det!==undefined?forced.o.det:DET);
 sun(dt,q.mode!=='job',snap||jump);gl.uniform1f(loc.sun,forced?forced.o.sun!==undefined?forced.o.sun:time*.12:SUN);
 KEYS.forEach(function(n){now[n]=mix(now[n],t.m[n]||0,k);gl.uniform1f(loc[n],now[n])});kick=snap?0:kick*Math.exp(-dt*1.6);now.melt=mix(now.melt,t.melt+kick+beat*.16,snap?1:1-Math.exp(-dt*5));
 if(!forced&&intro<9){if(q.mode==='top'&&scrollY<H*.2)opening(dt,t);else{intro=9;cv.style.opacity='';opened()}}
 var g=forced&&forced.o.grow!==undefined?forced.o.grow:ss(0,.72,K),as=W/H,z=mix(S.zoom,Math.min(S.zoom*.72,3/(4.55/as)),forced&&forced.o.zoom?0:g),lift=S.lift*(1-g);
 gl.uniform2f(loc.res,cv.width,cv.height);gl.uniform1f(loc.t,time);gl.uniform1f(loc.melt,mix(now.melt,Math.max(now.melt,.3),g));gl.uniform1f(loc.zoom,z);gl.uniform1f(loc.lift,lift);S.air=mix(S.air,q.mode==='top'?1:q.mode==='job'?.7:q.mode==='make'||q.mode==='contact'?.55:0,snap||jump?1:1-Math.exp(-dt*1.6));gl.uniform1f(loc.air,S.air);gl.uniform1f(loc.grow,g);gl.uniform1f(loc.show,picOk?ss(.42,1,K):0);gl.uniform1f(loc.dim,S.dim);gl.uniform1f(loc.pan,S.pan);gl.uniform1f(loc.pass,forced&&forced.o.pass!==undefined?forced.o.pass:PASS<1?PASS:PASS+1);gl.uniform3f(loc.who,S.a,S.b,S.c);
 gl.uniform3f(loc.m,(P.sx*z+S.pan)*4.55,(P.sy*H/W-lift)*z*4.55,P.s);gl.drawArrays(gl.TRIANGLES,0,3);painted=true;
 if(forced)return;
 var y=-box(top_).top/H;root.style.setProperty('--words',1-ss(.05,.4,y));root.classList.toggle('is-in',y>.42);
 root.style.setProperty('--first',q.mode==='open'?ss(.86,1,q.k):0);root.classList.toggle('at-first',q.mode==='open'&&q.k>.9);
 var ji=q.mode==='job'?q.i:-1;if(ji!==cur.job){cur.job=ji;[].forEach.call(document.querySelectorAll('.job'),function(e,i){e.classList.toggle('in',i===ji)})}
 root.classList.toggle('waits',ji>=0);
 /* the words of the passes come back only once the letters have drawn together again */
 root.classList.toggle('swell',K>.1);
 var st=q.mode==='make'?(go2>=0?10+go2:Math.min(2,Math.floor(q.pass+.6))):-1;if(st>=0&&st!==cur.st){cur.st=st;[].forEach.call(document.querySelectorAll('.trio li'),function(e,i){e.classList.toggle('on',st>9?i===st-10:i<=st);e.querySelector('button').setAttribute('aria-pressed',st>9&&i===st-10?'true':'false')})}}
function past(){var ab=about.getBoundingClientRect();root.classList.toggle('past',work.getBoundingClientRect().top<=60||ab.top<=60&&ab.bottom>60);
 /* a jump over the first scenes must not leave their words behind */
 if(work.getBoundingClientRect().top<=0){root.style.setProperty('--words',0);root.classList.add('is-in')}}
addEventListener('scroll',function(){dirty=3;if(intro<9&&scrollY>H*.2){intro=9;cv.style.opacity='';opened()}if(work)past()},{passive:true});
function frame(n){requestAnimationFrame(frame);var raw=(n-last)/1000||0,dt=Math.min(.05,raw);last=n;if(document.hidden||away||forced||lost)return;var gone=read().mode==='hide';if(gone!==cur.gone){cur.gone=gone;cv.style.visibility=gone?'hidden':''}if(gone)return;
 if(still){if(dirty>0){dirty--;draw(1,true)}return}
 slow=raw>.045&&raw<.4?slow+1:Math.max(0,slow-1);if(slow>25&&scale>.6){scale*=.85;slow=0;size()}
 time+=dt*pace;draw(intro<9?Math.min(.1,raw||.016):dt)}
window.WIN={opened:opened,free:function(){job=3;jobSeen=seen=performance.now();seq=2},pass:function(i){go2=go2===i?-1:i;seq=2;job=3;jobSeen=seen=performance.now()},beat:function(v){beat=still?0:v*v},opening:function(e){intro=e;draw(0)},direct:direct,still:function(v){if(v!==undefined){still=v;dirty=3}return still},ratio:function(){return sharp},away:function(v){away=v;last=0;dirty=3},
 /* render one chosen state, for stills and previews */
 pose:function(o,t,say){forced={q:{mode:'top',k:0,pass:2},o:o||{}};if(say)direct(say);kick=0;time=t||0;if(scale!==1||!cv.width){scale=1;size()}draw(1,true)}};
size();root.classList.add('is-3d');requestAnimationFrame(frame);
})();
