import sys, re, json
sys.path.insert(0,'/home/claude/scripts')
from credo_people import P
from PIL import Image, ImageDraw, ImageFont
ROOT='/home/claude/cultural-diplomacy-award/laureates/'
tpl=open(ROOT+'borys-paton/index.html',encoding='utf-8').read()
MON={'uk':['січня','лютого','березня','квітня','травня','червня','липня','серпня','вересня','жовтня','листопада','грудня'],
'de':['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],
'en':['January','February','March','April','May','June','July','August','September','October','November','December'],
'fr':['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre']}
J=json.dumps
def lnj(s): return '${ln('+J(s,ensure_ascii=False)+')}'
def blj(s): return '${bl('+J(s,ensure_ascii=False)+')}'
def tl(*parts): return '`'+''.join(parts)+'`'
def build(slug,p):
    d,m,y=p['date'].split('.'); m=int(m); d=int(d)
    no=p['no']
    L={}
    for lg in ['uk','de','en','fr']:
        nm=p['name'][lg]; fem=p['fem']
        if lg=='uk':
            cav='Кавалерка' if fem else 'Кавалер'
            L[lg]=dict(title=f"{nm} — {cav.lower()} Всесвітнього Ордена Золотої Зірки «Кредо»", brand="Орден «Кредо»", brandSub="Всесвітній орден", back="← На головну", siteLbl="Офіційний сайт",
              eyebrow=tl(lnj('🌟 '+cav),lnj('Всесвітнього Ордена'),lnj('Золотої Зірки «Кредо»')),
              intro=tl(blj('За рішенням громадської організації'),lnj('<b>«Посольство культурної дипломатії»</b>'),blj('вручено'),lnj('<b>Всесвітній Орден</b>'),lnj(f'<b>Золотої Зірки «Кредо» № {no}</b>'),blj(p['who'][lg]),lnj(f"<b>{p['dat'][lg]}</b> {p['icon']}🌟")),
              profileEb="💼 Творчий шлях", profileH="Діяльність", reasonsEb="🎯 Офіційне формулювання", reasonsH="За що вручено орден",
              wkEb=p['icon']+" Творчість", wkH="Вибрані сторінки", wkP="Головні віхи творчого шляху.", src_="Джерело →", wkMore="Офіційний сайт →",
              ordEb="🌟 Всесвітній орден", ordH=tl(lnj('Всесвітній Орден'),lnj('Золотої Зірки «Кредо»')), ordName="Всесвітній Орден Золотої Зірки «Кредо» на червоному оксамиті",
              ordP=tl(blj('Рішення про нагородження'),lnj('Всесвітнім Орденом Золотої Зірки «Кредо»'),blj(f"№ {no} від {d} {MON[lg][m-1]} {y} року, місто Київ.")),
              mNo="Рішення", mDate="Дата рішення", mCity="Місто", city="Київ", share="🔗 Поділитися", toHome="🌟 Про орден «Кредо»", copied="Посилання скопійовано",
              src="Відомості — з відкритих джерел, посилання в картках.", foot=tl(blj('ГО'),lnj('«Посольство культурної дипломатії»')), back2="Всесвітній Орден Золотої Зірки «Кредо» →")
        elif lg=='de':
            cav='Trägerin des' if fem else 'Träger des'
            L[lg]=dict(title=f"{nm} — {cav.replace(' des','')} des Weltordens des Goldenen Sterns „Credo“", brand="Orden „Credo“", brandSub="Weltorden", back="← Startseite", siteLbl="Offizielle Website",
              eyebrow=tl(lnj('🌟 '+cav),lnj('Weltordens des'),lnj('Goldenen Sterns „Credo“')),
              intro=tl(blj('Auf Beschluss der gemeinnützigen Organisation'),lnj('<b>„Botschaft der Kulturdiplomatie“</b>'),blj('wurde der'),lnj('<b>Weltorden des Goldenen</b>'),lnj(f'<b>Sterns „Credo“ Nr. {no}</b>'),blj('verliehen '+p['who'][lg]),lnj(f"<b>{p['dat'][lg]}</b> {p['icon']}🌟")),
              profileEb="💼 Künstlerischer Weg", profileH="Tätigkeit", reasonsEb="🎯 Offizielle Begründung", reasonsH="Wofür der Orden verliehen wurde",
              wkEb=p['icon']+" Werk", wkH="Ausgewählte Stationen", wkP="Die wichtigsten Stationen des künstlerischen Weges.", src_="Quelle →", wkMore="Offizielle Website →",
              ordEb="🌟 Weltorden", ordH=tl(lnj('Weltorden des'),lnj('Goldenen Sterns „Credo“')), ordName="Weltorden des Goldenen Sterns „Credo“ auf rotem Samt",
              ordP=tl(blj('Beschluss über die Verleihung des'),lnj('Weltordens des Goldenen Sterns „Credo“'),blj(f"Nr. {no} vom {d}. {MON[lg][m-1]} {y}, Kyjiw.")),
              mNo="Beschluss", mDate="Datum des Beschlusses", mCity="Ort", city="Kyjiw", share="🔗 Teilen", toHome="🌟 Über den Orden „Credo“", copied="Link kopiert",
              src="Angaben aus offenen Quellen, Links in den Karten.", foot=tl(blj('Gemeinnützige Organisation'),lnj('„Botschaft der Kulturdiplomatie“')), back2="Weltorden des Goldenen Sterns „Credo“ →")
        elif lg=='en':
            L[lg]=dict(title=f"{nm} — Holder of the World Order of the Golden Star “Credo”", brand="Order “Credo”", brandSub="World Order", back="← Home", siteLbl="Official website",
              eyebrow=tl(lnj('🌟 Holder of the'),lnj('World Order of the'),lnj('Golden Star “Credo”')),
              intro=tl(blj('By the decision of the public organization'),lnj('<b>“Embassy of Cultural Diplomacy”</b>'),blj('the'),lnj('<b>World Order of the Golden</b>'),lnj(f'<b>Star “Credo” No. {no}</b>'),blj('was presented '+p['who'][lg]),lnj(f"<b>{p['dat'][lg]}</b> {p['icon']}🌟")),
              profileEb="💼 Creative path", profileH="Activities", reasonsEb="🎯 Official citation", reasonsH="Grounds for the Order",
              wkEb=p['icon']+" Work", wkH="Highlights", wkP="Key milestones of a creative life.", src_="Source →", wkMore="Official website →",
              ordEb="🌟 World Order", ordH=tl(lnj('World Order of the'),lnj('Golden Star “Credo”')), ordName="World Order of the Golden Star “Credo” on red velvet",
              ordP=tl(blj('Decision on awarding the'),lnj('World Order of the Golden Star “Credo”'),blj(f"No. {no} dated {MON[lg][m-1]} {d}, {y}, Kyiv.")),
              mNo="Decision", mDate="Date of decision", mCity="City", city="Kyiv", share="🔗 Share", toHome="🌟 About the Order “Credo”", copied="Link copied",
              src="Information from public sources, links in the cards.", foot=tl(blj('Public organization'),lnj('“Embassy of Cultural Diplomacy”')), back2="World Order of the Golden Star “Credo” →")
        else:
            L[lg]=dict(title=f"{nm} — titulaire de l’Ordre mondial de l’Étoile d’or « Credo »", brand="Ordre « Credo »", brandSub="Ordre mondial", back="← Accueil", siteLbl="Site officiel",
              eyebrow=tl(lnj('🌟 Titulaire de'),lnj('l’Ordre mondial de'),lnj('l’Étoile d’or « Credo »')),
              intro=tl(blj('Par décision de l’organisation publique'),lnj('<b>« Ambassade de la diplomatie culturelle »</b>'),blj('a été remis'),lnj('<b>l’Ordre mondial de l’Étoile</b>'),lnj(f'<b>d’or « Credo » n° {no}</b>'),blj(p['who'][lg]),lnj(f"<b>{p['dat'][lg]}</b> {p['icon']}🌟")),
              profileEb="💼 Parcours", profileH="Activités", reasonsEb="🎯 Citation officielle", reasonsH="Motifs de l’attribution de l’Ordre",
              wkEb=p['icon']+" Œuvre", wkH="Temps forts", wkP="Les grandes étapes d’un parcours artistique.", src_="Source →", wkMore="Site officiel →",
              ordEb="🌟 Ordre mondial", ordH=tl(lnj('Ordre mondial de'),lnj('l’Étoile d’or « Credo »')), ordName="Ordre mondial de l’Étoile d’or « Credo » sur velours rouge",
              ordP=tl(blj('Décision d’attribution de'),lnj('l’Ordre mondial de l’Étoile d’or « Credo »'),blj(f"n° {no} du {d} {MON[lg][m-1]} {y}, Kyiv.")),
              mNo="Décision", mDate="Date de la décision", mCity="Ville", city="Kyiv", share="🔗 Partager", toHome="🌟 À propos de l’Ordre « Credo »", copied="Lien copié",
              src="Informations issues de sources publiques, liens dans les cartes.", foot=tl(blj('Organisation publique'),lnj('« Ambassade de la diplomatie culturelle »')), back2="Ordre mondial de l’Étoile d’or « Credo » →")
        X=L[lg]
        X['name']=tl(lnj(nm)); X['countries']=p['country'][lg]
        for i,r in enumerate(p['roles'][lg]): X[f'role{i+1}']=r
        X['reasons']=p['reasons'][lg]; X['works']=p['works'][lg]
    js='const S = '+J(p['S'],ensure_ascii=False)+';\nconst T = {\n'
    for lg,X in L.items():
        js+=f'  {lg}: {{\n'
        for k,v in X.items():
            if isinstance(v,str) and v.startswith('`'): js+=f'    {k}: {v},\n'
            else: js+=f'    {k}: {J(v,ensure_ascii=False)},\n'
        js+='  },\n'
    js+='};\n'
    s=tpl
    a=s.index('const S = {'); b=s.index('\nlet L;'); s=s[:a]+js+s[b:]
    s=s.replace('<div class="latin"><span class="ln">Borys Paton · 1918–2020</span></div>',f'<div class="latin"><span class="ln">{p["latin"]}</span></div>')
    s=s.replace('<span>🇺🇦</span><b data-t="countries"></b><span>🇺🇦</span>',f'<span>{p["flag"]}</span><b data-t="countries"></b><span>{p["flag"]}</span>')
    s=s.replace('<span class="e">🔬</span>',f'<span class="e">{p["icon"]}</span>')
    i=s.index('<a class="site-btn"'); j=s.index('</a>',i)+4
    if p['site']:
        s=s[:i]+s[i:j].replace('https://paton.kiev.ua',p['site']).replace('<b>paton.kiev.ua</b>',f'<b>{p["siteName"]}</b>')+s[j:]
        s=s.replace('<div class="more"><a href="https://paton.kiev.ua"',f'<div class="more"><a href="{p["site"]}"')
    else:
        s=s[:i]+s[j:]
        s=re.sub(r'<div class="more">.*?</div>','',s,count=1,flags=re.S)
    tag=re.sub(r"[^\w]","",p['name']['uk']); tagL=re.sub(r"[^A-Za-z]","",p['name']['en'])
    s=re.sub(r'<div class="tags">.*?</div>',f'''<div class="tags">
          <span>#{tag}</span><span>#ОрденКредо</span><span>#AdAstra</span><span>#ПосольствоКультурноїДипломатії</span>
          <span>#{tagL}</span><span>#OrdoCredo</span><span>#EmbassyOfCulturalDiplomacy</span>
        </div>''',s,count=1,flags=re.S)
    s=s.replace('<b>№ 1</b>',f'<b>№ {no}</b>').replace('<b>18.11.2011</b>',f'<b>{p["date"]}</b>')
    U=f"https://grandeeodessa-rgb.github.io/cultural-diplomacy-award/laureates/{slug}/"
    nm=p['name']['uk']; cav='кавалерка' if p['fem'] else 'кавалер'
    TT=f"{nm} — {cav} Всесвітнього Ордена Золотої Зірки «Кредо»"
    OGT=f"{nm} — Орден Золотої Зірки «Кредо»"
    DS=f"{p['ogRole']}. Рішення № {no} від {p['date']}, Київ."
    s=re.sub(r'<title>.*?</title>',f'<title>{TT}</title>',s)
    s=re.sub(r'<meta name="description" content="[^"]*">',f'<meta name="description" content="{TT}. {DS}">',s)
    s=s.replace('https://grandeeodessa-rgb.github.io/cultural-diplomacy-award/laureates/borys-paton/',U)
    s=re.sub(r'(og:title|twitter:title|og:image:alt)" content="[^"]*"',lambda mm:mm.group(1)+f'" content="{OGT}"',s)
    s=re.sub(r'(og:description|twitter:description)" content="[^"]*"',lambda mm:mm.group(1)+f'" content="{DS}"',s)
    import os; os.makedirs(ROOT+slug,exist_ok=True)
    open(ROOT+slug+'/index.html','w',encoding='utf-8').write(s)
    # og
    oi=Image.open(ROOT+'oleh-pinchuk/credo-star.jpg').convert('RGB').crop((0,0,944,944))
    W,H=1200,630; og=Image.new('RGB',(W,H)); dr=ImageDraw.Draw(og)
    for r in range(780,0,-4):
        t=1-r/780; dr.ellipse((600-r,180-r,600+r,180+r),fill=(int(10+28*t),int(22+48*t),int(40+76*t)))
    gold=(201,164,92); gold2=(228,201,143); dr.rectangle((16,16,W-16,H-16),outline=gold,width=2)
    LB='/usr/share/fonts/truetype/google-fonts/Lora-Variable.ttf'
    def f(sz,w=700):
        ft=ImageFont.truetype(LB,sz); ft.set_variation_by_axes([w]); return ft
    def c(y,t,ft,fill,maxw=580):
        while dr.textlength(t,font=ft)>maxw: ft=f(ft.size-1)
        w=dr.textlength(t,font=ft); dr.text(((W-w)/2,y),t,font=ft,fill=fill)
    cx,cy,R=600,160,135
    dr.ellipse((cx-R-5,cy-R-5,cx+R+5,cy+R+5),fill=gold)
    mm=oi.resize((2*R,2*R),Image.LANCZOS); mk=Image.new('L',mm.size,0); ImageDraw.Draw(mk).ellipse((0,0)+mm.size,fill=255); og.paste(mm,(cx-R,cy-R),mk)
    c(314,("КАВАЛЕРКА" if p['fem'] else "КАВАЛЕР")+" ВСЕСВІТНЬОГО ОРДЕНА ЗОЛОТОЇ ЗІРКИ «КРЕДО»",f(18,600),gold)
    c(346,nm,f(64),(255,255,255))
    c(438,p['ogRole'],f(24,500),gold2)
    dr.line((420,490,780,490),fill=gold,width=2)
    c(510,f"Рішення № {no} · {p['date']} · Київ",f(22,500),(201,208,218))
    c(548,"ГО «Посольство культурної дипломатії»",f(21,600),(151,161,174))
    og.save(ROOT+slug+'/og.jpg',quality=85,optimize=True)
for slug,p in P.items(): build(slug,p); print('built',slug)
