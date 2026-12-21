/* Одна книга — дві мови (копія one-lang.js для 3D-версії): перемикач УКР / ENG змінює мову на місці,
   на тому самому розвороті; адреса лишається цією книгою з #spread-N. */
(function(){
"use strict";
var C=window.ALM_CHROME, B=window.BOOK;
if(!C||!B||typeof window.__almBoot!=="function") return;
var KEY="alm-lang", PAGE=window.LANG==="en"?"en":"uk", OG=/[?&]og\b/.test(location.search);
var BASE=new URL("./",document.baseURI).href;
function norm(v){return v==="en"||v==="uk"?v:null;}
function pick(){
  if(OG) return PAGE;
  var q=null; try{q=norm(new URLSearchParams(location.search).get("lang"));}catch(e){}
  if(q) return q;
  if(PAGE==="en") return "en";
  try{var s=norm(localStorage.getItem(KEY))||norm(localStorage.getItem("vz-lang"))||norm(localStorage.getItem("kd-lang")); if(s) return s;}catch(e){}
  return "uk";
}
function chrome(l){
  var t=C[l]; if(!t) return;
  document.documentElement.lang=l;
  var bar=document.querySelector("header.bar"); if(bar) bar.innerHTML=t.bar;
  var nav=document.querySelector("nav.nav"); if(nav){nav.innerHTML=t.nav; nav.setAttribute("aria-label",t.navL);}
  var st=document.querySelector("main.stage"); if(st) st.setAttribute("aria-label",t.mainL);
  var h=document.querySelector(".hint"); if(h) h.textContent=t.hint;
  var lb=document.querySelector(".lb"); if(lb){lb.setAttribute("aria-label",t.lbL); var x=lb.querySelector(".x"); if(x) x.setAttribute("aria-label",t.close);}
}
var stop=null;
function start(l){
  window.LANG=l;
  if(window.KGAL&&KGAL.lang) KGAL.lang();
  stop=window.__almBoot();
  if(window.__fxRun) setTimeout(window.__fxRun,0);
}
window.__almSwitch=function(to){
  to=norm(to); if(!to) return;
  try{localStorage.setItem(KEY,to);}catch(e){}
  if(to===window.LANG) return;
  var b=window.__book, pg=b?b.page:0, sp=b?b.spread:1;
  if(stop) stop();
  window.START=null; window.START_C=pg;
  chrome(to);
  var h=document.querySelector(".hint"); if(h) h.style.opacity=0;
  try{history.replaceState(null,"",BASE+(to==="en"?"?lang=en":"")+(sp>1?"#spread-"+sp:""));}catch(e){}
  start(to);
};
var L0=pick();
if(L0!==PAGE) chrome(L0);
start(L0);
})();
