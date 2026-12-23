/* Альманах кавалерок Всесвітнього ордена «Велич Жінки України»: ОДНА книга — дві мови, 3D-гортання,
   золотий обріз, звук, адреса кожного розвороту.
   Перша частина — сторінки, тексти, ода (FIRST_L=5): українською (PART.uk) і англійською (PART.en), перенесено дослівно
   з колишніх book.js і book-en.js. Від «3D-ГОРТАННЯ» — механіка з альманаху премії (velich-zhinky-ukrainy/knyha/book.js).
   Мову перемикає lang.js (УКР | ENG на місці, на тому самому розвороті). */
window.__almBoot=function(){
const __S=new AbortController(), __ael=EventTarget.prototype.addEventListener;
EventTarget.prototype.addEventListener=function(t,f,o){o=(o==null||typeof o==="boolean")?{capture:!!o}:Object.assign({},o);if(!o.signal)o.signal=__S.signal;return __ael.call(this,t,f,o);};
try{
"use strict";
const LANG=(window.LANG==="en")?"en":"uk", EN=LANG==="en", PFX=EN?"en/":"";
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* ---------- сторінки: українська ---------- */
const PART={
uk:function(){
const B=window.BOOK, L=B.laureates, SITE=B.site;
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const nw=t=>esc(t).replace(/«[^«»]{1,42}»/g,m=>`<span class="nw">${m}</span>`).replace(/[\p{L}\d’'ʼ.]+(?:[-‑–][\p{L}\d’'ʼ.]+)+/gu,m=>`<span class="nw">${m}</span>`);
const medal=`<span class="medal star"><img src="img/order-star.webp" alt=""></span>`;
const AWARD=`<span class="ln">Всесвітнього ордена</span><span class="ln">«Велич Жінки України»</span>`;
const ORDER=`<span class="ln">Всесвітній орден</span><span class="ln">«Велич Жінки України»</span>`;
const FIRST_L=5; // перша ліва сторінка кавалерки
const lauLeft=i=>FIRST_L+2*i;
const metaLine=l=> l.line!=null ? (l.line? esc(l.line) : "") : `Рішення про вручення ордена <b>№ ${esc(l.no)}</b> · ${esc(l.date)} · м. ${esc(l.city)}`;
const capLine=l=> l.date? `${esc(l.date)} · м. ${esc(l.city)}` : (l.line? esc(l.line) : "");
const EB={h:l=>`Посвідчення ордена · № ${esc(l.no)}`, v:l=>"Грамота лауреатки премії", box:l=>"Знак ордена", set:l=>"Нагороди кавалерки"};

/* ---------- сторінки ---------- */
const P=[];
P.push({cls:"cover front",html:`<i class="spine"></i><div class="cf"></div><i class="corner tl"></i><i class="corner tr"></i><i class="corner bl"></i><i class="corner br"></i>
 <div class="cv"><div class="org"><span class="fit">ГО «Посольство культурної дипломатії»</span></div><div class="nest">${medal}</div>
 <h1 class="goldt"><span class="big fit">АЛЬМАНАХ</span><span class="sub">кавалерок</span></h1>
 <div class="award goldt">${AWARD}</div><div class="tom">Том I · 2026</div></div>`});
P.push({cls:"endp back",html:`<div class="ex">${medal}<b>Ex libris</b><small><span class="ln">Посольство</span><span class="ln">культурної дипломатії</span></small></div>`});
P.push({cls:"paper front",html:`<div class="pg title"><i class="frame"></i>${medal}
 <div class="org"><span class="ln">Громадська організація</span><span class="ln">«Посольство культурної дипломатії»</span></div>
 <h2 class="serif"><span class="ln">Альманах</span><span class="ln">кавалерок</span></h2><div class="aw">${AWARD}</div>
 <div class="tm"><span class="ln">Том перший</span><span class="ln">Київ · 2026</span></div></div>`});
P.push({cls:"paper back",html:`<div class="pg prose"><i class="frame"></i><h3>Слово до альманаху</h3><i class="orn"></i>
 <p class="first">Ця книга — золота скрижаль честі. На її сторінках закарбовано імена жінок, яких громадська організація <span class="nw">«Посольство культурної дипломатії»</span> удостоїла найвищої відзнаки — Всесвітнього ордена <span class="nw">«Велич Жінки України»</span>.</p>
 <p>Орденська зірка сяє на грудях тих, чиє життя стало служінням: у слові й пісні, у науці й лікарському покликанні, у мистецтві, праці та громадському подвижництві. Кожна з них несе у світ світло рідної землі та гідність українського імені.</p>
 <p>Гортаючи ці сторінки, схиляймо голову перед мудрістю, красою і незламною силою українських жінок — берегинь роду, творчинь майбутнього, посланниць нашої культури в усьому світі.</p>
 <p>Нехай їхні імена сяють, мов зорі над рідною землею, і надихають нові покоління на звитягу, творчість і любов до України.</p>
 <div class="sign">Роман Каширін<small>Засновник ГО «Посольство культурної дипломатії»</small></div>
 </div>`});
P.push({cls:"paper front",html:`<div class="pg toc"><i class="frame"></i><h3>Зміст</h3><i class="orn"></i><ol>${L.map((l,i)=>
 `<li><a href="${l.slug}/" data-go="${l.slug}"><span class="nm fit">${esc(l.given)} ${esc(l.surname)}</span><span class="dots"></span><span class="n">${lauLeft(i)}</span></a></li>`).join("")}</ol><div class="folio">4</div></div>`});
L.forEach((l,i)=>{
  const n=lauLeft(i), cap=capLine(l);
  const pic=`<button type="button" data-zoom="${i}" aria-label="Збільшити зображення"><img data-src="img/${l.slug}.jpg" alt="${esc(EB[l.kind](l))}: ${esc(l.given)} ${esc(l.surname)}"><span class="zoom">⤢</span></button>`;
  const body = l.kind==="h"
    ? `<div class="pic hz">${pic}</div><div class="sig">${medal}<div class="on">${ORDER}</div></div>`
    : `<div class="pic vt ${l.kind}">${pic}</div>`;
  const gal=window.KGAL?KGAL.strip(l):"";
  if(l.photo) P.push({cls:"paper back",slug:l.slug,html:`<div class="pg dip ph"><i class="frame"></i><div class="eb">Кавалерка ордена${l.no?` · № ${esc(l.no)}`:""}</div>
   <div class="pic"><button type="button" data-zoom="${i}" data-kind="photo" aria-label="Збільшити зображення" style="aspect-ratio:${l.pw}/${l.ph};--ar:${(l.pw/l.ph).toFixed(4)}"><img data-src="${l.photo}" alt="${esc(l.given)} ${esc(l.surname)}"><span class="zoom">⤢</span></button></div>${gal}
   ${cap?`<div class="cap">${cap}</div>`:""}<div class="folio">${n}</div></div>`});
  else P.push({cls:"paper back",slug:l.slug,html:`<div class="pg dip ${l.kind}"><i class="frame"></i><div class="eb">${EB[l.kind](l)}</div>
   ${body}${cap?`<div class="cap">${cap}</div>`:""}<div class="folio">${n}</div></div>`});
  const ml=metaLine(l);
  P.push({cls:"paper front",slug:l.slug,html:`<div class="pg lau"><i class="frame"></i>${medal}
   <div class="eb"><span class="ln">Кавалерка ордена</span><span class="ln">«Велич Жінки України»</span></div>
   <h2><span class="ln fit">${esc(l.given)}</span><span class="ln fit">${esc(l.surname)}</span></h2><div class="ctry"><span class="ln">${esc(l.country)}</span></div><i class="orn"></i><div class="og-meta">Альманах кавалерок · сторінка ${n+1}</div>
   <div class="body"><ul class="roles">${l.roles.map(r=>`<li>${nw(r)}</li>`).join("")}</ul>
   <h4>За що нагороджено</h4><ol class="reasons">${l.reasons.map(r=>`<li>${nw(r)}</li>`).join("")}</ol>
   ${ml?`<div class="meta">${ml}</div>`:`<div class="meta empty"></div>`}
   <div><a class="more" href="${SITE}laureates/${l.slug}/" target="_blank" rel="noopener">Сторінка кавалерки →</a></div></div>
   <div class="folio">${n+1}</div></div>`});
});
P.push({cls:"paper back",html:`<div class="pg fin ode"><i class="frame"></i>${medal}<h3><span class="ln">Ода</span><span class="ln">Українській Жінці</span></h3><i class="orn"></i>
 <div class="poem"><div class="st"><span class="ln">Над Україною зоря сіяє —</span><span class="ln">То велич жінки в золотім вінці;</span><span class="ln">Вона і рід, і правду зберігає,</span><span class="ln">І віри світоч у своїй руці.</span></div><div class="st"><span class="ln">У слові, пісні, праці і науці</span><span class="ln">Її талант, як колос, золотий;</span><span class="ln">Вона гойдає вічність на долоні</span><span class="ln">І дарить світу подих свій святий.</span></div><div class="st"><span class="ln">Через моря, кордони і століття</span><span class="ln">Несе вона Вкраїни честь і стяг,</span><span class="ln">І пломеніє, мов зоря орденська,</span><span class="ln">Її служіння на усіх шляхах.</span></div><div class="st"><span class="ln">Тож лийся, гімне, понад небесами,</span><span class="ln">Хай кожне серце вторить, мов струна:</span><span class="ln">Шана Тобі, Українська Жінко, —</span><span class="ln">Велична, вірна, вільна і ясна!</span></div></div><div class="folio">${P.length}</div></div>`});
P.push({cls:"endp front",html:`<div class="ex">${medal}<b><span class="ln">«Велич Жінки України»</span></b><small><span class="ln">Всесвітній орден</span></small></div>`});
P.push({cls:"cover back",html:`<i class="spine"></i><div class="cf"></div><div class="bcv">${medal}<b class="goldt">${ORDER}</b><small><span class="ln">Громадська організація</span><span class="ln">«Посольство культурної дипломатії»</span></small></div>`});
if(P.length%2) throw new Error("непарна кількість сторінок");
return {B,L,SITE,P,lauLeft};
},
/* ---------- сторінки: англійська ---------- */
en:function(){
const B=window.BOOK, L=B.laureates.map(l=>Object.assign({},l,l.en)), SITE=B.site;
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const nw=t=>esc(t).replace(/«[^«»]{1,42}»/g,m=>`<span class="nw">${m}</span>`).replace(/[\p{L}\d’'ʼ.]+(?:[-‑–][\p{L}\d’'ʼ.]+)+/gu,m=>`<span class="nw">${m}</span>`);
const medal=`<span class="medal star"><img src="img/order-star.webp" alt=""></span>`;
const AWARD=`<span class="ln">of the World Order</span><span class="ln">“Greatness of the Woman of Ukraine”</span>`;
const ORDER=`<span class="ln">World Order</span><span class="ln">“Greatness of the Woman of Ukraine”</span>`;
const FIRST_L=5; // перша ліва сторінка кавалерки
const lauLeft=i=>FIRST_L+2*i;
const metaLine=l=> l.line!=null ? (l.line? esc(l.line) : "") : `Decision on the presentation of the Order <b>No. ${esc(l.no)}</b> · ${esc(l.date)} · Kyiv`;
const capLine=l=> l.date? `${esc(l.date)} · Kyiv` : (l.line? esc(l.line) : "");
const EB={h:l=>`Certificate of the Order · No. ${esc(l.no)}`, v:l=>"Laureate’s Certificate of the Award", box:l=>"Insignia of the Order", set:l=>"The Holder’s Awards"};

/* ---------- сторінки ---------- */
const P=[];
P.push({cls:"cover front",html:`<i class="spine"></i><div class="cf"></div><i class="corner tl"></i><i class="corner tr"></i><i class="corner bl"></i><i class="corner br"></i>
 <div class="cv"><div class="org"><span class="fit">NGO “Embassy of Cultural Diplomacy”</span></div><div class="nest">${medal}</div>
 <h1 class="goldt"><span class="big fit">ALMANAC</span><span class="sub">of the Holders</span></h1>
 <div class="award goldt">${AWARD}</div><div class="tom">Volume I · 2026</div></div>`});
P.push({cls:"endp back",html:`<div class="ex">${medal}<b>Ex libris</b><small><span class="ln">Embassy of</span><span class="ln">Cultural Diplomacy</span></small></div>`});
P.push({cls:"paper front",html:`<div class="pg title"><i class="frame"></i>${medal}
 <div class="org"><span class="ln">Public organization</span><span class="ln">“Embassy of Cultural Diplomacy”</span></div>
 <h2 class="serif"><span class="ln">Almanac</span><span class="ln">of the Holders</span></h2><div class="aw">${AWARD}</div>
 <div class="tm"><span class="ln">Volume One</span><span class="ln">Kyiv · 2026</span></div></div>`});
P.push({cls:"paper back",html:`<div class="pg prose"><i class="frame"></i><h3>A Word to the Almanac</h3><i class="orn"></i>
 <p class="first">This book is a golden tablet of honour. Engraved on its pages are the names of women whom the Public organization <span class="nw">“Embassy of Cultural Diplomacy”</span> has deemed worthy of its highest distinction — the World Order <span class="nw">“Greatness of the Woman of Ukraine”</span>.</p>
 <p>The star of the Order shines upon the breast of those whose life has become a calling: in word and song, in science and in the healer’s vocation, in art, in labour and in selfless public service. Each of them carries into the world the light of her native land and the dignity of the Ukrainian name.</p>
 <p>As we turn these pages, let us bow our heads before the wisdom, beauty and unbreakable strength of Ukrainian women — guardians of the family line, creators of the future, envoys of our culture throughout the world.</p>
 <p>May their names shine like stars above their native land and inspire new generations to valour, creativity and love for Ukraine.</p>
 <div class="sign">Roman Kashyrin<small>Founder of the NGO “Embassy of Cultural Diplomacy”</small></div>
 </div>`});
P.push({cls:"paper front",html:`<div class="pg toc"><i class="frame"></i><h3>Contents</h3><i class="orn"></i><ol>${L.map((l,i)=>
 `<li><a href="${l.slug}/" data-go="${l.slug}"><span class="nm fit">${esc(l.given)} ${esc(l.surname)}</span><span class="dots"></span><span class="n">${lauLeft(i)}</span></a></li>`).join("")}</ol><div class="folio">4</div></div>`});
L.forEach((l,i)=>{
  const n=lauLeft(i), cap=capLine(l);
  const pic=`<button type="button" data-zoom="${i}" aria-label="Enlarge image"><img data-src="img/${l.slug}.jpg" alt="${esc(EB[l.kind](l))}: ${esc(l.given)} ${esc(l.surname)}"><span class="zoom">⤢</span></button>`;
  const body = l.kind==="h"
    ? `<div class="pic hz">${pic}</div><div class="sig">${medal}<div class="on">${ORDER}</div></div>`
    : `<div class="pic vt ${l.kind}">${pic}</div>`;
  const gal=window.KGAL?KGAL.strip(l):"";
  if(l.photo) P.push({cls:"paper back",slug:l.slug,html:`<div class="pg dip ph"><i class="frame"></i><div class="eb">Holder of the Order${l.no?` · No. ${esc(l.no)}`:""}</div>
   <div class="pic"><button type="button" data-zoom="${i}" data-kind="photo" aria-label="Enlarge image" style="aspect-ratio:${l.pw}/${l.ph};--ar:${(l.pw/l.ph).toFixed(4)}"><img data-src="${l.photo}" alt="${esc(l.given)} ${esc(l.surname)}"><span class="zoom">⤢</span></button></div>${gal}
   ${cap?`<div class="cap">${cap}</div>`:""}<div class="folio">${n}</div></div>`});
  else P.push({cls:"paper back",slug:l.slug,html:`<div class="pg dip ${l.kind}"><i class="frame"></i><div class="eb">${EB[l.kind](l)}</div>
   ${body}${cap?`<div class="cap">${cap}</div>`:""}<div class="folio">${n}</div></div>`});
  const ml=metaLine(l);
  P.push({cls:"paper front",slug:l.slug,html:`<div class="pg lau"><i class="frame"></i>${medal}
   <div class="eb"><span class="ln">Holder of the Order</span><span class="ln">“Greatness of the Woman of Ukraine”</span></div>
   <h2><span class="ln fit">${esc(l.given)}</span><span class="ln fit">${esc(l.surname)}</span></h2><div class="ctry"><span class="ln">${esc(l.country)}</span></div><i class="orn"></i><div class="og-meta">Almanac of the Holders · page ${n+1}</div>
   <div class="body"><ul class="roles">${l.roles.map(r=>`<li>${nw(r)}</li>`).join("")}</ul>
   <h4>Grounds for the award</h4><ol class="reasons">${l.reasons.map(r=>`<li>${nw(r)}</li>`).join("")}</ol>
   ${ml?`<div class="meta">${ml}</div>`:`<div class="meta empty"></div>`}
   <div><a class="more" href="${SITE}laureates/${l.slug}/?lang=en" target="_blank" rel="noopener">Holder’s page →</a></div></div>
   <div class="folio">${n+1}</div></div>`});
});
P.push({cls:"paper back",html:`<div class="pg fin ode"><i class="frame"></i>${medal}<h3><span class="ln">Ode</span><span class="ln">to the Ukrainian Woman</span></h3><i class="orn"></i>
 <div class="poem"><div class="st"><span class="ln">Above Ukraine a radiant star is burning —</span><span class="ln">A woman’s greatness crowned in shining gold;</span><span class="ln">She guards her kin and truth with steadfast yearning</span><span class="ln">And bears the lamp of faith, serene and bold.</span></div><div class="st"><span class="ln">In word and song, in toil and every learning</span><span class="ln">Her talent ripens like the golden grain;</span><span class="ln">Eternity she cradles, pages turning,</span><span class="ln">And breathes her holy breath on hill and plain.</span></div><div class="st"><span class="ln">Across the seas, through borders and through ages</span><span class="ln">She bears the honour and the flag of home;</span><span class="ln">And like the Order’s star, through all life’s stages,</span><span class="ln">Her service shines wherever she may roam.</span></div><div class="st"><span class="ln">So flow, o hymn, above the heavens sounding,</span><span class="ln">Let every heart reply like strings that ring:</span><span class="ln">Honour to You, O Woman of Ukraine, —</span><span class="ln">Majestic, faithful, free — of You we sing!</span></div></div><div class="folio">${P.length}</div></div>`});
P.push({cls:"endp front",html:`<div class="ex">${medal}<b><span class="ln">“Greatness of the Woman of Ukraine”</span></b><small><span class="ln">World Order</span></small></div>`});
P.push({cls:"cover back",html:`<i class="spine"></i><div class="cf"></div><div class="bcv">${medal}<b class="goldt">${ORDER}</b><small><span class="ln">Public organization</span><span class="ln">“Embassy of Cultural Diplomacy”</span></small></div>`});
if(P.length%2) throw new Error("непарна кількість сторінок");
return {B,L,SITE,P,lauLeft};
}}[LANG]();
const {B,L,SITE,P,lauLeft}=PART;
const TX={
uk:{
 docT:l=>l?`${l.given} ${l.surname} — Альманах кавалерок ордена «Велич Жінки України»`:"Альманах кавалерок Всесвітнього ордена «Велич Жінки України»",
 pos:{cover:"Обкладинка",backc:"Задня обкладинка",title:"Титул",s2:"Слово · Зміст",ode:"Ода Українській Жінці",page:(a,b)=>`Сторінка ${a} з ${b}`,spread:(a,b)=>`Розворот ${a} з ${b}`},
 sndOn:"Вимкнути звук", sndOff:"Увімкнути звук",
 shareT:l=>l?`${l.given} ${l.surname} — кавалерка Всесвітнього ордена «Велич Жінки України»`:"Альманах кавалерок Всесвітнього ордена «Велич Жінки України»",
 copied:"Посилання на цей розворот скопійовано", linkP:"Посилання:", lb:"Нагорода"
},
en:{
 docT:l=>l?`${l.given} ${l.surname} — Almanac of the Holders of the Order “Greatness of the Woman of Ukraine”`:"Almanac of the Holders of the World Order “Greatness of the Woman of Ukraine”",
 pos:{cover:"Cover",backc:"Back cover",title:"Title page",s2:"Foreword · Contents",ode:"Ode to the Ukrainian Woman",page:(a,b)=>`Page ${a} of ${b}`,spread:(a,b)=>`Spread ${a} of ${b}`},
 sndOn:"Turn sound off", sndOff:"Turn sound on",
 shareT:l=>l?`Almanac of the Holders · ${l.given} ${l.surname}`:"Almanac of the Holders of the World Order “Greatness of the Woman of Ukraine”",
 copied:"The link to this spread has been copied", linkP:"Link:", lb:"Award"
}}[LANG];
const M=P.length, NL=M/2;

/* ================== 3D-ГОРТАННЯ ==================
   Закрита книга лежить під кутом; тверда обкладинка відкривається довкола корінця й показує свою товщину;
   кожен аркуш піднімається від краю, вигинається (три сегменти) і перевертається на 180°, по ньому біжить
   тінь, а на сторінку під ним падає тінь. Тягнути можна пальцем або мишею: аркуш іде за рукою. */
const stage=$(".stage"), vp=$(".viewport"), book=$(".book");
const BASE=new URL("./",document.baseURI).href;          // адреса цієї книги
let single=false, pw=0, ph=0, dead=false;
__S.signal.addEventListener("abort",()=>{dead=true;});
let sheets=[], NS=0, k=0;          // k — скільки аркушів перегорнуто
let blockL,blockR,boardL,boardR,ribbon,uwL,uwR,shL,shR;
const maxK=()=>single? M-1 : NL;
/* канонічна сторінка (0..M-1) ⇄ стан */
const pageOfK=kk=> single? kk : (kk===0?0:(kk===NL?M-1:2*kk-1));
const kOfPage=p=> single? Math.max(0,Math.min(M-1,p)) : Math.ceil(Math.max(0,Math.min(M-1,p))/2);
const spreadNo=()=> (single? Math.ceil(k/2) : k)+1;
const curS=()=> single? Math.ceil(k/2) : k;

function build(){
  sheets.forEach(s=>s.remove());
  book.innerHTML=`<div class="board l"></div><div class="board r"></div><div class="block l"><div class="gilt"></div><div class="base"></div></div><div class="block r"><div class="gilt"></div><div class="base"></div></div><div class="ribbon"></div><div class="uw l"><i></i></div><div class="uw r"><i></i></div>`;
  sheets=[];
  if(!single){
    for(let i=0;i<NL;i++){
      const lf=document.createElement("div");lf.className="leaf";lf.dataset.i=i;
      const f=P[2*i],b=P[2*i+1];
      lf.innerHTML=`<div class="face ${f.cls}">${f.html}</div><div class="face ${b.cls}">${b.html}</div>`;
      book.appendChild(lf);sheets.push(lf);
    }
  }else{
    for(let i=0;i<M;i++){
      const lf=document.createElement("div");lf.className="leaf";lf.dataset.i=i;
      const f=P[i], cls=f.cls.replace(/\bback\b/,"front sgl"), bk=i===0?"cover back inner":"paper back blank";
      lf.innerHTML=`<div class="face ${cls}">${f.html}</div><div class="face ${bk}"></div>`;
      book.appendChild(lf);sheets.push(lf);
    }
  }
  NS=sheets.length;
  blockL=$(".block.l",book);blockR=$(".block.r",book);boardL=$(".board.l",book);boardR=$(".board.r",book);ribbon=$(".ribbon",book);
  uwL=$(".uw.l",book);uwR=$(".uw.r",book);shL=uwL.firstChild;shR=uwR.firstChild;
}
const zFor=(i,f)=> f? i+1 : NS-i;
function applyStatic(){
  sheets.forEach((lf,i)=>{const f=i<k;lf.classList.toggle("flipped",f);lf.style.zIndex=zFor(i,f);});
  visFor(k);
}
function visFor(kk,extra){
  const lo=single? kk : kk-1, hi=kk;
  sheets.forEach((lf,i)=>{lf.style.visibility=((i>=lo&&i<=hi)||(extra&&extra.has(i)))&&!lf._hide?"":"hidden";});
}
function blocks(){
  const T=Math.max(4,pw*.04), last=maxK();
  if(single){
    book.style.setProperty("--tr",(T*(last-k)/last+1)+"px");
    blockR.style.opacity=k<last?1:0; boardR.style.opacity=1; boardL.style.opacity=0; blockL.style.opacity=0; ribbon.style.opacity=1;
  }else{
    book.style.setProperty("--tr",(T*(NL-k)/NL+1)+"px");
    book.style.setProperty("--tl",(T*k/NL+1)+"px");
    blockL.style.opacity=k>0?1:0; blockR.style.opacity=k<NL?1:0;
    boardL.style.opacity=k>0?1:0; boardR.style.opacity=k<NL?1:0;
    ribbon.style.opacity=k<NL?1:0;
  }
}
function camera(kk,instant){
  let x=0;
  if(!single){ if(kk===0) x=-pw/2; else if(kk===NL) x=pw/2; }
  if(instant){book.style.transition="none";vp.style.transition="none";}
  book.style.transform=`translateX(${x}px)`;
  document.body.classList.toggle("tilt",kk===0);
  document.body.classList.toggle("closed",kk===0||(!single&&kk===NL));
  if(instant){void book.offsetWidth;book.style.transition="";vp.style.transition="";}
}
function layout(){
  const og=document.body.classList.contains("og"), W=innerWidth,H=innerHeight, top=og?14:60, bot=og?14:74;
  const avH=H-top-bot-(og?6:18), avW=W-(og?40:24);
  const was=single, cp=pageOfK(k);
  single = W < H*0.95;
  document.body.classList.toggle("single",single);
  if(single){ph=Math.min(avH-26,(avW-28)*1.414); pw=ph/1.414;}
  else{ph=Math.min(avH*.94,(avW/2)*1.414*.96,1100); pw=ph/1.414;}
  pw=Math.floor(pw);ph=Math.floor(pw*1.414);
  document.documentElement.style.setProperty("--u",(pw/100)+"px");
  book.style.width=(single?pw:2*pw)+"px";book.style.height=ph+"px";
  vp.style.width=(single?pw:2*pw)+"px";vp.style.height=ph+"px";
  vp.style.marginTop=(top-bot)+"px";
  book.style.setProperty("--rib",Math.round(ph*.08)+"px");
  if(!sheets.length||was!==single){ cancelTurns(); build(); k=kOfPage(cp); applyStatic(); loadNear(); if(window.__fxRun) setTimeout(window.__fxRun,0); }
  fitAll(); blocks(); camera(k,true); ui();
  const nv=$(".nav"); if(nv&&!og){ const gap=nv.getBoundingClientRect().top+14-vp.getBoundingClientRect().bottom; book.style.setProperty("--rib",Math.max(0,Math.min(Math.round(ph*.08),Math.floor(gap)))+"px"); }
}

/* ---------- вміщення тексту без переносів ---------- */
function fitLine(el){
  el.style.fontSize="";
  const par=el.parentElement, avail=par.clientWidth - (parseFloat(getComputedStyle(par).paddingLeft)+parseFloat(getComputedStyle(par).paddingRight));
  const w=el.scrollWidth;
  if(w>avail&&avail>0){let fs=parseFloat(getComputedStyle(el).fontSize)*avail/w*.985;el.style.fontSize=fs+"px";let n=0;while(el.scrollWidth>Math.min(avail,el.clientWidth||avail)&&n++<40){fs*=.985;el.style.fontSize=fs+"px";}}
}
function fitToc(a){
  const nm=a.querySelector(".nm"); nm.style.fontSize="";
  const n=a.querySelector(".n"), avail=a.clientWidth-n.offsetWidth-pw*.06;
  if(nm.scrollWidth>avail){const fs=parseFloat(getComputedStyle(nm).fontSize);nm.style.fontSize=(fs*avail/nm.scrollWidth)+"px";}
}
function fitAll(){
  book.querySelectorAll(".lau,.prose,.ode").forEach(pg=>{
    pg.classList.remove("scroll");pg.style.setProperty("--fs",1);
    const body=pg.querySelector(".body")||pg, vls=[...pg.querySelectorAll(".vl")];
    const over=()=>(body===pg? pg.scrollHeight>pg.clientHeight+1 : body.scrollHeight>body.clientHeight+1)||vls.some(v=>v.scrollWidth>v.clientWidth+1);
    let f=1; const mn=single?.62:.58; while(over()&&f>mn){f-=.01;pg.style.setProperty("--fs",f.toFixed(2));}
    if(over()) pg.classList.add("scroll");
  });
  book.querySelectorAll(".ln,.fit").forEach(el=>{ if(!el.closest(".toc")) fitLine(el); });
  book.querySelectorAll(".toc li a").forEach(fitToc);
}
/* сторінки, приховані visibility, не мають розмірів — під час вміщення тимчасово показуємо всі */
const _fitAll=fitAll;
fitAll=function(){ sheets.forEach(s=>s.classList.add("measure")); _fitAll(); sheets.forEach(s=>s.classList.remove("measure")); };

/* ---------- звук: шелест сторінки й глухий удар твердої обкладинки (синтез, без файлів) ---------- */
let ac=null, soundOn=true;
try{ soundOn = localStorage.getItem("almanakh-sound")!=="off"; }catch(e){}
function ctx(){ if(!ac){ try{ac=new (window.AudioContext||window.webkitAudioContext)();}catch(e){} } if(ac&&ac.state==="suspended") ac.resume(); return ac; }
function noiseBuf(a,dur,shape){const sr=a.sampleRate,n=Math.floor(sr*dur),buf=a.createBuffer(1,n,sr),d=buf.getChannelData(0);let c=0;for(let i=0;i<n;i++){c=c*.6+(Math.random()*2-1)*.4;d[i]=((Math.random()*2-1)*.55+c*.6)*shape(i/n);}return buf;}
function flipSound(kind){
  if(!soundOn) return; const a=ctx(); if(!a) return; const t0=a.currentTime+.01;
  if(kind==="cover"){
    /* тверда палітурка: глухий скрип шкіри, потім м'який удар дошки */
    const src=a.createBufferSource(); src.buffer=noiseBuf(a,.75,t=>t<.1?t/.1:Math.pow(1-(t-.1)/.9,2.2));
    const lp=a.createBiquadFilter(); lp.type="lowpass"; lp.frequency.setValueAtTime(1500,t0); lp.frequency.exponentialRampToValueAtTime(380,t0+.75);
    const hp=a.createBiquadFilter(); hp.type="highpass"; hp.frequency.value=90;
    const g=a.createGain(); g.gain.value=.22; src.connect(hp);hp.connect(lp);lp.connect(g);g.connect(a.destination);src.start(t0);
    const o=a.createOscillator(), og=a.createGain(); o.type="sine";
    o.frequency.setValueAtTime(110,t0+.62); o.frequency.exponentialRampToValueAtTime(48,t0+.9);
    og.gain.setValueAtTime(0,t0); og.gain.setValueAtTime(0,t0+.6); og.gain.linearRampToValueAtTime(.34,t0+.63); og.gain.exponentialRampToValueAtTime(.001,t0+1.05);
    o.connect(og);og.connect(a.destination);o.start(t0);o.stop(t0+1.1);
    const s2=a.createBufferSource(); s2.buffer=noiseBuf(a,.12,t=>Math.pow(1-t,3));
    const l2=a.createBiquadFilter(); l2.type="lowpass"; l2.frequency.value=600; const g2=a.createGain(); g2.gain.value=.3;
    s2.connect(l2);l2.connect(g2);g2.connect(a.destination);s2.start(t0+.62);
    return;
  }
  /* папір: шелест із дрібними потріскуваннями */
  const dur=.5+Math.random()*.18, pos=[];for(let j=0;j<7+Math.floor(Math.random()*5);j++)pos.push(Math.random()*.85);
  const src=a.createBufferSource(); src.buffer=noiseBuf(a,dur,t=>{let e=t<.12?t/.12:Math.pow(1-(t-.12)/.88,1.5);e*=.5+.5*Math.sin(Math.PI*Math.min(1,t*1.1));let b=0;for(const p of pos){const q=(t-p)*55;if(q>0&&q<6)b+=Math.exp(-q)*.9;}return e*(.5+b);});
  const hp=a.createBiquadFilter(); hp.type="highpass"; hp.frequency.value=520;
  const lp=a.createBiquadFilter(); lp.type="lowpass"; lp.Q.value=.7; lp.frequency.setValueAtTime(5600+Math.random()*1500,t0); lp.frequency.exponentialRampToValueAtTime(1800,t0+dur);
  const g=a.createGain(); g.gain.value=.17; src.connect(hp);hp.connect(lp);lp.connect(g);g.connect(a.destination);src.start(t0);
  const th=a.createOscillator(), tg=a.createGain(); th.type="sine"; th.frequency.setValueAtTime(150,t0+dur*.8); th.frequency.exponentialRampToValueAtTime(60,t0+dur);
  tg.gain.setValueAtTime(0,t0); tg.gain.setValueAtTime(0,t0+dur*.8); tg.gain.linearRampToValueAtTime(.05,t0+dur*.82); tg.gain.exponentialRampToValueAtTime(.001,t0+dur+.12);
  th.connect(tg);tg.connect(a.destination);th.start(t0);th.stop(t0+dur+.15);
}
const unlock=()=>{ if(soundOn) ctx(); };
addEventListener("pointerdown",unlock,true); addEventListener("keydown",unlock,true);

/* ---------- аркуш, що гортається: сегменти з копіями обох сторін ---------- */
const isCover=i=> single? i===0 : (i===0||i===NL-1);
function makeTurner(i){
  const lf=sheets[i], fF=lf.children[0], fB=lf.children[1], hard=isCover(i);
  lf.querySelectorAll("img[data-src]").forEach(im=>{im.src=im.dataset.src;im.removeAttribute("data-src");});
  const T=document.createElement("div"); T.className="turner"+(hard?" hard":"");
  const th=Math.max(3,pw*.022); T.style.setProperty("--th",th+"px");
  const cuts=hard?[0,1]:[0,.5,.8,1], segs=[];
  let parent=T, prevW=0;
  for(let j=0;j<cuts.length-1;j++){
    const a=cuts[j], b=cuts[j+1], w=(b-a)*pw, last=j===cuts.length-2;
    const sg=document.createElement("div"); sg.className="seg";
    sg.style.width=w+"px"; sg.style.left=(j===0?0:prevW)+"px";
    const cw=w+(last?0:1.5);
    const mk=(face,cls,off)=>{const c=document.createElement("div");c.className="sf "+cls;c.style.width=cw+"px";
      const cl=face.cloneNode(true);cl.style.width=pw+"px";cl.style.left=off+"px";c.appendChild(cl);
      const sh=document.createElement("i");sh.className="sh";c.appendChild(sh);sg.appendChild(c);return sh;};
    const shF=mk(fF,"f",-a*pw), shB=mk(fB,"b",-(1-b)*pw-(cw-w));
    if(hard){const e=document.createElement("div");e.className="edge";sg.appendChild(e);const e2=document.createElement("div");e2.className="edge top";sg.appendChild(e2);const e3=document.createElement("div");e3.className="edge bot";sg.appendChild(e3);}
    parent.appendChild(sg); segs.push({el:sg,shF,shB}); parent=sg; prevW=w;
  }
  book.appendChild(T);
  lf._hide=true; lf.style.visibility="hidden";
  return {T,segs,i,hard};
}
/* кут і вигин: θ — поворот біля корінця; b — наскільки край випереджає (+) або відстає (−) */
function pose(tn,th,b){
  const s=tn.segs; let acc=0;
  s.forEach((sg,j)=>{
    const rel = j===0? th : b*(j===1? 30 : 26);
    sg.el.style.transform=`rotateY(${-rel}deg)`;
    acc+=rel; const ang=Math.max(0,Math.min(180,acc)), r=ang*Math.PI/180;
    /* світло зліва-згори: лицева сторона темнішає, коли аркуш стає на ребро, зворотна — навпаки */
    const fOp=.08+.5*Math.sin(r)*(ang<90?1:.6) + (j>0?Math.abs(b)*.18:0);
    const bOp=.08+.5*Math.sin(r)*(ang>90?1:.6) + (j>0?Math.abs(b)*.18:0);
    sg.shF.style.opacity=fOp.toFixed(3); sg.shB.style.opacity=bOp.toFixed(3);
    sg.shF.style.setProperty("--g",(ang/180*100).toFixed(1)+"%"); sg.shB.style.setProperty("--g",(100-ang/180*100).toFixed(1)+"%");
  });
  /* тінь на сторінці під аркушем: рахуємо, де в перспективі опинився край аркуша */
  const cuts=tn.hard?[1]:[.5,.3,.2]; let x=0,z=0,a2=0;
  s.forEach((sg,j)=>{ a2+= j===0? th : b*(j===1?30:26); const r=a2*Math.PI/180; x+=cuts[j]*pw*Math.cos(r); z+=cuts[j]*pw*Math.sin(r); });
  const D=single? pw*4.2 : pw*5.6, ox=single? pw*.3 : 0, px=ox+(x-ox)*D/Math.max(D*.2,D-Math.max(0,z));
  const sn=Math.sin(th*Math.PI/180), op=(.8*Math.min(1,sn*1.6)).toFixed(3), w=(pw*(.05+.32*sn))+"px";
  if(px>=0){
    shR.style.left=Math.max(0,px-pw*.012)+"px"; shR.style.width=w; shR.style.opacity=op; shR.className="r"; shL.style.opacity=0;
  }else{
    shL.style.left=""; shL.style.right=Math.max(0,-px-pw*.012)+"px"; shL.style.width=w; shL.style.opacity=op; shL.className="l"; shR.style.opacity=0;
  }
}
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const easeOut=t=>1-Math.pow(1-t,3);
const leadOf=pr=>Math.sin(Math.PI*pr)*(.85-pr);
let anims=[];
function cancelTurns(){ anims.forEach(a=>a.cancel()); anims=[]; book.querySelectorAll(".turner").forEach(t=>t.remove()); sheets.forEach(s=>{s._hide=false;}); busy=false; }
function run(tn,from,to,dur,fwd,ez,bend0){
  return new Promise(res=>{
    const t0=performance.now(); let stop=false;
    const h={cancel(){stop=true;res(false);}}; anims.push(h);
    (function fr(now){
      if(stop||dead) return;
      const p=Math.min(1,(now-t0)/dur), e=(ez||ease)(p), th=from+(to-from)*e;
      const pr=fwd? th/180 : 1-th/180;
      const b= tn.hard?0 : (bend0!=null? bend0*(1-e)+leadOf(pr)*e*.6 : leadOf(pr))*(fwd?1:-1);
      pose(tn,th,b);
      if(p<1) requestAnimationFrame(fr); else {anims=anims.filter(x=>x!==h);res(true);}
    })(t0);
  });
}
function underFlags(fromK,fwd){
  if(single){ uwL.style.display="none"; uwR.style.display=""; return; }
  const lHas= fwd? fromK>0 : fromK-1>0, rHas= fwd? fromK+1<NL : fromK<NL;
  uwL.style.display=lHas?"":"none"; uwR.style.display=rHas?"":"none";
}
function prepTurn(fwd){
  const i= fwd? k : k-1;
  const extra=new Set(); if(fwd){extra.add(k+1);} else {extra.add(k-2);}
  sheets.forEach((lf,j)=>{ if(j===i) return; });
  underFlags(k,fwd);
  const tn=makeTurner(i);
  visFor(k,extra);
  shL.style.opacity=0; shR.style.opacity=0;
  return tn;
}
function finishTurn(tn,nk){
  k=nk; const lf=sheets[tn.i]; lf._hide=false;
  applyStatic(); tn.T.remove(); shL.style.opacity=0; shR.style.opacity=0;
  blocks(); loadNear(); afterMove();
}
let busy=false, target=null;
async function step(fwd,fast){
  const nk=k+(fwd?1:-1); if(nk<0||nk>maxK()) return false;
  busy=true;
  const tn=prepTurn(fwd);
  camera(nk); flipSound(tn.hard?"cover":"page");
  const dur=(tn.hard?1150:1000)*(fast?.62:1);
  const ok=await run(tn,fwd?0:180,fwd?180:0,dur,fwd);
  if(!ok||dead) return false;
  finishTurn(tn,nk); busy=false; return true;
}
async function pump(){
  if(busy||target==null) return;
  while(target!=null&&target!==k&&!dead){
    const d=target-k, fwd=d>0;
    if(Math.abs(d)>2){ /* далекий перехід: швидко до передостаннього, далі видимий поворот */
      k=target-(fwd?1:-1); applyStatic(); blocks(); camera(k,true); loadNear();
      vp.classList.remove("pgin"); void vp.offsetWidth; vp.classList.add("pgin");
    }
    const ok=await step(fwd,Math.abs(target-k)>1); if(!ok) break;
  }
  target=null; ui();
}
function goK(nk){ target=Math.max(0,Math.min(maxK(),nk)); pump(); hideHint(); }
function next(){ if(busy){ if(target!=null) target=Math.min(maxK(),target+1); return;} goK(k+1); }
function prev(){ if(busy){ if(target!=null) target=Math.max(0,target-1); return;} goK(k-1); }
function goPage(p){ goK(kOfPage(p)); }
function goSlug(slug){ const i=L.findIndex(l=>l.slug===slug); if(i>=0) goPage(lauLeft(i)); }

/* ---------- адреса розвороту: #spread-N ---------- */
function currentSlug(){
  if(single){ const p=P[k]; return p&&p.slug||null; }
  const l=P[2*k-1], r=P[2*k]; return (l&&l.slug)||(r&&r.slug)||null;
}
const langQ=()=> EN?"?lang=en":"";
/* адреса: розворот лауреатки — його сторінка knyha/<slug>/ (своє прев'ю в месенджерах), інші — knyha/#spread-N */
function spreadUrl(){ const sl=currentSlug(); return sl? BASE+PFX+sl+"/" : BASE+langQ()+(spreadNo()>1?"#spread-"+spreadNo():""); }
function afterMove(){
  const sl=currentSlug();
  const url= sl? BASE+sl+"/"+langQ() : BASE+langQ()+(spreadNo()>1?"#spread-"+spreadNo():"");
  try{ if(!/[?&]og\b/.test(location.search)) history.replaceState(null,"",url); }catch(e){}
  const l=sl&&L.find(x=>x.slug===sl);
  document.title = TX.docT(l);
  ui(); hideHint();
}

/* ---------- інтерфейс ---------- */
const posEl=$(".pos"), bPrev=$("#prev"), bNext=$("#next");
function ui(){
  if(!posEl) return;
  const sl=currentSlug(), l=sl&&L.find(x=>x.slug===sl), s=curS();
  let label; const Q=TX.pos;
  if(single?k===0:s===0) label=Q.cover; else if(single?k===M-1:s===NL) label=Q.backc;
  else if(l) label=`${l.given} ${l.surname}`;
  else if(s===1) label=Q.title; else if(s===2) label=Q.s2;
  else label=Q.ode;
  posEl.innerHTML=`<b>${esc(label)}</b>${single?Q.page(k+1,M):Q.spread(k+1,NL+1)}`;
  const nb=posEl.querySelector("b"); if(nb){ let f=16; nb.style.fontSize=f+"px"; while(nb.clientWidth&&nb.scrollWidth>nb.clientWidth&&f>9){ f-=.25; nb.style.fontSize=f+"px"; } }
  bPrev.disabled = k<=0; bNext.disabled = k>=maxK();
  const sb=$("#snd"); if(sb){sb.innerHTML=soundOn?ICON.on:ICON.off; sb.setAttribute("aria-label",soundOn?TX.sndOn:TX.sndOff); sb.setAttribute("aria-pressed",soundOn?"true":"false");}
}
const ICON={on:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>`,
 off:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 6 6M22 9l-6 6"/></svg>`};
function hideHint(){const h=$(".hint"); if(h) h.style.opacity=0;}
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
    try{localStorage.setItem("alm-lang",to);}catch(er){}
    if(to===LANG) return;
    window.__almSwitch&&window.__almSwitch(to);});
})();
$("#toc")&&$("#toc").addEventListener("click",()=>goPage(4));
$("#share")&&$("#share").addEventListener("click",async()=>{
  const url=spreadUrl(), sl=currentSlug(), l=sl&&L.find(x=>x.slug===sl);
  const title=TX.shareT(l);
  if(navigator.share){ try{ await navigator.share({title,url}); return; }catch(e){ if(e&&e.name==="AbortError") return; } }
  try{ await navigator.clipboard.writeText(url); toast(TX.copied); }catch(e){ prompt(TX.linkP,url); }
});
document.addEventListener("keydown",e=>{
  if($(".lb.on")||$(".kgal.on")){ if(e.key==="Escape") closeLb(); return; }
  if(e.target.closest&&e.target.closest("input,select,textarea")) return;
  if(e.key==="ArrowRight"||e.key==="PageDown"){e.preventDefault();next();}
  else if(e.key==="ArrowLeft"||e.key==="PageUp"){e.preventDefault();prev();}
  else if(e.key==="Home"){goK(0);} else if(e.key==="End"){goK(maxK());}
});

/* ---------- палець і миша: свайп, дотик до краю, перетягування кутика ---------- */
let pd=null, drag=null, suppressClick=false;
stage.addEventListener("pointerdown",e=>{
  if(e.button>0||$(".lb.on")) return;
  if(e.target.closest(".bar,.nav")) return;
  pd={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId,hist:[[e.clientX,performance.now()]],target:e.target};
},{passive:true});
stage.addEventListener("pointermove",e=>{
  if(!pd||e.pointerId!==pd.id) return;
  const dx=e.clientX-pd.x, dy=e.clientY-pd.y, now=performance.now();
  pd.hist.push([e.clientX,now]); if(pd.hist.length>6) pd.hist.shift();
  if(!drag){
    if(Math.abs(dx)<10||Math.abs(dx)<Math.abs(dy)*1.2) return;
    if(busy) return;
    const scr=pd.target.closest&&pd.target.closest(".lau.scroll .body"); if(scr&&Math.abs(dy)>Math.abs(dx)) return;
    const fwd=dx<0; if(fwd? k>=maxK() : k<=0){ pd=null; return; }
    busy=true; target=null;
    const tn=prepTurn(fwd); camera(k+(fwd?1:-1));
    drag={tn,fwd,th:fwd?0:180,b:0};
    try{stage.setPointerCapture(e.pointerId);}catch(_){}
    hideHint();
  }
  const W=single? pw*.95 : pw*1.9;
  const p=Math.max(0,Math.min(1,(drag.fwd?-dx:dx)/W));
  drag.th= drag.fwd? 180*p : 180*(1-p);
  const h=pd.hist, v=h.length>1? (h[h.length-1][0]-h[0][0])/Math.max(1,h[h.length-1][1]-h[0][1]) : 0;
  const lead=Math.max(-.5,Math.min(.8,(drag.fwd?-v:v)*.5))*Math.sin(Math.PI*p) + .35*Math.sin(Math.PI*p);
  drag.b= drag.tn.hard?0 : lead*(drag.fwd?1:-1);
  pose(drag.tn,drag.th,drag.b);
});
async function endDrag(e,cancel){
  if(!pd||(e&&e.pointerId!==pd.id)) return;
  const d=drag, P0=pd; pd=null;
  if(!d){
    if(cancel) return;
    const dx=e.clientX-P0.x, dy=e.clientY-P0.y;
    if(e.target.closest("a,button,[data-zoom]")) return;
    if(Math.abs(dx)<8&&Math.abs(dy)<8&&performance.now()-P0.t<500){
      const r=vp.getBoundingClientRect(), x=e.clientX-r.left;
      if(!single&&k===0){ next(); return; }
      if(!single&&k===NL){ prev(); return; }
      if(single){ x>r.width*.35? next(): prev(); } else { x>r.width/2? next(): prev(); }
    }
    return;
  }
  drag=null; suppressClick=true; setTimeout(()=>{suppressClick=false;},350);
  if(e){ const now=performance.now(), lt=P0.hist[P0.hist.length-1][1]; if(now-lt>90) P0.hist=[[e.clientX,now-1],[e.clientX,now]]; else P0.hist.push([e.clientX,now]); }
  const h=P0.hist, v=h.length>1? (h[h.length-1][0]-h[0][0])/Math.max(1,h[h.length-1][1]-h[0][1]) : 0;
  const pr= d.fwd? d.th/180 : 1-d.th/180, vin= d.fwd? -v : v;
  const done= !cancel && (pr>.5 || (vin>.35&&pr>.04));
  const to= done? (d.fwd?180:0) : (d.fwd?0:180);
  const rem=Math.abs(to-d.th)/180, dur=Math.max(260,(d.tn.hard?1150:1000)*rem*(vin>.8?.6:.9));
  if(done) flipSound(d.tn.hard?"cover":"page");
  else camera(k);
  const ok=await run(d.tn,d.th,to,dur,done?d.fwd:!d.fwd,easeOut,Math.abs(d.b)*(done?1:-1));
  if(!ok||dead) return;
  if(done){ finishTurn(d.tn,k+(d.fwd?1:-1)); }
  else { const lf=sheets[d.tn.i]; lf._hide=false; d.tn.T.remove(); applyStatic(); shL.style.opacity=0; shR.style.opacity=0; }
  busy=false; ui();
}
stage.addEventListener("pointerup",e=>endDrag(e,false));
stage.addEventListener("pointercancel",e=>endDrag(e,true));
addEventListener("click",e=>{ if(suppressClick){e.stopPropagation();e.preventDefault();} },true);
book.addEventListener("click",e=>{
  const a=e.target.closest("a[data-go]"); if(a){e.preventDefault();goSlug(a.dataset.go);return;}
  const z=e.target.closest("[data-zoom]"); if(z){openLb(+z.dataset.zoom,z.dataset.kind);}
});
// перегляд грамоти
const lb=$(".lb");
function openLb(i,k){const l=L[i];if(k==="photo"&&l.photo&&window.KGAL){KGAL.open(B.laureates[i],0);return;}lb.querySelector("img").src=`img/${l.slug}.jpg`;lb.querySelector("img").alt=`${TX.lb}: ${l.given} ${l.surname}`;lb.classList.add("on");}
function closeLb(){lb.classList.remove("on");}
lb.addEventListener("click",closeLb);

/* ---------- зображення поблизу ---------- */
function loadNear(){
  const p0=pageOfK(k), lo=Math.max(0,p0-6), hi=Math.min(M-1,p0+6);
  for(let p=lo;p<=hi;p++){
    const lf=sheets[single?p:Math.floor(p/2)]; if(!lf) continue;
    lf.querySelectorAll("img[data-src]").forEach(im=>{im.src=im.dataset.src;im.removeAttribute("data-src");});
  }
}

/* ---------- старт ---------- */
function startPage(){
  if(window.START_C!=null){ const c=window.START_C; window.START_C=null; return c; }
  if(window.START){ const i=L.findIndex(l=>l.slug===window.START); if(i>=0) return lauLeft(i); }
  const h=decodeURIComponent(location.hash.slice(1));
  const m=/^spread-(\d+)$/.exec(h);
  if(m){ const s=Math.max(0,Math.min(NL,+m[1]-1)); return s===0?0:(s===NL?M-1:2*s-1); }
  const q=new URLSearchParams(location.search).get("l")||h;
  if(q){ const i=L.findIndex(l=>l.slug===q); if(i>=0) return lauLeft(i); }
  return 0;
}
document.body.classList.toggle("og",/[?&]og\b/.test(location.search));
const sp=startPage();
layout();
k=kOfPage(sp); applyStatic(); blocks(); loadNear(); camera(k,true); ui();
if(sp>0) afterMove();
if(document.fonts&&document.fonts.ready) document.fonts.ready.then(()=>{ if(!dead){fitAll();ui();} });
function onHash(n){ if(n==null){ const m=/^#spread-(\d+)$/.exec(location.hash); if(!m) return; n=+m[1]; } if(dead) return; if(busy){ setTimeout(()=>onHash(n),300); return; } const s=Math.max(0,Math.min(NL,n-1)), pg=s===0?0:(s===NL?M-1:2*s-1); if(kOfPage(pg)!==k) goPage(pg); }
addEventListener("hashchange",()=>onHash());
let rt=null; addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(()=>{ if(!busy) layout(); else setTimeout(layout,1200); },150);});
setTimeout(hideHint,6000);
window.__book={get slug(){return currentSlug()},get page(){return pageOfK(k)},get spread(){return spreadNo()},goSlug,goPage,goK,next,prev,get k(){return k},get busy(){return busy},M,NL,
  /* для перевірки: зупинити поворот посередині */
  _freeze(fwd,th,b){ if(busy) return; busy=true; const tn=prepTurn(fwd); camera(k+(fwd?1:-1),true); pose(tn,th,b||0); return tn.i; }};
}finally{EventTarget.prototype.addEventListener=__ael;}
return ()=>__S.abort();
};
