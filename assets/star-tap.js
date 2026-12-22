/* Дотик до знака на першому екрані. starTap({
     mark: селектор блоку зі знаком, key: ключ у localStorage, file: файл доповнень сайту,
     get: () => код мови, set: код => показати мову, base: стан сторінки під доповненням ("uk"),
     langs: селектор перемикача мов, ready: після завантаження file, fit: після зміни тексту }) */
(function () {
  "use strict";
  var me = document.currentScript.src, root = document.documentElement;
  function js(u) { return new Promise(function (ok) { var s = document.createElement("script"); s.src = u; s.onload = s.onerror = ok; document.head.appendChild(s); }); }
  window.starTap = function (o) {
    var on = false, back = "uk", wait = null, busy = false;
    function save() { try { on ? localStorage.setItem(o.key, back) : localStorage.removeItem(o.key); } catch (e) {} }
    function load() {
      return wait || (wait = js(me.replace("star-tap", "sky-words").replace(/\?.*/, "?v=202612220930")).then(function () { return o.file && js(o.file); }).then(function () {
        if (!window.Sky || (o.ready && o.ready() === false)) { wait = null; throw 0; }
      }));
    }
    function after() { if (o.fit) o.fit(); setTimeout(function () { dispatchEvent(new Event("resize")); }, 60); }
    function show() { return load().then(function () { on = true; save(); Sky.live = true; o.set(o.base || "uk"); Sky.on(); after(); }); }
    function hide() { on = false; save(); Sky.off(); }
    function go() {
      if (busy) return; busy = true;
      var m = document.querySelector(o.mark), y = m.getBoundingClientRect().top, p;
      if (on) { hide(); o.set(back); after(); p = Promise.resolve(); } else { back = o.get(); p = show(); }
      p.then(function () { scrollBy({ top: m.getBoundingClientRect().top - y, behavior: "instant" }); }, function () {}).then(function () { busy = false; });
    }
    var st = document.createElement("style"), not = ":not(button):not(button *)";
    st.textContent = o.mark + "," + o.mark + " *" + not + "{-webkit-tap-highlight-color:transparent;cursor:default!important;user-select:none;-webkit-user-select:none}";
    document.head.appendChild(st);
    document.querySelector(o.mark).addEventListener("click", function (e) {
      if (e.target.closest("button,a")) return;
      var i = o.box ? this.querySelector(o.box) : this.querySelector("img") || this, r = i.getBoundingClientRect();
      if (Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) <= Math.max(r.width, r.height) * .53) go();
    });
    if (o.langs) document.querySelectorAll(o.langs).forEach(function (l) {
      l.addEventListener(l.tagName === "SELECT" ? "change" : "click", function (e) { if (on && (l.tagName === "SELECT" || e.target.closest("button"))) hide(); }, true);
    });
    var v = null; try { v = localStorage.getItem(o.key); } catch (e) {}
    if (v) {
      back = v; root.style.visibility = "hidden";
      var open = function () { root.style.visibility = ""; };
      setTimeout(open, 2500); show().then(open, open);
    }
  };
})();
