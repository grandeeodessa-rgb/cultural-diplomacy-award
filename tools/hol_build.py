import sys,re,json
sys.path.insert(0,'/home/claude/scripts')
from build_cd import build, ROOT
J=lambda v: json.dumps(v,ensure_ascii=False)
slug='yevheniia-holovachova'
CU={'uk':'Україна — Німеччина / Франція / Нідерланди / Литва / Норвегія / США','de':'Ukraine — Deutschland / Frankreich / Niederlande / Litauen / Norwegen / USA','en':'Ukraine — Germany / France / Netherlands / Lithuania / Norway / USA','fr':'Ukraine — Allemagne / France / Pays-Bas / Lituanie / Norvège / États-Unis'}
EN='Evgeniia Golovachova'
p=dict(fem=True,flag='🇺🇦',latin=EN,icon='🌟',hero='../oleh-pinchuk/order.jpg',extra=['order'],
 roleIcons=['🌟','📸','👑','🤝'],
 ogRole='Фотомодель, фешн-блогерка · Україна – світ',ogLine='Орден № 502 · Вірча грамота № 098 · Київ',
 ogDesc='Публічна особа, українська фотомодель і фешн-блогерка, фіналістка міжнародних конкурсів краси. Премія «Культурна дипломатія» (№ 1042), Всесвітній орден Золотої Зірки культурної дипломатії, Почесний знак «Культурний дипломат» і Вірча грамота № 098.',
 tags=['ЄвгеніяГоловачова','КультурнаДипломатія','ОрденКультурноїДипломатії','КультурнийДипломат','ВірчаГрамота','ПосольствоКультурноїДипломатії','EvgeniiaGolovachova','CulturalDiplomacy'],
 S={},
 name=dict(uk='Євгенія Головачова',de=EN,en=EN,fr=EN),
 dat=dict(uk='Євгенії Олександрівні Головачовій',de=EN,en=EN,fr=EN),
 country=CU,
 who=dict(uk='публічній особі, українській фотомоделі та фешн-блогерці',de='an die Persönlichkeit des öffentlichen Lebens, ukrainisches Fotomodell und Fashion-Bloggerin',en='the public figure, Ukrainian photo model and fashion blogger',fr='à la personnalité publique, mannequin photo ukrainienne et blogueuse de mode'),
 roles=dict(
  uk=['Публічна особа','Українська фотомодель і фешн-блогерка','Фіналістка міжнародних конкурсів краси','Культурний дипломат; Вірча грамота № 098 від 01.12.2026'],
  de=['Persönlichkeit des öffentlichen Lebens','Ukrainisches Fotomodell und Fashion-Bloggerin','Finalistin internationaler Schönheitswettbewerbe','Kulturdiplomatin; Beglaubigungsschreiben Nr. 098 vom 01.12.2026'],
  en=['Public figure','Ukrainian photo model and fashion blogger','Finalist of international beauty pageants','Cultural diplomat; Letter of Credence No. 098 of 01.12.2026'],
  fr=['Personnalité publique','Mannequin photo ukrainienne et blogueuse de mode','Finaliste de concours de beauté internationaux','Diplomate culturelle ; lettre de créance n° 098 du 01.12.2026']),
 reasons=dict(
  uk=['За гідне представлення України на міжнародних конкурсах краси;','За утвердження образу української жінки у світі моди та фотомистецтва;','За зміцнення культурних зв’язків між Україною, Німеччиною, Францією, Нідерландами, Литвою, Норвегією та США. 🌟'],
  de=['Für die würdige Vertretung der Ukraine bei internationalen Schönheitswettbewerben;','Für die Stärkung des Bildes der ukrainischen Frau in Mode und Fotokunst;','Für die Stärkung der kulturellen Verbindungen zwischen der Ukraine, Deutschland, Frankreich, den Niederlanden, Litauen, Norwegen und den USA. 🌟'],
  en=['For worthily representing Ukraine at international beauty pageants;','For upholding the image of the Ukrainian woman in fashion and photographic art;','For strengthening cultural ties between Ukraine, Germany, France, the Netherlands, Lithuania, Norway and the USA. 🌟'],
  fr=['Pour avoir dignement représenté l’Ukraine dans des concours de beauté internationaux ;','Pour l’affirmation de l’image de la femme ukrainienne dans la mode et l’art photographique ;','Pour l’affermissement des liens culturels entre l’Ukraine, l’Allemagne, la France, les Pays-Bas, la Lituanie, la Norvège et les États-Unis. 🌟']),
 wk=dict(uk=('📸 Діяльність','Мода, образ, Україна','Головні напрями діяльності.'),de=('📸 Wirken','Mode, Bild, Ukraine','Die wichtigsten Tätigkeitsbereiche.'),en=('📸 Work','Fashion, image, Ukraine','The main areas of her work.'),fr=('📸 Action','Mode, image, Ukraine','Les grands axes de son action.')),
 works=dict(
  uk=[['Фотомодель','Україна','Українська фотомодель.',''],['Фешн-блогінг','Мода','Фешн-блогерка, публічна особа.',''],['Конкурси краси','Міжнародні','Фіналістка міжнародних конкурсів краси.','']],
  de=[['Fotomodell','Ukraine','Ukrainisches Fotomodell.',''],['Fashion-Blog','Mode','Fashion-Bloggerin, Persönlichkeit des öffentlichen Lebens.',''],['Schönheitswettbewerbe','International','Finalistin internationaler Schönheitswettbewerbe.','']],
  en=[['Photo model','Ukraine','Ukrainian photo model.',''],['Fashion blogging','Fashion','Fashion blogger and public figure.',''],['Beauty pageants','International','Finalist of international beauty pageants.','']],
  fr=[['Mannequin photo','Ukraine','Mannequin photo ukrainienne.',''],['Blog de mode','Mode','Blogueuse de mode, personnalité publique.',''],['Concours de beauté','Internationaux','Finaliste de concours de beauté internationaux.','']]))
build(slug,p)
f=ROOT+slug+'/index.html'; s=open(f,encoding='utf-8').read()
s=s.replace('<span>🇺🇦</span><b data-t="countries"></b><span>🇺🇦</span>','<span>🇺🇦</span><b data-t="countries"></b><span>🌍</span>')
# numbers in premium and order sections
a='''        <div class="order-meta">
          <div><span data-t="mCity"></span><b data-t="city"></b></div>'''
assert a in s
s=s.replace(a,'''        <div class="order-meta">
          <div><span data-t="mNo"></span><b>№ 1042</b></div>
          <div><span data-t="mDate"></span><b>26.11.2026</b></div>
          <div><span data-t="mCity"></span><b data-t="city"></b></div>''',1)
a='<div class="order-meta"><div><span data-t="mCity"></span><b data-t="city"></b></div></div>'
assert s.count(a)==1
s=s.replace(a,'<div class="order-meta"><div><span data-t="mNo"></span><b>№ 502</b></div><div><span data-t="mDate"></span><b>01.12.2026</b></div><div><span data-t="mCity"></span><b data-t="city"></b></div></div>')
s=s.replace('<section class="order" id="order">\n  <div class="container">\n    <div class="eyebrow" data-t="o2Eb">','<section class="order" id="world-order">\n  <div class="container">\n    <div class="eyebrow" data-t="o2Eb">')
# credence + docs sections from Sokolyk
sk=open(ROOT+'ihor-sokolyk/index.html',encoding='utf-8').read()
st=sk[sk.index('<style>\n  .cred{'):sk.index('<section class="cred"')]
DOCS=[('diploma.jpg','d1'),('order-box.jpg','d2'),('order-cert.jpg','d3'),('pin.jpg','d4'),('badge-cert.jpg','d5'),('mandate.jpg','d6'),('credence-uk.jpg','d7'),('credence-en.jpg','d8')]
cards=''.join(f'<a class="doc" href="{i}" target="_blank" rel="noopener"><img src="{i}" loading="lazy" alt=""><span class="n">{n[1]}</span><span class="dt" data-t="{n}"></span><small data-t="{n}m"></small></a>' for i,n in DOCS)
sec=st.replace('</style>','''  .docs{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr));gap:18px;margin-top:26px}
  .doc{display:flex;flex-direction:column;border-radius:14px;overflow:hidden;background:#fff;text-decoration:none;box-shadow:0 18px 40px rgba(0,0,0,.4),0 0 0 3px rgba(201,164,92,.55);position:relative;min-width:0}
  .doc img{display:block;width:100%;height:240px;object-fit:cover;object-position:center top;background:#f4efe3}
  .doc .n{position:absolute;top:10px;left:10px;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:#c9a45c;color:#0d1b2e;font-weight:700}
  .doc .dt{display:block;padding:12px 12px 2px;color:#0d1b2e;font-weight:700;font-size:.95rem;line-height:1.3;min-width:0}
  .doc small{display:block;padding:0 12px 12px;color:#5b6676;font-size:.82rem}
  .set{display:block;margin-top:26px;border-radius:16px;overflow:hidden;box-shadow:0 22px 50px rgba(0,0,0,.45),0 0 0 3px rgba(201,164,92,.6)}
  .set img{display:block;width:100%;height:auto}
</style>''')
sec+='''<section class="cred" id="documents">
  <div class="container">
    <div class="eyebrow" data-t="dcEb"></div>
    <h2 data-t="dcH"></h2>
    <p class="lead" data-t="dcLead"></p>
    <a class="set" href="award-set.jpg" target="_blank" rel="noopener"><img src="award-set.jpg" width="1600" height="1200" loading="lazy" alt=""></a>
    <div class="docs">'''+cards+'''</div>
  </div>
</section>
<section class="cred" id="credence" style="border-top:1px solid rgba(201,164,92,.25)">
  <div class="container">
    <div class="eyebrow" data-t="crEb"></div>
    <h2 data-t="crH"></h2>
    <p class="lead" data-t="crLead"></p>
    <div class="cred-text">
      <h3 data-t="crTxtH"></h3>
      <div data-t="crTxt"></div>
      <div class="cred-meta">
        <div><span data-t="crNo"></span><b>№ 098</b></div>
        <div><span data-t="crIss"></span><b>01.12.2026</b></div>
        <div><span data-t="crVal"></span><b>01.12.2027</b></div>
        <div><span data-t="mCity"></span><b data-t="city"></b></div>
      </div>
    </div>
  </div>
</section>
'''
s=s.replace('<footer>',sec+'\n<footer>',1)
ln=lambda *a:''.join(f'<span class="ln">{x}</span>' for x in a)
def skT(lg,k):
  m=re.search(r'\n  '+lg+r': \{(.*?)\n  \},',sk,re.S); b=m.group(1)
  return json.loads(re.search(r'\n    '+k+r': (".*?"),\n',b).group(1))
X={}
for lg in ['uk','de','en','fr']:
  t=skT(lg,'crTxt')
  t=t.replace({'uk':'<b>Ігорю Мироновичу Соколику</b> (Україна – Канада)','de':'<b>Ihor Sokolyk</b> (Ukraine – Kanada)','en':'<b>Ihor Sokolyk</b> (Ukraine – Canada)','fr':'<b>Ihor Sokolyk</b> (Ukraine – Canada)'}[lg],
     {'uk':'<b>Євгенії Олександрівні Головачовій</b> ('+CU['uk']+')'}.get(lg,f'<b>{EN}</b> ({CU[lg]})'))
  assert 'Sokolyk' not in t and 'Соколик' not in t
  X[lg]=dict(crTxt=t,crTxtH=skT(lg,'crTxtH'),crNo=skT(lg,'crNo'),crIss=skT(lg,'crIss'),crVal=skT(lg,'crVal'),crEb=skT(lg,'crEb'))
U=X['uk'];U.update(crH=ln('Вірча грамота','культурного дипломата'),crLead='Громадська організація «Посольство культурної дипломатії» надала Євгенії Олександрівні Головачовій Вірчу грамоту культурного дипломата № 098 українською та англійською мовами.',
 dcEb='📂 Нагороди та документи',dcH=ln('Усі нагороди','і документи'),dcLead='На фото — повний комплект нагород і документів, врученх Євгенії Головачовій. Кожну позицію можна відкрити більшою.',
 ordP=ln('Рішення про присвоєння')+ln('Міжнародної премії')+ln('«Культурна дипломатія»')+'<span class="bl">№ 1042 від 26.11.2026, місто Київ.</span>',
 o2P='<span class="bl">Разом з премією вручено</span>'+ln('Всесвітній орден Золотої Зірки','культурної дипломатії')+'<span class="bl">Посвідчення № 502 від 01.12.2026.</span>',
 d1=ln('Диплом лауреатки','Міжнародної премії','«Культурна дипломатія»'),d1m='Cultural Diplomacy Ambassador Mandate · Рішення № 1042 від 26.11.2026, Київ',
 d2=ln('Всесвітній орден Золотої Зірки','культурної дипломатії'),d2m='Орден у футлярі',
 d3=ln('Посвідчення до ордена')+ln('World Order of','Cultural Diplomacy'),d3m='№ 502 від 01.12.2026',
 d4=ln('Почесний знак','«Культурний дипломат»'),d4m='Знак у футлярі',
 d5=ln('Посвідчення до знака')+ln('Honorary Award','Cultural Diplomat'),d5m='№ 098 від 01.12.2026',
 d6=ln('Мандат','культурного дипломата'),d6m='Mandate of Cultural Diplomat',
 d7=ln('Вірча грамота')+'<span class="bl">(українською)</span>',d7m='№ 098 від 01.12.2026, дійсна до 01.12.2027',
 d8=ln('Letter of Credence')+'<span class="bl">(англійською)</span>',d8m='No. 098 від 01.12.2026, дійсна до 01.12.2027')
U['dcLead']=U['dcLead'].replace('врученх','вручених')
X['en'].update(crH=ln('Letter of Credence','of a Cultural Diplomat'),crLead=f'The public organization “Embassy of Cultural Diplomacy” has granted {EN} Letter of Credence No. 098 as a cultural diplomat, in Ukrainian and English.',
 dcEb='📂 Awards and documents',dcH=ln('All awards','and documents'),dcLead=f'The photo shows the full set of awards and documents presented to {EN}. Tap any item to enlarge it.',
 ordP=ln('Decision on conferring')+ln('the International Award')+ln('“Cultural Diplomacy”')+'<span class="bl">No. 1042 of 26.11.2026, Kyiv.</span>',
 o2P='<span class="bl">Presented together with the Award:</span>'+ln('World Order of the Golden Star','of Cultural Diplomacy')+'<span class="bl">Certificate No. 502 of 01.12.2026.</span>',
 d1=ln('Laureate diploma','International Award','“Cultural Diplomacy”'),d1m='Cultural Diplomacy Ambassador Mandate · Decision No. 1042 of 26.11.2026, Kyiv',
 d2=ln('World Order of the Golden Star','of Cultural Diplomacy'),d2m='Order in its case',
 d3=ln('Order certificate')+ln('World Order of','Cultural Diplomacy'),d3m='No. 502 of 01.12.2026',
 d4=ln('Badge of Honour','“Cultural Diplomat”'),d4m='Badge in its case',
 d5=ln('Badge certificate')+ln('Honorary Award','Cultural Diplomat'),d5m='No. 098 of 01.12.2026',
 d6=ln('Mandate of','Cultural Diplomat'),d6m='Mandate booklet',
 d7=ln('Letter of Credence')+'<span class="bl">(Ukrainian)</span>',d7m='No. 098 of 01.12.2026, valid until 01.12.2027',
 d8=ln('Letter of Credence')+'<span class="bl">(English)</span>',d8m='No. 098 of 01.12.2026, valid until 01.12.2027')
X['de'].update(crH=ln('Beglaubigungsschreiben','einer Kulturdiplomatin'),crLead=f'Die gemeinnützige Organisation „Botschaft der Kulturdiplomatie“ hat {EN} das Beglaubigungsschreiben Nr. 098 als Kulturdiplomatin ausgestellt — auf Ukrainisch und Englisch.',
 dcEb='📂 Auszeichnungen und Dokumente',dcH=ln('Alle Auszeichnungen','und Dokumente'),dcLead=f'Das Foto zeigt alle Auszeichnungen und Dokumente, die {EN} überreicht wurden. Jedes Element lässt sich vergrößern.',
 ordP=ln('Beschluss über die Verleihung')+ln('des Internationalen Preises')+ln('„Kulturdiplomatie“')+'<span class="bl">Nr. 1042 vom 26.11.2026, Kyjiw.</span>',
 o2P='<span class="bl">Zusammen mit dem Preis verliehen:</span>'+ln('Weltorden des Goldenen Sterns','der Kulturdiplomatie')+'<span class="bl">Urkunde Nr. 502 vom 01.12.2026.</span>',
 d1=ln('Preisträgerdiplom','Internationaler Preis','„Kulturdiplomatie“'),d1m='Cultural Diplomacy Ambassador Mandate · Beschluss Nr. 1042 vom 26.11.2026, Kyjiw',
 d2=ln('Weltorden des Goldenen Sterns','der Kulturdiplomatie'),d2m='Orden im Etui',
 d3=ln('Ordensurkunde')+ln('World Order of','Cultural Diplomacy'),d3m='Nr. 502 vom 01.12.2026',
 d4=ln('Ehrenzeichen','„Kulturdiplomat“'),d4m='Ehrenzeichen im Etui',
 d5=ln('Urkunde zum Ehrenzeichen')+ln('Honorary Award','Cultural Diplomat'),d5m='Nr. 098 vom 01.12.2026',
 d6=ln('Mandat','der Kulturdiplomatin'),d6m='Mandate of Cultural Diplomat',
 d7=ln('Beglaubigungsschreiben')+'<span class="bl">(Ukrainisch)</span>',d7m='Nr. 098 vom 01.12.2026, gültig bis 01.12.2027',
 d8=ln('Letter of Credence')+'<span class="bl">(Englisch)</span>',d8m='Nr. 098 vom 01.12.2026, gültig bis 01.12.2027')
X['fr'].update(crH=ln('Lettre de créance','de diplomate culturelle'),crLead=f'L’organisation publique « Ambassade de la diplomatie culturelle » a remis à {EN} la lettre de créance n° 098 de diplomate culturelle, en ukrainien et en anglais.',
 dcEb='📂 Distinctions et documents',dcH=ln('Toutes les distinctions','et documents'),dcLead=f'La photo montre l’ensemble des distinctions et documents remis à {EN}. Chaque élément peut être agrandi.',
 ordP=ln('Décision d’attribution')+ln('du Prix international')+ln('« Diplomatie culturelle »')+'<span class="bl">n° 1042 du 26.11.2026, Kyiv.</span>',
 o2P='<span class="bl">Remis avec le Prix :</span>'+ln('Ordre mondial de l’Étoile d’or','de la diplomatie culturelle')+'<span class="bl">Certificat n° 502 du 01.12.2026.</span>',
 d1=ln('Diplôme de lauréate','Prix international','« Diplomatie culturelle »'),d1m='Cultural Diplomacy Ambassador Mandate · Décision n° 1042 du 26.11.2026, Kyiv',
 d2=ln('Ordre mondial de l’Étoile d’or','de la diplomatie culturelle'),d2m='Ordre dans son écrin',
 d3=ln('Certificat de l’ordre')+ln('World Order of','Cultural Diplomacy'),d3m='n° 502 du 01.12.2026',
 d4=ln('Insigne d’honneur','« Diplomate culturel »'),d4m='Insigne dans son écrin',
 d5=ln('Certificat de l’insigne')+ln('Honorary Award','Cultural Diplomat'),d5m='n° 098 du 01.12.2026',
 d6=ln('Mandat','de diplomate culturelle'),d6m='Mandate of Cultural Diplomat',
 d7=ln('Lettre de créance')+'<span class="bl">(ukrainien)</span>',d7m='n° 098 du 01.12.2026, valable jusqu’au 01.12.2027',
 d8=ln('Letter of Credence')+'<span class="bl">(anglais)</span>',d8m='n° 098 du 01.12.2026, valable jusqu’au 01.12.2027')
for lg,kv in X.items():
  m=re.search(r'\n  '+lg+r': \{.*?(\n  \},)',s,re.S); i=m.start(1)
  s=s[:i]+''.join(f'\n    {k}: {J(v)},' for k,v in kv.items())+s[i:]
# nav link from hero
s=s.replace('<p class="award-line" data-t="intro"></p>','<p class="award-line" data-t="intro"></p>\n      <p style="margin-top:14px"><a class="btn btn-gold" href="#documents" data-t="dcEb"></a></p>',1)
open(f,'w',encoding='utf-8').write(s)
print('ok')
