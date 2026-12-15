/* Книга-альманах кавалерів Всесвітнього Ордена Золотої Зірки культурної дипломатії: аркуші, золотий обріз, звук гортання, адреса кожного розвороту */
window.__almBoot=function(){
const __S=new AbortController(), __ael=EventTarget.prototype.addEventListener;
EventTarget.prototype.addEventListener=function(t,f,o){o=(o==null||typeof o==="boolean")?{capture:!!o}:Object.assign({},o);if(!o.signal)o.signal=__S.signal;return __ael.call(this,t,f,o);};
try{
"use strict";
const B=window.BOOK, LANG=(window.LANG==="en")?"en":"uk", EN=LANG==="en", SITE=B.site;
const L=B.laureates.map(l=>EN&&l.en?Object.assign({},l,{name:l.en.name,lines:l.en.lines,country:l.en.country,date:l.en.date,roles:l.en.roles,reasons:l.en.reasons,city:"Kyiv"}):l);
const PFX=EN?"en/":"", ROOT=EN?(B.root_en||B.root+"en/"):B.root;
const $=(s,r=document)=>r.querySelector(s);
const GH=/github\.io$/.test(location.hostname);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const nw=t=>esc(t).replace(/«[^«»]{1,42}»|“[^“”]{1,42}”/g,m=>`<span class="nw">${m}</span>`).replace(/[\p{L}\d’'ʼ.]+(?:[-‑–][\p{L}\d’'ʼ.]+)+/gu,m=>`<span class="nw">${m}</span>`);
const medal=`<span class="medal star"><img src="img/order-star.webp" alt=""></span>`;
const TX={
uk:{
 AWARD:`<span class="ln">Всесвітнього Ордена Золотої Зірки</span><span class="ln">культурної дипломатії</span>`,
 ORDER:`<span class="ln">Всесвітній Орден Золотої Зірки</span><span class="ln">культурної дипломатії</span>`,
 G:{m:"Кавалер",f:"Кавалерка",p:"Кавалери"}, PG:{m:"кавалера",f:"кавалерки",p:"кавалерів"},
 eyeb:l=>`${({m:"Кавалер",f:"Кавалерка",p:"Кавалери"})[l.g]} Ордена Золотої Зірки`, joint:"Спільне нагородження",
 meta:l=>`Посвідчення ордена <span class="nw"><b>№ ${esc(l.no)}</b></span> · <span class="nw">${esc(l.date)}</span> · <span class="nw">м. ${esc(l.city)}</span>`,
 cap:l=>`${esc(l.date)} · м. ${esc(l.city)}`,
 EB:{cert:l=>`Посвідчення ордена · № ${esc(l.no)}`, set:l=>l.no?`Орден і посвідчення · № ${esc(l.no)}`:"Орден і посвідчення", photo:l=>"Вручення ордена", star:l=>"Знак ордена"},
 ALT:{cert:"Посвідчення кавалера Ордена Золотої Зірки культурної дипломатії", set:"Орден Золотої Зірки культурної дипломатії і посвідчення", photo:"Вручення Ордена Золотої Зірки культурної дипломатії", star:"Всесвітній Орден Золотої Зірки культурної дипломатії"},
 zoom:"Збільшити зображення", reasonsH:"За що нагороджено", ogm:n=>`Альманах кавалерів · сторінка ${n}`, more:l=>`Сторінка ${({m:"кавалера",f:"кавалерки",p:"кавалерів"})[l.g]} →`, lauUrl:l=>`${SITE}laureates/${l.page}/`,
 cover:`<div class="org"><span class="fit">ГО «Посольство культурної дипломатії»</span></div>`, big:"АЛЬМАНАХ", sub:"кавалерів", tom:"Том I · 2026",
 exl:`<span class="ln">Посольство</span><span class="ln">культурної дипломатії</span>`,
 title:`<div class="org"><span class="ln">Громадська організація</span><span class="ln">«Посольство культурної дипломатії»</span></div>
 <h2 class="serif"><span class="ln">Альманах</span><span class="ln">кавалерів</span></h2>`, tm:`<span class="ln">Том перший</span><span class="ln">Київ · 2026</span>`,
 prose:`<h3>Слово до альманаху</h3><i class="orn"></i>
 <p class="first">Ця книга є золотим літописом шани. На її сторінках закарбовано імена тих, кого громадська організація <span class="nw">«Посольство культурної дипломатії»</span> удостоїла Всесвітнього Ордена Золотої Зірки культурної дипломатії, найвищого знака, що увінчує шлях лауреата Міжнародної премії <span class="nw">«Культурна дипломатія»</span>.</p>
 <p>У серці ордена, на синій емалі неба, лине крилатий Гермес, посланець богів і покровитель вісників, перемовин і порозуміння. У його руці кадуцей, жезл, із яким давні вісники неторканими проходили крізь чужі землі, бо несли слово миру. Білосніжне коло з написом <span class="nw">«World Order of Cultural Diplomacy»</span> обіймає його, мов чистота намірів, а шістнадцять золотих променів розходяться на всі сторони світу, наче троянда вітрів, що вказує шлях кораблям.</p>
 <p>Серед кавалерів є митці й співаки, режисери та скульптори, вчені й педагоги, дипломати й провідники української громади за океаном. Різні країни, мови й долі, та одна велика місія: будувати мости між народами силою культури.</p>
 <p>Гортаючи ці сторінки, схилімо голову перед тими, хто несе світло України у світ. Нехай їхні імена сяють, як промені Золотої Зірки, і кличуть нові покоління до високого служіння.</p>
 <div class="sign">Роман Каширін<small>Засновник ГО «Посольство культурної дипломатії»</small></div>`,
 toc:"Зміст", mh:`<span class="ln">World Order</span><span class="ln">of Cultural Diplomacy</span>`, motto:`<span class="ln">Напис на білій емалі ордена</span>`,
 odeH:`<span class="ln">Ода</span><span class="ln">Кавалерам Золотої Зірки</span>`,
 ode:[["Сія над світом Зірка золота,","Шістнадцять променів до всіх країн;","Гермес крилатий в синяві літа","Із вістю миру над вогнем руїн."],["В руці його не меч, а жезл священний,","Що відмикає брами і серця:","Так пісня, слово, мармур натхненний","Єднають світ від краю до кінця."],["Митці й учені, лицарі натхнення,","Посли добра в далеких сторонах,","Вам сяє Зірка, мов благословення,","І кличе далі в зоряних світах."],["Тож хай летить над світом, як молитва,","Ваш славний знак крізь далі і літа:","Культура є міст, а не стіна й не битва,","І в нім сія ця Зірка золота!"]],
 endb:`<span class="ln">Культурна дипломатія</span>`, ends:`<span class="ln">Всесвітній Орден</span><span class="ln">Золотої Зірки</span>`,
 backorg:`<span class="ln">Громадська організація</span><span class="ln">«Посольство культурної дипломатії»</span>`,
 docT:l=>l?`${l.name} — Альманах кавалерів Ордена Золотої Зірки культурної дипломатії`:"Альманах кавалерів Всесвітнього Ордена Золотої Зірки культурної дипломатії",
 pos:{cover:"Обкладинка",backc:"Задня обкладинка",title:"Титул",s2:"Слово · Зміст",s3:"Зміст · Напис ордена",ode:"Ода кавалерам Золотої Зірки",page:(a,b)=>`Сторінка ${a} з ${b}`,spread:(a,b)=>`Розворот ${a} з ${b}`},
 sndOn:"Вимкнути звук", sndOff:"Увімкнути звук",
 shareT:l=>l?`${l.name} — ${({m:"кавалер",f:"кавалерка",p:"кавалери"})[l.g]} Всесвітнього Ордена Золотої Зірки культурної дипломатії`:"Альманах кавалерів Всесвітнього Ордена Золотої Зірки культурної дипломатії",
 copied:"Посилання на цей розворот скопійовано", linkP:"Посилання:", award:l=>`Нагорода: ${l.name}`
},
en:{
 AWARD:`<span class="ln">of the World Order of the Golden Star</span><span class="ln">of Cultural Diplomacy</span>`,
 ORDER:`<span class="ln">World Order of the Golden Star</span><span class="ln">of Cultural Diplomacy</span>`,
 eyeb:l=>l.g==="p"?"Holders of the Order of the Golden Star":"Holder of the Order of the Golden Star", joint:"Joint award",
 meta:l=>`Certificate of the Order <span class="nw"><b>No. ${esc(l.no)}</b></span> · <span class="nw">${esc(l.date)}</span> · <span class="nw">${esc(l.city)}</span>`,
 cap:l=>`${esc(l.date)} · ${esc(l.city)}`,
 EB:{cert:l=>`Certificate of the Order · No. ${esc(l.no)}`, set:l=>l.no?`Order and certificate · No. ${esc(l.no)}`:"Order and certificate", photo:l=>"Presentation of the Order", star:l=>"Insignia of the Order"},
 ALT:{cert:"Certificate of a holder of the Order of the Golden Star of Cultural Diplomacy", set:"Order of the Golden Star of Cultural Diplomacy and certificate", photo:"Presentation of the Order of the Golden Star of Cultural Diplomacy", star:"World Order of the Golden Star of Cultural Diplomacy"},
 zoom:"Enlarge image", reasonsH:"Grounds for the award", ogm:n=>`Almanac of the Holders · page ${n}`, more:l=>l.g==="p"?"Holders’ page →":"Holder’s page →", lauUrl:l=>`${SITE}laureates/${l.page}/?lang=en`,
 cover:`<div class="org"><span class="ln">Public organization</span><span class="ln">“Embassy of Cultural Diplomacy”</span></div>`, big:"ALMANAC", sub:"of the Holders", tom:"Volume I · 2026",
 exl:`<span class="ln">Embassy of Cultural Diplomacy</span>`,
 title:`<div class="org"><span class="ln">Public organization</span><span class="ln">“Embassy of Cultural Diplomacy”</span></div>
 <h2 class="serif"><span class="ln">Almanac</span><span class="ln">of the Holders</span></h2>`, tm:`<span class="ln">Volume One</span><span class="ln">Kyiv · 2026</span>`,
 prose:`<h3>Foreword</h3><i class="orn"></i>
 <p class="first">This book is a golden chronicle of honour. Its pages bear the names of those whom the Public organization <span class="nw">“Embassy of Cultural Diplomacy”</span> has deemed worthy of the World Order of the Golden Star of Cultural Diplomacy, the highest sign that crowns the path of a laureate of the International Award <span class="nw">“Cultural Diplomacy”</span>.</p>
 <p>At the heart of the Order, on the blue enamel of the sky, flies winged Hermes, messenger of the gods and patron of heralds, negotiation and understanding. In his hand is the caduceus, the staff with which heralds of old passed unharmed through foreign lands, for they carried the word of peace. A snow-white ring inscribed <span class="nw">“World Order of Cultural Diplomacy”</span> embraces him like purity of intent, and sixteen golden rays reach out to every corner of the world, like a compass rose guiding ships on their way.</p>
 <p>Among the holders are artists and singers, directors and sculptors, scholars and educators, diplomats and leaders of the Ukrainian community across the ocean. Different countries, languages and destinies, yet one great mission: to build bridges between nations through the power of culture.</p>
 <p>As we turn these pages, let us bow our heads before those who carry the light of Ukraine into the world. May their names shine like the rays of the Golden Star and call new generations to noble service.</p>
 <div class="sign">Roman Kashyrin<small>Founder of the Public organization <span class="nw">“Embassy of Cultural Diplomacy”</span></small></div>`,
 toc:"Contents", mh:`<span class="ln">World Order</span><span class="ln">of Cultural Diplomacy</span>`, motto:`<span class="ln">The inscription on the white enamel of the Order</span>`,
 odeH:`<span class="ln">Ode</span><span class="ln">to the Holders of the Golden Star</span>`,
 ode:[["Above the world the Golden Star is burning,","Sixteen bright rays to every land and shore;","And Hermes, winged, from azure skies returning,","Brings word of peace above the flames of war."],["He bears no sword, but holds the herald’s wand","That opens gates and hearts in every nation;","So song and word and bronze, from land to land,","Unite the world in one bright constellation."],["You artists, scholars, knights of inspiration,","Envoys of good in lands both near and far,","For you it shines in solemn celebration","And calls you onward, higher than a star."],["So let it soar, a prayer above the ages,","Your noble sign through distance and through time:","Culture’s a bridge, not war that ever rages,","And over it the Golden Star will shine!"]],
 endb:`<span class="ln">Cultural Diplomacy</span>`, ends:`<span class="ln">World Order</span><span class="ln">of the Golden Star</span>`,
 backorg:`<span class="ln">Public organization</span><span class="ln">“Embassy of Cultural Diplomacy”</span>`,
 docT:l=>l?`${l.name} — Almanac of the Holders of the Order of the Golden Star of Cultural Diplomacy`:"Almanac of the Holders of the World Order of the Golden Star of Cultural Diplomacy",
 pos:{cover:"Cover",backc:"Back cover",title:"Title page",s2:"Foreword · Contents",s3:"Contents · Inscription",ode:"Ode to the Holders of the Golden Star",page:(a,b)=>`Page ${a} of ${b}`,spread:(a,b)=>`Spread ${a} of ${b}`},
 sndOn:"Turn sound off", sndOff:"Turn sound on",
 shareT:l=>l?`${l.name} — ${l.g==="p"?"holders":"holder"} of the World Order of the Golden Star of Cultural Diplomacy`:"Almanac of the Holders of the World Order of the Golden Star of Cultural Diplomacy",
 copied:"Link to this spread copied", linkP:"Link:", award:l=>`Award: ${l.name}`
}}[LANG];
const AWARD=TX.AWARD, ORDER=TX.ORDER;
const FIRST_L=7; // перша ліва сторінка кавалера
const lauLeft=i=>FIRST_L+2*i;
const fullName=l=>l.name;
const metaLine=l=> l.no ? TX.meta(l) : "";
const capLine=l=> l.date? TX.cap(l) : "";
const EB=TX.EB, ALT=TX.ALT;

/* ---------- сторінки ---------- */
const P=[];
P.push({cls:"cover front",html:`<i class="spine"></i><div class="cf"></div><i class="corner tl"></i><i class="corner tr"></i><i class="corner bl"></i><i class="corner br"></i>
 <div class="cv">${TX.cover}<div class="nest">${medal}</div>
 <h1 class="goldt"><span class="big fit">${TX.big}</span><span class="sub">${TX.sub}</span></h1>
 <div class="award goldt">${AWARD}</div><div class="tom">${TX.tom}</div></div>`});
P.push({cls:"endp back",html:`<div class="ex">${medal}<b>Ex libris</b><small>${TX.exl}</small></div>`});
P.push({cls:"paper front",html:`<div class="pg title"><i class="frame"></i>${medal}
 ${TX.title}<div class="aw">${AWARD}</div>
 <div class="tm">${TX.tm}</div></div>`});
P.push({cls:"paper back",html:`<div class="pg prose"><i class="frame"></i>${TX.prose}
 </div>`});
const tocLi=(l,i)=>`<li><a href="${PFX}${l.slug}/" data-go="${l.slug}"><span class="nm fit">${esc(fullName(l))}</span><span class="dots"></span><span class="n">${lauLeft(i)}</span></a></li>`;
const HALF=Math.ceil(L.length/2);
P.push({cls:"paper front",html:`<div class="pg toc"><i class="frame"></i><h3>${TX.toc}</h3><i class="orn"></i><ol>${L.slice(0,HALF).map((l,i)=>tocLi(l,i)).join("")}</ol><div class="folio">4</div></div>`});
P.push({cls:"paper back",html:`<div class="pg toc"><i class="frame"></i><h3>${TX.toc}</h3><i class="orn"></i><ol>${L.slice(HALF).map((l,i)=>tocLi(l,i+HALF)).join("")}${"<li class=\"pad\"></li>".repeat(Math.max(0,2*HALF-L.length))}</ol><div class="folio">5</div></div>`});
P.push({cls:"paper front",html:`<div class="pg title motto"><i class="frame"></i>${medal}
 <div class="aw">${ORDER}</div><h2 class="serif mh">${TX.mh}</h2>
 <div class="tm">${TX.motto}</div><div class="folio">6</div></div>`});
L.forEach((l,i)=>{
  const n=lauLeft(i), cap=capLine(l), wide=l.w/l.h>=1.2;
  const ebt=l.ebt&&l.ebt[LANG], gal=window.KGAL?KGAL.strip(l):"";
  const pic=`<button type="button" data-zoom="${i}" aria-label="${TX.zoom}"${wide?"":` style="aspect-ratio:${l.w}/${l.h};--ar:${(l.w/l.h).toFixed(4)}"`}><img data-src="${l.img}" alt="${esc(ebt||ALT[l.kind])}: ${esc(fullName(l))}"><span class="zoom">⤢</span></button>`;
  const body = wide
    ? `<div class="pic hz">${pic}</div><div class="sig">${medal}<div class="on">${ORDER}</div></div>`
    : `<div class="pic vt ${l.kind}">${pic}</div>`;
  P.push({cls:"paper back",slug:l.slug,html:`<div class="pg dip ${l.kind}${gal?" hasgal":""}"><i class="frame"></i><div class="eb">${ebt?esc(ebt):EB[l.kind](l)}</div>
   ${body}${gal}${cap?`<div class="cap">${cap}</div>`:""}<div class="folio">${n}</div></div>`});
  const ml=metaLine(l);
  P.push({cls:"paper front",slug:l.slug,html:`<div class="pg lau ${l.g}"><i class="frame"></i>${medal}
   <div class="eb"><span class="ln">${TX.eyeb(l)}</span>${l.joint?`<span class="ln joint">${TX.joint}</span>`:""}</div>
   <h2><span class="ln fit">${esc(l.lines[0])}</span>${l.lines[1]?`<span class="ln fit">${esc(l.lines[1])}</span>`:""}</h2><div class="ctry">${l.country.split("|").map(x=>`<span class="ln">${esc(x)}</span>`).join("")}</div><i class="orn"></i><div class="og-meta">${TX.ogm(n+1)}</div>
   <div class="body"><ul class="roles">${l.roles.map(r=>`<li>${nw(r)}</li>`).join("")}</ul>
   <h4>${TX.reasonsH}</h4><ol class="reasons">${l.reasons.map(r=>`<li>${nw(r)}</li>`).join("")}</ol>
   ${ml?`<div class="meta">${ml}</div>`:`<div class="meta empty"></div>`}
   <div><a class="more" href="${TX.lauUrl(l)}" target="_blank" rel="noopener">${TX.more(l)}</a></div></div>
   <div class="folio">${n+1}</div></div>`});
});
P.push({cls:"paper back",html:`<div class="pg fin ode"><i class="frame"></i>${medal}<h3>${TX.odeH}</h3><i class="orn"></i>
 <div class="poem">${TX.ode.map(st=>`<div class="st">${st.map(x=>`<span class="ln">${x}</span>`).join("")}</div>`).join("")}</div><div class="folio">${P.length}</div></div>`});
P.push({cls:"endp front",html:`<div class="ex">${medal}<b>${TX.endb}</b><small>${TX.ends}</small></div>`});
P.push({cls:"cover back",html:`<i class="spine"></i><div class="cf"></div><div class="bcv">${medal}<b class="goldt">${ORDER}</b><small>${TX.backorg}</small></div>`});
if(P.length%2) throw new Error("непарна кількість сторінок");
const M=P.length, NL=M/2;

/* ---------- побудова DOM ---------- */
const stage=$(".stage"), vp=$(".viewport"), book=$(".book");
book.innerHTML=`<div class="block l"><div class="gilt"></div><div class="base"></div></div><div class="block r"><div class="gilt"></div><div class="base"></div></div><div class="ribbon"></div>`;
const leaves=[];
for(let i=0;i<NL;i++){
  const lf=document.createElement("div");lf.className="leaf";
  const f=P[2*i],b=P[2*i+1];
  lf.innerHTML=`<div class="face ${f.cls}">${f.html}</div><div class="face ${b.cls}">${b.html}</div>`;
  book.appendChild(lf);leaves.push(lf);
}
const blockL=$(".block.l",book),blockR=$(".block.r",book),ribbon=$(".ribbon",book);

/* ---------- стан ---------- */
let single=false, pw=0, ph=0;
let c=0;                       // поточна сторінка (для одно-сторінкового режиму)
const spreadOf=p=>Math.ceil(p/2);
let s=0;                       // поточний розворот: перегорнуто аркушів 0..s-1

function zFor(i,flipped){return flipped? i+1 : NL-i}
/* видно лише аркуші поточного розвороту (і ті, що саме гортаються) — інші не просвічують */
function vis(lo,hi){ leaves.forEach((lf,i)=>{ lf.style.visibility=(lf._busy||(i>=lo&&i<=hi))?"":"hidden"; }); }
function settle(){ if(!leaves.some(l=>l._busy)) vis(s-1,s); }
function applyLeaves(instant){
  leaves.forEach((lf,i)=>{
    const f=i<s;
    if(instant){lf.style.transition="none";}
    lf.classList.toggle("flipped",f);
    if(!lf._busy) lf.style.zIndex=zFor(i,f);
    if(instant){void lf.offsetWidth;lf.style.transition="";}
  });
  settle();
}
function layout(){
  const og=document.body.classList.contains("og"), W=innerWidth,H=innerHeight, top=og?14:60, bot=og?14:74;
  const avH=H-top-bot-(og?6:18), avW=W-(og?40:24);
  single = W < H*0.95;
  document.body.classList.toggle("single",single);
  if(single){ph=Math.min(avH-26,(avW-28)*1.414); pw=ph/1.414;}
  else{ph=Math.min(avH,(avW/2)*1.414,1100); pw=ph/1.414;}
  pw=Math.floor(pw);ph=Math.floor(pw*1.414);
  document.documentElement.style.setProperty("--u",(pw/100)+"px");
  book.style.width=(2*pw)+"px";book.style.height=ph+"px";
  vp.style.width=(single?pw:2*pw)+"px";vp.style.height=ph+"px";
  vp.style.marginTop=(top-bot)+"px";
  book.style.setProperty("--rib",Math.round(ph*.07)+"px");
  fitAll();
  camera(true);
  const nv=$(".nav"); if(nv&&!og){ const gap=nv.getBoundingClientRect().top+18-vp.getBoundingClientRect().bottom; book.style.setProperty("--rib",Math.max(0,Math.min(Math.round(ph*.07),Math.floor(gap)))+"px"); }
}
function camera(instant){
  let x=0;
  if(single){ x = (c%2===0)? -pw : 0; if(c===0) x=-pw; }
  else{ if(s===0) x=-pw/2; else if(s===NL) x=pw/2; }
  if(instant){book.style.transition="none";}
  book.style.transform=`translateX(${x}px)`;
  if(instant){void book.offsetWidth;book.style.transition="";}
  const T=Math.max(4,pw*.035);
  book.style.setProperty("--tr",(T*(NL-s)/NL+1)+"px");
  book.style.setProperty("--tl",(T*s/NL+1)+"px");
  blockL.style.opacity = s>0?1:0;
  blockR.style.opacity = s<NL?1:0;
  ribbon.style.opacity = s<NL?1:0;
  document.body.classList.toggle("closed", s===0||s===NL);
  ui();
}

/* ---------- вміщення тексту без переносів ---------- */
function fitLine(el){
  el.style.fontSize="";
  const par=el.parentElement, avail=par.clientWidth - (parseFloat(getComputedStyle(par).paddingLeft)+parseFloat(getComputedStyle(par).paddingRight));
  const w=el.scrollWidth;
  if(w>avail&&avail>0){let fs=parseFloat(getComputedStyle(el).fontSize)*avail/w*.985;el.style.fontSize=fs+"px";let k=0;while(el.scrollWidth>Math.min(avail,el.clientWidth||avail)&&k++<40){fs*=.985;el.style.fontSize=fs+"px";}}
}
function fitToc(a){
  const nm=a.querySelector(".nm"); nm.style.fontSize="";
  const n=a.querySelector(".n"), avail=a.clientWidth-n.offsetWidth-pw*.06;
  if(nm.scrollWidth>avail){const fs=parseFloat(getComputedStyle(nm).fontSize);nm.style.fontSize=(fs*avail/nm.scrollWidth)+"px";}
}
function fitAll(){
  document.querySelectorAll(".lau,.prose,.ode").forEach(pg=>{
    pg.classList.remove("scroll");pg.style.setProperty("--fs",1);
    const body=pg.querySelector(".body")||pg;
    const poem=pg.querySelector(".poem"), fo=pg.querySelector(".folio");
    const over=()=>poem? poem.offsetTop+poem.offsetHeight > fo.offsetTop-pw*.02 : body===pg? pg.scrollHeight>pg.clientHeight+1 : body.scrollHeight>body.clientHeight+1;
    let f=1; const mn=.56; while(over()&&f>mn){f-=.01;pg.style.setProperty("--fs",f.toFixed(2));}
    if(over()) pg.classList.add("scroll");
  });
  document.querySelectorAll(".ln,.fit").forEach(el=>{ if(!el.closest(".toc")) fitLine(el); });
  document.querySelectorAll(".toc li a").forEach(fitToc);
}

/* ---------- звук гортання (синтез, без файлів) ---------- */
let ac=null, soundOn=true;
try{ soundOn = localStorage.getItem("almanakh-sound")!=="off"; }catch(e){}
function ctx(){ if(!ac){ try{ac=new (window.AudioContext||window.webkitAudioContext)();}catch(e){} } if(ac&&ac.state==="suspended") ac.resume(); return ac; }
function flipSound(kind){
  if(!soundOn) return; const a=ctx(); if(!a) return;
  const hard=kind==="cover", dur=hard? .55 : .42+Math.random()*.16, sr=a.sampleRate, n=Math.floor(sr*dur);
  const buf=a.createBuffer(1,n,sr), d=buf.getChannelData(0);
  let crk=0; const bumps=hard?3:6+Math.floor(Math.random()*5), pos=[];
  for(let k=0;k<bumps;k++) pos.push(Math.random()*.8);
  for(let i=0;i<n;i++){
    const t=i/n;
    let env = t<.08? t/.08 : Math.pow(1-(t-.08)/.92,1.6);
    env *= .55+.45*Math.sin(Math.PI*Math.min(1,t*1.15));
    let b=0; for(const p of pos){const q=(t-p)*60; if(q>0&&q<6) b+=Math.exp(-q)*.9;}
    crk = crk*.6 + (Math.random()*2-1)*.4;
    d[i]=((Math.random()*2-1)*.55 + crk*.6)*(env*(.55+b));
  }
  const src=a.createBufferSource(); src.buffer=buf;
  const hp=a.createBiquadFilter(); hp.type="highpass"; hp.frequency.value=hard?220:480;
  const bp=a.createBiquadFilter(); bp.type="lowpass"; bp.Q.value=.7;
  const t0=a.currentTime;
  bp.frequency.setValueAtTime(hard?2600:5200+Math.random()*1500,t0);
  bp.frequency.exponentialRampToValueAtTime(hard?700:1700,t0+dur);
  const g=a.createGain(); g.gain.value=hard?.24:.17;
  src.connect(hp);hp.connect(bp);bp.connect(g);g.connect(a.destination);src.start(t0);
  // м'який удар сторінки, що лягла
  const thump=a.createOscillator(), tg=a.createGain();
  thump.type="sine"; thump.frequency.setValueAtTime(hard?95:150,t0+dur*.78); thump.frequency.exponentialRampToValueAtTime(55,t0+dur);
  tg.gain.setValueAtTime(0,t0); tg.gain.setValueAtTime(0,t0+dur*.78); tg.gain.linearRampToValueAtTime(hard?.15:.06,t0+dur*.8); tg.gain.exponentialRampToValueAtTime(.001,t0+dur+.12);
  thump.connect(tg);tg.connect(a.destination);thump.start(t0);thump.stop(t0+dur+.15);
}

/* ---------- гортання ---------- */
let busy=false;
function turnTo(ns, opts={}){
  ns=Math.max(0,Math.min(NL,ns));
  if(ns===s){camera();return Promise.resolve();}
  const fwd=ns>s, idx=[]; if(fwd) for(let i=s;i<ns;i++) idx.push(i); else for(let i=s-1;i>=ns;i--) idx.push(i);
  const many=idx.length>1, stagger=many? Math.min(90, 900/idx.length) : 0, dur=many? .7 : .9;
  busy=true;
  idx.forEach(i=>{leaves[i]._busy=true;});
  vis(Math.min(s,ns)-1,Math.max(s,ns));
  idx.forEach((i,k)=>{
    const lf=leaves[i];
    setTimeout(()=>{
      lf.style.zIndex=1000+k; lf.style.setProperty("--dur",dur+"s");
      lf.classList.add("turning"); lf.classList.toggle("flipped",fwd);
      if(k===0||k===idx.length-1||(k%4===0)) flipSound((i===0||i===NL-1)?"cover":"page");
      setTimeout(()=>{lf.classList.remove("turning");},dur*600);
      setTimeout(()=>{lf._busy=false;lf.style.zIndex=zFor(i,i<s);lf.style.removeProperty("--dur");settle();},dur*1000+30);
    },k*stagger);
  });
  s=ns; loadNear();
  camera();
  const total=(idx.length-1)*stagger+dur*1000+60;
  return new Promise(r=>setTimeout(()=>{busy=false;r();},total));
}
function flash(){ if(!single) return; vp.classList.remove("pgin"); void vp.offsetWidth; vp.classList.add("pgin"); }
function next(){
  if(single){ flash();
    if(c>=M-1) return;
    if(c%2===1){ c++; camera(); }          // ліва → права в межах розвороту
    else { c++; turnTo(spreadOf(c)); }
  } else { if(s>=NL) return; turnTo(s+1).then(()=>{}); c=s===0?0:2*s-1; }
  afterMove();
}
function prev(){
  if(single){ flash();
    if(c<=0) return;
    if(c%2===0){ c--; camera(); }
    else { c--; turnTo(spreadOf(c)); }
  } else { if(s<=0) return; turnTo(s-1); c=s===0?0:2*s-1; }
  afterMove();
}
function goPage(p){ flash(); c=Math.max(0,Math.min(M-1,p)); turnTo(spreadOf(c)); afterMove(); }
function goSlug(slug){ const i=L.findIndex(l=>l.slug===slug); if(i>=0) goPage(lauLeft(i)); }

/* ---------- адреса розвороту ---------- */
function currentSlug(){
  if(single) return P[c]&&P[c].slug;
  const l=P[2*s-1], r=P[2*s]; return (l&&l.slug)||(r&&r.slug)||null;
}
function afterMove(){
  const sl=currentSlug();
  const url = GH ? B.root+(sl? sl+"/" : "")+(EN?"?lang=en":"") : location.pathname+location.search+(sl?"#"+sl:"");
  try{ history.replaceState(null,"",url); }catch(e){}
  const l=sl&&L.find(x=>x.slug===sl);
  document.title = TX.docT(l);
  ui(); hideHint();
}

/* ---------- інтерфейс ---------- */
const posEl=$(".pos"), bPrev=$("#prev"), bNext=$("#next");
function ui(){
  if(!posEl) return;
  const sl=currentSlug(), l=sl&&L.find(x=>x.slug===sl);
  let label;
  const Q=TX.pos;
  if(s===0) label=Q.cover; else if(s===NL) label=Q.backc;
  else if(l) label=l.name;
  else if(s===1) label=Q.title; else if(s===2) label=Q.s2; else if(s===3) label=Q.s3; else label=Q.ode;
  posEl.innerHTML=`<b>${esc(label)}</b>${single?Q.page(c+1,M):Q.spread(s+1,NL+1)}`;
  const nb=posEl.querySelector("b"); if(nb){ let f=16; nb.style.fontSize=f+"px"; while(nb.clientWidth&&nb.scrollWidth>nb.clientWidth&&f>9){ f-=.25; nb.style.fontSize=f+"px"; } }
  bPrev.disabled = single? c<=0 : s<=0;
  bNext.disabled = single? c>=M-1 : s>=NL;
  const sb=$("#snd"); if(sb){sb.innerHTML=soundOn?ICON.on:ICON.off; sb.setAttribute("aria-label",soundOn?TX.sndOn:TX.sndOff);}
}
const ICON={on:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>`,
 off:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 6 6M22 9l-6 6"/></svg>`};
let hintT=null; function hideHint(){const h=$(".hint"); if(h) h.style.opacity=0;}
function toast(t){const e=$(".toast");e.textContent=t;e.classList.add("on");setTimeout(()=>e.classList.remove("on"),1800);}

bPrev&&bPrev.addEventListener("click",prev);
bNext&&bNext.addEventListener("click",next);
$("#snd")&&$("#snd").addEventListener("click",()=>{soundOn=!soundOn;try{localStorage.setItem("almanakh-sound",soundOn?"on":"off");}catch(e){} if(soundOn) flipSound("page"); ui();});
/* перемикач мови УКР / ENG */
(function(){
  const bar=$(".bar"), tb=$("#toc"); if(!bar||!tb) return;
  const sw=document.createElement("div"); sw.className="lng"; sw.setAttribute("role","group"); sw.setAttribute("aria-label",EN?"Language":"Мова");
  sw.innerHTML=`<button type="button" data-l="uk"${EN?"":' aria-current="true"'}>УКР</button><button type="button" data-l="en"${EN?' aria-current="true"':""}>ENG</button>`;
  bar.insertBefore(sw,tb);
  sw.addEventListener("click",e=>{const b=e.target.closest("button[data-l]"); if(!b) return; const to=b.dataset.l;
    try{localStorage.setItem("kd-lang",to);}catch(er){}
    if(to===LANG) return; const sl=currentSlug();
    window.__almSwitch&&window.__almSwitch(to);});
})();
$("#toc")&&$("#toc").addEventListener("click",()=>goPage(4));
$("#share")&&$("#share").addEventListener("click",async()=>{
  const sl=currentSlug(), url=GH ? ROOT+(sl?sl+"/":"") : location.href.split("#")[0]+(sl?"#"+sl:""), l=sl&&L.find(x=>x.slug===sl);
  const title=TX.shareT(l);
  if(navigator.share){ try{ await navigator.share({title,url}); return; }catch(e){ if(e&&e.name==="AbortError") return; } }
  try{ await navigator.clipboard.writeText(url); toast(TX.copied); }catch(e){ prompt(TX.linkP,url); }
});
document.addEventListener("keydown",e=>{
  if($(".lb.on")){ if(e.key==="Escape") closeLb(); return; }
  if(e.key==="ArrowRight"||e.key==="PageDown"){e.preventDefault();next();}
  else if(e.key==="ArrowLeft"||e.key==="PageUp"){e.preventDefault();prev();}
  else if(e.key==="Home"){goPage(0);} else if(e.key==="End"){goPage(M-1);}
});
// дотик і клік по сторінці
let sx=0,sy=0,st=0;
stage.addEventListener("pointerdown",e=>{sx=e.clientX;sy=e.clientY;st=Date.now();},{passive:true});
stage.addEventListener("pointerup",e=>{
  if(e.target.closest("a,button")) return;
  const dx=e.clientX-sx, dy=e.clientY-sy;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){ dx<0?next():prev(); return; }
  if(Math.abs(dx)<8&&Math.abs(dy)<8&&Date.now()-st<500){
    const r=vp.getBoundingClientRect(); const x=e.clientX-r.left;
    if(single){ x>r.width*.35? next(): prev(); }
    else{ x>r.width/2? next(): prev(); }
  }
});
book.addEventListener("click",e=>{
  const a=e.target.closest("a[data-go]"); if(a){e.preventDefault();goSlug(a.dataset.go);return;}
  const z=e.target.closest("[data-zoom]"); if(z){openLb(+z.dataset.zoom);}
});
// перегляд грамоти
const lb=$(".lb");
function openLb(i){const l=L[i]; if(window.KGAL&&(B.laureates[i].photos||[]).length){KGAL.open(B.laureates[i],0);return;}lb.querySelector("img").src=l.img;lb.querySelector("img").alt=TX.award(l);lb.classList.add("on");}
function closeLb(){lb.classList.remove("on");}
lb.addEventListener("click",closeLb);

/* ---------- зображення поблизу ---------- */
function loadNear(){
  const lo=Math.max(0,2*s-6), hi=Math.min(M-1,2*s+6);
  for(let p=lo;p<=hi;p++){
    const lf=leaves[Math.floor(p/2)]; if(!lf) continue;
    lf.querySelectorAll("img[data-src]").forEach(im=>{im.src=im.dataset.src;im.removeAttribute("data-src");});
  }
}

/* ---------- старт ---------- */
function startSlug(){
  if(window.START) return window.START;
  const q=new URLSearchParams(location.search).get("l"); if(q) return q;
  if(location.hash.length>1) return decodeURIComponent(location.hash.slice(1));
  return null;
}
document.body.classList.toggle("og",/[?&]og\b/.test(location.search));
layout();
const ss=startSlug(), si=ss? L.findIndex(l=>l.slug===ss) : -1;
if(si>=0){ c=lauLeft(si); s=spreadOf(c); }
else if(window.START_C!=null){ c=Math.max(0,Math.min(M-1,window.START_C)); s=spreadOf(c); window.START_C=null; }
applyLeaves(true); loadNear(); camera(true); ui();
if(si<0) loadNear();
if(document.fonts&&document.fonts.ready) document.fonts.ready.then(()=>{fitAll();ui();});
let rt=null; addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(layout,120);});
setTimeout(hideHint,6000);
window.__book={get slug(){return currentSlug()},goSlug,goPage,next,prev,get s(){return s},get c(){return c},M,NL};
}finally{EventTarget.prototype.addEventListener=__ael;}
return ()=>__S.abort();
};
