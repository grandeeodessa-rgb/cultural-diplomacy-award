/* Книга-альманах: аркуші, золотий обріз, звук гортання, адреса кожного розвороту */
window.__almBoot=function(){
const __S=new AbortController(), __ael=EventTarget.prototype.addEventListener;
EventTarget.prototype.addEventListener=function(t,f,o){o=(o==null||typeof o==="boolean")?{capture:!!o}:Object.assign({},o);if(!o.signal)o.signal=__S.signal;return __ael.call(this,t,f,o);};
try{
"use strict";
const B=window.BOOK, LANG=(window.LANG==="en")?"en":"uk", EN=LANG==="en", SITE=B.site;
const L=B.laureates.map(l=>EN&&l.en?Object.assign({},l,{given:l.en.given,surname:l.en.surname,date:l.en.date,roles:l.en.roles,reasons:l.en.reasons,city:l.city?"Kyiv":""}):l);
const PFX=EN?"en/":"", ROOT=EN?(B.root_en||B.root+"en/"):B.root;
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const nw=t=>esc(t).replace(/«[^«»]{1,42}»|“[^“”]{1,42}”/g,m=>`<span class="nw">${m}</span>`).replace(/[\p{L}\d’'ʼ.]+(?:[-‑–][\p{L}\d’'ʼ.]+)+/gu,m=>`<span class="nw">${m}</span>`);
const medal=`<span class="medal"><img src="img/medal.jpg" alt=""></span>`;
const TX={
uk:{
 AWARD:`<span class="ln">Міжнародної премії</span><span class="ln">«Велич Жінки України»</span>`,
 cover:`<div class="org"><span class="fit">ГО «Посольство культурної дипломатії»</span></div>`, big:"АЛЬМАНАХ", sub:"лауреаток", tom:"Том I · 2026",
 exl:`<span class="ln">Посольство</span><span class="ln">культурної дипломатії</span>`,
 title:`<div class="org"><span class="ln">Громадська організація</span><span class="ln">«Посольство культурної дипломатії»</span></div>
 <h2 class="serif"><span class="ln">Альманах</span><span class="ln">лауреаток</span></h2>`, tm:`<span class="ln">Том перший</span><span class="ln">Київ · 2026</span>`,
 prose:`<h3>Слово до альманаху</h3><i class="orn"></i>
 <p class="first">Ця книга — вінок шани українській жінці. На її сторінках золотом вписано імена тих, кого громадська організація <span class="nw">«Посольство культурної дипломатії»</span> удостоїла Міжнародної премії <span class="nw">«Велич Жінки України»</span>.</p>
 <p>Кожна з них несе у світ світло рідної землі: у слові й пісні, у науці й лікарському покликанні, у мистецтві, праці та служінні громаді. Їхні таланти — золоті нитки, якими вишивається велична доля України.</p>
 <p>Гортаючи ці сторінки, схиляймо голову перед мудрістю, красою і незламною силою українських жінок — берегинь роду, творчинь майбутнього, посланниць нашої культури в усьому світі.</p>
 <p>Нехай їхні імена сяють, мов зорі над рідною землею, і надихають нові покоління на звитягу, творчість і любов до України.</p>
 <div class="sign">Роман Каширін<small>Засновник ГО «Посольство культурної дипломатії»</small></div>`,
 toc:"Зміст",
 ebPhoto:l=>`Лауреатка · Грамота № ${esc(l.no)}`, ebCert:l=>`Грамота лауреатки · № ${esc(l.no)}`,
 zoomPh:"Збільшити фото", zoomCert:"Збільшити грамоту", grBtn:"Грамота ⤢",
 altPh:l=>`${l.given} ${l.surname} з грамотою та знаком Міжнародної премії «Велич Жінки України»`, altCert:l=>`Грамота лауреатки: ${l.given} ${l.surname}`,
 cap:l=>`${esc(l.date)}${l.city?` · м. ${esc(l.city)}`:""}`,
 eyeb:`<span class="ln">Лауреатка премії</span><span class="ln">«Велич Жінки України»</span>`,
 ogm:n=>`Альманах лауреаток · сторінка ${n}`, reasonsH:"За що присвоєно премію",
 meta:l=>`Рішення <b>№ ${esc(l.no)}</b> · ${esc(l.date)}${l.city?` · м. ${esc(l.city)}`:""}`,
 more:"Сторінка лауреатки →", lauUrl:l=>`${SITE}laureates/${l.slug}/`,
 finH:`<span class="ln">Уклін</span><span class="ln">Українській Жінці!</span>`,
 finP:`Альманах поповнюється новими іменами. Знаєте жінку, чия праця і талант примножують велич України? Подайте її кандидатуру на Міжнародну премію <span class="nw">«Велич Жінки України»</span>.`,
 btn:"Подати кандидатуру",
 odeH:`<span class="ln">Гімн-Ода</span><span class="ln">Жіночій Величі</span>`,
 odeI:"Як фінальний акорд цього вшанування, на честь кожної лауреатки звучать слова, що уособлюють її незламну внутрішню красу:",
 odeS:[
  ["Ви — диво, що всесвіт наповнює змістом,","У Вашому серці — весна і тепло.","Ви світло несете зірковим намистом,","Де все навкруги в Вашу честь ожило."],
  ["Ви — Велич Країни, її горда сила,","В Вас мудрість природи і вічний порив.","Це Ви розправляєте творчості крила,","Щоб кожен із нас справжнє щастя зустрів."],
  ["Прийміть цю відзнаку як знак Вшанування,","Цей титул високий — то Ваш п’єдестал!","Ви — світло для нас, наша віра й кохання,","Ви — справжній, найвищий в житті ідеал."],
  ["Ви — гордість країни, свята і безкрая,","Вас знати — то радість, душі торжество!","Ваш шлях — це мистецтво, що небо вінчає,","Лишаючи людям у спадок добро."]],
 endb:`<span class="ln">«Велич Жінки України»</span>`, ends:`<span class="ln">Міжнародна премія</span>`,
 backb:`<span class="ln">Міжнародна премія</span><span class="ln">«Велич Жінки України»</span>`, backorg:`<span class="ln">Громадська організація</span><span class="ln">«Посольство культурної дипломатії»</span>`,
 docT:l=>l?`${l.given} ${l.surname} — Альманах «Велич Жінки України»`:"Альманах лауреаток Міжнародної премії «Велич Жінки України»",
 pos:{cover:"Обкладинка",backc:"Задня обкладинка",title:"Титул",s2:"Слово · Зміст",fin:"Уклін Українській Жінці",ode:"Гімн-Ода Жіночій Величі",page:(a,b)=>`Сторінка ${a} з ${b}`,spread:(a,b)=>`Розворот ${a} з ${b}`},
 sndOn:"Вимкнути звук", sndOff:"Увімкнути звук",
 shareT:l=>l?`${l.given} ${l.surname} — лауреатка Міжнародної премії «Велич Жінки України»`:"Альманах лауреаток Міжнародної премії «Велич Жінки України»",
 copied:"Посилання на цей розворот скопійовано", linkP:"Посилання:", lbPh:"Фото", lbCert:"Грамота"
},
en:{
 AWARD:`<span class="ln">of the International Award</span><span class="ln">“Greatness of the Woman of Ukraine”</span>`,
 cover:`<div class="org"><span class="fit">NGO “Embassy of Cultural Diplomacy”</span></div>`, big:"ALMANAC", sub:"of the Laureates", tom:"Volume I · 2026",
 exl:`<span class="ln">Embassy</span><span class="ln">of Cultural Diplomacy</span>`,
 title:`<div class="org"><span class="ln">Public organization</span><span class="ln">“Embassy of Cultural Diplomacy”</span></div>
 <h2 class="serif"><span class="ln">Almanac</span><span class="ln">of the Laureates</span></h2>`, tm:`<span class="ln">Volume One</span><span class="ln">Kyiv · 2026</span>`,
 prose:`<h3>Foreword</h3><i class="orn"></i>
 <p class="first">This book is a wreath of honour laid before the Ukrainian woman. Its pages bear, inscribed in gold, the names of those whom the Public organization <span class="nw">“Embassy of Cultural Diplomacy”</span> has deemed worthy of the International Award <span class="nw">“Greatness of the Woman of Ukraine”</span>.</p>
 <p>Each of them carries the light of her native land into the world: in word and song, in science and the healing vocation, in art, in labour and in service to the community. Their talents are golden threads with which the majestic destiny of Ukraine is embroidered.</p>
 <p>As we turn these pages, let us bow our heads before the wisdom, beauty and unbreakable strength of Ukrainian women: guardians of the family line, creators of the future, envoys of our culture throughout the world.</p>
 <p>May their names shine like stars above their native land and inspire new generations to valour, creativity and love for Ukraine.</p>
 <div class="sign">Roman Kashyrin<small>Founder of the Public organization <span class="nw">“Embassy of Cultural Diplomacy”</span></small></div>`,
 toc:"Contents",
 ebPhoto:l=>`Laureate · Certificate No. ${esc(l.no)}`, ebCert:l=>`Laureate certificate · No. ${esc(l.no)}`,
 zoomPh:"Enlarge photo", zoomCert:"Enlarge certificate", grBtn:"Certificate ⤢",
 altPh:l=>`${l.given} ${l.surname} with the certificate and the insignia of the International Award “Greatness of the Woman of Ukraine”`, altCert:l=>`Laureate certificate: ${l.given} ${l.surname}`,
 cap:l=>`${esc(l.date)}${l.city?` · ${esc(l.city)}`:""}`,
 eyeb:`<span class="ln">Laureate of the Award</span><span class="ln">“Greatness of the Woman of Ukraine”</span>`,
 ogm:n=>`Almanac of the Laureates · page ${n}`, reasonsH:"Grounds for the award",
 meta:l=>`Decision <b>No. ${esc(l.no)}</b> · <span class="nw">${esc(l.date)}</span>${l.city?` · ${esc(l.city)}`:""}`,
 more:"Laureate’s page →", lauUrl:l=>`${SITE}laureates/${l.slug}/?lang=en`,
 finH:`<span class="ln">Homage</span><span class="ln">to the Ukrainian Woman!</span>`,
 finP:`The almanac is enriched with new names. Do you know a woman whose work and talent exalt the greatness of Ukraine? Nominate her for the International Award <span class="nw">“Greatness of the Woman of Ukraine”</span>.`,
 btn:"Submit a nomination",
 odeH:`<span class="ln">Hymn-Ode</span><span class="ln">to the Greatness of Woman</span>`,
 odeI:"As the final chord of this tribute, words resound in honour of every laureate, embodying her unbreakable inner beauty:",
 odeS:[
  ["You are the wonder that fills all the world with meaning,","Within your heart springtime and warmth ever glow;","You carry the light like a necklace of stars, gleaming,","And all things awaken wherever you go."],
  ["You are the Greatness of Ukraine, her pride and her power,","In you lives nature’s wisdom, an unquenchable fire;","It’s you who unfurls the wide wings of creation each hour,","So all of us find the true joy that lifts us higher."],
  ["Accept this award as a sign of our deepest devotion,","This lofty high title, your pedestal nobly won!","Our light and our faith, and our love deep as the ocean,","The truest, the highest ideal beneath the sun."],
  ["You are the pride of the land, ever holy, unending,","To know you is joy and the soul’s festive height!","Your path is an art, by the heavens crowned, ascending,","And leaves to all people the gift of goodness and light."]],
 endb:`<span class="ln">“Greatness of the Woman of Ukraine”</span>`, ends:`<span class="ln">International Award</span>`,
 backb:`<span class="ln">International Award</span><span class="ln">“Greatness of the Woman of Ukraine”</span>`, backorg:`<span class="ln">Public organization</span><span class="ln">“Embassy of Cultural Diplomacy”</span>`,
 docT:l=>l?`${l.given} ${l.surname} — Almanac “Greatness of the Woman of Ukraine”`:"Almanac of the Laureates of the International Award “Greatness of the Woman of Ukraine”",
 pos:{cover:"Cover",backc:"Back cover",title:"Title page",s2:"Foreword · Contents",fin:"Homage to the Ukrainian Woman",ode:"Hymn-Ode to the Greatness of Woman",page:(a,b)=>`Page ${a} of ${b}`,spread:(a,b)=>`Spread ${a} of ${b}`},
 sndOn:"Turn sound off", sndOff:"Turn sound on",
 shareT:l=>l?`${l.given} ${l.surname} — Laureate of the International Award “Greatness of the Woman of Ukraine”`:"Almanac of the Laureates of the International Award “Greatness of the Woman of Ukraine”",
 copied:"Link to this spread copied", linkP:"Link:", lbPh:"Photo", lbCert:"Certificate"
}}[LANG];
const AWARD=TX.AWARD;
const FIRST_L=5; // перша ліва сторінка лауреатки
const lauLeft=i=>FIRST_L+2*i;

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
P.push({cls:"paper front",html:`<div class="pg toc"><i class="frame"></i><h3>${TX.toc}</h3><i class="orn"></i><ol>${L.map((l,i)=>
 `<li><a href="${PFX}${l.slug}/" data-go="${l.slug}"><span class="nm fit">${esc(l.given)} ${esc(l.surname)}</span><span class="dots"></span><span class="n">${lauLeft(i)}</span></a></li>`).join("")}</ol><div class="folio">4</div></div>`});
L.forEach((l,i)=>{
  const n=lauLeft(i), gal=window.KGAL?KGAL.strip(l):"";
  if(l.photo) P.push({cls:"paper back",slug:l.slug,html:`<div class="pg dip ph"><i class="frame"></i><div class="eb">${TX.ebPhoto(l)}</div>
   <div class="pic"><button type="button" data-zoom="${i}" data-kind="photo" aria-label="${TX.zoomPh}" style="aspect-ratio:${l.pw}/${l.ph};--ar:${(l.pw/l.ph).toFixed(4)}"><img data-src="${l.photo}" alt="${esc(TX.altPh(l))}"><span class="zoom">⤢</span></button></div>${gal}
   <div class="cap">${TX.cap(l)}<button type="button" class="gr" data-zoom="${i}">${TX.grBtn}</button></div><div class="folio">${n}</div></div>`});
  else P.push({cls:"paper back",slug:l.slug,html:`<div class="pg dip"><i class="frame"></i><div class="eb">${TX.ebCert(l)}</div>
   <div class="pic"><button type="button" data-zoom="${i}" aria-label="${TX.zoomCert}"><img data-src="img/${l.slug}.jpg" alt="${esc(TX.altCert(l))}"><span class="zoom">⤢</span></button></div>${gal}
   <div class="cap">${TX.cap(l)}</div><div class="folio">${n}</div></div>`});
  P.push({cls:"paper front",slug:l.slug,html:`<div class="pg lau"><i class="frame"></i>${medal}
   <div class="eb">${TX.eyeb}</div>
   <h2><span class="ln fit">${esc(l.given)}</span><span class="ln fit">${esc(l.surname)}</span></h2><i class="orn"></i><div class="og-meta">${TX.ogm(n+1)}</div>
   <div class="body"><ul class="roles">${l.roles.map(r=>`<li>${nw(r)}</li>`).join("")}</ul>
   <h4>${TX.reasonsH}</h4><ol class="reasons">${l.reasons.map(r=>`<li>${nw(r)}</li>`).join("")}</ol>
   <div class="meta">${TX.meta(l)}</div>
   <div><a class="more" href="${TX.lauUrl(l)}" target="_blank" rel="noopener">${TX.more}</a></div></div>
   <div class="folio">${n+1}</div></div>`});
});
/* Гімн-Ода: окремий розворот перед фінальною сторінкою */
const stz=(st,k)=>`<div class="st" data-n="${["I","II","III","IV"][k]}">${st.map(v=>`<span class="vl">${esc(v)}</span>`).join("")}</div>`;
P.push({cls:"paper back",lbl:"ode",html:`<div class="pg ode"><i class="frame"></i><h3>${TX.odeH}</h3><i class="orn"></i>
 <p class="intro">${esc(TX.odeI)}</p>${TX.odeS.slice(0,2).map((st,k)=>stz(st,k)).join("")}<div class="folio">${P.length}</div></div>`});
P.push({cls:"paper front",lbl:"ode",html:`<div class="pg ode"><i class="frame"></i>${medal}${TX.odeS.slice(2).map((st,k)=>stz(st,k+2)).join("")}<i class="orn"></i><div class="folio">${P.length}</div></div>`});
P.push({cls:"paper back",html:`<div class="pg fin"><i class="frame"></i>${medal}<h3>${TX.finH}</h3>
 <p>${TX.finP}</p>
 <a class="btn" href="${SITE}velich-zhinky-ukrainy/#apply" target="_blank" rel="noopener">${TX.btn}</a><div class="folio">${P.length}</div></div>`});
P.push({cls:"endp front",html:`<div class="ex">${medal}<b>${TX.endb}</b><small>${TX.ends}</small></div>`});
P.push({cls:"cover back",html:`<i class="spine"></i><div class="cf"></div><div class="bcv">${medal}<b class="goldt">${TX.backb}</b><small>${TX.backorg}</small></div>`});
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
  if(w>avail&&avail>0){const fs=parseFloat(getComputedStyle(el).fontSize);el.style.fontSize=(fs*avail/w*.985)+"px";}
}
function fitToc(a){
  const nm=a.querySelector(".nm"); nm.style.fontSize="";
  const n=a.querySelector(".n"), avail=a.clientWidth-n.offsetWidth-pw*.06;
  if(nm.scrollWidth>avail){const fs=parseFloat(getComputedStyle(nm).fontSize);nm.style.fontSize=(fs*avail/nm.scrollWidth)+"px";}
}
function fitAll(){
  document.querySelectorAll(".lau,.prose,.ode").forEach(pg=>{
    pg.classList.remove("scroll");pg.style.setProperty("--fs",1);
    const body=pg.querySelector(".body")||pg, vls=[...pg.querySelectorAll(".vl")];
    const over=()=>(body===pg? pg.scrollHeight>pg.clientHeight+1 : body.scrollHeight>body.clientHeight+1)||vls.some(v=>v.scrollWidth>v.clientWidth+1);
    let f=1; const mn=single?.7:.66; while(over()&&f>mn){f-=.02;pg.style.setProperty("--fs",f.toFixed(2));}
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
  const url = B.root+(sl? sl+"/" : "")+(EN?"?lang=en":"");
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
  if(s===0) label=TX.pos.cover; else if(s===NL) label=TX.pos.backc;
  else if(l) label=`${l.given} ${l.surname}`;
  else if(s===1) label=TX.pos.title; else if(s===2) label=TX.pos.s2;
  else{ const pa=single?[P[c]]:[P[2*s-1],P[2*s]]; label=pa.some(p=>p&&p.lbl==="ode")?TX.pos.ode:TX.pos.fin; }
  posEl.innerHTML=`<b>${esc(label)}</b>${single?TX.pos.page(c+1,M):TX.pos.spread(s+1,NL+1)}`;
  const nb=posEl.querySelector("b"); if(nb&&nb.clientWidth&&nb.scrollWidth>nb.clientWidth){ nb.style.fontSize=(16*nb.clientWidth/nb.scrollWidth*.98).toFixed(2)+"px"; }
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
    try{localStorage.setItem("vz-lang",to);}catch(er){}
    if(to===LANG) return; const sl=currentSlug();
    window.__almSwitch&&window.__almSwitch(to);});
})();
$("#toc")&&$("#toc").addEventListener("click",()=>goPage(4));
$("#share")&&$("#share").addEventListener("click",async()=>{
  const sl=currentSlug(), url=ROOT+(sl?sl+"/":""), l=sl&&L.find(x=>x.slug===sl);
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
  const z=e.target.closest("[data-zoom]"); if(z){openLb(+z.dataset.zoom,z.dataset.kind);}
});
// перегляд грамоти
const lb=$(".lb");
function openLb(i,k){const l=L[i],p=k==="photo"&&l.photo; if(p&&window.KGAL&&(B.laureates[i].photos||[]).length){KGAL.open(B.laureates[i],0);return;}lb.querySelector("img").src=p? l.photo : `img/${l.slug}.jpg`;lb.querySelector("img").alt=`${p?TX.lbPh:TX.lbCert}: ${l.given} ${l.surname}`;lb.classList.add("on");}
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
if(document.fonts&&document.fonts.ready) document.fonts.ready.then(()=>{fitAll();});
let rt=null; addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(layout,120);});
setTimeout(hideHint,6000);
window.__book={get slug(){return currentSlug()},goSlug,goPage,next,prev,get s(){return s},get c(){return c},M,NL};
}finally{EventTarget.prototype.addEventListener=__ael;}
return ()=>__S.abort();
};
