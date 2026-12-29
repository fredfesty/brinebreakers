// The court and the sea floor around it: one sheet, one shader. Tiles, markings, whirlpool and light are all painted per pixel.
import { TRI_FN } from './shaders.js';
export const GROUND_VS = `layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aA;layout(location=3) in vec4 aB;uniform mat4 uVP,uVPn,uPVP;out vec3 vP,vN;out vec4 vA,vB,vC,vQ;
void main(){vP=aP;vN=aN;vA=aA;vB=aB;gl_Position=uVP*vec4(aP,1.);vC=uVPn*vec4(aP,1.);vQ=uPVP*vec4(aP,1.);}`;
export const GSHADOW_VS = `layout(location=0) in vec3 aP;uniform mat4 uVP;void main(){gl_Position=uVP*vec4(aP,1.);}`;
export const GSHADOW_FS = `void main(){}`;
export const SKID_VS = `layout(location=0) in vec4 aA;uniform vec4 uBx;out float vK;flat out float vC;out vec2 vQ;layout(location=1) in vec2 aB;void main(){vec2 p=(aA.xy-uBx.xy)*uBx.zw*2.-1.;vK=aA.z;vC=aA.w;vQ=aB;gl_Position=vec4(p,0.,1.);}`;
export const SKID_FS = `in float vK;flat in float vC;in vec2 vQ;out vec4 o;void main(){float e=vC<1.5?smoothstep(1.,.55,abs(vQ.x)):smoothstep(1.,.2,length(vQ));float k=vK*e;o=vC<.5?vec4(k,0.,0.,0.):vC<1.5?vec4(0.,k,0.,0.):vec4(k,k,0.,0.);}`;
// uC: 0 tile a, 1 tile b, 2 joint, 3 line, 4 ground a, 5 ground b, 6 shallow water, 7 deep water
export const GROUND_FS = `${TRI_FN}
in vec3 vP,vN;in vec4 vA,vB,vC,vQ;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;layout(location=2) out vec3 o2;layout(location=3) out vec2 o3;
uniform sampler2DArray uDet;uniform sampler2D uNoise,uSkid;uniform float uTime,uNight;uniform vec4 uBx;uniform vec3 uC[8];uniform vec4 uMaw[2];uniform vec4 uMawC[2];uniform vec4 uArch[4];uniform vec4 uArchN[4];uniform vec3 uTeam[2];uniform vec4 uSwirl;uniform vec4 uPulse;uniform int uTheme;uniform vec3 uCam;
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float N1(vec2 p){return texture(uNoise,p).x;}
float rr(vec2 p,vec2 h,float r){vec2 q=abs(p)-h+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float ln(float d,float w){return smoothstep(w+.05,w-.05,abs(d));}
void main(){
 vec3 P=vP,n=normalize(vN),c,em=vec3(0.),d1=vec3(0.);vec3 b=pow(abs(n),vec3(4.));b/=b.x+b.y+b.z;float r=.7,m=0.,ao=1.,cav=.5;
 float D=rr(P.xy,vec2(45.,24.),8.);vec4 big=texture(uNoise,P.xy*.013),mid=texture(uNoise,P.xy*.061+.3),fin=texture(uNoise,P.xy*.31);
 if(D<.4){
  // ---- tiles
  float jo=0.,id=0.,rise=0.;vec2 g=vec2(0.);
  if(uTheme==0){vec2 q=P.xy/vec2(2.6,2.6);q=mat2(.7071,-.7071,.7071,.7071)*q;vec2 f=fract(q),i=floor(q);id=hash(i);vec2 e=min(f,1.-f);float d=min(e.x,e.y)*2.6;jo=smoothstep(.07,.03,d);g=vec2(smoothstep(.16,.05,f.x)-smoothstep(.84,.95,f.x),smoothstep(.16,.05,f.y)-smoothstep(.84,.95,f.y))*.25;id=mix(id,mod(i.x+i.y,2.),.35);}
  else if(uTheme==1){vec2 q=P.xy/vec2(2.6,.75);vec2 bi=vec2(0.);float bd=1.3;for(int k=2;k>=-2;k--){float row=floor(q.y)+float(k);float of=mod(row,2.)*.5;float cx=floor(q.x-of+.5)+of;vec2 dl=vec2((q.x-cx)*2.6,(q.y-row)*.75);float d=length(dl);if(d<1.3){bi=vec2(cx,row);bd=d;break;}}id=hash(bi*3.1);jo=smoothstep(1.15,1.24,bd);float rg=.5+.5*cos(bd*16.);id=mix(id,mod(bi.y,2.),.25)*.85+.15*rg*step(bd,1.05);rise=rg*.10;}
  else if(uTheme==2){float w=1.05;float i=floor(P.y/w),f=fract(P.y/w);float l=6.+3.*hash(vec2(i,3.));float x=P.x+hash(vec2(i,9.))*20.;float j=floor(x/l),fx=fract(x/l)*l;id=hash(vec2(i,j));float d=min(min(f,1.-f)*w,min(fx,l-fx));jo=smoothstep(.055,.02,d);float gr=N1(vec2(P.x*.035+id*7.,P.y*.8+id));id=id*.6+gr*.55-.1;g=vec2(0.,(gr-.5)*.5);vec2 nl=vec2(min(fx,l-fx)-.25,abs(f-.5)-.28);jo=max(jo,smoothstep(.075,.05,length(nl)));}
  else{vec2 q=P.xy/1.7;vec2 s=vec2(1.,1.7320508);vec2 A=mod(q,s)-s*.5,B=mod(q-s*.5,s)-s*.5;vec2 G=dot(A,A)<dot(B,B)?A:B;vec2 i=q-G;id=hash(floor(i*2.+.5));vec2 a=abs(G);float h=max(a.x,dot(a,vec2(.5,.8660254)));jo=smoothstep(.45,.485,h);g=G*smoothstep(.36,.47,h)*.7;float pl=smoothstep(.35,.8,N1(P.xy*.02+uTime*.012)+.25*sin(uTime*.7+id*6.));em+=vec3(.02,.55,.62)*jo*(.10+1.1*pl);}
  vec3 td;vec4 t=tri(uDet,P*.36,b,uTheme==2?2.:uTheme==3?3.:5.,td);c=mix(uC[0],uC[1],clamp(id,0.,1.));c*=(.72+.42*t.z)*(.86+.26*mid.x)*(.90+.18*big.y);c=mix(c,uC[2],jo*.85);d1=td*.35;d1.xy+=g;r=mix(uTheme==3?.24:uTheme==1?.30:.50,.8,jo);r+=.16*(t.w-.5);cav=mix(t.z,.35,jo*.5);ao=1.-.35*jo;
  // ---- club colours soak into each half
  float hf=step(0.,P.x);vec3 tc=mix(uTeam[0],uTeam[1],hf);float ed=smoothstep(-2.7,-2.5,D)*smoothstep(-.9,-1.1,D);c=mix(c,tc*(.55+.5*t.z),ed*.80);
  // ---- markings
  float wear=mix(.55,1.,smoothstep(.25,.55,mid.y*.6+fin.x*.5)),L=ln(D+2.6,.09);L=max(L,ln(D+1.0,.09));L=max(L,ln(P.x,.13)*step(6.4,length(P.xy)));for(int i=0;i<2;i++){float md=length(P.xy-uMaw[i].xy);L=max(L,ln(md-9.,.11)*step(D,-1.));}float ce=length(P.xy);
  for(int i=0;i<2;i++){vec2 q=P.xy-vec2(i==0?-17.5:17.5,0.);float dm=abs(q.x)+abs(q.y);L=max(L,smoothstep(.55,.45,dm));}
  c=mix(c,uC[3],L*wear*.88);r=mix(r,.5,L);if(uTheme==3)em+=vec3(.10,.8,.9)*L*.30;
  // ---- old puddles
  float pd=smoothstep(.55,.68,N1(P.xy*.027+.13)*.72+mid.y*.32);if(uTheme==2)pd*=.8;c*=mix(1.,.62,pd);r=mix(r,.05,pd*.92);d1*=1.-.85*pd;{vec2 q=P.xy*.35;float h0=N1(q+uTime*.03),hx=N1(q+vec2(.02,0.)+uTime*.03),hy=N1(q+vec2(0.,.02)+uTime*.03);d1.xy+=pd*vec2(h0-hx,h0-hy)*.55;}
  // ---- sand blown in along the walls
  if(uTheme==0||uTheme==1){float sd=smoothstep(-3.2,0.,D+(mid.x-.5)*4.+(fin.x-.5)*.8);c=mix(c,uC[4]*(.7+.5*t.z),sd*.75);r=mix(r,.85,sd*.75);d1=mix(d1,td*.6,sd);}
  // ---- scuffs, cracks, spilled light
  float sk=texture(uSkid,(P.xy-uBx.xy)*uBx.zw).x;float cr=smoothstep(.45,.8,sk+(texture(uNoise,P.xy*.23).z-.5)*.7);c*=1.-.55*cr;r=mix(r,.7,cr*.6);
  // ---- the light that falls out of each maw shows where it is facing
  for(int i=0;i<2;i++){vec2 q=P.xy-uMaw[i].xy;float d=length(q),a=atan(q.y,q.x)-uMaw[i].z;a=abs(mod(a+3.14159,6.28318)-3.14159);float w=smoothstep(.70,.52,a)*smoothstep(15.,3.2,d)*uMaw[i].w;float ri=.65+.35*sin(d*2.2-uTime*3.4);float eg=smoothstep(.09,.0,abs(a-.62))*smoothstep(12.5,4.,d)*uMaw[i].w;em+=uMawC[i].rgb*(w*(.16+.13*ri)+eg*.42)*(.5+.6*t.z);c=mix(c,uMawC[i].rgb*.5,w*.20);}
  // ---- lit arches
  for(int i=0;i<4;i++){vec2 q=P.xy-uArch[i].xy;vec2 k=uArchN[i].xy;float u=dot(q,k),v=dot(q,vec2(-k.y,k.x));float on=uArch[i].z;float w=smoothstep(2.3,1.9,abs(v))*smoothstep(3.4,.0,abs(u));float ch=smoothstep(.25,.0,abs(fract(abs(u)*.55+uTime*.9)-.5)-.12);em+=uArchN[i].z*vec3(.0)+vec3(1.,.72,.25)*w*on*(.10+.32*ch)*(.5+.6*t.z);c=mix(c,vec3(.9,.65,.25),w*on*.12);}
  // ---- whirlpool
  if(ce<6.9){float lip=smoothstep(6.05,6.2,ce);float an=atan(P.y,P.x);if(ce<6.15){float s=uSwirl.y,ph=an*3.*s+log(ce+.35)*5.2-uTime*3.6;float sp=.5+.5*sin(ph),s2=.5+.5*sin(an*5.*s+log(ce+.3)*8.-uTime*5.1+mid.x*3.);float nn=N1(vec2(an*.35*s-uTime*.10+log(ce+.4)*.55,ce*.10));float dk=smoothstep(5.8,.4,ce);vec3 w=mix(uC[6],uC[7],dk*.9);float fo=smoothstep(.62,.95,sp*.65+nn*.6-dk*.10)*smoothstep(.2,1.4,ce);fo=max(fo,smoothstep(.80,1.,s2*.55+nn*.6)*.55*smoothstep(.6,2.,ce));fo=max(fo,smoothstep(5.45,6.1,ce+(nn-.5)*.9)*.75);c=mix(w,vec3(.80,.90,.90),fo*.85);r=mix(.07,.55,fo);d1=vec3(cos(an),sin(an),0.)*(.22+.20*cos(ph))+vec3((nn-.5)*.5,(mid.y-.5)*.4,0.);em=uTheme>1?mix(vec3(.0,.10,.12),vec3(.03,.65,.70),fo)*(uTheme==3?.9:.35):vec3(0.);em+=uPulse.rgb*uPulse.w*smoothstep(3.,.0,ce);ao=1.;cav=.6;}
   else{float st=an*7.64;float bl=smoothstep(.48,.44,abs(fract(st)-.5));c=mix(uC[2],mix(uC[1],uC[0],.5+.5*sin(floor(st)*2.4))*1.05,bl)*(.7+.5*t.z);float sh=smoothstep(.2,.12,length(vec2((fract(st)-.5)*.82,ce-6.5)));c=mix(c,vec3(.85,.80,.72),sh);r=mix(.5,.15,sh);d1=td*.3+vec3(cos(an),sin(an),0.)*(ce-6.5)*sh*2.;}}
 }else{
  // ---- outside the walls
  vec3 gd;vec4 g=tri(uDet,P*.20,b,uTheme==0?5.:uTheme==1?4.:3.,gd);c=mix(uC[4],uC[5],smoothstep(.35,.65,big.x*.6+mid.y*.45));c*=.55+.75*g.z;d1=gd*(uTheme==0?.45:.9);r=.85;cav=g.z;
  if(uTheme==0){float rp=.5+.5*sin(P.y*3.+N1(P.xy*.05)*14.);d1.y+=(rp-.5)*.25;float dep=-1.55-P.z+.10*sin(uTime*.8+mid.x*9.);float w=smoothstep(-.12,.12,dep);if(w>0.){vec2 q=P.xy*.05;float e=.006;float h0=N1(q*1.3+uTime*.011)+.5*N1(q*3.1-uTime*.02),hx=N1((q+vec2(e,0.))*1.3+uTime*.011)+.5*N1((q+vec2(e,0.))*3.1-uTime*.02),hy=N1((q+vec2(0.,e))*1.3+uTime*.011)+.5*N1((q+vec2(0.,e))*3.1-uTime*.02);vec3 wc=mix(uC[6],uC[7],1.-exp(-max(dep,0.)*.7));float fo=smoothstep(.55,.0,dep)*smoothstep(.35,.6,mid.x+fin.y*.3);wc=mix(wc,vec3(.85,.92,.92),fo);c=mix(c,wc,w);r=mix(r,.10+.5*fo,w);d1=mix(d1,vec3(h0-hx,h0-hy,0.)*6.,w);n=normalize(mix(n,vec3(0.,0.,1.),w));}}
  if(uTheme==1){float sp=smoothstep(.62,.72,texture(uNoise,P.xy*.045+.7).z);c=mix(c,mix(vec3(.45,.09,.22),vec3(.05,.35,.33),step(.5,hash(floor(P.xy*.2)))),sp*.6*smoothstep(1.,4.,D));}
  if(uTheme==3){float cr=texture(uNoise,P.xy*.040+mid.xy*.05).z;float h=smoothstep(.70,.85,cr);em+=vec3(.02,.55,.62)*h*1.1*(.6+.4*sin(uTime*.9+mid.x*20.));c*=1.-.7*h;}
  ao=smoothstep(-.2,3.5,D)*.4+.6;
 }
 vec3 N=normalize(n+d1);ao*=mix(1.,smoothstep(0.,.5,cav),.45);
 o0=vec4(sqrt(clamp(c,0.,1.)),m);o1=vec4(octE(N),clamp(r,.045,1.),clamp(ao,0.,.999));o2=em;o3=(vC.xy/vC.w-vQ.xy/vQ.w)*.5;}`;
