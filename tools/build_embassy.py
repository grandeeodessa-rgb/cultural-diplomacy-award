import json,re
R=json.load(open('/home/claude/work/reg.json'))
for r in R: r['l']=r['l'].replace('&amp;','& ').replace('  ',' ')
tpl=open('/home/claude/work/embassy_template.html').read()
tpl=tpl.replace('<b>2010</b><span data-t="sSince">','<b>4</b><span data-t="sSince">')
ORG='Посольство культурної дипломатії'
T={
"uk":dict(title="Посольство культурної дипломатії — громадська організація",brand='<span class="ln">Посольство</span><span class="ln">культурної дипломатії</span>',brandSub="Громадська організація",
nAbout="Про нас",nAwards="Нагороди",nLaur="Лауреати",nDipl="Культурні дипломати",nFounder="Засновник",nMedia="Медіа",nContact="Контакти",
h1=f'<span class="ln">Посольство</span><span class="ln">культурної дипломатії</span>',sub="Громадська організація · Україна",motto="Культура — мова, якою Україна говорить зі світом",
ctaAwards="Наші нагороди",ctaLaur="Реєстр лауреатів",sAwards="нагородних програм",sLaur="лауреатів на сайті",sCountries="країн",sSince="мови сайту",
abEb="Про організацію",abH="Місія",abP="Ми відзначаємо людей, які гідно представляють Україну у світі, зміцнюють культурні зв’язки між народами та примножують надбання культури, мистецтва, науки, спорту, журналістики й дипломатії.",
fStatus="Статус",fStatusV="Громадська організація",fReg="Реєстрація",fRegV="Рішення № 923 від 13.03.2025",fHead="Голова",fHeadV="Роман Каширін",fCity="Місто",fCityV="Київ",
dirH="Напрями діяльності",dirs=[["🎭","Культура та мистецтво"],["🔬","Наука та медицина"],["🏅","Спорт"],["📰","Журналістика"],["🤝","Культурна дипломатія та міжнародний обмін"],["🏆","Міжнародні премії, ордени та номінації"]],
awEb="Нагородні програми",awH="Наші нагороди",awP="Кожна програма має власний сайт із положенням, лауреатами та формою подання кандидатури.",open="Відкрити сайт →",
aw={"cd":["Премія та орден","Міжнародна премія","«Культурна дипломатія»","Премія та Всесвітній орден Золотої Зірки культурної дипломатії."],
"credo":["Орден","Всесвітній орден Золотої Зірки","«Кредо»","Орден «Кредо-до-зірок (Credo-ad-Astra)», патент № 25764."],
"velich":["Премія та орден","Міжнародна премія","«Велич Жінки України»","Премія та Всесвітній орден зірки «Велич Жінки України»."],
"hip":["Орден","Всесвітній орден Гіппократа","«Гранд Доктор»","Відзнака для лікарів і науковців у галузі медицини."],
"go":["Премія та орден","Всесвітній орден","«Гранди Одеси»","Для тих, хто зробив видатний внесок у процвітання Одеси."],
"sign":["Почесний знак","Почесний знак","«Культурний дипломат»","Складова премії «Культурна дипломатія», з посвідченням."]},
lEb="Реєстр",lH="Лауреати",lP="Кожна картка веде на особисту сторінку лауреата з рішенням, дипломом і нагородами.",search="Пошук за ім’ям…",all="Усі",found="Знайдено: {n}",
kinds={"cd":"Культурна дипломатія","credo":"Орден «Кредо»","velich":"Велич Жінки України","hip":"Орден Гіппократа","go":"Гранди Одеси"},
dEb="Культурні дипломати",dH="Вірчі грамоти",dP="Організація призначає культурних дипломатів, які представляють її за кордоном.",
powers=[["📜","Вірча грамота з номером і строком дії"],["<img src='../assets/icons/badge-cd.png' alt='' style='height:1.6em;width:1.6em;vertical-align:-0.35em;display:inline-block;filter:drop-shadow(0 1px 2px rgba(0,0,0,.3))'>","Почесна відзнака та посвідчення"],["🌍","Представництво організації за кордоном"]],
dCard2="Вірча грамота № 098 від 01.12.2026, чинна до 01.12.2027.",dCard="Вірча грамота № 012 від 01.07.2026, чинна до 01.07.2036.",dMore="Переглянути грамоту →",
foEb="Засновник і голова",foP="Засновник громадської організації «Посольство культурної дипломатії», автор нагородних програм, ордена «Кредо» та премії «Культурна дипломатія».",foBtn="Інтерв’ю та відео",
mEb="Медіа",mH="Відео та фото",v5="Відео «Посольства культурної дипломатії»",v1="Інтерв’ю засновника",v2="Церемонія нагородження",v3="Оголошення нагород",v4="Ювілей премії",
cEb="Контакти",cH="Подати кандидатуру",cP="Запропонуйте гідну людину до нагородження. Ми розглянемо подання та зв’яжемося з вами.",cFb="📘 Facebook — Посольство культурної дипломатії",
fName="Ім’я та прізвище кандидата",fCountry="Країна",fAward="Нагорода",fContact="Ваш телефон або e-mail",fAbout="Коротко про кандидата",
fConsent="Я погоджуюся на обробку та публікацію наданих даних і фото на сайті організації.",fSend="Надіслати",fOk="Дякуємо! Подання надіслано.",
awOpts=["Премія «Культурна дипломатія»","Орден «Кредо»","Премія «Велич Жінки України»","Орден Гіппократа","Почесний знак «Культурний дипломат»"],
foot=f'<span class="ln">Громадська організація</span><span class="ln">«{ORG}»</span>'),
"en":dict(title="Embassy of Cultural Diplomacy — public organization",brand='<span class="ln">Embassy of</span><span class="ln">Cultural Diplomacy</span>',brandSub="Public organization",
nAbout="About",nAwards="Awards",nLaur="Laureates",nDipl="Cultural diplomats",nFounder="Founder",nMedia="Media",nContact="Contact",
h1='<span class="ln">Embassy of</span><span class="ln">Cultural Diplomacy</span>',sub="Public organization · Ukraine",motto="Culture is the language Ukraine speaks to the world",
ctaAwards="Our awards",ctaLaur="Laureate registry",sAwards="award programmes",sLaur="laureates on the site",sCountries="countries",sSince="site languages",
abEb="About us",abH="Mission",abP="We honour people who represent Ukraine worthily in the world, strengthen cultural ties between nations and enrich culture, art, science, sport, journalism and diplomacy.",
fStatus="Status",fStatusV="Public organization",fReg="Registration",fRegV="Decision No. 923 of 13.03.2025",fHead="Head",fHeadV="Roman Kashyrin",fCity="City",fCityV="Kyiv",
dirH="Areas of work",dirs=[["🎭","Culture and art"],["🔬","Science and medicine"],["🏅","Sport"],["📰","Journalism"],["🤝","Cultural diplomacy and international exchange"],["🏆","International awards, orders and nominations"]],
awEb="Award programmes",awH="Our awards",awP="Each programme has its own site with its regulations, laureates and a nomination form.",open="Open site →",
aw={"cd":["Award and order","International Award","“Cultural Diplomacy”","The award and the World Order of the Golden Star of Cultural Diplomacy."],
"credo":["Order","World Order of the Golden Star","“Credo”","The “Credo-ad-Astra” order, patent No. 25764."],
"velich":["Award and order","International Award","“Greatness of the Woman of Ukraine”","The award and the World Order of the Star “Greatness of the Woman of Ukraine”."],
"hip":["Order","World Order of Hippocrates","“Grand Doctor”","An honour for physicians and medical scientists."],
"go":["Award and Order","World Order","“Grandees of Odessa”","For an outstanding contribution to the prosperity of Odesa."],
"sign":["Badge of honour","Badge of Honour","“Cultural Diplomat”","Part of the “Cultural Diplomacy” award, with a certificate."]},
lEb="Registry",lH="Laureates",lP="Each card opens the laureate’s personal page with the decision, diploma and awards.",search="Search by name…",all="All",found="Found: {n}",
kinds={"cd":"Cultural Diplomacy","credo":"Order “Credo”","velich":"Greatness of the Woman of Ukraine","hip":"Order of Hippocrates","go":"Grandees of Odessa"},
dEb="Cultural diplomats",dH="Letters of credence",dP="The organization appoints cultural diplomats who represent it abroad.",
powers=[["📜","Letter of credence with a number and term of validity"],["<img src='../assets/icons/badge-cd.png' alt='' style='height:1.6em;width:1.6em;vertical-align:-0.35em;display:inline-block;filter:drop-shadow(0 1px 2px rgba(0,0,0,.3))'>","Badge of honour and certificate"],["🌍","Representing the organization abroad"]],
dCard2="Letter of Credence No. 098 of 01.12.2026, valid until 01.12.2027.",dCard="Letter of Credence No. 012 of 01.07.2026, valid until 01.07.2036.",dMore="View the letter →",
foEb="Founder and head",foP="Founder of the public organization “Embassy of Cultural Diplomacy”, author of its award programmes, the “Credo” order and the “Cultural Diplomacy” award.",foBtn="Interview and videos",
mEb="Media",mH="Videos and photos",v5="Video of the “Embassy of Cultural Diplomacy”",v1="Founder interview",v2="Award ceremony",v3="Awards announcement",v4="Award anniversary",
cEb="Contact",cH="Nominate a candidate",cP="Propose a worthy person for an award. We will review the nomination and get in touch.",cFb="📘 Facebook — Embassy of Cultural Diplomacy",
fName="Candidate’s full name",fCountry="Country",fAward="Award",fContact="Your phone or e-mail",fAbout="About the candidate",
fConsent="I agree to the processing and publication of the data and photos on the organization’s website.",fSend="Send",fOk="Thank you! The nomination has been sent.",
awOpts=["“Cultural Diplomacy” Award","Order “Credo”","“Greatness of the Woman of Ukraine” Award","Order of Hippocrates","Badge “Cultural Diplomat”"],
foot='<span class="ln">Public organization</span><span class="ln">“Embassy of Cultural Diplomacy”</span>'),
"de":dict(title="Botschaft der kulturellen Diplomatie — gemeinnützige Organisation",brand='<span class="ln">Botschaft der</span><span class="ln">kulturellen Diplomatie</span>',brandSub="Gemeinnützige Organisation",
nAbout="Über uns",nAwards="Auszeichnungen",nLaur="Preisträger",nDipl="Kulturdiplomaten",nFounder="Gründer",nMedia="Medien",nContact="Kontakt",
h1='<span class="ln">Botschaft der</span><span class="ln">kulturellen Diplomatie</span>',sub="Gemeinnützige Organisation · Ukraine",motto="Kultur ist die Sprache, in der die Ukraine mit der Welt spricht",
ctaAwards="Unsere Auszeichnungen",ctaLaur="Preisträgerregister",sAwards="Auszeichnungsprogramme",sLaur="Preisträger auf der Seite",sCountries="Länder",sSince="Sprachen",
abEb="Über uns",abH="Mission",abP="Wir ehren Menschen, die die Ukraine würdig in der Welt vertreten, die kulturellen Bande zwischen den Völkern festigen und Kultur, Kunst, Wissenschaft, Sport, Journalismus und Diplomatie bereichern.",
fStatus="Status",fStatusV="Gemeinnützige Organisation",fReg="Registrierung",fRegV="Beschluss Nr. 923 vom 13.03.2025",fHead="Vorsitzender",fHeadV="Roman Kaschyrin",fCity="Stadt",fCityV="Kyjiw",
dirH="Tätigkeitsfelder",dirs=[["🎭","Kultur und Kunst"],["🔬","Wissenschaft und Medizin"],["🏅","Sport"],["📰","Journalismus"],["🤝","Kulturdiplomatie und internationaler Austausch"],["🏆","Internationale Preise, Orden und Nominierungen"]],
awEb="Auszeichnungsprogramme",awH="Unsere Auszeichnungen",awP="Jedes Programm hat eine eigene Website mit Statut, Preisträgern und Nominierungsformular.",open="Website öffnen →",
aw={"cd":["Preis und Orden","Internationaler Preis","„Kulturdiplomatie“","Der Preis und der Weltorden des Goldenen Sterns der kulturellen Diplomatie."],
"credo":["Orden","Weltorden des Goldenen Sterns","„Credo“","Der Orden „Credo-ad-Astra“, Patent Nr. 25764."],
"velich":["Preis und Orden","Internationaler Preis","„Größe der Frau der Ukraine“","Der Preis und der Weltorden des Sterns „Größe der Frau der Ukraine“."],
"hip":["Orden","Weltorden des Hippokrates","„Grand Doctor“","Auszeichnung für Ärzte und Mediziner."],
"go":["Preis und Orden","Weltorden","„Grandees of Odessa“","Für einen herausragenden Beitrag zum Gedeihen Odesas."],
"sign":["Ehrenzeichen","Ehrenzeichen","„Kulturdiplomat“","Teil des Preises „Kulturdiplomatie“, mit Ausweis."]},
lEb="Register",lH="Preisträger",lP="Jede Karte öffnet die persönliche Seite mit Beschluss, Diplom und Auszeichnungen.",search="Nach Namen suchen…",all="Alle",found="Gefunden: {n}",
kinds={"cd":"Kulturdiplomatie","credo":"Orden „Credo“","velich":"Größe der Frau der Ukraine","hip":"Hippokrates-Orden","go":"Grandees of Odessa"},
dEb="Kulturdiplomaten",dH="Beglaubigungsschreiben",dP="Die Organisation ernennt Kulturdiplomaten, die sie im Ausland vertreten.",
powers=[["📜","Beglaubigungsschreiben mit Nummer und Gültigkeit"],["<img src='../assets/icons/badge-cd.png' alt='' style='height:1.6em;width:1.6em;vertical-align:-0.35em;display:inline-block;filter:drop-shadow(0 1px 2px rgba(0,0,0,.3))'>","Ehrenzeichen und Ausweis"],["🌍","Vertretung der Organisation im Ausland"]],
dCard2="Beglaubigungsschreiben Nr. 098 vom 01.12.2026, gültig bis 01.12.2027.",dCard="Beglaubigungsschreiben Nr. 012 vom 01.07.2026, gültig bis 01.07.2036.",dMore="Schreiben ansehen →",
foEb="Gründer und Vorsitzender",foP="Gründer der gemeinnützigen Organisation „Botschaft der kulturellen Diplomatie“, Urheber ihrer Auszeichnungsprogramme, des Ordens „Credo“ und des Preises „Kulturdiplomatie“.",foBtn="Interview und Videos",
mEb="Medien",mH="Videos und Fotos",v5="Video der „Botschaft der Kulturdiplomatie“",v1="Interview mit dem Gründer",v2="Preisverleihung",v3="Bekanntgabe der Preise",v4="Jubiläum des Preises",
cEb="Kontakt",cH="Kandidaten vorschlagen",cP="Schlagen Sie eine würdige Person vor. Wir prüfen den Vorschlag und melden uns.",cFb="📘 Facebook — Botschaft der kulturellen Diplomatie",
fName="Vor- und Nachname",fCountry="Land",fAward="Auszeichnung",fContact="Ihr Telefon oder E-Mail",fAbout="Über den Kandidaten",
fConsent="Ich stimme der Verarbeitung und Veröffentlichung der Daten und Fotos auf der Website zu.",fSend="Senden",fOk="Danke! Der Vorschlag wurde gesendet.",
awOpts=["Preis „Kulturdiplomatie“","Orden „Credo“","Preis „Größe der Frau der Ukraine“","Hippokrates-Orden","Ehrenzeichen „Kulturdiplomat“"],
foot='<span class="ln">Gemeinnützige Organisation</span><span class="ln">„Botschaft der kulturellen Diplomatie“</span>'),
"fr":dict(title="Ambassade de la diplomatie culturelle — organisation publique",brand='<span class="ln">Ambassade de la</span><span class="ln">diplomatie culturelle</span>',brandSub="Organisation publique",
nAbout="À propos",nAwards="Distinctions",nLaur="Lauréats",nDipl="Diplomates culturels",nFounder="Fondateur",nMedia="Médias",nContact="Contact",
h1='<span class="ln">Ambassade de la</span><span class="ln">diplomatie culturelle</span>',sub="Organisation publique · Ukraine",motto="La culture est la langue dans laquelle l’Ukraine parle au monde",
ctaAwards="Nos distinctions",ctaLaur="Registre des lauréats",sAwards="programmes de distinctions",sLaur="lauréats sur le site",sCountries="pays",sSince="langues du site",
abEb="À propos",abH="Mission",abP="Nous honorons celles et ceux qui représentent dignement l’Ukraine dans le monde, renforcent les liens culturels entre les peuples et enrichissent la culture, l’art, la science, le sport, le journalisme et la diplomatie.",
fStatus="Statut",fStatusV="Organisation publique",fReg="Enregistrement",fRegV="Décision n° 923 du 13.03.2025",fHead="Président",fHeadV="Roman Kachyrine",fCity="Ville",fCityV="Kyiv",
dirH="Domaines d’action",dirs=[["🎭","Culture et art"],["🔬","Science et médecine"],["🏅","Sport"],["📰","Journalisme"],["🤝","Diplomatie culturelle et échanges internationaux"],["🏆","Prix, ordres et nominations internationaux"]],
awEb="Programmes de distinctions",awH="Nos distinctions",awP="Chaque programme possède son site avec règlement, lauréats et formulaire de candidature.",open="Ouvrir le site →",
aw={"cd":["Prix et ordre","Prix international","« Diplomatie culturelle »","Le prix et l’Ordre mondial de l’Étoile d’or de la diplomatie culturelle."],
"credo":["Ordre","Ordre mondial de l’Étoile d’or","« Credo »","L’ordre « Credo-ad-Astra », brevet n° 25764."],
"velich":["Prix et ordre","Prix international","« Grandeur de la femme d’Ukraine »","Le prix et l’Ordre mondial de l’Étoile « Grandeur de la femme d’Ukraine »."],
"hip":["Ordre","Ordre mondial d’Hippocrate","« Grand Doctor »","Distinction pour les médecins et chercheurs en médecine."],
"go":["Prix et Ordre","Ordre mondial","« Grandees of Odessa »","Pour une contribution remarquable à la prospérité d’Odessa."],
"sign":["Insigne d’honneur","Insigne d’honneur","« Diplomate culturel »","Volet du prix « Diplomatie culturelle », avec certificat."]},
lEb="Registre",lH="Lauréats",lP="Chaque carte ouvre la page personnelle du lauréat avec la décision, le diplôme et les distinctions.",search="Rechercher un nom…",all="Tous",found="Trouvés : {n}",
kinds={"cd":"Diplomatie culturelle","credo":"Ordre « Credo »","velich":"Grandeur de la femme d’Ukraine","hip":"Ordre d’Hippocrate","go":"Grandees of Odessa"},
dEb="Diplomates culturels",dH="Lettres de créance",dP="L’organisation nomme des diplomates culturels qui la représentent à l’étranger.",
powers=[["📜","Lettre de créance numérotée, à durée de validité"],["<img src='../assets/icons/badge-cd.png' alt='' style='height:1.6em;width:1.6em;vertical-align:-0.35em;display:inline-block;filter:drop-shadow(0 1px 2px rgba(0,0,0,.3))'>","Insigne d’honneur et certificat"],["🌍","Représentation de l’organisation à l’étranger"]],
dCard2="Lettre de créance n° 098 du 01.12.2026, valable jusqu’au 01.12.2027.",dCard="Lettre de créance n° 012 du 01.07.2026, valable jusqu’au 01.07.2036.",dMore="Voir la lettre →",
foEb="Fondateur et président",foP="Fondateur de l’organisation publique « Ambassade de la diplomatie culturelle », auteur de ses programmes de distinctions, de l’ordre « Credo » et du prix « Diplomatie culturelle ».",foBtn="Interview et vidéos",
mEb="Médias",mH="Vidéos et photos",v5="Vidéo de l’« Ambassade de la diplomatie culturelle »",v1="Interview du fondateur",v2="Cérémonie de remise",v3="Annonce des distinctions",v4="Anniversaire du prix",
cEb="Contact",cH="Proposer un candidat",cP="Proposez une personne méritante. Nous examinerons la candidature et vous recontacterons.",cFb="📘 Facebook — Ambassade de la diplomatie culturelle",
fName="Nom et prénom du candidat",fCountry="Pays",fAward="Distinction",fContact="Votre téléphone ou e-mail",fAbout="À propos du candidat",
fConsent="J’accepte le traitement et la publication des données et photos sur le site de l’organisation.",fSend="Envoyer",fOk="Merci ! La candidature a été envoyée.",
awOpts=["Prix « Diplomatie culturelle »","Ordre « Credo »","Prix « Grandeur de la femme d’Ukraine »","Ordre d’Hippocrate","Insigne « Diplomate culturel »"],
foot='<span class="ln">Organisation publique</span><span class="ln">« Ambassade de la diplomatie culturelle »</span>')}
# awards names as ln lines in brand? brand is ellipsis-truncated b; fine
from embassy_langs import L as XL, NAMES, ORDER, FLAGS
import sys
T.update(XL)
MUSES={"uk":["Геральдичний орден","Дев'яти Муз"],"en":["Heraldic Order","of the Nine Muses"],"de":["Heraldischer Orden","der Neun Musen"],
"fr":["Ordre héraldique","des Neuf Muses"],"es":["Orden heráldica","de las Nueve Musas"],"it":["Ordine araldico","delle Nove Muse"],
"pt":["Ordem heráldica","das Nove Musas"],"pl":["Order heraldyczny","Dziewięciu Muz"],"nl":["Heraldische orde","van de Negen Muzen"],
"ro":["Ordinul heraldic","al celor Nouă Muze"],"ro-MD":["Ordinul heraldic","al celor Nouă Muze"],"cs":["Heraldický řád","Devíti múz"],
"tr":["Heraldik Nişan","Dokuz Müz"],"ka":["ჰერალდიკური ორდენი","ცხრა მუზის"],"hy":["Հերալդիկ շքանշան","Ինը մուսաների"],
"he":["המסדר ההרלדי","של תשע המוזות"],"ar":["الوسام الشعاري","للملهمات التسع"],"hi":["नौ म्यूज़ों का","हेराल्डिक ऑर्डर"],
"zh":["九缪斯","纹章勋章"],"zh-TW":["九繆斯","紋章勳章"],"ja":["九人のミューズ","紋章勲章"],"ko":["아홉 뮤즈","문장 훈장"],
"no":["Heraldisk orden","for de ni muser"],"fi":["Yhdeksän muusan","heraldinen ritarikunta"],"sv":["De nio musernas","heraldiska orden"],
"bg":["Хералдически орден","на Деветте музи"],"hu":["A Kilenc Múzsa","heraldikai rendje"],"az":["Doqquz Muza","Heraldik Ordeni"],
"lt":["Devynių mūzų","heraldinis ordinas"],"lv":["Deviņu mūzu","heraldiskais ordenis"],"et":["Üheksa muusa","heraldiline orden"],
"da":["De ni musers","heraldiske orden"],"sk":["Heraldický rád","Deviatich múz"],"el":["Εραλδικό Τάγμα","των Εννέα Μουσών"],
"hr":["Heraldički red","Devet muza"],"sl":["Heraldični red","Devetih muz"],"ga":["Ord Araltach","na Naoi Múis"],"mt":["Ordni Araldiku","tad-Disa' Mużi"],
"lb":["Heraldeschen Orden","vun den Néng Musen"],"ca":["Orde heràldic","de les Nou Muses"],"is":["Heraldísk orða","níu músanna"],
"sq":["Urdhri heraldik","i Nëntë Muzave"],"mk":["Хералдички орден","на Деветте музи"],"bs":["Heraldički orden","Devet muza"],
"cnr":["Heraldički orden","Devet muza"],"crh":["Doquz Muza","Geraldik Ordeni"]}
for c,d in T.items():
    m=MUSES.get(c,MUSES["en"])
    d['aw']['muses']=[d['aw']['hip'][0],m[0],m[1],"Ordo Pro Cultura · Vitae Musae"]
for c,d in T.items():
    if len(d['awOpts'])==5: d['awOpts'].insert(4, d['aw']['go'][1]+' '+d['aw']['go'][2])
LAT=("Roman Volodymyrovych","Kashyrin")
NM={"uk":("Роман Володимирович","Каширін"),"bg":("Роман Володимирович","Каширин"),"mk":("Роман Володимирович","Каширин"),
 "de":("Roman Wolodymyrowytsch","Kaschyrin"),"fr":("Roman Volodymyrovytch","Kachyrine"),"pl":("Roman Wołodymyrowycz","Kaszyrin"),
 "cs":("Roman Volodymyrovyč","Kašyrin"),"sk":("Roman Volodymyrovyč","Kašyrin"),"hr":("Roman Volodimirovič","Kaširin"),"sl":("Roman Volodimirovič","Kaširin"),"bs":("Roman Volodimirovič","Kaširin"),"cnr":("Roman Volodimirovič","Kaširin"),
 "lt":("Romanas Volodymyrovyčius","Kaširinas"),"lv":("Romāns Volodimirovičs","Kaširins"),"tr":("Roman Volodımıroviç","Kaşırin"),"az":("Roman Volodımıroviç","Kaşırin"),"crh":("Roman Volodımıroviç","Kaşırin"),
 "ka":("რომან ვოლოდიმიროვიჩ","კაშირინი"),"hy":("Ռոման Վոլոդիմիրովիչ","Կաշիրին"),"el":("Ρομάν Βολοντιμίροβιτς","Κασίριν"),
 "he":("רומן וולודימירוביץ׳","קשירין"),"ar":("رومان فولوديميروفيتش","كاشيرين"),"hi":("रोमन वोलोदिमिरोविच","काशिरिन"),
 "zh":("罗曼·沃洛德米罗维奇·","卡希林"),"zh-TW":("羅曼·沃洛德米羅維奇·","卡希林"),"ja":("ロマン・ヴォロディミロヴィチ・","カシリン"),"ko":("로만 볼로디미로비치","카시린")}
for c,d in T.items():
    a,b2=NM.get(c,LAT)
    d['fHeadV']=f'<span class="ln">{a}</span><span class="ln">{b2}</span>'; d['foName']=d['fHeadV']
miss={c:[k for k in T['en'] if k not in d] for c,d in T.items()}; miss={c:m for c,m in miss.items() if m}
assert not miss, miss
tpl=tpl.replace('<b>4</b><span data-t="sSince">',f'<b>{len(T)}</b><span data-t="sSince">')
tpl=tpl.replace('__LANGOPTS__',''.join(f'<option value="{c}">{(FLAGS[c]+" ") if c!="crh" else ""}{NAMES[c]}</option>' for c in ORDER if c in T))
tpl=tpl.replace('__NLANG__',str(len(T))).replace('__LANGFLAGS__',''.join(f'<button type="button" data-l="{c}" title="{NAMES[c]}">{('<img src="crh-flag.svg" alt="" style="width:1.4em;height:.7em;border-radius:2px">' if c=="crh" else f'<span>{FLAGS[c]}</span>')}{({"zh-TW":"TW","ro-MD":"MD"}.get(c,c.upper()))}</button>' for c in ORDER if c in T))
out=tpl.replace('__REG__',json.dumps(R,ensure_ascii=False)).replace('__T__',json.dumps(T,ensure_ascii=False))
open('/home/claude/cultural-diplomacy-award/embassy/index.html','w').write(out)
print('ok',len(out))
