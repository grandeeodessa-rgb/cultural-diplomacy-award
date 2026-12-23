/* Кнопка «Орденська планка» на сторінці Посольства: у меню (#nPlkA) і на першому екрані (#ctaPlk), поруч із «Бібліотекою альманахів».
   Свій колір (сапфір із золотою облямівкою), відблиск, іконка орденської планки. Веде на ../planka/?lang=uk|en.
   Назва — 46 мовами сайту; мова береться з <html lang>, який ставить setLang у embassy.js. */
(function () {
  var T = {
    uk: "Орденська планка", en: "Ribbon Bar of Honours", de: "Ordensspange", fr: "Barrette de décorations",
    es: "Pasador de condecoraciones", it: "Nastrino delle onorificenze", pt: "Barreta de condecorações", pl: "Baretka odznaczeń",
    nl: "Lintjesbalk", ro: "Baretă de decorații", "ro-MD": "Baretă de decorații", cs: "Řadová stužka",
    tr: "Nişan şeridi", ka: "ორდენების ლენტი", hy: "Շքանշանների ժապավեն", he: "סרגל עיטורים",
    ar: "شريط الأوسمة", hi: "पदक रिबन पट्टिका", zh: "勋章略章", "zh-TW": "勳章略章", ja: "勲章略綬",
    ko: "훈장 약장", no: "Ordensbånd", fi: "Kunniamerkkien nauhalaatta", sv: "Ordensband", bg: "Орденска лента",
    hu: "Kitüntetési szalagsáv", az: "Orden lenti", lt: "Ordinų juostelė", lv: "Ordeņu lentīte",
    et: "Teenetemärkide lint", da: "Ordensbånd", sk: "Radová stužka", el: "Ταινία παρασήμων",
    hr: "Vrpca odlikovanja", sl: "Trak odlikovanj", ga: "Ribín na nOnóracha", mt: "Żigarella tal-Onorificenzi",
    lb: "Uerdensspang", ca: "Passador de condecoracions", is: "Orðuborði", sq: "Shiriti i dekoratave",
    mk: "Орденска лента", bs: "Traka odlikovanja", cnr: "Traka odlikovanja", crh: "Orden lentası"
  };
  var ICO = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="2.5" y="7" width="19" height="10" rx="1.6"/><path d="M8.8 7v10M15.2 7v10"/><path d="M12 9.6l.75 1.55 1.7.2-1.25 1.17.33 1.68L12 13.36l-1.53.84.33-1.68-1.25-1.17 1.7-.2z" fill="currentColor" stroke="none"/><path d="M4.6 9v6M6.6 9v6M17.4 9v6M19.4 9v6" stroke-width="1.1" opacity=".75"/></svg>';
  var st = document.createElement("style");
  st.textContent =
    ".btn-plk,nav.menu a.nplk{position:relative;overflow:hidden;background:linear-gradient(180deg,#3a5fd0 0%,#1d3a9a 55%,#122667 100%);color:#fff4d2;border:1.5px solid #f0d696;" +
    "box-shadow:0 12px 30px rgba(40,80,200,.42),0 0 0 1px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.3);text-shadow:0 1px 2px rgba(0,0,0,.35)}" +
    ".btn-plk::after,nav.menu a.nplk::after{content:'';position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.5),transparent);transform:skewX(-20deg);animation:plkGloss 5s ease-in-out 2.5s infinite;pointer-events:none}" +
    "@keyframes plkGloss{0%,62%{left:-60%}100%{left:130%}}" +
    ".btn-plk:hover,nav.menu a.nplk:hover{filter:brightness(1.1);color:#fff}" +
    ".btn-plk svg{width:24px;height:24px;flex:none;color:#f0d696}" +
    ".btn-plk span,nav.menu a.nplk span{white-space:nowrap;hyphens:none;-webkit-hyphens:none;word-break:keep-all;overflow-wrap:normal}" +
    "nav.menu a.nplk{display:inline-flex;align-items:center;gap:7px}" +
    "nav.menu a.nplk svg{width:19px;height:19px;flex:none;color:#f0d696}" +
    "nav.menu a.nplk:hover{background:linear-gradient(180deg,#4369dc 0%,#2444ab 55%,#152c75 100%)}" +
    "@media(max-width:1800px){nav.menu a.nplk{justify-content:center;margin:0 0 8px;font-size:1rem;padding:13px 16px}}";
  document.head.appendChild(st);

  var menuA = document.getElementById("nPlkA"), cta = document.getElementById("ctaPlk");
  if (menuA) menuA.insertAdjacentHTML("afterbegin", ICO);
  if (cta) cta.insertAdjacentHTML("afterbegin", ICO);

  function upd() {
    var l = document.documentElement.lang || "uk", t = T[l] || T[l.slice(0, 2)] || T.en; if (window.Sky && Sky.live) t = Sky.tr(t);
    var href = "../planka/?lang=" + (l === "uk" ? "uk" : "en");
    var m = document.getElementById("nPlk"), c = document.getElementById("ctaPlkT");
    if (m && m.textContent !== t) m.textContent = t;
    if (c && c.textContent !== t) c.textContent = t;
    if (menuA) menuA.href = href;
    if (cta) cta.href = href;
  }
  upd();
  new MutationObserver(upd).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
