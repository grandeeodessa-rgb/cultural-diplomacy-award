# Англійська версія альманаху кавалерок Всесвітнього ордена «Велич Жінки України»
# (velich-zhinky-ukrainy/orden-knyha/en/). Запуск з кореня репозиторію: python3 tools/orden_book_en.py
# Створює: поле "en" у data.js, book-en.js, перемикач УКР | ENG, en/index.html, en/<slug>/index.html.
import json, os, re

D = 'velich-zhinky-ukrainy/orden-knyha/'
SITE = 'https://grandeeodessa-rgb.github.io/cultural-diplomacy-award/'
ROOT = SITE + D
ROOT_EN = ROOT + 'en/'

def load(p):
    t = open(p, encoding='utf8').read(); return json.loads(t[t.index('=') + 1:t.rindex('}') + 1])

MON = dict(zip('січня лютого березня квітня травня червня липня серпня вересня жовтня листопада грудня'.split(),
               'January February March April May June July August September October November December'.split()))
def en_date(s):
    m = re.match(r'(\d+) (\S+) (\d{4})', s or '')
    return f'{MON[m.group(2)]} {m.group(1)}, {m.group(3)}' if m else s

REASONS = {
 'liubov-hontaruk': [
  'For a unique literary legacy: profound works of prose and poetry that enrich the Ukrainian word and touch the hearts of readers;',
  'For tireless teaching: educating new generations, shaping intellectual values and passing on wisdom;',
  'For mastery in the art of translation: building intercultural dialogue, opening world literary masterpieces to Ukrainian readers and presenting the Ukrainian word abroad;',
  'For an active civic stance: service to society and the affirmation of civic principles;',
  'For strengthening the cultural potential of Ukraine and opening new aesthetic horizons.'],
 'oksana-balaieskul': [
  'For a significant personal contribution to Ukrainian vocal art: as an Honoured Artist of Variety Arts of Ukraine, Oksana Viktorivna enriches the cultural space with performing mastery of the highest level;',
  'For tireless concert work and for carrying Ukrainian song across the world: her performances, solo and with creative ensembles, bring the beauty of Ukrainian music to wide audiences far beyond her homeland;',
  'For active cultural work and the representation of Ukraine abroad, in Canada in particular, and for shaping a radiant image of Ukraine in the international arena;',
  'For her personal example and devotion to art: her professionalism, talent and wish to give joy through music are a source of inspiration and pride.'],
 'vladyslava-melnykova': [
  'For a weighty personal contribution to Ukrainian fine art;',
  'For the art project “Kyiv Through Time” — an artistic reflection on past and present, the image of Kyiv as a city of resilience, spirituality and beauty;',
  'For preserving the historical memory and architectural heritage of the capital;',
  'For supporting talented artists of Ukraine and affirming the greatness of the Ukrainian woman.'],
 'olena-ptashchenko': [
  'For a weighty personal contribution to the economic science of Ukraine;',
  'For fruitful research and teaching and for training specialists in economic cybernetics and digital technologies;',
  'For high professionalism and devoted service to Ukrainian higher education;',
  'For affirming the greatness of the Ukrainian woman in the world of science.'],
 'yevheniia-holovachova': [
  'For active public work;',
  'For weighty achievements in fashion as a Ukrainian model and fashion blogger;',
  'For worthily representing Ukraine in the international arena as a finalist of prestigious beauty pageants;',
  'For the purposefulness, elegance and tireless energy with which she shows the world the strength, beauty and talents of Ukrainian women.'],
 'iryna-holovatiuk-yuzefpolska': [
  'For outstanding managerial mastery, strategic vision and the improvement of a medical institution in the most difficult conditions;',
  'For introducing the highest standards of medical care, heartfelt concern for patients and the safe birth of new Ukrainians;',
  'For public service: the city programme “Health” and the project “To You, the Future of Odesa!”;',
  'For a weighty contribution to strengthening the Ukrainian healthcare system and affirming the greatness of the Ukrainian woman.'],
 'yevheniia-kharsiuk': [
  'For worthily representing Ukraine in the international arena of beauty;',
  'For achievements in prestigious international pageants and active work for the image of Ukraine on the world stage;',
  'For combining a high education with professional experience in finance, banking, insurance and the management of hotel and tourism business;',
  'For making Ukraine known and loved throughout the world.'],
 'iryna-balan': [
  'For a weighty contribution to the art of jewellery, a refined aesthetic approach and many years of successful business;',
  'For creating a unique space of beauty and craftsmanship — a multi-brand gallery of designer jewellery that reveals outstanding talents of designers;',
  'For active participation in building women’s leadership, supporting business ties and many years of weighty work in the Club of Successful Women of Ukraine;',
  'For high civic responsibility, devotion to excellence and a significant contribution to strengthening the prestige of Ukrainian entrepreneurship.'],
 'stefaniia-didenko': [
  'For a weighty personal contribution to public and volunteer work;',
  'For strengthening international ties as an Ambassador of Cultural Diplomacy of the World and assistant to the Consul of Romania in Kharkiv;',
  'For worthily representing Ukraine at all-Ukrainian and international forums and for expert work in the quality of higher education;',
  'For affirming the greatness of the Ukrainian woman.'],
}
CTRY = {'Україна': 'Ukraine', 'Україна – Канада': 'Ukraine – Canada'}

# ---------- data.js ----------
V = {l['slug']: l for l in load('velich-zhinky-ukrainy/knyha/data.js')['laureates']}
B = load(D + 'data.js')
for l in B['laureates']:
    v = V[l['slug']]['en']
    line = l.get('line')
    if line: line = 'Presentation of the Order · ' + en_date(line.split('·')[-1].strip())
    l['en'] = {'given': v['given'], 'surname': v['surname'], 'date': en_date(l.get('date')),
               'country': CTRY[l['country']], 'line': line, 'roles': v['roles'], 'reasons': REASONS[l['slug']]}
B['root_en'] = ROOT_EN
open(D + 'data.js', 'w', encoding='utf8').write('window.BOOK=' + json.dumps(B, ensure_ascii=False) + ';\n')

# ---------- перемикач мови (в обох мовах) ----------
SW = '''/* перемикач мови УКР / ENG: той самий розворот іншою мовою */
(function(){
  const bar=$(".bar"), tb=$("#toc"); if(!bar||!tb) return;
  const EN=document.documentElement.lang==="en";
  const sw=document.createElement("div"); sw.className="lng"; sw.setAttribute("role","group"); sw.setAttribute("aria-label",EN?"Language":"Мова");
  sw.innerHTML=`<button type="button" data-l="uk"${EN?"":' aria-current="true"'}>УКР</button><button type="button" data-l="en"${EN?' aria-current="true"':""}>ENG</button>`;
  bar.insertBefore(sw,tb);
  sw.addEventListener("click",e=>{const b=e.target.closest("button[data-l]"); if(!b) return; const to=b.dataset.l;
    try{localStorage.setItem("alm-lang",to);}catch(er){}
    if((to==="en")===EN) return; const sl=currentSlug();
    location.href=new URL((to==="en"?"en/":"")+(sl?sl+"/":""),document.baseURI).href;});
})();
'''
LNGCSS = ('.lng{display:flex;height:44px;border-radius:999px;border:1px solid rgba(240,211,138,.35);background:rgba(10,18,60,.55);overflow:hidden;flex:none}\n'
          '.lng button{min-width:44px;padding:0 10px;font:600 12px Montserrat,sans-serif;letter-spacing:.06em;color:rgba(240,211,138,.7);background:none;border:0;cursor:pointer;white-space:nowrap}\n'
          '.lng button[aria-current]{background:rgba(201,151,63,.28);color:var(--gold2)}\n'
          '.lng button:focus-visible{outline:2px solid var(--gold2);outline-offset:-2px}\n'
          '@media(max-width:380px){.lng button{min-width:40px;padding:0 7px}.bar{gap:4px}}\n')
css = open(D + 'book.css', encoding='utf8').read()
ENCSS = 'html[lang="en"] .cv .award{font-size:calc(var(--u)*4.4)}\nhtml[lang="en"] .cv .award .ln:first-child{font-size:.85em}\n'
if '.lng{' not in css: css += LNGCSS
if ENCSS not in css: css += ENCSS
open(D + 'book.css', 'w', encoding='utf8').write(css)

src = open(D + 'book.js', encoding='utf8').read()
ANCH = '$("#toc")&&$("#toc").addEventListener'
if 'перемикач мови' not in src:
    src = src.replace(ANCH, SW + ANCH, 1)
    open(D + 'book.js', 'w', encoding='utf8').write(src)

# ---------- book-en.js ----------
R = [
 ('const B=window.BOOK, L=B.laureates,', 'const B=window.BOOK, L=B.laureates.map(l=>Object.assign({},l,l.en)),'),
 ('<span class="ln">Всесвітнього ордена</span><span class="ln">«Велич Жінки України»</span>', '<span class="ln">of the World Order</span><span class="ln">“Greatness of the Woman of Ukraine”</span>'),
 ('<span class="ln">Всесвітній орден</span><span class="ln">«Велич Жінки України»</span>', '<span class="ln">World Order</span><span class="ln">“Greatness of the Woman of Ukraine”</span>'),
 ('`Рішення про вручення ордена <b>№ ${esc(l.no)}</b> · ${esc(l.date)} · м. ${esc(l.city)}`', '`Decision on the presentation of the Order <b>No. ${esc(l.no)}</b> · ${esc(l.date)} · Kyiv`'),
 ('`${esc(l.date)} · м. ${esc(l.city)}`', '`${esc(l.date)} · Kyiv`'),
 ('`Посвідчення ордена · № ${esc(l.no)}`', '`Certificate of the Order · No. ${esc(l.no)}`'),
 ('"Грамота лауреатки премії"', '"Laureate’s Certificate of the Award"'),
 ('"Знак ордена"', '"Insignia of the Order"'), ('"Нагороди кавалерки"', '"The Holder’s Awards"'),
 ('<span class="fit">ГО «Посольство культурної дипломатії»</span>', '<span class="fit">NGO “Embassy of Cultural Diplomacy”</span>'),
 ('<span class="big fit">АЛЬМАНАХ</span><span class="sub">кавалерок</span>', '<span class="big fit">ALMANAC</span><span class="sub">of the Holders</span>'),
 ('Том I · 2026', 'Volume I · 2026'),
 ('<span class="ln">Посольство</span><span class="ln">культурної дипломатії</span>', '<span class="ln">Embassy of</span><span class="ln">Cultural Diplomacy</span>'),
 ('<span class="ln">Громадська організація</span><span class="ln">«Посольство культурної дипломатії»</span></div>', '<span class="ln">Public organization</span><span class="ln">“Embassy of Cultural Diplomacy”</span></div>'),
 ('<span class="ln">Альманах</span><span class="ln">кавалерок</span>', '<span class="ln">Almanac</span><span class="ln">of the Holders</span>'),
 ('<span class="ln">Том перший</span><span class="ln">Київ · 2026</span>', '<span class="ln">Volume One</span><span class="ln">Kyiv · 2026</span>'),
 ('<h3>Слово до альманаху</h3>', '<h3>A Word to the Almanac</h3>'),
 ('<p class="first">Ця книга — золота скрижаль честі. На її сторінках закарбовано імена жінок, яких громадська організація <span class="nw">«Посольство культурної дипломатії»</span> удостоїла найвищої відзнаки — Всесвітнього ордена <span class="nw">«Велич Жінки України»</span>.</p>',
  '<p class="first">This book is a golden tablet of honour. Engraved on its pages are the names of women whom the Public organization <span class="nw">“Embassy of Cultural Diplomacy”</span> has deemed worthy of its highest distinction — the World Order <span class="nw">“Greatness of the Woman of Ukraine”</span>.</p>'),
 ('<p>Орденська зірка сяє на грудях тих, чиє життя стало служінням: у слові й пісні, у науці й лікарському покликанні, у мистецтві, праці та громадському подвижництві. Кожна з них несе у світ світло рідної землі та гідність українського імені.</p>',
  '<p>The star of the Order shines upon the breast of those whose life has become a calling: in word and song, in science and in the healer’s vocation, in art, in labour and in selfless public service. Each of them carries into the world the light of her native land and the dignity of the Ukrainian name.</p>'),
 ('<p>Гортаючи ці сторінки, схиляймо голову перед мудрістю, красою і незламною силою українських жінок — берегинь роду, творчинь майбутнього, посланниць нашої культури в усьому світі.</p>',
  '<p>As we turn these pages, let us bow our heads before the wisdom, beauty and unbreakable strength of Ukrainian women — guardians of the family line, creators of the future, envoys of our culture throughout the world.</p>'),
 ('<p>Нехай їхні імена сяють, мов зорі над рідною землею, і надихають нові покоління на звитягу, творчість і любов до України.</p>',
  '<p>May their names shine like stars above their native land and inspire new generations to valour, creativity and love for Ukraine.</p>'),
 ('Роман Каширін<small>Засновник ГО «Посольство культурної дипломатії»</small>', 'Roman Kashyrin<small>Founder of the NGO “Embassy of Cultural Diplomacy”</small>'),
 ('<h3>Зміст</h3>', '<h3>Contents</h3>'),
 ('aria-label="Збільшити зображення"', 'aria-label="Enlarge image"'),
 ('<span class="ln">Кавалерка ордена</span><span class="ln">«Велич Жінки України»</span>', '<span class="ln">Holder of the Order</span><span class="ln">“Greatness of the Woman of Ukraine”</span>'),
 ('Альманах кавалерок · сторінка ${n+1}', 'Almanac of the Holders · page ${n+1}'),
 ('<h4>За що нагороджено</h4>', '<h4>Grounds for the award</h4>'),
 ('href="${SITE}laureates/${l.slug}/" target="_blank" rel="noopener">Сторінка кавалерки →</a>', 'href="${SITE}laureates/${l.slug}/?lang=en" target="_blank" rel="noopener">Holder’s page →</a>'),
 ('<span class="ln">Ода</span><span class="ln">Українській Жінці</span>', '<span class="ln">Ode</span><span class="ln">to the Ukrainian Woman</span>'),
 ('<span class="ln">«Велич Жінки України»</span></b><small><span class="ln">Всесвітній орден</span></small>', '<span class="ln">“Greatness of the Woman of Ukraine”</span></b><small><span class="ln">World Order</span></small>'),
 ('<span class="ln">Громадська організація</span><span class="ln">«Посольство культурної дипломатії»</span></small>', '<span class="ln">Public organization</span><span class="ln">“Embassy of Cultural Diplomacy”</span></small>'),
 ('const url = sl? sl+"/" : "./";', 'const url = sl? "en/"+sl+"/" : "en/";'),
 ('`${l.given} ${l.surname} — Альманах кавалерок ордена «Велич Жінки України»` : "Альманах кавалерок Всесвітнього ордена «Велич Жінки України»"',
  '`${l.given} ${l.surname} — Almanac of the Holders of the Order “Greatness of the Woman of Ukraine”` : "Almanac of the Holders of the World Order “Greatness of the Woman of Ukraine”"'),
 ('label="Обкладинка"', 'label="Cover"'), ('label="Задня обкладинка"', 'label="Back cover"'),
 ('label="Титул"', 'label="Title page"'), ('label="Слово · Зміст"', 'label="Foreword · Contents"'), ('label="Ода Українській Жінці"', 'label="Ode to the Ukrainian Woman"'),
 ('`Сторінка ${c+1} з ${M}`:`Розворот ${s+1} з ${NL+1}`', '`Page ${c+1} of ${M}`:`Spread ${s+1} of ${NL+1}`'),
 ('"Вимкнути звук":"Увімкнути звук"', '"Turn sound off":"Turn sound on"'),
 ('url=B.root+(sl?sl+"/":"")', 'url=B.root_en+(sl?sl+"/":"")'),
 ('`${l.given} ${l.surname} — кавалерка Всесвітнього ордена «Велич Жінки України»` : "Альманах кавалерок Всесвітнього ордена «Велич Жінки України»"',
  '`Almanac of the Holders · ${l.given} ${l.surname}` : "Almanac of the Holders of the World Order “Greatness of the Woman of Ukraine”"'),
 ('toast("Посилання на цей розворот скопійовано")', 'toast("The link to this spread has been copied")'), ('prompt("Посилання:",url)', 'prompt("Link:",url)'),
 ('`Нагорода: ${l.given} ${l.surname}`', '`Award: ${l.given} ${l.surname}`'),
]
POEM_UK = re.search(r'<div class="poem">.*?</div></div>', src).group(0)
POEM_EN = ('<div class="poem">'
 '<div class="st"><span class="ln">Above Ukraine a radiant star is burning —</span><span class="ln">A woman’s greatness crowned in shining gold;</span><span class="ln">She guards her kin and truth with steadfast yearning</span><span class="ln">And bears the lamp of faith, serene and bold.</span></div>'
 '<div class="st"><span class="ln">In word and song, in toil and every learning</span><span class="ln">Her talent ripens like the golden grain;</span><span class="ln">Eternity she cradles, pages turning,</span><span class="ln">And breathes her holy breath on hill and plain.</span></div>'
 '<div class="st"><span class="ln">Across the seas, through borders and through ages</span><span class="ln">She bears the honour and the flag of home;</span><span class="ln">And like the Order’s star, through all life’s stages,</span><span class="ln">Her service shines wherever she may roam.</span></div>'
 '<div class="st"><span class="ln">So flow, o hymn, above the heavens sounding,</span><span class="ln">Let every heart reply like strings that ring:</span><span class="ln">Glory to You, O Woman of Ukraine, —</span><span class="ln">Majestic, faithful, free — of You we sing!</span></div>'
 '</div>')
en = src.replace(POEM_UK, POEM_EN)
for a, b in R:
    assert a in en, a[:80]
    en = en.replace(a, b)
left = [m for m in re.findall(r'[^\n]*[А-Яа-яІіЇїЄєҐґ][^\n]*', en) if not m.strip().startswith(('/*', '//')) and 'УКР' not in m and 'throw new Error' not in m and 'Мова' not in m and '//' not in m]
assert not left, left
open(D + 'book-en.js', 'w', encoding='utf8').write(en)
print('ok')

# ---------- en/index.html та en/<slug>/index.html ----------
H = open(D + 'index.html', encoding='utf8').read()
HR = [
 ('<html lang="uk">', '<html lang="en">'), ('<base href="./">', '<base href="../">'),
 ('<span>Велич Жінки України</span></a>', '<span>Greatness of the Woman of Ukraine</span></a>'),
 ('embassy/" aria-label="Посольство культурної дипломатії"><img src="../../logo.png" alt=""><span><span>Посольство</span><span>культурної дипломатії</span></span>',
  'embassy/?lang=en" aria-label="Embassy of Cultural Diplomacy"><img src="../../logo.png" alt=""><span><span>Embassy of</span><span>Cultural Diplomacy</span></span>'),
 ('aria-label="Зміст"', 'aria-label="Contents"'), ('<span class="lbl">Зміст</span>', '<span class="lbl">Contents</span>'),
 ('aria-label="Звук"', 'aria-label="Sound"'), ('aria-label="Поділитися цим розворотом"', 'aria-label="Share this spread"'),
 ('<span class="lbl">Поділитися</span>', '<span class="lbl">Share</span>'), ('aria-label="Альманах кавалерок"', 'aria-label="Almanac of the Holders"'),
 ('aria-label="Гортання"', 'aria-label="Page turning"'), ('aria-label="Назад"', 'aria-label="Back"'), ('aria-label="Далі"', 'aria-label="Next"'),
 ('Гортайте пальцем, стрілками або торкніться краю сторінки', 'Swipe, use the arrows or tap the edge of a page'),
 ('aria-label="Нагорода"', 'aria-label="Award"'), ('aria-label="Закрити"', 'aria-label="Close"'),
 ('Для гортання альманаху увімкніть JavaScript.', 'Please enable JavaScript to turn the pages of the almanac.'),
]
for a, b in HR:
    assert a in H, a; H = H.replace(a, b)
H = re.sub(r'<script src="book\.js\?v=\d+"></script>', '<script src="book-en.js?v=202612151500"></script>', H)
os.makedirs(D + 'en', exist_ok=True)
open(D + 'en/index.html', 'w', encoding='utf8').write(H)
for l in B['laureates']:
    os.makedirs(D + 'en/' + l['slug'], exist_ok=True)
    h = H.replace('<base href="../">', '<base href="../../">').replace('window.START=null;', f'window.START="{l["slug"]}";')
    open(D + 'en/' + l['slug'] + '/index.html', 'w', encoding='utf8').write(h)
print('html ok')
