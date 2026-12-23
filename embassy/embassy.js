// Код сторінки Посольства. Тексти мов — embassy/i18n/<код>.js (KD_T), реєстр — registry.js, полиця — lib-books.js.
const T = KD_T;
const AW = [
  {k:"cd", p:"../", d3:"../assets/3d-embassy/", bg:"", img:"../laureates/ivan-marchuk/emblem.jpg"},
  {k:"gs", p:"../order-golden-star/", d3:"../order-golden-star/3d/", bg:"", img:"../order-golden-star/knyha/img/order-photo.jpg"},
  {k:"credo", p:"../order-credo/", d3:"../order-credo/3d/", bg:"", img:"../order-credo/star.jpg"},
  {k:"velich", p:"../velich-zhinky-ukrainy/", d3:"../velich-zhinky-ukrainy/3d/", bg:"n", img:"../velich-zhinky-ukrainy/medal.jpg"},
  {k:"hip", p:"../order-hippocrates/", d3:"../order-hippocrates/3d/", bg:"", img:"../order-hippocrates/order-square.jpg"},
  {k:"go", p:"../grandy-odesy/", d3:"../grandy-odesy/3d/", bg:"", img:"../grandy-odesy/order-square.jpg"},
  {k:"eco", p:"../order-ecoart/", d3:"../order-ecoart/3d/", bg:"e", img:"../order-ecoart/order-square.jpg"},
  {k:"muses", p:"../order-nine-muses/", d3:"../order-nine-muses/3d/", bg:"s", img:"../order-nine-muses/order-square.jpg"},
  {k:"sign", p:"../cultural-diplomat/", d3:"../cultural-diplomat/3d/", bg:"n", img:"../media/cultural-diplomat-badge.png"}
];
const ln = s => `<span class="ln">${s}</span>`, bl = s => `<span class="bl">${s}</span>`;
let L, code="uk", filter="all";
const $ = s => document.querySelector(s);
function fit(){document.querySelectorAll(".ln").forEach(e=>{e.style.fontSize="";if(!e.offsetParent)return;let f=parseFloat(getComputedStyle(e).fontSize),k=0;while(e.scrollWidth>e.clientWidth+1&&f>6&&k++<80){f-=.5;e.style.fontSize=f+"px";}});}
function renderReg(){
  const q=($("#q").value||"").toLowerCase().trim();
  const list=REG.filter(r=>(filter==="all"||r.k===filter)&&(!q||(r.n+" "+r.l+" "+(r.nat||"")+(window.Sky&&Sky.live?" "+Sky.tr(r.n):"")).toLowerCase().includes(q)));
  $("#reg").innerHTML=list.map(r=>`<a class="lc" href="${r.u||`../laureates/${r.s}/`}"><img src="${r.im||`../laureates/${r.s}/${r.img}`}" alt="" loading="lazy"><div><b>${r.n}</b><small>${r.l}${r.nat?` · ${r.nat}`:""} ${r.fl}</small><i class="${r.k}">${L.kinds[r.k]}</i></div></a>`).join("");
  $("#count").textContent=L.found.replace("{n}",list.length);
}
function renderLib(c){const L2=LIB_T[c];
  $("#library").innerHTML=LIB_BOOKS.map(b=>{const t=b[c],u=b.url[c],nm=`${t[0]} — ${t[1]} ${t[2]}`;
    const inner=`<span class="bk"><img class="cv" src="biblioteka/covers/${b.cv}-${c}.webp${b.v||""}" width="460" height="651" alt="${nm}"><i class="gl"></i><i class="rib"></i></span>`;
    return `<div class="slot${u?"":" soon"}">`+(u?`<a class="book" href="${u}" aria-label="${nm}">${inner}</a>`:`<span class="book">${inner}<span class="badge">${L2.soon}</span></span>`)+`</div>`;}).join("")
    +`<div class="hint">${L2.cap.split(" · ").map(x=>`<span>${x}</span>`).join("<i> · </i>")}</div>`;}
let want="uk";
function setLang(c){
  if(KD_LANGS.indexOf(c)<0) c="uk";
  want=c;
  if(!T[c]){kdLoad(c).then(()=>{if(want===c)setLang(c);},()=>{if(want===c)setLang("uk");});return;}
  code=c; L=T[c];
  if(!(window.Sky&&Sky.live))try{localStorage.setItem("kd-lang",c)}catch(e){}
  document.documentElement.lang=c; document.title=L.title;
  document.querySelectorAll("[data-t]").forEach(el=>{if(L[el.dataset.t]!=null) el.innerHTML=L[el.dataset.t];});
  $("#langs").value=c; document.querySelectorAll("#lflags button").forEach(b=>b.classList.toggle("active",b.dataset.l===c)); document.documentElement.dir=["ar","he"].includes(c)?"rtl":"ltr";
  $("#dirs").innerHTML=L.dirs.map(([e,t])=>`<li><span>${e}</span><div>${t}</div></li>`).join("");
  $("#powers").innerHTML=L.powers.map(([e,t])=>`<li><span>${e}</span><div>${t}</div></li>`).join("");
  $("#awgrid").innerHTML=AW.map(a=>{const d=L.aw[a.k];return `<a class="aw" href="${a.p}"><span class="m3 ${a.bg||""}" data-jewel3d="${a.d3}"><img src="${a.img}" alt="" loading="lazy"></span><span class="tag">${d[0]}</span><span class="nm">${ln(d[1])}${d[2]?`<span class="ln s">${d[2]}</span>`:""}</span><p>${d[3]}</p><em>${L.open}</em></a>`}).join(""); window.jewel3d&&jewel3d.scan($("#awgrid"));
  $("#chips").innerHTML=[["all",L.all],["cd",L.kinds.cd],["credo",L.kinds.credo],["velich",L.kinds.velich],["hip",L.kinds.hip],["go",L.kinds.go]].map(([k,t])=>`<button class="chip${k===filter?" active":""}" data-k="${k}">${t} (${k==="all"?REG.length:REG.filter(r=>r.k===k).length})</button>`).join("");
  $("#nLib").textContent=c==="uk"?"Бібліотека альманахів":"Library of Almanacs"; renderLib(c==="uk"?"uk":"en");
  $("#q").placeholder=L.search;
  $("#f-award").innerHTML=L.awOpts.map(o=>`<option>${o}</option>`).join("");
  renderReg(); fit();
}
$("#chips").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;filter=b.dataset.k;document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("active",x===b));renderReg();});
$("#q").addEventListener("input",renderReg);
$("#langs").addEventListener("change",e=>setLang(e.target.value));
$("#lflags").addEventListener("click",e=>{const b=e.target.closest("button");if(b)setLang(b.dataset.l);});
$("#burger").addEventListener("click",()=>$("#menu").classList.toggle("open"));
$("#menu").addEventListener("click",e=>{if(e.target.closest("a"))$("#menu").classList.remove("open");});
$("#sLaur").textContent=new Set(REG.map(r=>r.s)).size;
$("#sCountries").textContent=new Set(REG.flatMap(r=>(r.fl||"").match(/[\u{1F1E6}-\u{1F1FF}]{2}/gu)||[])).size; /* реальна кількість країн лауреатів із реєстру */
$("#form").addEventListener("submit",async e=>{
  e.preventDefault();
  const data={_subject:"Кандидатура — сайт ГО «Посольство культурної дипломатії»",name:$("#f-name").value,country:$("#f-country").value,award:$("#f-award").value,contact:$("#f-contact").value,about:$("#f-about").value,consent:"так",lang:code};
  try{const r=await fetch("https://formsubmit.co/ajax/grin_baron@ukr.net",{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(data)});if(!r.ok)throw 0;}catch(err){}
  $("#ok").hidden=false; e.target.reset();
});
addEventListener("resize",fit); if(document.fonts) document.fonts.ready.then(fit);
setLang(KD_START);
starTap({mark:"#top .emb-j",key:"embSky",file:"ad-astra.js?v=202612230730",langs:"#langs,#lflags",get:()=>code,set:setLang,fit:()=>fit()});
