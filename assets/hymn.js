/* Гімн Жіночій Величі — блок для сторінок премії «Велич Жінки України» */
(function () {
  var H = {
    uk: ["🎼 Як фінальний акорд вшанування", "Гімн Жіночій Величі", "На честь кожної лауреатки звучать слова, що уособлюють їхню незламну внутрішню красу:", "Голова ГО «Посольство культурної дипломатії», автор і керівник проєкту «Культурна дипломатія», розробник нагороди — Роман Володимирович Каширін"],
    en: ["🎼 The final chord of the honour", "Hymn to Women’s Greatness", "Words dedicated to every laureate (in Ukrainian):", "Head of the NGO “Embassy of Cultural Diplomacy”, author and leader of the “Cultural Diplomacy” project, creator of the award — Roman Kashyrin"],
    de: ["🎼 Der Schlussakkord der Ehrung", "Hymne an die Größe der Frau", "Worte für jede Preisträgerin (auf Ukrainisch):", "Vorsitzender der NGO „Botschaft der Kulturdiplomatie“, Autor und Leiter des Projekts „Kulturdiplomatie“, Schöpfer der Auszeichnung — Roman Kaschyrin"],
    fr: ["🎼 L’accord final de l’hommage", "Hymne à la grandeur des femmes", "Des mots dédiés à chaque lauréate (en ukrainien) :", "Président de l’ONG « Ambassade de la diplomatie culturelle », auteur et responsable du projet « Diplomatie culturelle », créateur de la distinction — Roman Kachyrine"]
  };
  var V = [
    "Ви — диво, що всесвіт наповнює змістом,<br>У Вашому серці — весна і тепло.<br>Ви світло несете зірковим намистом,<br>Де все навкруги в Вашу честь ожило.",
    "Ви — Велич України, її горда сила,<br>В Вас мудрість природи і вічний порив.<br>Це Ви розправляєте творчості крила,<br>Щоб кожен із нас справжнє щастя зустрів.",
    "Прийміть же цей Орден — як знак Вшанування,<br>Ця Зірка — то Ваш п’єдестал!<br>Ви — наше світло, і наше кохання,<br>Ви — справжній, найвищий в житті ідеал.",
    "Ви — гордість країни, свята і безкрая,<br>Вас вшанувати — душі полотно.<br>Ваш шлях — це мистецтво, що небо вінчає,<br>Лишаючи в спадок людству добро."
  ];
  var css = document.createElement("style");
  css.textContent = ".hymn-sec{padding:64px 0;background:radial-gradient(ellipse at 50% 0%,#1c3358 0%,#0d1b2e 70%);color:#f3ecd9;text-align:center;position:relative;z-index:1}" +
    ".hymn-sec .hw{width:min(680px,92%);margin:0 auto;padding:30px 24px;border-radius:20px;border:1px solid rgba(201,164,92,.45);background:rgba(255,255,255,.04)}" +
    ".hymn-sec .he{font:700 12px/1.3 Montserrat,Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#c9a45c}" +
    ".hymn-sec h2{font-family:'Cormorant Garamond',Georgia,serif;font-size:clamp(1.8rem,5vw,2.4rem);color:#fff;margin:8px 0 10px}" +
    ".hymn-sec .hl,.hymn-sec .ha{font:500 .95rem/1.6 Montserrat,Arial,sans-serif;color:#c9d0da}" +
    ".hymn-sec .hv{font-family:'Cormorant Garamond',Georgia,serif;font-style:italic;font-size:clamp(1.1rem,3.6vw,1.3rem);line-height:1.6;margin:18px 0;color:#f0e6c8}" +
    ".hymn-sec .ha{margin-top:20px}";
  document.head.appendChild(css);
  var sec = document.createElement("section");
  sec.className = "hymn-sec"; sec.id = "hymn";
  function lg() { var l = (document.documentElement.lang || "uk").slice(0, 2); return H[l] ? l : "en"; }
  function render() {
    var t = H[lg()];
    sec.innerHTML = '<div class="hw"><div class="he">' + t[0] + '</div><h2>' + t[1] + '</h2><p class="hl">' + t[2] + '</p>' +
      V.map(function (v) { return '<p class="hv">' + v + '</p>'; }).join("") + '<p class="ha">' + t[3] + '</p></div>';
  }
  function place() {
    if (document.getElementById("hymn")) return;
    var f = document.querySelector("#our-sites") || document.querySelector("footer");
    if (f) f.parentNode.insertBefore(sec, f); else document.body.appendChild(sec);
    render();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", place); else place();
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
