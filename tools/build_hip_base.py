# Сторінки лауреатів премії «Культурна дипломатія» (шаблон ivan-marchuk) + орден/знак + відео
import re, json, os, sys
sys.path.insert(0, '/home/claude/scripts')
from PIL import Image, ImageDraw, ImageFont
ROOT = '/home/claude/cultural-diplomacy-award/laureates/'
tpl = open(ROOT + 'ivan-marchuk/index.html', encoding='utf-8').read()
J = lambda v: json.dumps(v, ensure_ascii=False)
ln = lambda s: '${ln(' + J(s) + ')}'
bl = lambda s: '${bl(' + J(s) + ')}'
tl = lambda *a: '`' + ''.join(a) + '`'

ORG = {'uk': '«Посольство культурної дипломатії»', 'de': '„Botschaft der Kulturdiplomatie“', 'en': '“Embassy of Cultural Diplomacy”', 'fr': '« Ambassade de la diplomatie culturelle »'}
PR = {'uk': ('Всесвітній орден Золотої Зірки Гіппократа', '«Гранд Доктор»'), 'de': ('Weltorden des Goldenen Sterns des Hippokrates', '„Grand Doctor“'), 'en': ('World Order of the Golden Star of Hippocrates', '“Grand Doctor”'), 'fr': ('Ordre mondial de l’Étoile d’or d’Hippocrate', '« Grand Doctor »')}
EXTRA = {
 'order': {'img': '../oleh-pinchuk/order.jpg', 'icon': '🌟',
   'uk': ('🌟 Всесвітній орден', ['Всесвітній орден Золотої Зірки', 'культурної дипломатії'], 'Всесвітній орден Золотої Зірки культурної дипломатії на червоному оксамиті', ['Разом з премією вручено', 'Всесвітній орден Золотої Зірки', 'культурної дипломатії']),
   'de': ('🌟 Weltorden', ['Weltorden des Goldenen Sterns', 'der Kulturdiplomatie'], 'Weltorden des Goldenen Sterns der Kulturdiplomatie auf rotem Samt', ['Zusammen mit dem Preis verliehen:', 'Weltorden des Goldenen Sterns', 'der Kulturdiplomatie']),
   'en': ('🌟 World Order', ['World Order of the Golden Star', 'of Cultural Diplomacy'], 'World Order of the Golden Star of Cultural Diplomacy on red velvet', ['Presented together with the Award:', 'World Order of the Golden Star', 'of Cultural Diplomacy']),
   'fr': ('🌟 Ordre mondial', ['Ordre mondial de l’Étoile d’or', 'de la diplomatie culturelle'], 'Ordre mondial de l’Étoile d’or de la diplomatie culturelle sur velours rouge', ['Remis avec le Prix :', 'Ordre mondial de l’Étoile d’or', 'de la diplomatie culturelle'])},
 'sign': {'img': 'sign.jpg', 'icon': '🎖️', 'link': '../../cultural-diplomat/',
   'uk': ('🎖️ Почесний знак', ['Почесний знак', '«Культурний дипломат»'], 'Почесний знак «Культурний дипломат» у футлярі', ['Разом з премією вручено', 'Почесний знак «Культурний дипломат»', 'складову премії «Культурна дипломатія».']),
   'de': ('🎖️ Ehrenzeichen', ['Ehrenzeichen', '„Kulturdiplomat“'], 'Ehrenzeichen „Kulturdiplomat“ im Etui', ['Zusammen mit dem Preis verliehen:', 'Ehrenzeichen „Kulturdiplomat“', 'Bestandteil des Preises „Kulturdiplomatie“.']),
   'en': ('🎖️ Badge of Honour', ['Badge of Honour', '“Cultural Diplomat”'], 'Badge of Honour “Cultural Diplomat” in its case', ['Presented together with the Award:', 'Badge of Honour “Cultural Diplomat”', 'part of the “Cultural Diplomacy” Award.']),
   'fr': ('🎖️ Insigne d’honneur', ['Insigne d’honneur', '« Diplomate culturel »'], 'Insigne d’honneur « Diplomate culturel » dans son écrin', ['Remis avec le Prix :', 'Insigne d’honneur « Diplomate culturel »', 'composante du Prix « Diplomatie culturelle ».'])},
}
VID = {'uk': ('🎬 Вручення', 'Відео церемонії', 'Вручення премії та ордена, Київ.'),
       'de': ('🎬 Verleihung', 'Video der Zeremonie', 'Verleihung von Preis und Orden, Kyjiw.'),
       'en': ('🎬 Ceremony', 'Video of the ceremony', 'Presentation of the Award and the Order, Kyiv.'),
       'fr': ('🎬 Cérémonie', 'Vidéo de la cérémonie', 'Remise du Prix et de l’Ordre, Kyiv.')}
FIX = {
 'uk': dict(brand="Культурна дипломатія", brandSub="Міжнародна премія", back="← На головну", siteLbl="Офіційний сайт", profileEb="💼 Творчий шлях", profileH="Діяльність", reasonsEb="🎯 Офіційне формулювання", reasonsH="За що присвоюється", src_="Джерело →", wkMore="", ordEb="🏆 Премія", ordName="Емблема ГО «Посольство культурної дипломатії» на червоному оксамиті", mNo="Рішення", mDate="Дата рішення", mCity="Місто", city="Київ", share="🔗 Поділитися", toHome="🏛️ Про премію", copied="Посилання скопійовано", src="Відомості — з відкритих джерел, посилання в картках.", back2="Міжнародна премія «Культурна дипломатія» →"),
 'de': dict(brand="Kulturdiplomatie", brandSub="Internationaler Preis", back="← Startseite", siteLbl="Offizielle Website", profileEb="💼 Künstlerischer Weg", profileH="Tätigkeit", reasonsEb="🎯 Offizielle Begründung", reasonsH="Wofür der Preis verliehen wird", src_="Quelle →", wkMore="", ordEb="🏆 Preis", ordName="Emblem der Organisation „Botschaft der Kulturdiplomatie“ auf rotem Samt", mNo="Beschluss", mDate="Datum", mCity="Ort", city="Kyjiw", share="🔗 Teilen", toHome="🏛️ Über den Preis", copied="Link kopiert", src="Angaben aus offenen Quellen, Links in den Karten.", back2="Internationaler Preis „Kulturdiplomatie“ →"),
 'en': dict(brand="Cultural Diplomacy", brandSub="International Award", back="← Home", siteLbl="Official website", profileEb="💼 Creative path", profileH="Activities", reasonsEb="🎯 Official citation", reasonsH="Grounds for the Award", src_="Source →", wkMore="", ordEb="🏆 Award", ordName="Emblem of the “Embassy of Cultural Diplomacy” on red velvet", mNo="Decision", mDate="Date", mCity="City", city="Kyiv", share="🔗 Share", toHome="🏛️ About the Award", copied="Link copied", src="Information from public sources, links in the cards.", back2="International Award “Cultural Diplomacy” →"),
 'fr': dict(brand="Diplomatie culturelle", brandSub="Prix international", back="← Accueil", siteLbl="Site officiel", profileEb="💼 Parcours", profileH="Activités", reasonsEb="🎯 Citation officielle", reasonsH="Motifs de l’attribution", src_="Source →", wkMore="", ordEb="🏆 Prix", ordName="Emblème de l’« Ambassade de la diplomatie culturelle » sur velours rouge", mNo="Décision", mDate="Date", mCity="Ville", city="Kyiv", share="🔗 Partager", toHome="🏛️ À propos du Prix", copied="Lien copié", src="Informations issues de sources publiques, liens dans les cartes.", back2="Prix international « Diplomatie culturelle » →"),
}
LAUR = {'uk': ('🏆 Лауреат', '🏆 Лауреатка'), 'de': ('🏆 Preisträger des', '🏆 Preisträgerin des'), 'en': ('🏆 Laureate of the', '🏆 Laureate of the'), 'fr': ('🏆 Lauréat du', '🏆 Lauréate du')}
EYE2 = {'uk': 'міжнародної премії', 'de': 'Internationalen Preises', 'en': 'International Award', 'fr': 'Prix international'}
GIVE = {'uk': 'присвоюється', 'de': 'wird verliehen:', 'en': 'is conferred on', 'fr': 'est décerné'}
BY = {'uk': 'За рішенням громадської організації', 'de': 'Auf Beschluss der gemeinnützigen Organisation', 'en': 'By the decision of the public organization', 'fr': 'Par décision de l’organisation publique'}
ORDP = {'uk': ['Премію присвоєно громадською організацією', ORG['uk'], 'місто Київ.'], 'de': ['Der Preis wurde verliehen von der Organisation', ORG['de'], 'Kyjiw.'], 'en': ['The Award was conferred by the public organization', ORG['en'], 'Kyiv.'], 'fr': ['Le Prix a été décerné par l’organisation publique', ORG['fr'], 'Kyiv.']}
FOOT = {'uk': ('ГО', ORG['uk']), 'de': ('Gemeinnützige Organisation', ORG['de']), 'en': ('Public organization', ORG['en']), 'fr': ('Organisation publique', ORG['fr'])}
PRIZE2 = {'uk': 'Міжнародна премія «Культурна дипломатія»', 'de': 'Internationaler Preis „Kulturdiplomatie“', 'en': 'International Award “Cultural Diplomacy”', 'fr': 'Prix international « Diplomatie culturelle »'}

def build(slug, p):
    T = {}
    for lg in ['uk', 'de', 'en', 'fr']:
        X = dict(FIX[lg])
        nm = p['name'][lg]
        ttl = {'uk': f"{nm} — {'лауреатка' if p.get('fem') else 'лауреат'} міжнародної премії «Культурна дипломатія»", 'de': f"{nm} — {'Preisträgerin' if p.get('fem') else 'Preisträger'} des Internationalen Preises „Kulturdiplomatie“", 'en': f"{nm} — Laureate of the International Award “Cultural Diplomacy”", 'fr': f"{nm} — {'lauréate' if p.get('fem') else 'lauréat'} du Prix international « Diplomatie culturelle »"}[lg]
        X['title'] = ttl
        X['eyebrow'] = tl(ln(LAUR[lg][1 if p.get('fem') else 0]), ln(EYE2[lg]), ln(PR[lg][1]))
        X['name'] = tl(ln(nm)); X['countries'] = p['country'][lg]
        X['intro'] = tl(bl(BY[lg]), ln(f"<b>{ORG[lg]}</b>"), bl(GIVE[lg]), ln(f"<b>{PR[lg][0]}</b>"), ln(f"<b>{PR[lg][1]}</b>"), bl(p['who'][lg]), ln(f"<b>{p['dat'][lg]}</b> {p['icon']}✨"))
        for i, r in enumerate(p['roles'][lg]): X[f'role{i+1}'] = r
        X['reasons'] = p['reasons'][lg]
        X['wkEb'], X['wkH'], X['wkP'] = p['wk'][lg]
        X['works'] = p['works'][lg]
        X['ordH'] = tl(ln(PR[lg][0]), ln(PR[lg][1]))
        a, b, c = ORDP[lg]; X['ordP'] = tl(bl(a), ln(b), bl(c))
        X['foot'] = tl(bl(FOOT[lg][0]), ln(FOOT[lg][1]))
        for key in p.get('extra', []):
            e = EXTRA[key][lg]
            X['o2Eb'] = e[0]; X['o2H'] = tl(*[ln(s) for s in e[1]]); X['o2Name'] = e[2]
            X['o2P'] = tl(bl(e[3][0]), ln(e[3][1]), ln(e[3][2]) if key == 'order' else bl(e[3][2]))
        if p.get('video'):
            X['vidEb'], X['vidH'], X['vidP'] = VID[lg]
        T[lg] = X
    js = 'const S = ' + J(p['S']) + ';\nconst T = {\n'
    for lg, X in T.items():
        js += f'  {lg}: {{\n'
        for k, v in X.items():
            js += f'    {k}: ' + (v if isinstance(v, str) and v.startswith('`') else J(v)) + ',\n'
        js += '  },\n'
    js += '};\n'
    s = tpl
    a = s.index('const S = {'); b = s.index('\nlet L;'); s = s[:a] + js + s[b:]
    hero_img = p['hero']
    s = s.replace('<img class="medal" src="emblem.jpg"', f'<img class="medal" src="{hero_img}"')
    s = s.replace('<span class="ln">Ivan Marchuk</span>', f'<span class="ln">{p["latin"]}</span>')
    s = s.replace('<span>🇺🇦</span><b data-t="countries"></b><span>🇺🇦</span>', f'<span>{p["flag"]}</span><b data-t="countries"></b><span>{p["flag"]}</span>')
    i = s.index('<a class="site-btn"'); j = s.index('</a>', i) + 4; s = s[:i] + s[j:]
    s = re.sub(r'\s*<div class="more">.*?</div>', '', s, count=1, flags=re.S)
    for k, e in zip(['🎨', '🏛️', '🌍', '🏆'], p['roleIcons']):
        s = s.replace(f'<span class="e">{k}</span>', f'<span class="e">{e}</span>', 1)
    s = s.replace('href="emblem.jpg" target="_blank" rel="noopener"><img src="emblem.jpg"', 'href="../ivan-marchuk/emblem.jpg" target="_blank" rel="noopener"><img src="../ivan-marchuk/emblem.jpg"')
    s = re.sub(r'\s*<div><span data-t="mNo"></span><b>№ 03</b></div>\s*<div><span data-t="mDate"></span><b>12.05.2022</b></div>', '', s)
    s = re.sub(r'<div class="tags">.*?</div>', '<div class="tags">' + ''.join(f'<span>#{t}</span>' for t in p['tags']) + '</div>', s, count=1, flags=re.S)
    extra_html = ''
    for key in p.get('extra', []):
        img = EXTRA[key]['img']
        extra_html += f'''
<section class="order" id="{key}">
  <div class="container">
    <div class="eyebrow" data-t="o2Eb"></div>
    <h2 data-t="o2H"></h2>
    <div class="order-grid">
      <a class="order-badge velvet-frame" href="{img}" target="_blank" rel="noopener"><img src="{img}" width="1080" height="1080" loading="lazy" data-t-alt="o2Name" alt=""></a>
      <div>
        <p data-t="o2P" style="color:#34404f"></p>
        <div class="order-meta"><div><span data-t="mCity"></span><b data-t="city"></b></div></div>
      </div>
    </div>
  </div>
</section>
'''
    if p.get('video'):
        extra_html += '''
<section id="video" style="background:#0d1b2e;color:#fff">
  <div class="container" style="text-align:center">
    <div class="eyebrow" data-t="vidEb"></div>
    <h2 data-t="vidH" style="color:#fff"></h2>
    <p data-t="vidP" style="color:#c9d0da;margin-top:8px"></p>
    <video controls playsinline preload="metadata" poster="video-poster.jpg" style="display:block;width:100%;max-width:420px;aspect-ratio:480/864;margin:26px auto 0;border-radius:18px;background:#000;box-shadow:0 26px 60px rgba(0,0,0,.45),0 0 0 3px rgba(201,164,92,.6)">
      <source src="ceremony.mp4" type="video/mp4">
    </video>
  </div>
</section>
'''
    s = s.replace('\n\n\n<footer>', extra_html + '\n<footer>', 1) if '\n\n\n<footer>' in s else s.replace('<footer>', extra_html + '<footer>', 1)
    U = f"https://grandeeodessa-rgb.github.io/cultural-diplomacy-award/laureates/{slug}/"
    nm = p['name']['uk']
    TT = T['uk']['title']
    OGT = f"{nm} — премія «Культурна дипломатія»"
    DS = p['ogDesc']
    s = re.sub(r'<title>.*?</title>', f'<title>{TT}</title>', s)
    s = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{TT}. {DS}">', s)
    s = s.replace('https://grandeeodessa-rgb.github.io/cultural-diplomacy-award/laureates/ivan-marchuk/', U)
    s = re.sub(r'(og:title|twitter:title|og:image:alt)" content="[^"]*"', lambda m: m.group(1) + f'" content="{OGT}"', s)
    s = re.sub(r'(og:description|twitter:description)" content="[^"]*"', lambda m: m.group(1) + f'" content="{DS}"', s)
    os.makedirs(ROOT + slug, exist_ok=True)
    assert 'Марчук' not in s and 'Marchuk' not in s and 'Martschuk' not in s, [m.start() for m in re.finditer('Марчук|Marchuk|Martschuk', s)][:3]
    open(ROOT + slug + '/index.html', 'w', encoding='utf-8').write(s)
    # og
    W, H = 1200, 630; og = Image.new('RGB', (W, H)); dr = ImageDraw.Draw(og)
    for r in range(780, 0, -4):
        t = 1 - r / 780; dr.ellipse((600 - r, 180 - r, 600 + r, 180 + r), fill=(int(10 + 28 * t), int(22 + 48 * t), int(40 + 76 * t)))
    gold = (201, 164, 92); gold2 = (228, 201, 143); dr.rectangle((16, 16, W - 16, H - 16), outline=gold, width=2)
    LB = '/usr/share/fonts/truetype/google-fonts/Lora-Variable.ttf'
    def f(sz, w=700):
        ft = ImageFont.truetype(LB, sz); ft.set_variation_by_axes([w]); return ft
    def c(y, t, ft, fill, maxw=580):
        while dr.textlength(t, font=ft) > maxw: ft = f(ft.size - 1)
        w = dr.textlength(t, font=ft); dr.text(((W - w) / 2, y), t, font=ft, fill=fill)
    src = Image.open(ROOT + slug + '/' + hero_img if not hero_img.startswith('..') else os.path.normpath(ROOT + slug + '/' + hero_img)).convert('RGB')
    m = min(src.size); src = src.crop(((src.width - m) // 2, (src.height - m) // 2, (src.width + m) // 2, (src.height + m) // 2))
    cx, cy, R = 600, 160, 135
    dr.ellipse((cx - R - 5, cy - R - 5, cx + R + 5, cy + R + 5), fill=gold)
    mm = src.resize((2 * R, 2 * R), Image.LANCZOS); mk = Image.new('L', mm.size, 0); ImageDraw.Draw(mk).ellipse((0, 0) + mm.size, fill=255); og.paste(mm, (cx - R, cy - R), mk)
    c(314, ("ЛАУРЕАТКА" if p.get('fem') else "ЛАУРЕАТ") + " МІЖНАРОДНОЇ ПРЕМІЇ «КУЛЬТУРНА ДИПЛОМАТІЯ»", f(18, 600), gold)
    c(346, nm, f(64), (255, 255, 255))
    c(438, p['ogRole'], f(24, 500), gold2)
    dr.line((420, 490, 780, 490), fill=gold, width=2)
    c(510, p['ogLine'], f(22, 500), (201, 208, 218))
    c(548, "ГО «Посольство культурної дипломатії»", f(21, 600), (151, 161, 174))
    og.save(ROOT + slug + '/og.jpg', quality=85, optimize=True)
