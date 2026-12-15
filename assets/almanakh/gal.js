/* Світлини й відео лауреатів у книгах-альманахах: мініатюри на лівій сторінці розвороту
   і переглядач із гортанням (стрілки, свайп, клавіші). Дані: поля photos / videos у data.js. */
(function(){
"use strict";
let EN,T;
function __gl(){EN=window.LANG==="en";
T=EN?{gal:"Photos and video",fb:"Watch on Facebook",fbS:"The video opens on the Facebook page of the “Embassy of Cultural Diplomacy”",close:"Close",prev:"Previous",next:"Next",of:"of",ph:"Photo",vid:"Video"}
          :{gal:"Світлини й відео",fb:"Дивитися у Facebook",fbS:"Відео відкриється на сторінці «Посольства культурної дипломатії» у Facebook",close:"Закрити",prev:"Попереднє",next:"Наступне",of:"з",ph:"Світлина",vid:"Відео"};}
__gl();
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const cap=x=>EN&&x.cap_en?x.cap_en:x.cap;
/* назви нагород і організацій не розриваються */
const NWR=/«[^«»]{1,60}»|“[^“”]{1,60}”|Всесвітн\S+ [Оо]рден\S* (?:Золотої Зірки(?: культурної дипломатії)?|Зірки|«[^«»]+»)|World Order of the Golden Star(?: of Cultural Diplomacy)?|World Order of the Star|[\p{L}\d’']+(?:[-–][\p{L}\d’']+)+/gu;
const nwh=t=>esc(t).replace(NWR,m=>`<span class="nw">${m}</span>`);
const B=window.BOOK||{laureates:[]};
function items(l){
  const a=[];
  (l.photos||[]).forEach(p=>a.push(Object.assign({t:"ph"},p)));
  (l.videos||[]).forEach(v=>a.push(Object.assign({t:v.url?"fb":"vid"},v)));
  return a;
}
function bySlug(s){return B.laureates.find(l=>l.slug===s);}
/* мініатюри: показуємо, якщо є хоч щось понад головне фото */
function strip(l){
  const a=items(l); if(!a.length||(a.length===1&&a[0].t==="ph")) return "";
  const MAX=6, show=a.slice(0,MAX), more=a.length-MAX;
  return `<div class="gal" role="group" aria-label="${T.gal}">${show.map((x,j)=>{
    const last=more>0&&j===MAX-1;
    const lbl=`${x.t==="ph"?T.ph:T.vid}: ${cap(x)}`;
    const inner=x.t==="fb"?`<span class="fbt" aria-hidden="true">f</span>`
      :`<img data-src="${esc(x.t==="vid"?x.poster:x.src)}" alt="">`;
    return `<button type="button" class="gth ${x.t}" data-gal="${esc(l.slug)}" data-gi="${j}" aria-label="${esc(lbl)}">${inner}${x.t!=="ph"?'<span class="pl" aria-hidden="true"></span>':""}${last?`<span class="more">+${more+1}</span>`:""}</button>`;
  }).join("")}</div>`;
}
/* переглядач */
let box=null,cur=null,idx=0,sx=0,sy=0;
function build(){
  box=document.createElement("div");box.className="lb glb";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");
  box.innerHTML=`<button class="ib x" type="button" aria-label="${T.close}">✕</button>
  <button class="gnav p" type="button" aria-label="${T.prev}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg></button>
  <figure><div class="gm"></div><figcaption><span class="gc"></span><span class="gn"></span></figcaption></figure>
  <button class="gnav n" type="button" aria-label="${T.next}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg></button>`;
  document.body.appendChild(box);
  box.addEventListener("click",e=>{
    if(e.target.closest(".x")) return close();
    if(e.target.closest(".gnav.p")) return go(-1);
    if(e.target.closest(".gnav.n")) return go(1);
    if(e.target===box||e.target.tagName==="FIGURE") close();
  });
  box.addEventListener("touchstart",e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY;},{passive:true});
  box.addEventListener("touchend",e=>{const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;
    if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3) go(dx<0?1:-1);},{passive:true});
}
function render(){
  const a=items(cur), x=a[idx], m=box.querySelector(".gm");
  const old=m.querySelector("video"); if(old){try{old.pause();}catch(e){}}
  if(x.t==="ph") m.innerHTML=`<img src="${esc(x.src)}" alt="${esc(cap(x))}">`;
  else if(x.t==="vid") m.innerHTML=`<video controls playsinline preload="metadata" poster="${esc(x.poster)}" style="aspect-ratio:${x.w}/${x.h}"><source src="${esc(x.src)}" type="video/mp4"></video>`;
  else m.innerHTML=`<a class="fbcard" href="${esc(x.url)}" target="_blank" rel="noopener"><span class="fbt">f</span><b>${T.fb}</b><small>${T.fbS}</small></a>`;
  box.querySelector(".gc").innerHTML=nwh(cap(x)||"");
  box.querySelector(".gn").textContent=a.length>1?`${idx+1} ${T.of} ${a.length}`:"";
  box.classList.toggle("one",a.length<2);
}
function go(d){const n=items(cur).length;if(n<2)return;idx=(idx+d+n)%n;render();}
function open(l,i){ if(!box) build(); cur=l; idx=i||0; render(); box.classList.add("on"); box.querySelector(".x").focus({preventScroll:true}); }
function close(){ if(!box) return; const v=box.querySelector("video"); if(v){try{v.pause();}catch(e){}} box.classList.remove("on"); box.querySelector(".gm").innerHTML=""; }
function has(l){return items(l).length>0;}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-gal]"); if(!b) return;
  e.preventDefault(); e.stopPropagation();
  const l=bySlug(b.dataset.gal); if(l) open(l,+b.dataset.gi||0);
},true);
document.addEventListener("keydown",e=>{
  if(!box||!box.classList.contains("on")) return;
  if(e.key==="Escape"){close();}
  else if(e.key==="ArrowRight"||e.key==="PageDown"){go(1);}
  else if(e.key==="ArrowLeft"||e.key==="PageUp"){go(-1);}
  else return;
  e.preventDefault(); e.stopImmediatePropagation();
},true);
window.KGAL={strip,open,has,items,lang:__gl};
})();
