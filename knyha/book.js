/* Книга-альманах лауреатів Міжнародної премії «Культурна дипломатія»: сторінки двома мовами (TX), далі — 3D-гортання.
   Дані лауреатів — data.js; сторінки лауреатів (адреси й прев'ю) збирає tools/cd_book.py */
window.__almBoot=function(){
const __S=new AbortController(), __ael=EventTarget.prototype.addEventListener;
EventTarget.prototype.addEventListener=function(t,f,o){o=(o==null||typeof o==="boolean")?{capture:!!o}:Object.assign({},o);if(!o.signal)o.signal=__S.signal;return __ael.call(this,t,f,o);};
try{
"use strict";
const B=window.BOOK, LANG=(window.LANG==="en")?"en":"uk", EN=LANG==="en", SITE=B.site;
const L=B.laureates.map(l=>EN&&l.en?Object.assign({},l,l.en,{city:"Kyiv"}):l);
const PFX=EN?"en/":"", ROOT=EN?B.root+"en/":B.root;
const $=(s,r=document)=>r.querySelector(s);
const GH=/github\.io$/.test(location.hostname);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const nw=t=>esc(t).replace(/«[^«»]{1,30}»|“[^“”]{1,30}”|№ \d+|No\. \d+/g,m=>`<span class="nw">${m}</span>`).replace(/[\p{L}\d’'ʼ.]+(?:[-‑–][\p{L}\d’'ʼ.]+)+/gu,m=>`<span class="nw">${m}</span>`);
const ln=(...a)=>a.map(x=>`<span class="ln">${x}</span>`).join("");
const medal=`<span class="medal star"><img src="../logo.png" alt=""></span>`;                 // емблема премії
const badge=`<span class="medal rnd"><img src="img/badge.webp" alt=""></span>`;               // Почесний знак (обкладинка)
const gstar=`<span class="medal gs"><img src="../order-golden-star/knyha/img/order-star.webp" alt=""></span>`; // орден Золотої Зірки
const TX={
uk:{
 AWARDG:ln("Міжнародної премії","«Культурна дипломатія»"), AWARD:ln("Міжнародна премія","«Культурна дипломатія»"),
 ORDER:ln("Всесвітній орден","Золотої Зірки","культурної дипломатії"), SIGN:ln("Почесний знак","«Культурний дипломат»"),
 eyeb:l=>l.aw==="order"?ln((l.g==="f"?"Кавалерка":"Кавалер")+" Всесвітнього ордена","Золотої Зірки культурної дипломатії"):ln((l.g==="f"?"Лауреатка":"Лауреат")+" Міжнародної премії","«Культурна дипломатія»"),
 meta:l=>l.no?`Рішення <span class="nw"><b>№ ${esc(l.no)}</b></span> · <span class="nw">${esc(l.date)}</span> · <span class="nw">м. ${esc(l.city)}</span>`:`За рішенням <span class="nw">ГО «Посольство культурної дипломатії»</span> · <span class="nw">м. ${esc(l.city)}</span>`,
 EB:{emblem:"Емблема премії",photo:"Урочиста мить"}, zoom:"Збільшити зображення",
 reasonsH:l=>l.aw==="order"?"За що нагороджено":"За що присвоєно", ogm:n=>`Альманах лауреатів · сторінка ${n}`,
 more:l=>l.aw==="order"?(l.g==="f"?"Сторінка кавалерки →":"Сторінка кавалера →"):(l.g==="f"?"Сторінка лауреатки →":"Сторінка лауреата →"), lauUrl:l=>`${SITE}laureates/${l.page}/?lang=uk`,
 org1:"ГО «Посольство культурної дипломатії»", big:"АЛЬМАНАХ", sub:"лауреатів", tom:"Том I · 2026",
 exl:ln("Посольство","культурної дипломатії"),
 org2:ln("Громадська організація","«Посольство культурної дипломатії»"), ttl:ln("Альманах","лауреатів"), tm:ln("Том перший","Київ · 2026"),
 prose:`<h3>Слово про премію</h3><i class="orn"></i>
 <p class="first">Є нагороди, що вінчають перемогу одного дня, і є відзнаки, що вінчають саме життя. Міжнародну премію <span class="nw">«Культурна дипломатія»</span> заснувала <span class="nw">ГО «Посольство культурної дипломатії»</span> у доленосному 2022 році, аби вшанувати тих, хто творить найвеличніше диво: єднає народи силою духу, краси й знання.</p>
 <p>Премію присуджують за видатний внесок у становлення й утвердження культурної дипломатії, у зміцнення миру та взаєморозуміння між народами. Її світло осяває митців і вчених, дипломатів і громадських діячів, освітян і подвижників. Вона несе світові ідею культури як мови миру.</p>
 <p>На цих сторінках золотом закарбовано дев’ятнадцять осяйних імен. Українські степи й канадські озера, береги Британії та Америки, давня Вірменія й серце Європи поєдналися тут в одне сузір’я. Кожне ім’я — гордість, кожна доля — урочистий гімн творчості, честі та людяності.</p>
 <p>Гортаймо цю книгу з трепетом і вдячністю. Нехай світло її героїв веде нові покоління до вершин духу!</p>
 <div class="sign">Роман Каширін<small>Засновник <span class="nw">ГО «Посольство культурної дипломатії»</span></small></div>`,
 odeH:ln("Урочиста ода","Лауреатам премії"),
 ode:[["Над світом, де гриміли бурі й грози,","Культура сходить сонцем золотим,","І в радість обертає біль і сльози","Своїм безсмертним променем святим."],
  ["Летить Гермес крізь обшири й віки,","Несе землі велику звістку згоди,","І подають братерський дар руки","Усі краї, всі мови, всі народи."],
  ["Хто голосом, різцем чи полотном,","Хто мудрим словом мури розмикає,","Той став для світу сонячним вікном","У край, що пісню в серці зберігає."],
  ["Вклонімося вам, вісники добра,","Посли краси, що сяє над віками!","Від сивих гір до берегів Дніпра","Народ підносить серце разом з вами."],
  ["Тож хай горить зоря, мов оберіг,","І кличе в путь нові палкі серця!","Культура — міст для тисячі доріг,","І світлу вашому нема кінця!"]],
 toc:"Зміст", tocS:"Почесний знак «Культурний дипломат»", tocO:"Орден Золотої Зірки",
 sEb:ln("Складова Міжнародної премії","«Культурна дипломатія»"), sH:ln("Почесний знак","«Культурний дипломат»"),
 sP:["Крилатий Гермес, вісник богів, лине над блакитною земною кулею в обіймах лаврового вінця. Він покровитель дипломатії, переговорів і взаєморозуміння, і саме його образ увінчує груди тих, хто будує мости між світами.",
  "Почесний знак — невід’ємна частина премії та символ високого визнання особливих заслуг. Його вручають лауреатам за видатні досягнення у сфері культурної дипломатії, на урочистостях, у супроводі посвідчення з власним номером і датою.",
  "Кругла медаль із позолоченого металу діаметром 35 мм носиться на лацкані, біля самого серця. Її напис CULTURAL DIPLOMAT промовляє до світу мовою честі."], sB:"Сайт Почесного знака →", sU:"cultural-diplomat/?lang=uk",
 oEb:ln("Наступна ступінь","шляху лауреата"), oH:ln("Всесвітній орден","Золотої Зірки","культурної дипломатії"),
 oP:["Над дипломом лауреата сяє наступна вершина: Всесвітній орден Золотої Зірки культурної дипломатії, найвища відзнака <span class=\"nw\">ГО «Посольство культурної дипломатії»</span>. Він вінчає шлях лауреата й належить тим, чиє життя стало сяйвом України у світі.",
  "Шістнадцять золотих променів розходяться на всі сторони світу, мов роза вітрів. У блакиті емалі лине крилатий Гермес із кадуцеєм, жезлом миру, а два діаманти горять, мов провідні зорі.",
  "Орден вручають за окремим рішенням, разом з іменним посвідченням, а ім’я кавалера навіки вписують до золотого літопису честі: Альманаху кавалерів."], oB:"Альманах кавалерів →", oU:"order-golden-star/knyha/?lang=uk",
 fH:ln("Книга, що","триває вічно"), fP:"Цей том завершено, та літопис звершень не має останньої сторінки. Попереду нові імена, нові подвиги духу, нові мости між народами. Нехай кожен, хто тримає цю книгу, почує поклик високого служіння!", fM:"Культура — мова миру", fB:"Сайт премії →", fU:"?lang=uk",
 endb:ln("Культура — мова миру"),
 docT:l=>l?`${l.name} — Альманах лауреатів премії «Культурна дипломатія»`:"Альманах лауреатів Міжнародної премії «Культурна дипломатія»",
 pos:{cover:"Обкладинка",backc:"Задня обкладинка",ex:"Форзац",title:"Титул",word:"Слово про премію",ode:"Урочиста ода",toc:"Зміст",sign:"Почесний знак «Культурний дипломат»",order:"Орден Золотої Зірки",fin:"Завершення",page:(a,b)=>`Сторінка ${a} з ${b}`,spread:(a,b)=>`Розворот ${a} з ${b}`},
 sndOn:"Вимкнути звук", sndOff:"Увімкнути звук",
 shareT:l=>l?(l.aw==="order"?`${l.name} — ${l.g==="f"?"кавалерка":"кавалер"} Всесвітнього ордена Золотої Зірки культурної дипломатії`:`${l.name} — ${l.g==="f"?"лауреатка":"лауреат"} Міжнародної премії «Культурна дипломатія»`):"Альманах лауреатів Міжнародної премії «Культурна дипломатія»",
 copied:"Посилання на цей розворот скопійовано", linkP:"Посилання:", award:l=>`Нагорода: ${l.name}`
},
en:{
 AWARDG:ln("of the International Award","“Cultural Diplomacy”"), AWARD:ln("International Award","“Cultural Diplomacy”"),
 ORDER:ln("World Order","of the Golden Star","of Cultural Diplomacy"), SIGN:ln("Badge of Honour","“Cultural Diplomat”"),
 eyeb:l=>l.aw==="order"?ln("Holder of the World Order","of the Golden Star of Cultural Diplomacy"):ln("Laureate of the International Award","“Cultural Diplomacy”"),
 meta:l=>l.no?`Decision <span class="nw"><b>No. ${esc(l.no)}</b></span> · <span class="nw">${esc(l.date)}</span> · <span class="nw">${esc(l.city)}</span>`:`By the decision of the Public organization <span class="nw">“Embassy of Cultural Diplomacy”</span> · <span class="nw">${esc(l.city)}</span>`,
 EB:{emblem:"Emblem of the Award",photo:"A solemn moment"}, zoom:"Enlarge image",
 reasonsH:l=>l.aw==="order"?"Grounds for the Order":"Grounds for the Award", ogm:n=>`Almanac of the Laureates · page ${n}`,
 more:l=>l.aw==="order"?"Holder’s page →":"Laureate’s page →", lauUrl:l=>`${SITE}laureates/${l.page}/?lang=en`,
 org1:"Public organization “Embassy of Cultural Diplomacy”", big:"ALMANAC", sub:"of the Laureates", tom:"Volume I · 2026",
 exl:ln("Embassy","of Cultural Diplomacy"),
 org2:ln("Public organization","“Embassy of Cultural Diplomacy”"), ttl:ln("Almanac","of the Laureates"), tm:ln("Volume One","Kyiv · 2026"),
 prose:`<h3>A Word on the Award</h3><i class="orn"></i>
 <p class="first">There are prizes that crown the victory of a single day, and there are honours that crown life itself. The International Award <span class="nw">“Cultural Diplomacy”</span> was founded by the Public organization <span class="nw">“Embassy of Cultural Diplomacy”</span> in the fateful year of 2022 to exalt those who work the greatest of wonders: uniting nations by the power of spirit, beauty and knowledge.</p>
 <p>The Award is conferred for an outstanding contribution to the rise and affirmation of cultural diplomacy and to peace and understanding between nations. Its light falls upon artists and scholars, diplomats and public figures, educators and devoted servants of the good. It carries to the world the idea of culture as the language of peace.</p>
 <p>Nineteen radiant names are inscribed in gold upon these pages. The steppes of Ukraine and the lakes of Canada, the shores of Britain and America, ancient Armenia and the heart of Europe are joined here in one constellation. Every name is a source of pride, every destiny a solemn hymn to creativity, honour and humanity.</p>
 <p>Let us turn these pages with awe and gratitude. May the light of their heroes lead new generations to the summits of the spirit!</p>
 <div class="sign">Roman Kashyrin<small>Founder of the Public organization <span class="nw">“Embassy of Cultural Diplomacy”</span></small></div>`,
 odeH:ln("Solemn Ode","to the Laureates"),
 ode:[["Above a world where storms and thunder rolled","The sun of culture climbs its radiant height,","And turns our grief to joy, our dross to gold,","By virtue of its everlasting light."],
  ["Winged Hermes soars through ages and through space","And bears to earth the tidings of accord;","All nations, tongues and lands in one embrace","Extend their hands, and friendship is restored."],
  ["Who with a voice, a chisel or a brush,","Or words of wisdom opens every gate,","Becomes a dawn that breaks the morning hush","And shows the world our land, serene and great."],
  ["We bow to you, bright heralds of the true,","Ambassadors of beauty through the years!","From hoary peaks to Dnipro’s waters blue","A nation lifts its heart with grateful tears."],
  ["So let the star burn on, a guardian flame,","And call new ardent hearts to join the throng!","For culture is a bridge: each shining name","Shall light the road for ages, clear and long."]],
 toc:"Contents", tocS:"Badge of Honour “Cultural Diplomat”", tocO:"Order of the Golden Star",
 sEb:ln("Part of the International Award","“Cultural Diplomacy”"), sH:ln("Badge of Honour","“Cultural Diplomat”"),
 sP:["Winged Hermes, messenger of the gods, soars above the azure globe in the embrace of a laurel wreath. He is the patron of diplomacy, negotiation and mutual understanding, and it is his image that adorns those who build bridges between worlds.",
  "The Badge of Honour is an integral part of the Award and a symbol of high recognition of outstanding merit. It is presented to laureates for eminent achievements in cultural diplomacy, at solemn ceremonies, with a certificate bearing its own number and date.",
  "A round medal of gilded metal, 35 mm in diameter, it is worn on the lapel, close to the heart. Its inscription CULTURAL DIPLOMAT speaks to the world in the language of honour."], sB:"Website of the Badge →", sU:"cultural-diplomat/?lang=en",
 oEb:ln("The next step","on the laureate’s path"), oH:ln("World Order","of the Golden Star","of Cultural Diplomacy"),
 oP:["Above the laureate’s diploma shines the next summit: the World Order of the Golden Star of Cultural Diplomacy, the highest distinction of the Public organization <span class=\"nw\">“Embassy of Cultural Diplomacy”</span>. It crowns the laureate’s path and belongs to those whose lives have become the radiance of Ukraine in the world.",
  "Sixteen golden rays reach to every corner of the earth like a compass rose. Across the blue enamel soars winged Hermes with the caduceus, the staff of peace, and two diamonds burn like guiding stars.",
  "The Order is presented by a separate decision, together with a personal certificate, and the holder’s name is inscribed forever in the golden chronicle of honour: the Almanac of the Holders."], oB:"Almanac of the Holders →", oU:"order-golden-star/knyha/?lang=en",
 fH:ln("A Book","Without End"), fP:"This volume is complete, yet the chronicle of great deeds has no final page. New names lie ahead, new triumphs of the spirit, new bridges between nations. May everyone who holds this book hear the call of noble service!", fM:"Culture is the language of peace", fB:"Website of the Award →", fU:"?lang=en",
 endb:ln("Culture is the language of peace"),
 docT:l=>l?`${l.name} — Almanac of the Laureates of the “Cultural Diplomacy” Award`:"Almanac of the Laureates of the International Award “Cultural Diplomacy”",
 pos:{cover:"Cover",backc:"Back cover",ex:"Endpaper",title:"Title page",word:"A Word on the Award",ode:"Solemn Ode",toc:"Contents",sign:"Badge of Honour “Cultural Diplomat”",order:"Order of the Golden Star",fin:"Epilogue",page:(a,b)=>`Page ${a} of ${b}`,spread:(a,b)=>`Spread ${a} of ${b}`},
 sndOn:"Turn sound off", sndOff:"Turn sound on",
 shareT:l=>l?(l.aw==="order"?`${l.name} — holder of the World Order of the Golden Star of Cultural Diplomacy`:`${l.name} — laureate of the International Award “Cultural Diplomacy”`):"Almanac of the Laureates of the International Award “Cultural Diplomacy”",
 copied:"Link to this spread copied", linkP:"Link:", award:l=>`Award: ${l.name}`
}}[LANG];
const FIRST_L=7;                       // перша ліва сторінка лауреата
const lauLeft=i=>FIRST_L+2*i, AFTER=FIRST_L+2*L.length;   // AFTER — розворот Почесного знака
const fullName=l=>l.name;

/* ---------- сторінки (t — назва для нижньої панелі) ---------- */
const P=[];
const folio=()=>`<div class="folio">${P.length}</div>`;
P.push({t:"cover",cls:"cover front",html:`<i class="spine"></i><div class="cf"></div><i class="corner tl"></i><i class="corner tr"></i><i class="corner bl"></i><i class="corner br"></i>
 <div class="cv"><div class="org"><span class="fit">${TX.org1}</span></div><div class="nest">${badge}</div>
 <h1 class="goldt"><span class="big fit">${TX.big}</span><span class="sub">${TX.sub}</span></h1>
 <div class="award goldt">${TX.AWARDG}</div><div class="tom">${TX.tom}</div></div>`});
P.push({t:"ex",cls:"endp back",html:`<div class="ex">${medal}<b>Ex libris</b><small>${TX.exl}</small></div>`});
P.push({t:"title",cls:"paper front",html:`<div class="pg title"><i class="frame"></i>${medal}
 <div class="org">${TX.org2}</div><h2 class="serif">${TX.ttl}</h2><div class="aw">${TX.AWARDG}</div><div class="tm">${TX.tm}</div></div>`});
P.push({t:"word",cls:"paper back",html:`<div class="pg prose"><i class="frame"></i>${TX.prose}</div>`});
P.push({t:"ode",cls:"paper front",html:`<div class="pg fin ode"><i class="frame"></i>${medal}<h3>${TX.odeH}</h3><i class="orn"></i>
 <div class="poem">${TX.ode.map(st=>`<div class="st">${ln(...st)}</div>`).join("")}</div>${folio()}</div>`});
const tocLi=(name,n,attr)=>`<li><a ${attr}><span class="nm fit">${esc(name)}</span><span class="dots"></span><span class="n">${n}</span></a></li>`;
const TOC=L.map((l,i)=>tocLi(l.name,lauLeft(i),`href="${PFX}${l.slug}/" data-go="${l.slug}"`))
 .concat([[TX.tocS,AFTER],[TX.tocO,AFTER+2]].map(([t,n])=>tocLi(t,n,`href="#spread-${(n+1)/2+1}" data-pg="${n}"`)));
const HALF=Math.ceil(TOC.length/2);
[TOC.slice(0,HALF),TOC.slice(HALF)].forEach((a,j)=>P.push({t:"toc",cls:j?"paper front":"paper back",html:`<div class="pg toc"><i class="frame"></i><h3>${TX.toc}</h3><i class="orn"></i><ol>${a.join("")}${'<li class="pad"></li>'.repeat(HALF-a.length)}</ol>${folio()}</div>`}));
const panel=(m,txt,z)=>`<div class="pic vt panel"><${z||"div"} class="velvet"${z?' type="button"':""}><i class="vf"></i>${m}<span class="vt1">${txt}</span></${z||"div"}></div>`;
L.forEach((l,i)=>{
  const n=lauLeft(i), wide=l.w/l.h>=1.2, gal=window.KGAL?KGAL.strip(B.laureates[i]):"";
  const pic=()=>`<button type="button" data-zoom="${i}" aria-label="${TX.zoom}"${wide?"":` style="aspect-ratio:${l.w}/${l.h};--ar:${(l.w/l.h).toFixed(4)}"`}><img data-src="${l.img}" alt="${esc(l.cap)}"><span class="zoom">⤢</span></button>`;
  const body = l.kind==="emblem" ? panel(medal,l.aw==="order"?TX.ORDER:TX.AWARD)
    : wide ? `<div class="pic hz">${pic()}</div><div class="sig">${medal}<div class="on">${l.aw==="order"?TX.ORDER:TX.AWARD}</div></div>`
    : `<div class="pic vt photo">${pic()}</div>`;
  P.push({cls:"paper back",slug:l.slug,html:`<div class="pg dip ${l.kind}${gal?" hasgal":""}"><i class="frame"></i><div class="eb">${TX.EB[l.kind]}</div>
   ${body}${gal}${l.cap?`<div class="cap fit">${esc(l.cap)}</div>`:""}<div class="folio">${n}</div></div>`});
  P.push({cls:"paper front",slug:l.slug,html:`<div class="pg lau ${l.g}"><i class="frame"></i>${medal}
   <div class="eb">${TX.eyeb(l)}</div>
   <h2>${l.lines[1]?`<span class="ln fit">${esc(l.lines[0])}</span><span class="ln fit">${esc(l.lines[1])}</span>`:`<span class="ln fit solo">${esc(l.lines[0])}</span>`}</h2><div class="ctry">${ln(...l.country.split("|").map(esc))}</div><div class="og-meta">${TX.ogm(n+1)}</div>
   <div class="body"><p class="praise">${nw(l.praise)}</p><ul class="roles">${l.roles.map(r=>`<li>${nw(r)}</li>`).join("")}</ul>
   <h4>${TX.reasonsH(l)}</h4><ol class="reasons">${l.reasons.map(r=>`<li>${nw(r)}</li>`).join("")}</ol>
   ${(l.hon||[]).length?`<ul class="hon">${l.hon.map(h=>`<li>${nw(h)}</li>`).join("")}</ul>`:""}
   <div class="meta">${TX.meta(l)}</div>
   <div><a class="more" href="${TX.lauUrl(l)}" target="_blank" rel="noopener">${TX.more(l)}</a></div></div>
   <div class="folio">${n+1}</div></div>`});
});
/* Почесний знак і наступна ступінь — орден Золотої Зірки */
const honour=(t,m,name,eb,h,p,b,u)=>{
  P.push({t,cls:"paper back",html:`<div class="pg dip emblem"><i class="frame"></i>${panel(m,name)}${folio()}</div>`});
  P.push({t,cls:"paper front",html:`<div class="pg prose honour"><i class="frame"></i><div class="eb">${eb}</div><h3>${h}</h3><i class="orn"></i>${p.map((x,j)=>`<p${j?"":' class="first"'}>${x}</p>`).join("")}
   <div class="act"><a class="btn" href="../${u}">${b}</a></div>${folio()}</div>`});
};
honour("sign",badge,TX.SIGN,TX.sEb,TX.sH,TX.sP,TX.sB,TX.sU);
honour("order",gstar,TX.ORDER,TX.oEb,TX.oH,TX.oP,TX.oB,TX.oU);
P.push({t:"fin",cls:"paper back",html:`<div class="pg fin last"><i class="frame"></i>${medal}<h3>${TX.fH}</h3><i class="orn"></i><p>${TX.fP}</p><p class="mt">${TX.fM}</p><a class="btn" href="../${TX.fU}">${TX.fB}</a>${folio()}</div>`});
P.push({t:"ex",cls:"endp front",html:`<div class="ex">${medal}<b>${TX.endb}</b><small>${TX.exl}</small></div>`});
P.push({t:"backc",cls:"cover back",html:`<i class="spine"></i><div class="cf"></div><div class="bcv">${badge}<b class="goldt">${TX.AWARD}</b><small>${TX.org2}</small></div>`});
if(P.length%2) throw new Error("непарна кількість сторінок");
const M=P.length, NL=M/2;

/* ================== 3D-ГОРТАННЯ (механіка з альманаху ордена «Кредо», order-credo/knyha/book.js) ==================
   Закрита книга лежить під кутом; тверда обкладинка відкривається довкола корінця й показує свою товщину;
   кожен аркуш піднімається від краю, вигинається (три сегменти) і перевертається на 180°, по ньому біжить
   тінь, а на сторінку під ним падає тінь. Тягнути можна пальцем або мишею: аркуш іде за рукою. */
const stage=$(".stage"), vp=$(".viewport"), book=$(".book");
const BASE=new URL("./",document.baseURI).href;          // адреса цієї книги (knyha/)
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
    const body=pg.querySelector(".body")||pg;
    const poem=pg.querySelector(".poem"), fo=pg.querySelector(".folio");
    const endOf=q=>{let m=0;for(const c of q.children){if(!c.matches('.frame,.folio'))m=Math.max(m,c.offsetTop+c.offsetHeight);}return m;};
    const over=()=>poem? poem.offsetTop+poem.offsetHeight > fo.offsetTop-pw*.02 : body===pg? endOf(pg)>pg.clientHeight-parseFloat(getComputedStyle(pg).paddingBottom)+1 : body.scrollHeight>body.clientHeight+1;
    let f=1; const mn=.56; while(over()&&f>mn){f-=.01;pg.style.setProperty("--fs",f.toFixed(2));}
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
/* адреса: розворот кавалера — його сторінка knyha/<slug>/ (своє прев'ю в месенджерах), інші — knyha/#spread-N */
function spreadUrl(){ const sl=currentSlug(); return sl? (GH?ROOT:BASE+PFX)+sl+"/" : BASE+langQ()+(spreadNo()>1?"#spread-"+spreadNo():""); }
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
  const sl=currentSlug(), l=sl&&L.find(x=>x.slug===sl);
  const Q=TX.pos, pp=single?[P[k]]:[P[2*k-1],P[2*k]];
  const names=[...new Set(pp.filter(Boolean).map(p=>p.t).filter(Boolean))].filter((t,j,a)=>t!=="ex"||a.length===1).map(t=>Q[t]);
  const label= l? l.name : names.join(" · ");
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
    try{localStorage.setItem("kd-lang",to);}catch(er){}
    if(to===LANG) return;
    window.__almSwitch&&window.__almSwitch(to);});
})();
$("#toc")&&$("#toc").addEventListener("click",()=>goPage(5));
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
  const g=e.target.closest("a[data-pg]"); if(g){e.preventDefault();goPage(+g.dataset.pg);return;}
  const z=e.target.closest("[data-zoom]"); if(z){openLb(+z.dataset.zoom);}
});
// перегляд грамоти
const lb=$(".lb");
function openLb(i){const l=L[i]; if(window.KGAL&&(B.laureates[i].photos||[]).length){KGAL.open(B.laureates[i],0);return;}lb.querySelector("img").src=l.img;lb.querySelector("img").alt=TX.award(l);lb.classList.add("on");}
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
addEventListener("hashchange",()=>{ const m=/^#spread-(\d+)$/.exec(location.hash); if(m&&!busy){ const s=Math.max(0,Math.min(NL,+m[1]-1)); goPage(s===0?0:(s===NL?M-1:2*s-1)); } });
let rt=null; addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(()=>{ if(!busy) layout(); else setTimeout(layout,1200); },150);});
setTimeout(hideHint,6000);
window.__book={get slug(){return currentSlug()},get page(){return pageOfK(k)},get spread(){return spreadNo()},goSlug,goPage,goK,next,prev,get k(){return k},get busy(){return busy},M,NL,
  /* для перевірки: зупинити поворот посередині */
  _freeze(fwd,th,b){ if(busy) return; busy=true; const tn=prepTurn(fwd); camera(k+(fwd?1:-1),true); pose(tn,th,b||0); return tn.i; }};
}finally{EventTarget.prototype.addEventListener=__ael;}
return ()=>__S.abort();
};
