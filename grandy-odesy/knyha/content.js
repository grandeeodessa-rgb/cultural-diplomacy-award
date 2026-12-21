/* Спільний зміст сайту й альманаху «Гранди Одеси»: українською та англійською */
window.GO={
/* [малюнок, назва, кого вшановує, рядок] */
noms:[
["M38 8C24 10 14 22 11 40M38 8c1 10-5 20-19 22M27 17l-9 11M8 42h16", ["Золоте перо Одеси", "Література: вшановуємо прозаїків, поетів, драматургів, публіцистів, журналістів, авторів видатних книг", "Слово, що пережило свій час, стає маяком для наступних поколінь."], ["Golden Quill of Odesa", "Literature: we honour novelists, poets, playwrights, essayists, journalists, authors of outstanding books", "A word that outlives its age becomes a beacon for generations to come."]],
["M24 8C13 8 6 15 6 24s8 16 17 16c4 0 4-3 3-5-2-4 1-6 5-6h5c4 0 6-3 6-7 0-8-8-14-18-14zM15 21a2 2 0 1 0 .1 0M22 15a2 2 0 1 0 .1 0M31 16a2 2 0 1 0 .1 0M14 29a2 2 0 1 0 .1 0", ["Палітра моря", "Образотворче мистецтво: вшановуємо живописців, графіків, скульпторів, фотохудожників, ювелірів, майстрів декоративно‑ужиткового мистецтва", "У їхніх барвах живуть усі світанки Чорного моря."], ["Palette of the Sea", "Fine arts: we honour painters, graphic artists, sculptors, art photographers, jewellers, masters of decorative and applied art", "Every dawn of the Black Sea lives in their colours."]],
["M6 8h36M9 8c0 14-1 20-3 28 6-3 10-12 11-28M39 8c0 14 1 20 3 28-6-3-10-12-11-28M8 41h32M17 14c4 3 10 3 14 0", ["Велика сцена", "Артистизм: вшановуємо митців театру, кіно, танцю, естради та цирку", "Коли здіймається завіса, саме місто затамовує подих."], ["The Grand Stage", "Performing arts: we honour artists of theatre, cinema, dance, variety and circus", "When the curtain rises, the city itself holds its breath."]],
["M14 8c-6 8-6 20 2 28h16c8-8 8-20 2-28M14 8c4 2 4 6 1 8M34 8c-4 2-4 6-1 8M12 17h24M19 17v19M24 17v19M29 17v19M24 36v6M17 42h14", ["Голос Одеси", "Музика і спів: вшановуємо співаків, композиторів, диригентів, музикантів, творчі колективи", "Їхні мелодії линуть над хвилями далі, ніж бачить око."], ["Voice of Odesa", "Music and song: we honour singers, composers, conductors, musicians and ensembles", "Their melodies travel over the waves farther than the eye can see."]],
["M7 22h34v18H7zM7 22c0-9 5-13 17-13s17 4 17 13M7 29h34M24 26v7M21 26h6v7h-6zM14 11v11M34 11v11", ["Хранитель скарбів", "Культура і спадщина: вшановуємо музейників, реставраторів, бібліотекарів, краєзнавців, натхненників культурних подій", "Вони тримають у долонях пам'ять Міста й передають її нащадкам."], ["Keeper of Treasures", "Culture and heritage: we honour museum workers, restorers, librarians, local historians, inspirers of cultural events", "They hold the memory of the City in their hands and pass it on."]],
["M6 41h36M9 41V20M39 41V20M6 20h36L24 8zM17 41V26a7 7 0 0 1 14 0v15M13 20v21M35 20v21", ["Зодчий Міста", "Архітектура і будівництво: вшановуємо тих, хто творить і відроджує неповторне обличчя Одеси", "Камінь у їхніх руках навчився співати."], ["Architect of the City", "Architecture and building: we honour those who create and revive the unique face of Odesa", "In their hands, stone has learned to sing."]],
["M24 41c-5-4-11-5-18-4V20c7-1 13 0 18 4 5-4 11-5 18-4v17c-7-1-13 0-18 4zM24 24v17M24 5v8M15 8l4 6M33 8l-4 6", ["Світоч знань", "Педагогіка: вшановуємо учителів, викладачів, наставників, авторів проєктів для дітей та юнацтва", "Один учитель запалює тисячі вогнів."], ["Torch of Knowledge", "Education: we honour teachers, lecturers, mentors, authors of projects for children and youth", "One teacher kindles a thousand lights."]],
["M24 25c-7-5-10-8-10-12a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 12zM5 32c6-3 9-1 13 2h8c3 0 3 4 0 4h-7M27 36l12-7c3-1 5 2 3 4L28 43H16L5 40", ["Руки, що рятують", "Медицина: вшановуємо лікарів, медичних сестер, науковців, керівників медичних закладів", "Кожне врятоване життя є пам'ятником їхній праці."], ["Healing Hands", "Medicine: we honour doctors, nurses, researchers, heads of medical institutions", "Every life they save is a monument to their labour."]],
["M24 21a3 3 0 1 0 .1 0M24 9c5 0 8 7 8 15s-3 15-8 15-8-7-8-15S19 9 24 9zM11 16.500c2.500-4.300 10-3.400 17 .5s11 10 8.500 14.500-10 3.400-17-.5-11-10-8.500-14.500zM37 16.500c2.500 4.500-1.500 10.500-8.500 14.500s-14.500 5-17 .5 1.500-10.500 8.500-14.500 14.500-5 17-.5z", ["Думка, що випереджає час", "Наука, інновації та технології: вшановуємо учених, винахідників, інженерів", "Те, що вони бачать сьогодні, світ побачить завтра."], ["Thought Ahead of Its Time", "Science, innovation and technology: we honour scholars, inventors and engineers", "What they see today, the world will see tomorrow."]],
["M6 30h36l-5 10H12zM10 30v-9h9v9M20 30v-14h10v14M31 30v-7h7v7M25 16V7M4 43c4-3 7-3 10 0s7 3 10 0 7-3 10 0 7 3 10 0", ["Золота гавань", "Підприємництво: вшановуємо тих, хто створює робочі місця, зміцнює добробут і ділове ім'я Одеси", "Їхня праця наповнює гавань кораблями, а домівки достатком."], ["The Golden Harbour", "Enterprise: we honour those who create jobs and strengthen the prosperity and the good business name of Odesa", "Their work fills the harbour with ships and homes with plenty."]],
["M22 5v29M22 7c10 4 15 13 16 24H22zM19 12c-7 6-10 12-11 19h11zM6 35h36c-2 5-6 7-11 7H16c-5 0-8-2-10-7z", ["Володар вітрів", "Мореплавство і порт: вшановуємо капітанів, моряків, суднобудівників, портовиків", "Він читає море, мов книгу, і завжди знає дорогу додому."], ["Master of the Winds", "Seafaring and port: we honour captains, sailors, shipbuilders and port workers", "He reads the sea like a book and always knows the way home."]],
["M24 41C11 31 6 25 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 8-5 14-18 24zM24 21v10M19 26h10", ["Щедре серце", "Меценатство і соціальна відповідальність: вшановуємо благодійників, волонтерів, авторів суспільних проєктів", "Подароване світло повертається світанком."], ["The Generous Heart", "Patronage and social responsibility: we honour benefactors, volunteers, authors of social projects", "Light given away returns as the dawn."]],
["M5 32c6 0 7-3 11-10 4-8 13-11 23-9-3 2-4 4-4 7 3 7-2 15-12 15l-4 5-1-6c-5 1-9 1-13-2zM33 17h.1M4 43c4-3 7-3 10 0s7 3 10 0 7-3 10 0 7 3 10 0", ["Берег життя", "Екологія: вшановуємо тих, хто оберігає море, узбережжя, парки й усе живе", "Поки дихає море, дихає Одеса."], ["Shore of Life", "Ecology: we honour those who protect the sea, the coast, the parks and all living things", "While the sea breathes, Odesa breathes."]],
["M15 7h18v10c0 7-4 11-9 11s-9-4-9-11zM15 10H7c0 7 3 11 9 12M33 10h8c0 7-3 11-9 12M24 28v8M16 41h16M18 36h12v5H18z", ["Вершина перемоги", "Спорт і здоров'я: вшановуємо чемпіонів, тренерів, засновників спортивних шкіл", "Перемога народжується там, де серце сильніше за втому."], ["Summit of Victory", "Sport and health: we honour champions, coaches, founders of sports schools", "Victory is born where the heart is stronger than fatigue."]],
["M4 34h40M13 12v28M35 12v28M4 24c5 0 8-5 9-11 3 12 19 12 22 0 1 6 4 11 9 11M18 21v13M24 23v11M30 21v13", ["Мости світу", "Міжнародне співробітництво: вшановуємо дипломатів, діячів діаспори, друзів Одеси з усіх країн", "Вони єднають береги, яких не з'єднає жоден камінь."], ["Bridges of the World", "International cooperation: we honour diplomats, diaspora leaders, friends of Odesa from every country", "They join shores that no stone could ever join."]],
["M6 34h36M9 34a15 15 0 0 1 30 0M24 19v-4M22 13a2 2 0 1 0 4 0 2 2 0 1 0-4 0M4 39h40M15 30c1-4 4-6 7-7", ["Одеська гостинність", "Туризм і кулінарне мистецтво: вшановуємо шеф-кухарів, рестораторів, готельєрів, екскурсоводів", "За їхнім столом гість стає рідним."], ["Odesa Hospitality", "Tourism and culinary art: we honour chefs, restaurateurs, hoteliers and guides", "At their table every guest becomes family."]],
["M24 6a18 18 0 1 0 .1 0M13 26c3 11 19 11 22 0zM17 17v2M31 17v2", ["Усмішка Одеси", "Гумор: вшановуємо сатириків, гумористів, коміків, творців веселих свят", "Усмішка є тим вітрилом, яке не здолає жоден шторм."], ["Smile of Odesa", "Humour: we honour satirists, humorists, comedians, creators of merry festivals", "A smile is the one sail no storm can tear."]],
["M24 6l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1zM8 43h32", ["Юний Гранд", "Вшановуємо обдаровану молодь, чий талант уже сьогодні прославляє Місто", "Нова зоря сходить над старою гаванню."], ["Young Grandee", "We honour gifted youth whose talent already brings glory to the City", "A new star rises above the old harbour."]],
["M7 35l-2-20 10 9 9-16 9 16 10-9-2 20zM7 41h34M24 27a2 2 0 1 0 .1 0M14 29a1.500 1.500 0 1 0 .1 0M34 29a1.500 1.500 0 1 0 .1 0", ["Династія Грандів", "Вшановуємо родини, у яких двоє і більше представників досягли успіху в будь-якій із номінацій", "Любов до Міста передається тут разом із прізвищем."], ["Dynasty of Grandees", "We honour families in which two or more members have achieved success in any of the nominations", "Here love for the City is handed down together with the surname."]],
["M24 3l4 17 17 4-17 4-4 17-4-17-17-4 17-4zM24 24L35 13M24 24L13 35M24 24l11 11M24 24L13 13", ["Роза вітрів", "Унікальність: вшановуємо людей, які сягнули вершин одразу в кількох царинах", "Їм підвладні всі сторони світу."], ["Rose of the Winds", "Uniqueness: we honour people who have reached the summit in several fields at once", "All the points of the compass answer to them."]]
],
/* символіка: [x%, y%, назва, текст] */
sym:[
[50,9,["Роза вітрів","Чотири великі промені вказують на чотири сторони світу. Куди б не привела доля одесита, він усюди несе світло рідного Міста."],["Rose of the winds","Four great rays point to the four corners of the world. Wherever fate may lead a son or daughter of Odesa, they carry the light of their native City."]],
[21,21,["Якорі","Чотири якорі між променями є знаком надії, вірності та морської долі Одеси. Гранд стоїть міцно, бо має свій берег."],["Anchors","Four anchors between the rays stand for hope, fidelity and the seafaring destiny of Odesa. A Grandee stands firm, for he has a shore of his own."]],
[84,40,["Корабельний канат","Золоте плетиво довкола знака єднає всіх Грандів у нерозривне братерство: окрема нитка тонка, а сплетені разом витримують будь-який шторм."],["Ship's rope","The golden braid around the insignia unites all Grandees in an unbreakable fellowship: a single strand is thin, but woven together they withstand any storm."]],
[27,58,["Синє коло","Емаль переливається від небесної блакиті до морської глибини, а по колу золотом сяє ім'я Ордена: <span class=nw>Grandees of Odessa</span>."],["The blue ring","The enamel flows from the blue of heaven to the depth of the sea, and the name of the Order shines around it in gold: <span class=nw>Grandees of Odessa</span>."]],
[50,28,["Сяйний камінь","Він горить на самій вершині кола, мов маяк, який вказує кораблям дорогу додому. Це чисте сумління і талант Гранда."],["The radiant stone","It burns at the crown of the ring like a lighthouse showing ships the way home. It is the pure conscience and the talent of a Grandee."]],
[50,60,["Приморські сходи","Серце знака. Щабель за щаблем вони ведуть від моря до неба, як праця веде людину до величі."],["The Primorsky Stairs","The heart of the insignia. Step by step they lead from the sea to the sky, as labour leads a person to greatness."]],
[49,37,["Дюк де Рішельє","Бронзовий Дюк зустрічає на вершині сходів кожного, хто подолав цей шлях. Його простягнута рука вітає нового Гранда і запрошує його до безсмертя."],["The Duke of Richelieu","The bronze Duke greets everyone who has climbed the stairs to the top. His outstretched hand welcomes each new Grandee and invites them into immortality."]]
],
virt:[
[["Талант","Дар, який людина не сховала, а щедро віддала іншим."],["Talent","A gift not hidden away but generously given to others."]],
[["Праця","Щоденне служіння справі, з якого народжується майстерність."],["Labour","Daily service to one's calling, from which mastery is born."]],
[["Честь","Чисте ім'я та слово, на яке можна покластися."],["Honour","A clean name and a word that can be relied upon."]],
[["Милосердя","Серце, відчинене для людського болю й людської радості."],["Mercy","A heart open to human pain and human joy."]],
[["Вірність Одесі","Любов до Міста, яку не гасять ні відстань, ні час, ні буря."],["Fidelity to Odesa","A love for the City that neither distance, nor time, nor storm can quench."]]
],
crit:[
["За неоціненний особистий внесок у примноження величі, краси та добробуту Одеси","For an invaluable personal contribution to the grandeur, beauty and prosperity of Odesa"],
["За піднесення престижу Міста на міжнародному рівні","For raising the prestige of the City internationally"],
["За зміцнення міжрегіональних і міжнародних зв'язків","For strengthening interregional and international ties"],
["За підготовку висококваліфікованих фахівців і щедру передачу майстерності","For training highly qualified specialists and generously passing on mastery"],
["За духовне, моральне й фізичне виховання та просвітництво молоді","For the spiritual, moral and physical upbringing and enlightenment of youth"],
["За перемоги вихованців і творчих колективів на міжнародних фестивалях, конкурсах та спортивних змаганнях","For the victories of pupils and ensembles at international festivals, contests and sporting competitions"],
["За благодійність, милосердя й самовіддане служіння людям","For charity, mercy and selfless service to people"]
],
path:[
[["Подання","Кандидата висуває установа, громада, творча спілка чи колеги. Можна подати і власну кандидатуру."],["Nomination","A candidate is put forward by an institution, a community, a creative union or colleagues. You may also nominate yourself."]],
[["Знайомство","До подання додаються життєпис, перелік досягнень і світлини."],["Introduction","A biography, a list of achievements and photographs are enclosed."]],
[["Розгляд","Організаційний комітет вивчає заслуги кандидата й визначає номінацію."],["Consideration","The organising committee studies the candidate's merits and determines the nomination."]],
[["Рішення","Ім'я лауреата урочисто оголошується."],["Decision","The name of the laureate is solemnly proclaimed."]],
[["Вшанування","Гранд отримує Орден, Диплом і титул, а його ім'я вписується до почесного реєстру лауреатів."],["Honouring","The Grandee receives the Order, the Diploma and the title, and the name is entered in the roll of honour of the laureates."]]
],
credo:[
["Я ношу ім'я Одеси у своєму серці.","I carry the name of Odesa in my heart."],
["Мій талант належить людям, моя праця належить Місту, моя честь належить мені, і я бережу її чистою.","My talent belongs to people, my labour belongs to the City, my honour belongs to me, and I keep it pure."],
["Де б я не був, біля рідного причалу чи за далекими морями, я залишаюся голосом Одеси, її світлом і її добрим ім'ям.","Wherever I may be, at my native pier or beyond distant seas, I remain the voice of Odesa, her light and her good name."],
["Місту і Морю. Urbi et Mari.","For the City and the Sea. Urbi et Mari."]
],
ode:[
[["Стоїть над морем місто білосніжне,","Ведуть у небо сходи кам'яні,","І море, вічне, лагідне і ніжне,","Гойдає зорі на своїй струні."],["Тут кожен камінь пам'ятає кроки,","І кожен вітер знає тих здавна,","Чиї серця, мов океан, глибокі,","Чия любов, мов хвиля, не мина."],["О Гранди! Ваша праця, як вітрила,","Що повні світла, правди і тепла,","Вона Одесу в небо підхопила","І крізь віки до слави довела."],["Хай сяють ваші імена над світом,","Як промінь золотого маяка,","Хай пахне море сонцем, степом, цвітом,","І вічністю пливе життя ріка!"]],
[["A snow-white city stands above the sea,","Its stairway rising to the open sky;","The tender waves, eternal, deep and free,","Rock all the stars that on their bosom lie."],["Here every stone recalls the steps of those","Whom every wind has known since days of old:","Their hearts are deep, as when the ocean glows,","Their love, a wave that never will grow cold."],["O Grandees! Like white sails your labours shine,","Filled full with light, with truth and gentle flame;","You raised Odesa skyward, line by line,","And through the ages carried on her name."],["So let your names above the world shine bright,","A golden beacon burning on the shore;","Let sea and steppe and blossom breathe in light,","And life's great river flow for evermore!"]]
]
};
GO.icon=(i,c)=>`<svg class="${c||"ic"}" viewBox="0 0 48 48" aria-hidden="true"><path d="${GO.noms[i][0]}"/></svg>`;
/* силует Одеси: Оперний театр, Приморські сходи з Дюком, дах міста */
(()=>{
const win=(x,y,n,s,w=5,h=9)=>Array.from({length:n},(_,i)=>`<rect class="w${(i*7+x)%5}" x="${x+i*s}" y="${y}" width="${w}" height="${h}" rx="2"/>`).join("");
const cols=(x,y,n,s,h)=>Array.from({length:n},(_,i)=>`<rect x="${x+i*s}" y="${y}" width="5" height="${h}"/>`).join("");
let steps="";for(let i=0;i<24;i++){const t=i/24,y=300-i*6.6,w=250-150*t;steps+=`<rect x="${800-w/2}" y="${y}" width="${w}" height="4.200"/>`}
let far="";const H=[60,84,52,96,70,58,88,64,102,72,56,90,66,80,54,94,62,76,100,58,86,68];
H.forEach((h,i)=>{const x=i*74-10;far+=`<path d="M${x} 300V${190-h/2}h${i%3?30:22}${i%4==0?`l8-22 8 22`:i%4==2?`a12 12 0 0 1 24 0`:""}h${i%4==1?40:24}V300z"/>`});
GO.city=`<svg class="city" viewBox="0 0 1600 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<g class="far">${far}</g>
<g class="mid"><path d="M0 320V236h70v-26h110v20h60v-44h16l34-30 34 30h16v50h40v84zM1180 320v-92h60v-36h90v-26l30-20 30 20v26h60v30h150v98z"/>
<path d="M360 320V214h18v-46h24v-22c0-44 38-68 78-68s78 24 78 68v22h24v46h18v106z"/><path d="M470 80l10-24 10 24zM386 146h188v7H386zM366 210h228v7H366z"/>
<path d="M618 300V196c40-26 72-30 96-26v130zM982 300V196c-40-26-72-30-96-26v130z"/></g>
<g class="lit">${cols(392,172,10,20.500,36)}${win(396,226,9,21,8,18)}${win(396,258,9,21,8,14)}${win(420,120,6,22,7,14)}${win(20,252,5,30)}${win(20,280,5,30)}${win(250,214,4,24)}${win(250,244,6,24)}${win(1200,244,5,26)}${win(1200,272,5,26)}${win(1340,208,5,22)}${win(1340,240,7,24)}${win(632,216,4,20)}${win(632,246,4,20)}${win(900,216,4,20)}${win(900,246,4,20)}</g>
<g class="stp">${steps}</g>
<g class="duk"><path d="M786 142h28v-14h-28zM791 128h18v-22h-18zM794 106c-1-14 0-22 3-27l-13 4-1-3 14-7a5 5 0 1 1 7 0c5 4 6 18 5 33z"/></g></svg>`;
GO.light=`<svg class="lh" viewBox="0 0 200 420" aria-hidden="true"><defs><linearGradient id="lhg" x1="0" x2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#dfe9f2"/><stop offset="1" stop-color="#7f9db8"/></linearGradient><linearGradient id="lhr" x1="0" x2="1"><stop offset="0" stop-color="#e2473f"/><stop offset=".6" stop-color="#b32a2a"/><stop offset="1" stop-color="#6e171c"/></linearGradient></defs>
<path d="M10 420c20-34 40-46 90-48 52 2 70 14 92 48z" fill="#0b2440"/><path d="M76 120h48l16 256H60z" fill="url(#lhg)"/><path d="M72.500 176h55l3.500 56H69zM66 288h68l3.700 56H62.300z" fill="url(#lhr)"/>
<path d="M64 112h72v10H64z" fill="#173a5c"/><path d="M80 78h40v34H80z" fill="#fff3c4"/><path d="M80 78v34M93 78v34M107 78v34M120 78v34" stroke="#173a5c" stroke-width="3"/><path d="M74 78c4-20 14-28 26-30 12 2 22 10 26 30z" fill="url(#lhr)"/><path d="M100 48V32" stroke="#e9c46a" stroke-width="3"/><circle cx="100" cy="30" r="4" fill="#e9c46a"/><path d="M93 250h14v18H93zM93 146h12v16H93z" fill="#173a5c"/><path d="M90 376v-22a10 10 0 0 1 20 0v22z" fill="#173a5c"/></svg>`;
GO.ship=`<svg class="shp" viewBox="0 0 260 230" aria-hidden="true"><defs><linearGradient id="sailg" x1="0" x2="1"><stop offset="0" stop-color="#fffdf4"/><stop offset="1" stop-color="#c9d8e6"/></linearGradient></defs>
<path d="M74 176V34M130 176V12M184 176V40" stroke="#3b2a1a" stroke-width="4"/><path d="M130 14l-90 160M130 14l96 150M240 150l-56-108M20 158L74 36" stroke="#8a765a" stroke-width="1" fill="none"/>
<g fill="url(#sailg)"><path d="M52 50c16 8 34 8 46 0 6 16 5 28 0 40-14-7-36-7-48 0 6-14 7-26 2-40zM47 96c18 8 40 8 54 0 7 20 6 38 0 54-16-8-40-8-56 0 7-18 8-36 2-54zM106 28c16 8 34 8 48 0 7 18 6 32 0 46-15-7-36-7-50 0 6-16 7-30 2-46zM100 80c20 9 44 9 60 0 8 24 7 48 0 70-18-9-46-9-62 0 7-22 9-46 2-70zM166 56c12 6 26 6 38 0 6 14 5 26 0 38-12-6-28-6-40 0 5-13 6-25 2-38zM161 100c16 7 34 7 48 0 6 18 5 34 0 50-14-7-36-7-50 0 6-16 7-33 2-50zM214 96c12 14 20 32 24 52l-26 4zM44 100c-10 16-18 32-24 54h20z"/></g>
<path d="M12 160l44 10h138l58-20-28 38c-8 14-18 20-34 20H64c-22 0-36-14-52-48z" fill="#4a2e1a"/><path d="M18 170c14 6 24 8 40 9h132l50-14-8 11-40 12H62c-16 0-28-4-38-10z" fill="#e0b45a"/><path d="M130 12l22-6-22-5zM74 34l18-5-18-5zM184 40l18-5-18-5z" fill="#0057b7"/><path d="M130 12l22-6-11-3-11 3zM74 34l18-5-9-2.500-9 2.500zM184 40l18-5-9-2.500-9 2.500z" fill="#ffd500"/></svg>`;
})();
/* Аркадія: Еллада і Одеса; Академія Платона та Академія Аркадії */
GO.arc={
row:[
[["Земля","Гірський край у серці Пелопоннесу, з усіх боків віддалений від моря","Аркадія на самому березі, де Чорне море торкається міста"],["Land","A mountain country in the heart of the Peloponnese, cut off from the sea on every side","An Arcadia on the very shore, where the Black Sea touches the city"]],
[["Кораблі","Діти гір, аркадяни, за словами Гомера, не мали власних кораблів і не знали морської справи","Одеса сама стала гаванню, з якої кораблі йдуть до всіх берегів світу"],["Ships","Children of the mountains, the Arcadians, as Homer tells, had no ships of their own and knew nothing of seafaring","Odesa itself became a harbour from which ships set out for every shore of the world"]],
[["Музика","Край Пана, чия сопілка лунала в горах; аркадян змалку навчали співу","Місто Оперного театру, великих голосів і юних скрипалів"],["Music","The land of Pan, whose pipes rang through the mountains; Arcadians were taught song from childhood","The city of the Opera House, of great voices and young violinists"]],
[["Покровитель","Гермес, народжений на аркадській горі Кіллена: вісник богів, друг мандрівників і купців","Місто мандрівників, купців і посланців культури, що єднає народи"],["Patron","Hermes, born on Mount Kyllene in Arcadia: herald of the gods, friend of travellers and merchants","A city of travellers, merchants and envoys of culture that brings nations together"]],
[["Давнина","Аркадян називали старшими за Місяць","Під Приморським бульваром спочиває грецьке поселення VI–V століть до нашої ери"],["Antiquity","The Arcadians were called older than the Moon","Beneath Primorsky Boulevard rests a Greek settlement of the 6th–5th centuries BC"]],
[["Мрія","Поети зробили її країною щастя, де людина живе в злагоді з природою і музами","Місто, яке полюбили поети, і його Аркадія, названа на честь грецької"],["Dream","Poets made it a land of happiness where people live in harmony with nature and the muses","A city beloved of poets, and its own Arcadia, named after the Greek one"]]
],
t:[{
h:"Дві Аркадії",a:"Аркадія Еллади",b:"Аркадія Одеси",
p:["Є слова, які пам'ятають рай. Аркадія є одним із них. Так звався гірський край у серці Пелопоннесу, названий на честь Аркаса, сина Зевса й німфи Каллісто. Там народився Гермес, там Пан грав на сопілці, і звідти поети винесли мрію про щасливу країну.","Минули тисячоліття, і ця мрія зійшла з гір до моря. На одеському березі розквітла своя Аркадія, і древнє ім'я зазвучало шумом хвиль. Те, чого бракувало Аркадії Еллади, їй подарувала Одеса: морський обрій.","Гранд Одеси є громадянином обох Аркадій. Від першої він має натхнення й чистоту серця, від другої відвагу вирушити за обрій."],
fin:"Еллада дала Аркадії гори й мрію. Одеса подарувала їй море.",
ah:"Академія Платона та Одеська Академія «Аркадія»",
ap:["І славетна Академія, і давня Аркадія народилися в тіні священних гаїв. В Афінах, у гаю героя Академа під оливами й платанами, Платон навчав, що душа сходинка за сходинкою підіймається від прекрасних речей до самої Краси. Чи не цей шлях відлито на знаку Ордена?", "А сама Аркадія здавна вважалася обителлю муз, тихим і натхненним прихистком у гаях, де поезія, музика й філософія живуть поруч із природою.", "Академію і Аркадію єднали живі нитки. У «Бенкеті» мудрості любові Сократа навчає Діотима з Мантінеї, аркадського міста. З Мантінеї прийшла до Академії й Ластенія, одна з двох відомих учениць Платона. А коли аркадяни засновували Мегалополь, вони просили Платона стати їхнім законодавцем.", "1690 року в Римі ці дві мрії злилися в одному імені: поети заснували Академію Аркадії, взяли собі грецькі імена, а своїм знаком обрали сопілку Пана.", "Сьогодні ця традиція отримує нове життя на березі Чорного моря: в Одесі створюється своя Академія «Аркадія». Це не навчальний заклад у звичному сенсі, а живий культурний та інтелектуальний осередок. Він покликаний об'єднувати людей слова, науки, мистецтва й добрих справ для відкритого діалогу, обміну досвідом та збереження духовної спадщини Міста."],
af:"Співдружність Грандів продовжує цей світлий ланцюг: у гаю над морем знову збираються ті, хто служить Красі, Мудрості й Добру.",
cap:"Гай Академії"
},{
h:"Two Arcadias",a:"Arcadia of Hellas",b:"Arcadia of Odesa",
p:["Some words remember paradise. Arcadia is one of them. This was the name of a mountain country in the heart of the Peloponnese, called after Arcas, son of Zeus and the nymph Callisto. There Hermes was born, there Pan played his pipes, and from there poets carried away the dream of a happy land.","Millennia passed, and the dream came down from the mountains to the sea. On the shore of Odesa an Arcadia of its own blossomed, and the ancient name began to sound with the murmur of waves. What the Arcadia of Hellas lacked, Odesa gave it: the horizon of the sea.","A Grandee of Odessa is a citizen of both Arcadias. The first gives inspiration and purity of heart, the second the courage to set out beyond the horizon."],
fin:"Hellas gave Arcadia its mountains and its dream. Odesa gave it the sea.",
ah:"Plato's Academy and the Odesa Academy “Arcadia”",
ap:["Both the glorious Academy and ancient Arcadia were born in the shade of sacred groves. In Athens, in the grove of the hero Akademos, beneath the olives and plane trees, Plato taught that the soul climbs, step by step, from beautiful things to Beauty itself. Is it not this very path that is cast upon the insignia of the Order?", "And Arcadia itself has been held since antiquity to be the abode of the muses, a quiet and inspired refuge among the groves, where poetry, music and philosophy live side by side with nature.", "Living threads bound the Academy to Arcadia. In the “Symposium” Socrates is taught the wisdom of love by Diotima of Mantinea, an Arcadian city. From Mantinea, too, Lastheneia came to the Academy, one of Plato's two known women students. And when the Arcadians were founding Megalopolis, they asked Plato to be their lawgiver.", "In Rome in 1690 the two dreams merged in a single name: poets founded the Academy of Arcadia, took Greek names for themselves and chose the pipes of Pan as their emblem.", "Today this tradition receives new life on the shore of the Black Sea: Odesa is creating an Academy “Arcadia” of its own. It is not a school in the usual sense but a living cultural and intellectual hearth. It is called to unite people of the word, of science, of art and of good deeds in open dialogue, in the exchange of experience and in safeguarding the spiritual heritage of the City."],
af:"The fellowship of Grandees continues this chain of light: in a grove above the sea, those who serve Beauty, Wisdom and Goodness gather once more.",
cap:"The grove of the Academy"
}]};
(()=>{
const col=(x,y,h,w=15,f="#fff6df")=>`<path d="M${x} ${y}h${w}v${h}h-${w}z" fill="${f}"/><path d="M${x+w*.62} ${y}h${w*.38}v${h}h-${w*.38}z" fill="#c9a77a" opacity=".55"/><path d="M${x-4} ${y-7}h${w+8}v8h-${w+8}zM${x-3} ${y+h-3}h${w+6}v7h-${w+6}z" fill="#f3e2bd"/>`;
const cyp=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 0c-13-22-15-62 0-112 15 50 13 90 0 112z" fill="#1d4a42"/><path transform="translate(${x} ${y}) scale(${s})" d="M0 0c-13-22-15-62 0-112-4 46-4 84 0 112z" fill="#3a7a5e"/>`;
const olive=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 0c4-34-6-56-22-80l8-5c10 14 18 26 22 40 4-20 14-36 28-48l7 6C18-66 8-40 12 0z" fill="#5d4530"/><g fill="#33604f"><circle cx="-34" cy="-104" r="36"/><circle cx="32" cy="-110" r="40"/><circle cx="-2" cy="-140" r="42"/></g><g fill="#6d9a78"><circle cx="-46" cy="-116" r="20"/><circle cx="-12" cy="-156" r="24"/><circle cx="22" cy="-126" r="22"/></g></g>`;
const S=(id,defs,body)=>`<svg class="art-${id}" viewBox="0 0 600 850" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${defs}</defs>${body}</svg>`;
const G=(id,...s)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${s.map((c,i)=>`<stop offset="${i/(s.length-1)}" stop-color="${c}"/>`).join("")}</linearGradient>`;
/* гори, храм, пастух із сопілкою */
GO.gr=S("gr",G("gA","#5b8fc0","#a9c6d8","#f6dfb0","#f7c98c")+G("gB","#8aa3b8","#b9c3c0")+G("gC","#4f7f78","#7fa07a")+G("gD","#5d8a56","#2f5a40"),
`<path d="M0 0h600v850H0z" fill="url(#gA)"/><circle class="su" cx="430" cy="235" r="62" fill="#fff2c4"/><path d="M0 420l90-150 60 70 95-170 80 130 70-90 95 150 110-60v400H0z" fill="url(#gB)"/><path d="M245 170l28 46-22 16-22-18zM90 270l22 26-20 10-16-12zM395 210l18 28-20 8-14-16z" fill="#fff"/>
<path d="M0 520c80-70 150-60 220-30 90-80 220-80 380 0v360H0z" fill="url(#gC)"/><path d="M250 452l130-52 140 56 20 44H232z" fill="#8c7f63"/><path d="M380 400l140 56 20 44H400z" fill="#6c6350"/>
<g transform="translate(280 268)">${[0,34,68,102,136,170].map(x=>col(x,60,90)).join("")}<path d="M-14 48h214v14H-14z" fill="#f3e2bd"/><path d="M-20 48L93 2l113 46z" fill="#fff6df"/><path d="M8 42l85-34 85 34z" fill="#d9bd8d"/><path d="M-18 152h222v9H-18zM-28 161h242v9H-28z" fill="#e6d2a8"/></g>
${cyp(70,560,1.2)}${cyp(118,574,.9)}${cyp(545,560,1.300)}${cyp(505,574,.8)}
<path d="M0 640c120-50 230-10 330 0s190-30 270-20v230H0z" fill="url(#gD)"/><path d="M330 850c-10-60 60-90 40-130-16-34-70-40-50-84 10 40 90 40 100 90 8 40-20 70 0 124z" fill="#bfe3ea"/><path d="M360 850c-4-50 50-84 34-124 18 40-10 74-2 124z" fill="#fff" opacity=".7"/>
<g transform="translate(150 610)"><path d="M-60 92c10-26 110-30 150-4l12 20H-74z" fill="#7a7259"/><path d="M6 78c-4-40 6-66 26-68 22 2 34 30 32 70z" fill="#fbf3df"/><path d="M34 10c20 4 32 30 30 70H40z" fill="#cfb68c"/><path d="M10 72l-34 22 6 10 48-20zM44 74l40 14-3 12-50-14z" fill="#c98f63"/><circle cx="26" cy="-8" r="17" fill="#c98f63"/><path d="M9-10c0-20 34-24 36-2-8-8-24-10-36 2z" fill="#4a3322"/><path d="M8-14c12-10 28-10 38 0" stroke="#6d9a4a" stroke-width="5" fill="none"/><path d="M14 30L-6 14l6-10 26 18z" fill="#c98f63"/><g fill="#e3b866" stroke="#8a6220" stroke-width="1.500"><path d="M-18-4h6v24h-6zM-11-4h6v19h-6zM-4-4h6v14h-6zM3-4h6v9H3z"/></g></g>
<g class="nt" fill="#fff8dc" font-family="Georgia,serif" font-size="34"><text x="70" y="560">♪</text><text x="96" y="520">♫</text><text x="60" y="478">♪</text></g>
${[[430,720],[480,742],[520,712]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M-3 14v12M13 14v12" stroke="#4a4236" stroke-width="4"/><ellipse cx="5" cy="6" rx="19" ry="13" fill="#fffaf0"/><circle cx="-14" cy="-2" r="7" fill="#5b5145"/></g>`).join("")}`);
/* берег Одеси: аркада, акації, вітрила */
const arch=[0,1,2,3].map(i=>{const x=36+i*92;return `<path d="M${x} 640V480h92v160H${x+78}V545a32 34 0 0 0-64 0v95z" fill="#fff8e6"/><path d="M${x+78} 545v95h8V480h6v160H${x+78}z" fill="#d8bd92" opacity=".7"/><path d="M${x+39} 511a32 34 0 0 1 39 34" stroke="#e3bd6b" stroke-width="3" fill="none"/>`}).join("");
const aca=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 0c2-40-2-70-4-110h12c0 40 2 70 8 110z" fill="#54402f"/><g fill="#2f6b58"><circle cx="-40" cy="-122" r="40"/><circle cx="38" cy="-126" r="42"/><circle cx="0" cy="-162" r="48"/></g><g fill="#4f967a"><circle cx="-50" cy="-138" r="20"/><circle cx="-8" cy="-182" r="26"/><circle cx="30" cy="-150" r="22"/></g><g fill="#fffbe9">${[[-52,-104],[-28,-132],[4,-150],[40,-108],[22,-176],[58,-138],[-18,-98]].map(([a,b])=>`<path d="M${a} ${b}c-7 8-5 20 0 27 5-7 7-19 0-27z"/>`).join("")}</g></g>`;
GO.od=S("od",G("oA","#16407c","#5f7fb0","#f0b48a","#ffe0a0")+G("oB","#3aa0b4","#0d5f86")+G("oC","#f3dcae","#c79f69"),
`<path d="M0 0h600v850H0z" fill="url(#oA)"/><circle class="su" cx="300" cy="372" r="70" fill="#fff0bd"/><path d="M0 390h600v300H0z" fill="url(#oB)"/><path d="M262 392h76l-14 12h22l-30 14h24l-44 16h20l-42 20 8-26-24-6 22-12-26-6z" fill="#ffeab0" opacity=".85"/>
<g class="yt"><path d="M120 402V322l40 72zM116 402V336l-28 58z" fill="#fff"/><path d="M82 404h84l-14 16H96z" fill="#0b2f55"/></g><g class="yt b"><path d="M470 398v-52l26 46zM467 398v-42l-18 36z" fill="#fff"/><path d="M444 400h56l-10 11h-36z" fill="#0b2f55"/></g>
<g stroke="#eafcff" stroke-opacity=".6" stroke-width="3" fill="none"><path d="M0 470q38-14 75 0t75 0 75 0 75 0 75 0 75 0 75 0 75 0M0 530q38-16 75 0t75 0 75 0 75 0 75 0 75 0 75 0 75 0"/></g>
<path d="M0 640c140-20 260-30 380-16 90 10 150 26 220 16v210H0z" fill="url(#oC)"/><path d="M0 640c140-20 260-30 380-16 90 10 150 26 220 16v14c-80 12-140-4-222-14-120-14-240-6-378 14z" fill="#fff" opacity=".75"/>
<path d="M24 640h388v14H24zM14 654h408v14H14zM4 668h428v14H4z" fill="#f8ead0"/><path d="M24 470h388v14H24z" fill="#e3bd6b"/><path d="M36 458h364v14H36z" fill="#fff8e6"/>${arch}
<g transform="translate(218 452)"><path d="M-26 6h52v-9h-52zM-15-3h30l-5-14 9-22c-6-6-10-5-12 2 0-9-2-12-7-12s-7 3-7 12c-2-7-6-8-12-2l9 22z" fill="#e3bd6b"/></g>
${aca(520,720,1.250)}${aca(24,742,.8)}
<g transform="translate(330 740)"><path d="M0 60L22-34" stroke="#6b4d30" stroke-width="5"/><path d="M-52-20C-30-66 60-78 92 4z" fill="#fff"/><path d="M-28-32C-6-62 8-62 20-59L10-8zM44-52c26 12 40 30 48 56L58-3z" fill="#d6473f"/></g>
<path d="M96 742c40-18 84-14 110 0l-10 14H104z" fill="#0f6a8c"/><path d="M104 756h92v7h-92z" fill="#0a3f6b"/>`);
/* гай Академії */
const man=(x,y,s,f,h,t="")=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 0c-4-50 2-86 20-88 18 2 24 38 20 88z" fill="${f}"/><path d="M4-88c16 4 20 40 16 88H6z" fill="#0a2038" opacity=".22"/><path d="M-14-70l28 40" stroke="#fff" stroke-opacity=".5" stroke-width="4"/><circle cy="-102" r="13" fill="#c98f63"/><path d="M-13-104c0-16 26-18 26-1-8-7-18-7-26 1z" fill="${h}"/>${t}</g>`;
GO.ac=S("ac",G("aA","#0b2450","#3c5f92","#c99aa0","#ffd9a0")+G("aB","#4f7f58","#1c4634"),
`<path d="M0 0h600v850H0z" fill="url(#aA)"/>${[[60,80],[140,150],[230,60],[320,130],[410,70],[520,120],[560,40],[280,210],[90,230],[480,220]].map(([x,y],i)=>`<path class="s${i%3}" d="M${x} ${y-9}l2.500 6.500 6.500 2.500-6.500 2.500-2.500 6.500-2.500-6.500-6.500-2.500 6.500-2.500z" fill="#fff6d8"/>`).join("")}
<path d="M0 520l110-60 90 30 120-70 110 60 170-50v300H0z" fill="#6f7f9a"/><g transform="translate(262 388)"><path d="M-24 44l62-26 62 26z" fill="#fff6df"/>${[-14,8,30,52,74].map(x=>`<path d="M${x} 48h8v40h-8z" fill="#fff6df"/>`).join("")}<path d="M-24 88h124v7H-24z" fill="#e6d2a8"/></g>
<path d="M0 600c160-44 430-40 600 0v250H0z" fill="url(#aB)"/>
<g>${[0,1].map(i=>col(34+i*510,300,330,26)).join("")}<path d="M14 262h572v32H14z" fill="#fff6df"/><path d="M14 286h572v8H14z" fill="#c9a77a"/><path d="M6 262L300 160l294 102z" fill="#fff6df"/><path d="M70 252l230-80 230 80z" fill="#d9bd8d"/><text x="300" y="284" text-anchor="middle" font-family="Georgia,serif" font-size="22" letter-spacing="6" fill="#8a6220">ΑΚΑΔΗΜΕΙΑ</text><g transform="translate(300 224)" fill="none" stroke="#fff3cf" stroke-width="4"><path d="M-16-20c-14 16-10 36 6 42h20c16-6 20-26 6-42M-16-6h32M-6-6v28M0-6v28M6-6v28"/></g></g>
${olive(150,650,1.250)}${olive(465,655,1.150)}
<path d="M190 700h220v14H190zM206 714h16v26h-16zM378 714h16v26h-16z" fill="#f3e2bd"/>
${man(300,740,1.350,"#fff8e8","#eceae2",`<path d="M-9-96c2 18 16 18 18 0-4 6-14 6-18 0z" fill="#eceae2"/><path d="M14-72l22-42 7 4-18 48z" fill="#c98f63"/>`)}${man(212,752,1.100,"#3aa0b4","#4a3322")}${man(388,752,1.100,"#e3bd6b","#5b3a22",`<circle cx="0" cy="-116" r="7" fill="#5b3a22"/>`)}${man(140,772,1.050,"#d9776a","#2f241c")}${man(456,772,1.050,"#7f94c8","#2f241c")}`);
})();

/* Концепція Премії та Ордена: спільні розділи сайту й альманаху */
GO.x={
"mis": {
"h": [
"Висока місія",
"The high mission"
],
"p": [
"Премія покликана вшановувати видатних людей за життя, коли слово вдячності ще може зігріти серце. Вона відкриває світові імена тих, хто творить велич Одеси, і єднає в одному сузір'ї одеситів, діаспору та друзів Міста з усіх країн.",
"The Award is called to honour outstanding people in their lifetime, while a word of gratitude can still warm the heart. It reveals to the world the names of those who create the greatness of Odesa, and unites in one constellation the people of Odesa, its diaspora and the friends of the City from every country."
],
"w": [
"Ми прагнемо:",
"We aspire:"
],
"l": [
[
"увічнити імена творців, наставників і благодійників Одеси",
"to immortalise the names of Odesa's creators, mentors and benefactors"
],
[
"підносити престиж Міста на міжнародній арені мовою культури та краси",
"to raise the prestige of the City on the international stage in the language of culture and beauty"
],
[
"поєднувати покоління, щоб молодь зростала поруч із величними прикладами",
"to join the generations, so that the young may grow up beside majestic examples"
],
[
"зміцнювати дружбу між Одесою і світом, між рідним берегом і далекими гаванями",
"to strengthen the friendship between Odesa and the world, between the native shore and distant harbours"
],
[
"надихати кожного на діяння, гідні великого Міста",
"to inspire everyone to deeds worthy of the great City"
]
]
},
"vi": [
"П'ять чеснот ведуть кожного лауреата, як п'ять зірок ведуть корабель до гавані.",
"Five virtues lead every laureate, as five stars lead a ship into harbour."
],
"aw": {
"h": [
"Відзнаки лауреата",
"Honours of the laureate"
],
"p": [
"Лауреатові урочисто вручаються:",
"The laureate is solemnly presented with:"
],
"l": [
[
[
"Всесвітній Орден «Гранди Одеси»",
"Осяйний знак найвищої шани, що його носять біля серця."
],
[
"The World Order “Grandees of Odessa”",
"A radiant sign of the highest honour, worn close to the heart."
]
],
[
[
"Диплом лауреата",
"Диплом Міжнародної Премії «Гранди Одеси», який засвідчує заслуги перед Містом і світом."
],
[
"The Laureate's Diploma",
"The Diploma of the International Award “Grandees of Odessa”, bearing witness to services to the City and the world."
]
],
[
[
"Почесний титул «Гранд Одеси»",
"Титул, що навіки поєднує ім'я лауреата з іменем великого Міста."
],
[
"The honorary title “Grandee of Odessa”",
"A title that forever joins the name of the laureate with the name of the great City."
]
]
]
},
"sy": [
"Знак Ордена є Одесою, відлитою в металі. У ньому зійшлися море і небо, гавань і сходи, шлях і повернення додому.",
"The insignia of the Order is Odesa cast in metal. In it sea and sky, harbour and stairs, the voyage and the way home have come together."
],
"sf": [
"Хто носить цей знак, той носить біля серця саму Одесу.",
"Whoever wears this insignia wears Odesa itself close to the heart."
],
"who": {
"h": [
"Кого вшановує Премія",
"Whom the Award honours"
],
"p": [
"Премія відкрита для тих, хто своїм життям і працею прославляє Одесу:",
"The Award is open to those who glorify Odesa by their life and labour:"
],
"l": [
[
"одеситів, які щодня творять її велич",
"people of Odesa who create its greatness every day"
],
[
"представників одеської діаспори, що несуть світло рідного Міста у світ",
"members of the Odesa diaspora who carry the light of their native City into the world"
],
[
"громадян інших країн, які стали Одесі щирими друзями й благодійниками",
"citizens of other countries who have become true friends and benefactors of Odesa"
],
[
"родин і династій, чия любов до Міста передається з покоління в покоління",
"families and dynasties whose love for the City is handed down from generation to generation"
]
]
},
"me": {
"h": [
"Особлива шана: люди в білих халатах",
"A special honour: the people in white coats"
],
"p": [
[
"Коли Місто спить, у вікнах лікарень горить світло. Там не рахують годин і не шукають похвали, там день і ніч триває найшляхетніша праця на землі.",
"When the City sleeps, light burns in the hospital windows. There no one counts the hours or looks for praise; there, day and night, the noblest labour on earth goes on."
],
[
"Їхні руки повертають подих, їхні очі не знають сну, їхні серця вміщують чужий біль і перетворюють його на надію.",
"Their hands give back the breath of life, their eyes know no sleep, their hearts take in the pain of others and turn it into hope."
],
[
"Номінація «Руки, що рятують» є земним уклоном лікарям, медичним сестрам, парамедикам, науковцям і всім, хто присвятив себе здоров'ю людини. Кожне врятоване життя є найвеличнішим пам'ятником їхній праці.",
"The nomination “Healing Hands” is a deep bow to doctors, nurses, paramedics, researchers and all who have devoted themselves to human health. Every life they save is the most majestic monument to their labour."
],
[
"Премія також єднає медичну спільноту: дає змогу ділитися безцінним досвідом, привертає увагу суспільства до потреб медиків і показує молоді, якою високою може бути людська професія.",
"The Award also unites the medical community: it allows priceless experience to be shared, draws society's attention to the needs of medical workers and shows the young how lofty a human profession can be."
]
]
},
"cr": {
"h": [
"За що присвоюється титул",
"Grounds for conferring the title"
],
"p": [
"Титул «Гранд Одеси» присвоюється за особливі, видатні заслуги:",
"The title “Grandee of Odessa” is conferred for special, outstanding services:"
]
},
"no": [
"Кожна номінація є окремою брамою до пантеону Грандів. Їхні назви народилися з самої Одеси: з її моря, сцени, гавані та усмішки.",
"Each nomination is a gate of its own into the pantheon of Grandees. Their names were born of Odesa itself: of its sea, its stage, its harbour and its smile."
],
"inv": {
"h": [
"Запрошення до сузір'я Грандів",
"Join the constellation of Grandees"
],
"g": [
"Вітаємо, шановні здобувачі Міжнародної Премії «Гранди Одеси»!",
"Greetings, esteemed candidates for the International Award “Grandees of Odessa”!"
],
"p": [
[
"Вельмишановні творці, цілителі, наставники, зодчі, меценати! Ваше життя вже стало прекрасною сторінкою одеського літопису. Дозвольте нам вписати її золотом. Дозвольте Місту сказати Вам те, що воно так часто не встигає сказати своїм найкращим дітям: дякуємо, ми пишаємося Вами!",
"Most esteemed creators, healers, mentors, architects and patrons! Your life has already become a beautiful page in the chronicle of Odesa. Allow us to inscribe it in gold. Allow the City to tell you what it so often does not manage to tell its finest children: thank you, we are proud of you!"
],
[
"Запрошуємо Вас узяти участь у Міжнародній Премії «Гранди Одеси» та увійти до величного товариства людей, чиї імена сяють над Чорним морем, мов вогні маяка. Хвилі змінюють одна одну, минають століття, а світло великих людей не згасає ніколи.",
"We invite you to take part in the International Award “Grandees of Odessa” and to enter the majestic company of people whose names shine above the Black Sea like the lights of a beacon. Wave follows wave, the centuries pass, but the light of great people never fades."
]
],
"f": [
"Одеса велична своїми людьми. Одеса велична Вами!",
"Odesa is great through its people. Odesa is great through you!"
]
},
"ci": [
[
"Є міста, які будують із каменю. Одесу збудовано ще й зі світла, солоного вітру, музики та людської мрії. Вона стоїть над морем, мов осяяна сцена, і весь світ дивиться на неї із захопленням.",
"There are cities built of stone. Odesa was also built of light, salt wind, music and human dreams. It stands above the sea like a radiant stage, and the whole world gazes at it in admiration."
],
[
"Тут степ зустрічається з хвилею, а десятки народів віками творили спільну долю. Одеса подарувала людству геніальних письменників і музикантів, славетних лікарів і вчених, мореплавців, зодчих, меценатів. Її Оперний театр належить до найкрасивіших у світі, її сходи ведуть від моря до самого неба, а її усмішку впізнають на всіх континентах.",
"Here the steppe meets the wave, and for centuries dozens of peoples have shaped a common destiny. Odesa has given humankind writers and musicians of genius, celebrated doctors and scholars, seafarers, architects and patrons. Its Opera House is among the most beautiful in the world, its stairs lead from the sea to the very sky, and its smile is recognised on every continent."
],
[
"25 січня 2023 року історичний центр Одеси було внесено до Списку всесвітньої спадщини ЮНЕСКО. Світ визнав те, що одесити знали завжди: це місто є скарбом усього людства.",
"On 25 January 2023 the historic centre of Odesa was inscribed on the UNESCO World Heritage List. The world acknowledged what the people of Odesa had always known: this city is a treasure of all humankind."
],
[
"Та найбільший скарб Одеси не з мармуру й не з бронзи. Це її люди. Їхні імена гідні сяяти так само яскраво, як маяк над нічною гаванню. Саме для них засновано Міжнародну Премію та Всесвітній Орден «Гранди Одеси».",
"Yet the greatest treasure of Odesa is neither marble nor bronze. It is its people. Their names deserve to shine as brightly as a lighthouse above a harbour at night. It is for them that the International Award and World Order “Grandees of Odessa” were founded."
]
],
"gr": [
[
"Слово «гранд» походить від латинського grandis: великий, величний. В Іспанії грандами називали найвищу знать королівства, і вони мали дивовижний привілей: не знімати капелюха перед самим королем.",
"The word “grandee” comes from the Latin grandis: great, majestic. In Spain the grandees were the highest nobility of the kingdom, and they held a wondrous privilege: to keep their hats on before the king himself."
],
[
"Гранд Одеси отримує свою велич не у спадок. Він здобуває її талантом, працею, милосердям і вірністю Місту. Його шляхетність засвідчують діла, його герб складено з добрих справ, а його володіння безмежні, бо це вдячна пам'ять людей.",
"A Grandee of Odessa does not inherit greatness. It is won through talent, labour, mercy and fidelity to the City. Deeds bear witness to this nobility, its coat of arms is composed of good works, and its domains are boundless, for they are the grateful memory of people."
],
[
"Гранд Одеси є почесним титулом людини, чиє життя стало окрасою Міста, чия праця примножила його красу, силу й добре ім'я у світі.",
"Grandee of Odessa is the honorary title of a person whose life has adorned the City and whose labour has multiplied its beauty, its strength and its good name in the world."
]
]
};
