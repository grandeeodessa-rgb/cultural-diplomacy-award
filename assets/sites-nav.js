/* Перехід між сайтами нагород ГО «Посольство культурної дипломатії»:
   кнопка «Наші нагороди» (завжди видна) + блок-карусель сайтів перед підвалом. */
(function () {
  var me = document.currentScript;
  var ROOT = me.src.replace(/assets\/sites-nav\.js.*$/, "");
  var FB = "https://www.facebook.com/share/1ACX6rbVFG/";
  var FBN = ["Посольство культурної дипломатії", "Embassy of Cultural Diplomacy"];
  var FBT = { uk: ["Ми у Facebook", "Підписуйтеся →"], en: ["Follow us on Facebook", "Follow →"], de: ["Wir auf Facebook", "Folgen →"], fr: ["Suivez-nous sur Facebook", "Suivre →"], ja: ["Facebook", "フォロー →"] };
  var FBI = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="#fff" d="M14 8.5V6.8c0-.8.5-1 1-1h2.4V2.2L14.1 2C10.9 2 10 4.3 10 6.3v2.2H7.6v3.7H10V22h4v-9.8h3l.5-3.7H14z"/></svg>';
  var SITES = [
    { p: "embassy/", img: "assets/nav/embassy.webp", d3: "assets/3d-embassy/", bg: "n", n: {
      uk: ["Громадська організація", "«Посольство культурної дипломатії»"], en: ["Public organization", "“Embassy of Cultural Diplomacy”"],
      de: ["Gemeinnützige Organisation", "„Botschaft der kulturellen Diplomatie“"], fr: ["Organisation publique", "« Ambassade de la diplomatie culturelle »"], ja: ["公益団体", "「文化外交大使館」"] } },
    { p: "akademiia-arkadiia/", img: "assets/nav/arkadiia.webp", n: {
      uk: ["Тривимірна гра", "«Академія Аркадія»"], en: ["A game in 3D", "“Academy Arcadia”"],
      de: ["Spiel in 3D", "„Akademie Arkadien“"], fr: ["Jeu en 3D", "« Académie Arcadie »"], ja: ["3Dの冒険ゲーム", "「アカデミー・アルカディア」"] } },
    { p: "", img: "assets/nav/cd.webp", d3: "assets/3d-embassy/", n: {
      uk: ["Міжнародна премія", "«Культурна дипломатія»"], en: ["International Award", "“Cultural Diplomacy”"],
      de: ["Internationaler Preis", "„Kulturdiplomatie“"], fr: ["Prix international", "« Diplomatie culturelle »"], ja: ["国際賞", "「文化外交」"] } },
    { p: "order-golden-star/", img: "assets/nav/gs.webp", d3: "order-golden-star/3d/", n: {
      uk: ["Всесвітній орден Золотої Зірки", "культурної дипломатії"], en: ["World Order of the Golden Star", "of Cultural Diplomacy"],
      de: ["Weltorden des Goldenen Sterns", "der kulturellen Diplomatie"], fr: ["Ordre mondial de l’Étoile d’or", "de la diplomatie culturelle"], ja: ["文化外交", "黄金の星世界勲章"] } },
    { p: "order-credo/", img: "assets/nav/credo.webp", d3: "order-credo/3d/", n: {
      uk: ["Всесвітній орден Золотої Зірки", "«Кредо»"], en: ["World Order of the Golden Star", "“Credo”"],
      de: ["Weltorden des Goldenen Sterns", "„Credo“"], fr: ["Ordre mondial de l’Étoile d’or", "« Credo »"], ja: ["黄金の星世界勲章", "「クレド」"] } },
    { p: "velich-zhinky-ukrainy/", img: "assets/nav/velich.webp", d3: "velich-zhinky-ukrainy/3d/", bg: "n", n: {
      uk: ["Міжнародна премія", "«Велич Жінки України»"], en: ["International Award", "“Greatness of the Woman of Ukraine”"],
      de: ["Internationaler Preis", "„Größe der Frau der Ukraine“"], fr: ["Prix international", "« Grandeur de la femme d’Ukraine »"], ja: ["国際賞", "「ウクライナ女性の偉大さ」"] } },
    { p: "order-hippocrates/", img: "assets/nav/hip.webp", d3: "order-hippocrates/3d/", n: {
      uk: ["Всесвітній орден Гіппократа", "«Гранд Доктор»"], en: ["World Order of Hippocrates", "“Grand Doctor”"],
      de: ["Weltorden des Hippokrates", "„Grand Doctor“"], fr: ["Ordre mondial d’Hippocrate", "« Grand Doctor »"], ja: ["ヒポクラテス世界勲章", "「グランドドクター」"] } },
    { p: "grandy-odesy/", img: "assets/nav/go.webp", d3: "grandy-odesy/3d/", n: {
      uk: ["Всесвітній орден", "«Гранди Одеси»"], en: ["World Order", "“Grandees of Odessa”"],
      de: ["Weltorden", "„Grandees of Odessa“"], fr: ["Ordre mondial", "« Grandees of Odessa »"], ja: ["世界勲章", "「オデッサのグランディ」"] } },
    { p: "order-ecoart/", img: "assets/nav/eco.webp", d3: "order-ecoart/3d/", bg: "e", n: {
      uk: ["Всесвітній орден", "EcoArt"], en: ["World Order", "of EcoArt"],
      de: ["Weltorden", "EcoArt"], fr: ["Ordre mondial", "EcoArt"], ja: ["世界勲章", "EcoArt"] } },
    { p: "order-nine-muses/", img: "assets/nav/muses.webp", d3: "order-nine-muses/3d/", bg: "s", n: {
      uk: ["Геральдичний орден", "Дев'яти Муз"], en: ["Heraldic Order", "of the Nine Muses"],
      de: ["Heraldischer Orden", "der Neun Musen"], fr: ["Ordre héraldique", "des Neuf Muses"], ja: ["九人のミューズ", "紋章勲章"] } },
    { p: "cultural-diplomat/", img: "assets/nav/sign.webp", d3: "cultural-diplomat/3d/", bg: "n", n: {
      uk: ["Почесний знак", "«Культурний дипломат»"], en: ["Badge of Honour", "“Cultural Diplomat”"],
      de: ["Ehrenzeichen", "„Kulturdiplomat“"], fr: ["Insigne d’honneur", "« Diplomate culturel »"], ja: ["名誉章", "「文化外交官」"] } }
  ];
  var TX = {
    uk: { btn: "Наші нагороди", sw: "Гортайте вбік →", eb: "🌐 Наші сайти", h: ["Нагороди", "«Посольства культурної дипломатії»"], here: "Ви тут", go: "Перейти →" },
    en: { btn: "Our awards", sw: "Swipe sideways →", eb: "🌐 Our websites", h: ["Awards of the", "“Embassy of Cultural Diplomacy”"], here: "You are here", go: "Open →" },
    de: { btn: "Unsere Auszeichnungen", sw: "Zur Seite wischen →", eb: "🌐 Unsere Websites", h: ["Auszeichnungen der", "„Botschaft der Kulturdiplomatie“"], here: "Sie sind hier", go: "Öffnen →" },
    fr: { btn: "Nos distinctions", sw: "Faites défiler →", eb: "🌐 Nos sites", h: ["Distinctions de l’", "« Ambassade de la diplomatie culturelle »"], here: "Vous êtes ici", go: "Ouvrir →" },
    ja: { btn: "私たちの賞", sw: "横にスワイプ →", eb: "🌐 公式サイト", h: ["「文化外交大使館」", "の賞"], here: "現在のページ", go: "開く →" }
  };
  var path = location.pathname;
  var cur = -1;
  if (!/\/laureates\//.test(path)) {
    for (var i = 0; i < SITES.length; i++) if (SITES[i].p && path.indexOf("/" + SITES[i].p) > -1) cur = i;
    if (cur < 0) for (var j = 0; j < SITES.length; j++) if (!SITES[j].p) cur = j;
  }
  var css = document.createElement("style");
  css.textContent =
    ".snv-btn{position:fixed;left:14px;bottom:14px;z-index:9990;display:flex;align-items:center;gap:8px;padding:11px 18px 11px 12px;border-radius:999px;border:0;cursor:pointer;" +
    "background:linear-gradient(180deg,#f3d995,#c99a3e);color:#1a1405;font:700 14px/1 Montserrat,'Segoe UI',Arial,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.45),0 0 0 2px rgba(255,255,255,.35) inset}" +
    ".snv-btn img{width:28px;height:28px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px #7a5a1f}" +
    ".snv-btn:focus-visible{outline:3px solid #fff;outline-offset:3px}" +
    ".snv-pop{position:fixed;left:12px;bottom:134px;z-index:9991;width:min(380px,calc(100vw - 24px));max-height:calc(100vh - 100px);overflow:auto;padding:12px;border-radius:18px;" +
    "background:rgba(7,11,26,.97);border:1px solid rgba(212,175,95,.5);box-shadow:0 24px 70px rgba(0,0,0,.6);display:none}" +
    ".snv-pop.open{display:block}" +
    ".snv-pop .t{font:700 11px/1.3 Montserrat,Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#d4af5f;padding:6px 8px 10px}" +
    ".snv-item{display:flex;align-items:center;gap:12px;padding:10px;border-radius:12px;text-decoration:none;color:#fff;border:1px solid transparent}" +
    ".snv-item:hover{background:rgba(212,175,95,.12);border-color:rgba(212,175,95,.4)}" +
    ".snv-item.cur{background:rgba(212,175,95,.16);border-color:#d4af5f}" +
    ".snv-item img{flex:none;width:52px;height:52px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px #d4af5f}" +
    ".snv-item .nm{min-width:0;flex:1}" +
    ".snv-l{display:block;white-space:nowrap;font:600 15px/1.25 Montserrat,Arial,sans-serif}" +
    ".snv-l.s{font-weight:500;font-size:12.5px;color:#c9d0da}" +
    ".snv-item small{display:block;margin-top:3px;font:600 11px/1 Montserrat,Arial,sans-serif;color:#f0d696}" +
    ".snv-sec{position:relative;z-index:2;padding:clamp(44px,7vw,80px) 0;background:linear-gradient(180deg,rgba(7,11,26,.92),rgba(13,21,48,.96));border-top:1px solid rgba(212,175,95,.35);color:#fff;text-align:center}" +
    ".snv-sec .w{width:min(1180px,92%);margin:0 auto}" +
    ".snv-sec .eb{font:700 12px/1.3 Montserrat,Arial,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#d4af5f}" +
    ".snv-sec h2{margin:10px 0 26px;font:600 clamp(1.5rem,3.4vw,2.4rem)/1.2 'Cormorant Garamond',Georgia,serif;color:#fff}" +
    ".snv-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:14px}" +
    ".snv-card{min-width:0;display:flex;flex-direction:column;align-items:center;gap:10px;padding:20px 12px;border-radius:18px;text-decoration:none;color:#fff;" +
    "background:rgba(17,27,58,.75);border:1px solid rgba(212,175,95,.35);transition:transform .2s,border-color .2s}" +
    ".snv-card:hover{transform:translateY(-4px);border-color:#d4af5f}" +
    ".snv-card.cur{border-color:#d4af5f;background:rgba(212,175,95,.12)}" +
    ".snv-card img{width:96px;height:96px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 3px #d4af5f,0 12px 30px rgba(0,0,0,.5)}" +
    ".snv-m{position:relative;display:block;width:96px;height:96px;border-radius:50%}.snv-m.j3d-on{background:radial-gradient(circle at 50% 40%,#5a0f1c,#22060d 75%);box-shadow:0 0 0 3px #d4af5f,0 12px 30px rgba(0,0,0,.5)}" +
    ".snv-m.e.j3d-on{background:radial-gradient(circle at 50% 40%,#12734b,#042a1c 80%)}.snv-m.n.j3d-on{background:radial-gradient(circle at 50% 40%,#2a3f7d,#0c1534 75%)}.snv-m.s.j3d-on{background:radial-gradient(circle at 50% 40%,#dff2ff,#6fb6ee 80%)}" +
    ".snv-chip .snv-m{flex:none;width:44px;height:44px}.snv-item .snv-m{flex:none;width:52px;height:52px}.snv-chip .snv-m.j3d-on,.snv-item .snv-m.j3d-on{box-shadow:0 0 0 2px #d4af5f}" +
    ".snv-card .nm{width:100%;min-width:0}" +
    ".snv-card .snv-l{font-size:14px}.snv-card .snv-l.s{font-size:15px;font-weight:700;color:#f0d696}" +
    ".snv-l.h{font:inherit;color:inherit;letter-spacing:inherit}" +
    ".snv-strip{position:relative;z-index:2;padding:22px 0;background:linear-gradient(90deg,rgba(7,11,26,.96),rgba(19,30,66,.96),rgba(7,11,26,.96));border-top:1px solid rgba(212,175,95,.45);border-bottom:1px solid rgba(212,175,95,.45);color:#fff}" +
    ".snv-strip .w{width:min(1180px,94%);margin:0 auto}" +
    ".snv-strip .hd{display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:12px;font:700 13px/1.2 Montserrat,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#d4af5f;text-align:center}" +
    ".snv-row{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(220px,1fr);gap:10px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;padding:36px 2px 38px;margin:-32px 0 -28px;scrollbar-width:thin}" +
    ".snv-chip{scroll-snap-align:start;min-width:0;display:flex;align-items:center;gap:10px;padding:9px 12px 9px 9px;border-radius:999px;text-decoration:none;color:#fff;background:rgba(17,27,58,.85);border:1px solid rgba(212,175,95,.4)}" +
    ".snv-chip:hover{border-color:#d4af5f;background:rgba(212,175,95,.12)}" +
    ".snv-chip.cur{border-color:#d4af5f;background:rgba(212,175,95,.18)}" +
    ".snv-chip img{flex:none;width:44px;height:44px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px #d4af5f}" +
    ".snv-chip .nm{min-width:0;flex:1}.snv-chip .snv-l{font-size:12.5px}.snv-chip .snv-l.s{font-size:13px;font-weight:700;color:#f0d696}" +
    /* «виліт»: кнопка стоїть, а сам орден вилітає з неї, збільшується і стає на місце (scale/translate, бо transform на 3D-знаку вимкнено) */
    ".snv-chip{position:relative}.snv-chip.pop{z-index:3}" +
    ".snv-chip.pop>.snv-m:not(.j3d-on),.snv-chip.pop>img,.snv-chip.pop>.snv-m.j3d-on>canvas.j3d{position:relative;z-index:2;animation:snvFly 3.2s cubic-bezier(.45,.05,.25,1) both!important}" +
    ".snv-chip.pop>.snv-m.j3d-on>canvas.j3d{position:absolute}" +
    "@keyframes snvFly{0%,100%{scale:1;translate:0 0;filter:drop-shadow(0 0 0 rgba(0,0,0,0))}35%,68%{scale:2.5;translate:var(--fx,0) 0;filter:drop-shadow(0 3px 4px rgba(0,0,0,.6))}}" +
    ".snv-chip.pop>.nm{animation:snvDim 3.2s ease both}@keyframes snvDim{0%,100%{opacity:1}30%,70%{opacity:.22}}" +
    ".snv-hint{display:none;text-align:center;margin-top:4px;font:500 11px/1 Montserrat,Arial,sans-serif;color:#97a1ae}" +
    "@media(max-width:700px){.snv-hint{display:block}}" +
    ".snv-fb{display:flex;align-items:center;gap:14px;max-width:760px;margin:0 auto 26px;padding:16px 18px;border-radius:18px;text-decoration:none;color:#fff;background:linear-gradient(135deg,#1877f2,#0b5bd3);box-shadow:0 16px 40px rgba(24,119,242,.35),0 0 0 2px rgba(255,255,255,.18) inset;text-align:left}" +
    ".snv-fb:hover{filter:brightness(1.08)}" +
    ".snv-fb .ic{flex:none;width:54px;height:54px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.18)}" +
    ".snv-fb .nm{min-width:0;flex:1}.snv-fb .t1{display:block;font:700 12px/1.2 Montserrat,Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#dbe8ff}" +
    ".snv-fb .snv-l{font-size:17px;font-weight:700;color:#fff}.snv-fb .snv-l.s{font-size:15px;font-weight:600;color:#e6efff}" +
    ".snv-fb .go{flex:none;padding:9px 14px;border-radius:999px;background:#fff;color:#0b5bd3;font:700 13px/1 Montserrat,Arial,sans-serif}" +
    "@media(max-width:520px){.snv-fb{flex-wrap:wrap}.snv-fb .go{width:100%;text-align:center}}" +
    /* телефон: компактні круглі кнопки, які не закривають текст і з'являються після першого екрана */
    "@media(max-width:760px){.snv-btn{width:52px;height:52px;padding:0;justify-content:center;gap:0}.snv-btn img{width:40px;height:40px}.snv-btn span{display:none}" +
    ".snv-btn,.snv-fbbtn{transition:opacity .35s ease,transform .35s ease}html.snv-top .snv-btn,html.snv-top .snv-fbbtn{opacity:0;transform:translateY(24px);pointer-events:none}.snv-fbbtn{bottom:74px}}" +
    ".snv-fbbtn{position:fixed;left:14px;bottom:72px;z-index:9989;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:#1877f2;box-shadow:0 10px 26px rgba(0,0,0,.45),0 0 0 3px rgba(255,255,255,.85)}" +
    ".snv-chip.fbc{background:#1877f2;border-color:#5e9ef7}.snv-chip.fbc .ic{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.18)}.snv-chip.fbc .snv-l.s{color:#fff}" +
    ".snv-item.fbi{background:#1877f2}.snv-item.fbi .ic{flex:none;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.18)}.snv-item.fbi small,.snv-item.fbi .snv-l.s{color:#fff}" +
    ".snv-card em{font:600 12px/1 Montserrat,Arial,sans-serif;font-style:normal;color:#c9d0da}" +
    /* комп'ютер: плаваючі кнопки теж з'являються лише після першого екрана, щоб не закривати головний екран */
    ".snv-btn,.snv-fbbtn{transition:opacity .35s ease,transform .35s ease}html.snv-top .snv-btn,html.snv-top .snv-fbbtn{opacity:0;transform:translateY(24px);pointer-events:none}";
  document.head.appendChild(css);

  function lang() { var l = (document.documentElement.lang || "uk").slice(0, 2); return TX[l] ? l : (l === "ru" ? "uk" : "en"); }
  function q(lg) { return lg === "uk" ? "" : "?lang=" + (document.documentElement.lang || lg); } /* сайт відкривається тією ж мовою */
  function names(s, lg) { var n = s.n[lg] || s.n.uk; return '<span class="snv-l">' + n[0] + '</span><span class="snv-l s">' + n[1] + "</span>"; }
  function fit(root) {
    root.querySelectorAll(".snv-l").forEach(function (el) {
      el.style.fontSize = ""; el.style.whiteSpace = ""; if (!el.offsetParent) return;
      var fs = parseFloat(getComputedStyle(el).fontSize), k = 0;
      while (el.scrollWidth > el.clientWidth + 1 && fs > 11 && k++ < 60) { fs -= 0.5; el.style.fontSize = fs + "px"; }
      if (el.scrollWidth > el.clientWidth + 1) el.style.whiteSpace = "normal"; /* цілі слова, перенос лише між словами */
    });
  }
  /* 3D-знак у картках, стрічці й меню «Наші нагороди» (assets/jewel3d.js); на сторінках лауреатів, в альманахах і планці — звичайне фото */
  var D3 = !/\/(laureates|knyha|orden-knyha|almanakh|biblioteka|planka)\//.test(path);
  function medal(s, strip) {
    var im = '<img src="' + ROOT + s.img + '" alt="" loading="lazy">';
    return D3 && s.d3 ? '<span class="snv-m ' + (s.bg || "") + '" data-jewel3d="' + ROOT + s.d3 + (strip ? '" data-jewel3d-touch="off' : "") + '">' + im + "</span>" : im;
  }
  function live() {
    if (!D3) return;
    if (window.jewel3d) { [sec, pop].concat(strips).forEach(window.jewel3d.scan); return; }
    if (document.querySelector('script[src*="assets/jewel3d.js"]')) return; // сторінка підключає його сама
    var sc = document.createElement("script"); sc.src = ROOT + "assets/jewel3d.js" + (me.src.match(/\?.*$/) || [""])[0]; document.body.appendChild(sc);
  }
  var btn = document.createElement("button"), pop = document.createElement("div"), sec = document.createElement("section");
  btn.className = "snv-btn"; btn.type = "button"; btn.setAttribute("aria-expanded", "false");
  pop.className = "snv-pop"; pop.setAttribute("role", "dialog");
  sec.className = "snv-sec"; sec.id = "our-sites";
  var strips = [];
  function stripHTML(lg, t) {
    return '<div class="w"><div class="hd">🌐 ' + t.btn + '</div><div class="snv-row">' + '<a class="snv-chip fbc" href="' + FB + '" target="_blank" rel="noopener"><span class="ic">' + FBI + '</span><span class="nm"><span class="snv-l">📘 ' + FBT[lg][0] + '</span><span class="snv-l s">' + (lg === "uk" ? FBN[0] : FBN[1]) + '</span></span></a>' + SITES.map(function (s, i) {
      return '<a class="snv-chip' + (i === cur ? " cur" : "") + '" href="' + ROOT + s.p + q(lg) + '">' + medal(s, 1) + '<span class="nm">' + names(s, lg) + "</span></a>";
    }).join("") + '</div><div class="snv-hint">' + t.sw + "</div></div>";
  }
  function fbNames() { return '<span class="snv-l">' + FBN[0] + '</span><span class="snv-l s">' + FBN[1] + "</span>"; }
  function render() {
    var lg = lang(), t = TX[lg];
    btn.innerHTML = '<img src="' + ROOT + SITES[cur < 0 ? 0 : cur].img + '" alt=""><span>' + t.btn + "</span>"; btn.setAttribute("aria-label", t.btn);
    pop.innerHTML = '<div class="t"><span class="snv-l h">' + t.h[0] + '</span><span class="snv-l h">' + t.h[1] + "</span></div>" + '<a class="snv-item fbi" href="' + FB + '" target="_blank" rel="noopener"><span class="ic">' + FBI + '</span><span class="nm">' + fbNames() + "<small>📘 " + FBT[lg][0] + " · " + FBT[lg][1] + "</small></span></a>" + SITES.map(function (s, i) {
      return '<a class="snv-item' + (i === cur ? " cur" : "") + '" href="' + ROOT + s.p + q(lg) + '">' + medal(s, 1) + '<span class="nm">' + names(s, lg) +
        "<small>" + (i === cur ? "✓ " + t.here : t.go) + "</small></span></a>";
    }).join("");
    sec.innerHTML = '<div class="w"><div class="eb">' + t.eb + '</div><h2><span class="snv-l h">' + t.h[0] + '</span><span class="snv-l h">' + t.h[1] + '</span></h2>' + '<a class="snv-fb" href="' + FB + '" target="_blank" rel="noopener"><span class="ic">' + FBI + '</span><span class="nm"><span class="t1">📘 ' + FBT[lg][0] + "</span>" + fbNames() + '</span><span class="go">' + FBT[lg][1] + '</span></a><div class="snv-grid">' + SITES.map(function (s, i) {
      return '<a class="snv-card' + (i === cur ? " cur" : "") + '" href="' + ROOT + s.p + q(lg) + '">' + medal(s) + '<span class="nm">' + names(s, lg) +
        "</span><em>" + (i === cur ? "✓ " + t.here : t.go) + "</em></a>";
    }).join("") + "</div></div>";
    strips.forEach(function (st) { st.innerHTML = stripHTML(lg, t); fit(st); });
    live(); fit(sec); if (pop.classList.contains("open")) fit(pop);
  }
  btn.addEventListener("click", function (e) {
    e.stopPropagation(); var o = pop.classList.toggle("open"); btn.setAttribute("aria-expanded", o ? "true" : "false"); if (o) fit(pop);
  });
  document.addEventListener("click", function (e) { if (!pop.contains(e.target)) { pop.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); } });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") pop.classList.remove("open"); });
  function fixOld() {
    var sv = document.querySelector("svg.honor-badge");
    if (sv) {
      var a = document.createElement("a"); a.className = "honor-badge"; a.href = ROOT + "cultural-diplomat/";
      a.style.cssText = "display:block;aspect-ratio:1;border-radius:50%;width:100%;max-width:360px;justify-self:center;margin-inline:auto";
      a.innerHTML = '<img src="' + ROOT + 'media/cultural-diplomat-badge.png" width="560" height="560" alt="Почесний знак «Культурний дипломат»" style="display:block;width:100%;height:auto;aspect-ratio:1;border-radius:50%;box-shadow:0 0 0 6px #c9a45c,0 0 0 9px rgba(240,214,150,.35),0 30px 70px rgba(0,0,0,.6)">';
      sv.parentNode.replaceChild(a, sv);
    }
  }
  /* Нагороди стрічки по черзі «виходять» уперед і стають на місце; після гортання — та, що щойно з'явилася. */
  function showcase(st) {
    var last = null, seen = false, timer = 0, moving = 0;
    function next(d) { clearTimeout(timer); if (seen) timer = setTimeout(step, d); }
    function step() {
      var row = st.querySelector(".snv-row"); if (!row) return;
      if (document.hidden || pop.classList.contains("open")) { next(1500); return; }
      var R = row.getBoundingClientRect(), chips = [].slice.call(row.children);
      var full = chips.filter(function (c) {
        var m = c.querySelector(".snv-m,:scope>img"); if (!m) return false; /* кнопка Facebook — не нагорода */
        var b = m.getBoundingClientRect(); return b.left >= R.left && b.right <= R.right;
      });
      if (!full.length) { next(1500); return; }
      var c = full[(full.indexOf(last) + 1) % full.length], m = c.querySelector(".snv-m,:scope>img");
      var b = c.getBoundingClientRect(), k = m.getBoundingClientRect(), half = k.width * 1.5;
      /* орден летить до середини своєї кнопки, але не за край стрічки */
      var x = Math.max(R.left + half, Math.min(R.right - half, b.left + b.width / 2));
      c.style.setProperty("--fx", x - (k.left + k.width / 2) + "px");
      last = c;
      m.__j3dZoom = 3; /* 3D-орден чіткий і у збільшенні */
      c.classList.add("pop");
      setTimeout(function () { c.classList.remove("pop"); m.__j3dZoom = 1; }, 3250);
      next(full.length > 1 ? 3500 : 5200);
    }
    st.addEventListener("scroll", function () { clearTimeout(timer); clearTimeout(moving); moving = setTimeout(function () { next(60); }, 160); }, true);
    if (!window.IntersectionObserver) return;
    new IntersectionObserver(function (es) { var v = es[es.length - 1].isIntersecting; if (v === seen) return; seen = v; clearTimeout(timer); next(350); }, { threshold: 0.6 }).observe(st);
  }
  function mount() {
    fixOld();
    var f = document.querySelector("footer");
    if (f && f.parentNode) f.parentNode.insertBefore(sec, f); else document.body.appendChild(sec);
    document.body.appendChild(pop); document.body.appendChild(btn);
    var topZone = function () { document.documentElement.classList.toggle("snv-top", window.scrollY < window.innerHeight * 0.55 && !pop.classList.contains("open")); };
    topZone(); window.addEventListener("scroll", topZone, { passive: true });
    var fb = document.createElement("a"); fb.className = "snv-fbbtn"; fb.href = FB; fb.target = "_blank"; fb.rel = "noopener"; fb.title = "Facebook — " + FBN[0] + " / " + FBN[1]; fb.setAttribute("aria-label", fb.title); fb.innerHTML = FBI; document.body.appendChild(fb);
    var secs = [].filter.call(document.querySelectorAll("body > section, body > main > section"), function (x) { return x !== sec && x.offsetHeight > 0; });
    var at = [];
    if (secs.length) at.push(secs[0]);
    if (secs.length >= 5) at.push(secs[Math.floor(secs.length / 2)]);
    at.forEach(function (x) {
      var st = document.createElement("section"); st.className = "snv-strip"; x.parentNode.insertBefore(st, x.nextSibling); strips.push(st);
    });
    render();
    strips.forEach(showcase);
    new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    addEventListener("resize", function () { fit(sec); strips.forEach(fit); });
    if (document.fonts) document.fonts.ready.then(function () { fit(sec); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();

  /* Кнопка «Бібліотека альманахів» — лише там, де на головній сторінці сайту стоїть місце [data-snv-lib]
     (сторінки лауреатів, альманахи й грамоти такого місця не мають). */
  var LIBT = { uk: "Бібліотека альманахів", en: "Library of Almanacs", fr: "Bibliothèque des almanachs", de: "Almanach-Bibliothek", ja: "年鑑ライブラリー" };
  var LIBI = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v13"/></svg>';
  function libMount() {
    if (/\/(laureates|knyha|orden-knyha|planka)\//.test(location.pathname)) return;
    var spots = document.querySelectorAll("[data-snv-lib]");
    if (!spots.length) return;
    var lcss = document.createElement("style");
    lcss.textContent =
      ".snv-libwrap{position:relative;z-index:6;display:flex;justify-content:center;padding:12px 12px 4px}" +
      ".snv-libwrap[data-snv-lib=start]{justify-content:flex-start;padding:0 0 18px}" +
      ".snv-lib{position:relative;overflow:hidden;display:inline-flex;align-items:center;gap:9px;max-width:100%;padding:11px 20px 11px 14px;border-radius:999px;text-decoration:none;" +
      "background:linear-gradient(180deg,#f3d995,#c99a3e);color:#1a1405;font:700 14px/1.2 Montserrat,'Segoe UI',Arial,sans-serif;letter-spacing:.01em;" +
      "box-shadow:0 10px 30px rgba(0,0,0,.35),0 0 0 2px rgba(255,255,255,.35) inset;transition:transform .2s,filter .2s}" +
      ".snv-lib:hover{transform:translateY(-2px);filter:brightness(1.06)}" +
      ".snv-lib:focus-visible{outline:3px solid #fff;outline-offset:3px}" +
      ".snv-lib svg{flex:none}" +
      ".snv-lib span{white-space:nowrap;hyphens:none;-webkit-hyphens:none;overflow-wrap:normal;word-break:keep-all}" +
      ".snv-lib::after{content:'';position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-20deg);animation:snvLibGloss 5s ease-in-out infinite;pointer-events:none}" +
      "@keyframes snvLibGloss{0%,62%{left:-60%}100%{left:130%}}";
    document.head.appendChild(lcss);
    var links = [];
    [].forEach.call(spots, function (sp) {
      sp.classList.add("snv-libwrap");
      var a = document.createElement("a"); a.className = "snv-lib"; sp.appendChild(a); links.push(a);
    });
    function upd() {
      var l = (document.documentElement.lang || "uk").slice(0, 2), t = LIBT[l] || (l === "ru" ? LIBT.uk : LIBT.en);
      var q = (l === "uk" || l === "ru") ? "uk" : "en";
      links.forEach(function (a) { a.href = ROOT + "embassy/biblioteka/?lang=" + q; a.innerHTML = LIBI + "<span>" + t + "</span>"; a.setAttribute("lang", LIBT[l] ? l : q); });
    }
    upd();
    new MutationObserver(upd).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", libMount); else libMount();
})();
