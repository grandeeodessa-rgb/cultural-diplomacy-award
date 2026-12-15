/* «Жива коштовність»: орден у світлі софита.
   Розмітка: <div class="star" data-jewel> <img …> </div>
   data-jewel="sweep rays tilt view" — які ефекти ввімкнути (за замовчуванням усі).
   data-jewel-shape="circle" — форма відблиску (circle | none).
   Підключати ПЕРЕД stone-sparkle.js:  <script src="…/assets/jewel.js"></script>
   Анімації працюють завжди; поза екраном — на паузі. */
(function () {
  "use strict";

  var T = {
    uk: { view: "Роздивитися орден", hint: "Ведіть пальцем, щоб повернути орден до світла · двічі торкніться, щоб наблизити", close: "Закрити" },
    en: { view: "Examine the Order", hint: "Drag to turn the Order towards the light · double-tap to zoom", close: "Close" },
    de: { view: "Orden betrachten", hint: "Ziehen, um den Orden ins Licht zu drehen · Doppeltippen zum Vergrößern", close: "Schließen" },
    fr: { view: "Contempler l’Ordre", hint: "Faites glisser pour tourner l’Ordre vers la lumière · touchez deux fois pour agrandir", close: "Fermer" }
  };
  function L() { var l = (document.documentElement.lang || "uk").slice(0, 2); return T[l] || T.en; }

  var css =
        ".jw-stage{position:relative;will-change:transform}" +
    ".jw-stage>img{position:relative;z-index:1}" +
    ".jw-rays{position:absolute;inset:-34%;z-index:0;pointer-events:none}" +
    ".jw-rays i{position:absolute;inset:0;background-size:100% 100%;will-change:transform;animation:jw-spin 140s linear infinite}" +
    ".jw-rays i+i{animation-duration:220s;animation-direction:reverse}" +
    ".jw-gloss{position:absolute;inset:0;z-index:3;pointer-events:none;overflow:hidden;border-radius:var(--jr,50%)}" +
    ".jw-sweep{position:absolute;top:-25%;bottom:-25%;left:0;width:55%;opacity:0;" +
      "background:linear-gradient(100deg,rgba(255,250,235,0) 18%,rgba(255,244,215,.22) 38%,rgba(255,252,240,.62) 50%,rgba(255,244,215,.22) 62%,rgba(255,250,235,0) 82%);" +
      "transform:translateX(-140%) skewX(-12deg);animation:jw-sweep 7.5s cubic-bezier(.45,.05,.35,1) 1.2s infinite;will-change:transform,opacity}" +
    ".jw-sweep.b{width:16%;background:linear-gradient(100deg,rgba(255,255,255,0),rgba(255,255,255,.45) 50%,rgba(255,255,255,0));animation-delay:1.36s}" +
    ".jw-spec{position:absolute;left:-50%;top:-50%;width:200%;height:200%;will-change:transform;background:radial-gradient(circle at 50% 42%,rgba(255,250,232,.30) 0,rgba(255,248,228,.10) 12%,rgba(255,255,255,0) 26%,rgba(0,0,0,0) 34%,rgba(0,0,0,.22) 50%)}" +
    "@keyframes jw-spin{to{transform:rotate(360deg)}}" +
    "@keyframes jw-sweep{0%{transform:translateX(-140%) skewX(-12deg);opacity:0}3%{opacity:1}24%{opacity:1}28%{transform:translateX(260%) skewX(-12deg);opacity:0}100%{transform:translateX(260%) skewX(-12deg);opacity:0}}" +
    ".jw-off .jw-rays i,.jw-off .jw-sweep{animation-play-state:paused}" +
    ".jw-btn{position:relative;z-index:4;display:flex;align-items:center;gap:10px;margin:26px auto 0;padding:11px 22px 11px 16px;border-radius:999px;cursor:pointer;" +
      "font:600 .86rem/1.1 Montserrat,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;color:#f6e3b4;" +
      "background:linear-gradient(180deg,rgba(40,24,8,.55),rgba(12,8,4,.65));border:1px solid rgba(232,200,130,.55);box-shadow:0 0 0 4px rgba(212,175,95,.08),0 10px 30px rgba(0,0,0,.45);" +
      "-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);transition:background .3s,box-shadow .3s}" +
    ".jw-btn:hover{background:linear-gradient(180deg,rgba(80,52,16,.65),rgba(30,20,6,.7));box-shadow:0 0 0 4px rgba(212,175,95,.18),0 0 26px rgba(240,214,150,.35)}" +
    ".jw-btn svg{width:18px;height:18px;flex:none}" +
    /* перегляд */
    ".jw-view{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;transition:opacity .45s ease;touch-action:none;" +
      "background:radial-gradient(ellipse 70% 60% at 50% 46%,#3a0d17 0,#1c0710 45%,#07050b 100%)}" +
    ".jw-view.on{opacity:1}" +
    ".jw-view::before{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 34% 26% at 50% 8%,rgba(255,236,190,.16),rgba(255,236,190,0) 100%),repeating-linear-gradient(90deg,rgba(255,255,255,.012) 0 2px,rgba(0,0,0,.02) 2px 4px)}" +
    ".jw-view .jw-pan{position:relative;width:min(86vmin,760px);transition:transform .35s cubic-bezier(.2,.7,.2,1)}" +
    ".jw-view .jw-pan.drag{transition:none}" +
    ".jw-view .jw-stage>img{display:block;width:100%;height:auto;border-radius:50%;box-shadow:0 40px 120px rgba(0,0,0,.75),0 0 0 6px rgba(212,175,95,.5),0 0 90px rgba(240,214,150,.25);user-select:none;-webkit-user-drag:none}" +
    ".jw-x{position:absolute;top:max(14px,env(safe-area-inset-top));right:14px;z-index:5;width:46px;height:46px;border-radius:50%;cursor:pointer;color:#f6e3b4;font:400 26px/1 serif;background:rgba(0,0,0,.35);border:1px solid rgba(232,200,130,.5)}" +
    ".jw-cap{position:absolute;left:0;right:0;bottom:max(18px,env(safe-area-inset-bottom));padding:0 20px;text-align:center;z-index:5;pointer-events:none}" +
    ".jw-cap b{display:block;font:600 clamp(1.05rem,2.6vw,1.5rem)/1.25 'Cormorant Garamond',Georgia,serif;color:#f6e3b4;text-shadow:0 0 18px rgba(240,214,150,.35);hyphens:none}" +
    ".jw-cap small{display:block;margin-top:6px;font:500 .74rem/1.4 Montserrat,system-ui,sans-serif;color:rgba(246,227,180,.62);letter-spacing:.04em;hyphens:none}" +
    "html.jw-lock,html.jw-lock body{overflow:hidden}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  // промені малюються один раз у растр — далі лише обертання (дешево для телефона)
  var RAYS = null;
  function rays() {
    if (RAYS) return RAYS;
    RAYS = [];
    [[36, 0.11, 0.30, 0], [24, 0.04, 0.17, 7]].forEach(function (p) {
      var n = 512, c = document.createElement("canvas"); c.width = c.height = n;
      var x = c.getContext("2d"), r = n / 2;
      x.translate(r, r);
      for (var i = 0; i < p[0]; i++) {
        var a = (i / p[0]) * Math.PI * 2 + p[3] * Math.PI / 180, w = p[1];
        x.beginPath(); x.moveTo(0, 0);
        x.arc(0, 0, r, a - w / 2, a + w / 2); x.closePath();
        x.fillStyle = "rgba(255,228,160," + p[2] + ")"; x.fill();
      }
      x.globalCompositeOperation = "destination-in";
      var g = x.createRadialGradient(0, 0, 0, 0, 0, r);
      g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.45, "rgba(0,0,0,.85)"); g.addColorStop(0.7, "rgba(0,0,0,.35)"); g.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = g; x.fillRect(-r, -r, n, n);
      RAYS.push(c.toDataURL());
    });
    return RAYS;
  }

  var EYE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/><path d="M10.5 7.5v6M7.5 10.5h6"/></svg>';

  /* ---------- одна коштовність ---------- */
  function Jewel(host, opts) {
    var img = host.querySelector("img");
    if (!img) return null;
    var stage = document.createElement("div");
    stage.className = "jw-stage";
    img.parentNode.insertBefore(stage, img);
    stage.appendChild(img);
    if (opts.rays) { var r = document.createElement("span"); r.className = "jw-rays"; r.setAttribute("aria-hidden", "true"); var R = rays(); r.innerHTML = '<i style="background-image:url(' + R[0] + ')"></i><i style="background-image:url(' + R[1] + ')"></i>'; stage.insertBefore(r, img); }
    var gloss = document.createElement("span");
    gloss.className = "jw-gloss"; gloss.setAttribute("aria-hidden", "true");
    if (opts.shape === "none") gloss.style.setProperty("--jr", "0");
    gloss.innerHTML = (opts.tilt ? '<span class="jw-spec"></span>' : "") + (opts.sweep ? '<span class="jw-sweep"></span><span class="jw-sweep b"></span>' : "");
    stage.appendChild(gloss);
    var spec = gloss.querySelector(".jw-spec");

    var cx = 0, cy = 0, tx = 0, ty = 0, last = -1e9, run = false, visible = true, raf = 0, t0 = performance.now();
    function frame(t) {
      raf = 0;
      if (!run || !visible) return;
      if (t - last > 2600) { // тихе «дихання», коли ніхто не торкається
        var s = (t - t0) / 1000;
        tx = Math.sin(s * 0.42) * 6; ty = Math.sin(s * 0.31 + 1) * 4;
      }
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      stage.style.transform = "perspective(1000px) rotateX(" + cy.toFixed(2) + "deg) rotateY(" + cx.toFixed(2) + "deg)";
      if (spec) spec.style.transform = "translate(" + (-cx * 1.6).toFixed(2) + "%," + (cy * 1.6).toFixed(2) + "%)";
      raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf && run && visible) raf = requestAnimationFrame(frame); }
    var api = {
      host: host, stage: stage, img: img,
      aim: function (x, y) { tx = Math.max(-16, Math.min(16, x)); ty = Math.max(-16, Math.min(16, y)); last = performance.now(); kick(); },
      start: function () { run = !!opts.tilt; kick(); },
      setVisible: function (v) { visible = v; host.classList.toggle("jw-off", !v); kick(); }
    };
    return api;
  }

  /* ---------- джерела руху: курсор, палець, гіроскоп ---------- */
  var jewels = [];
  var gyroOn = false;
  function bindInputs(j, area) {
    area.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      var r = j.stage.getBoundingClientRect();
      var dx = (e.clientX - (r.left + r.width / 2)) / Math.max(r.width, 300);
      var dy = (e.clientY - (r.top + r.height / 2)) / Math.max(r.height, 300);
      j.aim(dx * 22, -dy * 22);
    }, { passive: true });
    var sx = 0, sy = 0, dragging = false;
    j.stage.addEventListener("touchstart", function (e) { var t = e.touches[0]; sx = t.clientX; sy = t.clientY; dragging = true; askGyro(); }, { passive: true });
    j.stage.addEventListener("touchmove", function (e) {
      if (!dragging) return; var t = e.touches[0];
      j.aim((t.clientX - sx) / 6, -(t.clientY - sy) / 6);
    }, { passive: true });
    j.stage.addEventListener("touchend", function () { dragging = false; }, { passive: true });
  }
  function onOrient(e) {
    if (e.gamma == null) return;
    var g = e.gamma, b = e.beta - 45; // телефон тримають під ~45°
    jewels.forEach(function (j) { if (j.inView !== false) j.aim(g * 0.5, -b * 0.35); });
  }
  function askGyro() {
    if (gyroOn || !window.DeviceOrientationEvent) return;
    var D = window.DeviceOrientationEvent;
    if (typeof D.requestPermission === "function") {
      D.requestPermission().then(function (s) { if (s === "granted") { gyroOn = true; window.addEventListener("deviceorientation", onOrient); } }).catch(function () {});
    } else { gyroOn = true; window.addEventListener("deviceorientation", onOrient); }
  }

  /* ---------- повноекранний перегляд ---------- */
  function openView(src, alt, title) {
    var t = L();
    var v = document.createElement("div");
    v.className = "jw-view"; v.setAttribute("role", "dialog"); v.setAttribute("aria-modal", "true"); v.setAttribute("aria-label", title || alt || "");
    v.innerHTML = '<button class="jw-x" type="button" aria-label="' + t.close + '">×</button>' +
      '<div class="jw-pan"><div data-jewel="sweep rays tilt"><img src="' + src + '" alt=""></div></div>' +
      '<div class="jw-cap"><b></b><small></small></div>';
    v.querySelector(".jw-cap b").textContent = title || "";
    v.querySelector(".jw-cap small").textContent = t.hint;
    document.body.appendChild(v);
    document.documentElement.classList.add("jw-lock");
    var host = v.querySelector("[data-jewel]");
    var j = Jewel(host, { sweep: true, rays: true, tilt: true, shape: "circle" });
    j.inView = true; j.start();
    var pan = v.querySelector(".jw-pan");
    var z = 1, px = 0, py = 0;
    function apply() { pan.style.transform = "translate(" + px + "px," + py + "px) scale(" + z + ")"; }
    function zoomTo(nz) { z = Math.max(1, Math.min(4, nz)); if (z === 1) { px = py = 0; } apply(); }
    requestAnimationFrame(function () { v.classList.add("on"); });

    // перетягування: при z=1 — повертає орден, при наближенні — зсуває
    var pts = {}, start = null;
    v.addEventListener("pointerdown", function (e) {
      if (e.target.closest(".jw-x")) return;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (ids.length === 2) { var a = pts[ids[0]], b = pts[ids[1]]; start = { d: Math.hypot(a.x - b.x, a.y - b.y), z: z }; }
      else start = { x: e.clientX, y: e.clientY, px: px, py: py };
      pan.classList.add("drag");
      try { v.setPointerCapture(e.pointerId); } catch (er) {}
    });
    v.addEventListener("pointermove", function (e) {
      if (!pts[e.pointerId]) {
        if (e.pointerType !== "touch" && z === 1) { j.aim((e.clientX / innerWidth - 0.5) * 30, -(e.clientY / innerHeight - 0.5) * 30); }
        return;
      }
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (ids.length === 2 && start && start.d) { var a = pts[ids[0]], b = pts[ids[1]]; zoomTo(start.z * Math.hypot(a.x - b.x, a.y - b.y) / start.d); return; }
      if (!start || start.d) return;
      if (z > 1) { px = start.px + (e.clientX - start.x); py = start.py + (e.clientY - start.y); apply(); }
      else j.aim((e.clientX - start.x) / 6, -(e.clientY - start.y) / 6);
    });
    function up(e) { delete pts[e.pointerId]; if (!Object.keys(pts).length) { start = null; pan.classList.remove("drag"); } }
    v.addEventListener("pointerup", up); v.addEventListener("pointercancel", up);
    var lastTap = 0;
    v.addEventListener("click", function (e) {
      if (e.target.closest(".jw-x")) { close(); return; }
      var now = Date.now();
      if (now - lastTap < 320) { zoomTo(z > 1 ? 1 : 2.4); lastTap = 0; } else lastTap = now;
    });
    v.addEventListener("wheel", function (e) { e.preventDefault(); zoomTo(z * (e.deltaY < 0 ? 1.15 : 0.87)); }, { passive: false });
    function key(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", key);
    function close() {
      document.removeEventListener("keydown", key);
      v.classList.remove("on");
      document.documentElement.classList.remove("jw-lock");
      setTimeout(function () { v.remove(); }, 450);
    }
    v.querySelector(".jw-x").focus({ preventScroll: true });
  }

  /* ---------- запуск ---------- */
  function init() {
    var io = window.IntersectionObserver ? new IntersectionObserver(function (es) {
      es.forEach(function (e) { var j = e.target.__jw; if (j) { j.inView = e.isIntersecting; j.setVisible(e.isIntersecting); } });
    }, { rootMargin: "80px" }) : null;
    [].forEach.call(document.querySelectorAll("[data-jewel]"), function (host) {
      if (host.__jw) return;
      var f = (host.getAttribute("data-jewel") || "sweep rays tilt view").split(/\s+/);
      var has = function (k) { return f.indexOf(k) >= 0; };
      var j = Jewel(host, { sweep: has("sweep"), rays: has("rays"), tilt: has("tilt"), shape: host.getAttribute("data-jewel-shape") || "circle" });
      if (!j) return;
      host.__jw = j; jewels.push(j);
      if (has("tilt")) { bindInputs(j, host.closest("section") || document.body); }
      if (has("view")) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "jw-btn";
        var label = function () { b.innerHTML = EYE + "<span>" + L().view + "</span>"; };
        label();
        new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
        b.addEventListener("click", function () {
          askGyro();
          var h1 = document.querySelector("h1");
          openView(j.img.currentSrc || j.img.src, j.img.alt, (h1 ? h1.innerText : j.img.alt).replace(/\s+/g, " ").trim());
        });
        host.appendChild(b);
      }
      j.start();
      if (io) io.observe(host);
    });
    window.addEventListener("touchend", askGyro, { once: true, passive: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
