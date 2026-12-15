/* Живі ефекти альманаху ордена Золотої Зірки культурної дипломатії:
   мерехтіння двох діамантів на кожному знаку, сяйво й промені за орденом на обкладинці,
   золоті іскри над книгою. Зоряне небо малює starsky.js. У режимі ?og та при зменшеному русі — вимкнено. */
(function(){
"use strict";
if(/[?&]og\b/.test(location.search)) return;
if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches) return;
const STAR=[[50.3,13.4],[50,85.7]], PHOTO=[[50,22.8],[49.9,75.7]];
function spark(host,pts,k){
  pts.forEach((p,i)=>{
    const g=document.createElement("i");g.className="gem";g.style.cssText=`left:${p[0]}%;top:${p[1]}%;--k:${k};animation-delay:${(i*1.1).toFixed(2)}s`;host.appendChild(g);
    const s=document.createElement("i");s.className="spk";s.style.cssText=`left:${p[0]}%;top:${p[1]}%;--k:${k};animation-delay:${(i*1.9+.4).toFixed(2)}s`;host.appendChild(s);
  });
}
function run(){
  document.querySelectorAll(".medal.star").forEach(m=>{
    if(m.dataset.fx) return; m.dataset.fx="1";
    const big=!!m.closest(".cover,.title,.bcv,.fin");
    spark(m,STAR,big?1:.75);
  });
  document.querySelectorAll('.dip.star .pic button').forEach(b=>{
    if(b.dataset.fx) return; b.dataset.fx="1"; spark(b,PHOTO,1);
  });
  const nest=document.querySelector(".cover.front .nest");
  if(nest&&!nest.dataset.fx){nest.dataset.fx="1";nest.insertAdjacentHTML("afterbegin",'<i class="rays"></i><i class="rays b"></i><i class="halo"></i>');}
  const bcv=document.querySelector(".cover.back .bcv");
  if(bcv&&!bcv.dataset.fx){bcv.dataset.fx="1";const m=bcv.querySelector(".medal");if(m)m.insertAdjacentHTML("beforebegin",'<i class="halo bk"></i>');}
}
/* золоті іскри, що повільно здіймаються над книгою */
function dust(){
  const st=document.querySelector(".stage"); if(!st||document.querySelector(".gdust")) return;
  const c=document.createElement("canvas");c.className="gdust";c.setAttribute("aria-hidden","true");st.appendChild(c);
  const x=c.getContext("2d");let W=0,H=0,P=[];
  const size=()=>{const d=Math.min(2,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)};
  const mk=y=>({x:Math.random()*W,y:y==null?Math.random()*H:H+10,r:.6+Math.random()*1.6,v:.12+Math.random()*.35,w:Math.random()*6.28,a:.25+Math.random()*.6});
  size();P=Array.from({length:Math.round(Math.min(70,W*H/16000))},()=>mk());
  addEventListener("resize",size);
  (function loop(t){
    x.clearRect(0,0,W,H);
    for(const p of P){p.y-=p.v;p.w+=.02;p.x+=Math.sin(p.w)*.25;if(p.y<-10)Object.assign(p,mk(1));
      const f=p.a*(.55+.45*Math.sin(t/600+p.w*3));
      const g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*4);g.addColorStop(0,`rgba(255,236,170,${f})`);g.addColorStop(1,"rgba(255,200,90,0)");
      x.fillStyle=g;x.beginPath();x.arc(p.x,p.y,p.r*4,0,6.283);x.fill();}
    if(!document.hidden) requestAnimationFrame(loop); else setTimeout(()=>requestAnimationFrame(loop),500);
  })(0);
}
function go(){run();dust();}
window.__fxRun=run;
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",go); else go();
setTimeout(run,600);
})();
