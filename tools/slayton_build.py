import sys,re,json
sys.path.insert(0,'/home/claude/scripts')
from build_cd import build, ROOT
J=lambda v: json.dumps(v,ensure_ascii=False)
slug='gregory-slayton'; EN='Gregory W. Slayton'
CO=['Silicon Valley Capital Partners','Slayton Capital','Slayton Ventures','Slayton Group']
p=dict(flag='🇺🇸',latin=EN,icon='🇺🇸',hero='../oleh-pinchuk/order.jpg',extra=['order'],video=True,
 roleIcons=['🏛️','💼','🌐','🤝'],
 ogRole='Надзвичайний і Повноважний Посол США · венчурний капіталіст',ogLine='Рішення № 424 · 03.06.2025 · Київ',
 ogDesc='Надзвичайний і Повноважний Посол Сполучених Штатів Америки, венчурний капіталіст, генеральний директор чотирьох компаній у Кремнієвій долині, експерт АСЕАН. Премія та Почесна відзнака «Культурна дипломатія» № 424, Всесвітній орден Золотої Зірки культурної дипломатії.',
 tags=['ГрегоріСлейтон','КультурнаДипломатія','ОрденКультурноїДипломатії','ПосольствоКультурноїДипломатії','МіжнароднаПремія','США','КремнієваДолина','GregorySlayton','CulturalDiplomacy','Diplomacy','ASEAN'],
 S={},
 name=dict(uk='Грегорі В. Слейтон',de=EN,en=EN,fr=EN),
 dat=dict(uk='Грегорі В. Слейтону',de=EN,en=EN,fr=EN),
 country=dict(uk='Сполучені Штати Америки',de='Vereinigte Staaten von Amerika',en='United States of America',fr='États-Unis d’Amérique'),
 who=dict(uk='Надзвичайному і Повноважному Послу Сполучених Штатів Америки',de='an den Außerordentlichen und Bevollmächtigten Botschafter der Vereinigten Staaten von Amerika',en='Ambassador Extraordinary and Plenipotentiary of the United States of America',fr='à l’Ambassadeur extraordinaire et plénipotentiaire des États-Unis d’Amérique'),
 roles=dict(
  uk=['Надзвичайний і Повноважний Посол Сполучених Штатів Америки','Венчурний капіталіст','Генеральний директор чотирьох компаній у Кремнієвій долині: '+', '.join(CO),'Експерт АСЕАН'],
  de=['Außerordentlicher und Bevollmächtigter Botschafter der Vereinigten Staaten von Amerika','Risikokapitalgeber','CEO von vier Unternehmen im Silicon Valley: '+', '.join(CO),'ASEAN-Experte'],
  en=['Ambassador Extraordinary and Plenipotentiary of the United States of America','Venture capitalist','CEO of four Silicon Valley companies: '+', '.join(CO),'ASEAN expert'],
  fr=['Ambassadeur extraordinaire et plénipotentiaire des États-Unis d’Amérique','Investisseur en capital-risque','PDG de quatre entreprises de la Silicon Valley : '+', '.join(CO),'Expert de l’ASEAN']),
 reasons=dict(
  uk=['За значний особистий внесок у зміцнення культурних і ділових зв’язків між Україною та Сполученими Штатами Америки;','За багаторічну дипломатичну службу;','За гідне представлення ідей культурної дипломатії у світі. 🇺🇦🇺🇸'],
  de=['Für den bedeutenden persönlichen Beitrag zur Stärkung der kulturellen und wirtschaftlichen Verbindungen zwischen der Ukraine und den Vereinigten Staaten;','Für langjährigen diplomatischen Dienst;','Für die würdige Vertretung der Ideen der Kulturdiplomatie in der Welt. 🇺🇦🇺🇸'],
  en=['For a significant personal contribution to strengthening cultural and business ties between Ukraine and the United States of America;','For many years of diplomatic service;','For worthily representing the ideas of cultural diplomacy worldwide. 🇺🇦🇺🇸'],
  fr=['Pour une contribution personnelle importante à l’affermissement des liens culturels et d’affaires entre l’Ukraine et les États-Unis ;','Pour de longues années de service diplomatique ;','Pour avoir dignement porté les idées de la diplomatie culturelle dans le monde. 🇺🇦🇺🇸']),
 wk=dict(uk=('💼 Діяльність','Дипломатія і справа','Головні напрями діяльності.'),de=('💼 Wirken','Diplomatie und Unternehmen','Die wichtigsten Tätigkeitsbereiche.'),en=('💼 Work','Diplomacy and business','The main areas of his work.'),fr=('💼 Action','Diplomatie et entreprise','Les grands axes de son action.')),
 works=dict(
  uk=[['Дипломатія','США','Надзвичайний і Повноважний Посол Сполучених Штатів Америки.',''],['Кремнієва долина','4 компанії','Генеральний директор: '+', '.join(CO)+'.',''],['АСЕАН','Експертиза','Експерт АСЕАН.','']],
  de=[['Diplomatie','USA','Außerordentlicher und Bevollmächtigter Botschafter der USA.',''],['Silicon Valley','4 Unternehmen','CEO: '+', '.join(CO)+'.',''],['ASEAN','Expertise','ASEAN-Experte.','']],
  en=[['Diplomacy','USA','Ambassador Extraordinary and Plenipotentiary of the United States.',''],['Silicon Valley','4 companies','CEO: '+', '.join(CO)+'.',''],['ASEAN','Expertise','ASEAN expert.','']],
  fr=[['Diplomatie','États-Unis','Ambassadeur extraordinaire et plénipotentiaire des États-Unis.',''],['Silicon Valley','4 entreprises','PDG : '+', '.join(CO)+'.',''],['ASEAN','Expertise','Expert de l’ASEAN.','']]))
build(slug,p)
f=ROOT+slug+'/index.html'; s=open(f,encoding='utf-8').read()
s=s.replace('<span>🇺🇸</span><b data-t="countries"></b><span>🇺🇸</span>','<span>🇺🇸</span><b data-t="countries"></b><span>🇺🇦</span>')
a='''        <div class="order-meta">
          <div><span data-t="mCity"></span><b data-t="city"></b></div>'''
assert a in s
s=s.replace(a,'''        <div class="order-meta">
          <div><span data-t="mNo"></span><b>№ 424</b></div>
          <div><span data-t="mDate"></span><b>03.06.2025</b></div>
          <div><span data-t="mCity"></span><b data-t="city"></b></div>''',1)
s=s.replace('<a href="${S[s]}" target="_blank" rel="noopener">${L.src_}</a>','${S[s]?`<a href="${S[s]}" target="_blank" rel="noopener">${L.src_}</a>`:""}')
# landscape video
s=s.replace('max-width:420px;aspect-ratio:480/864','max-width:880px;aspect-ratio:848/480')
s=s.replace('<source src="ceremony.mp4" type="video/mp4">\n    </video>','<source src="ceremony.mp4" type="video/mp4">\n    </video>\n    <p style="color:#97a1ae;font-size:.8rem;margin-top:10px">© inframephotovideo.com</p>')
ln=lambda *a:''.join(f'<span class="ln">{x}</span>' for x in a)
bl=lambda x:f'<span class="bl">{x}</span>'
K={'uk':dict(ordP=bl('Рішення про присвоєння')+ln('міжнародної премії','та почесної відзнаки','«Культурна дипломатія»')+bl('№ 424 від 03.06.2025 року, місто Київ.'),
  o2P=bl('Лауреату премії вручено')+ln('Всесвітній орден Золотої Зірки','культурної дипломатії'),
  vidH='Вручення Всесвітнього ордена',vidP='Нагородження Всесвітнім орденом Золотої Зірки культурної дипломатії.',src=''),
 'en':dict(ordP=bl('Decision on conferring')+ln('the international award','and the Honorary Award','“Cultural Diplomacy”')+bl('No. 424 of 03.06.2025, Kyiv.'),
  o2P=bl('Presented to the Laureate:')+ln('World Order of the Golden Star','of Cultural Diplomacy'),
  vidH='Presentation of the World Order',vidP='Presentation of the World Order of the Golden Star of Cultural Diplomacy.',src=''),
 'de':dict(ordP=bl('Beschluss über die Verleihung')+ln('des internationalen Preises','und der Ehrenauszeichnung','„Kulturdiplomatie“')+bl('Nr. 424 vom 03.06.2025, Kyjiw.'),
  o2P=bl('Dem Preisträger überreicht:')+ln('Weltorden des Goldenen Sterns','der Kulturdiplomatie'),
  vidH='Verleihung des Weltordens',vidP='Verleihung des Weltordens des Goldenen Sterns der Kulturdiplomatie.',src=''),
 'fr':dict(ordP=bl('Décision d’attribution')+ln('du prix international','et de la distinction d’honneur','« Diplomatie culturelle »')+bl('n° 424 du 03.06.2025, Kyiv.'),
  o2P=bl('Remis au lauréat :')+ln('Ordre mondial de l’Étoile d’or','de la diplomatie culturelle'),
  vidH='Remise de l’Ordre mondial',vidP='Remise de l’Ordre mondial de l’Étoile d’or de la diplomatie culturelle.',src='')}
for lg,kv in K.items():
  m=re.search(r'\n  '+lg+r': \{.*?(\n  \},)',s,re.S); k=m.start(1)
  s=s[:k]+''.join(f'\n    {a}: {J(b)},' for a,b in kv.items())+s[k:]
open(f,'w',encoding='utf-8').write(s); print('ok')
