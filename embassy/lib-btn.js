/* Кнопка «Бібліотека альманахів» на сторінці Посольства: перша в меню і на першому екрані.
   Свій колір (смарагд із золотою облямівкою), відблиск, іконка книги. Веде на embassy/biblioteka/?lang=uk|en.
   Назва — 46 мовами сайту; мова береться з <html lang>, який ставить setLang у embassy.js. */
(function () {
  var T = {
    uk: "Бібліотека альманахів", en: "Library of Almanacs", de: "Almanach-Bibliothek", fr: "Bibliothèque des almanachs",
    es: "Biblioteca de almanaques", it: "Biblioteca degli almanacchi", pt: "Biblioteca de almanaques", pl: "Biblioteka almanachów",
    nl: "Bibliotheek van almanakken", ro: "Biblioteca almanahurilor", "ro-MD": "Biblioteca almanahurilor", cs: "Knihovna almanachů",
    tr: "Almanaklar Kütüphanesi", ka: "ალმანახების ბიბლიოთეკა", hy: "Ալմանախների գրադարան", he: "ספריית האלמנכים",
    ar: "مكتبة التقاويم السنوية", hi: "पंचांग पुस्तकालय", zh: "年鉴图书馆", "zh-TW": "年鑑圖書館", ja: "年鑑ライブラリー",
    ko: "연감 도서관", no: "Almanakkbiblioteket", fi: "Almanakkakirjasto", sv: "Almanacksbiblioteket", bg: "Библиотека на алманасите",
    hu: "Almanachok könyvtára", az: "Almanaxlar kitabxanası", lt: "Almanachų biblioteka", lv: "Almanahu bibliotēka",
    et: "Almanahhide raamatukogu", da: "Almanakbiblioteket", sk: "Knižnica almanachov", el: "Βιβλιοθήκη Αλμανάκ",
    hr: "Knjižnica almanaha", sl: "Knjižnica almanahov", ga: "Leabharlann na nAlmanag", mt: "Librerija tal-Almanakki",
    lb: "Almanach-Bibliothéik", ca: "Biblioteca d'almanacs", is: "Almanaksafn", sq: "Biblioteka e almanakëve",
    mk: "Библиотека на алманаси", bs: "Biblioteka almanaha", cnr: "Biblioteka almanaha", crh: "Almanahlar kütüphanesi"
  };
  var ICO = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v13"/></svg>';
  var st = document.createElement("style");
  st.textContent =
    /* спільний вигляд: смарагд, золота облямівка, кремово-золотий напис, відблиск */
    ".btn-lib,nav.menu a.nlib{position:relative;overflow:hidden;background:linear-gradient(180deg,#23a07b 0%,#0f6b52 55%,#0a4f3c 100%);color:#fff4d2;border:1.5px solid #f0d696;" +
    "box-shadow:0 12px 30px rgba(18,140,104,.42),0 0 0 1px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.3);text-shadow:0 1px 2px rgba(0,0,0,.35)}" +
    ".btn-lib::after,nav.menu a.nlib::after{content:'';position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.5),transparent);transform:skewX(-20deg);animation:libGloss 5s ease-in-out infinite;pointer-events:none}" +
    "@keyframes libGloss{0%,62%{left:-60%}100%{left:130%}}" +
    ".btn-lib:hover,nav.menu a.nlib:hover{filter:brightness(1.1);color:#fff}" +
    ".btn-lib svg{width:22px;height:22px;flex:none;color:#f0d696}" +
    ".btn-lib span,nav.menu a.nlib span{white-space:nowrap;hyphens:none;-webkit-hyphens:none;word-break:keep-all;overflow-wrap:normal}" +
    "nav.menu a.nlib{display:inline-flex;align-items:center;gap:7px}" +
    "nav.menu a.nlib svg{width:18px;height:18px;flex:none;color:#f0d696}" +
    "nav.menu a.nlib:hover{background:linear-gradient(180deg,#28b088 0%,#127a5d 55%,#0c5a45 100%)}" +
    "@media(max-width:1800px){nav.menu a.nlib{justify-content:center;margin:4px 0 8px;font-size:1rem;padding:13px 16px}}";
  document.head.appendChild(st);

  var menuA = document.getElementById("nLibA"), cta = document.getElementById("ctaLib");
  if (menuA) menuA.insertAdjacentHTML("afterbegin", ICO);
  if (cta) cta.insertAdjacentHTML("afterbegin", ICO);

  function upd() {
    var l = document.documentElement.lang || "uk", t = T[l] || T[l.slice(0, 2)] || T.en; if (window.Sky && Sky.live) t = Sky.tr(t);
    var href = "biblioteka/?lang=" + (l === "uk" ? "uk" : "en");
    var m = document.getElementById("nLib"), c = document.getElementById("ctaLibT");
    if (m && m.textContent !== t) m.textContent = t;
    if (c && c.textContent !== t) c.textContent = t;
    if (menuA) menuA.href = href;
    if (cta) cta.href = href;
  }
  upd();
  new MutationObserver(upd).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  /* embassy.js пише в #nLib лише uk/en — повертаємо назву мовою сторінки */
  var m0 = document.getElementById("nLib");
  if (m0) new MutationObserver(upd).observe(m0, { childList: true, characterData: true, subtree: true });
})();
