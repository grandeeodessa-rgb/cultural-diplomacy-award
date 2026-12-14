/* Зоряне небо: мерехтливі зорі, Чумацький Шлях, падаючі зорі.
   <script src="…/assets/starsky.js" data-mode="page"></script>  — на весь фон сторінки
   data-mode="hero" data-target=".hero"                          — лише в шапці */
(function () {
  var me = document.currentScript;
  var mode = (me && me.dataset.mode) || "page";
  var sel = (me && me.dataset.target) || ".hero";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function sky(host, fixed) {
    var c = document.createElement("canvas");
    c.setAttribute("aria-hidden", "true");
    c.className = "starsky";
    c.style.cssText = (fixed ? "position:fixed;" : "position:absolute;") +
      "inset:0;width:100%;height:100%;pointer-events:none;z-index:" + (fixed ? "-1" : "0");
    host.insertBefore(c, host.firstChild);
    var x = c.getContext("2d"), W = 0, H = 0, stars = [], band = null, shoot = null, nextShoot = 0, t0 = performance.now();

    function rnd(a, b) { return a + Math.random() * (b - a); }
    function build() {
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      W = c.clientWidth; H = c.clientHeight;
      if (!W || !H) return;
      c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Чумацький Шлях — заздалегідь намальована смуга
      band = document.createElement("canvas"); band.width = c.width; band.height = c.height;
      var b = band.getContext("2d"); b.setTransform(dpr, 0, 0, dpr, 0, 0);
      b.save(); b.translate(W / 2, H / 2); b.rotate(-0.42);
      var L = Math.hypot(W, H);
      for (var i = 0; i < 90; i++) {
        var px = rnd(-L / 2, L / 2), py = rnd(-1, 1) * rnd(0, 1) * Math.min(H, 520) * 0.32, r = rnd(60, 190);
        var g = b.createRadialGradient(px, py, 0, px, py, r);
        var hue = Math.random() < 0.25 ? "212,175,95" : (Math.random() < 0.5 ? "120,140,255" : "170,120,220");
        g.addColorStop(0, "rgba(" + hue + ",0.05)"); g.addColorStop(1, "rgba(" + hue + ",0)");
        b.fillStyle = g; b.fillRect(px - r, py - r, 2 * r, 2 * r);
      }
      // густий пил зір у смузі
      for (i = 0; i < Math.round(L * 1.4); i++) {
        b.fillStyle = "rgba(255,255,255," + rnd(0.08, 0.4).toFixed(2) + ")";
        b.fillRect(rnd(-L / 2, L / 2), rnd(-1, 1) * rnd(0, 1) * rnd(0, 1) * Math.min(H, 520) * 0.4, 0.8, 0.8);
      }
      b.restore();
      // мерехтливі зорі
      var n = Math.min(1400, Math.round(W * H / 1400));
      stars = [];
      for (i = 0; i < n; i++) {
        var k = Math.random();
        stars.push({
          x: Math.random() * W, y: Math.random() * H,
          r: 0.3 + Math.pow(Math.random(), 4) * 1.9,
          a: rnd(0.35, 1), ph: rnd(0, 6.283), sp: rnd(0.4, 2.2),
          c: k < 0.1 ? "240,214,150" : k < 0.18 ? "180,200,255" : k < 0.21 ? "255,190,200" : "255,255,255"
        });
      }
    }
    function frame(now) {
      if (!W) { build(); if (!W) { if (!reduce) requestAnimationFrame(frame); return; } }
      var t = (now - t0) / 1000;
      x.clearRect(0, 0, W, H);
      if (band) x.drawImage(band, 0, 0, W, H);
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i], a = reduce ? s.a : s.a * (0.55 + 0.45 * Math.sin(s.ph + t * s.sp));
        x.fillStyle = "rgba(" + s.c + "," + a.toFixed(3) + ")";
        x.beginPath(); x.arc(s.x, s.y, s.r, 0, 6.283); x.fill();
        if (s.r > 1.45) { // промені яскравих зір
          var l = s.r * 5 * a;
          x.strokeStyle = "rgba(" + s.c + "," + (a * 0.45).toFixed(3) + ")"; x.lineWidth = 0.6;
          x.beginPath(); x.moveTo(s.x - l, s.y); x.lineTo(s.x + l, s.y); x.moveTo(s.x, s.y - l); x.lineTo(s.x, s.y + l); x.stroke();
        }
      }
      if (!reduce) {
        if (!shoot && t > nextShoot) {
          var ang = rnd(0.35, 0.75);
          shoot = { x: rnd(W * 0.1, W * 0.9), y: rnd(0, H * 0.4), vx: Math.cos(ang) * rnd(420, 700) * (Math.random() < 0.5 ? -1 : 1), vy: Math.sin(ang) * rnd(420, 700), life: 0, max: rnd(0.7, 1.2) };
          nextShoot = t + rnd(4, 9);
        }
        if (shoot) {
          shoot.life += 1 / 60;
          var p = shoot.life / shoot.max, hx = shoot.x + shoot.vx * shoot.life, hy = shoot.y + shoot.vy * shoot.life;
          var g = x.createLinearGradient(hx, hy, hx - shoot.vx * 0.18, hy - shoot.vy * 0.18);
          var al = Math.sin(Math.PI * Math.min(1, p));
          g.addColorStop(0, "rgba(255,244,214," + al + ")"); g.addColorStop(1, "rgba(255,244,214,0)");
          x.strokeStyle = g; x.lineWidth = 1.6; x.lineCap = "round";
          x.beginPath(); x.moveTo(hx, hy); x.lineTo(hx - shoot.vx * 0.18, hy - shoot.vy * 0.18); x.stroke();
          if (p >= 1) shoot = null;
        }
        requestAnimationFrame(frame);
      }
    }
    var rt; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { build(); if (reduce) frame(performance.now()); }, 150); });
    build(); requestAnimationFrame(frame);
  }

  function go() {
    if (mode === "page") sky(document.body, true);
    else document.querySelectorAll(sel).forEach(function (h) {
      if (getComputedStyle(h).position === "static") h.style.position = "relative";
      for (var i = 0; i < h.children.length; i++) { var ch = h.children[i]; if (getComputedStyle(ch).position === "static") { ch.style.position = "relative"; } if (!ch.style.zIndex) ch.style.zIndex = "1"; }
      sky(h, false);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
