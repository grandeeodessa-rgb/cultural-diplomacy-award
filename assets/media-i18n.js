/* Підписи спільного блоку відео й фото (засновник, церемонії), які стоять у розмітці українською.
   Перекладає їх за мовою сторінки (атрибут html lang) і повертає українську при поверненні на УКР.
   Мови без власного рядка показують англійську. */
(function () {
  var D = {
    "«Час української пісні»": { en: "“The Hour of Ukrainian Song”", de: "„Die Stunde des ukrainischen Liedes“", fr: "« L’Heure de la chanson ukrainienne »", ja: "「ウクライナの歌の時間」" },
    "Facebook · Посольство культурної дипломатії": { en: "Facebook · Embassy of Cultural Diplomacy", de: "Facebook · Botschaft der Kulturdiplomatie", fr: "Facebook · Ambassade de la diplomatie culturelle", ja: "Facebook · 文化外交大使館" },
    "Наталія Багмут": { en: "Nataliia Bahmut", ja: "ナタリア・バフムト" },
    "і Роман Каширін": { en: "and Roman Kashyrin", de: "und Roman Kashyrin", fr: "et Roman Kashyrin", ja: "とロマン・カシリン" },
    "Міжнародна премія": { en: "International Award", de: "Internationaler Preis", fr: "Prix international", ja: "国際賞" },
    "«Культурна дипломатія»": { en: "“Cultural Diplomacy”", de: "„Kulturdiplomatie“", fr: "« Diplomatie culturelle »", ja: "「文化外交」" },
    "Спецрепортаж з церемонії": { en: "Special report from the ceremony", de: "Sonderbericht von der Zeremonie", fr: "Reportage spécial de la cérémonie", ja: "授賞式の特別ルポ" },
    "2022 року": { en: "of 2022", de: "2022", fr: "de 2022", ja: "（2022年）" },
    "Спецрепортаж 2022 року": { en: "Special report, 2022", de: "Sonderbericht 2022", fr: "Reportage spécial 2022", ja: "特別ルポ（2022年）" },
    "Спецрепортаж": { en: "Special report", de: "Sonderbericht", fr: "Reportage spécial", ja: "特別ルポ" },
    "Анатолій Солов’яненко": { en: "Anatolii Solovianenko", ja: "アナトリー・ソロヴィヤネンコ" },
    "Головний режисер": { en: "Chief Director", de: "Chefregisseur", fr: "Metteur en scène principal", ja: "首席演出家" },
    "Національної опери України,": { en: "of the National Opera of Ukraine,", de: "der Nationaloper der Ukraine,", fr: "de l’Opéra national d’Ukraine,", ja: "ウクライナ国立歌劇場、" },
    "народний артист України": { en: "People’s Artist of Ukraine", de: "Volkskünstler der Ukraine", fr: "Artiste du peuple d’Ukraine", ja: "ウクライナ人民芸術家" }
  };
  var O = new WeakMap(), SKIP = "script,style,textarea,select,option,[class*=snv]:not(html)";
  function lang() { var l = (document.documentElement.lang || "uk").toLowerCase(); return l.slice(0, 2); }
  function pick(e, l) { return e[l] || e.en; }
  function run() {
    var l = lang(), w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (n) {
      var p = n.parentElement; if (!p || p.closest(SKIP)) return;
      var o = O.get(n), src = o !== undefined ? o : n.nodeValue, k = src.replace(/ /g, " ").trim(), e = D[k];
      if (!e) return;
      if (o === undefined) O.set(n, src);
      var v = l === "uk" || l === "ru" ? src : src.replace(src.trim(), pick(e, l));
      if (n.nodeValue !== v) n.nodeValue = v;
    });
  }
  function start() { run(); new MutationObserver(run).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
