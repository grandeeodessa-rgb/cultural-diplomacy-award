import sys,re,json
sys.path.insert(0,'/home/claude/scripts')
from build_cd import build, ROOT
J=lambda v: json.dumps(v,ensure_ascii=False)
slug='stanislav-vasylyshyn'; EN='Stanislav Vasylyshyn'
p=dict(flag='🇺🇦',latin=EN,icon='🌟',hero='../oleh-pinchuk/order-full.jpg',extra=['order'],
 roleIcons=['📊','🎓','🏛️','📚'],
 ogRole='Економіст, доктор економічних наук, професор · Україна',ogLine='Всесвітній орден № 496 · 22.03.2026 · Київ',
 ogDesc='Економіст і діяч у сфері вищої освіти, доктор економічних наук, професор кафедри обліку, аудиту та оподаткування Державного біотехнологічного університету (Харків). Всесвітній орден Золотої Зірки культурної дипломатії № 496 від 22.03.2026.',
 tags=['КультурнаДипломатія','ОрденЗолотоїЗірки','СтаніславВасилишин','Україна','Економіст','ВищаОсвіта','Професор','Харків','Нагорода','Визнання','CulturalDiplomacy','StanislavVasylyshyn'],
 S={},
 name=dict(uk='Станіслав Василишин',de=EN,en=EN,fr=EN),
 dat=dict(uk='Станіславу Ігоровичу Василишину',de=EN,en=EN,fr=EN),
 country=dict(uk='Україна',de='Ukraine',en='Ukraine',fr='Ukraine'),
 who=dict(uk='економісту і діячу у сфері вищої освіти',de='an den Ökonomen und Hochschulvertreter',en='the economist and higher-education figure',fr='à l’économiste et acteur de l’enseignement supérieur'),
 roles=dict(
  uk=['Економіст і діяч у сфері вищої освіти','Доктор економічних наук, професор кафедри обліку, аудиту та оподаткування Державного біотехнологічного університету (Харків)','Директор Інституту обліку і фінансів Національної академії аграрних наук (Київ)','Член-кореспондент Академії економічних наук України'],
  de=['Ökonom und Persönlichkeit der Hochschulbildung','Doktor der Wirtschaftswissenschaften, Professor am Lehrstuhl für Rechnungswesen, Prüfung und Steuern der Staatlichen Biotechnologischen Universität (Charkiw)','Direktor des Instituts für Rechnungswesen und Finanzen der Nationalen Akademie der Agrarwissenschaften (Kyjiw)','Korrespondierendes Mitglied der Akademie der Wirtschaftswissenschaften der Ukraine'],
  en=['Economist and figure in higher education','Doctor of Economic Sciences, Professor at the Department of Accounting, Auditing and Taxation, State Biotechnological University (Kharkiv)','Director of the Institute of Accounting and Finance, National Academy of Agrarian Sciences (Kyiv)','Corresponding member of the Academy of Economic Sciences of Ukraine'],
  fr=['Économiste et acteur de l’enseignement supérieur','Docteur ès sciences économiques, professeur à la chaire de comptabilité, d’audit et de fiscalité de l’Université biotechnologique d’État (Kharkiv)','Directeur de l’Institut de comptabilité et de finances de l’Académie nationale des sciences agraires (Kyiv)','Membre correspondant de l’Académie des sciences économiques d’Ukraine']),
 reasons=dict(
  uk=['За вагомий особистий внесок в економічну науку та вищу освіту України;','За плідну науково-педагогічну діяльність і підготовку фахівців з обліку, аудиту та оподаткування;','За керівництво Інститутом обліку і фінансів НААН та зміцнення української економічної школи;','За гідне представлення української науки та культури. 🌟'],
  de=['Für den bedeutenden persönlichen Beitrag zur Wirtschaftswissenschaft und Hochschulbildung der Ukraine;','Für fruchtbare wissenschaftlich-pädagogische Arbeit und die Ausbildung von Fachleuten in Rechnungswesen, Prüfung und Steuern;','Für die Leitung des Instituts für Rechnungswesen und Finanzen und die Stärkung der ukrainischen Wirtschaftsschule;','Für die würdige Vertretung der ukrainischen Wissenschaft und Kultur. 🌟'],
  en=['For a significant personal contribution to Ukrainian economic science and higher education;','For fruitful academic and teaching work and training specialists in accounting, auditing and taxation;','For leading the Institute of Accounting and Finance and strengthening the Ukrainian school of economics;','For worthily representing Ukrainian science and culture. 🌟'],
  fr=['Pour une contribution personnelle importante à la science économique et à l’enseignement supérieur ukrainiens ;','Pour une activité scientifique et pédagogique fructueuse et la formation de spécialistes en comptabilité, audit et fiscalité ;','Pour la direction de l’Institut de comptabilité et de finances et l’affermissement de l’école économique ukrainienne ;','Pour avoir dignement représenté la science et la culture ukrainiennes. 🌟']),
 wk=dict(uk=('📊 Діяльність','Наука та освіта','Головні напрями діяльності.'),de=('📊 Wirken','Wissenschaft und Bildung','Die wichtigsten Tätigkeitsbereiche.'),en=('📊 Work','Science and education','The main areas of his work.'),fr=('📊 Action','Science et éducation','Les grands axes de son action.')),
 works=dict(
  uk=[['Державний біотехнологічний університет','Харків','Професор кафедри обліку, аудиту та оподаткування.',''],['Інститут обліку і фінансів НААН','Київ','Директор інституту.',''],['Академія економічних наук України','Наука','Член-кореспондент академії.','']],
  de=[['Staatliche Biotechnologische Universität','Charkiw','Professor am Lehrstuhl für Rechnungswesen, Prüfung und Steuern.',''],['Institut für Rechnungswesen und Finanzen','Kyjiw','Direktor des Instituts.',''],['Akademie der Wirtschaftswissenschaften','Wissenschaft','Korrespondierendes Mitglied.','']],
  en=[['State Biotechnological University','Kharkiv','Professor, Department of Accounting, Auditing and Taxation.',''],['Institute of Accounting and Finance','Kyiv','Director of the Institute.',''],['Academy of Economic Sciences of Ukraine','Science','Corresponding member.','']],
  fr=[['Université biotechnologique d’État','Kharkiv','Professeur, chaire de comptabilité, d’audit et de fiscalité.',''],['Institut de comptabilité et de finances','Kyiv','Directeur de l’institut.',''],['Académie des sciences économiques','Science','Membre correspondant.','']]))
build(slug,p)
f=ROOT+slug+'/index.html'; s=open(f,encoding='utf-8').read()
s=s.replace('<a href="${S[s]}" target="_blank" rel="noopener">${L.src_}</a>','${S[s]?`<a href="${S[s]}" target="_blank" rel="noopener">${L.src_}</a>`:""}')
# move tags/share actions from premium section into order section, then drop premium section
i=s.index('<section class="order" id="order">'); j=s.index('</section>',i)+10
prem=s[i:j]
tags=re.search(r'\s*<div class="tags">.*?</div>',prem,re.S).group(0)
acts=re.search(r'\s*<div class="actions">.*?</div>',prem,re.S).group(0)
s=s[:i]+s[j:]
s=s.replace('src="../oleh-pinchuk/order.jpg"','src="../oleh-pinchuk/order-full.jpg"').replace('href="../oleh-pinchuk/order.jpg"','href="../oleh-pinchuk/order-full.jpg"')
a='<div class="order-meta"><div><span data-t="mCity"></span><b data-t="city"></b></div></div>'
assert a in s
s=s.replace(a,'<div class="order-meta"><div><span data-t="mNo"></span><b>№ 496</b></div><div><span data-t="mDate"></span><b>22.03.2026</b></div><div><span data-t="mCity"></span><b data-t="city"></b></div></div>'+tags+acts,1)
s=s.replace('<section class="order" id="order">','<section class="order" id="world-order">')
photo='''<section id="photo" style="background:#0d1b2e;color:#fff">
  <div class="container" style="text-align:center">
    <div class="eyebrow" data-t="phEb"></div>
    <h2 data-t="phH" style="color:#fff"></h2>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:20px;max-width:960px;margin:26px auto 0;align-items:start">
      <a href="award-set.jpg" target="_blank" rel="noopener" style="display:block;border-radius:18px;overflow:hidden;box-shadow:0 26px 60px rgba(0,0,0,.45),0 0 0 3px rgba(201,164,92,.6)"><img src="award-set.jpg" width="960" height="1280" loading="lazy" alt="" style="display:block;width:100%;height:auto"></a>
      <a href="certificate.jpg" target="_blank" rel="noopener" style="display:block;border-radius:18px;overflow:hidden;box-shadow:0 26px 60px rgba(0,0,0,.45),0 0 0 3px rgba(201,164,92,.6)"><img src="certificate.jpg" width="750" height="1030" loading="lazy" alt="" style="display:block;width:100%;height:auto"></a>
    </div>
  </div>
</section>
'''
s=s.replace('<footer>',photo+'\n<footer>',1)
ln=lambda *a:'`'+''.join('${ln('+J(x)+')}' for x in a)+'`'
bl=lambda x:'${bl('+J(x)+')}'
OV={'uk':dict(title='Станіслав Василишин — кавалер Всесвітнього ордена Золотої Зірки культурної дипломатії',
  eyebrow=ln('🌟 Кавалер','Всесвітнього ордена Золотої Зірки','культурної дипломатії'),
  intro='`'+bl('За рішенням громадської організації')+'${ln("<b>«Посольство культурної дипломатії»</b>")}'+bl('нагороджується Всесвітнім орденом')+'${ln("<b>Золотої Зірки культурної дипломатії</b>")}'+bl('економіст і діяч у сфері вищої освіти')+'${ln("<b>Станіслав Ігорович Василишин</b> 🌟✨")}`',
  o2Eb='🌟 Орден',o2P='`'+bl('Рішення про нагородження Всесвітнім орденом')+'${ln("Золотої Зірки культурної дипломатії")}'+bl('№ 496 від 22.03.2026 року, місто Київ.')+'`',
  phEb='📸 Нагорода',phH='Орден і посвідчення № 496',reasonsH='За що вручається орден',src=''),
 'en':dict(title='Stanislav Vasylyshyn — holder of the World Order of the Golden Star of Cultural Diplomacy',
  eyebrow=ln('🌟 Holder of the','World Order of the Golden Star','of Cultural Diplomacy'),
  intro='`'+bl('By the decision of the public organization')+'${ln("<b>“Embassy of Cultural Diplomacy”</b>")}'+bl('the World Order of the Golden Star of Cultural Diplomacy is conferred on the economist and higher-education figure')+'${ln("<b>Stanislav Vasylyshyn</b> 🌟✨")}`',
  o2Eb='🌟 Order',o2P='`'+bl('Decision on awarding the World Order')+'${ln("of the Golden Star of Cultural Diplomacy")}'+bl('No. 496 of 22.03.2026, Kyiv.')+'`',
  phEb='📸 Award',phH='Order and certificate No. 496',reasonsH='Grounds for the Order',src=''),
 'de':dict(title='Stanislav Vasylyshyn — Träger des Weltordens des Goldenen Sterns der Kulturdiplomatie',
  eyebrow=ln('🌟 Träger des','Weltordens des Goldenen Sterns','der Kulturdiplomatie'),
  intro='`'+bl('Auf Beschluss der gemeinnützigen Organisation')+'${ln("<b>„Botschaft der Kulturdiplomatie“</b>")}'+bl('wird der Weltorden des Goldenen Sterns der Kulturdiplomatie verliehen an den Ökonomen und Hochschulvertreter')+'${ln("<b>Stanislav Vasylyshyn</b> 🌟✨")}`',
  o2Eb='🌟 Orden',o2P='`'+bl('Beschluss über die Verleihung des Weltordens')+'${ln("des Goldenen Sterns der Kulturdiplomatie")}'+bl('Nr. 496 vom 22.03.2026, Kyjiw.')+'`',
  phEb='📸 Auszeichnung',phH='Orden und Urkunde Nr. 496',reasonsH='Wofür der Orden verliehen wird',src=''),
 'fr':dict(title='Stanislav Vasylyshyn — titulaire de l’Ordre mondial de l’Étoile d’or de la diplomatie culturelle',
  eyebrow=ln('🌟 Titulaire de','l’Ordre mondial de l’Étoile d’or','de la diplomatie culturelle'),
  intro='`'+bl('Par décision de l’organisation publique')+'${ln("<b>« Ambassade de la diplomatie culturelle »</b>")}'+bl('l’Ordre mondial de l’Étoile d’or de la diplomatie culturelle est décerné à l’économiste et acteur de l’enseignement supérieur')+'${ln("<b>Stanislav Vasylyshyn</b> 🌟✨")}`',
  o2Eb='🌟 Ordre',o2P='`'+bl('Décision d’attribution de l’Ordre mondial')+'${ln("de l’Étoile d’or de la diplomatie culturelle")}'+bl('n° 496 du 22.03.2026, Kyiv.')+'`',
  phEb='📸 Distinction',phH='Ordre et certificat n° 496',reasonsH='Pourquoi l’Ordre est remis',src='')}
for lg,d in OV.items():
  a=s.index(f'\n  {lg}: {{\n'); b=s.index('\n  },',a)
  add=''.join(f'    {k}: '+(v if v.startswith('`') else J(v))+',\n' for k,v in d.items())
  s=s[:b]+'\n'+add.rstrip('\n')+s[b:]
open(f,'w',encoding='utf-8').write(s); print('ok')
