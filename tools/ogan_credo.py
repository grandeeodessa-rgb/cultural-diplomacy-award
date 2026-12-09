import sys; sys.path.insert(0,'/home/claude/scripts')
import credo_people2 as C
mk=C.mk
P={}
P['andranik-oganisyan-credo']=mk(flag='🇺🇦',latin='Andranik Oganisyan',icon='🌍',ogRole='Президент МГО «Всесвітня вірменська діаспора»',
 name=dict(uk='Андранік Оганісян',de='Andranik Oganisyan',en='Andranik Oganisyan',fr='Andranik Oganisyan'),
 dat=dict(uk='Андраніку Оганісяну',de='Andranik Oganisyan',en='Andranik Oganisyan',fr='Andranik Oganisyan'),
 country=dict(uk='Всесвітня вірменська діаспора',de='Weltweite armenische Diaspora',en='Worldwide Armenian Diaspora',fr='Diaspora arménienne mondiale'),
 who=dict(uk='президенту Міжнародної громадської організації «Всесвітня вірменська діаспора»',de='an den Präsidenten der Internationalen Organisation „Weltweite armenische Diaspora“',en='to the President of the International Public Organization “Worldwide Armenian Diaspora”',fr='au président de l’Organisation internationale « Diaspora arménienne mondiale »'),
 S={},
 roles=dict(uk=['Президент Міжнародної громадської організації «Всесвітня вірменська діаспора»','Діаспорна дипломатія: об’єднання вірменської громади у світі','Лауреат Всесвітнього ордена Золотої Зірки культурної дипломатії'],
  de=['Präsident der Internationalen Organisation „Weltweite armenische Diaspora“','Diaspora-Diplomatie: Vereinigung der armenischen Gemeinschaft in der Welt','Träger des Weltordens des Goldenen Sterns der Kulturdiplomatie'],
  en=['President of the International Public Organization “Worldwide Armenian Diaspora”','Diasporal diplomacy: uniting the Armenian community around the world','Holder of the World Order of the Golden Star of Cultural Diplomacy'],
  fr=['Président de l’Organisation internationale « Diaspora arménienne mondiale »','Diplomatie de la diaspora : unir la communauté arménienne dans le monde','Titulaire de l’Ordre mondial de l’Étoile d’or de la diplomatie culturelle']),
 reasons=dict(uk=['За вагомий особистий внесок у діаспорну дипломатію;','За об’єднання вірменської діаспори у світі;','За зміцнення дружби та культурних зв’язків між народами. 🌍'],
  de=['Für den bedeutenden persönlichen Beitrag zur Diaspora-Diplomatie;','Für die Vereinigung der armenischen Diaspora in der Welt;','Für die Stärkung von Freundschaft und kulturellen Verbindungen zwischen den Völkern. 🌍'],
  en=['For a significant personal contribution to diasporal diplomacy;','For uniting the Armenian diaspora around the world;','For strengthening friendship and cultural ties between peoples. 🌍'],
  fr=['Pour une contribution personnelle importante à la diplomatie de la diaspora ;','Pour l’union de la diaspora arménienne dans le monde ;','Pour le renforcement de l’amitié et des liens culturels entre les peuples. 🌍']),
 works=dict(uk=[['МГО «Всесвітня вірменська діаспора»','Президент','Очолює міжнародну громадську організацію вірменської діаспори.',''],['Культурна дипломатія','Всесвітній орден','Кавалер Всесвітнього ордена Золотої Зірки культурної дипломатії.','']],
  de=[['„Weltweite armenische Diaspora“','Präsident','Leitet die internationale Organisation der armenischen Diaspora.',''],['Kulturdiplomatie','Weltorden','Träger des Weltordens des Goldenen Sterns der Kulturdiplomatie.','']],
  en=[['“Worldwide Armenian Diaspora”','President','Heads the international public organization of the Armenian diaspora.',''],['Cultural diplomacy','World Order','Holder of the World Order of the Golden Star of Cultural Diplomacy.','']],
  fr=[['« Diaspora arménienne mondiale »','Président','Dirige l’organisation internationale de la diaspora arménienne.',''],['Diplomatie culturelle','Ordre mondial','Titulaire de l’Ordre mondial de l’Étoile d’or de la diplomatie culturelle.','']]))
C.P2.clear(); C.P2.update(P)
import build_credo2
import re
f='/home/claude/cultural-diplomacy-award/laureates/andranik-oganisyan-credo/index.html'; s=open(f).read()
s=re.sub(r'\n\s*<div class="role small"><span class="e">[^<]*</span><b data-t="role4"></b></div>','',s)
s=s.replace('<p class="src" data-t="src"></p>','')
s=re.sub(r'<a href="\$\{S\[s\]\}"([^>]*)>\$\{L\.src_\}</a>',r'${S[s]?`<a href="${S[s]}"\1>${L.src_}</a>`:""}',s)
open(f,'w').write(s)
