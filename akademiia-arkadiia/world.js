/* Світи: священний гай із храмом, три царства, небо над морем. Кожен світ: {sky, build(), tick(), ground(), block()} */
(function(){"use strict";
const E=ENG,T=E.trs,PI=Math.PI,W=window.WORLD={};let m;
const rnd=(s=>()=>(s=Math.imul(s^s>>>15,2246822519)+0x9e3779b9|0,(s>>>0)/4294967296))(77);
const MB=[.93,.89,.82],GR=[.12,.15,.05],GOLD=[1,.72,.3],STN=[.62,.57,.5];
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
/* героїня: постать музи без сфери, рука з ліхтарем і плащ героя */
const heroine=(A,H)=>{const P=[],N=[],Q=[],I=[];const add=(M,ok,vf)=>{const mp=new Map(),n=M.I.length;for(let i=0;i<n;i+=3){const t=[M.I[i],M.I[i+1],M.I[i+2]];if(!ok(t,M))continue;for(const v of vf.flip?[t[0],t[2],t[1]]:t){let j=mp.get(v);if(j===undefined){j=P.length/3;mp.set(v,j);const c=M.a[2*v+1],r=vf(M.p[3*v],M.p[3*v+1],M.p[3*v+2],M.n[3*v],M.n[3*v+1],M.n[3*v+2],Math.floor(c/10),c%10);P.push(r[0],r[1],r[2]);N.push(r[3],r[4],r[5]);Q.push(M.a[2*v]/255,r[6]*10+r[7])}I.push(j)}}};
 const pt=(M,v)=>Math.floor(M.a[2*v+1]/10),mt=(M,v)=>M.a[2*v+1]%10;
 /* тулуб: чиста половина й її дзеркало */
 for(const s of[1,-1]){const f=(x,y,z,a,b,c,p,q)=>{const e=x>-.0005;return[Math.min(0,x)*s,y,z,(e?0:a)*s,b,c,y<1?8:9,q]};f.flip=s<0;add(A,(t,M)=>t.every(v=>pt(M,v)==0)&&t.some(v=>M.p[3*v]<0)&&!t.some(v=>mt(M,v)==0&&M.p[3*v+1]>.5&&M.p[3*v+1]<1.45&&M.p[3*v]<-.14),f)}
 add(A,(t,M)=>t.some(v=>pt(M,v)==6)||t.every(v=>pt(M,v)==0&&mt(M,v)==0&&M.p[3*v+1]>1.5),(x,y,z,a,b,c,p,q)=>[x,y,z,a,b,c,p==6?6:0,q]);
 const arm=(x,y,z,a,b,c,p,q)=>{const s=p==3?1:-1;if(p==3||p==4){const k=p==3?1:1-ss(.06,.2,z);if(q!=6&&!(p==4&&q==1&&y<1.2)){const cx=s*.245;x=cx+(x-cx)*(1-.18*k);z=z*(1-.18*k)+(p==3?.01:0)}x-=s*.022}return[x,y,z,a,b,c,p,q]};
 add(H,(t,M)=>t.every(v=>pt(M,v)==3||pt(M,v)==4)||(t.some(v=>pt(M,v)==3||pt(M,v)==4)&&t.every(v=>mt(M,v)!=3&&mt(M,v)!=5&&M.p[3*v+1]>1.22&&Math.abs(M.p[3*v])>.12)),arm);
 add(H,(t,M)=>t.every(v=>pt(M,v)==7||mt(M,v)==3)||(t.some(v=>pt(M,v)==7)&&t.every(v=>M.p[3*v+2]<-.06)),(x,y,z,a,b,c,p,q)=>[x*.96,y,z>0?z+.012:z,a,b,c,p==7?7:0,q]);
 return E.mesh(new Float32Array(P),Int8Array.from(N),Q,I)};
W.init=()=>{const M=window.MODELS;m=W.m={};for(const k in M)m[k]=E.model(M[k]);m.heroine=heroine(E.raw(M.museC),E.raw(M.hero));window.MODELS=null;
 m.box=E.box();m.quad=E.grid((u,v)=>[u*2-1,v*2-1,0],1,1);m.quad.ns=true;m.plane=E.grid((u,v)=>[u-.5,0,.5-v],1,1);m.plane.ns=true;
 m.sph=E.grid((u,v)=>{const a=u*PI*2,b=v*PI;return[Math.sin(a)*Math.sin(b),-Math.cos(b),Math.cos(a)*Math.sin(b)]},22,14);
 m.shaft=E.grid((u,v)=>{const a=u*PI*2,f=Math.pow(Math.abs(Math.sin(a*12)),.6),r=(1-.16*v*v)*(1-.075*(1-f)-.0),y=v;const e=v<.012||v>.988?1.0:1;return[Math.sin(a)*r*e,y,Math.cos(a)*r*e,.45+.55*f]},144,8);
 m.base=E.lathe([[0,0],[1.32,0],[1.36,.05],[1.36,.12],[1.3,.17],[1.12,.2],[1.08,.25],[1.14,.3],[1.2,.35],[1.18,.42],[1.05,.45],[0,.45]],32);
 m.cyl=E.lathe([[0,0],[1,0],[1,.0001],[1,.9999],[1,1],[0,1]],40);
 m.disc=E.lathe([[1,0],[0,.0001]],64);m.disc.ns=true;
 m.bowl=E.lathe([[.0,0],[.34,0],[.36,.04],[.12,.12],[.09,.3],[.08,.72],[.16,.8],[.42,.9],[.56,1.04],[.6,1.12],[.55,1.13],[.4,1.0],[0,.96]],28);
 m.torus=E.grid((u,v)=>{const a=u*PI*2,b=v*PI*2,r=1+.06*Math.cos(b);return[Math.sin(a)*r,.06*Math.sin(b),Math.cos(a)*r]},56,8);
 m.arch=E.grid((u,v)=>{const a=(u-.5)*PI,s=[[.0,-.5],[.0,.5],[.10,.5],[.12,.36],[.22,.36],[.24,.5],[.34,.5],[.34,-.5],[.24,-.5],[.22,-.36],[.12,-.36],[.1,-.5],[0,-.5]],x=v*12,i=Math.min(11,Math.floor(x)),t=x-i,r=1+s[i][0]+(s[i+1][0]-s[i][0])*t,z=s[i][1]+(s[i+1][1]-s[i][1])*t;return[Math.sin(a)*r,Math.cos(a)*r,z*.9]},28,12);
 m.ring=E.grid((u,v)=>{const a=u*PI*2,s=[[-.5,0],[.5,0],[.5,.3],[.55,.3],[.55,.62],[.62,.66],[.8,.8],[.8,.95],[-.5,.95],[-.5,0]],x=v*9,i=Math.min(8,Math.floor(x)),t=x-i,r=10+s[i][0]+(s[i+1][0]-s[i][0])*t,y=s[i][1]+(s[i+1][1]-s[i][1])*t;return[Math.sin(a)*r,y,Math.cos(a)*r,.85]},96,9);
 /* Квітка Життя: сітка кіл радіуса 1/3, обрізана ободом радіуса 1; кожна лінія — опуклий золотий валик */
 {const p=[],N=[],a=[],I=[],r=1/3,w=.021,S=60,K=4;for(let q=-6;q<=6;q++)for(let e=-6;e<=6;e++){const cx=r*(q+e/2),cy=r*e*.8660254;if(Math.hypot(cx,cy)>1.32)continue;let pr=-1;for(let i=0;i<=S;i++){const t=i*2*PI/S,c=Math.cos(t),d=Math.sin(t);if(Math.hypot(cx+c*r,cy+d*r)>1.004){pr=-1;continue}const o=p.length/3;for(let k=0;k<=K;k++){const b=k*PI/K,u=Math.cos(b),h=Math.sin(b);p.push(cx+c*(r+u*w),cy+d*(r+u*w),h*w*1.5);N.push(c*u,d*u,h);a.push(.7+.3*h,0)}if(pr>=0)for(let k=0;k<K;k++)I.push(pr+k,o+k,o+k+1,pr+k,o+k+1,pr+k+1);pr=o}}m.flower=E.mesh(p,N,a,I)}
 m.cone=E.lathe([[1,0],[.0001,1]],28);
 const w=3,h=2.4;m.ped=E.flat([[[-1,0,.5],[1,0,.5],[0,1,.5]],[[1,0,-.5],[-1,0,-.5],[0,1,-.5]],[[-1.06,-.0,.62],[0,1.1,.62],[0,1.1,-.62],[-1.06,0,-.62]],[[0,1.1,.62],[1.06,0,.62],[1.06,0,-.62],[0,1.1,-.62]],[[-1.06,0,.62],[-1,0,.62],[0,1.03,.62],[0,1.1,.62]],[[1,0,.62],[1.06,0,.62],[0,1.1,.62],[0,1.03,.62]],[[-1,0,.62],[-1,0,.5],[0,1.03,.5],[0,1.03,.62]],[[0,1.03,.62],[0,1.03,.5],[1,0,.5],[1,0,.62]]]);
 m.cyp=E.grid((u,v)=>{const a=u*PI*2,r=.62*Math.pow(Math.sin(Math.min(1,v*1.02+.06)*PI),.62)*(1-.55*v)*(1+.14*Math.sin(a*5+v*17)+.1*Math.sin(a*9-v*31)+.07*Math.sin(v*70+a*3));return[Math.sin(a)*r,.25+v*5.6,Math.cos(a)*r,.55+.45*v]},26,34);
 m.blob=E.grid((u,v)=>{const a=u*PI*2,b=v*PI,k=1+.16*Math.sin(a*3+b*5)*Math.sin(b)+.11*Math.sin(a*7-b*9)*Math.sin(b);return[Math.sin(a)*Math.sin(b)*k,-Math.cos(b)*k*.78,Math.cos(a)*Math.sin(b)*k,.5+.5*v]},26,16);
 const leaf=(n,f,L,w)=>{const p=[],N=[],a=[],I=[];for(let i=0;i<n;i++){const[c,d,t]=f(i),k=Math.hypot(...d),D=d.map(v=>v/k);let u=[t[1]*D[2]-t[2]*D[1],t[2]*D[0]-t[0]*D[2],t[0]*D[1]-t[1]*D[0]];const ul=Math.hypot(...u)||1;u=u.map(v=>v/ul);const l=L*(.7+.6*rnd()),W=w*(.7+.6*rnd()),s=p.length/3,o=.5+.5*Math.min(1,c[3]??1);for(const[x,y,z]of[[0,-.5,0],[.5,.05,.12],[0,.5,0],[-.5,.05,.12]]){p.push(c[0]+u[0]*x*W+t[0]*y*l+D[0]*z*W,c[1]+u[1]*x*W+t[1]*y*l+D[1]*z*W,c[2]+u[2]*x*W+t[2]*y*l+D[2]*z*W);N.push(D[0],D[1]*.8+.2,D[2]);a.push(o,1)}I.push(s,s+1,s+2,s,s+2,s+3)}return E.mesh(p,N,a,I)};
 const dir=()=>{const z=rnd()*2-1,q=rnd()*6.283,r=Math.sqrt(1-z*z);return[Math.cos(q)*r,z,Math.sin(q)*r]};
 m.leaf=leaf(780,()=>{const d=dir(),k=.72+.42*Math.sqrt(rnd()),t=dir(),j=dir();const n=[d[0]+j[0]*.55,d[1]+j[1]*.55+.25,d[2]+j[2]*.55];return[[d[0]*k,d[1]*k*.8,d[2]*k,(k-.6)*1.3+d[1]*.3],n,t]},.17,.085);m.leaf.ns=true;
 m.cleaf=leaf(1500,()=>{const v=Math.pow(rnd(),.85),q=rnd()*6.283,R=.64*Math.pow(Math.sin(Math.min(1,v*1.02+.06)*PI),.62)*(1-.55*v)*(1+.16*Math.sin(q*4+v*15))*(.82+.3*rnd());return[[Math.sin(q)*R,.2+v*5.7,Math.cos(q)*R,.2+v],[Math.sin(q),.35,Math.cos(q)],[Math.sin(q)*.28+(rnd()-.5)*.5,1,Math.cos(q)*.28+(rnd()-.5)*.5].map((x,_,A)=>x/Math.hypot(...A))]},.3,.055);m.cleaf.ns=true;
 {const p=[],N=[],a=[],I=[];for(let i=0;i<70;i++){const q=rnd()*6.283,R=Math.sqrt(rnd())*.62,x=Math.sin(q)*R,z=Math.cos(q)*R,h=.12+.24*rnd(),b=rnd()*6.283,w=.011+.008*rnd(),lx=(rnd()-.5)*.2,lz=(rnd()-.5)*.2,s=p.length/3;for(const[u,y]of[[-1,0],[1,0],[-.7,.55],[.7,.55],[0,1]]){p.push(x+Math.cos(b)*w*u+lx*y*y,h*y,z+Math.sin(b)*w*u+lz*y*y);N.push(lx,1,lz);a.push(.35+.65*y,1)}I.push(s,s+1,s+3,s,s+3,s+2,s+2,s+3,s+4)}m.grass=E.mesh(p,N,a,I);m.grass.ns=true}
 m.heart=E.grid((u,v)=>{const a=u*PI*2,b=v*PI,k=Math.sin(b);return[Math.pow(Math.sin(a),3)*k,(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/15*k+.1,Math.cos(b)*.52*(1-.25*Math.abs(Math.sin(a)))]},40,20);
 m.trunk=E.grid((u,v)=>{const a=u*PI*2,r=(.32*(1-v)*(1-v)+.2)*(1+.16*Math.sin(a*4+v*6)+.08*Math.sin(a*9-v*9));return[Math.sin(a)*r+.25*Math.sin(v*2.6),v*3,Math.cos(a)*r+.14*Math.sin(v*4)]},20,12);
 m.rock=E.grid((u,v)=>{const a=u*PI*2,b=v*PI,k=1+.24*Math.sin(a*2+b*3)*Math.sin(b)+.16*Math.sin(a*5+1-b*7)*Math.sin(b);return[Math.sin(a)*Math.sin(b)*k,-Math.cos(b)*k,Math.cos(a)*Math.sin(b)*k]},18,12);
 m.shard=E.flat([[0,1],[1,2],[2,3],[3,0]].flatMap(([a,b])=>{const c=[[.17,0,.05],[0,.12,.09],[-.17,0,.05],[0,-.12,-.09]].map((p,i)=>[[.16,0,0],[0,0,.1],[-.16,0,0],[0,0,-.1]][i]);return[[c[a],c[b],[0,1,0]],[c[b],c[a],[0,-.45,0]]]}));
};
/* ---------- складені речі ---------- */
const col=(x,y,z,h,r,g=0,f=E.put,c=MB)=>{const b=r*.45,ch=r*2.1;f(m.base,T(x,y,z,0,r),c,0,g);f(m.shaft,T(x,y+b,z,0,[r,h-b-ch,r]),c,0,g);f(m.cap,T(x,y+h-ch,z,Math.atan2(x,z)*0,[r*2.02,ch,r*2.02]),c,0,g)};
W.col=col;
const JT=[1,0,0,0];const box=(x,y,z,a,b,c,o=MB,k=0,ry=0)=>E.fix(m.box,T(x,y,z,ry,[a,b,c]),o,k,0,0,0,JT);
const cyp=(x,z,s,y=0)=>{E.fix(m.trunk,T(x,y-.3,z,0,[.4,.4,.4]),[.2,.13,.08],8);const M=T(x,y,z,rnd()*6,[s,s*(1+.25*rnd()),s]);E.fix(m.cyp,M,[.06,.1,.05],4);E.fix(m.cleaf,M,[.085,.145,.06],4)};
const tree=(x,z,s,y=0,c=[.17,.2,.095])=>{const a=rnd()*6;E.fix(m.trunk,T(x,y-.2,z,a,[s*1.25,s*.9,s*1.25]),[.3,.22,.15],8);for(let i=0;i<8;i++){const q=i*2.4+a,r=i?(.7+.5*rnd())*s*1.25:0;const M=T(x+Math.sin(q)*r,y+s*(2.7+.75*rnd()+(i?0:.8)),z+Math.cos(q)*r,rnd()*6,s*(.85+.4*rnd())),C=c.map(v=>v*(.8+.4*rnd())),M2=M.map((v,i)=>i<11?v*.8:v);E.fix(m.blob,M2,C.map(v=>v*.7),4);E.fix(m.leaf,M,C,4)}};
const grass=(x,z,y,s=1,c=[.15,.2,.06])=>E.fix(m.grass,T(x,y,z,rnd()*6,[s,s*(.7+.7*rnd()),s]),c.map(v=>v*(.75+.5*rnd())),14);W.grass=grass;
W.fire=(x,y,z,t,L,s=1,p=1)=>{E.put(m.bowl,T(x,y,z,0,s),GOLD,5);const f=.9+.1*Math.sin(t*11+x)+.06*Math.sin(t*23+z);if(p<=0)return;for(let i=0;i<3;i++)E.spark(x+(i-1)*.14*s,y+s*(1.62-.1*Math.abs(i-1)),z+(i%2)*.06,s*(i==1?1.55:1.1)*(.6+.4*p),.8*p,.8*p,.8*p,2+((x*7+z*3+i*2.3)%5+5)%5);for(let i=0;i<5;i++){const q=(t*.5+i/5+x*.37)%1;E.spark(x+Math.sin(i*4+t*2)*.25*s*q,y+s*(1.3+q*1.7),z+Math.cos(i*5+t*2)*.25*s*q,.07*(1-q),2,.9,.25,0)}E.spark(x,y+1.5*s,z,2.4*s*f*p,.16,.07,.02);L.push([x,y+1.6*s,z,1.7*s*f*p,[1,.52,.18]])};
const stat=(k,x,y,z,ry,s,ph=1,f=E.fix)=>{f(m.cyl,T(x,y,z,0,[.62*s,.16*s,.62*s]),MB,0);f(m.cyl,T(x,y+.16*s,z,0,[.5*s,ph-.32*s,.5*s]),MB,0);f(m.cyl,T(x,y+ph-.16*s,z,0,[.58*s,.16*s,.58*s]),MB,0);f(m.torus,T(x,y+ph*.5,z,0,[.505*s,.5*s,.505*s]),GOLD,5);f(m[k],T(x,y+ph,z,ry,s),[.96,.93,.88],0)};
W.stat=stat;
const HR={w:[.55,.53,.5],d:[.07,.036,.018],b:[.17,.082,.032],f:[.36,.2,.075],k:[.03,.018,.014]};
W.dress={plato:[[.70,.66,.56],HR.w,0],hermes:[[.42,.055,.04],HR.b,0],hippo:[[.075,.17,.27],HR.w,0]};
const MD=[[[.12,.3,.36],"b"],[[.45,.13,.16],"d"],[[.5,.36,.12],"f"],[[.28,.1,.3],"k"],[[.14,.32,.2],"b"],[[.5,.25,.2],"f"],[[.1,.16,.4],"d"],[[.36,.4,.45],"k"],[[.5,.4,.2],"b"]];
/* k скульптура, місце, куди дивиться (точка), чи говорить */
W.man=(k,x,y,z,ry,s,see,talk=0,i=0,g=0)=>{const q=k[0]=="m"?[MD[i][0],HR[MD[i][1]],2]:W.dress[k];let yw=0,pt=0;if(see){let d=Math.atan2(see[0]-x,see[2]-z)-ry;d=((d+PI)%(2*PI)+2*PI)%(2*PI)-PI;yw=cl(d,-.75,.75);if(Math.abs(d)>2)yw=0;pt=cl(-Math.atan2(see[1]-y-1.68*s,Math.hypot(see[0]-x,see[2]-z)),-.3,.3)}E.put(m[k],T(x,y,z,ry,s),q[0],13,g,talk,[yw,pt],[...q[1],q[2]])};
const flies=(t,n,cx,cy,cz,R,H,c=[1,.75,.3])=>{for(let i=0;i<n;i++){const a=i*2.399+t*.05*((i%3)-1),r=R*Math.sqrt((i+.5)/n);E.spark(cx+Math.sin(a)*r+Math.sin(t*.6+i)*.6,cy+H*((i*.618)%1)+Math.sin(t*.8+i*2)*.35,cz+Math.cos(a)*r,.09+.07*Math.max(0,Math.sin(t*2+i*3)),c[0],c[1],c[2],0)}};
W.flies=flies;
const order=(i,x,y,z,s,t,g=0)=>{const a=Math.sin(t*.7+i)*.75;E.put(m.quad,T(x,y+Math.sin(t*1.1+i)*.08,z,a,s),[i,i*.33,0],12,g);E.spark(x,y,z-.2,s*4.6,.42,.27,.09);for(let k=0;k<4;k++){const q=Math.max(0,Math.sin(t*2.1+k*1.9));E.spark(x+Math.cos(a)*Math.sin(k*1.57+.2)*s*.62,y+Math.cos(k*1.57+.2)*s*.62,z+.1-Math.sin(a)*Math.sin(k*1.57)*s*.6,s*.55*q,1,.95,.8,1)}};
W.order=order;
const portal=(x,y,z,ry,s,c,t,open=1)=>{E.add(m.quad,T(x,y+2.35*s,z,ry,[1.5*s,2.4*s,1]),c,9,open);for(let i=0;i<10;i++){const q=(t*.25+i*.1)%1,a=(i*2.4)%3-1.5;E.spark(x+Math.cos(ry)*a*s,y+q*4.4*s,z-Math.sin(ry)*a*s,.22*(1-q),c[0],c[1],c[2],1)}};
W.portal=portal;
const gate=(x,y,z,ry,s,f=E.fix)=>{const c=Math.cos(ry),d=-Math.sin(ry);for(const k of[-1,1]){const X=x+c*2*s*k,Z=z+d*2*s*k;col(X,y,Z,3.2*s,.3*s,0,f);f(m.box,T(X,y+3.3*s,Z,ry,[.95*s,.2*s,.95*s]),MB,0)}f(m.arch,T(x,y+3.38*s,z,ry,[1.68*s,1.68*s,.85*s]),MB,0);f(m.sph,T(x,y+5.55*s,z,0,.16*s),GOLD,5)};
W.gate=gate;
const beam=(x,y,z,r,h,c,g=.5)=>E.add(m.cyl,T(x,y,z,0,[r,h,r]),c,10,g);W.beam=beam;
/* погляд і мова */
W.see=G=>G.mode=="talk"&&G.camN?[G.camN.e[0]*.6+G.hero.x*.4,G.camN.e[1]*.6+(G.hero.y+1.6)*.4,G.camN.e[2]*.6+G.hero.z*.4]:[G.hero.x,G.hero.y+1.65,G.hero.z];W.tk=(G,k)=>G.mode=="talk"&&G.who==k&&G.speaking?1:0;
W.trn={};W.turn=(G,x,z,b)=>{const k=x+"|"+z,d=Math.hypot(G.hero.x-x,G.hero.z-z);let a=d<9?Math.atan2(G.hero.x-x,G.hero.z-z):b;let c=W.trn[k]??b,e=((a-c+PI)%(2*PI)+2*PI)%(2*PI)-PI;if(Math.abs(e)<.35&&d>3)e=0;return W.trn[k]=c+e*.035};
/* ---------- храм ---------- */
const Hh=(x,z)=>z>24.6?0:.75*ss(24.6,22.4,z);
const RC=10,CZ=-2;W.cols=[["edu",28],["law",57],["dip",119],["art",147],["ast",-147],["med",-119],["nat",-57],["mat",-28]].map(([k,a])=>({k,x:Math.sin(a*PI/180)*RC,z:CZ+Math.cos(a*PI/180)*RC}));
W.gates=[["h",88,[.35,.6,1.5]],["a",-88,[1.5,.42,.3]],["m",180,[.85,.5,1.5]]].map(([k,a,c])=>({k,a:a*PI/180,c,x:Math.sin(a*PI/180)*12.6,z:CZ+Math.cos(a*PI/180)*12.6}));
const facade=[-8.6,-5.4,-2.4,2.4,5.4,8.6];
W.hub={sky:{top:[.022,.06,.19],mid:[.13,.21,.38],hor:[.78,.42,.2],sun:[-.62,.34,.62],sc:[1.8,1.02,.52],am:[.16,.21,.35],gr:[.15,.1,.06],fog:.0055,star:1,cl:.75,mt:1,mc:[.07,.1,.17],sr:19},
 start:[0,40,PI],ground:Hh,center:[0,1,CZ],
 build(){const g=(x,z,a,b,c)=>E.fix(m.plane,T(x,c,z,0,[a,1,b]),GR,1);g(0,0,420,420,-.02);
  for(let i=0;i<13;i++)for(let k=-1;k<=1;k++)box(k*1.42+.0,-.06,25.4+i*1.5,1.36,.14,1.42,[.74,.69,.6],8);
  for(let i=0;i<4;i++)box(0,.75/4*(i+.5)-.02,5.7-i*.28,23.2-i*.56+(i?0:0),.75/4+.02,38-i*.56-.8,MB,0);
  for(let i=0;i<4;i++)E.fix(m.cyl,T(0,-.02,CZ,0,[17.2-i*.45,.75/4*(i+1)-.001*i,17.2-i*.45]),MB,0);
  E.fix(m.plane,T(0,.757,6,0,[21.6,1,33]),[.86,.81,.73],2);E.fix(m.disc,T(0,.764,CZ,0,[15.7,1,15.7]),[.86,.81,.73],2);
  for(const x of facade){col(x,.75,18.6,6.8,.56,0,E.fix);col(x,.75,14.8,6.8,.5,0,E.fix)}
  box(0,7.95,16.7,19.6,.8,5.2);box(0,8.62,16.7,19.9,.55,5.5);box(0,9.02,16.7,20.6,.26,6.2);for(let i=0;i<25;i++){box(-9.6+i*.8,8.62,19.5,.3,.5,.1,[.12,.2,.5]);}
  for(let i=0;i<41;i++)box(-10+i*.5,8.84,19.62,.22,.14,.22,[1,.75,.35],5);
  E.fix(m.ped,T(0,9.14,16.7,0,[10.1,3.3,5]),MB,0,0,0,0,JT);E.fix(m.quad,T(0,8.0,19.33,0,[7.6,.46,1]),GOLD,11);
  /* Квітка Життя на фронтоні, як на дипломі Ордена Дев'яти Муз */
  E.fix(m.disc,T(0,10.6,19.215,0,[1.19,1,1.19],PI/2),[.07,.12,.34],0);E.fix(m.torus,T(0,10.6,19.25,0,[1.18,2.2,1.18],PI/2),GOLD,5);E.fix(m.flower,T(0,10.6,19.23,0,1.13),GOLD,5);
  for(const s of[-1,1]){for(let i=0;i<5;i++)E.fix(m.shard,T(s*(3+i*1.1),9.72-i*.12,19.3,0,[.6,.75-i*.1,.6],0,-s*(1.1)),GOLD,5);E.fix(m.wing,T(s*10.4,9.3,19.5,s>0?0:PI,2.6),GOLD,5)}E.fix(m.wing,T(.05,12.7,19.4,0,2.8),GOLD,5);E.fix(m.wing,T(-.05,12.7,19.4,PI,2.8),GOLD,5);E.fix(m.sph,T(0,12.9,19.4,0,.32),GOLD,5);
  E.fix(m.ring,T(0,7.2,CZ),MB,0,0,0,0,JT);for(let i=0;i<72;i++){const a=i*PI/36;E.fix(m.box,T(Math.sin(a)*10.66,7.98,CZ+Math.cos(a)*10.66,a,[.26,.16,.22]),GOLD,5)}
  for(let i=0;i<24;i++){const a=(i+.5)*PI/12;E.fix(m.shard,T(Math.sin(a)*10.2,8.35,CZ+Math.cos(a)*10.2,a,[1.6,.75,1.6]),GOLD,5)}
  for(let i=0;i<3;i++)E.fix(m.cyl,T(0,.75,CZ,0,[2.3-i*.42,.17*(i+1),2.3-i*.42]),MB,0);E.fix(m.torus,T(0,.75+.5,CZ,0,[1.42,.5,1.42]),GOLD,5);
  for(const q of W.gates){gate(q.x,.75,q.z,q.a+PI,1.05);const X=q.k=="m"?1:0;}
  stat("hermes",13.2,.75,2.2,-1.9,1.5,1.1);stat("hippo",-13.2,.75,2.2,1.9,1.5,1.1);stat("museA",-3.7,.75,-13.8,.35,1.5,1.1);stat("museC",3.7,.75,-13.8,-.35,1.5,1.1);
  for(let i=0;i<7;i++)for(const s of[-1,1])cyp(s*(6.6+rnd()*.5),27+i*3.6,1+rnd()*.3);
  for(let i=0;i<30;i++){const a=.55+i/29*(2*PI-1.1),r=22+rnd()*8;i%3?cyp(Math.sin(a)*r,CZ+Math.cos(a)*r,1.1+rnd()*.7):tree(Math.sin(a)*r,CZ+Math.cos(a)*r,1.2+rnd()*.7)}
  for(let i=0;i<14;i++){const s=i%2?1:-1;tree(s*(12+rnd()*16),26+i*2.3,1+rnd()*.7)}
  for(let i=0;i<560;i++){const s=i%2?1:-1,x=s*(2.35+Math.pow(rnd(),1.6)*15),z=24.4+rnd()*26;grass(x,z,-.03,1+.5*rnd())}for(let i=0;i<420;i++){const a=.62+rnd()*(2*PI-1.24),r=17.5+Math.pow(rnd(),1.4)*13;grass(Math.sin(a)*r,CZ+Math.cos(a)*r,-.03,1.1+.6*rnd())}
  for(let i=0;i<24;i++){const a=rnd()*6.3,r=18.6+rnd()*22;E.fix(m.rock,T(Math.sin(a)*r,.1,CZ+Math.cos(a)*r,rnd()*6,[.3+rnd()*.7,.25+rnd()*.5,.3+rnd()*.6]),STN,8)}},
 tick(t,G,L){for(const c of W.cols)col(c.x,.75,c.z,6.45,.5,(G.cols[c.k]?.35:0)+(c.g||0));
  for(const s of[-1,1]){W.fire(s*3.4,.75,21,t,L,1.1)}for(const s of[-1,1])W.fire(s*2.9,.75,CZ+1.1,t,L,.95);W.man('plato',0,1.26,CZ,W.turn(G,0,CZ,0),1.18,W.see(G),W.tk(G,'plato'));W.fire(-7,.75,CZ-6.6,t,L,1);W.fire(7,.75,CZ-6.6,t,L,1);
  W.gates.forEach((q,i)=>{portal(q.x,.75,q.z,q.a+PI,1.05,q.c,t,G.done[q.k]?.6:1);const k=.12*0;const f=13.3/12.6;E.put(m.quad,T(q.x*f,8.35+Math.sin(t+i)*.12,CZ+(q.z-CZ)*f,q.a+PI+Math.sin(t*.7+i)*.45,1.25),[i,i*.33,0],12,G.done[q.k]?1:0);E.spark(q.x*f*1.03,8.35,CZ+(q.z-CZ)*f*1.03,6.2,.4,.26,.08);for(let k=0;k<3;k++)E.spark(q.x*f*.98+Math.sin(k*2.1)*.7*Math.cos(q.a),8.35+Math.cos(k*2.1)*.75,CZ+(q.z-CZ)*f*.98,.8*Math.max(0,Math.sin(t*2+k*2+i)),1,.95,.8,1);if(G.done[q.k])beam(q.x*f,8,CZ+(q.z-CZ)*f,1,26,q.c.map(v=>v*.5),.8)});
  if(G.done.h&&G.done.a&&G.done.m){beam(0,2.5,CZ,2.2,60,[1.0,.66,.28],.32);flies(t*3,60,0,1,CZ,8,12,[1,.8,.4])}
  flies(t,46,0,.5,24,17,4)},
 block(p){const a=W.cols.concat(facade.flatMap(x=>[{x,z:18.6},{x,z:14.8}]));for(const c of a)push(p,c.x,c.z,.95);push(p,0,CZ,2.55);for(const s of[-1,1])push(p,s*2.9,CZ+1.1,.8);for(const s of[-1,1]){push(p,s*3.4,21,.8);push(p,s*13.2,2.2,1.3);push(p,s*7,CZ-6.6,.8)}
  if(p.z>7){const w=p.z>23?4.6:9.6;p.x=cl(p.x,-w,w);p.z=Math.min(p.z,43)}else{const d=Math.hypot(p.x,p.z-CZ);if(d>14.6){p.x*=14.6/d;p.z=CZ+(p.z-CZ)*14.6/d}}}};
const push=(p,x,z,r)=>{const a=p.x-x,b=p.z-z,d=Math.hypot(a,b);if(d<r&&d>1e-4){p.x=x+a/d*r;p.z=z+b/d*r}};W.push=push;
/* ---------- три царства: спільна будова шляху ---------- */
const Hr=(x,z)=>.9*ss(-5,-7.5,z)+.9*ss(-21,-23.5,z)+1.2*ss(-37,-40.5,z);
const ST=W.stops=[4,-13,-29,-47];
W.ppl={h:[['hermes',-1.75,ST[0]-.6,.4],['plato',-1.95,ST[1]-.3,.6],['hermes',-2.1,ST[2]-.2,.7]],a:[['hippo',-2.2,ST[0]+2.0,.5],['plato',-1.95,ST[1]-.3,.6],['hippo',-2.1,ST[2]-.2,.7]],m:[['plato',-1.95,ST[1]-.3,.6],['museA',-2.1,ST[2]-.2,.7]]};for(const k in W.ppl)W.ppl[k]=W.ppl[k].map(([k,x,z,b])=>({k,x,z,b,y:Hr(0,z)+.01}));
const realm=(sky,dress,live,c,oi)=>({sky,start:[0,24,PI],ground:Hr,center:[0,0,-47],c,
 build(){for(let z=25;z>-41;z-=1.5){const h=Hr(0,z);const w=5.2;box(0,h-.62,z,w,1.25,1.46,MB,0);for(const s of[-1,1])box(s*2.72,h-.45,z,.34,1.35,1.52,[.86,.8,.7],0)}
  for(const[z,r]of[[ST[0],6],[ST[1],4.4],[ST[2],4.8]]){E.fix(m.cyl,T(0,Hr(0,z)-1.3,z,0,[r+.35,1.27,r+.35]),MB,0);E.fix(m.disc,T(0,Hr(0,z)+.012,z,0,[r,1,r]),[.86,.81,.73],2);E.fix(m.torus,T(0,Hr(0,z)+.0,z,0,[r,.5,r]),GOLD,5)}
  const y=Hr(0,-47);for(let i=0;i<4;i++)E.fix(m.cyl,T(0,y-1.9,-47,0,[9-i*.4,1.9-.0+i*.0-(.6-i*.2),9-i*.4]),MB,0);E.fix(m.disc,T(0,y+.012,-47,0,[7.7,1,7.7]),[.86,.81,.73],2);
  for(let i=0;i<8;i++){const a=(i+.5)*PI/4;col(Math.sin(a)*6.4,y,-47+Math.cos(a)*6.4,5.6,.42,0,E.fix)}E.fix(m.ring,T(0,y+5.6,-47,0,[.64,1,.64]),MB,0);
  for(let i=0;i<16;i++){const a=i*PI/8;E.fix(m.shard,T(Math.sin(a)*6.5,y+6.75,-47+Math.cos(a)*6.5,a,[1.4,.7,1.4]),GOLD,5)}
  for(let i=0;i<3;i++)E.fix(m.cyl,T(0,y-.02,-47,0,[1.7-i*.3,.24*(i+1),1.7-i*.3]),MB,0);
  gate(0,Hr(0,ST[1]),ST[1]-3,0,1.0);gate(0,Hr(0,ST[2]),ST[2]-3.4,0,1.0);dress()},
 tick(t,G,L){const y=Hr(0,-47);if(G.step<4){order(oi,0,y+2.9,-47,1.5,t,.4)}else E.spark(0,y+2.6,-47,9,.5,.32,.12);beam(0,y+.6,-47,1.9,30,[1.1,.75,.32],.55);
  if(G.step<2)portal(0,Hr(0,ST[1]),ST[1]-3,0,1,c,t,1.1);if(G.step<3)portal(0,Hr(0,ST[2]),ST[2]-3.4,0,1,c,t,1.1);
  for(const s of[-1,1]){if(G.hero.z>-30){W.fire(s*2.45,Hr(0,-8.6),-8.6,t,L,.8)}else W.fire(s*3,y,-42.6,t,L,1);}live(t,G,L);const P=W.ppl[G.realm]||[];for(const q of P)W.man(q.k,q.x,q.y,q.z,W.turn(G,q.x,q.z,q.b),1.04,W.see(G),W.tk(G,q.k)*(Math.abs(G.hero.z-q.z)<8?1:0))},
 block(p){let w=2.05;for(const[z,r]of[[ST[0],5.4],[ST[1],3.9],[ST[2],4.2],[-47,5.6]]){const d=p.z-z;if(Math.abs(d)<r)w=Math.max(w,Math.sqrt(r*r-d*d))}p.x=cl(p.x,-w,w);const st=p.step;const lim=st<1?ST[0]-3.2:st<2?ST[1]-2:st<3?ST[2]-2.4:-51.5;p.z=cl(p.z,lim,25);for(const q of W.ppl['ham'[oi]])push(p,q.x,q.z,.75);push(p,0,-47,2.3);if(oi==2){push(p,0,ST[0]-.6,1.15)}if(p.z<ST[1]+1.4&&p.z>ST[1]-4.6||p.z<ST[2]+1&&p.z>ST[2]-5)p.x=cl(p.x,-1.4,1.4)}});
/* Гермес: мармуровий міст над морем */
W.h=realm({top:[.045,.15,.42],mid:[.2,.4,.68],hor:[.85,.62,.42],sun:[-.6,.38,.6],sc:[1.7,1.18,.72],am:[.17,.23,.35],gr:[.2,.27,.36],fog:.0045,star:0,cl:1,mt:.55,mc:[.2,.3,.55],sr:18},()=>{
 E.fix(m.plane,T(0,-3.2,0,0,[700,1,700]),[.01,.13,.24],3);
 for(let z=20;z>-38;z-=6){for(const s of[-1,1]){E.fix(m.arch,T(s*2.35,-3.6,z,PI/2,[2.1,2.6,.7]),MB,0)}box(0,-2.6,z-3,5,4.2,1.2,[.8,.75,.66],8)}
 for(const s of[1]){stat("hermes",s*3.6,Hr(0,ST[2]),ST[2]+.4,-s*1.0,1.15,.9)}
 for(const[x,z,s]of[[-34,-30,7],[40,-14,8],[-46,14,9],[30,-70,10],[-22,-86,9],[62,-58,12],[-72,-48,13]]){E.fix(m.rock,T(x,-4,z,x,[s,s*.5,s*.8]),[.66,.55,.42],8);E.fix(m.rock,T(x+s*.3,-3.6,z-s*.3,x+2,[s*.6,s*.75,s*.6]),[.7,.6,.47],8);for(let i=0;i<5;i++)cyp(x+(rnd()-.5)*s,z+(rnd()-.5)*s*.7,.9+rnd()*.5,s*.5-4.6);if(s<10){const y=s*.5-3.6;for(let i=0;i<4;i++)col(x-1.8+i*1.2,y,z+s*.2,3,.2,0,E.fix);box(x,y+3.15,z+s*.2,4.4,.35,.8);E.fix(m.ped,T(x,y+3.3,z+s*.2,0,[2.3,.8,.8]),MB,0)}}
},(t,G,L)=>{for(let i=0;i<9;i++){const a=t*.22+i*.7,r=14+i*2.6,x=Math.sin(a)*r,z=-12+Math.cos(a)*r,y=7+i*.9+Math.sin(t+i)*.6,f=Math.sin(t*7+i*2)*.6;for(const s of[0,PI])E.put(m.wing,T(x,y,z,-a+PI/2+s,[.9,.5,.9],s?f*0:0,1.1+f*(s?1:1)),[1,1,1],7,-.15)}},[.4,.7,1.5],0);
/* Гіппократ: цілющий сад Коса */
W.a=realm({top:[.07,.18,.42],mid:[.27,.44,.64],hor:[.9,.72,.46],sun:[-.65,.5,.45],sc:[1.75,1.28,.74],am:[.15,.2,.25],gr:[.24,.24,.12],fog:.0055,star:0,cl:.8,mt:1,mc:[.18,.3,.36],sr:19},()=>{
 E.fix(m.plane,T(0,-.75,0,0,[420,1,420]),[.2,.33,.09],1);
 const pl=(x,z,s)=>{E.fix(m.trunk,T(x,-.9,z,1,[s*2.6,s*1.5,s*2.6]),[.5,.43,.33],8);for(let i=0;i<15;i++){const a=i*2.4,r=i?Math.sqrt(i)*s*1.02:0;const M=T(x+Math.sin(a)*r,s*(5.2-.12*i+rnd()*.6),z+Math.cos(a)*r,a,s*(1.35+.4*rnd())),C=[.15+.05*rnd(),.23+.06*rnd(),.055];E.fix(m.blob,M.map((v,i)=>i<11?v*.8:v),C.map(v=>v*.7),4);E.fix(m.leaf,M,C,4);E.fix(m.leaf,T(M[12],M[13],M[14],a+2,s*1.7),C,4)}};
 pl(-9.8,2,1.6);pl(11.5,-24,1.4);stat("hippo",3.7,Hr(0,ST[2]),ST[2]+.2,-1.05,1.15,.9);
 for(let i=0;i<46;i++){const s=i%2?1:-1,z=24-i*1.75,x=s*(8+rnd()*15);if(Math.hypot(x+9.8,z-2)<7||Math.hypot(x-11.5,z+24)<6)continue;i%4==0?cyp(x,z,1.1+rnd()*.5,-.75):tree(x,z,.9+rnd()*.6,-.75,[.16,.22,.08])}for(let i=0;i<900;i++){const s=i%2?1:-1,z=26-rnd()*68,x=s*(2.95+Math.pow(rnd(),1.7)*13);if(Math.hypot(x,z-4)<6.6||Math.hypot(x,z+13)<5||Math.hypot(x,z+29)<5.4)continue;grass(x,z,-.77,1.1+.6*rnd(),[.17,.25,.06])}
 for(let i=0;i<150;i++){const s=i%2?1:-1,z=24-rnd()*66,x=s*(3.6+rnd()*2.6);if(Math.hypot(x,z-4)<6.8)continue;const c=[[.6,.28,.9],[1,.85,.3],[1,.45,.55],[.95,.95,1]][i%4];E.fix(m.blob,T(x,-.55,z,i,[.32,.3,.32]),[.12,.2,.06],4);E.fix(m.leaf,T(x,-.55,z,i,[.36,.36,.36]),[.13,.23,.06],4);for(let k=0;k<4;k++)E.fix(m.sph,T(x+(rnd()-.5)*.5,-.22+rnd()*.12,z+(rnd()-.5)*.5,0,.055),c,7,-.2)}
 for(let i=0;i<20;i++){const a=rnd()*6;E.fix(m.rock,T((i%2?1:-1)*(5+rnd()*14),-.7,20-rnd()*60,a,[.5+rnd(),.4+rnd()*.6,.5+rnd()]),STN,8)}
},(t,G,L)=>{for(let i=0;i<14;i++){const a=t*.5+i*1.7,x=Math.sin(a*.7+i)*5+Math.sin(i*9)*3,z=8-i*3.4+Math.cos(a)*2,y=1.2+Math.sin(a*1.6+i)*.6,f=Math.sin(t*13+i)*.9,c=i%2?[1,.7,.2]:[.5,.7,1];for(const s of[0,PI])E.put(m.sph,T(x,y,z,a+s,[.13,.012,.1],0,.6+f*.7).map((v,j)=>j==12?v+Math.cos(a+s)*.1:j==14?v-Math.sin(a+s)*.1:v),c,7,0)}flies(t,30,0,0,-10,16,4,[1,.85,.4]);
 const g=G.sim&&G.sim.k=="a"?G.sim:null,n=g?g.lit:G.step>0?8:0,y=.0;const b=g?g.beat:Math.max(0,Math.sin(t*2.6))**6;E.put(m.cyl,T(0,y,ST[0],0,[.7,.95,.7]),MB,0);E.put(m.torus,T(0,y+.95,ST[0],0,[.72,1,.72]),GOLD,5);
 E.put(m.heart,T(0,y+1.6+Math.sin(t)*.04,ST[0],Math.sin(t*.5)*.5,.33+.07*b),[.62,.03,.025],0,.25+1.1*b);for(const s of[-1,1])E.put(m.wing,T(s*.3,y+1.6,ST[0],s>0?0:PI,1.5,0,-.25+Math.sin(t*2)*.08),GOLD,5);E.spark(0,y+1.62,ST[0],3.2+2*b,.8,.12,.08);L.unshift([0,y+2,ST[0]+.8,2.2+2*b,[1,.25,.15]]);
 for(let i=0;i<8;i++){const a=i*PI/4+PI/8,x=Math.sin(a)*4.4,z=ST[0]+Math.cos(a)*4.4;if(i<n){W.fire(x,y,z,t,L,.62)}else E.put(m.bowl,T(x,y,z,0,.62),GOLD,5)}
 if(g&&g.on){const r=g.r;E.put(m.torus,T(0,y+.06,ST[0],0,[1.5,1.1,1.5]),[1.6,1.0,.3],7,.2);E.put(m.torus,T(0,y+.08,ST[0],0,[r,.9,r]),[1.4,1.5,1.7],7,.4)}},[1.4,.75,.35],1);
/* Музи: нічний гай Гелікону */
/* вісім муз півколом, Калліопа, найстарша, посередині */
W.musePos=[-1.8,-1.34,-.88,-.42,.42,.88,1.34,1.8,0].map((a,i)=>i==8?{x:0,z:ST[0]-.6,a:0,s:1.32}:{x:Math.sin(a)*5,z:ST[0]-Math.cos(a)*5,a:a*.75,s:1.12});
W.m_=0;W.mu=realm({top:[.012,.022,.12],mid:[.05,.07,.3],hor:[.2,.2,.42],sun:[.42,.6,.62],sc:[.72,.85,1.3],am:[.1,.125,.27],gr:[.08,.07,.17],fog:.008,star:1.5,cl:.45,mt:1.1,mc:[.05,.05,.17],moon:[-.34,.4,-.85],sr:19},()=>{
 E.fix(m.plane,T(0,-.75,0,0,[420,1,420]),[.1,.18,.13],1);E.fix(m.cyl,T(0,-1.28,ST[0]+1,0,[9.4,1.27,9.4]),MB,0);E.fix(m.disc,T(0,.004,ST[0]+1,0,[9.1,1,9.1]),[.75,.73,.8],2);for(let i=0;i<700;i++){const s=i%2?1:-1,z=26-rnd()*68,x=s*(2.95+Math.pow(rnd(),1.7)*14);if(Math.hypot(x,z-5)<9.9||Math.hypot(x,z+13)<5||Math.hypot(x,z+29)<5.4)continue;grass(x,z,-.77,1.1+.6*rnd(),[.09,.15,.09])}
 W.musePos.forEach((q,i)=>{E.fix(m.cyl,T(q.x,0,q.z,0,[.62,.7,.62]),MB,0);E.fix(m.torus,T(q.x,.6,q.z,0,[.63,.6,.63]),GOLD,5)});
 for(let i=0;i<54;i++){const s=i%2?1:-1,z=26-i*1.45,x=s*(11.5+rnd()*13);i%3?tree(x,z,1+rnd()*.8,-.75,[.1,.15,.1]):cyp(x,z,1.2+rnd()*.6,-.75)}
 for(const s of[1])stat(s>0?"museA":"museC",s*3.7,Hr(0,ST[2]),ST[2]+.3,-s*1.0,1.15,.9);
},(t,G,L)=>{const g=G.sim&&G.sim.k=="m"?G.sim:null,n=g?g.lit:G.step>0?9:0;W.musePos.forEach((q,i)=>{const w=g&&g.glow[i]||0;W.man(['museB','museA','museC'][i%3],q.x,.7,q.z,-q.a,q.s,[G.hero.x*.5,1.9,G.hero.z+2],i==8&&W.tk(G,'muse')||w>.35?.6:0,i,w*.55);if(w>.02){E.spark(q.x,2,q.z+.3,5*w,.6,.45,.2);if(L.length<6)L.unshift([q.x*.86,2.4,q.z+1.2,3*w,[1,.7,.35]])}
  if(i<n)for(let k=0;k<9;k++){const a=k*PI*2/9+t*.5;E.spark(q.x+Math.sin(a)*.36,.7+q.s*2.02+Math.sin(t+i)*.03,q.z+Math.cos(a)*.36,.3+.12*Math.sin(t*3+k),1,.8,.35,1)}});flies(t,70,0,0,-8,19,5,[.7,.75,1])},[.8,.55,1.6],2);
W.r={h:W.h,a:W.a,m:W.mu};
/* ---------- політ Гермеса ---------- */
W.fly={sky:{...W.h.sky,sun:[-.35,.3,.6],mt:.5},ground:()=>0,center:[0,0,0],block(){},build(){E.fix(m.plane,T(0,-9,0,0,[800,1,800]),[.01,.13,.26],3)},
 tick(t,G,L){const f=G.sim;if(!f)return;for(const o of f.ob){if(o.k=="ray"){E.put(m.shard,T(o.x,o.y,o.z,t*2+o.s,[2.2,.9,2.2],0,.3),[1,.76,.34],5,.7);E.spark(o.x,o.y+.2,o.z,3,.6,.4,.12);E.spark(o.x,o.y+.2,o.z,1.5+.5*Math.sin(t*6+o.s),1,.9,.6,1)}
  else if(o.k=="storm"){for(let i=0;i<6;i++)E.put(m.blob,T(o.x+Math.sin(i*2.1)*1.25,o.y+Math.cos(i*3.3)*.45,o.z+Math.cos(i*2.1)*.8,i+t*.2,1.05+.2*Math.sin(i)),[.13,.13,.24],8);if(Math.sin(t*9+o.s*5)>.86){E.spark(o.x,o.y,o.z+.8,6,.55,.6,1.2);E.spark(o.x,o.y-.6,o.z+1,2.6,1,1,1.4,1)}}
  else if(o.k=="ring"){E.put(m.torus,T(o.x,o.y,o.z,0,[2.1,2.6,2.1],PI/2),GOLD,5,.15)}
  else if(o.k=="isle"){const s=o.s;E.put(m.rock,T(o.x,-9.5,o.z,s,[s,s*.55,s*.8]),[.68,.56,.43],8);E.put(m.rock,T(o.x+s*.3,-9,o.z-s*.2,s+2,[s*.6,s*.85,s*.6]),[.7,.6,.47],8);for(let i=0;i<5;i++)E.put(m.cyp,T(o.x+Math.sin(i*2+s)*s*.5,-9.8+s*.5,o.z+Math.cos(i*2.6)*s*.35,i,1.1),[.07,.16,.07],4);const y=-9.2+s*.55;for(let i=0;i<4;i++)col(o.x-2.4+i*1.6,y,o.z+s*.25,4,.26);E.put(m.box,T(o.x,y+4.2,o.z+s*.25,0,[6,.45,1.1]),MB,0);E.put(m.ped,T(o.x,y+4.4,o.z+s*.25,0,[3.1,1.1,1.1]),MB,0)}
  else if(o.k=="puff"){for(let i=0;i<4;i++)E.spark(o.x+i*1.6-2.4,o.y+Math.sin(i*2),o.z,5.5,.1,.095,.11)}}}};
W.ss=ss;W.kit={box,tree,rnd,portal,gate,push,GOLD};
/* ---------- герой ---------- */
W.hero=(h,t,fl)=>{const y=h.y+(fl?0:Math.abs(Math.cos(h.ph))*.035*h.v-.02*h.v),lean=fl?.8+h.py*.25:h.v*.07,B=T(h.x,y,h.z,h.a,1.02,lean,fl?h.px*-.5:Math.sin(h.ph)*.02*h.v);
 E.walk=[h.ph,h.v,fl?1:0,0];const she=W.she;E.put(she?m.heroine:m.hero,B,[.035,.085,.36],6,0,0,[fl?0:cl(h.look||0,-.8,.8),fl?-.55:0],she?[...HR.f,2]:[...HR.b,0]);
 if(fl)for(const s of[-1,1])E.put(m.wing,E.mul(B,T(s*.12,she?.16:.22,she?-.3:-.34,s>0?.35:PI-.35,1.35,-.9,-.25+Math.sin(t*15)*.4)),GOLD,5,.1);
 const c=Math.cos(h.a),d=Math.sin(h.a),lx=h.x-.31*c+.38*d,lz=h.z+.31*d+.38*c;const ly=y+(fl?.9:1.1);if(!fl)E.spark(lx,ly,lz,.95+.06*Math.sin(t*9),.3,.15,.04);return[lx+d*.3,ly+.25,lz+c*.3,1.5+.1*Math.sin(t*9),[1,.6,.25]]};
})();
