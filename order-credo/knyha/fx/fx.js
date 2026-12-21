/* Живі ефекти альманаху кавалерів Всесвітнього Ордена Золотої Зірки «Кредо»: сяйво й промені за орденом на обкладинці,
   золоті іскри над книгою. Мерехтіння каменів на знаку — assets/stone-sparkle.js, зоряне небо — starsky.js.
   Працюють завжди, також при «зменшенні руху»; вимкнено лише в режимі прев'ю ?og. */
(function(){
"use strict";
if(/[?&]og\b/.test(location.search)) return;

function run(){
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
  /* одна готова іскра-спрайт: малюється раз, далі лише копіюється (легко для телефона) */
  const SPR=document.createElement("canvas");SPR.width=SPR.height=32;
  {const s=SPR.getContext("2d"),g=s.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,"rgba(255,236,170,1)");g.addColorStop(1,"rgba(255,200,90,0)");s.fillStyle=g;s.fillRect(0,0,32,32);}
  size();P=Array.from({length:Math.round(Math.min(70,W*H/16000))},()=>mk());
  addEventListener("resize",size);
  (function loop(t){
    x.clearRect(0,0,W,H);
    for(const p of P){p.y-=p.v;p.w+=.02;p.x+=Math.sin(p.w)*.25;if(p.y<-10)Object.assign(p,mk(1));
      const f=p.a*(.55+.45*Math.sin(t/600+p.w*3));
      x.globalAlpha=Math.max(0,f);const R=p.r*4;x.drawImage(SPR,p.x-R,p.y-R,R*2,R*2);}
    x.globalAlpha=1;
    if(!document.hidden) requestAnimationFrame(loop); else setTimeout(()=>requestAnimationFrame(loop),500);
  })(0);
}
function go(){run();dust();}
window.__fxRun=run;
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",go); else go();
setTimeout(run,600);
})();
