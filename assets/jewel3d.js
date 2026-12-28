/* Об'ємний Орден для всіх нагородних сайтів: рельєф, товщина металу, живе світло, мерехтіння каменів.
   Розмітка:  <div data-jewel3d="3d/"><img …></div>   — тека 3d/ з order.json і картами (їх робить tools/3d/).
   Не вдалося (немає WebGL2, немає файлів) — лишається звичайна картинка з усіма її ефектами.
   Усі знаки сторінки малює один спільний WebGL-контекст, тому їх може бути скільки завгодно.
   Дрібні знаки (до 200 px) беруть полегшені карти з 3d/s/. Поза екраном — пауза.
   Орден сам повертається з боку на бік; пальцем або мишею його можна повернути в межах лиця: зворот не показується ніде.
   jewel3d.scan(root) — підхопити розмітку, додану пізніше. */
(function () {
"use strict";
if (window.jewel3d) return;
var V = ((document.currentScript && document.currentScript.src) || "").split("?")[1] || "";
var DIST = "3.2", HALF = ".6"; // відстань камери; пів ширини кадру в частках ширини знака

var COMMON = "#version 300 es\nprecision highp float;uniform mat3 uR;uniform vec2 uCen;uniform vec4 uDim;uniform float uAsp;\n" + // uDim: h/w, ширина карти, товщина, висота борту
"vec4 cam(vec3 p,float n){float d=" + DIST + ";return vec4(p.x*d/" + HALF + ",p.y*d/" + HALF + "*uAsp,(-p.z-n)*1.2*d,d-p.z);}\n" +
"vec3 pos(vec2 q,float z){return uR*vec3(q.x-uCen.x,(uCen.y-q.y)*uDim.x,z/uDim.y);}\n";
var VS = COMMON + "in vec3 q;uniform sampler2D uH;uniform float uShell,uN;out vec2 v;out vec3 P;out float k;out float wl;out float zz;" +
"void main(){v=q.xy;wl=q.z;float z;if(uShell>.5){k=float(gl_InstanceID)/(uN-1.);z=mix(-uDim.z,uDim.w,k);}else{k=1.;z=textureLod(uH,q.xy,0.).b*63.75+1.;if(q.z>2.5)z=-uDim.z;}" +
"zz=z;P=pos(q.xy,z);gl_Position=cam(P,0.);}";
var FS = "#version 300 es\nprecision highp float;in vec2 v;in vec3 P;in float k;in float wl;in float zz;uniform sampler2D uC,uM,uH;uniform mat3 uR;uniform vec2 uCen;uniform vec4 uDim;uniform float uShell,uT;uniform vec3 uEdge,uBack;out vec4 o;\n" +
"float env(vec3 r){float s=.5+.5*r.y;return .25+.55*s+.9*smoothstep(.10,.0,abs(r.x*.8+r.y*.35-.32))+.6*smoothstep(.16,.0,abs(r.x*.9-r.y*.3+.55))+.35*smoothstep(.3,.0,abs(r.y-.75));}\n" +
"float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}\n" +
"void main(){if(v.x<0.||v.y<0.||v.x>1.||v.y>1.)discard;vec4 hm=texture(uH,v);float a=hm.g;a=clamp((a-.5)/max(fwidth(a),.02)+.5,0.,1.);if((a<.04&&wl<.5)||(uShell>.5&&zz>1.6&&hm.b*63.75<zz-.5))discard;" +
"vec3 c=texture(uC,v).rgb,n=texture(uM,v).rgb*2.-1.;vec3 V=normalize(vec3(0,0," + DIST + ")-P);" +
"if(uShell>.5){" +
 // зворот — гладкий метал
 "if(!gl_FrontFacing&&k<.01){vec3 N=normalize(uR*vec3((v-uCen)*vec2(.55,-.55),-1.));float e=env(reflect(-V,N));o=vec4(min(uBack*(.42+.72*e),1.),a);}" +
 "else{vec3 e3=uEdge*(.28+.42*k)+c*.12;float s=pow(max(0.,sin(k*9.42)),2.)*.07;o=vec4(e3+s*vec3(1.,.85,.5),a);}" +
 "return;}" +
"if(wl>.5){vec2 d=normalize((v-uCen)*vec2(1.,-uDim.x));vec3 W=normalize(uR*vec3(d,.25));o=vec4(min(uEdge*(.34+.62*env(reflect(-V,W)))+.10*max(0.,W.y),1.),1.);return;}" + // бік диска
"vec3 N=normalize(uR*normalize(n)),L=normalize(vec3(-.35,.55,.8)),H=normalize(L+V);" +
"float mx=max(c.r,max(c.g,c.b)),e=env(reflect(-V,N)),e0=env(vec3(0,0,1));" +
"float lit=.62+.38*clamp(dot(N,L)*1.15,0.,1.3);" +
"vec3 metal=c*(lit*.92+.42*(e-e0*.6))+c*c*.35*max(0.,e-1.);" +
"metal+=pow(max(dot(N,H),0.),60.)*vec3(1.,.93,.75)*.5*smoothstep(.15,.5,mx);" +
"vec3 en=c*(lit+.06)+vec3(.42)*smoothstep(1.05,1.6,env(reflect(-V,normalize(uR*vec3(n.xy*.35,1.)))));" +
"vec2 f=floor(v*uDim.y/3.5);vec3 Ns=normalize(uR*normalize(vec3(n.xy*.6+vec2(hash(f),hash(f+9.))*.9-.45,1.)));" +
"vec3 st=c*(.7+.45*env(reflect(-V,Ns)))+vec3(1.)*pow(max(dot(Ns,H),0.),24.)*.7;" +
"float w1=smoothstep(.72,.95,hm.r),w2=smoothstep(.3,.45,hm.r)*(1.-smoothstep(.55,.7,hm.r));" +
"o=vec4(min(mix(mix(metal,en,w1),st,w2),1.),a);}";
var SV = COMMON + "in vec3 s;in vec3 f;uniform sampler2D uH;uniform float uT,uPx;out float b;out float r;" +
"void main(){float z=textureLod(uH,s.xy,0.).b*63.75+3.;vec3 p=pos(s.xy,z),n=uR*vec3(0,0,1);float t=fract(uT/f.x+f.y);b=pow(max(0.,1.-abs(t-.5)*5.),1.5)*smoothstep(.05,.4,n.z);r=f.z;" +
"gl_Position=cam(p,.03);gl_PointSize=uPx*s.z*(.35+.65*b);}";
var SF = "#version 300 es\nprecision highp float;in float b;in float r;out vec4 o;void main(){vec2 p=abs(gl_PointCoord*2.-1.);float l=length(p);" +
"float s=.035/(p.x*p.y*14.+.035)*smoothstep(1.,.1,l)+.9*exp(-l*l*50.);s*=b;vec3 c=r>1.5?vec3(1.,.86,.5):r>.5?mix(vec3(1.,.12,.38),vec3(1.),exp(-l*l*40.)):vec3(1.,.98,.92);o=vec4(c*s,s);}";

var css = document.createElement("style");
css.textContent = ".j3d{position:absolute;pointer-events:none;z-index:3;max-width:none}" +
 ".j3d-on{animation:none!important;transform:none!important;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;cursor:grab}" +
 ".j3d-on>img{visibility:hidden}.j3d-on>.jw-gloss,.j3d-on>.ss-ov,.j3d-on>.fx,.j3d-on>.flame,.j3d-on>.gem,.j3d-on>.spk,.j3d-on>.sp,.j3d-host .twk{display:none!important}";
document.head.appendChild(css);

var GL = null, dead = false, lost = 0, items = [], raf = 0, q = 1, slow = 0, seen = 0, prev = 0, maps = {};

function program(g, v, f) {
  var p = g.createProgram(), u = {};
  [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]].forEach(function (x) {
    var s = g.createShader(x[0]); g.shaderSource(s, x[1]); g.compileShader(s);
    if (!g.getShaderParameter(s, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(s) || "shader");
    g.attachShader(p, s);
  });
  g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(p) || "link");
  return { p: p, u: function (k) { return k in u ? u[k] : (u[k] = g.getUniformLocation(p, k)); }, a: function (k) { return g.getAttribLocation(p, k); } };
}
function vao(g, data, at, idx) {
  var o = g.createVertexArray(), st = 0, of = 0; g.bindVertexArray(o);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array(data), g.STATIC_DRAW);
  at.forEach(function (a) { st += a[1] * 4; });
  at.forEach(function (a) { if (a[0] >= 0) { g.enableVertexAttribArray(a[0]); g.vertexAttribPointer(a[0], a[1], g.FLOAT, false, st, of); } of += a[1] * 4; });
  if (idx) { g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ELEMENT_ARRAY_BUFFER, new Uint32Array(idx), g.STATIC_DRAW); }
  g.bindVertexArray(null); return o;
}
/* сітка кільцями від центра: борт диска (cfg.rings, пікселі знака) виходить рівним, без зубців */
function grid(g, loc, cfg, small) {
  var W = cfg.size[0], H = cfg.size[1], cx = cfg.center[0] * W, cy = cfg.center[1] * H, S = small ? 120 : 360, step = small ? 11 : 3.8;
  var far = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)), rs = [], cut = (cfg.rings || []).slice().sort(function (a, b) { return a - b; }), i, j;
  for (var r = .01; r < far + step; r += step) if (!cut.some(function (c) { return Math.abs(c - r) < step * .8; })) rs.push([r, 0]);
  cut.forEach(function (c) { rs.push([c - 2.2, 0], [c - 2.2, 1], [c + 1, 1], [c + 1, 0]); });
  if (cfg.side) rs.push([cfg.side, 0], [cfg.side, 1], [cfg.side, 3], [cfg.side, 0]); // гладкий бік круглої медалі до самого звороту
  rs = rs.map(function (x, n) { return [x[0], x[1], n]; }).sort(function (a, b) { return a[0] - b[0] || a[2] - b[2]; });
  var vt = [], ix = [];
  rs.forEach(function (x) { for (i = 0; i <= S; i++) { var t = i / S * 6.2831853; vt.push((cx + x[0] * Math.cos(t)) / W, (cy + x[0] * Math.sin(t)) / H, x[1]); } });
  for (j = 0; j < rs.length - 1; j++) for (i = 0; i < S; i++) { var a = j * (S + 1) + i, b = a + S + 1; ix.push(a, b, a + 1, a + 1, b, b + 1); }
  return { o: vao(g, vt, [[loc, 3]], ix), n: ix.length };
}
function boot() {
  if (GL) return GL;
  if (dead) throw Error("webgl");
  var cv = document.createElement("canvas"); cv.width = cv.height = 16;
  var g = cv.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true });
  if (!g) { dead = true; throw Error("webgl2"); }
  try {
    var A = program(g, VS, FS), S = program(g, SV, SF), l = A.a("q");
    GL = { g: g, cv: cv, A: A, S: S, quad: vao(g, [0, 0, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0], [[l, 3]]) };
  } catch (e) { dead = true; throw e; }
  cv.addEventListener("webglcontextlost", function () { // повертаємо картинки; за секунду пробуємо ще раз
    var hosts = items.map(function (i) { return i.host; });
    items.slice().forEach(drop); GL = null; maps = {};
    if (++lost < 4) setTimeout(function () { hosts.forEach(function (h) { h.__j3d = 0; if (h.isConnected) watch(h); }); }, 1000);
  });
  return GL;
}
function get(url) { return fetch(url + (V ? "?" + V : "")).then(function (r) { if (!r.ok) throw Error(url); return r; }); }
function bitmap(url) { return get(url).then(function (r) { return r.blob(); }).then(function (b) { return createImageBitmap(b, { premultiplyAlpha: "none", colorSpaceConversion: "none" }); }); }
function loadSet(dir, small) {
  var key = dir + (small ? "s/" : "");
  return maps[key] || (maps[key] = Promise.all([get(dir + "order.json").then(function (r) { return r.json(); })].concat(["c", "n", "h"].map(function (n) { return bitmap(key + n + ".webp"); }))).then(function (r) {
    var X = boot(), g = X.g, cfg = r[0];
    var tex = r.slice(1).map(function (b) {
      var t = g.createTexture(); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, t);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, b); g.generateMipmap(g.TEXTURE_2D);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
      return t;
    });
    var st = [];
    (cfg.stones || []).forEach(function (s) { st.push(s[0], s[1], s[2], s[3], s[4], s[5] === "r" ? 1 : s[5] === "g" ? 2 : 0); });
    return { cfg: cfg, tex: tex, mesh: grid(g, X.A.a("q"), cfg, small), n: st.length / 6, pts: st.length ? vao(g, st, [[X.S.a("s"), 3], [X.S.a("f"), 3]]) : null };
  }));
}

/* ---------- один знак ---------- */
function make(host) {
  var img = host.querySelector("img"); if (!img) return;
  var box = img.closest(".jw-stage") || (img.parentNode === host ? host : img.parentNode);
  var small = Math.max(img.offsetWidth, img.offsetHeight) < 200;
  var dir = host.getAttribute("data-jewel3d");
  loadSet(dir, small).then(function (set) {
    if (!host.isConnected) { host.__j3d = 0; return; }
    var cv = document.createElement("canvas"); cv.className = "j3d"; cv.setAttribute("aria-hidden", "true");
    var it = { host: host, box: box, img: img, cv: cv, c: cv.getContext("2d"), set: set, small: small, vis: false, off: 0, vel: 0, mix: 1, moved: 0, ph: small ? items.length * 1.1 : 0, amp: +host.getAttribute("data-jewel3d-amp") || .85, fit: +host.getAttribute("data-jewel3d-fit") || 1, sp: +host.getAttribute("data-jewel3d-speed") || 1 };
    if (getComputedStyle(box).position === "static") box.style.position = "relative";
    var free = host.getAttribute("data-jewel3d-touch") === "off"; // знак у стрічці, яку гортають пальцем: лише крутиться сам
    if (!free) box.style.touchAction = "pan-y"; img.draggable = false;
    box.appendChild(cv);
    it.place = function () { // знак вписано в місце картинки, навколо — запас на поворот
      var w = img.offsetWidth, h = img.offsetHeight, s = set.cfg.size; if (!w || !h) return;
      var k = Math.min(w / s[0], h / s[1]) * it.fit, W = s[0] * k, H = s[1] * k, cw = W * 1.2, ch = H + W * .2;
      it.w = cw; it.h = ch;
      cv.style.width = cw + "px"; cv.style.height = ch + "px";
      cv.style.left = img.offsetLeft + (w - W) / 2 + W * set.cfg.center[0] - cw / 2 + "px";
      cv.style.top = img.offsetTop + (h - H) / 2 + H * set.cfg.center[1] - ch / 2 + "px";
    };
    it.place(); if (window.ResizeObserver) { it.ro = new ResizeObserver(it.place); it.ro.observe(img); }
    it.down = function (e) { if (e.button) return; act = it; it.x = e.clientX; it.moved = 0; it.vel = 0; };
    it.click = function (e) { if (it.moved > 7) { e.stopImmediatePropagation(); e.preventDefault(); it.moved = 0; } };
    it.nodrag = function (e) { e.preventDefault(); };
    if (!free) box.addEventListener("pointerdown", it.down); box.addEventListener("click", it.click, true); box.addEventListener("dragstart", it.nodrag);
    draw(it, performance.now() / 1000);
    if (GL.g.getError()) throw Error("gl");
    items.push(it); box.classList.add("j3d-on"); host.classList.add("j3d-host"); host.__j3dItem = it;
    it.io = new IntersectionObserver(function (es) { it.vis = es[es.length - 1].isIntersecting; if (it.vis && !raf) { prev = 0; raf = requestAnimationFrame(loop); } }, { rootMargin: "40px" });
    it.io.observe(host);
  }).catch(function (e) { if (window.console) console.info("jewel3d: звичайна картинка —", e && e.message); });
}
function drop(it) {
  var i = items.indexOf(it); if (i >= 0) items.splice(i, 1);
  if (act === it) act = null;
  if (it.io) it.io.disconnect(); if (it.ro) it.ro.disconnect();
  it.box.removeEventListener("pointerdown", it.down); it.box.removeEventListener("click", it.click, true); it.box.removeEventListener("dragstart", it.nodrag);
  it.box.classList.remove("j3d-on"); it.host.classList.remove("j3d-host"); it.cv.remove();
}
var act = null;
addEventListener("pointermove", function (e) {
  if (!act) return; var d = e.clientX - act.x; act.x = e.clientX; act.moved += Math.abs(d);
  if (act.moved > 7) { act.vel = d * (act.small ? .03 : .011); act.off += act.vel; }
}, { passive: true });
["pointerup", "pointercancel"].forEach(function (n) { addEventListener(n, function () { act = null; }); });

function draw(it, t) {
  var X = GL, g = X.g, cfg = it.set.cfg; if (!it.w) { it.place(); if (!it.w) return; }
  var r = Math.min(2, devicePixelRatio || 1) * (it.small ? it.host.__j3dZoom || 1 : q), w = Math.min(1400, Math.round(it.w * r)), h = Math.round(w * it.h / it.w);
  if (it.cv.width !== w || it.cv.height !== h) { it.cv.width = w; it.cv.height = h; }
  if (X.cv.width < w) X.cv.width = w; if (X.cv.height < h) X.cv.height = h;
  var held = act === it && it.moved > 7;
  if (act !== it) {
    it.off += it.vel; it.vel *= .95;
    if (Math.abs(it.vel) < .004) it.off += (Math.round(it.off / 6.28319) * 6.28319 - it.off) * .025; // повертається лицем
  }
  it.mix += ((held ? 0 : 1) - it.mix) * .05;
  var T = t * it.sp + it.ph, a = it.amp * Math.sin(T * .78) * it.mix + it.off, b = .10 * Math.sin(T * .53 + 1) * it.mix;
  if (Math.abs(it.off) >= .8 && act !== it) it.vel = 0;
  it.off = Math.max(-.8, Math.min(.8, it.off)); a = Math.max(-1, Math.min(1, a)); // лише лицем: гладкий зворот не показуємо ніколи, навіть коли крутять пальцем
  if (it.pose) { a = it.pose[0]; b = it.pose[1]; }
  var ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), R = new Float32Array([ca, sb * sa, -cb * sa, 0, cb, sb, sa, -sb * ca, cb * ca]);
  var N = it.small ? 10 : 24, mesh = it.set.mesh, ar = cfg.size[1] / cfg.size[0], ed = cfg.metal || [.86, .58, .18], bk = cfg.back || [.8, .56, .2];
  g.viewport(0, 0, w, h); g.enable(g.SCISSOR_TEST); g.scissor(0, 0, w, h);
  g.enable(g.DEPTH_TEST); g.depthMask(true); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
  g.disable(g.BLEND); g.enable(g.SAMPLE_ALPHA_TO_COVERAGE);
  it.set.tex.forEach(function (x, i) { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, x); });
  function common(P) { g.useProgram(P.p); g.uniformMatrix3fv(P.u("uR"), false, R); g.uniform1f(P.u("uAsp"), w / h); g.uniform2f(P.u("uCen"), cfg.center[0], cfg.center[1]); g.uniform4f(P.u("uDim"), ar, cfg.size[0], cfg.depth || 26, cfg.lift || 1.5); g.uniform1i(P.u("uH"), 2); g.uniform1f(P.u("uT"), t); }
  var A = X.A; common(A); g.uniform1i(A.u("uC"), 0); g.uniform1i(A.u("uM"), 1); g.uniform1f(A.u("uN"), N);
  g.uniform3f(A.u("uEdge"), ed[0], ed[1], ed[2]); g.uniform3f(A.u("uBack"), bk[0], bk[1], bk[2]);
  g.uniform1f(A.u("uShell"), 0); g.bindVertexArray(mesh.o); g.drawElements(g.TRIANGLES, mesh.n, g.UNSIGNED_INT, 0);
  g.uniform1f(A.u("uShell"), 1); g.bindVertexArray(X.quad); g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, N);
  g.disable(g.SAMPLE_ALPHA_TO_COVERAGE);
  if (it.set.pts) {
    g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE); g.depthMask(false); g.disable(g.DEPTH_TEST);
    common(X.S); g.uniform1f(X.S.u("uPx"), w * (it.small ? 2.2 : 1.5)); g.bindVertexArray(it.set.pts); g.drawArrays(g.POINTS, 0, it.set.n);
  }
  it.c.clearRect(0, 0, w, h); it.c.drawImage(X.cv, 0, X.cv.height - h, w, h, 0, 0, w, h);
}
function loop(ms) {
  raf = 0; if (!GL) return;
  var any = false;
  items.slice().forEach(function (it) {
    if (!it.host.isConnected) { drop(it); return; }
    if (it.vis) { any = true; if (!api.still) draw(it, ms / 1000); }
  });
  // слабкий телефон: трохи менша роздільність замість ривків
  if (prev && ms - prev < 250) { seen++; if (ms - prev > 26) slow++; if (seen >= 60) { if (slow > 36 && q > .5) q = Math.max(.5, q * .8); seen = slow = 0; } }
  prev = ms;
  if (any) raf = requestAnimationFrame(loop);
}

/* ---------- запуск: карти вантажаться, коли знак наближається до екрана ---------- */
function watch(h) {
  if (h.__j3d) return; h.__j3d = 1;
  if (!window.IntersectionObserver || !window.createImageBitmap || !window.WebGL2RenderingContext) return;
  var o = new IntersectionObserver(function (es) { if (es[es.length - 1].isIntersecting) { o.disconnect(); make(h); } }, { rootMargin: "300px 0px" });
  o.observe(h);
}
function scan(root) { [].forEach.call((root || document).querySelectorAll("[data-jewel3d]"), watch); }
var api = window.jewel3d = { scan: scan, items: items, draw: draw, still: false };
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { scan(); }); else scan();
})();
