/* Невеликий рушій WebGL2 для храму: мармур, золото, вода, небо, тіні, світло. Без бібліотек. */
(function(){"use strict";
const E=window.ENG={ok:false},TAU=Math.PI*2;
/* ---------- матриці ---------- */
const mul=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)o[i*4+j]=a[j]*b[i*4]+a[4+j]*b[i*4+1]+a[8+j]*b[i*4+2]+a[12+j]*b[i*4+3];return o};
const nrm=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const look=(e,t,u)=>{const z=nrm([e[0]-t[0],e[1]-t[1],e[2]-t[2]]),x=nrm(crs(u,z)),y=crs(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dt(x,e),-dt(y,e),-dt(z,e),1])};
const persp=(f,a,n,r)=>{const t=1/Math.tan(f/2);return new Float32Array([t/a,0,0,0,0,t,0,0,0,0,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0])};
const ortho=(s,n,f)=>new Float32Array([1/s,0,0,0,0,1/s,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1]);
/* поворот: спершу z, потім x, потім y */
E.trs=(x,y,z,ry=0,s=1,rx=0,rz=0)=>{const S=Array.isArray(s)?s:[s,s,s],a=Math.cos(ry),b=Math.sin(ry),c=Math.cos(rx),d=Math.sin(rx),e=Math.cos(rz),f=Math.sin(rz);
 return [(a*e+b*d*f)*S[0],c*f*S[0],(-b*e+a*d*f)*S[0],0,(-a*f+b*d*e)*S[1],c*e*S[1],(b*f+a*d*e)*S[1],0,b*c*S[2],-d*S[2],a*c*S[2],0,x,y,z,1]};
E.mul=mul;
const N3=`float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
const NOISE=N3+`uniform vec3 uTop,uMid,uHor,uSD,uSC;
vec3 skyc(vec3 d){float y=max(d.y,0.);vec3 c=mix(uHor,uMid,smoothstep(0.,.28,y));c=mix(c,uTop,smoothstep(.15,.75,y));float s=max(dot(d,uSD),0.);return c+uSC*(pow(s,8.)*.18+pow(s,80.)*.5);}
vec3 tone(vec3 c){c*=.6;c=max(mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.16),0.);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(.4545));}
`;
const HD="#version 300 es\nprecision highp float;precision highp int;\n";
const SKIN=`uniform float T;uniform vec4 uWk;
void rt(inout vec3 p,inout vec3 n,vec3 c,vec3 ax,float a){float s=sin(a),k=cos(a);p-=c;p=p*k+cross(ax,p)*s+ax*dot(ax,p)*(1.-k)+c;n=n*k+cross(ax,n)*s+ax*dot(ax,n)*(1.-k);}
/* живе тіло: подих, поворот голови, мова, жест; у героя крок, коліна, руки, плащ */
void live(inout vec3 p,inout vec3 n,float pt,vec4 K){vec3 X=vec3(1,0,0),Y=vec3(0,1,0);float id=M[3].x*1.7;
 if(pt==6.){if(K.y>0.&&K.x>12.5){float j=smoothstep(1.6395,1.634,p.y)*smoothstep(.02,.06,p.z);p.y-=j*.0055*K.y*max(0.,sin(T*11.+id)*.6+sin(T*17.3)*.5);}float f=smoothstep(1.50,1.60,p.y);rt(p,n,vec3(0,1.57,-.02),X,K.w*f);rt(p,n,vec3(0,1.57,-.02),Y,K.z*f);}
 else if(pt==0.){float f=smoothstep(1.47,1.62,p.y);rt(p,n,vec3(0,1.57,-.02),Y,K.z*f*.7);}
 if(K.x<6.5){float ph=uWk.x,am=uWk.y,fl=uWk.z;
  if(pt==1.||pt==2.){float sd=pt==1.?1.:-1.,w=sin(ph)*sd,kb=max(0.,cos(ph)*sd);float kn=(.12+.95*kb*kb)*am+fl*.35;rt(p,n,vec3(0,.49,.0),X,kn*smoothstep(.555,.43,p.y));rt(p,n,vec3(0,.92,0),X,-w*.52*am+fl*(.12+.08*sin(T*3.+sd)));rt(p,n,vec3(p.x,p.y,p.z),X,0.);}
  if(pt==5.){float w=smoothstep(.98,.6,p.y),s=smoothstep(-.12,.12,p.x)*2.-1.;p.z+=w*sin(ph)*s*.14*am;p.y+=w*abs(sin(ph))*.02*am;p.z-=fl*w*.05;}
  if(pt==3.){float w=smoothstep(1.41,1.33,p.y);rt(p,n,vec3(.2,1.15,.0),X,-(.25+.2*sin(ph))*am*smoothstep(1.16,1.06,p.y));rt(p,n,vec3(.19,1.38,0),X,(sin(ph)*.5*am+fl*.9)*w);}
  if(pt==4.){float w=smoothstep(1.41,1.33,p.y);rt(p,n,vec3(-.19,1.38,0),X,(-sin(ph)*.12*am-fl*.6)*w);}
  if(pt==7.){float w=max(0.,1.42-p.y);p.z-=w*w*(am*.30+fl*.42)+.02*w;p.z+=sin(T*5.+p.y*7.+p.x*5.)*.035*w*(am+fl+.12);p.x+=sin(T*3.2+p.y*4.)*.02*w*(am+fl);p.y+=w*w*(am*.10+fl*.16);}
 }else{if(pt==4.){float g=sin(T*.9+id)*.045+K.y*(sin(T*2.1+id)*.09);rt(p,n,vec3(-.19,1.38,0),X,g*smoothstep(1.41,1.30,p.y));}
  if(pt==7.){float w=max(0.,1.42-p.y);p.z+=sin(T*1.6+p.y*5.+p.x*5.)*.02*w;}}
 float b=sin(T*1.5+id);p.xz*=1.+.007*b*exp(-pow((p.y-1.25)/.16,2.));p.y+=.0025*b*smoothstep(.9,1.4,p.y);p.x+=sin(T*.62+id)*.006*p.y;p.z+=sin(T*.47+id)*.004*p.y;}
`;
const VS=HD+`layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec2 am;layout(location=3)in mat4 M;layout(location=7)in vec4 iC;layout(location=8)in vec4 iK;layout(location=9)in vec4 iH;
uniform mat4 VP;out vec3 vN,vW,vL,vO,vZ;out vec4 vC,vH;out float vA;flat out float vM,vK,vP;`+SKIN+`
void main(){vec3 q=p,N=n;float a=floor(am.y+.5),pt=floor(a/10.),m=a-pt*10.;vO=p;if(iK.x==6.||iK.x==13.)live(q,N,pt,iK);
if(iK.x>3.5&&iK.x<4.5){float w=max(0.,q.y);q.x+=sin(T*1.1+M[3].x+q.y*.4)*.010*w;q.z+=sin(T*2.3+q.x*3.+M[3].z)*.012;}
if(iK.x==14.){q.x+=sin(T*1.7+M[3].x*.6+M[3].z*.4)*.07*q.y*q.y*4.;}
vec4 w=M*vec4(q,1);vW=w.xyz;vL=q*length(M[1].xyz)+M[3].xyz*.37;vN=normalize(mat3(M)*(N/vec3(dot(M[0].xyz,M[0].xyz),dot(M[1].xyz,M[1].xyz),dot(M[2].xyz,M[2].xyz))));vZ=normalize(M[2].xyz);if(iK.x>8.5)vL=q;vC=iC;vH=iH;vA=am.x;vM=m;vP=pt;vK=floor(iK.x+.5);gl_Position=VP*w;}`;
const FS=HD+`in vec3 vN,vW,vL,vO,vZ;in vec4 vC,vH;in float vA;flat in float vM,vK,vP;out vec4 o;`+NOISE+`
uniform vec3 uE,uAm,uGr,uC;uniform float T,uFog,uSh;uniform mat4 uLV;uniform highp sampler2DShadow uS;uniform sampler2D uTx,uPo,uVd,uLt;uniform highp sampler2DArray uO;uniform vec4 uP[6];uniform vec3 uPc[6];
float shad(vec3 w,vec3 N){vec4 q=uLV*vec4(w+N*.075,1);vec3 c=q.xyz*.5+.5;if(c.x<.01||c.y<.01||c.x>.99||c.y>.99||c.z>1.)return 1.;float s=0.,e=1.1/uSh;c.z-=.0016;
float ra=fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)*6.283;mat2 R2=mat2(cos(ra),sin(ra),-sin(ra),cos(ra));for(int i=0;i<8;i++){float f=float(i);vec2 v=R2*vec2(cos(f*2.4),sin(f*2.4))*sqrt((f+.5)/8.)*e*2.1;s+=texture(uS,c+vec3(v,0.));}s*=.125;return mix(s,1.,smoothstep(.8,.98,max(abs(c.x-.5),abs(c.y-.5))*2.));}
vec3 env(vec3 r){vec3 c=r.y>0.?skyc(r):mix(uHor*.5,uGr,min(1.,-r.y*2.));float k=smoothstep(.13,.0,abs(r.x*.8+r.y*.35-.3))*.8+smoothstep(.16,.0,abs(r.x*.9-r.y*.3+.55))*.5;return c+uSC*k*.8;}
void main(){vec3 N=normalize(vN),V=normalize(uE-vW);float d=length(uE-vW),k=vK,m=vM;vec3 c=vC.rgb;float gold=0.,rough=.4,sp=.22,sss=.2,A=1.;
if(k==9.){/* брама світла */vec2 q=vL.xy;float r=length(q*vec2(1.,.62));float a=atan(q.y,q.x);float s=n3(vec3(q*2.4+vec2(0.,-T*.5),T*.25))*.6+n3(vec3(a*3.,r*5.-T*1.4,T*.2))*.6;float f=smoothstep(1.02,.55,abs(q.x))*smoothstep(1.02,.8,abs(q.y));float vl=n3(vec3(q.x*7.+s*1.5,q.y*1.6-T*.25,T*.15));o=vec4(c*f*vC.a*(.10+.34*s*s+.5*smoothstep(.5,.9,vl)*s+.35*pow(max(0.,1.-r*.95),2.)),1);return;}
if(k==10.){/* промінь */float f=pow(max(abs(dot(N,V)),0.),2.2)*(1.-vL.y)*(1.-vL.y);o=vec4(c*f*vC.a*(.8+.2*sin(T*2.+vL.y*9.)),1);return;}
if(k==11.){vec4 t=texture(uTx,vec2(vL.x*.5+.5,.5-vL.y*.5));if(t.a<.35)discard;gold=1.;c=vec3(1.,.72,.28);}
if(k==12.){vec4 t=texture(uO,vec3(vL.x*.5+.5,.5-vL.y*.5,vC.r));if(t.a<.4)discard;vec3 g=pow(t.rgb,vec3(2.));float w=smoothstep(.12,.0,abs(fract(T*.16+vC.g)*3.-1.-(vL.x+vL.y*.5)*.6-.2));o=vec4(tone(g*(1.25+.5*vC.a)+g*w*2.),1);return;}
if(k==15.){/* літери з якорем */vec4 t=texture(uLt,vec2(vL.x*.5+.5,.5-vL.y*.5));if(t.a<.5)discard;c=t.g<.5?vec3(1.,.03,.04):c*1.8;sp=.3;}
if(k==16.){/* екран: фільм або світлина */vec2 q=vec2(vL.x*.5+.5,.5-vL.y*.5);vec3 g=vC.g>.5?texture(uVd,q).rgb:texture(uPo,vec2((clamp(q.x,.004,.996)+floor(vC.r+.5))/6.,q.y)).rgb;o=vec4(tone(pow(g,vec3(2.1))*(1.75+vC.a)),1);return;}
if(k==7.){o=vec4(tone(c*(1.+vC.a)),1);return;}
float st=0.;
if(k==0.||k==8.){ if(m==1.&&k==0.)gold=1.;else{vec3 q=vL*1.1;vec3 wq=q+vec3(n3(q*1.7),n3(q*1.7+9.),n3(q*1.7+21.))*1.3;float v1=abs(n3(wq*1.3)-.5),v2=abs(n3(wq*3.1+7.)-.5),cl=n3(q*.8);float ve=smoothstep(.055,.0,v1)*.34*cl+smoothstep(.03,.0,v2)*.16;c*=mix(vec3(1.),vec3(.66,.64,.66),ve);c*=.9+.12*n3(q*2.2)+.05*(n3(vL*26.)-.5);c=mix(c,c*vec3(1.05,.93,.76),smoothstep(.45,.85,n3(q*.55+3.))*.55);c*=mix(vec3(.62,.53,.42),vec3(1.),smoothstep(.15,.75,vA));st=n3(vL*38.);N=normalize(N+(vec3(n3(vL*24.),n3(vL*24.+5.),n3(vL*24.+11.))-.5)*.07);
 if(k==8.){c*=.66+.42*n3(vL*6.)*(.7+.6*n3(vL*21.));N=normalize(N+(vec3(n3(vL*8.),n3(vL*8.+5.),n3(vL*8.+11.))-.5)*.5);sp=.04;}
 else if(vH.x>0.){/* шви кам'яних блоків */vec3 b=abs(N);vec2 u=b.y>.6?vW.xz:b.x>b.z?vW.zy:vW.xy;u/=vec2(1.7,.86);if(b.y<=.6)u.x+=.5*floor(u.y);vec2 f=abs(fract(u)-.5);float l=max(smoothstep(.488,.497,f.x),smoothstep(.476,.492,f.y));c*=1.-.42*l;c*=.94+.1*h3(vec3(floor(u),3.));}}}
if(k==5.)gold=1.;
if(k==17.){/* скло сучасних будинків */vec3 b=abs(N);vec2 u=b.y>.6?vW.xz:b.x>b.z?vW.zy:vW.xy;vec2 g=u/vec2(1.5,1.9);vec2 f=abs(fract(g)-.5);float l=max(smoothstep(.45,.475,f.x),smoothstep(.44,.47,f.y)),h=h3(vec3(floor(g),7.));vec3 R=reflect(-V,normalize(N+(h-.5)*.05));vec3 r=mix(c*(.5+.7*h),env(R),.42+.45*pow(1.-abs(dot(N,V)),3.));r=mix(r,vec3(.42,.46,.5)*(uAm+uSC*max(dot(N,uSD),0.)*.7),l*.75*exp(-d*.012));float fg=1.-exp(-pow(d*uFog,1.4));o=vec4(tone(mix(r,uHor,fg)),1);return;}
vec3 trl=vec3(0);bool skin=false;float eye=0.;float hairk=0.;
if(k==6.||k==13.){/* живі люди */vec3 O=vO;
 if(m==1.)gold=1.;
 else if(m==6.){o=vec4(tone(vec3(6.5,3.6,1.3)*(1.+.12*sin(T*11.))),1);return;}
 else if(m==0.){skin=true;c=mix(vec3(.57,.375,.28),vec3(.50,.315,.225),n3(O*9.));c*=.93+.14*n3(O*75.)*n3(O*31.);if(k==13.&&vH.w>1.5)c=mix(c,vec3(.70,.49,.395),.75);sp=.17;rough=.75;
  if(vP==6.){vec2 q=vec2(abs(O.x),O.y);float fr=smoothstep(.045,.07,O.z);
   /* рум'янець, губи, тінь щетини */
   c=mix(c,vec3(.62,.30,.23),fr*.3*exp(-(pow((q.x-.044)/.021,2.)+pow((q.y-1.666)/.017,2.))));c=mix(c,vec3(.6,.31,.23),.3*exp(-dot(O-vec3(0,1.667,.112),O-vec3(0,1.667,.112))*7000.));
   float ly=1.6382-.0*q.x,lx=q.x/.0215;float up=.0058*(1.-lx*lx)*(1.-.22*exp(-pow(q.x/.0035,2.))),dn=.0074*(1.-lx*lx);float lm=smoothstep(.0012,-.0008,max(q.y-ly-up,ly-dn-q.y))*step(q.x,.0215)*step(.08,O.z);vec3 lc=vH.w>1.5?vec3(.52,.12,.105):vec3(.45,.19,.14);c=mix(c,lc*(.86+.3*n3(O*vec3(420.,60.,60.))),lm*.85);if(lm>.4)rough=.3;c*=1.-.72*smoothstep(.0011,.0002,abs(q.y-ly+.0009*lx*lx))*step(q.x,.022)*step(.08,O.z);
   /* брови й вії */
   float bx=(q.x-.0125)/.036,by=1.7165+.0052*sin(clamp(bx,0.,1.)*2.2)-.0035*smoothstep(.6,1.,bx),bt=.0044*(1.-.62*clamp(bx,0.,1.))*(vH.w>1.5?.62:1.);float br=smoothstep(1.15,.55,abs(q.y-by)/bt)*smoothstep(-.06,.08,bx)*smoothstep(1.05,.85,bx)*fr;br*=.55+.6*n3(vec3((q.x*.8+q.y*.9)*900.,q.y*160.,1.));c=mix(c,vH.rgb*.75,clamp(br,0.,.93));
   vec2 e=q-vec2(.0315,1.6945);e.y-=.10*e.x;float bk=step(.965,sin(T*.83+vC.r*9.+vC.b*17.))*step(.2,sin(T*7.));float od=length(e/vec2(.0148,e.y>0.?.0064:.0048));float fz=step(.068,O.z);c=mix(c,vec3(.045,.02,.012),fz*(smoothstep(1.24,1.02,od)*smoothstep(.8,.95,od)*(e.y>-.001?.92:.35)));c*=1.-.28*fz*exp(-pow((od-1.55)/.45,2.))*(e.y>0.?1.:.55);}}
 else if(m==7.){vec2 e=vec2(abs(vO.x)-.0315,vO.y-1.6945);float gz=.0;e.x-=gz;float bk=step(.985,sin(T*.71+vC.r*9.+vC.b*17.));float R=length(e);vec3 ic=vH.w>1.5?vec3(.10,.17,.20):vec3(.15,.075,.03);float an=atan(e.y,e.x);ic*=.55+1.1*n3(vec3(an*7.,R*700.,3.))+.5*smoothstep(.0065,.003,R);c=mix(ic,vec3(.62,.565,.52),smoothstep(.0058,.0069,R));c*=1.-.75*smoothstep(.0012,.0,abs(R-.0062));c=mix(vec3(.004),c,smoothstep(.0021,.0028,R));c*=1.-.62*smoothstep(-.0005,.0062,e.y)-.18*smoothstep(-.002,-.005,e.y);sp=.0;rough=.0;eye=1.;if(bk>.5){c=vec3(.5,.27,.18);sp=.1;}}
 else if(m==4.){hairk=1.;float a=n3(O*vec3(150.,28.,150.)),b=n3(O*vec3(310.,60.,310.));c=vH.rgb*(.42+.75*a+.55*b*b);c*=mix(.35,1.,vA);sp=.0;sss=.15;}
 else if(m==2.||m==3.){c=m==3.?vC.rgb:mix(vec3(.80,.755,.66),vC.rgb*1.25+.1,fract(vH.w+.001)*2.);float wv=n3(vec3(O.x*420.,O.y*70.,O.z*420.))+n3(vec3(O.x*70.,O.y*430.,O.z*70.));c*=.86+.16*wv;c*=.88+.22*n3(O*6.);c*=mix(vec3(.74,.69,.66),vec3(1.),smoothstep(.1,.6,vA));N=normalize(N+(vec3(n3(O*190.),n3(O*190.+3.),n3(O*190.+8.))-.5)*.16);sp=.05;rough=1.;sss=.45;}
 else if(m==5.){c=vec3(.17,.075,.03)*(.6+.8*n3(O*60.));sp=.3;rough=.6;}
 else if(m==8.){c=vec3(.72,.58,.36)*(.7+.45*n3(O*vec3(40.,160.,40.)));sp=.03;}
 else if(m==9.){c=vec3(.03,.07,.25)*(.8+.4*n3(O*40.));sp=.5;}}
if(k==14.){/* травинка */c*=.35+1.25*vL.y*2.2;c*=.75+.5*n3(vW*.8);N=normalize(vec3(N.x*.4,1.,N.z*.4));sss=.8;sp=.02;}
if(k==1.){float a=n3(vec3(vW.xz*.35,0.)),b=n3(vec3(vW.xz*3.7,1.)),e=n3(vec3(vW.xz*vec2(17.,11.),2.));c*=.42+.4*a+.5*b*e;c=mix(c,c*vec3(1.55,1.2,.65),smoothstep(.45,.85,a)*.75);c*=.8+.4*n3(vec3(vW.xz*31.,1.));N=normalize(N+vec3(b-.5,0.,e-.5)*.55);sp=.0;}
if(k==2.){/* мозаїка підлоги */vec2 q=vW.xz-uC.xz;float r=length(q),a=atan(q.x,q.y);vec2 g=abs(fract(q*.5)-.5);float ln=smoothstep(.485,.497,max(g.x,g.y));vec3 q3=vW*1.3;vec3 q4=q3*.8+vec3(n3(q3*1.6),0.,n3(q3*1.6+9.))*1.4;float v=abs(n3(q4*1.2)-.5);c=vC.rgb*(.86+.16*n3(q3*1.1));c*=mix(vec3(1.),vec3(.7,.68,.7),smoothstep(.05,0.,v)*.4*n3(q3*.7));c*=.9+.14*h3(vec3(floor(q*.5),2.));float ck=step(0.,sin(q.x*3.1416)*sin(q.y*3.1416));
 if(uC.y>0.&&r<9.2){float R=r*1.15;float ring=step(.5,fract(R*.5));float sec=step(.0,sin(a*16.+ring*3.1416));vec3 bl=vec3(.05,.1,.32);c=mix(c,mix(bl,vC.rgb*.95,sec),step(3.2,r)*step(r,7.6)*.9*(1.-.0*ck));float gl=smoothstep(.05,.02,abs(r-3.2))+smoothstep(.05,.02,abs(r-7.6))+smoothstep(.06,.03,abs(r-9.))+smoothstep(.03,.01,abs(fract(R*.5+.5)-.5)*2.)*step(3.2,r)*step(r,7.6);float star=smoothstep(.06,.0,abs(cos(a*8.))*.8+r*.25-.75)*step(r,3.1);c=mix(c,bl,step(r,3.1)*.92);gold=clamp(gl+star,0.,1.);ln=0.;}else c*=.94+.06*ck;
 c*=1.-.35*ln;sp=.5;rough=.12;}
if(k==3.){/* море */vec2 q=vW.xz;float t=T*.6;float a=n3(vec3(q*.35+t*.3,t*.4)),b=n3(vec3(q*1.1-t*.4,t*.7)),e=n3(vec3(q*3.1+t*.6,t));float fd=exp(-d*.018);N=normalize(vec3((a-.5)*.5+(b-.5)*.5*fd+(e-.5)*.22*fd,1.6,(b-.5)*.5+(a-.5)*.4+(e-.5)*.22*fd));vec3 R=reflect(-V,N);R.y=abs(R.y);float F=.04+.96*pow(1.-max(dot(N,V),0.),5.);vec3 w=c*(.5+.6*b)+uSC*.02;float s=pow(max(dot(R,uSD),0.),220.);c=mix(w,skyc(R),clamp(F*1.1,0.,1.))+uSC*s*2.2;float f=1.-exp(-pow(d*uFog,1.4));o=vec4(tone(mix(c,uHor,f)),1);return;}
if(k==4.){float a=n3(vL*7.);c*=.55+.9*a;if(m<.5)c*=.4;else{c*=.75+.6*h3(floor(vL*5.));trl=c*uSC*pow(max(dot(-V,uSD),0.),3.)*1.4;}sp=.06;rough=.5;sss=.7;}
float sh=shad(vW,normalize(vN)),nl=dot(N,uSD),df=max((nl+sss*.35)/(1.+sss*.35),0.)*mix(sh,1.,sss*.12);float ao=vA;
vec3 am=mix(uGr,uAm,.5+.5*N.y)*ao*mix(vec3(1.),vec3(1.12,1.,.9),1.-ao);vec3 L=uSC*df+am;if(skin){vec3 w=vec3(.42,.17,.1);vec3 dd=clamp((nl+w)/(1.+w),0.,1.);dd*=dd*(1.+w*.4);L=uSC*dd*mix(vec3(sh),vec3(1.),w*.35)+am*vec3(1.1,1.,.95);}vec3 H=normalize(uSD+V);float nv=clamp(dot(N,V),0.,1.);vec3 pl=vec3(0);float ps=0.;
for(int i=0;i<6;i++){if(uP[i].w<=0.)continue;vec3 l=uP[i].xyz-vW;float q=dot(l,l);l/=sqrt(q);float at=uP[i].w/(1.+q*.42);pl+=uPc[i]*at*(max(dot(N,l),0.)*.85+.15)*mix(ao,1.,.3);ps+=at*pow(max(dot(N,normalize(l+V)),0.),40.);}
L+=pl;vec3 r;
vec3 R=reflect(-V,N);
if(eye>0.){ps=pow(ps,1.);r=c*(L*.8+.05)+uSC*pow(max(dot(N,H),0.),500.)*2.2*max(sh,.35)+env(R)*.03;ps=0.;}else r=c*L+trl*sh+uSC*sh*pow(max(dot(N,H),0.),mix(110.,14.,rough))*sp*(skin?.25+1.4*pow(1.-max(dot(V,H),0.),3.)+.3:1.)+vec3(1.,.7,.4)*ps*sp*1.2+uAm*pow(1.-nv,3.)*(skin?.5:.3)*ao*(k==1.||k==4.||k==14.?0.:1.);
if(hairk>0.){vec3 td=normalize(cross(N,normalize(vec3(.3,.1,1.)))+vec3(0.,-.6,0.));float th=dot(td,H);float s1=pow(sqrt(max(0.,1.-th*th)),90.)*sh;r+=uSC*(vH.rgb*1.6+.05)*s1*.5*vA*(.5+n3(vO*vec3(200.,30.,200.)));}
if(k==2.){float F=.05+.6*pow(1.-nv,4.);r=mix(r,env(R)*ao,F*.75);}
if(gold>0.){vec3 G=vec3(1.,.66,.22);vec3 e=env(R)*G*1.15*mix(.35,1.,ao)+G*L*.32+uSC*G*sh*pow(max(dot(N,H),0.),70.)*1.6+G*vec3(1.,.8,.5)*ps*1.3;r=mix(r,e,gold);}
if(k<9.&&vC.a>0.)r+=vC.a*vec3(1.,.74,.32)*(.28+.9*pow(1.-nv,2.))*(.85+.15*sin(T*3.+vW.y*2.));
float f=1.-exp(-pow(d*uFog,1.4));vec3 fd=skyc(normalize(vec3(-V.x,max(.02,-V.y*.4),-V.z)));r=mix(r,mix(uHor,fd,.4),f);if(!(r.x+r.y+r.z>=0.))r=vec3(0.);o=vec4(tone(min(r,vec3(20.))),A);}`;
const SV=HD+`layout(location=0)in vec3 p;layout(location=2)in vec2 am;layout(location=3)in mat4 M;layout(location=8)in vec4 iK;uniform mat4 VP;`+SKIN+`void main(){vec3 q=p,N=vec3(0,1,0);if(iK.x==6.||iK.x==13.)live(q,N,floor(floor(am.y+.5)/10.),iK);gl_Position=VP*M*vec4(q,1);}`,SF=HD+`void main(){}`;
const KV=HD+`out vec2 u;void main(){u=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(u,.99999,1);}`;
const KF=HD+`in vec2 u;out vec4 o;`+NOISE+`uniform mat3 uB;uniform vec2 uF;uniform float T,uStar,uCl,uMt;uniform vec3 uMc,uMoon;
float fb(vec3 p){return n3(p)*.5+n3(p*2.1)*.27+n3(p*4.3)*.15+n3(p*8.7)*.08;}
void main(){vec3 d=normalize(uB*vec3(u*uF,-1.));vec3 c=skyc(d);float y=d.y;
 if(uStar>0.&&y>0.){vec3 q=d*90.;vec3 i=floor(q);float h=h3(i);if(h>.93){vec3 f=fract(q)-.5;float s=smoothstep(.32,.0,length(f))*(h-.93)*14.;c+=vec3(.9,.95,1.)*s*s*(.6+.4*sin(T*2.5+h*900.))*uStar*smoothstep(.02,.3,y)*1.6;}float mw=fb(d*3.+vec3(4.))*smoothstep(.5,.0,abs(dot(d,normalize(vec3(.6,.5,.45)))));c+=vec3(.35,.4,.75)*mw*mw*uStar*.5*smoothstep(.05,.4,y);}
 if(uMoon.y>0.){float m=dot(d,normalize(uMoon));float r=.9985;c+=vec3(.95,.93,.85)*(smoothstep(r,r+.0004,m)*(1.1+.4*n3(d*60.))+pow(max(m,0.),220.)*.35+pow(max(m,0.),30.)*.12);}
 if(y>.0&&uCl>0.){vec2 p=d.xz/(y+.12);vec2 w=p*vec2(.62,1.05)+vec2(T*.01,0.);w+=.55*vec2(n3(vec3(p*1.3,1.)),n3(vec3(p*1.3,5.)));float n=fb(vec3(w,3.))+.10*fb(vec3(w*6.,1.))-.05;float a=smoothstep(.44,.74,n)*uCl*smoothstep(.0,.16,y);float l=fb(vec3(w+uSD.xz*.16,3.));vec3 k=mix(uHor*1.15+uSC*.26*(.4+pow(max(dot(d,uSD),0.),2.)),mix(uMid,uHor,.25)*.62,smoothstep(-.03,.13,l-n+.05));c=mix(c,k,a*.9);}
 float an=atan(d.x,d.z);for(int i=0;i<3;i++){float f=float(i);vec3 q=vec3(cos(an),sin(an),f*7.)*(2.2+f*1.3);float h=(.155-f*.045)*uMt*(.35+1.1*abs(n3(q)*2.-1.)+.35*n3(q*3.)+.13*n3(q*9.))-.02;if(y<h){float s=smoothstep(-.4,.5,n3(q*6.+y*20.)-n3(q*6.+vec3(.25)+y*20.));vec3 mc=mix(uMc,uHor,.62-f*.2);mc*=.86+.25*s;c=mix(mc,uHor,smoothstep(h,-.03,y)*.62);}}
 o=vec4(tone(c),1);}`;
const PV=HD+`layout(location=0)in vec4 p;layout(location=1)in vec4 c;uniform mat4 VP;uniform float H;out vec4 v;void main(){gl_Position=VP*vec4(p.xyz,1);float z=gl_Position.w;gl_PointSize=clamp(p.w*H/z,1.,420.);v=vec4(c.rgb*smoothstep(.8,3.2,z),c.a);}`;
const PF=HD+`in vec4 v;out vec4 o;uniform float uTm;`+N3+`void main(){vec2 p=gl_PointCoord*2.-1.;float l=length(p);if(l>1.)discard;float g=pow(1.-l,2.4);if(v.a>1.5){p.y+=.15;float w=n3(vec3(p*2.2+vec2(0.,uTm*2.6),v.a*7.+uTm))-.5;p.x+=w*.75*(.6-p.y*.6);float h=(1.-p.y)*.5;float b=abs(p.x)/(.62*pow(max(h,.001),.55)*(1.-h*.55)+.02);float f=smoothstep(1.,.15,b)*smoothstep(0.,.25,h)*smoothstep(1.08,.55,h);o=vec4(mix(vec3(1.5,.32,.04),vec3(2.4,1.45,.5),f*f*(1.1-h*.6))*f*v.rgb,1);return;}if(v.a>.5){p=abs(p);g=.03/(p.x*p.y*14.+.03)*pow(1.-l,1.5)*.9+.8*exp(-l*l*40.);}o=vec4(v.rgb*g,1);}`;
const QV=HD+`out vec2 u;void main(){u=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;gl_Position=vec4(u*2.-1.,0,1);}`;
const BD=HD+`in vec2 u;out vec4 o;uniform sampler2D a;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0);float w=0.;for(int i=0;i<4;i++){vec2 d=vec2(i&1,i>>1)*2.-1.;vec3 s=clamp(texture(a,u+d*px).rgb,0.,12.);float k=th>0.?1./(1.+max(s.r,max(s.g,s.b))*.4):1.;c+=s*k;w+=k;}c/=w;if(th>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(th,th*2.4,l);}o=vec4(c,1);}`;
const BU=HD+`in vec2 u;out vec4 o;uniform sampler2D a;uniform vec2 px;void main(){vec3 c=texture(a,u).rgb*4.;for(int i=0;i<4;i++){vec2 d=vec2(i&1,i>>1)*2.-1.;c+=texture(a,u+d*px).rgb;}c+=2.*(texture(a,u+vec2(px.x,0.)).rgb+texture(a,u-vec2(px.x,0.)).rgb+texture(a,u+vec2(0.,px.y)).rgb+texture(a,u-vec2(0.,px.y)).rgb);o=vec4(c/16.,1);}`;
/* герой над справжнім відео: прозорий кадр, тіні на бруківці */
const OV=HD+`in vec2 u;out vec4 o;uniform sampler2D a;uniform float op;void main(){vec4 t=texture(a,u);vec3 c=t.rgb/max(t.a,.004);c*=.68;c=max(mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.05),0.);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(.4545));o=vec4(c*t.a,t.a)*op;}`;
const HV=HD+`uniform mat4 VP;uniform vec4 q;uniform vec2 r;out vec2 v;out vec3 w;void main(){v=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;w=vec3(q.x+v.x*r.x,q.y,q.z+v.y*r.y);gl_Position=VP*vec4(w,1);}`;
const HF=HD+`in vec2 v;in vec3 w;out vec4 o;uniform vec4 q;uniform mat4 uLV;uniform float sun;uniform highp sampler2DShadow uS;void main(){float l=length(v),f=0.;if(sun<.5)f=pow(max(0.,1.-l),1.6);else{vec3 c=(uLV*vec4(w,1)).xyz*.5+.5;if(c.x>.01&&c.y>.01&&c.x<.99&&c.y<.99){for(int i=0;i<16;i++){float a=float(i)*2.4;f+=1.-texture(uS,c+vec3(vec2(cos(a),sin(a))*sqrt((float(i)+.5)/16.)*.0035,-.003));}f/=16.;}f*=smoothstep(1.,.7,l);}o=vec4(0,0,0,f*q.w);}`;
const FN=HD+`in vec2 u;out vec4 o;uniform sampler2D a,b;uniform float T;uniform vec3 g;void main(){vec3 c=texture(a,u).rgb+texture(b,u).rgb*.16;c*=g;vec2 q=u-.5;c*=1.-dot(q,q)*.75;c*=.68;c=max(mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.07),0.);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(.4545));c=mix(c,c*c*(3.-2.*c),.22);c+=(fract(sin(dot(gl_FragCoord.xy+fract(T)*60.,vec2(12.99,78.23)))*43758.5)-.5)*.016;o=vec4(c,1);}`;
let hdr=null,rt={w:0};let gl,cv,P={},ST,fbo,dtex,SZ=2048,meshes=[],pts=[],pbuf,pvao;
const prog=(a,b)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,a],[gl.FRAGMENT_SHADER,b]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name.replace("[0]","")]=gl.getUniformLocation(p,a.name)}return{p,u}};
/* ---------- сітки ---------- */
const FS_=28;
E.mesh=(p,n,am,idx)=>{const v=gl.createVertexArray(),b=(d,l,s,t=gl.FLOAT,nr=false)=>{const q=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,q);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,t,nr,0,0)};
 gl.bindVertexArray(v);b(p instanceof Float32Array?p:new Float32Array(p),0,3);if(n instanceof Int8Array)b(n,1,3,gl.BYTE,true);else b(new Float32Array(n),1,3);b(new Float32Array(am),2,2);
 const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);const I=idx instanceof Uint16Array?idx:new Uint32Array(idx);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);
 const inst=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,inst);for(let i=0;i<7;i++){gl.enableVertexAttribArray(3+i);gl.vertexAttribPointer(3+i,4,gl.FLOAT,false,FS_*4,i*16);gl.vertexAttribDivisor(3+i,1)}
 gl.bindVertexArray(null);const m={v,inst,n:I.length,t:I instanceof Uint16Array?gl.UNSIGNED_SHORT:gl.UNSIGNED_INT,st:[],dy:[],ad:[]};meshes.push(m);return m};
E.model=b64=>{const s=atob(b64),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);const[nv,ni]=new Int32Array(u.buffer,0,2),q=new Int16Array(u.buffer,8,nv*3),p=new Float32Array(nv*3);for(let i=0;i<nv*3;i++)p[i]=q[i]/8000;let o=8+nv*6;const I=new Uint16Array(u.buffer.slice(o,o+ni*2));o+=ni*2;const n=new Int8Array(u.buffer.slice(o,o+nv*3));o+=nv*3;const a=new Float32Array(nv*2);for(let i=0;i<nv;i++){a[2*i]=u[o+2*i]/255;a[2*i+1]=u[o+2*i+1]}return E.mesh(p,n,a,I)};
/* поверхня f(u,v)->[x,y,z,ao?,mat?] */
E.grid=(f,nu,nv)=>{const p=[],n=[],a=[],I=[],e=1e-3;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,q=f(u,v),uu=u>1-e?-e:e,vv=v>1-e?-e:e,A=f(u+uu,v),B=f(u,v+vv);let k=crs([(A[0]-q[0])/uu,(A[1]-q[1])/uu,(A[2]-q[2])/uu],[(B[0]-q[0])/vv,(B[1]-q[1])/vv,(B[2]-q[2])/vv]);if(Math.hypot(...k)<1e-7)k=[0,v>.5?1:-1,0];n.push(...nrm(k));p.push(q[0],q[1],q[2]);a.push(q[3]??1,q[4]??0);if(i<nu&&j<nv){const s=j*(nu+1)+i;I.push(s,s+1,s+nu+2,s,s+nu+2,s+nu+1)}}return E.mesh(p,n,a,I)};
E.lathe=(pr,seg,fn)=>E.grid((u,v)=>{const x=v*(pr.length-1),i=Math.min(pr.length-2,Math.max(0,Math.floor(x))),t=x-i,r=pr[i][0]+(pr[i+1][0]-pr[i][0])*t,y=pr[i][1]+(pr[i+1][1]-pr[i][1])*t,a=u*TAU,k=fn?fn(a,y):1;return[Math.sin(a)*r*k,y,Math.cos(a)*r*k]},seg,(pr.length-1));
E.flat=(tris)=>{const p=[],n=[],a=[],I=[];for(const t of tris){const s=p.length/3,N=nrm(crs([t[1][0]-t[0][0],t[1][1]-t[0][1],t[1][2]-t[0][2]],[t[2][0]-t[0][0],t[2][1]-t[0][1],t[2][2]-t[0][2]]));for(const q of t){p.push(...q);n.push(...N);a.push(1,0)}for(let i=2;i<t.length;i++)I.push(s,s+i-1,s+i)}return E.mesh(p,n,a,I)};
E.box=()=>{const f=[];for(let x=0;x<3;x++)for(const s of[-.5,.5]){const y=(x+1)%3,z=(x+2)%3,q=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(([a,b])=>{const v=[0,0,0];v[x]=s;v[y]=a;v[z]=b;return v});if(s<0)q.reverse();f.push(q)}return E.flat(f)};
/* ---------- черга малювання ---------- */
const Z4=[0,0,0,0];const rec=(M,c,g,k,w,hd,hr)=>{const h=hr||Z4;return[...M,c[0],c[1],c[2],g,k,w,hd?hd[0]:0,hd?hd[1]:0,h[0],h[1],h[2],h[3]]};
E.put=(m,M,c=[.9,.88,.84],k=0,g=0,w=0,hd,hr)=>{m.dy.push(...rec(M,c,g,k,w,hd,hr))};
E.fix=(m,M,c=[.9,.88,.84],k=0,g=0,w=0,hd,hr)=>{m.st.push(...rec(M,c,g,k,w,hd,hr))};
E.add=(m,M,c,k,g=1)=>{m.ad.push(...rec(M,c,g,k,0))};
E.spark=(x,y,z,s,r,g,b,star=0)=>{pts.push(x,y,z,s,r,g,b,star)};
E.clear=()=>{for(const m of meshes)m.st=[]};
E.init=c=>{cv=c;gl=c.getContext("webgl2",{antialias:false,alpha:true,powerPreference:"high-performance"});if(!gl)return false;
 hdr=!!(gl.getExtension("EXT_color_buffer_float")||gl.getExtension("EXT_color_buffer_half_float"));
 const lin=q=>hdr?q.replace(/vec3 tone\(vec3 c\)\{[^}]*\}/,"vec3 tone(vec3 c){return c;}"):q;P.m=prog(VS,lin(FS));P.s=prog(SV,SF);P.k=prog(KV,lin(KF));E.hooks&&E.hooks.init(gl,prog,HD,lin(FS),SF);P.p=prog(PV,PF);P.h=prog(HV,HF);if(hdr){P.d=prog(QV,BD);P.u=prog(QV,BU);P.f=prog(QV,FN);P.o=prog(QV,OV)}
 if(Math.min(screen.width,screen.height)<500)SZ=1536;dtex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,dtex);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SZ,SZ);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]])gl.texParameteri(gl.TEXTURE_2D,a,b);
 fbo=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,dtex,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 pvao=gl.createVertexArray();gl.bindVertexArray(pvao);pbuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,pbuf);for(let i=0;i<2;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,32,i*16)}gl.bindVertexArray(null);E.empty=gl.createVertexArray();
 E.ord=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D_ARRAY,E.ord);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,10,gl.RGBA8,512,512,3);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 E.txt=gl.createTexture();const one=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([12,20,48,255]));for(const a of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,a,gl.LINEAR);for(const a of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,a,gl.CLAMP_TO_EDGE);return t};E.pic={po:one(),vd:one(),lt:one()};return E.ok=true};
E.setOrder=(i,img)=>{gl.bindTexture(gl.TEXTURE_2D_ARRAY,E.ord);gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,i,512,512,1,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.generateMipmap(gl.TEXTURE_2D_ARRAY)};
E.setText=c=>{gl.bindTexture(gl.TEXTURE_2D,E.txt);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)};
E.setPic=(k,i)=>{gl.bindTexture(gl.TEXTURE_2D,E.pic[k]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i)};
const sky=(p,s)=>{const u=p.u;gl.uniform3fv(u.uTop,s.top);gl.uniform3fv(u.uMid,s.mid);gl.uniform3fv(u.uHor,s.hor);gl.uniform3fv(u.uSD,s.sd);gl.uniform3fv(u.uSC,s.sc)};
const tex=(w,h)=>{const t=gl.createTexture(),f=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA16F,w,h);for(const a of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,a,gl.LINEAR);for(const a of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,a,gl.CLAMP_TO_EDGE);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h}};
const targets=(w,h)=>{if(rt.w==w&&rt.h==h)return;if(rt.w){gl.deleteFramebuffer(rt.ms);gl.deleteRenderbuffer(rt.c);gl.deleteRenderbuffer(rt.d);for(const q of[rt.m,...rt.b]){gl.deleteTexture(q.t);gl.deleteFramebuffer(q.f)}}const n=Math.min(4,gl.getParameter(gl.MAX_SAMPLES));rt={w,h,c:gl.createRenderbuffer(),d:gl.createRenderbuffer()};gl.bindRenderbuffer(gl.RENDERBUFFER,rt.c);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,n,gl.RGBA16F,w,h);gl.bindRenderbuffer(gl.RENDERBUFFER,rt.d);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,n,gl.DEPTH_COMPONENT24,w,h);rt.ms=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,rt.ms);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,rt.c);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rt.d);rt.m=tex(w,h);rt.b=[];for(let i=0,a=w,b=h;i<5;i++){a=Math.max(2,a>>1);b=Math.max(2,b>>1);rt.b.push(tex(a,b))}};
const post=(w,h,T,g)=>{gl.bindFramebuffer(gl.READ_FRAMEBUFFER,rt.ms);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,rt.m.f);gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT,gl.NEAREST);gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.bindVertexArray(E.empty);gl.activeTexture(gl.TEXTURE0);const q=(p,s,d)=>{gl.useProgram(p.p);gl.bindFramebuffer(gl.FRAMEBUFFER,d?d.f:null);gl.viewport(0,0,d?d.w:w,d?d.h:h);gl.bindTexture(gl.TEXTURE_2D,s.t);gl.uniform2f(p.u.px,(d&&d.w<s.w?.5:1)/s.w,(d&&d.w<s.w?.5:1)/s.h)};
 let s=rt.m;rt.b.forEach((d,i)=>{q(P.d,s,d);gl.uniform1f(P.d.u.th,i?0:1.05);gl.drawArrays(gl.TRIANGLES,0,3);s=d});gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);for(let i=4;i>0;i--){q(P.u,rt.b[i],rt.b[i-1]);gl.drawArrays(gl.TRIANGLES,0,3)}gl.disable(gl.BLEND);
 q(P.f,rt.m,null);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,rt.b[0].t);gl.uniform1i(P.f.u.a,0);gl.uniform1i(P.f.u.b,1);gl.uniform1f(P.f.u.T,T);gl.uniform3fv(P.f.u.g,g||[1,1,1]);gl.drawArrays(gl.TRIANGLES,0,3);gl.activeTexture(gl.TEXTURE0);gl.enable(gl.DEPTH_TEST)};
const done=()=>{gl.bindVertexArray(null);pts=[];E.hooks&&E.hooks.end();for(const m of meshes){m.dy=[];m.ad=[]}};
const over=(w,h,cam)=>{if(hdr){gl.bindFramebuffer(gl.READ_FRAMEBUFFER,rt.ms);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,rt.m.f);gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT,gl.NEAREST);gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.bindVertexArray(E.empty);gl.useProgram(P.o.p);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);if(cam.cut){gl.enable(gl.SCISSOR_TEST);gl.scissor(...cam.cut)}gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,rt.m.t);gl.uniform1i(P.o.u.a,0);gl.uniform1f(P.o.u.op,cam.op??1);gl.drawArrays(gl.TRIANGLES,0,3);gl.disable(gl.SCISSOR_TEST);gl.enable(gl.DEPTH_TEST)}else cv.style.opacity=cam.op??1;done()};
/* порожній прозорий кадр */
E.wipe=()=>{gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);done()};
E.walk=[0,0,0,0];
/* s: небо й світло; cam:{e,t,f}; focus: центр тіней; lights:[[x,y,z,сила,[r,g,b]]] */
E.draw=(s,cam,focus,lights,T,center)=>{const w=cv.width,h=cv.height,asp=w/h,fov=cam.f*(asp<1?1.22:1),V=look(cam.e,cam.t,[0,1,0]),ov=cam.P,PR=ov||persp(fov,asp,.15,420),VP=mul(PR,V);E.VP=VP;s.sd=nrm(s.sun);
 for(const m of meshes){const q=m.st.length+m.dy.length;m.c=q/FS_;m.ac=m.ad.length/FS_;if(m.c+m.ac){gl.bindBuffer(gl.ARRAY_BUFFER,m.inst);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(m.st.concat(m.dy,m.ad)),gl.DYNAMIC_DRAW)}}
 const R=s.sr||17,LV=mul(ortho(R,1,110),look([focus[0]+s.sd[0]*50,focus[1]+s.sd[1]*50,focus[2]+s.sd[2]*50],focus,[0,1,.01]));
 gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,SZ,SZ);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.6,3);gl.useProgram(P.s.p);gl.uniformMatrix4fv(P.s.u.VP,false,LV);gl.uniform1f(P.s.u.T,T);gl.uniform4fv(P.s.u.uWk,E.walk);
 for(const m of meshes)if(m.c&&!m.ns){gl.bindVertexArray(m.v);gl.drawElementsInstanced(gl.TRIANGLES,m.n,m.t,0,m.c)}
 E.hooks&&E.hooks.shadow(gl,LV,T);
 gl.disable(gl.POLYGON_OFFSET_FILL);if(hdr){targets(w,h);gl.bindFramebuffer(gl.FRAMEBUFFER,rt.ms)}else gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);gl.colorMask(true,true,true,true);if(ov){gl.clearColor(0,0,0,0);gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);
  const p=P.h,u=p.u;gl.useProgram(p.p);gl.uniformMatrix4fv(u.VP,false,VP);gl.uniformMatrix4fv(u.uLV,false,LV);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,dtex);gl.uniform1i(u.uS,0);gl.bindVertexArray(E.empty);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);for(const b of cam.sh||[]){gl.uniform4f(u.q,b.x,b.y,b.z,b.a);gl.uniform2f(u.r,b.rx,b.rz);gl.uniform1f(u.sun,b.sun?1:0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}gl.depthMask(true);gl.disable(gl.BLEND)}else gl.clear(gl.DEPTH_BUFFER_BIT);
 const setm=PG=>{const u=PG.u;gl.useProgram(PG.p);sky(PG,s);gl.uniformMatrix4fv(u.VP,false,VP);gl.uniformMatrix4fv(u.uLV,false,LV);gl.uniform1f(u.T,T);gl.uniform1f(u.uFog,s.fog);gl.uniform1f(u.uSh,SZ);gl.uniform4fv(u.uWk,E.walk);gl.uniform3fv(u.uE,cam.e);gl.uniform3fv(u.uAm,s.am);gl.uniform3fv(u.uGr,s.gr);gl.uniform3fv(u.uC,center||[0,0,0]);
 const lp=new Float32Array(24),lc=new Float32Array(18);lights.slice(0,6).forEach((l,i)=>{lp.set(l.slice(0,4),i*4);lc.set(l[4]||[1,.55,.2],i*3)});gl.uniform4fv(u.uP,lp);gl.uniform3fv(u.uPc,lc);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,dtex);gl.uniform1i(u.uS,0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,E.txt);gl.uniform1i(u.uTx,1);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D_ARRAY,E.ord);gl.uniform1i(u.uO,2);["po","vd","lt"].forEach((k,i)=>{gl.activeTexture(gl.TEXTURE3+i);gl.bindTexture(gl.TEXTURE_2D,E.pic[k]);gl.uniform1i(u[["uPo","uVd","uLt"][i]],3+i)});gl.activeTexture(gl.TEXTURE0);
 };setm(P.m);
 for(const m of meshes)if(m.c){gl.bindVertexArray(m.v);gl.drawElementsInstanced(gl.TRIANGLES,m.n,m.t,0,m.c)}
 const ty=ov?1/PR[5]:Math.tan(fov/2);E.hooks&&E.hooks.main(gl,setm,cam,h,ty);if(ov){over(w,h,cam);return}gl.useProgram(P.k.p);sky(P.k,s);const k=P.k.u;gl.uniformMatrix3fv(k.uB,false,[V[0],V[4],V[8],V[1],V[5],V[9],V[2],V[6],V[10]]);gl.uniform2f(k.uF,ty*asp,ty);gl.uniform1f(k.T,T);gl.uniform1f(k.uStar,s.star||0);gl.uniform1f(k.uCl,s.cl||0);gl.uniform1f(k.uMt,s.mt||0);gl.uniform3fv(k.uMc,s.mc||[0,0,0]);gl.uniform3fv(k.uMoon,s.moon||[0,-1,0]);gl.depthFunc(gl.LEQUAL);gl.bindVertexArray(E.empty);gl.drawArrays(gl.TRIANGLE_STRIP,0,3);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);gl.useProgram(P.m.p);
 for(const m of meshes)if(m.ac){gl.bindVertexArray(m.v);gl.bindBuffer(gl.ARRAY_BUFFER,m.inst);const o=m.c*FS_*4;for(let i=0;i<7;i++)gl.vertexAttribPointer(3+i,4,gl.FLOAT,false,FS_*4,o+i*16);gl.drawElementsInstanced(gl.TRIANGLES,m.n,m.t,0,m.ac);for(let i=0;i<7;i++)gl.vertexAttribPointer(3+i,4,gl.FLOAT,false,FS_*4,i*16)}
 if(pts.length){gl.useProgram(P.p.p);gl.uniformMatrix4fv(P.p.u.VP,false,VP);gl.uniform1f(P.p.u.H,h/ty/2);gl.uniform1f(P.p.u.uTm,T);gl.bindVertexArray(pvao);gl.bindBuffer(gl.ARRAY_BUFFER,pbuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(pts),gl.DYNAMIC_DRAW);gl.drawArrays(gl.POINTS,0,pts.length/8)}
 gl.depthMask(true);if(hdr)post(w,h,T,s.gr2);gl.bindVertexArray(null);pts=[];E.hooks&&E.hooks.end();for(const m of meshes){m.dy=[];m.ad=[]}};
/* точка світу -> частки екрана [x,y,глибина] */
E.proj=(x,y,z)=>{const v=E.VP,w=v[3]*x+v[7]*y+v[11]*z+v[15];return[((v[0]*x+v[4]*y+v[8]*z+v[12])/w+1)/2,(1-(v[1]*x+v[5]*y+v[9]*z+v[13])/w)/2,w]};
})();
