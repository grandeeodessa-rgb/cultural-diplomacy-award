/* Аркадія сьогодні: одеська алея від квіткової арки до дзвона над морем. Екрани показують справжній фільм про Аркадію. */
(function(){"use strict";
const E=ENG,W=WORLD,T=E.trs,PI=Math.PI,M=new Proxy({},{get:(_,k)=>W.m[k],set:(_,k,v)=>{W.m[k]=v;return true}}),{box,tree,rnd,portal,gate,push,GOLD}=W.kit,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const WH=[.93,.92,.88],GRN=[.40,.375,.345],DK=[.05,.055,.07];
/* зупинки: екран стоїть у (x,z), повернутий на a */
const S=W.now6=[{x:5.7,z:9.5},{x:-5.7,z:3},{x:5.7,z:-4},{x:-5.7,z:-14},{x:5.7,z:-23},{x:3.1,z:-39}].map((q,i)=>({...q,i,b:i==5?.45:0,a:q.x>0?-.62:.62}));
const BELL=W.bellAt={x:0,z:-41.5};let G2;
const frond=()=>M.frond||(M.frond=E.grid((u,v)=>{const x=(u-.5)*2,w=.34*Math.sin(Math.min(1,v*1.05+.08)*PI)*(1+.5*Math.abs(Math.sin(v*46)));return[x*w,v*1.0*(1-v*.75)-Math.abs(x)*w*.55,v*2.7,.6+.4*v,1]},4,30));
const palm=(x,z,h)=>{E.fix(M.cyl,T(x,-.1,z,0,[.19,h,.19]),[.42,.31,.2],8);E.fix(M.sph,T(x,h,z,0,[.34,.4,.34]),[.36,.27,.14],8);for(let i=0;i<15;i++)E.fix(frond(),T(x,h+.1,z,i*2.4,1.05+.2*rnd(),i%3*.28-.35),[.17,.3,.07],4)};
const pine=(x,z,s)=>{tree(x,z,s*1.25,0,[.07,.16,.075])};
const bloom=[[.62,.1,.42],[.8,.28,.62],[.42,.1,.5],[.9,.55,.8]];
const hot=(x,z,w,d,h,n)=>{/* готель із балконами */box(x,h/2,z,w,h,d,[.86,.84,.8],17);for(let i=0;i<n;i++){const y=(i+.6)*h/n;box(x,y,z+d/2+.55,w+.3,.22,1.2,WH);box(x,y+.45,z+d/2+1.08,w+.2,.6,.06,[.82,.8,.76]);for(let k=0;k<=5;k++)box(x-w/2+k*w/5,y+.5*h/n,z+d/2+.5,.16,h/n,1.1,WH)}box(x,h+.4,z,w+.8,.8,d+1.6,WH);box(x,h/2,z+d/2+.9,w*.16,h+2.6,1.4,WH)};
W.now={sky:{top:[.05,.19,.55],mid:[.24,.47,.8],hor:[.5,.66,.8],sun:[-.5,.72,.5],sc:[1.95,1.72,1.35],am:[.25,.32,.42],gr:[.3,.28,.24],fog:.0022,star:0,cl:.55,mt:0,sr:19},
 start:[0,18.2,PI],ground:(x,z)=>.45*W.ss(-33.2,-35,z),center:[0,0,-13],
 build(){
  E.fix(M.plane,T(0,-3.4,-250,0,[700,1,420]),[.015,.13,.2],3);
  E.fix(M.plane,T(0,-.06,30,0,[320,1,146]),[.16,.24,.09],1);          /* зелені схили */
  E.fix(M.plane,T(0,-2.9,-48,0,[320,1,22]),[.72,.6,.41],1);           /* пляж */
  E.fix(M.plane,T(0,0,-5,0,[15,1,62]),GRN,2);for(const s of[-1,1])box(s*7.65,.12,-5,.35,.3,62,WH);
  for(let i=0;i<30;i++)box(0,.004,25-i*2.05,15,.02,.07,[.42,.4,.38]);
  /* античні ворота, з яких герой виходить у наш час */
  gate(0,0,25.4,0,1.05);
  /* квіткова арка */
  for(const s of[-1,1]){box(s*5.6,2.1,14,1.5,4.2,3.4,[.88,.86,.81]);box(s*4.7,2.1,14,.12,4.2,2.6,[1,.74,.3],5)}box(0,4.55,14,13.4,.8,3.9,[.13,.13,.14]);
  for(let i=0;i<330;i++){const top=i%3,x=(rnd()-.5)*14.2,z=14+(top==0?(rnd()-.5)*4.4:top==1?2.15:-2.15),y=top==0?5.5+rnd()*.35:4.35+rnd()*1.35,c=bloom[i%4];if(i%2)E.fix(M.leaf,T(x,y,z,i,.36+.2*rnd()),[.13,.26,.07],4);E.fix(M.leaf,T(x,y+.06,z+(top==1?.12:top==2?-.12:0),i*2,.4+.26*rnd()),c,4)}
  for(const s of[-1,1])for(let i=0;i<46;i++){E.fix(M.leaf,T(s*(6.55+rnd()*.35),.2+i*.095,14+(rnd()-.5)*4,i,.42+.2*rnd()),i%4?bloom[i%4]:[.13,.26,.07],4)}
  /* фонтани */
  for(const s of[-1,1]){box(s*2.35,.33,-1,.42,.66,16.4,WH);box(0,.33,-1+s*8.1,5.1,.66,.42,WH)}E.fix(M.plane,T(0,.47,-1,0,[4.4,1,16]),[.02,.27,.36],3);
  /* «I ⚓ arcadia» */
  box(-10.9,.3,-5.4,8.4,.6,1.7,WH,0,.62);for(let i=0;i<13;i++)E.fix(M.quad,T(-10.9+Math.sin(.62)*(.24-i*.04),1.62,-5.4+Math.cos(.62)*(.24-i*.04),.62,[4,1,1]),i?[.8,.79,.76]:[1,1,1],15);
  /* старий фасад */
  const fx=-12.2,cr=[.78,.66,.47];box(fx-2.5,3.7,-19,5,7.4,17,cr,0);box(fx+.1,7.3,-19,.7,.5,17.6,WH);box(fx+.15,7.75,-19,1,.3,18,WH);box(fx+.05,.5,-19,.5,1,17.3,[.6,.54,.45]);
  for(let i=0;i<5;i++){const z=-12.4-i*3.3;box(fx+.02,2.55,z,.16,3.1,1.8,[.1,.09,.08],17);E.fix(M.disc,T(fx+.105,4.1,z,PI/2,[.9,1,.9],PI/2),[.1,.09,.08],17);E.fix(M.arch,T(fx+.1,4.1,z,PI/2,[.9,.9,.5]),WH,0);for(const s of[-1,1])box(fx+.13,2.55,z+s*1.02,.22,3.1,.22,WH);for(const k of[-.3,.3])box(fx+.13,2.9,z+k,.08,3.6,.07,[.26,.14,.07]);box(fx+.15,7.0,z+1.65,.55,.4,.4,WH);box(fx+.1,3.6,z+1.65,.3,6.6,.7,[.86,.76,.58])}
  for(let i=0;i<4;i++)box(fx+1.6-i*.34,.1+i*.18,-19,2.2-i*.5,.2+i*.02,5,[.72,.69,.64]);
  /* місто: скляні вежі та готель */
  box(-27,23,16,12,46,14,[.12,.24,.36],17);box(-21,8,20,9,16,18,[.14,.26,.36],17);box(30,17,8,11,34,12,[.13,.25,.36],17);box(44,24,-8,12,48,12,[.12,.22,.34],17);box(-40,19,-10,12,38,12,[.14,.25,.35],17);
  hot(27,-19,20,9,19,8);box(17.2,2.2,-20,2,4.4,24,[.86,.85,.82]);box(16.1,1.5,-14,.12,2.6,4,[.5,.03,.13]);box(16.1,1.5,-22,.12,2.6,4,[.03,.3,.27]);
  /* кав'ярні */
  for(let i=0;i<4;i++){const z=5-i*4.4;E.fix(M.cyl,T(10.8,0,z,0,[.05,2.7,.05]),WH,0);E.fix(M.cone,T(10.8,2.45,z,.4,[1.75,.7,1.75]),i%2?[.05,.32,.27]:[.9,.88,.82],8);E.fix(M.cyl,T(10.8,.72,z,0,[.6,.05,.6]),WH,0);for(const s of[-1,1]){box(10.8+s*.95,.44,z,.42,.06,.42,[.33,.2,.1]);box(10.8+s*1.13,.75,z,.06,.6,.42,[.33,.2,.1])}}
  /* мис із новим містом по той бік затоки */
  for(let i=0;i<9;i++)E.fix(M.rock,T(-34-i*9,-4,-118-i*9,i*1.3,[13,4.6+i*.7,11]),[.55,.47,.33],8);for(let i=0;i<30;i++){const x=-28-rnd()*70;E.fix(M.blob,T(x,-1.2+(-x-28)*.05,-104+(x+28)*.75-rnd()*8,i,[4.5,3.4,4]),[.09,.17,.06],4)}
  for(let i=0;i<13;i++){const x=-30-i*6.2,h=15+((i*37)%23);box(x,h/2-1,-120-i*6-(i%3)*7,5.2+(i%3),h,6,[[.12,.24,.38],[.3,.31,.33],[.16,.28,.36]][i%3],17,.3)}
  /* дерева, пальми, клумби */
  for(const[x,z,h]of[[8.6,17.5,5.6],[-8.6,17.5,5.4],[8.7,-9.5,5.2],[8.7,-28,5.8],[-8.7,-29.5,5.4],[8.6,-1,5]])palm(x,z,h);
  for(const[x,z,s]of[[-10,9,1.3],[-20,5,1.7],[-21,-4,1.7],[-17.5,-8.6,1.2],[14.5,14,1.5],[13.6,8,1.2],[13.5,-9,1.2],[-12,-31,1.3],[13.5,-32,1.3],[-17,12,1.6],[19,-2,1.7],[-18,-31,1.6],[20,-33,1.5]])pine(x,z,s);
  for(let i=0;i<42;i++){const s=i%2?1:-1,z=24-i*1.36;if(s<0&&z<-10&&z>-28||Math.abs(z-14)<3)continue;box(s*7.95,.3,z,.8,.6,1.5,[.84,.82,.78]);E.fix(M.leaf,T(s*7.95,.75,z,i,.52),[.13,.25,.07],4);E.fix(M.leaf,T(s*7.95,.86,z,i+2,.46),bloom[(i>>1)%4],4)}
  for(let i=0;i<520;i++){const s=i%2?1:-1,z=27-rnd()*58,x=s*(8.8+rnd()*11);W.grass(x,z,-.08,1+.5*rnd(),[.17,.27,.07])}
  /* екрани */
  for(const q of S){box(q.x,q.b+.12,q.z,1.7,.26,.8,DK,0,q.a);const m=T(q.x,q.b+2.05,q.z,q.a,[2.12,3.66,.24]);E.fix(M.box,m,DK,0);E.fix(M.box,T(q.x,q.b+3.93,q.z,q.a,[2.2,.09,.32]),GOLD,5);E.fix(M.box,T(q.x,q.b+.2,q.z,q.a,[2.2,.07,.32]),GOLD,5)}
  /* тераса, перила, дзвін */
  E.fix(M.cyl,T(0,-3.4,-40,0,[8.3,3.83,8.3]),[.83,.81,.76],0);E.fix(M.disc,T(0,.455,-40,0,[8,1,8]),GRN,2);for(let i=0;i<3;i++)box(0,.075+i*.15,-32.95-i*.55,8.4,.15,3,WH);
  for(let i=0;i<=22;i++){const a=PI/2+.42+i*(PI-.84)/22,x=Math.sin(a)*7.8,z=-40+Math.cos(a)*7.8;E.fix(M.cyl,T(x,.45,z,0,[.035,1.12,.035]),DK,0)}
  for(let i=0;i<22;i++){const a=PI/2+.42+(i+.5)*(PI-.84)/22,x=Math.sin(a)*7.8,z=-40+Math.cos(a)*7.8;for(const y of[.85,1.2,1.56])E.fix(M.box,T(x,y,z,a,[.83,.045,.045]),DK,0)}
  for(const s of[-1,1]){E.fix(M.cyl,T(s*1.25,.45,BELL.z,0,[.11,3.3,.11]),WH,0);E.fix(M.sph,T(s*1.25,3.82,BELL.z,0,.17),GOLD,5)}E.fix(M.arch,T(0,3.55,BELL.z,0,[1.14,.5,.3]),GOLD,5);box(0,3.6,BELL.z,2.6,.13,.16,WH);box(0,.52,BELL.z,3.4,.16,1.2,WH);
  M.bell=M.bell||E.lathe([[0,0],[.13,0],[.2,-.07],[.24,-.2],[.27,-.48],[.33,-.72],[.45,-.9],[.5,-.96],[.47,-1],[.4,-.93],[.0,-.85]],36);
  /* пірс і хвилерізи */
  box(-34,-2.7,-74,4,1.6,52,[.62,.6,.56]);for(let i=0;i<9;i++)box(-34,-1.2,-52-i*5.4,.12,1.7,.12,WH);box(30,-3,-80,3,1.4,40,[.5,.48,.45]);
  for(let i=0;i<14;i++){const x=-30+i*4.6;if(Math.abs(x)<9)continue;E.fix(M.cone,T(x,-1.1,-47-(i%3)*2,0,[1.3,.5,1.3]),i%2?[.9,.88,.8]:[.1,.35,.6],8);E.fix(M.cyl,T(x,-2.9,-47-(i%3)*2,0,[.04,2,.04]),WH,0)}
 },
 tick(t,G,L){G2=G;portal(0,0,25.4,PI,1.05,[.5,.62,1.1],t,.9);const now=G.nowV??-1;
  for(const q of S){const s=Math.sin(q.a),c=Math.cos(q.a),on=q.i==now&&E.vready;E.put(M.quad,T(q.x+s*.14,q.b+2.05,q.z+c*.14,q.a,[1.0,1.8,1]),[q.i,on?1:0,0],16,G.mem[q.i]?.12:0);if(!G.mem[q.i]){const y=q.b+4.45+Math.sin(t*2+q.i)*.1;E.put(M.shard,T(q.x,y,q.z,t*1.4,[1.1,.38,1.1]),GOLD,5,.5)}}
  /* струмені фонтанів */
  for(let j=0;j<5;j++){const z=5.2-j*3.1,h=1.7+.35*Math.sin(t*.9+j*1.3);for(let i=0;i<34;i++){const p=(t*.62+i/34+j*.13)%1,a=i*2.4,r=p*.62*(.4+.6*((i*.37)%1)),y=.5+4*h*p*(1-p),X=Math.sin(a)*r,Z=z+Math.cos(a)*r,ce=G.camN?G.camN.e:[0,9,0];if(Math.hypot(ce[0]-X,ce[1]-y,ce[2]-Z)<4.2)continue;E.put(M.sph,T(X,y,Z,0,[.017+.018*p,.03+.02*p,.017+.018*p]),[.82,.93,1],7,.25)}E.spark(0,.9+h*.4,z,1.5,.10,.13,.15)}
  /* дзвін */
  const b=G.ring||0,sw=Math.sin(t*4.6)*.34*b;E.put(M.bell,T(0,3.45,BELL.z,0,1.45,sw),[1,.7,.3],5,.12+b*.3);E.put(M.sph,T(0,3.45-1.45*Math.cos(sw*1.5),BELL.z-1.45*Math.sin(sw*1.5),0,.1),GOLD,5);
  if(b>.02)for(let i=0;i<3;i++){const p=(t*.45+i/3)%1;E.add(M.torus,T(0,2.6,BELL.z,0,[1+p*9,.35,1+p*9]),[1.1*(1-p)*b,.8*(1-p)*b,.35*(1-p)*b],7,0)}
  /* чайки */
  for(let i=0;i<8;i++){const a=t*.2+i*.8,r=13+i*3,x=Math.sin(a)*r,z=-44+Math.cos(a)*r*.7,y=7+i*.9+Math.sin(t+i)*.6,f=Math.sin(t*6+i*2)*.55;for(const s of[0,PI])E.put(M.wing,T(x,y,z,-a+PI/2+s,[.8,.45,.8],0,1.1+f*(s?1:1)),[1,1,1],7,-.15)}
  /* вітрильники */
  for(let i=0;i<3;i++){const x=-60+((i*47+t*.7)%130),z=-120-i*26,y=-3.2+Math.sin(t+i)*.1;E.put(M.box,T(x,y+.3,z,0,[5,.8,1.4]),WH,0);E.put(M.cone,T(x,y+.9,z,0,[1.9,7.5,.12]),[1,.98,.93],7,-.1)}
  W.man('hermes',-2.4,0,10.6,W.turn(G,-2.4,10.6,.3),1.04,W.see(G),W.tk(G,'hermes'))},
 block(p){let w=6.7;if(p.z<-32.4)w=p.z<-34?7.2:4;p.x=cl(p.x,-w,w);p.z=Math.min(p.z,23.6);if(p.z<-34){const d=Math.hypot(p.x,p.z+40);if(d>7.2){p.x*=7.2/d;p.z=-40+(p.z+40)*7.2/d}}
  if(p.z<7.9&&p.z>-9.9&&Math.abs(p.x)<3){const a=3-Math.abs(p.x),b=7.9-p.z,c=p.z+9.9;if(a<b&&a<c)p.x=p.x<0?-3:3;else if(b<c)p.z=7.9;else p.z=-9.9}
  if(Math.abs(p.z-14)<2.2)p.x=cl(p.x,-4.3,4.3);for(const q of S)push(p,q.x,q.z,1.15);push(p,-2.4,10.6,.75);for(const s of[-1,1])push(p,s*1.25,BELL.z,.4);push(p,0,BELL.z,1.0)}};
W.r.n=W.now;
/* шлях алеєю в обхід фонтанів */
W.nowRoute=(h,x,z)=>{const p=[],k=(Math.abs(x)>1?x:h.x||1)>0?1:-1;if(h.z>7.5&&z<7.5)p.push([k*(Math.abs(h.x)<4?3.9:3.9),8.6]);if(z<-9.5&&h.z>-9.5)p.push([k*3.9,-10.4]);if(h.z<-9.5&&z>-9.5)p.push([k*3.9,-10.4]);if(h.z<7.5&&z>8)p.push([k*3.9,8.6]);if(z<-34&&h.z>-31)p.push([0,-30]);p.push([x,z]);return p};
/* напис із якорем */
W.letters=()=>{const c=document.createElement("canvas");c.width=1024;c.height=256;const k=c.getContext("2d");k.fillStyle="#fff";k.textBaseline="alphabetic";k.font="900 238px Rockwell, 'Roboto Slab', Georgia, serif";k.fillText("I",28,222);k.font="900 226px Arial, Helvetica, sans-serif";const w=k.measureText("arcadia").width;k.save();k.translate(320,222);k.scale(Math.min(1,690/w),1);k.fillText("arcadia",0,0);k.restore();
 k.strokeStyle=k.fillStyle="#c00";k.lineCap="round";k.lineWidth=30;const X=214;k.beginPath();k.arc(X,42,20,0,7);k.lineWidth=17;k.stroke();k.lineWidth=30;k.beginPath();k.moveTo(X,66);k.lineTo(X,212);k.moveTo(X-42,92);k.lineTo(X+42,92);k.stroke();k.beginPath();k.arc(X,142,72,.25,PI-.25);k.stroke();for(const s of[-1,1]){k.beginPath();k.moveTo(X+s*96,162);k.lineTo(X+s*76,112);k.lineTo(X+s*40,158);k.fill()}return c};
})();
