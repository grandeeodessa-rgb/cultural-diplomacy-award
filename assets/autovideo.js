/* Відео, що рухаються самі: без кнопки «пуск» і без панелі. Позначка: <video data-auto …>.
   Без звуку стартують, щойно наближаються до екрана, і йдуть по колу. Кнопка звуку — data-snd, на весь екран — data-full (там є звична панель із перемотуванням).
   YouTube: <iframe data-yt="ID" …> без src — теж іде сам, без звуку, по колу. */
(()=>{
const V=[...document.querySelectorAll('video[data-auto]')],Y=[...document.querySelectorAll('iframe[data-yt]')];if(!V.length&&!Y.length)return;
const st=document.createElement('style');st.textContent=`
video::-webkit-media-controls-start-playback-button,video::-webkit-media-controls-overlay-play-button{display:none!important;-webkit-appearance:none}
.avw{position:relative;display:block}
.avb{position:absolute;right:12px;bottom:12px;display:flex;gap:8px;z-index:2}
.avb button{width:42px;height:42px;padding:10px;border-radius:50%;border:1px solid #d8b56a;background:rgba(20,8,24,.66);color:#f1dca0;cursor:pointer;margin:0}
.avb svg{display:block;width:100%;height:100%}
@media(max-width:640px){.avb{right:8px;bottom:8px}.avb button{width:38px;height:38px;padding:9px}}`;document.head.appendChild(st);
const S=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
const ON=S('<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>'),OFF=S('<path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 6 6M22 9l-6 6"/>'),FULL=S('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>');
const TX={uk:['Увімкнути звук відео','Вимкнути звук відео','На весь екран'],en:['Turn the video sound on','Turn the video sound off','Full screen'],fr:['Activer le son de la vidéo','Couper le son de la vidéo','Plein écran']};
const t=i=>(TX[(document.documentElement.lang||'uk').slice(0,2)]||TX.en)[i];
const near=new Set(),go=v=>{if(near.has(v)&&!document.hidden&&v.paused){const p=v.play();if(p&&p.catch)p.catch(()=>{})}};
const paint=[];
V.forEach(v=>{
  v.controls=false;v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;v.disablePictureInPicture=true;
  if(v.hasAttribute('data-snd')||v.hasAttribute('data-full')){
    const w=document.createElement('div');w.className='avw';if(v.style.maxWidth||v.style.margin){w.style.maxWidth=v.style.maxWidth;w.style.margin=v.style.margin;w.style.width='100%';v.style.maxWidth='none';v.style.margin='0'}v.replaceWith(w);w.appendChild(v);
    const b=document.createElement('div');b.className='avb';w.appendChild(b);
    if(v.hasAttribute('data-snd')){const s=document.createElement('button');s.type='button';b.appendChild(s);
      const p=()=>{s.innerHTML=v.muted?OFF:ON;s.setAttribute('aria-label',t(v.muted?0:1))};p();paint.push(p);v.addEventListener('volumechange',p);
      s.addEventListener('click',()=>{const on=v.muted;V.forEach(x=>{x.muted=true});if(on){v.muted=false;try{v.currentTime=0}catch(e){}}near.add(v);go(v)})}
    if(v.hasAttribute('data-full')){const f=document.createElement('button');f.type='button';f.innerHTML=FULL;f.setAttribute('aria-label',t(2));b.appendChild(f);paint.push(()=>f.setAttribute('aria-label',t(2)));
      f.addEventListener('click',()=>{if(v.requestFullscreen)v.requestFullscreen().catch(()=>{});else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen()})}
  }
  v.addEventListener('canplay',()=>go(v));
  const fs=()=>{const on=(document.fullscreenElement||document.webkitFullscreenElement)===v;v.controls=on;if(!on)go(v)};document.addEventListener('fullscreenchange',fs);document.addEventListener('webkitfullscreenchange',fs);
  v.addEventListener('webkitendfullscreen',()=>setTimeout(()=>go(v),300));
});
new MutationObserver(()=>paint.forEach(p=>p())).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
/* старт за третину екрана до появи: коли відео видно, воно вже рухається */
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){near.add(v);go(v)}else{near.delete(v);v.pause();if(!v.muted)v.muted=true}}),{rootMargin:'35% 0px'});V.forEach(v=>io.observe(v))}else V.forEach(v=>{near.add(v);go(v)});
/* YouTube: завантажується, коли з'являється на екрані, й одразу рухається; поза екраном зупиняється */
const yt=(f,c)=>{try{f.contentWindow.postMessage(JSON.stringify({event:'command',func:c,args:[]}),'*')}catch(e){}};
/* команда «грати» повторюється, доки програвач не відповість, що рухається (стан 1) */
const yOn=new Set(),ySt=new WeakMap(),kick=(f,n)=>{if(!yOn.has(f)||ySt.get(f)===1||n<=0)return;try{f.contentWindow.postMessage(JSON.stringify({event:'listening',id:1,channel:'widget'}),'*')}catch(e){}yt(f,'mute');yt(f,'playVideo');setTimeout(()=>kick(f,n-1),700)};
addEventListener('message',e=>{if(!/youtube(-nocookie)?\.com$/.test(e.origin))return;const f=Y.find(x=>x.contentWindow===e.source);if(!f)return;try{const d=JSON.parse(e.data),st=d.event==='onStateChange'?d.info:d.info&&d.info.playerState;if(typeof st==='number')ySt.set(f,st)}catch(_){}});
const ytOn=f=>{yOn.add(f);if(!f.src){const i=f.dataset.yt;f.removeAttribute('loading');f.addEventListener('load',()=>kick(f,20));f.src='https://www.youtube-nocookie.com/embed/'+i+'?autoplay=1&mute=1&loop=1&playlist='+i+'&playsinline=1&rel=0&enablejsapi=1&origin='+encodeURIComponent(location.origin)}else{ySt.delete(f);kick(f,20)}};
if('IntersectionObserver' in window){const yo=new IntersectionObserver(es=>es.forEach(e=>{const f=e.target;if(e.isIntersecting)ytOn(f);else{yOn.delete(f);if(f.src)yt(f,'pauseVideo')}}),{threshold:.15});Y.forEach(f=>yo.observe(f))}else Y.forEach(ytOn);
const all=()=>V.forEach(go);document.addEventListener('visibilitychange',all);addEventListener('pageshow',all);
/* режим економії заряду забороняє автозапуск: тоді відео оживають від першого дотику чи гортання */
['touchend','click','keydown'].forEach(e=>addEventListener(e,all,{passive:true}));setInterval(all,1500);
})();
