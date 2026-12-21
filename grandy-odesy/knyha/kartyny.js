/* Картини книги й сайту «Гранди Одеси»: підписи двома мовами, м'яке оживлення світлом і водою (WebGL поверх
   незміненої картини) та перегляд на весь екран зі збільшенням. Нова картина: файл ≤1600 px + запис у KART. */
(function(){
"use strict";
/* ar = ширина/висота; uk/en = [автор, назва, рік, музей]
   fx: f — точка наближення; w — вода [y0,y1,xmax]; g — відблиски; s — межа неба; e — нерухомі предмети [cx,cy,rx,ry];
       l — листя [cx,cy,rx,ry]; b — промінь світла; lamp — [x,y,r,сила]; m — мерехтіння смальти. Усе в частках картини */
const LC=["Бібліотека Конгресу США, Вашингтон","Library of Congress, Washington"];
window.KART={
moon:{src:"moon.jpg",ar:1186/741,uk:["Іван Айвазовський","Вид Одеси в місячну ніч","1846","Російський музей, Санкт-Петербург"],en:["Ivan Aivazovsky","View of Odessa on a Moonlit Night","1846","Russian Museum, Saint Petersburg"],fx:{f:[.42,.68],w:[.76,1,1],g:2.2,s:.62,e:[[.275,.6,.09,.3],[.51,.86,.08,.05]],lamp:[.42,.63,.3,.3]}},
pous:{src:"pous.jpg",ar:1186/842,uk:["Нікола Пуссен","Аркадські пастухи","1637–1638","Лувр, Париж"],en:["Nicolas Poussin","The Arcadian Shepherds","1637–1638","Musée du Louvre, Paris"],fx:{f:[.48,.55],s:.2,l:[[.32,.2,.13,.14],[.85,.12,.2,.16]],b:.26}},
coast:{src:"coast.jpg",ar:905/478,uk:["Фотолистівка","Берег Аркадії в Одесі","початок XX століття",LC[0]],en:["Photographic postcard","The Shore of Arcadia in Odesa","early 20th century",LC[1]],fx:{f:[.5,.55],w:[.42,1,.47],g:.25,b:.12}},
mos:{src:"mos.jpg",ar:904/918,uk:["Римський майстер","Академія Платона, мозаїка з Помпей","I століття до н. е.","Національний археологічний музей, Неаполь"],en:["Roman master","Plato’s Academy, mosaic from Pompeii","1st century BC","National Archaeological Museum, Naples"],fx:{f:[.5,.48],b:.24,m:1}},
ath:{src:"ath.jpg",ar:1035/720,uk:["Рафаель","Афінська школа","1509–1511","Апостольський палац, Ватикан"],en:["Raphael","The School of Athens","1509–1511","Apostolic Palace, Vatican"],fx:{f:[.5,.6],b:.13,lamp:[.5,.42,.3,.06]}},
thea:{src:"thea.jpg",ar:1106/773,uk:["Фотохром","Одеський оперний театр","1890-ті",LC[0]],en:["Photochrom","The Odesa Opera House","1890s",LC[1]],fx:{f:[.45,.45],l:[[.72,.66,.24,.09]],b:.2}},
stair:{src:"stair.jpg",ar:1142/805,uk:["Фотохром","Приморські сходи в Одесі","1890-ті",LC[0]],en:["Photochrom","The Primorsky Stairs in Odesa","1890s",LC[1]],fx:{f:[.47,.28],l:[[.12,.36,.14,.09]],b:.24}},
n9f:{src:"n9f.jpg",ar:1163/810,uk:["Фотохром","Практична гавань Одеси","1890-ті",LC[0]],en:["Photochrom","The Practical Harbour of Odesa","1890s",LC[1]],fx:{f:[.55,.42],b:.2}},
doc:{src:"doc.jpg",ar:649/443,uk:["Люк Філдс","Лікар","1891","Галерея Тейт, Лондон"],en:["Luke Fildes","The Doctor","1891","Tate, London"],fx:{f:[.45,.52],lamp:[.07,.36,.42,.55]}},
lib:{src:"lib.jpg",ar:1100/777,uk:["Фотохром","Міська публічна бібліотека Одеси","1890-ті",LC[0]],en:["Photochrom","The City Public Library of Odesa","1890s",LC[1]],fx:{f:[.45,.42],b:.2}},
harb:{src:"harb.jpg",ar:1188/910,uk:["Іван Айвазовський","Гавань Одеси на Чорному морі","1852","приватна колекція"],en:["Ivan Aivazovsky","The Harbour of Odessa on the Black Sea","1852","private collection"],fx:{f:[.52,.66],w:[.8,1,1],g:1.7,s:.66,e:[[.385,.62,.1,.31],[.74,.85,.1,.06]],lamp:[.56,.6,.42,.26]}}
};
/* малі картини номінацій: [укр., англ.]; null — місце, де повторилася б велика картина книги */
window.KART_NOMS=[["Ганс Гольбейн. Еразм Роттердамський. 1523. Лувр","Hans Holbein. Erasmus. 1523. Louvre"],["Ян Вермер. Мистецтво живопису. Бл. 1666–1668. Музей історії мистецтв, Відень","Jan Vermeer. The Art of Painting. c. 1666–1668. Kunsthistorisches Museum, Vienna"],["Едгар Дега. Репетиція балету на сцені. 1874. Музей Орсе","Edgar Degas. Ballet Rehearsal on Stage. 1874. Musée d’Orsay"],["Караваджо. Лютнист. Бл. 1596","Caravaggio. The Lute Player. c. 1596"],["Давид Тенірс. Галерея ерцгерцога Леопольда. Бл. 1650","David Teniers. The Archduke’s Gallery. c. 1650"],["Томас Коул. Мрія архітектора. 1840. Музей мистецтв Толідо","Thomas Cole. The Architect’s Dream. 1840. Toledo Museum of Art"],["Жан Сімеон Шарден. Юна вчителька. Бл. 1737. Національна галерея, Лондон","Jean Siméon Chardin. The Young Schoolmistress. c. 1737. National Gallery, London"],null,["Ян Вермер. Астроном. 1668. Лувр","Jan Vermeer. The Astronomer. 1668. Louvre"],null,null,["Вінсент ван Гог. Добрий самарянин. 1890. Музей Креллер-Мюллер","Vincent van Gogh. The Good Samaritan. 1890. Kröller-Müller Museum"],["Клод Моне. Прогулянка на скелі в Пурвілі. 1882. Інститут мистецтв, Чикаго","Claude Monet. Cliff Walk at Pourville. 1882. Art Institute of Chicago"],["Томас Ікінс. Чемпіон веслування. 1871. Музей Метрополітен","Thomas Eakins. The Champion Single Sculls. 1871. Metropolitan Museum"],["Ганс Гольбейн. Посли. 1533. Національна галерея, Лондон","Hans Holbein. The Ambassadors. 1533. National Gallery, London"],["Огюст Ренуар. Сніданок веслярів. 1880–1881. Колекція Філліпса, Вашингтон","Auguste Renoir. Luncheon of the Boating Party. 1880–1881. Phillips Collection, Washington"],["Ілля Рєпін. Запорожці пишуть листа. 1880–1891","Ilya Repin. Reply of the Zaporozhian Cossacks. 1880–1891"],["Огюст Ренуар. Дівчата за фортепіано. 1892","Auguste Renoir. Young Girls at the Piano. 1892"],["Дієго Веласкес. Меніни. 1656. Прадо, Мадрид","Diego Velázquez. Las Meninas. 1656. Prado, Madrid"],["Ян Вермер. Географ. 1669. Музей Штедель, Франкфурт","Jan Vermeer. The Geographer. 1669. Städel Museum, Frankfurt"]];

/* ---------- оживлення: одне полотно на сторінку, малює лише відкриту картину ---------- */
const VS="attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
const FS=`precision highp float;varying vec2 v;uniform sampler2D T;uniform float t,g,s,b,m,ar;uniform vec2 f;uniform vec3 w;uniform vec4 e[2],l[2],lamp;
float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
float vn(vec2 q){vec2 i=floor(q),r=fract(q);r=r*r*(3.-2.*r);return mix(mix(h(i),h(i+vec2(1.,0.)),r.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),r.x),r.y);}
float el(vec2 u,vec4 q){return q.z>0.?1.-smoothstep(.8,1.15,length((u-q.xy)/q.zw)):0.;}
void main(){float k=min(1.,t/2.);vec2 u=f+(v-f)/(1.+.045*(1.-cos(t*.2)));
float hold=1.-max(el(u,e[0]),el(u,e[1])),W=0.,d=0.;
if(w.z>0.){W=smoothstep(w.x,w.x+.05,u.y)*(1.-smoothstep(w.z,w.z+.04,u.x))*hold;d=clamp((u.y-w.x)/(1.-w.x),0.,1.);}
float S=s>0.?(1.-smoothstep(s-.18,s,u.y))*hold:0.,F=max(el(u,l[0]),el(u,l[1]));vec2 q=u;
q.x+=W*k*(.0012+.003*d)*(sin(u.y*150./(.5+d)+t*1.7)+.6*sin(u.x*38.-t*1.1+u.y*60.));
q.y+=W*k*(.0008+.0022*d)*sin(u.x*52.+t*1.4+sin(u.y*70.-t));
q.x+=S*k*.007*sin(t*.22+u.y*6.+u.x*2.5);q.y+=S*k*.003*sin(t*.17+u.x*7.);
q+=F*k*.0022*vec2(sin(t*1.1+u.y*24.+u.x*16.),.6*sin(t*.8+u.x*30.));
vec3 c=texture2D(T,clamp(q,.001,.999)).rgb;float L=dot(c,vec3(.3,.59,.11));
vec2 z=vec2(u.x*ar*26.,(u.y-w.x)*170.)/(.55+d);float n=smoothstep(.34,.72,vn(z+vec2(t*.5,-t*.8))*vn(z*vec2(1.7,1.3)+vec2(-t*.7,t*.45)+19.)*1.5);
c+=W*k*g*max(L-.2,0.)*n*vec3(1.,.9,.62);
float B=exp(-pow((u.x+u.y*.45-mod(t*.11,2.3)+.4)/.2,2.));c*=1.+k*b*B*vec3(1.15,1.,.72);
float D=lamp.w>0.?1.-smoothstep(0.,lamp.z,length((u-lamp.xy)*vec2(ar,1.))):0.;c*=1.+k*lamp.w*D*(.55+.3*sin(t*1.3)+.15*sin(t*3.1));
if(m>0.){vec2 G=u*vec2(ar,1.)*64.,i=floor(G),r=fract(G)-.5;float a=h(i);c+=k*m*step(.94,a)*pow(max(sin(t*1.2+a*400.),0.),30.)*smoothstep(.4,0.,length(r))*.8*vec3(1.,.86,.5);}
gl_FragColor=vec4(c,1.);}`;
/* рух малих картин номінацій (ті самі позначення, що й у KART) */
const NFX={n0:{f:[.55,.3],b:.22},n1:{f:[.45,.42],b:.12,lamp:[.3,.3,.5,.22]},n2:{f:[.5,.5],b:.18,lamp:[.72,.5,.35,.16]},n3:{f:[.55,.4],b:.2,l:[[.1,.33,.12,.2]]},n4:{f:[.5,.5],b:.22},
n5:{f:[.6,.45],s:.3,b:.2,e:[[.17,.3,.07,.34]],l:[[.24,.88,.2,.14]]},n6:{f:[.5,.42],b:.2},n8:{f:[.45,.42],b:.1,lamp:[.05,.28,.55,.32]},n11:{f:[.5,.42],b:.12,l:[[.12,.62,.17,.25],[.84,.2,.18,.22]]},
n7:{f:[.42,.5],lamp:[.07,.36,.42,.55]},n9:{f:[.55,.42],b:.2},n10:{f:[.52,.66],w:[.8,1,1],g:1.7,s:.66,e:[[.33,.62,.12,.31],[.72,.86,.12,.07]],lamp:[.5,.6,.42,.26]},
n12:{f:[.62,.42],w:[.35,1,.42],g:.5,s:.32,b:.1,l:[[.74,.8,.3,.24]]},n13:{f:[.55,.45],w:[.34,1,1],g:.7,e:[[.55,.45,.42,.13],[.02,.92,.09,.2]],b:.14},n14:{f:[.5,.4],b:.2},
n15:{f:[.5,.45],b:.18,l:[[.45,.1,.3,.12]]},n16:{f:[.5,.5],b:.18},n17:{f:[.5,.4],b:.12},n18:{f:[.5,.62],b:.16,lamp:[.52,.42,.14,.3]},n19:{f:[.45,.42],b:.1,lamp:[.08,.32,.55,.32]}};
const spec=k=>window.KART[k]||(NFX[k]&&{ar:4/3,fx:NFX[k]});
let cv=null,gl=null,U={},dead=false,get=null,last=0,slow=0,skip=false;const on=new Map();
function init(){
  cv=document.createElement("canvas");
  gl=cv.getContext("webgl",{alpha:false,antialias:false,powerPreference:"low-power"});
  if(!gl){dead=true;return;}
  const sh=(ty,src)=>{const o=gl.createShader(ty);gl.shaderSource(o,src);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(o));return o;};
  const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS)){dead=true;return;}
  gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const a=gl.getAttribLocation(p,"p");gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  ["t","g","s","b","m","ar","f","w","e","l","lamp"].forEach(n=>U[n]=gl.getUniformLocation(p,n));
  cv.addEventListener("webglcontextlost",()=>{dead=true;on.forEach(o=>o.c.remove());on.clear();});
}
const pad=a=>{const r=[];for(let i=0;i<2;i++) r.push(...((a||[])[i]||[0,0,0,0]));return r;};
function take(im){
  const K=spec(im.dataset.k),d=Math.min(2,window.devicePixelRatio||1),c=document.createElement("canvas"),x=gl.createTexture();
  c.className="kvc";c.setAttribute("aria-hidden","true");
  c.width=Math.max(2,Math.min(im.naturalWidth,Math.round(im.clientWidth*d)));c.height=Math.round(c.width/K.ar);
  gl.bindTexture(gl.TEXTURE_2D,x);[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(q=>gl.texParameteri(gl.TEXTURE_2D,...q));
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);
  if(cv.width<c.width) cv.width=c.width;if(cv.height<c.height) cv.height=c.height;
  const o={c,x,K,t:0,q:c.getContext("2d",{alpha:false})};on.set(im,o);draw(o);im.after(c);
}
function drop(im){const o=on.get(im);o.c.remove();gl.deleteTexture(o.x);on.delete(im);}
function draw(o){
  const x=o.K.fx,w=o.c.width,h=o.c.height;gl.viewport(0,0,w,h);gl.bindTexture(gl.TEXTURE_2D,o.x);
  gl.uniform1f(U.t,o.t);gl.uniform1f(U.g,x.g||0);gl.uniform1f(U.s,x.s||0);gl.uniform1f(U.b,x.b||0);gl.uniform1f(U.m,x.m||0);gl.uniform1f(U.ar,o.K.ar);
  gl.uniform2fv(U.f,x.f);gl.uniform3fv(U.w,x.w||[0,0,0]);gl.uniform4fv(U.e,pad(x.e));gl.uniform4fv(U.l,pad(x.l));gl.uniform4fv(U.lamp,x.lamp||[0,0,0,0]);
  gl.drawArrays(gl.TRIANGLES,0,3);o.q.drawImage(cv,0,cv.height-h,w,h,0,0,w,h);
}
/* до 60 кадрів за секунду; якщо телефон не встигає, рівні 30 */
function loop(now){
  if(dead) return; requestAnimationFrame(loop);
  const dt=now-last;if(slow>40){skip=!skip;if(skip) return;}
  last=now;if(document.hidden||isOn()) return;
  if(slow<=40) slow=dt>24&&dt<200?slow+1:Math.max(0,slow-1);
  const ims=get(); if(ims===undefined) return;                 /* undefined — аркуш гортається */
  for(const im of [...on.keys()]) if(!ims.includes(im)||!on.get(im).c.isConnected) drop(im);
  for(const im of ims){ if(!im.complete||!im.naturalWidth||!spec(im.dataset.k)) continue;
    const o=on.get(im); if(!o) take(im); else{o.t+=Math.min(dt,50)/1000;draw(o);} }
}
function run(fn){ const first=!get; get=fn; if(first){ try{init();}catch(e){dead=true;} if(!dead) requestAnimationFrame(loop); } }

/* ---------- перегляд на весь екран: щипок, подвійний дотик, коліщатко, перетягування ---------- */
let box=null,pic,S=1,X=0,Y=0,pts=new Map(),g0=null,mv=0,tapT=0,back=null;
const en=()=>document.documentElement.lang==="en",ru=()=>document.documentElement.lang==="ru"&&window.KART_RU; /* ru — лише сайт, тексти в ../ru.js */
const css=`.kvb{position:fixed;inset:0;z-index:90;display:none;flex-direction:column;background:rgba(2,12,30,.97);touch-action:none;user-select:none;-webkit-user-select:none}.kvb.on{display:flex}.kvb .kvs{position:relative;flex:1;min-height:0;overflow:hidden;margin:58px 10px 6px;display:flex;align-items:center;justify-content:center}.kvb .kvs img{max-width:100%;max-height:100%;width:auto;height:auto;flex:none;transform-origin:50% 50%;cursor:zoom-in;-webkit-user-drag:none;-webkit-touch-callout:none;box-shadow:0 0 0 3px #c9973f,0 20px 60px rgba(0,0,0,.6);will-change:transform}.kvb.z .kvs img{cursor:grab}.kvb .kvt{padding:8px 16px max(16px,env(safe-area-inset-bottom));text-align:center;font:600 19px/1.3 "Cormorant Garamond",Georgia,serif;color:#f8e3a6;text-wrap:balance;hyphens:none}.kvb .kvt small{display:block;margin-top:4px;font:500 13px/1.4 Montserrat,Arial,sans-serif;color:#c3dcea}.kvb .kvx{position:absolute;top:8px;right:10px;width:48px;height:48px;border-radius:50%;border:1px solid rgba(240,211,138,.5);background:rgba(4,40,70,.8);color:#f8e3a6;font-size:20px;cursor:pointer;z-index:2}.kvb .kvx:focus-visible{outline:2px solid #f8e3a6;outline-offset:2px}.kvc{pointer-events:none}`;
document.head.appendChild(Object.assign(document.createElement("style"),{textContent:css}));
function put(an){
  const st=pic.parentElement,mx=Math.max(0,(pic.offsetWidth*S-st.clientWidth)/2),my=Math.max(0,(pic.offsetHeight*S-st.clientHeight)/2);
  X=Math.max(-mx,Math.min(mx,X));Y=Math.max(-my,Math.min(my,Y));
  pic.style.transition=an?"transform .25s ease-out":"none";pic.style.transform=`translate(${X}px,${Y}px) scale(${S})`;box.classList.toggle("z",S>1.01);
}
function zoomAt(ns,cx,cy,an){
  const r=pic.parentElement.getBoundingClientRect(),ox=cx-r.left-r.width/2,oy=cy-r.top-r.height/2;ns=Math.max(1,Math.min(6,ns));
  X=ox-(ox-X)*ns/S;Y=oy-(oy-Y)*ns/S;S=ns;put(an);
}
function build(){
  box=document.createElement("div");box.className="lb-kv kvb";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");
  box.innerHTML='<button class="kvx" type="button">✕</button><div class="kvs"><img alt="" draggable="false"></div><div class="kvt"><span></span><small></small></div>';
  document.body.appendChild(box);pic=box.querySelector("img");const st=box.querySelector(".kvs");
  box.querySelector(".kvx").onclick=close;
  st.addEventListener("pointerdown",e=>{pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===1) mv=0;g0=null;try{st.setPointerCapture(e.pointerId);}catch(_){}});
  st.addEventListener("pointermove",e=>{
    const p=pts.get(e.pointerId);if(!p) return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;mv+=Math.abs(dx)+Math.abs(dy);
    if(pts.size===1){if(S>1){X+=dx;Y+=dy;put();}}
    else{const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),cx=(a[0]+b[0])/2,cy=(a[1]+b[1])/2;if(g0){X+=cx-g0[1];Y+=cy-g0[2];zoomAt(S*d/g0[0],cx,cy);}g0=[d,cx,cy];mv=99;}
  });
  const up=e=>{if(!pts.delete(e.pointerId)) return;g0=null;if(e.type!=="pointerup"||pts.size||mv>10) return;
    const r=pic.getBoundingClientRect(),on=e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom,n=performance.now();
    if(!on) return close();
    if(e.pointerType==="mouse"||n-tapT<330){tapT=0;zoomAt(S>1.01?1:2.6,e.clientX,e.clientY,true);}else tapT=n;};
  st.addEventListener("pointerup",up);st.addEventListener("pointercancel",up);
  st.addEventListener("wheel",e=>{e.preventDefault();zoomAt(S*Math.exp(-e.deltaY*.0016),e.clientX,e.clientY);},{passive:false});
  window.addEventListener("keydown",e=>{if(!isOn()) return;if(e.key==="Tab"){e.preventDefault();return;}
    if(e.key==="Escape") close();else if(e.key==="+"||e.key==="=") zoomAt(S*1.4,innerWidth/2,innerHeight/2,true);else if(e.key==="-") zoomAt(S/1.4,innerWidth/2,innerHeight/2,true);else if(!/^(Arrow|Page|Home|End)/.test(e.key)) return;
    e.stopImmediatePropagation();e.preventDefault();},true);
  window.addEventListener("resize",()=>{if(isOn()){S=1;X=Y=0;put();}});
}
const isOn=()=>!!box&&box.classList.contains("on");
function show(src,cap){
  if(!box) build();back=document.activeElement;S=1;X=Y=0;pts.clear();pic.src=src;pic.alt=cap;pic.style.transform="";
  box.querySelector(".kvt span").textContent=cap;box.querySelector("small").textContent=matchMedia("(pointer:coarse)").matches?(ru()?"Приближайте двумя пальцами или двойным касанием":en()?"Pinch or double-tap to zoom":"Наближайте двома пальцями або подвійним дотиком"):(ru()?"Нажмите или прокрутите колёсико, чтобы приблизить":en()?"Click or scroll to zoom":"Натисніть або прокрутіть коліщатко, щоб наблизити");
  box.querySelector(".kvx").setAttribute("aria-label",ru()?"Закрыть":en()?"Close":"Закрити");
  box.classList.remove("z");box.classList.add("on");box.querySelector(".kvx").focus({preventScroll:true});
}
function close(){if(!isOn()) return;box.classList.remove("on");if(back&&back.focus) back.focus({preventScroll:true});}
const cap=k=>{const q=ru()&&KART_RU[k]||KART[k][en()?"en":"uk"];return `${q[0]}. ${q[1]}. ${q[2]}. ${q[3][0].toUpperCase()+q[3].slice(1)}`;};
window.KV={run,show,close,isOn,cap,has:k=>!!spec(k),get live(){return on.size;},frame(t){on.forEach(o=>{o.t=t;draw(o);});return on.size;},get dead(){return dead;}};
})();
