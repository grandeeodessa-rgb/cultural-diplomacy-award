/* Перекладач на сторінці Посольства: розділ #translator, кнопки в меню (#nTrA) і на першому екрані (#ctaTr).
   Переклад виконує безкоштовна служба MyMemory (api.mymemory.translated.net) просто з браузера відвідувача: без ключа,
   денна межа знаків — окрема на кожного відвідувача. Список мов береться з #langs. Російську до списку не додавати.
   T: [назва, гасло, підказка у вікні, визначити мову, перекласти, копіювати, скопійовано, збій, розділ] */
(function () {
  var T = {
    uk: ["Перекладач", "Слово, що єднає народи", "Напишіть слово або текст…", "Визначити мову", "Перекласти", "Копіювати", "Скопійовано", "Переклад зараз недоступний. Спробуйте трохи пізніше."],
    en: ["Translator", "The word that unites nations", "Type a word or text…", "Detect language", "Translate", "Copy", "Copied", "Translation is unavailable right now. Please try again a little later."],
    de: ["Übersetzer", "Das Wort, das Völker vereint", "Wort oder Text eingeben…", "Sprache erkennen", "Übersetzen", "Kopieren", "Kopiert", "Die Übersetzung ist gerade nicht verfügbar. Bitte versuchen Sie es etwas später."],
    fr: ["Traducteur", "Le mot qui unit les peuples", "Saisissez un mot ou un texte…", "Détecter la langue", "Traduire", "Copier", "Copié", "La traduction est indisponible pour le moment. Réessayez un peu plus tard."],
    es: ["Traductor", "La palabra que une a los pueblos", "Escriba una palabra o un texto…", "Detectar idioma", "Traducir", "Copiar", "Copiado", "La traducción no está disponible ahora. Inténtelo un poco más tarde."],
    it: ["Traduttore", "La parola che unisce i popoli", "Scrivi una parola o un testo…", "Rileva lingua", "Traduci", "Copia", "Copiato", "La traduzione non è disponibile al momento. Riprova più tardi."],
    pt: ["Tradutor", "A palavra que une os povos", "Escreva uma palavra ou um texto…", "Detetar idioma", "Traduzir", "Copiar", "Copiado", "A tradução não está disponível agora. Tente um pouco mais tarde."],
    pl: ["Tłumacz", "Słowo, które łączy narody", "Wpisz słowo lub tekst…", "Wykryj język", "Przetłumacz", "Kopiuj", "Skopiowano", "Tłumaczenie jest teraz niedostępne. Spróbuj nieco później."],
    nl: ["Vertaler", "Het woord dat volkeren verbindt", "Typ een woord of tekst…", "Taal herkennen", "Vertalen", "Kopiëren", "Gekopieerd", "De vertaling is nu niet beschikbaar. Probeer het later opnieuw."],
    ro: ["Traducător", "Cuvântul care unește popoarele", "Scrieți un cuvânt sau un text…", "Detectează limba", "Traduceți", "Copiați", "Copiat", "Traducerea nu este disponibilă acum. Încercați puțin mai târziu."],
    cs: ["Překladač", "Slovo, které spojuje národy", "Napište slovo nebo text…", "Rozpoznat jazyk", "Přeložit", "Kopírovat", "Zkopírováno", "Překlad teď není dostupný. Zkuste to prosím později."],
    tr: ["Çevirmen", "Halkları birleştiren söz", "Bir kelime veya metin yazın…", "Dili algıla", "Çevir", "Kopyala", "Kopyalandı", "Çeviri şu anda kullanılamıyor. Lütfen biraz sonra tekrar deneyin."],
    ka: ["მთარგმნელი", "სიტყვა, რომელიც ხალხებს აერთიანებს", "დაწერეთ სიტყვა ან ტექსტი…", "ენის ამოცნობა", "თარგმნა", "კოპირება", "დაკოპირდა", "თარგმანი ახლა მიუწვდომელია. სცადეთ ცოტა მოგვიანებით."],
    hy: ["Թարգմանիչ", "Խոսքը, որ միավորում է ժողովուրդներին", "Գրեք բառ կամ տեքստ…", "Որոշել լեզուն", "Թարգմանել", "Պատճենել", "Պատճենված է", "Թարգմանությունն այժմ հասանելի չէ։ Փորձեք մի փոքր ուշ։"],
    he: ["מתרגם", "המילה שמאחדת עמים", "הקלידו מילה או טקסט…", "זיהוי שפה", "תרגום", "העתקה", "הועתק", "התרגום אינו זמין כרגע. נסו שוב מעט מאוחר יותר."],
    ar: ["المترجم", "الكلمة التي توحّد الشعوب", "اكتب كلمة أو نصًا…", "اكتشاف اللغة", "ترجمة", "نسخ", "تم النسخ", "الترجمة غير متاحة الآن. يُرجى المحاولة لاحقًا."],
    hi: ["अनुवादक", "वह शब्द जो राष्ट्रों को जोड़ता है", "कोई शब्द या पाठ लिखें…", "भाषा पहचानें", "अनुवाद करें", "कॉपी करें", "कॉपी हो गया", "अनुवाद अभी उपलब्ध नहीं है। कृपया थोड़ी देर बाद प्रयास करें।"],
    zh: ["翻译", "联结各国人民的话语", "请输入单词或文本…", "检测语言", "翻译", "复制", "已复制", "翻译暂时不可用，请稍后再试。"],
    "zh-TW": ["翻譯", "聯結各國人民的話語", "請輸入單字或文字…", "偵測語言", "翻譯", "複製", "已複製", "翻譯暫時無法使用，請稍後再試。"],
    ja: ["翻訳", "人々を結ぶ言葉", "単語または文章を入力…", "言語を検出", "翻訳する", "コピー", "コピーしました", "現在、翻訳をご利用いただけません。しばらくしてからお試しください。"],
    ko: ["번역기", "민족을 하나로 잇는 말", "단어나 문장을 입력하세요…", "언어 감지", "번역하기", "복사", "복사됨", "지금은 번역을 이용할 수 없습니다. 잠시 후 다시 시도해 주세요."],
    no: ["Oversetter", "Ordet som forener folkeslag", "Skriv et ord eller en tekst…", "Finn språk", "Oversett", "Kopier", "Kopiert", "Oversettelsen er ikke tilgjengelig nå. Prøv igjen litt senere."],
    fi: ["Kääntäjä", "Sana, joka yhdistää kansat", "Kirjoita sana tai teksti…", "Tunnista kieli", "Käännä", "Kopioi", "Kopioitu", "Käännös ei ole nyt saatavilla. Yritä hetken kuluttua uudelleen."],
    sv: ["Översättare", "Ordet som förenar folken", "Skriv ett ord eller en text…", "Identifiera språk", "Översätt", "Kopiera", "Kopierat", "Översättningen är inte tillgänglig just nu. Försök igen lite senare."],
    bg: ["Преводач", "Словото, което обединява народите", "Напишете дума или текст…", "Разпознаване на езика", "Преведи", "Копирай", "Копирано", "Преводът в момента не е достъпен. Опитайте малко по-късно."],
    hu: ["Fordító", "A szó, amely összeköti a népeket", "Írjon be egy szót vagy szöveget…", "Nyelv felismerése", "Fordítás", "Másolás", "Másolva", "A fordítás most nem érhető el. Próbálja meg kicsit később."],
    az: ["Tərcüməçi", "Xalqları birləşdirən söz", "Söz və ya mətn yazın…", "Dili müəyyən et", "Tərcümə et", "Kopyala", "Kopyalandı", "Tərcümə hazırda əlçatan deyil. Bir az sonra yenidən cəhd edin."],
    lt: ["Vertėjas", "Žodis, vienijantis tautas", "Įrašykite žodį ar tekstą…", "Atpažinti kalbą", "Versti", "Kopijuoti", "Nukopijuota", "Vertimas šiuo metu neprieinamas. Pabandykite šiek tiek vėliau."],
    lv: ["Tulkotājs", "Vārds, kas vieno tautas", "Ierakstiet vārdu vai tekstu…", "Noteikt valodu", "Tulkot", "Kopēt", "Nokopēts", "Tulkojums pašlaik nav pieejams. Mēģiniet nedaudz vēlāk."],
    et: ["Tõlkija", "Sõna, mis ühendab rahvaid", "Kirjutage sõna või tekst…", "Tuvasta keel", "Tõlgi", "Kopeeri", "Kopeeritud", "Tõlge pole praegu saadaval. Proovige veidi hiljem uuesti."],
    da: ["Oversætter", "Ordet, der forener folkene", "Skriv et ord eller en tekst…", "Find sprog", "Oversæt", "Kopiér", "Kopieret", "Oversættelsen er ikke tilgængelig lige nu. Prøv igen lidt senere."],
    sk: ["Prekladač", "Slovo, ktoré spája národy", "Napíšte slovo alebo text…", "Rozpoznať jazyk", "Preložiť", "Kopírovať", "Skopírované", "Preklad teraz nie je dostupný. Skúste to o chvíľu neskôr."],
    el: ["Μεταφραστής", "Ο λόγος που ενώνει τους λαούς", "Γράψτε μια λέξη ή ένα κείμενο…", "Εντοπισμός γλώσσας", "Μετάφραση", "Αντιγραφή", "Αντιγράφηκε", "Η μετάφραση δεν είναι διαθέσιμη τώρα. Δοκιμάστε λίγο αργότερα."],
    hr: ["Prevoditelj", "Riječ koja spaja narode", "Upišite riječ ili tekst…", "Prepoznaj jezik", "Prevedi", "Kopiraj", "Kopirano", "Prijevod trenutačno nije dostupan. Pokušajte malo kasnije."],
    sl: ["Prevajalnik", "Beseda, ki združuje narode", "Vpišite besedo ali besedilo…", "Zaznaj jezik", "Prevedi", "Kopiraj", "Kopirano", "Prevod trenutno ni na voljo. Poskusite malo pozneje."],
    ga: ["Aistritheoir", "An focal a aontaíonn náisiúin", "Scríobh focal nó téacs…", "Aithin an teanga", "Aistrigh", "Cóipeáil", "Cóipeáilte", "Níl an t-aistriúchán ar fáil faoi láthair. Bain triail eile as ar ball."],
    mt: ["Traduttur", "Il-kelma li tgħaqqad il-popli", "Ikteb kelma jew test…", "Agħraf il-lingwa", "Ittraduċi", "Ikkopja", "Ikkupjat", "It-traduzzjoni mhix disponibbli bħalissa. Erġa’ pprova ftit aktar tard."],
    lb: ["Iwwersetzer", "D’Wuert, dat d’Vëlker vereent", "Gitt e Wuert oder en Text an…", "Sprooch erkennen", "Iwwersetzen", "Kopéieren", "Kopéiert", "D’Iwwersetzung ass elo net disponibel. Probéiert et e bësse méi spéit."],
    ca: ["Traductor", "La paraula que uneix els pobles", "Escriviu una paraula o un text…", "Detecta la llengua", "Tradueix", "Copia", "Copiat", "La traducció no està disponible ara. Torneu-ho a provar més tard."],
    is: ["Þýðandi", "Orðið sem sameinar þjóðir", "Sláðu inn orð eða texta…", "Greina tungumál", "Þýða", "Afrita", "Afritað", "Þýðing er ekki tiltæk núna. Reyndu aftur aðeins síðar."],
    sq: ["Përkthyesi", "Fjala që bashkon popujt", "Shkruani një fjalë ose tekst…", "Zbulo gjuhën", "Përkthe", "Kopjo", "U kopjua", "Përkthimi nuk është i disponueshëm tani. Provoni pak më vonë."],
    mk: ["Преведувач", "Зборот што ги обединува народите", "Напишете збор или текст…", "Препознај јазик", "Преведи", "Копирај", "Копирано", "Преводот моментално не е достапен. Обидете се малку подоцна."],
    bs: ["Prevodilac", "Riječ koja spaja narode", "Upišite riječ ili tekst…", "Prepoznaj jezik", "Prevedi", "Kopiraj", "Kopirano", "Prijevod trenutno nije dostupan. Pokušajte malo kasnije."],
    cnr: ["Prevodilac", "Riječ koja spaja narode", "Upišite riječ ili tekst…", "Prepoznaj jezik", "Prevedi", "Kopiraj", "Kopirano", "Prevod trenutno nije dostupan. Pokušajte malo kasnije."],
    crh: ["Tercüman", "Halqlarnı birleştirgen söz", "Söz ya da metin yazıñız…", "Tilni belgile", "Tercime et", "Kopiyala", "Kopiyalandı", "Tercime şimdi irişilmez. Biraz soñra tekrar deñeñiz."]
  };
  T["ro-MD"] = T.ro;
  var API = { cnr: "sr-ME", "ro-MD": "ro", zh: "zh-CN", pt: "pt-PT" }, AUTO = "Autodetect";
  var ICO = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5.5h10M8 3.5v2M11 5.5c-.8 4-3.6 7-7.5 8.6M5.4 8.4c1.2 2.4 3.4 4.4 6.1 5.6M12.2 20.5l4.3-10 4.3 10M13.7 17.2h5.6"/></svg>';
  var $ = function (id) { return document.getElementById(id); };

  var st = document.createElement("style");
  st.textContent =
    ".btn-tr,nav.menu a.ntr{position:relative;overflow:hidden;background:linear-gradient(180deg,#8e4fc4 0%,#5b2590 55%,#3a1463 100%);color:#fff4d2;border:1.5px solid #f0d696;box-shadow:0 12px 30px rgba(120,60,190,.42),0 0 0 1px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.3);text-shadow:0 1px 2px rgba(0,0,0,.35)}" +
    ".btn-tr::after,nav.menu a.ntr::after{content:'';position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.5),transparent);transform:skewX(-20deg);animation:trGloss 5s ease-in-out 3.5s infinite;pointer-events:none}" +
    "@keyframes trGloss{0%,62%{left:-60%}100%{left:130%}}" +
    ".btn-tr:hover,nav.menu a.ntr:hover{filter:brightness(1.1);color:#fff}" +
    ".btn-tr svg{width:24px;height:24px;flex:none;color:#f0d696}.btn-tr span,nav.menu a.ntr span{white-space:nowrap}" +
    "nav.menu a.ntr{display:inline-flex;align-items:center;gap:7px}nav.menu a.ntr svg{width:19px;height:19px;flex:none;color:#f0d696}" +
    "nav.menu a.ntr:hover{background:linear-gradient(180deg,#9c5cd3 0%,#692da5 55%,#441874 100%)}" +
    "@media(max-width:1800px){nav.menu a.ntr{justify-content:center;margin:0 0 8px;font-size:1rem;padding:13px 16px}}" +
    "#translator{scroll-margin-top:66px}#translator *{hyphens:none;-webkit-hyphens:none}" +
    ".trb{max-width:980px;margin:0 auto;padding:clamp(14px,2.6vw,26px);border-radius:22px;background:var(--panel);border:1px solid var(--gold);box-shadow:0 24px 60px rgba(0,0,0,.45),0 0 40px rgba(212,175,95,.12)}" +
    ".trl{display:grid;grid-template-columns:minmax(0,1fr) 48px minmax(0,1fr);gap:10px;align-items:center;margin-bottom:12px}" +
    ".trl select{min-width:0;text-overflow:ellipsis;font-weight:600;min-height:48px}.trl option{color:#111;background:#fff}" +
    ".trx{width:48px;height:48px;border-radius:50%;border:1px solid var(--gold);background:rgba(212,175,95,.14);color:var(--gold2);font-size:1.35rem;line-height:1;cursor:pointer}.trx:hover{background:var(--gold);color:#1a1405}" +
    "@media(max-width:700px){.trl{grid-template-columns:minmax(0,1fr) 48px}.trl #trFrom,.trl #trTo{grid-column:1}.trl .trx{grid-column:2;grid-row:1/3}}" +
    ".trg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}@media(max-width:700px){.trg{grid-template-columns:1fr}}" +
    ".trg textarea{display:block;font-size:1.15rem;line-height:1.5;min-height:150px;resize:none;overflow:hidden;overflow-wrap:break-word}" +
    ".trg #trOut{background:rgba(212,175,95,.09);border-color:var(--gold);color:#fff}#trOut.wait{opacity:.5}" +
    ".trf{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px;min-height:50px;flex-wrap:wrap}" +
    ".trf small{color:var(--mute);font-size:.8rem}.trf>div{display:flex;gap:8px}" +
    ".trs{min-height:44px;padding:0 16px;border-radius:999px;border:1px solid var(--line);background:rgba(255,255,255,.06);color:var(--ink);font:600 .85rem var(--sans);cursor:pointer}.trs:hover{border-color:var(--gold)}.trs[hidden]{display:none}" +
    ".tre{margin-top:12px;color:#ffd9b0;font-size:.95rem}.trm{margin-top:14px;text-align:center;font-size:.75rem;color:var(--mute)}";
  document.head.appendChild(st);

  $("nTrA").insertAdjacentHTML("afterbegin", ICO); $("ctaTr").insertAdjacentHTML("afterbegin", ICO);
  $("translator").innerHTML =
    '<div class="w"><div class="head"><h2 id="trH"></h2><p class="lead" id="trP"></p></div><div class="trb">' +
    '<div class="trl"><select id="trFrom"></select><button type="button" class="trx" id="trX" aria-label="⇄">⇄</button><select id="trTo"></select></div>' +
    '<div class="trg"><div><textarea id="trIn" maxlength="1000" dir="auto"></textarea><div class="trf"><small id="trN">0 / 1000</small><button type="button" class="btn btn-gold" id="trGo"></button></div></div>' +
    '<div><textarea id="trOut" readonly dir="auto"></textarea><div class="trf"><span></span><div><button type="button" class="trs" id="trSay" aria-label="🔊" hidden>🔊</button><button type="button" class="trs" id="trCp" hidden></button></div></div></div></div>' +
    '<div class="tre" id="trE" role="status" hidden></div></div><div class="trm"><a href="https://mymemory.translated.net/" target="_blank" rel="noopener">MyMemory</a></div></div>';

  var from = $("trFrom"), to = $("trTo"), inp = $("trIn"), out = $("trOut"), t = T.uk, touched = false, seq = 0, timer, found = "", cache = {};
  /* мови сайту + латина (лише в перекладачі, одразу після української) */
  var opts = $("langs").innerHTML.replace("</option>", '</option><option value="la">🏛️ Latina</option>');
  from.innerHTML = '<option value="' + AUTO + '"></option>' + opts; to.innerHTML = opts;
  function api(c) { return API[c] || c; }
  function grow(e) { e.style.height = "auto"; e.style.height = e.scrollHeight + 2 + "px"; }
  function bytes(s) { return new TextEncoder().encode(s).length; }
  /* служба приймає до 500 байтів за раз: довгий рядок ділиться між реченнями, а потім між словами */
  function parts(line) {
    var r = [], cur = "";
    (line.match(/[^.!?…。！？]+[.!?…。！？]*\s*|[.!?…。！？]+\s*/g) || []).forEach(function (s) {
      (bytes(s) > 480 ? s.match(/\S+\s*|\s+/g) : [s]).forEach(function (w) {
        (bytes(w) > 480 ? w.match(/[\s\S]{1,110}/gu) : [w]).forEach(function (x) { if (cur && bytes(cur + x) > 480) { r.push(cur); cur = ""; } cur += x; });
      });
    });
    if (cur) r.push(cur);
    return r;
  }
  function plain(s) { var e = document.createElement("textarea"); e.innerHTML = s; return e.value; }
  function ask(q, a, b) {
    q = q.trim(); var k = a + "|" + b + "|" + q;
    if (!q || a === b) return Promise.resolve(q);
    if (cache[k]) { if (cache[k].d) found = cache[k].d; return Promise.resolve(cache[k].s); }
    return fetch("https://api.mymemory.translated.net/get?q=" + encodeURIComponent(q) + "&langpair=" + encodeURIComponent(a + "|" + b)).then(function (r) { return r.json(); }).then(function (j) {
      var d = j.responseData || {}, s = d.translatedText || "";
      if (/DISTINCT LANGUAGES/i.test(s + (j.responseDetails || ""))) return q;
      if (+j.responseStatus !== 200 || j.quotaFinished || !s || /^MYMEMORY WARNING/i.test(s)) throw 0;
      s = plain(s).trim(); if (d.detectedLanguage) found = d.detectedLanguage;
      cache[k] = { s: s, d: d.detectedLanguage }; return s;
    });
  }
  function voice() {
    if (!window.speechSynthesis) return null;
    var c = to.value === "no" ? "nb" : to.value.toLowerCase().slice(0, to.value === "zh-TW" ? 5 : 2);
    if (to.value === "la" || to.value === "cnr" || to.value === "crh") return null;
    return speechSynthesis.getVoices().filter(function (v) { var l = v.lang.toLowerCase().replace("_", "-"); return l.indexOf(c) === 0 || (c === "nb" && l.indexOf("no") === 0); })[0] || null;
  }
  function show(s) { out.value = s; grow(out); $("trCp").hidden = !s; $("trCp").textContent = t[5]; $("trSay").hidden = !s || !voice(); }
  function run() {
    clearTimeout(timer); var id = ++seq, text = inp.value;
    $("trE").hidden = true; out.classList.remove("wait");
    if (!text.trim()) { show(""); return; }
    found = ""; out.classList.add("wait");
    var a = from.value === AUTO ? AUTO : api(from.value), b = api(to.value);
    /* рядки лишаються рядками; частини йдуть по черзі, щоб не перевантажити службу */
    text.split("\n").reduce(function (p, line) {
      return p.then(function (acc) {
        return parts(line).reduce(function (p2, x) { return p2.then(function (l) { if (id !== seq) throw 1; return ask(x, a, b).then(function (s) { l.push(s); return l; }); }); }, Promise.resolve([]))
          .then(function (l) { acc.push(l.join(/^(zh|ja)/.test(b) ? "" : " ")); return acc; });
      });
    }, Promise.resolve([])).then(function (r) { if (id === seq) { out.classList.remove("wait"); show(r.join("\n")); } },
      function () { if (id === seq) { out.classList.remove("wait"); show(""); $("trE").hidden = false; } });
  }
  inp.addEventListener("input", function () { grow(inp); $("trN").textContent = inp.value.length + " / 1000"; clearTimeout(timer); if (inp.value.trim()) timer = setTimeout(run, 1000); else run(); });
  $("trGo").addEventListener("click", run);
  [from, to].forEach(function (e) { e.addEventListener("change", function () { touched = true; run(); }); });
  $("trX").addEventListener("click", function () {
    touched = true; var a = from.value, b = to.value, s = out.value;
    if (a === AUTO) { a = found.toLowerCase().slice(0, 2); if (![].some.call(to.options, function (o) { return o.value === a; })) a = b === "uk" ? "en" : "uk"; }
    from.value = b; to.value = a;
    if (s) { inp.value = s.slice(0, 1000); grow(inp); $("trN").textContent = inp.value.length + " / 1000"; }
    run();
  });
  $("trCp").addEventListener("click", function () {
    var ok = function () { $("trCp").textContent = "✓ " + t[6]; setTimeout(function () { $("trCp").textContent = t[5]; }, 1600); };
    var old = function () { out.select(); if (document.execCommand("copy")) ok(); };
    navigator.clipboard ? navigator.clipboard.writeText(out.value).then(ok, old) : old();
  });
  $("trSay").addEventListener("click", function () { var v = voice(); if (!v) return; speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(out.value); u.voice = v; u.lang = v.lang; speechSynthesis.speak(u); });
  if (window.speechSynthesis && speechSynthesis.addEventListener) speechSynthesis.addEventListener("voiceschanged", function () { $("trSay").hidden = !out.value || !voice(); });

  function upd() {
    var l = document.documentElement.lang || "uk", sky = window.Sky && Sky.live;
    t = T[l] || T.en; if (sky) t = t.map(function (x) { return Sky.tr(x); });
    $("nTr").textContent = $("ctaTrT").textContent = $("trH").textContent = t[0];
    $("trP").textContent = t[1]; inp.placeholder = t[2]; inp.setAttribute("aria-label", t[2]); out.setAttribute("aria-label", t[0]);
    from.options[0].textContent = "✨ " + t[3]; $("trGo").textContent = t[4]; $("trCp").textContent = t[5]; $("trE").textContent = t[7];
    if (!touched && !inp.value) { from.value = sky ? AUTO : l; to.value = l === "uk" && !sky ? "en" : "uk"; }
  }
  upd(); grow(inp); grow(out);
  new MutationObserver(upd).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
