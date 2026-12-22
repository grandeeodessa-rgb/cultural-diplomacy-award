/* Політ у сучасну Аркадію: злет над храмом, прильот у справжнє відео, прохід біля корабля, щит нагород, вінець.
   now/film.mp4: 480×864, 73 с. Герой малюється рушієм на прозорому полотні #gl над відео; пікселі відео не змінюються. */
{"use strict";
const G=GAME,E=ENG,W=WORLD,{A,HZ,X,K,fade,place,acts,goal,crown,hidePanels}=G.kit,$=i=>document.getElementById(i),PI=Math.PI,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
const VW=480,VH=864,FOC=678,SRC="now/film.mp4",T_CUT=5.2,T_SHIP=59.972,T_FIN=65.1;
const cv=$("gl"),v=$("fv"),fb=$("fb"),fc=$("fc"),fi=$("fi"),hint=$("fh");
const F=G.flight={ph:"",t:0,vt:0,op:0,s:0,Z:1,view:{}};
/* ---------- завантаження заздалегідь, під час гри ---------- */
let blob=null,asked=0;
F.preload=()=>{if(asked)return;asked=1;(async()=>{for(let i=0;i<3&&!blob;i++){try{const r=await fetch(SRC);if(!r.ok)throw 0;blob=URL.createObjectURL(new Blob([await r.arrayBuffer()],{type:"video/mp4"}))}catch(e){await new Promise(r=>setTimeout(r,8000))}}})()};
/* ---------- місце відео на екрані: кадр завжди цілий, наближення лише під час проходу ---------- */
const view=(fu,fv)=>{const w=innerWidth,h=innerHeight,S=Math.min(w/VW,h/VH)*F.Z,a=VW*S,b=VH*S,x=a<=w?(w-a)/2:cl(w/2-fu*S,w-a,0),y=b<=h?(h-b)/2:cl(h/2-fv*S,h-b,0);F.view={S,x,y,w,h};v.style.transform=`translate(${x}px,${y}px) scale(${S})`};
const bc=fb.getContext("2d");let bn=0;
/* поля: дзеркальне розмите продовження того самого кадру */
const margins=()=>{if(bn++%3||v.readyState<2)return;const{S,x,y,w,h}=F.view,q=14;if(fb.width!=Math.ceil(w/q)||fb.height!=Math.ceil(h/q)){fb.width=Math.ceil(w/q);fb.height=Math.ceil(h/q)}const a=VW*S/q,b=VH*S/q,nx=Math.ceil(x/q/a)+1,ny=Math.ceil(y/q/b)+1;for(let i=-nx;i<=nx;i++)for(let j=-ny;j<=ny;j++){const X0=x/q+i*a,Y0=y/q+j*b;if(X0>fb.width||Y0>fb.height||X0+a<0||Y0+b<0)continue;bc.save();bc.translate(X0+(i%2?a:0),Y0+(j%2?b:0));bc.scale(i%2?-1:1,j%2?-1:1);try{bc.drawImage(v,5,11,VW-10,VH-22,0,0,a+.5,b+.5)}catch(e){}bc.restore()}};
/* ---------- хмари ---------- */
const puff=[0,1,2].map(n=>{const c=document.createElement("canvas");c.width=c.height=256;const k=c.getContext("2d");let r=n*17+3;const R=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<8;i++)R();for(let i=0;i<46;i++){const a=R()*6.28,d=Math.sqrt(R())*74,x=128+Math.cos(a)*d*1.15,y=132+Math.sin(a)*d*.62,q=20+R()*34,g=k.createRadialGradient(x,y-q*.2,0,x,y,q),l=cl(1-(y-90)/170,.55,1),z=`${mix(196,255,l)|0},${mix(207,254,l)|0},${mix(226,252,l)|0}`;g.addColorStop(0,`rgba(${z},.42)`);g.addColorStop(1,`rgba(${z},0)`);k.fillStyle=g;k.fillRect(0,0,256,256)}return c});
const kc=fc.getContext("2d");let gold=[];
const clouds=(t,D,Wh,cx,cy)=>{const w=innerWidth,h=innerHeight,q=.5;if(fc.width!=Math.round(w*q)||fc.height!=Math.round(h*q)){fc.width=Math.round(w*q);fc.height=Math.round(h*q)}kc.setTransform(1,0,0,1,0,0);kc.clearRect(0,0,fc.width,fc.height);kc.setTransform(q,0,0,q,0,0);const m=Math.max(w,h);
 if(D>.004)for(let i=0;i<34;i++){const z=1-((t*.42+i/34)%1),k=.32/(z*z*.9+.1),a=i*2.4+.7,r=(.10+.34*((i*.618)%1))*k,x=cx*w+Math.cos(a)*r*m,y=cy*h+Math.sin(a)*r*m,s=m*(.28+.2*((i*.37)%1))*k;kc.globalAlpha=cl(D*1.3*ss(0,.22,1-z)*ss(0,.12,z),0,1);kc.drawImage(puff[i%3],x-s/2,y-s/2,s,s)}
 if(Wh>.002){kc.globalAlpha=Math.min(1,Wh);kc.fillStyle="#f6f8fc";kc.fillRect(0,0,w,h)}
 for(const p of gold){const u=p.a/p.l,s=p.s*(1-u*.5);kc.globalAlpha=Math.sin(Math.min(1,u)*PI)*.95;const g=kc.createRadialGradient(p.x,p.y,0,p.x,p.y,s);g.addColorStop(0,"#fff6d8");g.addColorStop(.35,"#ffd36acc");g.addColorStop(1,"#ffb83000");kc.fillStyle=g;kc.fillRect(p.x-s,p.y-s,s*2,s*2)}kc.globalAlpha=1};
const glow=(dt,n)=>{for(const p of gold){p.a+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt}gold=gold.filter(p=>p.a<p.l);if(!n||!F.scr)return;const[x,y,h]=F.scr;for(let i=0;i<n;i++)gold.push({x:x+(Math.random()-.5)*h*.34,y:y-Math.random()*h,vx:(Math.random()-.5)*h*.10,vy:-h*(.06+.2*Math.random()),s:h*(.012+.03*Math.random()),a:0,l:.7+Math.random()*.9})};
/* ---------- постать ---------- */
const man=o=>{const P=E.P[W.she?"heroine":"hero"],fl=o.fl||0,B=E.trs(o.x,o.y,o.z,o.a,1.02,fl*1.0+(o.lean||0),fl*(o.roll||0));
 E.man({p:P,M:new Float32Array(B),b:E.anim(P,{t:G.t,id:0,ph:o.ph||0,amp:o.amp||0,fly:fl,yaw:o.yaw||0,pit:o.pit||0,bow:o.bow||0,tuck:o.tuck||0,ik:o.ik}),c:W.she?[.30,.06,.09]:[.035,.085,.36],w:[mix(.05+(o.amp||0)*.5,1,fl),1,0,0]});
 if(fl>.02)for(const s of[-1,1])E.put(W.m.wing,E.mul(B,E.trs(s*.13,.20,-.42,s>0?.35:PI-.35,.95*Math.sqrt(fl),-.9,-.25+Math.sin(G.t*15)*.4)),W.kit.GOLD,5,.1)};
/* камера відео: точка світу (x,y,-d) стає пікселем кадру (240+f·x/d, hor-f·(y-ch)/d) */
const shot=(sky,ch,hor,du,dv,foc,sh,cut)=>{const{S,x,y,w,h}=F.view,X0=x+(240+du)*S,Y0=y+(hor+dv)*S,P=new Float32Array(16),n=.15,r=120;P[0]=2*S*FOC/w;P[5]=2*S*FOC/h;P[8]=-(2*X0/w-1);P[9]=-(1-2*Y0/h);P[10]=(r+n)/(n-r);P[11]=-1;P[14]=2*r*n/(n-r);const k=cv.height/h,c=cut?[Math.max(0,Math.round(x*k)),Math.round((h-y-VH*S)*k),Math.round(VW*S*k),Math.round(VH*S*k)]:null;
 E.draw(sky,{e:[0,ch,0],t:[0,ch,-1],f:1,P,sh,op:F.op,cut:c},foc,[],G.t);const p=E.proj(...foc),q=E.proj(foc[0],foc[1]+1.75,foc[2]);F.scr=[p[0]*w,p[1]*h,(p[1]-q[1])*h]};
const blob3=(x,y,z,rx,rz,a)=>({x,y:y+.004,z,rx,rz,a});
/* ---------- 1. злет над храмом ---------- */
const rise=dt=>{const h=G.hero,r=F.t,u=cl((r-.75)/3.5,0,1),y=27*u*u*(1.6-.6*u),fl=ss(.7,1.5,r),pt=innerWidth<innerHeight;h.y=G.w.ground(h.x,h.z)+y;
 const e=[Math.sin(r*.12)*2.2,2.5+y*.80,h.z+(pt?9.5:8.2)],q=[0,1.7+y*1.0+ss(1.2,3,r)*1.2,h.z-2-3*u];
 if(!F.cam)F.cam={e:e.slice(),t:q.slice()};const c=1-Math.exp(-dt*4);for(let i=0;i<3;i++){F.cam.e[i]+=(e[i]-F.cam.e[i])*c;F.cam.t[i]+=(q[i]-F.cam.t[i])*c}
 G.camN={e:F.cam.e.slice(),t:F.cam.t.slice(),f:.95};const L=[];G.w.tick(G.t,G,L);man({x:h.x,y:h.y,z:h.z,a:PI,fl,roll:Math.sin(r*1.6)*.12,pit:-.3*(1-fl)});L.unshift([h.x,h.y+1.2,h.z+.4,1.8+fl,[1,.62,.26]]);
 for(let i=0;i<26;i++){const p=(G.t*.7+i/26)%1,a=i*2.4+G.t;E.spark(h.x+Math.sin(a)*(.35+p*.5),h.y+p*2.6-1.6*fl,h.z+Math.cos(a)*(.35+p*.5),.35*(1-p),1,.72,.3,1)}
 E.draw(G.w.sky,G.camN,[h.x,Math.min(h.y,14)+1,h.z-4],L,G.t,[0,1,-2]);
 const wh=ss(3.3,4.3,r);clouds(r,ss(1.9,3.4,r),F.wh=wh,.5,.24);
 if(r>4.4){if(!F.asked){F.asked=1;cv.style.visibility="hidden";startFilm()}if(F.go){F.ph="arr";F.t=0;cv.style.visibility="";$("film").hidden=false;$("fn").hidden=false;$("fn").textContent=X().next;E.clear()}else if(r>7&&!F.wait){F.wait=1;say(X().air.wait)}if(r>24||F.bad)finish()}};
/* ---------- відео ---------- */
const startFilm=()=>{v.muted=!A.on;try{v.volume=1}catch(e){}try{v.currentTime=0}catch(e){}const ok=()=>{F.go=1};v.play().then(ok,()=>{v.muted=true;F.un=A.on;v.play().then(ok,()=>{F.bad=1})})};
v.addEventListener("error",()=>{if(!F.ph||!v.getAttribute("src"))return;if(v.src.startsWith("blob:")&&!F.direct){F.direct=1;const t=F.vt;v.src=SRC;if(F.ph!="rise"){v.currentTime=t}if(F.go||F.asked)v.play().catch(()=>{F.bad=1})}else F.bad=1});
const music=(g,t)=>{if(A.m){const c=A.c.currentTime,q=A.m.gain;q.cancelScheduledValues(c);q.setValueAtTime(q.value,c);q.linearRampToValueAtTime(A.on?g:0,c+t)}};
const say=s=>{hint.textContent=s||"";hint.classList.toggle("on",!!s)};
const clock=dt=>{const c=v.currentTime;if(v.paused)F.vt=c;else{F.vt+=dt;const d=c-F.vt;F.vt=Math.abs(d)>.12?c:F.vt+d*.12}if(!v.paused||F.ph!="ship"){if(c!==F.last){F.last=c;F.still=0}else if((F.still+=dt)>12)F.bad=1}};
/* ---------- 2. прильот до квіткового входу ---------- */
/* рух бруківки в кадрі: [час, dx, dy] у пікселях відео */
const TR=[[2.37,24.5,-2.6],[2.47,23.8,-2.1],[2.67,18.2,-2],[2.87,12.5,-1.7],[3.07,7.7,-1.1],[3.27,3.8,-.5],[3.47,0,0],[3.73,-5.3,.2],[4,-11.4,-.2],[4.27,-17.7,-2],[4.53,-23.7,-4.2],[4.8,-30.3,-7.8],[4.93,-36.3,-11.2],[5.07,-46.9,-14.7],[5.2,-66.1,-16.3],[5.33,-85.2,-16.8]];
const track=t=>{if(t<=TR[0][0])return TR[0].slice(1);for(let i=1;i<TR.length;i++)if(t<TR[i][0]){const a=TR[i-1],b=TR[i],u=(t-a[0])/(b[0]-a[0]);return[mix(a[1],b[1],u),mix(a[2],b[2],u)]}return TR[TR.length-1].slice(1)};
const DAY={top:[.12,.3,.75],mid:[.3,.5,.9],hor:[.6,.72,.9],sun:[.42,.8,-.38],sc:[3.3,3.0,2.5],am:[.62,.70,.86],gr:[.62,.56,.5],fog:0,sr:3.2};
const arrive=()=>{const t=F.vt,u=cl((t-.45)/2.5,0,1),e=1-Math.pow(1-u,1.65),q=1-e,x=q*q*.35+2*q*e*.9+e*e*-.9,y=q*q*3.1+2*q*e*3.3,z=-(q*q*2.9+2*q*e*4.4+e*e*6.78),fl=1-ss(2.05,2.95,t),dn=t>2.9?1:0,cr=dn?.17*Math.sin(cl((t-2.9)/.62,0,1)*PI)*(1-.3*cl((t-2.9)/.62,0,1)):0,bow=ss(3.95,4.35,t)*(1-ss(4.75,5.15,t)),[du,dv]=track(t);
 F.op=1-ss(T_CUT,T_CUT+.2,t);const a=mix(PI,.42,ss(.9,2.85,t)),sh=[];if(y<2.4){sh.push({x,y:.004,z,rx:3,rz:3,a:.5*(1-y/2.4),sun:1});if(y<.4){const c=Math.cos(a)*.115,d=Math.sin(a)*.115;for(const s of[-1,1])sh.push(blob3(x+c*s+Math.sin(a)*.05,0,z-d*s+Math.cos(a)*.05,.19,.17,.55*(1-y/.4)))}}
 man({x,y,z,a,fl,roll:Math.sin(t*2.2)*.16,yaw:dn?.35*Math.sin((t-3.1)*1.7)*(1-bow):0,bow,lean:-.05*Math.sin(cl((t-2.6)/.8,0,1)*PI),ik:dn?{root:[0,-cr,-cr*.25],f:[{x:.12,y:0,z:.04},{x:-.12,y:0,z:-.03}]}:null});
 shot(DAY,1.6,592,du,dv,[x,y,z],sh,0)};
/* ---------- 3. прохід біля корабля ---------- */
const SKY={top:[.35,.5,.8],mid:[.6,.7,.9],hor:[.8,.86,.95],sun:[-.35,.85,.55],sc:[1.25,1.3,1.4],am:[.98,1.06,1.22],gr:[.40,.40,.46],fog:0,sr:3};
const CH=1.5,HOR=536,wp=(u,vv,e)=>{const d=FOC*(CH-e)/(vv-HOR);return{x:(u-240)*d/FOC,y:e,z:-d}};
/* шлях: бруківка вздовж борту, далі середини трьох вільних сходинок у пікселях кадру */
const PT=[{x:-.47,y:0,z:-1.32},{x:-.735,y:0,z:-3.42},wp(108,768,.195),wp(120,728,.365),wp(137,690,.535)],AR=[0];for(let i=1;i<PT.length;i++)AR[i]=AR[i-1]+Math.hypot(PT[i].x-PT[i-1].x,PT[i].z-PT[i-1].z);
const END=AR[4],at=s=>{s=cl(s,0,END);let i=1;while(i<4&&s>AR[i])i++;const a=PT[i-1],b=PT[i],u=(s-AR[i-1])/(AR[i]-AR[i-1]);return{x:mix(a.x,b.x,u),y:mix(a.y,b.y,u),z:mix(a.z,b.z,u)}};
const dir=s=>{const a=at(s-.35),b=at(s+.35);return Math.atan2(b.x-a.x,b.z-a.z)};
/* сліди: ліва й права стопи по черзі */
const PL=[];{const n=4,c=[0,0];for(let i=1;i<=n;i++)c.push(AR[1]*i/n);c.push(AR[2],AR[3],AR[4],AR[4]);c.forEach((s,k)=>{const p=at(s),a=dir(s),q=k%2?-1:1,w=.095;PL.push({s,x:p.x+Math.cos(a)*w*q,y:p.y,z:p.z-Math.sin(a)*w*q})})}
const MD=PL.slice(1).map((p,i)=>(p.s+PL[i].s)/2);
const gait=s=>{let k=0;while(k<MD.length-2&&s>=MD[k+1])k++;const w=cl((s-MD[k])/(MD[k+1]-MD[k]),0,1),u=ss(.06,.94,w),a=PL[k],b=PL[k+2],up=b.y-a.y,f=[0,0],i=k%2;
 f[i]={x:mix(a.x,b.x,u),z:mix(a.z,b.z,u),y:mix(a.y,b.y,up>0?ss(0,.62,w):u)+Math.sin(PI*w)*(up>0?.09:.085),p:.75*Math.sin(PI*Math.min(1,w*1.25))*(1-w)-.18*Math.sin(PI*w)*w,up:w>.03&&w<.97,h:Math.sin(PI*w)};f[1-i]={...PL[k+1],p:0,h:0};return{k,w,f}};
const shipAt=()=>{const s=F.s,p=at(s),a=dir(s),g=gait(s),sa=Math.sin(a),ca=Math.cos(a),ik={root:[0,-.012,.0],f:g.f.map(f=>{const X_=f.x-p.x,Z_=f.z-p.z;return{x:(X_*ca-Z_*sa)/1.02,z:(X_*sa+Z_*ca)/1.02,y:(f.y-p.y)/1.02,p:f.p,up:f.up}})},amp=F.am||0,sh=[];
 for(const f of g.f)sh.push(blob3(f.x+sa*.05,f.y-(f.h?Math.max(0,f.h*.085):0),f.z+ca*.05,.17,.15,.62*(1-.7*f.h)));const o=g.f[1-g.k%2];sh.push(blob3(p.x,o.y,p.z,.36,o.y>.1?.17:.34,.42));
 man({x:p.x,y:p.y,z:p.z,a,amp:amp*.62,ph:PI*(g.k+g.w-1),yaw:F.look||0,bow:F.bow||0,tuck:ss(1.2,2.1,s),pit:-.08*(F.look?1:0),ik,lean:.03*amp});shot(SKY,CH,HOR,0,0,[p.x,p.y,p.z],sh,1);return p};
const px=(p,h=0)=>{const{S,x,y}=F.view,d=-p.z;return[x+(240+FOC*p.x/d)*S,y+(HOR-FOC*(p.y+h-CH)/d)*S]};
let ptr=null;
fi.addEventListener("pointerdown",e=>{if(F.un){v.muted=false;F.un=0}if(F.ph!="ship"||ptr)return;try{fi.setPointerCapture(e.pointerId)}catch(_){}ptr={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0,t:performance.now()}});
fi.addEventListener("pointermove",e=>{if(ptr&&ptr.id==e.pointerId){ptr.dx=e.clientX-ptr.x;ptr.dy=e.clientY-ptr.y;if(Math.hypot(ptr.dx,ptr.dy)>9)ptr.m=1}});
const rel=e=>{if(!ptr||ptr.id!=e.pointerId)return;const q=ptr;ptr=null;if(q.m||performance.now()-q.t>450)return;/* дотик: іти до цього місця */let b=0,bd=1e9;for(let s=0;s<=END;s+=.05)for(const h of[0,.9]){const c=px(at(s),h),d=Math.hypot(c[0]-q.x,c[1]-q.y);if(d<bd){bd=d;b=s}}F.to=Math.abs(b-F.s)<.3?Math.min(END,F.s+.55):b};
fi.addEventListener("pointerup",rel);fi.addEventListener("pointercancel",rel);
const drive=()=>{let k=((K.ArrowUp||K.KeyW||K.ArrowRight||K.KeyD||K.Space||K.Enter)?1:0)-((K.ArrowDown||K.KeyS||K.ArrowLeft||K.KeyA)?1:0);if(k)F.to=null;if(ptr&&ptr.m){F.to=null;const l=Math.hypot(ptr.dx,ptr.dy),a=px(at(F.s)),b=px(at(F.s+.3)),n=Math.hypot(b[0]-a[0],b[1]-a[1])||1;/* угору чи вправо: до сходів */const d=Math.max((ptr.dx*(b[0]-a[0])+ptr.dy*(b[1]-a[1]))/l/n,(ptr.dx*.6-ptr.dy*.8)/l);k=(d>-.25?Math.max(.45,d):-1)*Math.min(1,l/40)}else if(ptr&&performance.now()-ptr.t>260)k=1;if(!k&&F.to!=null){k=Math.sign(F.to-F.s);if(Math.abs(F.to-F.s)<.03){F.to=null;k=0}}return k};
const ship=dt=>{F.t+=dt;if(F.sw){if(!v.seeking&&Math.abs(v.currentTime-T_SHIP)<.25){F.sw=0;F.t=0}else{/* сервер не вміє перемотувати: беремо завантажену копію */if(F.t>2.5){if(blob&&!v.src.startsWith("blob:")){F.t=0;v.src=blob;v.addEventListener("loadedmetadata",()=>{v.currentTime=T_SHIP},{once:true})}else if(F.t>7)finish()}return}}
 const st=F.t;if(!F.met){F.op=ss(.15,.9,st);if(st<.8)glow(dt,F.scr?2:0);let k=st>.5?drive():0;
  /* розпочатий крок завжди завершується: стопа не зависає */
  if(!k&&F.s>0&&F.s<END){let n=0;for(const m of MD)if(Math.abs(m-F.s)<.004)n=1;if(!n)k=(F.dr||1)*.6}else if(k)F.dr=Math.sign(k);
  const vm=F.s>AR[1]-.15?.50:.74,cur=F.vel||0;F.vel=cur+((k*vm)-cur)*(1-Math.exp(-dt*7));if(!k&&Math.abs(F.vel)<.06)F.vel=0;const o=F.s,g0=gait(o).k;let n=cl(o+F.vel*dt,0,END);if(F.vel&&!drive()){for(const m of MD)if((o<m&&n>=m)||(o>m&&n<=m)){n=m;F.vel=0}}F.s=n;F.am=(F.am||0)+(Math.min(1,Math.abs(F.vel)/.6)-(F.am||0))*(1-Math.exp(-dt*6));
  if(gait(n).k>g0&&n>AR[1])A.bell(HZ([12,16,19,24][cl(gait(n).k-3,0,3)]),.03,0);if(F.vel&&st>1)say("");else if(!F.vel&&st>1&&!hint.classList.contains("on")&&F.s<END)say(F.s>AR[1]-.2?X().air.up:X().air.walk);
  if(F.s>=END-.004){F.s=END;F.met=st;say(X().air.met);[0,4,7,12].forEach((n,i)=>A.pl(HZ(n+12),.10,i*.12,3))}}
 else{const m=st-F.met;F.am*=Math.exp(-dt*6);F.look=-.62*ss(0,.6,m)*(1-ss(3.4,4,m));F.bow=ss(.5,1.1,m)*(1-ss(2.3,2.9,m));F.op=1-ss(3.3,4.1,m);if(m>2.9&&m<4)glow(dt,3);if(m>3.6)say("");if(m>4.9){resume();return}}
 const z=F.met?1+.26*(1-ss(2.8,4.6,st-F.met)):1+.26*ss(.5,2.2,st);F.Z=z;const p=at(F.s),u=240+FOC*p.x/-p.z,w=ss(0,END,F.s);F.fu=mix(110,185,w);F.fv=mix(600,560,w);view(F.fu,F.fv);if(F.op>.003)shipAt();else E.wipe()};
const toShip=()=>{F.ph="ship";F.t=0;F.sw=1;F.s=0;F.vel=F.am=0;F.met=0;F.look=F.bow=0;F.to=null;F.op=0;ptr=null;E.wipe();cv.style.visibility="";v.pause();if(Math.abs(v.currentTime-T_SHIP)>.05)try{v.currentTime=T_SHIP}catch(e){}A.hush=0;music(.34,1.5)};
const resume=()=>{F.ph="film2";F.t=0;F.Z=1;gold=[];say("");music(0,.9);setTimeout(()=>{if(F.ph=="film2"||F.ph=="")A.hush=1},900);E.wipe();cv.style.visibility="hidden";v.play().catch(()=>{v.muted=true;F.un=A.on;v.play().catch(()=>{F.bad=1})})};
/* ---------- кадр ---------- */
F.tick=dt=>{const p=F.ph;if(p=="rise"){F.t+=dt;rise(dt);return}if(F.bad&&p!="end"){finish();return}
 if(p!="ship")view(240,432);if(p!="end")clock(dt);margins();
 if(p=="arr"){v.style.clipPath=F.vt<2.42?"inset(10px 5px 10px 4px)":"";arrive();clouds(4.4+F.vt*.75,1-ss(.5,2.1,F.vt),1-ss(.05,1.0,F.vt),.5,.42);if(F.vt>T_CUT+.25){F.ph="film";v.style.clipPath="";E.wipe();cv.style.visibility="hidden";kc.setTransform(1,0,0,1,0,0);kc.clearRect(0,0,fc.width,fc.height)}}
 else if(p=="film"){if(F.vt>=T_SHIP-.02)toShip()}
 else if(p=="ship"){ship(dt);glow(dt,0);clouds(0,0,0,.5,.5)}
 else if(p=="film2"){if(v.ended||F.vt>(v.duration||73)-.12){F.ph="end";F.t=0;v.pause()}}
 else if(p=="end"){F.t+=dt;if(F.t>1.1&&!F.cr){F.cr=1;finish()}}};
/* ---------- вінець ---------- */
const finish=()=>{if(F.done)return;F.done=1;F.ph="end";say("");$("fn").hidden=true;A.hush=0;music(.8,.8);A.win();setTimeout(()=>F.done&&A.win(),900);clouds(0,0,$("film").hidden?1:0,.5,.5);G.mode="talk";crown(1)};
F.close=()=>fade(()=>{v.pause();v.removeAttribute("src");v.load();document.body.classList.remove("air");for(const i of["film","fc","fi","fn"])$(i).hidden=true;cv.style.visibility="";cv.style.opacity="";F.ph="";F.done=0;G.air=0;music(.8,.5);hidePanels();place("hub",[0,6.5,PI]);G.mode="walk";acts();goal()});
$("fn").onclick=e=>{e.stopPropagation();const p=F.ph;if(p=="arr"||p=="film"){v.style.clipPath="";kc.setTransform(1,0,0,1,0,0);kc.clearRect(0,0,fc.width,fc.height);toShip()}else if(p=="ship")resume();else if(p=="film2"){if(F.vt<T_FIN-.3){v.currentTime=T_FIN;F.vt=T_FIN}else finish()}};
F.go_=()=>{if(G.air||G.lock)return;F.preload();A.start();G.air=1;Object.assign(F,{t:0,vt:0,Z:1,op:1,go:0,bad:0,asked:0,wait:0,cam:null,done:0,cr:0,direct:0,un:0,still:0,last:-1,scr:null});gold=[];
 /* дотик людини дозволяє звук: коротко запускаємо відео одразу тут */
 v.src=blob||SRC;F.direct=!blob;v.muted=!A.on;try{v.volume=0}catch(e){}const p=v.play();if(p)p.then(()=>{if(!F.asked)v.pause()},()=>{});
 [0,4,7,12,16,19,24,28].forEach((n,i)=>A.pl(HZ(n),.12,.7+i*.24,3.4));A.hush=1;setTimeout(()=>music(0,1.6),3300);
 G.air=0;fade(()=>{hidePanels();G.sim=null;G.realm=null;G.look=null;place("hub",[0,27,PI]);G.mode="air";acts();goal();G.air=1;F.ph="rise";F.t=0;document.body.classList.add("air");$("fc").hidden=$("fi").hidden=false;say("")})};
document.addEventListener("visibilitychange",()=>{if(!["arr","film","film2"].includes(F.ph))return;document.hidden?v.pause():v.play().catch(()=>{})});
}
