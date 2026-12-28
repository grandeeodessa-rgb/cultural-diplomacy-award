/* Мерцание камней на Орденах и логотипе.
   Координаты камней — в процентах от исходного изображения: [x, y, радиус, цвет?]
   цвет: "w" — бриллиант (по умолчанию), "r" — рубин, "g" — тёплое золотое сияние. */
(function () {
  "use strict";
  var STONES = {
    "logo.png": [[49.0,4.8,1.3],[66.6,9.6,1.3],[80.4,23.6,1.3],[85.4,43.0,1.3],[80.8,63.2,1.3],[68.2,77.8,1.3],[50.3,83.8,1.3],[32.5,78.9,1.3],[19.6,64.6,1.3],[14.3,45.0,1.3],[18.2,25.2,1.3],[31.1,10.4,1.3]],
    "logo-premii.png": [[49.0,4.8,1.3],[66.6,9.6,1.3],[80.4,23.6,1.3],[85.4,43.0,1.3],[80.8,63.2,1.3],[68.2,77.8,1.3],[50.3,83.8,1.3],[32.5,78.9,1.3],[19.6,64.6,1.3],[14.3,45.0,1.3],[18.2,25.2,1.3],[31.1,10.4,1.3]],
    "laureates/ivan-marchuk/emblem.jpg": [[49.2,19.7,1],[62.3,22.9,1],[72.5,32.3,1],[76.2,45.3,1],[72.9,58.9,1],[63.5,68.6,1],[50.3,72.6,1],[37.1,69.4,1],[27.5,59.8,1],[23.5,46.6,1],[26.4,33.4,1],[36.0,23.5,1]],
    "order-credo/star.jpg": [[46.3,33.3,1.1],[57.7,38.3,1.1],[31.6,42.8,1.1],[35.8,43.7,1.1],[43.9,48.4,1.1],[56.9,49.6,1.1],[45.7,53.1,1.1],[62.7,53,1.1],[67.1,56.2,1.1],[43.7,60.1,1.1],[60.5,63.6,1.1],[36.9,62.7,1.3,"r"]],
    "order-credo/knyha/img/order-photo.jpg": [[46.3,33.3,1.1],[57.7,38.3,1.1],[31.6,42.8,1.1],[35.8,43.7,1.1],[43.9,48.4,1.1],[56.9,49.6,1.1],[45.7,53.1,1.1],[62.7,53,1.1],[67.1,56.2,1.1],[43.7,60.1,1.1],[60.5,63.6,1.1],[36.9,62.7,1.3,"r"]],
    "order-credo/knyha/img/order-star.webp": [[46.3,31.8,1.17],[58.4,37.3,1.17],[30.6,42.2,1.17],[35.1,43.2,1.17],[43.7,48.3,1.17],[57.5,49.7,1.17],[45.6,53.5,1.17],[63.7,53.4,1.17],[68.3,56.9,1.17],[43.5,61.2,1.17],[61.3,65,1.17],[36.3,64,1.38,"r"]],
    "velich-zhinky-ukrainy/medal.jpg": [[50,26,2.4,"g"]],
    "order-hippocrates/order-square.jpg": [[42,20.9,1.3],[81.8,39.8,1.3],[18.4,49.1,1.3],[62,72.4,1.3]],
    "grandy-odesy/order-square.jpg": [[48,29.8,1.6]],
    "order-hippocrates/order.jpg": [[43.5,19.8,1.3],[77,38,1.3],[23.3,47.3,1.3],[60.5,69,1.3]],
    "grandy-odesy/order.jpg": [[48,30.5,1.6],[49.5,7.5,1.1,"g"],[93,54.5,1.1,"g"],[46,96,1.1,"g"]],
    "cultural-diplomat/medal.png": [[29.5,18.3,1.2,"g"],[50,1.5,1.2,"g"],[70.5,18.3,1.1,"g"],[13.8,53.6,1.1,"g"],[86.2,53.6,1.1,"g"],[50,93.7,1.2,"g"]],
    "knyha/img/badge.webp": [[29.5,18.3,1.2,"g"],[50,1.5,1.2,"g"],[70.5,18.3,1.1,"g"],[13.8,53.6,1.1,"g"],[86.2,53.6,1.1,"g"],[50,93.7,1.2,"g"]],
    "media/cultural-diplomat-badge.png": [[29.5,18.3,1.2,"g"],[50,1.5,1.2,"g"],[70.5,18.3,1.1,"g"],[13.8,53.6,1.1,"g"],[86.2,53.6,1.1,"g"],[50,93.7,1.2,"g"]],
    "order-golden-star/knyha/img/order-photo.jpg": [[50,22.8,1.1],[49.9,75.7,1.1]],
    "order-golden-star/knyha/img/order-star.webp": [[50,13.3,1.3],[50,86,1.3],[50,1.6,1,"g"],[98,50,1,"g"],[2,50,1,"g"]],
    "velich-zhinky-ukrainy/orden-knyha/img/order-star.webp": [[50,27,2.1],[49.5,3,1.1],[93.5,47,1.1],[6,46,1.1],[50,95,1.1]],
    "velich-zhinky-ukrainy/knyha/img/medal.jpg": [[50,26,2.4,"g"]],
    "laureates/oleh-pinchuk/credo-star.jpg": [[46.3,33.3,1.1],[57.7,38.3,1.1],[31.6,42.8,1.1],[35.8,43.7,1.1],[43.9,48.4,1.1],[56.9,49.6,1.1],[45.7,53.1,1.1],[62.7,53,1.1],[67.1,56.2,1.1],[43.7,60.1,1.1],[60.5,63.6,1.1],[36.9,62.7,1.3,"r"]],
    "laureates/oleh-pinchuk/order-full.jpg": [[50,23,1.1],[50,76,1.1]],
    "order-nine-muses/order-square.jpg": [[49,9.1,1.8],[75.4,18.4,1.8],[89.6,42.8,1.8],[84.1,69.8,1.8],[64.2,87.6,1.8],[35.8,87.6,1.8],[15.2,69.8,1.8],[10.6,42.8,1.8],[24.1,19.3,1.8],[49.6,49.3,1.2,"g"]]
  };
  // найменший розмір зображення (px), з якого камені мерехтять: дрібні копії знака лишаються спокійними
  var MIN = { "knyha/img/badge.webp": 90, "laureates/oleh-pinchuk/credo-star.jpg": 90, "order-golden-star/knyha/img/order-star.webp": 80, "velich-zhinky-ukrainy/orden-knyha/img/order-star.webp": 80, "order-credo/star.jpg": 90, "order-credo/knyha/img/order-photo.jpg": 90, "order-credo/knyha/img/order-star.webp": 96 };
  if (false) return;

  var css =
    ".ss-ov{position:absolute;pointer-events:none;overflow:hidden;z-index:2}" +
    ".ss{position:absolute;transform:translate(-50%,-50%) scale(0);opacity:0;animation:ss-flash var(--d) ease-in-out var(--l) infinite;will-change:transform,opacity}" +
    ".ss-ov.ss-off{visibility:hidden}.ss-ov.ss-off .ss{animation-play-state:paused;animation-name:none}" +
    ".ss::before,.ss::after{content:'';position:absolute;left:50%;top:50%;border-radius:50%;transform:translate(-50%,-50%)}" +
    ".ss::before{width:100%;height:9%;background:linear-gradient(90deg,transparent,var(--c),#fff,var(--c),transparent);box-shadow:0 0 0 0 transparent}" +
    ".ss::after{width:9%;height:100%;background:linear-gradient(180deg,transparent,var(--c),#fff,var(--c),transparent)}" +
    ".ss i{position:absolute;left:50%;top:50%;width:52%;height:52%;border-radius:50%;transform:translate(-50%,-50%);background:radial-gradient(circle,#fff 0,#fff 14%,var(--c) 30%,rgba(255,255,255,.18) 50%,transparent 72%)}" +
    ".ss b{position:absolute;left:50%;top:50%;width:62%;height:62%;transform:translate(-50%,-50%) rotate(45deg);background:linear-gradient(90deg,transparent,var(--c),transparent) center/100% 5% no-repeat,linear-gradient(180deg,transparent,var(--c),transparent) center/5% 100% no-repeat;opacity:.75}" +
    "@keyframes ss-flash{0%,62%,100%{opacity:0;transform:translate(-50%,-50%) scale(.15) rotate(0deg)}" +
    "70%{opacity:.55;transform:translate(-50%,-50%) scale(.55) rotate(10deg)}" +
    "76%{opacity:1;transform:translate(-50%,-50%) scale(1) rotate(22deg)}" +
    "82%{opacity:.8;transform:translate(-50%,-50%) scale(.7) rotate(34deg)}" +
    "90%{opacity:0;transform:translate(-50%,-50%) scale(.2) rotate(45deg)}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var COL = { w: "rgba(220,235,255,.95)", r: "rgba(255,40,90,.95)", g: "rgba(255,226,150,.95)" };

  function keyOf1(src) {
    src = (src || "").split("?")[0].split("#")[0];
    for (var k in STONES) {
      if (src === k || src.slice(-(k.length + 1)) === "/" + k) return k;
    }
    return null;
  }
  // спершу атрибут src, потім повна адреса (для відносних шляхів на зразок "star.jpg" чи "img/…")
  function keyOf(img) { return keyOf1(img.getAttribute("src")) || keyOf1(img.src); }

  function parsePos(v, free) {
    v = (v || "50%").trim();
    if (v.slice(-1) === "%") return free * parseFloat(v) / 100;
    if (v === "left" || v === "top") return 0;
    if (v === "right" || v === "bottom") return free;
    if (v === "center") return free / 2;
    return parseFloat(v) || 0;
  }

  function layout(img, ov, k) {
    var w = img.clientWidth, h = img.clientHeight;
    var nw = img.naturalWidth, nh = img.naturalHeight;
    if (!w || !h || !nw || !nh || Math.min(w, h) < (MIN[k] || 40)) { ov.style.display = "none"; return; }
    ov.style.display = "";
    var cs = getComputedStyle(img), fit = cs.objectFit, cw = w, ch = h;
    if (fit === "contain" || fit === "cover" || fit === "scale-down") {
      var s = fit === "cover" ? Math.max(w / nw, h / nh) : Math.min(w / nw, h / nh);
      if (fit === "scale-down") s = Math.min(s, 1);
      cw = nw * s; ch = nh * s;
    } else if (fit === "none") { cw = nw; ch = nh; }
    var pos = (cs.objectPosition || "50% 50%").split(/\s+/);
    var ox = parsePos(pos[0], w - cw), oy = parsePos(pos[1] || "50%", h - ch);
    ov.style.left = (img.offsetLeft + img.clientLeft) + "px";
    ov.style.top = (img.offsetTop + img.clientTop) + "px";
    ov.style.width = w + "px"; ov.style.height = h + "px";
    ov.style.borderRadius = cs.borderRadius;
    var kids = ov.children;
    STONES[k].forEach(function (p, i) {
      var el = kids[i]; if (!el) return;
      var size = Math.max(10, cw * p[2] / 100 * 6.5);
      el.style.left = (ox + cw * p[0] / 100) + "px";
      el.style.top = (oy + ch * p[1] / 100) + "px";
      el.style.width = el.style.height = size + "px";
    });
  }

  // поза екраном камені не малюються (економія кадрів на телефоні)
  var IO = window.IntersectionObserver ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target.classList.toggle("ss-off", !e.isIntersecting); });
  }, { rootMargin: "120px" }) : null;

  function attach(img) {
    if (img.__ss) return;
    var k = keyOf(img);
    if (!k) return;
    img.__ss = 1;
    var parent = img.parentNode;
    if (getComputedStyle(parent).position === "static") parent.style.position = "relative";
    var ov = document.createElement("span");
    ov.className = "ss-ov"; ov.setAttribute("aria-hidden", "true");
    STONES[k].forEach(function (p) {
      var s = document.createElement("span");
      s.className = "ss";
      s.style.setProperty("--c", COL[p[3] || "w"]);
      s.style.setProperty("--d", (2.6 + Math.random() * 3.4).toFixed(2) + "s");
      s.style.setProperty("--l", (-Math.random() * 6).toFixed(2) + "s");
      s.innerHTML = "<b></b><i></i>";
      ov.appendChild(s);
    });
    img.insertAdjacentElement("afterend", ov);
    if (IO) IO.observe(ov); else ov.__vis = true;
    var go = function () { layout(img, ov, k); };
    if (img.complete) go(); else img.addEventListener("load", go);
    if (window.ResizeObserver) new ResizeObserver(go).observe(img);
    window.addEventListener("resize", go);
  }

  function scan(root) {
    if (root.tagName === "IMG") attach(root);
    if (root.querySelectorAll) [].forEach.call(root.querySelectorAll("img"), attach);
  }
  function start() {
    scan(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === "attributes") { if (m.target.tagName === "IMG") attach(m.target); return; }
        [].forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1) scan(n); });
      });
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
