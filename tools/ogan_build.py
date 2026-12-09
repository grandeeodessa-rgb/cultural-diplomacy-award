import sys,re,json
sys.path.insert(0,'/home/claude/scripts')
from build_cd import build, ROOT
J=lambda v: json.dumps(v,ensure_ascii=False)
slug='andranik-oganisyan'; EN='Andranik Oganisyan'
p=dict(flag='🇺🇦',latin=EN,icon='🌟',hero='../oleh-pinchuk/order-full.jpg',extra=['order'],
 roleIcons=['🌍','🤝','🏛️','🕊️'],
 ogRole='Президент МГО «Всесвітня вірменська діаспора»',ogLine='Всесвітній орден Золотої Зірки культурної дипломатії · Київ',
 ogDesc='Президент Міжнародної громадської організації «Всесвітня вірменська діаспора». Всесвітній орден Золотої Зірки культурної дипломатії, номінація «Діаспорна дипломатія».',
 tags=['КультурнаДипломатія','ОрденЗолотоїЗірки','АндранікОганісян','ДіаспорнаДипломатія','ВірменськаДіаспора','ПосольствоКультурноїДипломатії','Нагорода','CulturalDiplomacy','AndranikOganisyan','DiasporalDiplomacy'],
 S={},
 name=dict(uk='Андранік Оганісян',de=EN,en=EN,fr=EN),
 dat=dict(uk='Андраніку Оганісяну',de=EN,en=EN,fr=EN),
 country=dict(uk='Всесвітня вірменська діаспора',de='Weltweite armenische Diaspora',en='Worldwide Armenian Diaspora',fr='Diaspora arménienne mondiale'),
 who=dict(uk='президенту Міжнародної громадської організації «Всесвітня вірменська діаспора»',de='an den Präsidenten der Internationalen Organisation „Weltweite armenische Diaspora“',en='the President of the International Public Organization “Worldwide Armenian Diaspora”',fr='au président de l’Organisation internationale « Diaspora arménienne mondiale »'),
 roles=dict(
  uk=['Президент Міжнародної громадської організації «Всесвітня вірменська діаспора»','Номінація «Діаспорна дипломатія»'],
  de=['Präsident der Internationalen Organisation „Weltweite armenische Diaspora“','Nominierung „Diaspora-Diplomatie“'],
  en=['President of the International Public Organization “Worldwide Armenian Diaspora”','Nomination “Diasporal Diplomacy”'],
  fr=['Président de l’Organisation internationale « Diaspora arménienne mondiale »','Nomination « Diplomatie de la diaspora »']),
 reasons=dict(
  uk=['За вагомий особистий внесок у діаспорну дипломатію;','За об’єднання вірменської діаспори у світі;','За зміцнення культурних зв’язків і дружби між народами;','За гідне служіння ідеалам культурної дипломатії. 🌟'],
  de=['Für den bedeutenden persönlichen Beitrag zur Diaspora-Diplomatie;','Für die Vereinigung der armenischen Diaspora in der Welt;','Für die Stärkung kultureller Verbindungen und der Freundschaft zwischen den Völkern;','Für den würdigen Dienst an den Idealen der Kulturdiplomatie. 🌟'],
  en=['For a significant personal contribution to diasporal diplomacy;','For uniting the Armenian diaspora around the world;','For strengthening cultural ties and friendship between peoples;','For worthy service to the ideals of cultural diplomacy. 🌟'],
  fr=['Pour une contribution personnelle importante à la diplomatie de la diaspora ;','Pour l’union de la diaspora arménienne dans le monde ;','Pour le renforcement des liens culturels et de l’amitié entre les peuples ;','Pour son digne service aux idéaux de la diplomatie culturelle. 🌟']),
 wk=dict(uk=('🌍 Діяльність','Діаспорна дипломатія','Головний напрям діяльності.'),de=('🌍 Wirken','Diaspora-Diplomatie','Der wichtigste Tätigkeitsbereich.'),en=('🌍 Work','Diasporal diplomacy','The main area of his work.'),fr=('🌍 Action','Diplomatie de la diaspora','Le principal axe de son action.')),
 works=dict(
  uk=[['МГО «Всесвітня вірменська діаспора»','Президент','Очолює міжнародну громадську організацію вірменської діаспори.','']],
  de=[['„Weltweite armenische Diaspora“','Präsident','Leitet die internationale Organisation der armenischen Diaspora.','']],
  en=[['“Worldwide Armenian Diaspora”','President','Heads the international public organization of the Armenian diaspora.','']],
  fr=[['« Diaspora arménienne mondiale »','Président','Dirige l’organisation internationale de la diaspora arménienne.','']]))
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
s=s.replace(a,a+tags+acts,1)
s=s.replace('<section class="order" id="order">','<section class="order" id="world-order">')

ln=lambda *a:'`'+''.join('${ln('+J(x)+')}' for x in a)+'`'
bl=lambda x:'${bl('+J(x)+')}'
OV={'uk':dict(title='Андранік Оганісян — кавалер Всесвітнього ордена Золотої Зірки культурної дипломатії',
  eyebrow=ln('🌟 Кавалер','Всесвітнього ордена Золотої Зірки','культурної дипломатії'),
  intro='`'+bl('За рішенням громадської організації')+'${ln("<b>«Посольство культурної дипломатії»</b>")}'+bl('у номінації')+'${ln("<b>«Діаспорна дипломатія»</b>")}'+bl('Всесвітнім орденом Золотої Зірки культурної дипломатії нагороджується президент')+'${ln("<b>МГО «Всесвітня вірменська діаспора»</b>")}'+'${ln("<b>Андранік Оганісян</b> 🌟✨")}`',
  o2Eb='🌟 Орден',o2P='`'+bl('Нагороджено Всесвітнім орденом')+'${ln("Золотої Зірки культурної дипломатії")}'+bl('у номінації «Діаспорна дипломатія», місто Київ.')+'`',
  reasonsH='За що вручається орден',src=''),
 'en':dict(title='Andranik Oganisyan — holder of the World Order of the Golden Star of Cultural Diplomacy',
  eyebrow=ln('🌟 Holder of the','World Order of the Golden Star','of Cultural Diplomacy'),
  intro='`'+bl('By the decision of the public organization')+'${ln("<b>“Embassy of Cultural Diplomacy”</b>")}'+bl('in the nomination')+'${ln("<b>“Diasporal Diplomacy”</b>")}'+bl('the World Order of the Golden Star of Cultural Diplomacy is conferred on the President of')+'${ln("<b>“Worldwide Armenian Diaspora”</b>")}'+'${ln("<b>Andranik Oganisyan</b> 🌟✨")}`',
  o2Eb='🌟 Order',o2P='`'+bl('Awarded the World Order')+'${ln("of the Golden Star of Cultural Diplomacy")}'+bl('in the nomination “Diasporal Diplomacy”, Kyiv.')+'`',
  reasonsH='Grounds for the Order',src=''),
 'de':dict(title='Andranik Oganisyan — Träger des Weltordens des Goldenen Sterns der Kulturdiplomatie',
  eyebrow=ln('🌟 Träger des','Weltordens des Goldenen Sterns','der Kulturdiplomatie'),
  intro='`'+bl('Auf Beschluss der gemeinnützigen Organisation')+'${ln("<b>„Botschaft der Kulturdiplomatie“</b>")}'+bl('wird in der Nominierung')+'${ln("<b>„Diaspora-Diplomatie“</b>")}'+bl('der Weltorden des Goldenen Sterns der Kulturdiplomatie verliehen an den Präsidenten von')+'${ln("<b>„Weltweite armenische Diaspora“</b>")}'+'${ln("<b>Andranik Oganisyan</b> 🌟✨")}`',
  o2Eb='🌟 Orden',o2P='`'+bl('Ausgezeichnet mit dem Weltorden')+'${ln("des Goldenen Sterns der Kulturdiplomatie")}'+bl('in der Nominierung „Diaspora-Diplomatie“, Kyjiw.')+'`',
  reasonsH='Wofür der Orden verliehen wird',src=''),
 'fr':dict(title='Andranik Oganisyan — titulaire de l’Ordre mondial de l’Étoile d’or de la diplomatie culturelle',
  eyebrow=ln('🌟 Titulaire de','l’Ordre mondial de l’Étoile d’or','de la diplomatie culturelle'),
  intro='`'+bl('Par décision de l’organisation publique')+'${ln("<b>« Ambassade de la diplomatie culturelle »</b>")}'+bl('dans la nomination')+'${ln("<b>« Diplomatie de la diaspora »</b>")}'+bl('l’Ordre mondial de l’Étoile d’or de la diplomatie culturelle est décerné au président de')+'${ln("<b>« Diaspora arménienne mondiale »</b>")}'+'${ln("<b>Andranik Oganisyan</b> 🌟✨")}`',
  o2Eb='🌟 Ordre',o2P='`'+bl('Décoré de l’Ordre mondial')+'${ln("de l’Étoile d’or de la diplomatie culturelle")}'+bl('dans la nomination « Diplomatie de la diaspora », Kyiv.')+'`',
  reasonsH='Pourquoi l’Ordre est remis',src='')}
for lg,d in OV.items():
  a=s.index(f'\n  {lg}: {{\n'); b=s.index('\n  },',a)
  add=''.join(f'    {k}: '+(v if v.startswith('`') else J(v))+',\n' for k,v in d.items())
  s=s[:b]+'\n'+add.rstrip('\n')+s[b:]
open(f,'w',encoding='utf-8').write(s); print('ok')
s=open(f,encoding='utf-8').read(); import re; s=re.sub(r'\n\s*<div class="role small"><span class="e">[^<]*</span><b data-t="role[34]"></b></div>','',s); open(f,'w',encoding='utf-8').write(s)
