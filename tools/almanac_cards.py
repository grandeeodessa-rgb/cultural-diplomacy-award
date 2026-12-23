# Картки-прев’ю (Open Graph) для всіх альманахів: обкладинки книг і картки розворотів.
# Запуск з кореня репозиторію (потрібен локальний сервер: python3 -m http.server 8765):
#   python3 tools/almanac_cards.py [covers] [cards] [meta] [only=<тека альманаху>/]
# Альманах премії «Культурна дипломатія» (knyha/): мета-теги пише tools/cd_book.py, тут лише картинки (covers cards only=knyha/)
# Обкладинки рендеряться самими книгами (?og); обкладинка ордена Золотої Зірки — у синій шкірі
# (стилі книги «Кредо»). Картки розворотів: світлина кавалера/лауреатки + «АЛЬМАНАХ …» + ім’я.
import asyncio, json, os, re, shutil, sys, html

SITE = 'https://grandeeodessa-rgb.github.io/cultural-diplomacy-award/'
LOC = 'http://localhost:8765/'
V = '202612151500'
NOPH = []

def load(p):
    t = open(p, encoding='utf8').read(); return json.loads(t[t.index('window.BOOK=') + 12:t.rindex('}') + 1])
def ex(p): return p if p and os.path.exists(p) else None
def lau_photo(slug):
    for n in ('ceremony.jpg', 'photo.jpg'):
        if os.path.exists(f'laureates/{slug}/{n}'): return f'laureates/{slug}/{n}'

VEL = {l['slug']: l for l in load('velich-zhinky-ukrainy/knyha/data.js')['laureates']}

def photo_credo(l):
    if l['kind'] == 'photo': return 'order-credo/knyha/' + l['img']
    return lau_photo(l['slug'])
def photo_gold(l):
    for p in l.get('photos', []):
        if re.search(r'вручення|церемон|серед', p.get('cap', '')) and 'order' not in p['src']:
            return 'order-golden-star/knyha/' + p['src']
    if l['kind'] == 'photo': return 'order-golden-star/knyha/' + l['img']
    return lau_photo(l['slug'])
def doc_credo(l):
    return None if 'order-photo' in l['img'] else 'order-credo/knyha/' + l['img']
def doc_gold(l):
    return None if 'order-photo' in l['img'] else 'order-golden-star/knyha/' + l['img']
def doc_vel(l):
    return ex(f'velich-zhinky-ukrainy/knyha/img/{l["slug"]}.jpg')
def photo_vel_premium(l):
    # альманах премії: лише грамоти; світлина — тільки якщо вона є в data.js (без ордена)
    return ex('velich-zhinky-ukrainy/knyha/' + l['photo']) if l.get('photo') else None
def photo_vel(l):
    v = VEL[l['slug']]
    if v.get('photo'): return ex('velich-zhinky-ukrainy/knyha/' + v['photo'])
    for p in v.get('photos', []):
        if not re.search(r'грамот|диплом|орден[^а]', p.get('cap', '').lower()): return ex('velich-zhinky-ukrainy/knyha/' + p['src'])
    return lau_photo(l['slug'])

ALM = [
 dict(d='knyha/', photo=lambda l: ('knyha/' + l['img']).replace('knyha/../', '') if l['kind'] == 'photo' else None, doc=lambda l: None,
      medal='logo.png', fallback='laureates/ivan-marchuk/emblem.jpg', cover=True,
      kind={'uk': 'лауреатів', 'en': 'of the Laureates'},
      award={'uk': ['Міжнародної премії', '«Культурна дипломатія»'], 'en': ['of the International Award', '“Cultural Diplomacy”']},
      spread={'uk': 'Альманах лауреатів премії «Культурна дипломатія» · {n}', 'en': 'Almanac of the Laureates of the “Cultural Diplomacy” Award · {n}'},
      title={'uk': 'Альманах лауреатів Міжнародної премії «Культурна дипломатія»', 'en': 'Almanac of the Laureates of the International Award “Cultural Diplomacy”'},
      desc={'uk': '', 'en': ''}),
 dict(d='order-credo/knyha/', photo=photo_credo, doc=doc_credo, medal='order-credo/knyha/img/order-star.webp', fallback='order-credo/star.jpg',
      kind={'uk': 'кавалерів', 'en': 'of the Holders'},
      award={'uk': ['Всесвітнього Ордена', 'Золотої Зірки «Кредо»'], 'en': ['of the World Order', 'of the Golden Star “Credo”']},
      spread={'uk': 'Альманах кавалерів ордена «Кредо» · {n}', 'en': 'Almanac of the Holders of the Order “Credo” · {n}'},
      title={'uk': 'Альманах кавалерів Всесвітнього Ордена Золотої Зірки «Кредо»', 'en': 'Almanac of the Holders of the World Order of the Golden Star “Credo”'},
      desc={'uk': 'Золота книга шани кавалерів Всесвітнього Ордена Золотої Зірки «Кредо» — великих митців, учених і подвижників, чиє життя стало світлом для людей. Гортайте сторінки й відкрийте сузір’я видатних доль.',
            'en': 'The golden book of honour of the holders of the World Order of the Golden Star “Credo” — great artists, scholars and devotees whose lives have become a light for people. Turn the pages and discover a constellation of outstanding destinies.'}),
 dict(d='order-golden-star/knyha/', photo=photo_gold, doc=doc_gold, medal='order-golden-star/knyha/img/order-star.webp', fallback='order-golden-star/knyha/img/order-star.webp',
      kind={'uk': 'кавалерів', 'en': 'of the Holders'},
      award={'uk': ['Всесвітнього Ордена Золотої Зірки', 'культурної дипломатії'], 'en': ['of the World Order of the Golden Star', 'of Cultural Diplomacy']},
      spread={'uk': 'Альманах кавалерів ордена Золотої Зірки · {n}', 'en': 'Almanac of the Holders of the Order of the Golden Star · {n}'},
      title={'uk': 'Альманах кавалерів Всесвітнього Ордена Золотої Зірки культурної дипломатії', 'en': 'Almanac of the Holders of the World Order of the Golden Star of Cultural Diplomacy'},
      desc={'uk': 'Золота книга шани кавалерів Всесвітнього Ордена Золотої Зірки культурної дипломатії — посланців, що несуть світові велич української культури й гідність України. Урочисті розвороти, нагороди та світлини кавалерів.',
            'en': 'The golden book of honour of the holders of the World Order of the Golden Star of Cultural Diplomacy — envoys who carry the greatness of Ukrainian culture and the dignity of Ukraine to the world. Solemn spreads, awards and photographs of the holders.'}),
 dict(d='velich-zhinky-ukrainy/knyha/', photo=photo_vel_premium, doc=doc_vel, medal='velich-zhinky-ukrainy/knyha/img/medal.jpg', fallback='velich-zhinky-ukrainy/knyha/img/medal.jpg',
      kind={'uk': 'лауреаток', 'en': 'of the Laureates'},
      award={'uk': ['Міжнародної премії', '«Велич Жінки України»'], 'en': ['of the International Award', '“Greatness of the Woman of Ukraine”']},
      spread={'uk': 'Альманах лауреаток · {n}', 'en': 'Almanac of the Laureates · {n}'},
      title={'uk': 'Альманах лауреаток Міжнародної премії «Велич Жінки України»', 'en': 'Almanac of the Laureates of the International Award “Greatness of the Woman of Ukraine”'},
      desc={'uk': 'Книга шани українським жінкам — лауреаткам Міжнародної премії «Велич Жінки України»: берегиням роду, творчиням майбутнього, посланницям нашої культури у світі. Їхні імена сяють, мов зорі над рідною землею.',
            'en': 'A book of honour for Ukrainian women — laureates of the International Award “Greatness of the Woman of Ukraine”: guardians of the family line, creators of the future, envoys of our culture to the world. Their names shine like stars above their native land.'}),
 dict(d='velich-zhinky-ukrainy/orden-knyha/', photo=photo_vel, doc=lambda l: ex(f'velich-zhinky-ukrainy/orden-knyha/img/{l["slug"]}.jpg'), medal='velich-zhinky-ukrainy/orden-knyha/img/order-star.webp', fallback='velich-zhinky-ukrainy/orden-knyha/img/order-star.webp',
      kind={'uk': 'кавалерок', 'en': 'of the Holders'},
      award={'uk': ['Всесвітнього ордена', '«Велич Жінки України»'], 'en': ['of the World Order', '“Greatness of the Woman of Ukraine”']},
      spread={'uk': 'Альманах кавалерок ордена «Велич Жінки України» · {n}', 'en': 'Almanac of the Holders of the Order “Greatness of the Woman of Ukraine” · {n}'},
      title={'uk': 'Альманах кавалерок Всесвітнього ордена «Велич Жінки України»', 'en': 'Almanac of the Holders of the World Order “Greatness of the Woman of Ukraine”'},
      desc={'uk': 'Золота скрижаль честі: кавалерки Всесвітнього ордена «Велич Жінки України», чиє життя стало служінням — у слові й пісні, у науці, мистецтві та громадському подвижництві. Орденська зірка сяє на грудях найгідніших.',
            'en': 'A golden tablet of honour: the holders of the World Order “Greatness of the Woman of Ukraine”, whose lives have become a calling — in word and song, in science, art and selfless public service. The star of the Order shines upon the most worthy.'}),
]
for a in ALM:
    if not os.path.exists(a['d'] + 'en/index.html'): raise SystemExit('немає ' + a['d'] + 'en/')

def names(a, l, lang):
    if 'given' in l:
        g, s = (l['en']['given'], l['en']['surname']) if lang == 'en' else (l['given'], l['surname'])
        return [g, s], f'{g} {s}'
    e = l['en'] if lang == 'en' else l
    ls = [x for x in e['lines'] if x]
    if ' '.join(ls) != e['name']:
        w = e['name'].split(); k = (len(w) + 1) // 2; ls = [' '.join(w[:k]), ' '.join(w[k:])] if len(w) > 1 else w
    return ls, e['name']
def country(l, lang):
    if 'given' in l and 'country' not in l: return ('Ukraine' if lang == 'en' else 'Україна')
    e = l['en'] if lang == 'en' else l
    return (e.get('country') or l.get('country') or '').replace('|', ' · ')

# ---------- HTML картки розвороту ----------
CARD = '''<!DOCTYPE html><html><head><meta charset="utf-8"><base href="{loc}">
<style>
*{{box-sizing:border-box;margin:0}} html,body{{width:1200px;height:630px;overflow:hidden}}
body{{background:radial-gradient(ellipse at 30% 40%,#24359a 0%,#16236a 45%,#0b1438 100%);font-family:Lora,serif;color:#f0d38a;position:relative}}
body::before{{content:"";position:absolute;inset:0;background:radial-gradient(1.2px 1.2px at 12% 18%,#fff8,transparent),radial-gradient(1px 1px at 82% 12%,#fff9,transparent),radial-gradient(1.4px 1.4px at 92% 78%,#fff7,transparent),radial-gradient(1px 1px at 6% 86%,#fff8,transparent),radial-gradient(1px 1px at 55% 6%,#fff6,transparent),radial-gradient(1.2px 1.2px at 47% 95%,#fff6,transparent)}}
.fr{{position:absolute;inset:16px;border:2px solid transparent;border-image:linear-gradient(135deg,#f7e3a3,#a87726,#f0d38a,#8a6220,#f7e3a3) 1}}
.fr::before{{content:"";position:absolute;inset:7px;border:1px solid rgba(240,211,138,.5)}}
.edge{{position:absolute;right:16px;top:16px;bottom:16px;width:10px;background:repeating-linear-gradient(180deg,#f7e3a3 0 1px,#b8862f 1px 3px);opacity:.9}}
.ph{{position:absolute;left:{px}px;top:{py}px;width:{pw}px;height:{phh}px;padding:7px;background:linear-gradient(135deg,#f7e3a3,#a87726 40%,#f0d38a 70%,#8a6220);box-shadow:0 18px 40px rgba(0,0,10,.6)}}
.ph img{{display:block;width:100%;height:100%;object-fit:{fit};object-position:50% 28%;background:{phbg}}}
.tx{{position:absolute;left:{tx}px;right:52px;top:34px;bottom:60px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}}
.md{{width:92px;height:92px;object-fit:contain;{mdr}filter:drop-shadow(0 4px 10px rgba(0,0,0,.6))}}
.ln{{display:block;white-space:nowrap}}
.alm{{margin-top:8px;font-weight:700;font-size:66px;letter-spacing:.16em;padding-left:.16em;background:linear-gradient(180deg,#f7e3a3 0%,#d8a84b 45%,#a87726 62%,#f0d38a 100%);-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 2px 0 rgba(5,8,40,.7))}}
.kind{{font-style:italic;font-size:31px;margin-top:2px}}
.aw{{margin-top:8px;font-size:25px;line-height:1.25;color:#f3dfa6}}
.aw .ln:last-child{{font-weight:700;font-size:28px}}
.tx>*{{max-width:100%}} .aw,.nm{{width:100%}}
.orn{{width:220px;height:1px;margin:16px 0 14px;background:linear-gradient(90deg,transparent,#f0d38a,transparent)}}
.nm{{font-weight:700;font-size:56px;line-height:1.12;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.45)}}
.ct{{margin-top:12px;font:600 17px Montserrat,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#e6c77e}}
.org{{position:absolute;left:{tx}px;right:52px;bottom:34px;text-align:center;font:600 12px Montserrat,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:rgba(240,211,138,.75)}}
</style></head><body><div class="fr"></div><div class="edge"></div>
<div class="ph"><img src="{photo}"></div>
<div class="tx"><img class="md" src="{medal}"><div class="alm ln">{alm}</div><div class="kind ln">{kind}</div>
<div class="aw">{aw}</div><i class="orn"></i><div class="nm">{nm}</div><div class="ct ln">{ct}</div></div>
<div class="org ln">{org}</div>
<script>
function fit(el,min){{const p=el.parentElement;let fs=parseFloat(getComputedStyle(el).fontSize);while(el.scrollWidth>p.clientWidth&&fs>min){{fs-=.5;el.style.fontSize=fs+"px";}}}}
document.fonts.ready.then(()=>{{const c=document.querySelector(".ct");if(c.textContent.length>34)c.style.letterSpacing=".08em";document.querySelectorAll(".tx .ln,.nm .ln,.aw .ln").forEach(e=>fit(e,9));
const tx=document.querySelector(".tx");let k=0;while(tx.scrollHeight>tx.clientHeight&&k++<30){{document.querySelectorAll(".nm,.aw,.kind,.alm").forEach(e=>e.style.fontSize=(parseFloat(getComputedStyle(e).fontSize)*.96)+"px");}}
document.body.dataset.ok=1;}});
</script></body></html>'''

def card_html(a, l, lang):
    from PIL import Image
    ph = a['photo'](l); fit = 'cover'; phbg = '#0b1438'
    if not ph:
        ph = a['doc'](l); fit = 'contain'
    if not ph: ph = a['fallback']
    w, h = Image.open(ph).size; r = max(.75, min(1.33, w / h))
    if ph == a['fallback']: r = 1; fit = 'contain'
    NOPH.append((a['d'], l['slug'])) if fit == 'contain' else None
    pw, phh = (500, round(500 / r)) if r >= 1 else (round(520 * r), 520)
    if phh > 520: phh = 520; pw = round(520 * r)
    px = 60 + (500 - pw) // 2; py = (630 - phh) // 2
    nl, full = names(a, l, lang)
    e = lambda s: html.escape(s)
    return CARD.format(loc=LOC, px=px, py=py, pw=pw, phh=phh, fit=fit, phbg=phbg, tx=600,
        mdr='border-radius:50%;' if a['medal'].endswith('medal.jpg') else '',
        photo=e(ph), medal=e(a['medal']), alm='ALMANAC' if lang == 'en' else 'АЛЬМАНАХ', kind=e(a['kind'][lang]),
        aw=''.join(f'<span class="ln">{e(x)}</span>' for x in a['award'][lang]),
        nm=''.join(f'<span class="ln">{e(x)}</span>' for x in nl), ct=e(country(l, lang)),
        org=e('Public organization “Embassy of Cultural Diplomacy”' if lang == 'en' else 'ГО «Посольство культурної дипломатії»')), full

async def render(jobs_cards, jobs_urls, routes):
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg = await b.new_page(viewport={'width': 1200, 'height': 630})
        async def hnd(route):
            u = route.request.url
            if 'fonts.g' in u: return await route.abort()
            for x, y in routes:
                if x in u: return await route.fulfill(path=y)
            await route.continue_()
        await pg.route('**/*', hnd)
        for hh, out in jobs_cards:
            await pg.set_content(hh); await pg.wait_for_selector('body[data-ok]', timeout=15000)
            await pg.wait_for_timeout(150)
            await pg.screenshot(path=out, type='jpeg', quality=88)
        for u, out in jobs_urls:
            await pg.goto(u); await pg.wait_for_timeout(1600)
            await pg.screenshot(path=out, type='jpeg', quality=88)
        await b.close()

# ---------- мета-теги ----------
def set_meta(path, url, title, desc, img, alt, lang):
    h = open(path, encoding='utf8').read()
    imgu = f'{img}?v={V}'
    want = [('property', 'og:type', 'book'), ('property', 'og:url', url), ('property', 'og:title', title),
            ('property', 'og:description', desc), ('property', 'og:image', imgu), ('property', 'og:image:secure_url', imgu),
            ('property', 'og:image:type', 'image/jpeg'), ('property', 'og:image:width', '1200'), ('property', 'og:image:height', '630'),
            ('property', 'og:image:alt', alt), ('name', 'twitter:card', 'summary_large_image'), ('name', 'twitter:title', title),
            ('name', 'twitter:description', desc), ('name', 'twitter:image', imgu)]
    if lang == 'en':
        want += [('property', 'og:locale', 'en_GB'), ('property', 'og:site_name', 'Public organization “Embassy of Cultural Diplomacy”')]
    else:
        want += [('property', 'og:locale', 'uk_UA'), ('property', 'og:site_name', 'ГО «Посольство культурної дипломатії»')]
    for attr, k, v in want:
        tag = f'<meta {attr}="{k}" content="{html.escape(v, quote=True)}">'
        rx = re.compile(r'<meta (?:property|name)="%s" content="[^"]*">' % re.escape(k))
        if rx.search(h): h = rx.sub(lambda m: tag, h, count=1)
        else: h = h.replace('</head>', tag + '\n</head>', 1)
    h = re.sub(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{url}">', h, count=1)
    if '<link rel="canonical"' not in h: h = h.replace('</title>', f'</title>\n<link rel="canonical" href="{url}">', 1)
    open(path, 'w', encoding='utf8').write(h)

def main(steps):
    cards, urls, routes = [], [], []
    log = []
    only = next((s[5:] for s in steps if s.startswith('only=')), None)
    for a in ALM:
        if only and a['d'] != only or not only and a['d'] == 'knyha/': continue
        d = a['d']; B = load(d + 'data.js'); L = B['laureates']
        os.makedirs(d + 'og/en', exist_ok=True)
        if 'covers' in steps and (a.get('cover') or d.startswith(('order-golden-star', 'velich-zhinky-ukrainy/orden'))):
            urls.append((LOC + d + 'index.html?og', d + 'og/book.jpg'))
            urls.append((LOC + d + 'en/index.html?og', d + 'og/en/book.jpg'))
            if d.startswith('order-golden-star'):
                routes.append(('order-golden-star/knyha/book.css', os.path.abspath('order-credo/knyha/book.css')))
        for lang, pre in (('uk', ''), ('en', 'en/')):
            if 'meta' in steps:
                set_meta(d + pre + 'index.html', SITE + d + pre, a['title'][lang], a['desc'][lang], SITE + d + f'og/{pre}book.jpg', a['title'][lang], lang)
            log.append((SITE + d + pre, SITE + d + f'og/{pre}book.jpg?v={V}'))
            for l in L:
                hh, full = card_html(a, l, lang)
                out = d + f'og/{pre}{l["slug"]}.jpg'
                if 'cards' in steps: cards.append((hh, out))
                page = d + f'{pre}{l["slug"]}/index.html'
                if os.path.exists(page):
                    t = a['spread'][lang].format(n=full)
                    if 'meta' in steps:
                        hp = open(page, encoding='utf8').read()
                        m = re.search(r'<meta property="og:description" content="([^"]*)"', hp)
                        desc = html.unescape(m.group(1)) if m else ''
                        if not desc:
                            e = l['en'] if lang == 'en' and 'en' in l else l
                            desc = ' · '.join(e.get('roles', [])[:3])
                        set_meta(page, SITE + d + f'{pre}{l["slug"]}/', t, desc, SITE + out, t, lang)
                    log.append((SITE + d + f'{pre}{l["slug"]}/', SITE + out + f'?v={V}'))
                else:
                    print('НЕМАЄ сторінки', page)
    # окремий лендінг альманаху «Велич Жінки України»
    a = next(x for x in ALM if x['d'] == 'velich-zhinky-ukrainy/knyha/')
    if 'covers' in steps and not only: shutil.copy('velich-zhinky-ukrainy/knyha/og/book.jpg', 'velich-zhinky-ukrainy/almanakh/og-book.jpg')
    if 'meta' in steps and not only:
        set_meta('velich-zhinky-ukrainy/almanakh/index.html', SITE + 'velich-zhinky-ukrainy/almanakh/', a['title']['uk'], a['desc']['uk'],
                 SITE + 'velich-zhinky-ukrainy/almanakh/og-book.jpg', a['title']['uk'], 'uk')
    log.append((SITE + 'velich-zhinky-ukrainy/almanakh/', SITE + f'velich-zhinky-ukrainy/almanakh/og-book.jpg?v={V}'))
    if cards or urls: asyncio.run(render(cards, urls, routes))
    json.dump(log, open('/tmp/og_log.json', 'w'), ensure_ascii=False, indent=0)
    json.dump(sorted(set(NOPH)), open('/tmp/noph.json', 'w'))
    print('cards', len(cards), 'covers', len(urls), 'links', len(log))

main(sys.argv[1:] or ['covers', 'cards', 'meta'])
