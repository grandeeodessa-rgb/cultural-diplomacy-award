/* Живі люди: скелет із 25 кісток, хода за біомеханікою людини, подих, погляд, моргання, мова, волосся прядями.
   Тіла й обличчя створено з відкритої бібліотеки MakeHuman (CC0). */
(function(){"use strict";
const E=ENG,NB=25,PI=Math.PI,PAR=[-1,0,1,2,3,4,4,4,4,4,2,10,11,12,2,14,15,16,0,18,19,0,21,22,2];
const B={pel:0,spi:1,che:2,nec:3,hea:4,jaw:5,lidL:6,lidR:7,eyeL:8,eyeR:9,shL:10,uaL:11,laL:12,haL:13,shR:14,uaR:15,laR:16,haR:17,ulL:18,llL:19,ftL:20,ulR:21,llR:22,ftR:23,cap:24};
const P=E.P={},U8=async s=>{const a=atob(s),u=new Uint8Array(a.length);for(let i=0;i<a.length;i++)u[i]=a.charCodeAt(i);return await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()};
const gau=(x,c,w)=>{let d=((x-c+.5)%1+1)%1-.5;return Math.exp(-(d*d)/(w*w))};
const wob=(t,s)=>Math.sin(t*1.0+s)*.5+Math.sin(t*1.73+s*2.1)*.3+Math.sin(t*.61+s*3.7)*.45;
/* ---------- тіло на відеокарті ---------- */
E.person=async(k,tex)=>{const gl=E.gl,D=window.PPL[k],b=await U8(D.b);D.b=null;const[nv,ni,nh]=new Int32Array(b,0,3);let o=12;const pos=new Int16Array(b,o,nv*3);o+=nv*6;const nr=new Int8Array(b,o,nv*3);o+=nv*3;const ao=new Uint8Array(b,o,nv);o+=nv;const mt=new Uint8Array(b,o,nv);o+=nv;const uv=new Uint16Array(b.slice(o,o+nv*4));o+=nv*4;const bi=new Uint8Array(b,o,nv*4);o+=nv*4;const bw=new Uint8Array(b,o,nv*4);o+=nv*4;o+=(4-(o-12)%4)%4;const ix=new Uint32Array(b.slice(o,o+ni*4));o+=ni*4;
 const V=(d,l,n,t,nrm)=>{const q=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,q);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,t,nrm,0,0)};
 const p={k,j:D.j,skin:D.s,hair:D.h,e:D.e,n:ni};p.v=gl.createVertexArray();gl.bindVertexArray(p.v);const p4=new Int16Array(nv*4),n4=new Int8Array(nv*4),am=new Uint8Array(nv*4);for(let i=0;i<nv;i++){for(let q=0;q<3;q++){p4[i*4+q]=pos[i*3+q];n4[i*4+q]=nr[i*3+q]}am[i*4]=ao[i];am[i*4+1]=mt[i]}
 V(p4,0,4,gl.SHORT,false);V(n4,1,4,gl.BYTE,true);V(am,2,4,gl.UNSIGNED_BYTE,false);V(uv,3,2,gl.UNSIGNED_SHORT,true);{const q=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,q);gl.bufferData(gl.ARRAY_BUFFER,bi,gl.STATIC_DRAW);gl.enableVertexAttribArray(4);gl.vertexAttribIPointer(4,4,gl.UNSIGNED_BYTE,0,0)}V(bw,5,4,gl.UNSIGNED_BYTE,true);
 {const q=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,q);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW)}
 /* волосся: кожна прядь — стрічка, обернена до камери; порядок перемішано, щоб здалеку малювати частину */
 const G=[];let tv=0,ti=0;for(let g=0;g<nh;g++){const[n,K,w,kd]=new Int32Array(b.slice(o,o+16));o+=16;const a=new Int16Array(b.slice(o,o+n*K*6));o+=n*K*6;o+=(4-(n*K*6)%4)%4;G.push({n,K,w:w/1e6,kd,a});tv+=n*K*2;ti+=n*(K-1)*6}
 const hp=new Int16Array(tv*4),ht=new Int8Array(tv*4),hs=new Float32Array(tv*4),S=[];let v=0;G.forEach((g,gi)=>{for(let i=0;i<g.n;i++){const sd=Math.abs(Math.sin(i*12.9898+gi*7.3)*43758.5)%1;S.push([(i+.5)/g.n*(g.kd>1?.35:1),v,g.K]);for(let q=0;q<g.K;q++){const c=(i*g.K+q)*3,c0=(i*g.K+Math.max(0,q-1))*3,c1=(i*g.K+Math.min(g.K-1,q+1))*3,A=g.a;let x=A[c1]-A[c0],y=A[c1+1]-A[c0+1],z=A[c1+2]-A[c0+2];const l=Math.hypot(x,y,z)||1,t=q/(g.K-1);for(const s of[-1,1]){hp[v*4]=A[c];hp[v*4+1]=A[c+1];hp[v*4+2]=A[c+2];hp[v*4+3]=g.kd;ht[v*4]=x/l*127;ht[v*4+1]=y/l*127;ht[v*4+2]=z/l*127;hs[v*4]=s*g.w*(1-.62*t*t)*.5;hs[v*4+1]=t;hs[v*4+2]=sd;hs[v*4+3]=0;v++}}}});
 S.sort((a,b)=>a[0]-b[0]);const hi=new Uint32Array(ti);let c=0;for(const[,s,K]of S)for(let q=0;q<K-1;q++){const a=s+q*2;hi[c++]=a;hi[c++]=a+1;hi[c++]=a+3;hi[c++]=a;hi[c++]=a+3;hi[c++]=a+2}
 p.h=gl.createVertexArray();gl.bindVertexArray(p.h);V(hp,0,4,gl.SHORT,false);V(ht,1,4,gl.BYTE,true);V(hs,2,4,gl.FLOAT,false);{const q=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,q);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,hi,gl.STATIC_DRAW)}p.hn=ti;gl.bindVertexArray(null);
 p.t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,p.t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tex);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const an=gl.getExtension("EXT_texture_filter_anisotropic");if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 P[k]=p;window.PPL[k]=null;return p};
/* ---------- рух: повороти кісток навколо осей тіла ---------- */
const R=new Float32Array(NB*3),X=new Float32Array(NB*12);
const pal=(p,root)=>{for(let i=0;i<NB;i++){const a=R[i*3],b=R[i*3+1],c=R[i*3+2],sa=Math.sin(a),ca=Math.cos(a),sb=Math.sin(b),cb=Math.cos(b),sc=Math.sin(c),cc=Math.cos(c);
  /* Ry*Rx*Rz */const m=[cb*cc+sb*sa*sc,-cb*sc+sb*sa*cc,sb*ca,ca*sc,ca*cc,-sa,-sb*cc+cb*sa*sc,sb*sc+cb*sa*cc,cb*ca],j=p.j[i],t=[j[0]-(m[0]*j[0]+m[1]*j[1]+m[2]*j[2]),j[1]-(m[3]*j[0]+m[4]*j[1]+m[5]*j[2]),j[2]-(m[6]*j[0]+m[7]*j[1]+m[8]*j[2])];if(!i){t[0]+=root[0];t[1]+=root[1];t[2]+=root[2]}
  const o=i*12,q=PAR[i]*12;if(q<0){for(let r=0;r<3;r++){X[o+r*4]=m[r*3];X[o+r*4+1]=m[r*3+1];X[o+r*4+2]=m[r*3+2];X[o+r*4+3]=t[r]}}else for(let r=0;r<3;r++){const A=X[q+r*4],B_=X[q+r*4+1],C=X[q+r*4+2],T=X[q+r*4+3];X[o+r*4]=A*m[0]+B_*m[3]+C*m[6];X[o+r*4+1]=A*m[1]+B_*m[4]+C*m[7];X[o+r*4+2]=A*m[2]+B_*m[5]+C*m[8];X[o+r*4+3]=A*t[0]+B_*t[1]+C*t[2]+T}}return new Float32Array(X)};
const add=(b,x,y=0,z=0)=>{const i=B[b]*3;R[i]+=x;R[i+1]+=y;R[i+2]+=z};
/* o: {t,id,yaw,pit,talk,ph,amp,fly,play} */
E.anim=(p,o)=>{R.fill(0);const t=o.t,s=o.id*2.37,am=o.amp||0,fl=o.fly||0,tk=o.talk||0,idl=(1-am)*(1-fl);let ro=[0,0,0];
 /* подих і перенесення ваги */
 const br=Math.sin(t*1.45+s),sw=Math.sin(t*.37+s)*.6+Math.sin(t*.23+s*1.7)*.5;add("che",-.014*br*(1-am*.5),0,0);add("shL",0,0,.012*br);add("shR",0,0,-.012*br);
 ro[0]+=.017*sw*idl;ro[1]-=.0025*sw*sw*idl;add("pel",0,.03*wob(t*.31,s)*idl,.022*sw*idl);add("spi",0,-.02*wob(t*.31,s)*idl,-.026*sw*idl);add("che",.012*wob(t*.4,s+1)*idl,.03*wob(t*.27,s+4)*idl,-.008*sw*idl);
 for(const[q,g]of[["L",1],["R",-1]]){add("ul"+q,0,0,-.022*sw*idl-0);add("ft"+q,0,0,.0*g)}
 /* голова й погляд: дрібні живі рухи, стрибки очей, моргання */
 const yw=o.yaw||0,pt=o.pit||0,sk=Math.floor(t*.62+s*3.1),h=i=>{const v=Math.sin(i*127.1+s*311.7)*43758.5;return v-Math.floor(v)};let ex=(h(sk)-.5)*.16,ey=(h(sk+50)-.5)*.07;
 add("nec",pt*.35+.016*wob(t*.7,s+2),yw*.36+.022*wob(t*.43,s+5),.014*wob(t*.51,s+8));add("hea",pt*.55+.022*wob(t*.83,s+3)+tk*.035*wob(t*3.1,s),yw*.54+.03*wob(t*.52,s+6)+tk*.05*wob(t*2.2,s+1),.026*wob(t*.38,s+9)+tk*.025*wob(t*1.9,s+4));
 for(const q of["L","R"])add("eye"+q,ey+pt*.1,ex+yw*.12);
 const bt=(t*.29+s*.77)%1*3.45,bl=Math.max(0,1-Math.abs(bt-.09)/.085),b2=h(Math.floor(t*.29+s*.77))>.7?Math.max(0,1-Math.abs(bt-.36)/.08):0,lid=Math.max(bl,b2);for(const q of["L","R"])add("lid"+q,.62*Math.min(1,lid*1.5)+ey*.5+.03);
 if(tk){const m=Math.max(0,.5+.5*Math.sin(t*13.7+s))*(.55+.45*Math.sin(t*5.3+s*2))*(.7+.3*Math.sin(t*23.));add("jaw",.105*tk*Math.max(0,m)+.012)}
 /* руки */
 const w=wob(t*.55,s+11),w2=wob(t*.47,s+13);add("uaR",-.03*w-tk*.10*Math.max(-.3,wob(t*1.7,s)),.02*w2,.025*w2+tk*.05*wob(t*1.3,s+2));add("laR",-.035*w2-tk*.13*wob(t*1.9,s+3),tk*.10*wob(t*1.4,s+5),.02*w);add("haR",.04*w-tk*.12*wob(t*2.3,s+7),0,.05*w2+tk*.08*wob(t*2.1,s));
 add("uaL",-.02*w2-tk*.05*wob(t*1.5,s+9),.015*w,-.02*w);add("laL",-.03*w-tk*.06*wob(t*1.6,s+6),.02*w2,0);add("haL",.04*w2,0,.03*w);
 if(o.play){add("laR",.10*Math.sin(t*3.1),.16*Math.sin(t*3.1),0);add("haR",.22*Math.sin(t*6.2+.6),.10*Math.sin(t*3.1),0);add("hea",.06,.0,.10*Math.sin(t*.8))}
 /* хода: криві кутів таза, коліна й стопи людини протягом кроку */
 if(am>.01){const c=((o.ph/(2*PI))%1+1)%1,W=2*PI;ro[1]+=(-.020*Math.cos(2*W*c)-.018)*am;ro[0]+=.018*Math.sin(W*(c+.06))*am;add("pel",.035*am,-.10*Math.cos(W*c)*am,.035*Math.sin(W*c)*am);add("spi",.02*am,.09*Math.cos(W*c)*am,-.03*Math.sin(W*c)*am);add("che",.02*am,.11*Math.cos(W*c)*am,-.02*Math.sin(W*c)*am);add("nec",-.03*am,-.05*Math.cos(W*c)*am);add("hea",-.035*am+.012*Math.cos(2*W*c)*am,-.05*Math.cos(W*c)*am);
  for(const[q,f0]of[["L",0],["R",.5]]){const f=(c+f0)%1,hip=.15+.46*Math.cos(W*(f+.02))-.05*Math.cos(2*W*f),kn=.07+.30*gau(f,.14,.10)+1.12*gau(f,.735,.125),an=.40*gau(f,.63,.085)-.20*gau(f,.42,.17)-.20*gau(f,.985,.07)+.12*gau(f,.08,.05);add("ul"+q,-hip*am);add("ll"+q,kn*am);add("ft"+q,an*am)}
  add("shL",0,.05*Math.cos(W*c)*am);add("uaL",(.44*Math.cos(W*(c+.03))-.02)*am,0,.03*am);add("laL",(-.34+.20*Math.cos(W*(c+.03)))*am);add("haL",-.08*am*Math.cos(W*c));add("uaR",(-.12*Math.cos(W*c)+.05)*am);add("laR",(-.05*Math.cos(W*c))*am);add("haR",.10*Math.cos(W*c+.6)*am);
  add("cap",(.34+.05*Math.sin(2*W*c+.8))*am+.02,0,.04*Math.sin(W*c)*am)}
 if(fl){const f=(b,x,y=0,z=0)=>add(b,x*fl,y*fl,z*fl);f("ulL",.22+.07*Math.sin(t*2.3));f("ulR",.10+.07*Math.sin(t*2.3+2));f("llL",.30+.10*Math.sin(t*2.3+.8));f("llR",.52+.1*Math.sin(t*2.3+2.8));f("ftL",.75);f("ftR",.75);f("nec",-.30);f("hea",-.42);f("uaL",.55+.08*Math.sin(t*1.9),0,.35);f("laL",-.25);f("uaR",-.95+.05*Math.sin(t*1.7));f("laR",.35);f("cap",.55+.07*Math.sin(t*6),0,.05*Math.sin(t*4.1));f("che",-.12)}
 /* ліхтар перед собою */
 if(o.tuck){add("uaR",0,0,.10*o.tuck);add("laR",0,1.15*o.tuck,0)}
 /* уклін: рука до серця */
 if(o.bow){const q=o.bow,f=(b,x,y=0,z=0)=>add(b,x*q,y*q,z*q);f("spi",.20);f("che",.16);f("nec",.10);f("hea",.12);f("uaL",-.30,0,-.04);f("laL",-1.75,-1.05,0);f("haL",0,0,0)}
 /* точна постава стоп: кожна стопа стоїть на своєму місці (бруківка, сходинка), коліна згинаються самі */
 if(o.ik){const K=o.ik;ro=[K.root[0],K.root[1],K.root[2]];for(const b of["pel","ulL","llL","ftL","ulR","llR","ftR"]){const i=B[b]*3;R[i]=R[i+1]=R[i+2]=0}
  const legs=[["L",18],["R",20+1]].map(([q,n],i)=>{const h=p.j[n],k=p.j[n+1],a=p.j[n+2],l1=Math.hypot(k[1]-h[1],k[2]-h[2]),l2=Math.hypot(a[1]-k[1],a[2]-k[2]);return{q,h,k,a,l1,l2,f:K.f[i],t1:Math.atan2(k[2]-h[2],h[1]-k[1]),t2:Math.atan2(a[2]-k[2],k[1]-a[1])}});
  for(const g of legs){const dz=g.f.z+g.a[2]*.4-g.h[2]-ro[2],m=(g.l1+g.l2)*.996,top=g.f.y+g.a[1]+Math.sqrt(Math.max(.05,m*m-dz*dz));if(!g.f.up)ro[1]=Math.min(ro[1],top-g.h[1])}
  for(const g of legs){const ty=g.f.y+g.a[1]-g.h[1]-ro[1],tz=g.f.z+g.a[2]*.4-g.h[2]-ro[2],tx=g.f.x-g.h[0]-ro[0],D=Math.min((g.l1+g.l2)*.998,Math.max(.2,Math.hypot(ty,tz))),th=Math.atan2(tz,-ty),c=(x)=>Math.acos(Math.max(-1,Math.min(1,x))),A=c((g.l1*g.l1+D*D-g.l2*g.l2)/(2*g.l1*D)),C=c((g.l2*g.l2+D*D-g.l1*g.l1)/(2*g.l2*D)),a1=g.t1-(th+A),a2=g.t2-(th-C)-a1,z=Math.atan2(tx,Math.max(.3,-ty));add("ul"+g.q,a1,0,z);add("ll"+g.q,a2);add("ft"+g.q,(g.f.p||0)-a1-a2,0,-z)}}
 return pal(p,ro)};
/* ---------- малювання ---------- */
const SK=`uniform vec4 uB[75];uniform mat4 M;uniform float T;uniform vec4 uWv;
vec3 xf(vec3 p,ivec4 b,vec4 w){vec4 q=vec4(p,1);vec4 a=uB[b.x*3]*w.x+uB[b.y*3]*w.y+uB[b.z*3]*w.z+uB[b.w*3]*w.w,c=uB[b.x*3+1]*w.x+uB[b.y*3+1]*w.y+uB[b.z*3+1]*w.z+uB[b.w*3+1]*w.w,d=uB[b.x*3+2]*w.x+uB[b.y*3+2]*w.y+uB[b.z*3+2]*w.z+uB[b.w*3+2]*w.w;return vec3(dot(a,q),dot(c,q),dot(d,q));}
vec3 xn(vec3 n,ivec4 b,vec4 w){vec4 q=vec4(n,0);vec4 a=uB[b.x*3]*w.x+uB[b.y*3]*w.y+uB[b.z*3]*w.z+uB[b.w*3]*w.w,c=uB[b.x*3+1]*w.x+uB[b.y*3+1]*w.y+uB[b.z*3+1]*w.z+uB[b.w*3+1]*w.w,d=uB[b.x*3+2]*w.x+uB[b.y*3+2]*w.y+uB[b.z*3+2]*w.z+uB[b.w*3+2]*w.w;return vec3(dot(a,q),dot(c,q),dot(d,q));}
vec3 cloth(vec3 p,float m,ivec4 b,vec4 w){float c=0.;if(b.x==24)c+=w.x;if(b.y==24)c+=w.y;if(b.z==24)c+=w.z;if(b.w==24)c+=w.w;float f=0.;if(m==2.||m==3.||m==1.)f=smoothstep(.95,.1,p.y)*uWv.y;p.z+=(sin(T*4.3+p.y*8.+p.x*9.)*.022+sin(T*2.7+p.x*14.)*.014)*(c*(.25+uWv.x*1.6));p.x+=sin(T*3.1+p.y*6.)*.012*c*(.3+uWv.x);p.xz+=vec2(sin(T*1.3+p.y*4.+uWv.z),sin(T*1.7+p.y*5.+p.x*6.+uWv.z))*.007*f;return p;}
`;
E.folk=[];E.man=q=>E.folk.push(q);
E.hooks={init(gl,prog,HD,FS,SF){E.gl=gl;const A=`layout(location=0)in vec4 p;layout(location=1)in vec4 n;layout(location=2)in vec4 am;layout(location=3)in vec2 uv;layout(location=4)in uvec4 bi;layout(location=5)in vec4 bw;uniform mat4 VP;`;
 const VS=HD+A+SK+`uniform vec4 uCo,uK2;uniform vec4 uHr;out vec3 vN,vW,vL,vO,vZ;out vec4 vC,vH;out float vA;flat out float vM,vK,vP;out vec2 vU;
void main(){vec3 q=p.xyz/8000.;vO=q;vec3 s=cloth(xf(q,ivec4(bi),bw),am.y,ivec4(bi),bw);vec4 w=M*vec4(s,1);vW=w.xyz;vL=q;vN=normalize(mat3(M)*xn(n.xyz,ivec4(bi),bw));vZ=vec3(0);vC=uCo;vH=uHr;vA=am.x/255.;vM=am.y;vP=0.;vK=13.;vU=uv.x>.999?vec2(-1.):uv*65535./65000.;gl_Position=VP*w;}`;
 let F=FS.replace("out vec4 o;","in vec2 vU;out vec4 o;uniform sampler2D uSk;uniform vec3 uSn;");
 F=F.replace('(skin?.5:.3)*ao','(skin?.10:.14)*ao');
 const cut=(a,b,x)=>{const i=F.indexOf(a),j=F.indexOf(b,i);if(i<0||j<0)throw Error("cut "+a);F=F.slice(0,i)+x+F.slice(j)};
 cut("else if(m==0.){skin=true;","else if(m==4.){hairk",`else if(m==0.){skin=true;sp=.30;rough=.62;if(vU.x>=0.){vec4 t=texture(uSk,vU);c=pow(t.rgb,vec3(2.2))*vec3(.93,1.01,1.10);vec3 dx=dFdx(vW),dy=dFdy(vW);float hx=dFdx(t.a),hy=dFdy(t.a);vec3 r1=cross(dy,N),r2=cross(N,dx);float dt=dot(dx,r1);vec3 gr=sign(dt)*(hx*r1+hy*r2);N=normalize(abs(dt)*N-gr*.0017);sp*=.6+.8*t.a;}else{c=uSn*vec3(.93,1.01,1.10)*(.93+.10*n3(O*30.))*(.95+.1*n3(O*170.));c=mix(c,c*vec3(1.08,.86,.82),smoothstep(.55,.9,n3(O*14.))*.5);N=normalize(N+(vec3(n3(O*260.),n3(O*260.+5.),n3(O*260.+9.))-.5)*.10);}}
 else if(m==7.){c=pow(texture(uSk,vU).rgb,vec3(2.2))*.92;eye=1.;}
 `);
 P.b=prog(VS,F);P.s=prog(HD+A+SK+`void main(){vec3 q=p.xyz/8000.;gl_Position=VP*M*vec4(cloth(xf(q,ivec4(bi),bw),am.y,ivec4(bi),bw),1);}`,SF);
 const nz=F.slice(F.indexOf("float h3("),F.indexOf("uniform vec3 uE,uAm"));
 P.h=prog(HD+`layout(location=0)in vec4 p;layout(location=1)in vec4 n;layout(location=2)in vec4 q;uniform mat4 VP;`+SK+`uniform vec3 uE,uHc;uniform float uPx,uFt;out vec3 vN,vT,vW;out vec4 vQ;void main(){vec3 s=p.xyz/8000.;ivec4 b=ivec4(4,5,0,0);float jw=p.w>.5&&p.w<1.5?smoothstep(-.065,-.10,s.y-uHc.y):0.;vec4 bw=vec4(1.-jw,jw,0,0);vec3 a=xf(s,b,bw);if(p.w<1.5){float l=q.y*q.y*max(0.,uHc.y-.03-s.y);a.x+=sin(T*1.9+s.y*20.)*.02*l*4.;a.z+=sin(T*1.5+s.y*15.)*.02*l*4.;}vec4 w=M*vec4(a,1);vec3 t=normalize(mat3(M)*xn(n.xyz,b,bw));vec3 V=uE-w.xyz;float d=length(V);vec3 sd=normalize(cross(t,V));float wd=q.x*uFt;float mi=d*uPx*.42;wd=sign(wd)*max(abs(wd),p.w>1.5?abs(wd)*1.:mi*min(1.,abs(wd)*2400.));w.xyz+=sd*wd*length(M[1].xyz);vW=w.xyz;vT=t;vN=normalize(mat3(M)*xn(normalize(s-uHc),b,bw));vQ=vec4(q.yz,p.w,sign(q.x));gl_Position=VP*w;}`,
 HD+`in vec3 vN,vT,vW;in vec4 vQ;out vec4 o;`+nz+`uniform vec3 uE,uAm,uGr,uHr3;uniform float uFog;uniform mat4 uLV;uniform highp sampler2DShadow uS;uniform vec4 uP[6];uniform vec3 uPc[6];
void main(){vec3 T_=normalize(vT),V=normalize(uE-vW),N=normalize(vN);float d=length(uE-vW);vec4 q=uLV*vec4(vW+N*.03+uSD*.02,1);vec3 k=q.xyz*.5+.5;float sh=0.;if(k.x<.01||k.y<.01||k.x>.99||k.y>.99)sh=1.;else{k.z-=.002;for(int i=0;i<4;i++)sh+=texture(uS,k+vec3(vec2(i&1,i>>1)*.0012-.0006,0.))*.25;}
vec3 c=uHr3*(.55+.9*vQ.y);if(vQ.z>1.5)c*=.55;if(vQ.z>2.5)c=vec3(.012,.008,.006);c=mix(c,c*vec3(1.35,1.12,.9),vQ.x*.5);float ao=mix(.38,1.,smoothstep(0.,.55,vQ.x));
float tl=dot(T_,uSD),df=sqrt(max(0.,1.-tl*tl))*smoothstep(-.45,.75,dot(N,uSD));vec3 H=normalize(uSD+V);float a=dot(normalize(T_+N*.12),H),b=dot(normalize(T_-N*.10),H);float s1=pow(sqrt(max(0.,1.-a*a)),110.),s2=pow(sqrt(max(0.,1.-b*b)),26.);
vec3 r=c*(uSC*df*sh*1.05+mix(uGr,uAm,.5+.5*N.y)*1.05)*ao+uSC*sh*ao*(s1*.11+c*s2*.75)*smoothstep(-.3,.5,dot(N,uSD));
r+=c*uSC*pow(max(dot(-V,uSD),0.),4.)*1.3*sh;
for(int i=0;i<6;i++){if(uP[i].w<=0.)continue;vec3 l=uP[i].xyz-vW;float z=dot(l,l);l/=sqrt(z);r+=c*uPc[i]*uP[i].w/(1.+z*.42)*(.35+.65*max(dot(N,l),0.))*ao;}
float f=1.-exp(-pow(d*uFog,1.4));r=mix(r,uHor,f);o=vec4(tone(r),1);}`)},
 shadow(gl,LV,T){if(!E.folk.length)return;gl.useProgram(P.s.p);gl.uniformMatrix4fv(P.s.u.VP,false,LV);gl.uniform1f(P.s.u.T,T);for(const q of E.folk){gl.uniformMatrix4fv(P.s.u.M,false,q.M);gl.uniform4fv(P.s.u.uB,q.b);gl.uniform4fv(P.s.u.uWv,q.w);gl.bindVertexArray(q.p.v);gl.drawElements(gl.TRIANGLES,q.p.n,gl.UNSIGNED_INT,0)}},
 main(gl,setm,cam,h,ty){if(!E.folk.length)return;setm(P.b);const u=P.b.u;gl.uniform1i(u.uSk,6);for(const q of E.folk){gl.uniformMatrix4fv(u.M,false,q.M);gl.uniform4fv(u.uB,q.b);gl.uniform4fv(u.uWv,q.w);gl.uniform4f(u.uCo,q.c[0],q.c[1],q.c[2],q.g||0);gl.uniform4f(u.uHr,0,0,0,q.tint?.5:0);gl.uniform3fv(u.uSn,q.p.skin);gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_2D,q.p.t);gl.bindVertexArray(q.p.v);gl.drawElements(gl.TRIANGLES,q.p.n,gl.UNSIGNED_INT,0)}
  setm(P.h);const v=P.h.u;gl.uniform1f(v.uPx,2*ty/h);for(const q of E.folk){const d=Math.hypot(q.M[12]-cam.e[0],q.M[13]+1.6-cam.e[1],q.M[14]-cam.e[2]),f=d<2.6?1:d>14?.16:Math.min(1,2.6/d);gl.uniformMatrix4fv(v.M,false,q.M);gl.uniform4fv(v.uB,q.b);gl.uniform4fv(v.uWv,q.w);gl.uniform3fv(v.uHr3,q.hr||q.p.hair);gl.uniform3f(v.uHc,q.p.e[0],q.p.e[1]+.01,q.p.e[2]-.09);gl.uniform1f(v.uFt,Math.min(3,Math.pow(1/f,.72)));gl.bindVertexArray(q.p.h);gl.drawElements(gl.TRIANGLES,Math.floor(q.p.hn/3*f)*3,gl.UNSIGNED_INT,0)}gl.activeTexture(gl.TEXTURE0)},
 end(){E.folk=[]}};
})();
