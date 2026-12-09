import sys,json,re
sys.path.insert(0,'/home/claude/scripts')
import build_hip_base as B
ln=lambda x:'<span class="ln">'+x+'</span>'; bl=lambda x:'<span class="bl">'+x+'</span>'
p=dict(flag='🇺🇦', latin='Nazarii Melnyk', icon='⚕️', hero='order.jpg', extra=[],
 roleIcons=['⚕️','🧠','🦵','🍁'], ogRole='Лікар-реабілітолог · Україна – Канада', ogLine='x', ogDesc='Лікар-реабілітолог, фахівець у сфері неврології та нейрореабілітації (Україна – Канада). Всесвітній орден Золотої Зірки Гіппократа «Гранд Доктор», рішення № 006 від 07.07.2026.',
 tags=['НазарійМельник','ОрденГіппократа','ГрандДоктор','Нейрореабілітація','Неврологія','ПосольствоКультурноїДипломатії','NazariiMelnyk','MagnusDoctor','PrimumNonNocere'],
 S={},
 name=dict(uk='Назарій Мельник',de='Nasarij Melnyk',en='Nazarii Melnyk',fr='Nazarii Melnyk'),
 dat=dict(uk='Назарію Івановичу Мельнику',de='Nazarii Melnyk',en='Nazarii Melnyk',fr='Nazarii Melnyk'),
 country=dict(uk='Україна – Канада',de='Ukraine – Kanada',en='Ukraine – Canada',fr='Ukraine – Canada'),
 who=dict(uk='лікарю-реабілітологу',de='an den Rehabilitationsmediziner',en='the rehabilitologist',fr='au médecin rééducateur'),
 roles=dict(
  uk=['Лікар-реабілітолог, висококваліфікований фахівець у сфері неврології та нейрореабілітації','Відновлення здоров’я, функціонального руху та покращення якості життя людей','Допомагає людям повертати силу, рухливість, впевненість у собі та віру у краще майбутнє','Продовжує професійний шлях у Торонто, Канада'],
  de=['Rehabilitationsmediziner, hochqualifizierter Spezialist für Neurologie und Neurorehabilitation','Wiederherstellung der Gesundheit, funktionelle Bewegung und mehr Lebensqualität','Hilft Menschen, Kraft, Beweglichkeit, Selbstvertrauen und Zuversicht zurückzugewinnen','Setzt seinen beruflichen Weg in Toronto, Kanada, fort'],
  en=['Rehabilitologist, highly qualified specialist in neurology and neurorehabilitation','Health restoration, functional movement and improving people’s quality of life','Helps people regain strength, mobility, self-confidence and faith in a better future','Continues his professional path in Toronto, Canada'],
  fr=['Médecin rééducateur, spécialiste hautement qualifié en neurologie et neuroréadaptation','Rétablissement de la santé, mouvement fonctionnel et amélioration de la qualité de vie','Aide les patients à retrouver force, mobilité, confiance en soi et foi en l’avenir','Poursuit son parcours professionnel à Toronto, au Canada']),
 reasons=dict(
  uk=['За сумлінну працю, високий професіоналізм і вагомий внесок у сферу неврологічної реабілітації;','За щире служіння людям, доброту, людяність і професійну гідність;','За поєднання глибоких знань у неврології та реабілітації з турботою, що дає людям підтримку, надію та відновлення;','За гідне представлення високого рівня фаховості та культури праці в Торонто, Канада, і незламну відданість своєму покликанню. ⚕️'],
  de=['Für gewissenhafte Arbeit, hohe Professionalität und einen bedeutenden Beitrag zur neurologischen Rehabilitation;','Für aufrichtigen Dienst am Menschen, Güte, Menschlichkeit und berufliche Würde;','Für die Verbindung tiefen Wissens in Neurologie und Rehabilitation mit Fürsorge, die Menschen Halt, Hoffnung und Genesung gibt;','Für die würdige Vertretung hoher Fachlichkeit in Toronto, Kanada, und unerschütterliche Treue zur Berufung. ⚕️'],
  en=['For conscientious work, high professionalism and a significant contribution to neurological rehabilitation;','For sincere service to people, kindness, humanity and professional dignity;','For combining deep knowledge of neurology and rehabilitation with care that gives people support, hope and recovery;','For worthily representing a high level of expertise in Toronto, Canada, and unwavering devotion to his calling. ⚕️'],
  fr=['Pour un travail consciencieux, un grand professionnalisme et une contribution importante à la réadaptation neurologique ;','Pour son service sincère aux personnes, sa bonté, son humanité et sa dignité professionnelle ;','Pour l’alliance de connaissances approfondies en neurologie et réadaptation avec une attention qui apporte soutien, espoir et guérison ;','Pour avoir dignement représenté un haut niveau d’expertise à Toronto, au Canada, et pour sa fidélité inébranlable à sa vocation. ⚕️']),
 wk=dict(uk=('⚕️ Покликання','Служіння людині','Знання, поєднані з людяністю.'),de=('⚕️ Berufung','Dienst am Menschen','Wissen verbunden mit Menschlichkeit.'),en=('⚕️ Calling','Service to people','Knowledge combined with humanity.'),fr=('⚕️ Vocation','Au service des personnes','Le savoir allié à l’humanité.')),
 works=dict(
  uk=[['Неврологія','Нейрореабілітація','Висококваліфікований фахівець у сфері неврології та нейрореабілітації.',''],['Функціональний рух','Відновлення здоров’я','Повертає людям силу, рухливість і впевненість у собі.',''],['Торонто, Канада','Професійний шлях','Представляє високий рівень фаховості та культури праці.','']],
  de=[['Neurologie','Neurorehabilitation','Hochqualifizierter Spezialist für Neurologie und Neurorehabilitation.',''],['Funktionelle Bewegung','Wiederherstellung der Gesundheit','Gibt Menschen Kraft, Beweglichkeit und Selbstvertrauen zurück.',''],['Toronto, Kanada','Beruflicher Weg','Steht für hohe Fachlichkeit und Arbeitskultur.','']],
  en=[['Neurology','Neurorehabilitation','Highly qualified specialist in neurology and neurorehabilitation.',''],['Functional movement','Health restoration','Gives people back strength, mobility and confidence.',''],['Toronto, Canada','Professional path','Represents a high level of expertise and work culture.','']],
  fr=[['Neurologie','Neuroréadaptation','Spécialiste hautement qualifié en neurologie et neuroréadaptation.',''],['Mouvement fonctionnel','Rétablissement de la santé','Rend aux patients force, mobilité et confiance.',''],['Toronto, Canada','Parcours professionnel','Incarne un haut niveau d’expertise et de culture du travail.','']]))
B.build('nazarii-melnyk',p)
f=B.ROOT+'nazarii-melnyk/index.html'; s=open(f,encoding='utf-8').read()
OV={
'uk':dict(title='Назарій Мельник — кавалер Всесвітнього ордена Золотої Зірки Гіппократа «Гранд Доктор»',brand='Орден Гіппократа',brandSub='«Гранд Доктор»',back='← Орден Гіппократа',
 eyebrow='`'+ln('⚕️ Кавалер')+ln('Всесвітнього ордена Золотої Зірки')+ln('Гіппократа «Гранд Доктор»')+'`',
 intro='`'+bl('Золотим Орденом Гіппократа нагороджується')+ln('<b>Мельник Назарій Іванович</b> ⚕️✨')+bl('лікар-реабілітолог, висококваліфікований фахівець у сфері неврології, нейрореабілітації, відновлення здоров’я, функціонального руху та покращення якості життя людей.')+'`',
 ordEb='⚕️ Орден',ordH='`'+ln('Всесвітній орден Золотої Зірки')+ln('Гіппократа «Гранд Доктор»')+'`',ordName='Всесвітній орден Золотої Зірки Гіппократа «Гранд Доктор»',
 ordP='`'+bl('Рішення про нагородження Всесвітнім орденом')+ln('Золотої Зірки Гіппократа «Гранд Доктор»')+bl('№ 006 від 07.07.2026 року, місто Київ.')+'`',
 toHome='⚕️ Про орден',back2='Всесвітній орден Гіппократа «Гранд Доктор» →',profileEb='💼 Професійний профіль',profileH='Діяльність',reasonsH='За що вручається орден'),
'en':dict(title='Nazarii Melnyk — holder of the World Order of the Golden Star of Hippocrates “Grand Doctor”',brand='Order of Hippocrates',brandSub='“Grand Doctor”',back='← Order of Hippocrates',
 eyebrow='`'+ln('⚕️ Holder of the')+ln('World Order of the Golden Star')+ln('of Hippocrates “Grand Doctor”')+'`',
 intro='`'+bl('The Golden Order of Hippocrates is presented to')+ln('<b>Nazarii Melnyk</b> ⚕️✨')+bl('rehabilitologist, highly qualified specialist in neurology, neurorehabilitation, health restoration, functional movement and improving people’s quality of life.')+'`',
 ordEb='⚕️ Order',ordH='`'+ln('World Order of the Golden Star')+ln('of Hippocrates “Grand Doctor”')+'`',ordName='World Order of the Golden Star of Hippocrates “Grand Doctor”',
 ordP='`'+bl('Award decision on the World Order')+ln('of the Golden Star of Hippocrates “Grand Doctor”')+bl('No. 006 dated 7 July 2026, Kyiv.')+'`',
 toHome='⚕️ About the Order',back2='World Order of Hippocrates “Grand Doctor” →',reasonsH='Grounds for the Order'),
'de':dict(title='Nazarii Melnyk — Träger des Weltordens des Goldenen Sterns des Hippokrates „Grand Doctor“',brand='Orden des Hippokrates',brandSub='„Grand Doctor“',back='← Orden des Hippokrates',
 eyebrow='`'+ln('⚕️ Träger des')+ln('Weltordens des Goldenen Sterns')+ln('des Hippokrates „Grand Doctor“')+'`',
 intro='`'+bl('Mit dem Goldenen Orden des Hippokrates wird ausgezeichnet:')+ln('<b>Nazarii Melnyk</b> ⚕️✨')+bl('Rehabilitationsmediziner, hochqualifizierter Spezialist für Neurologie, Neurorehabilitation, Wiederherstellung der Gesundheit, funktionelle Bewegung und mehr Lebensqualität.')+'`',
 ordEb='⚕️ Orden',ordH='`'+ln('Weltorden des Goldenen Sterns')+ln('des Hippokrates „Grand Doctor“')+'`',ordName='Weltorden des Goldenen Sterns des Hippokrates „Grand Doctor“',
 ordP='`'+bl('Verleihungsbeschluss über den Weltorden')+ln('des Goldenen Sterns des Hippokrates „Grand Doctor“')+bl('Nr. 006 vom 7. Juli 2026, Kyjiw.')+'`',
 toHome='⚕️ Über den Orden',back2='Weltorden des Hippokrates „Grand Doctor“ →',reasonsH='Wofür der Orden verliehen wird'),
'fr':dict(title='Nazarii Melnyk — titulaire de l’Ordre mondial de l’Étoile d’or d’Hippocrate « Grand Doctor »',brand='Ordre d’Hippocrate',brandSub='« Grand Doctor »',back='← Ordre d’Hippocrate',
 eyebrow='`'+ln('⚕️ Titulaire de')+ln('l’Ordre mondial de l’Étoile d’or')+ln('d’Hippocrate « Grand Doctor »')+'`',
 intro='`'+bl('L’Ordre d’or d’Hippocrate est remis à')+ln('<b>Nazarii Melnyk</b> ⚕️✨')+bl('médecin rééducateur, spécialiste hautement qualifié en neurologie, neuroréadaptation, rétablissement de la santé, mouvement fonctionnel et amélioration de la qualité de vie.')+'`',
 ordEb='⚕️ Ordre',ordH='`'+ln('Ordre mondial de l’Étoile d’or')+ln('d’Hippocrate « Grand Doctor »')+'`',ordName='Ordre mondial de l’Étoile d’or d’Hippocrate « Grand Doctor »',
 ordP='`'+bl('Décision d’attribution de l’Ordre mondial')+ln('de l’Étoile d’or d’Hippocrate « Grand Doctor »')+bl('n° 006 du 7 juillet 2026, Kyiv.')+'`',
 toHome='⚕️ À propos de l’Ordre',back2='Ordre mondial d’Hippocrate « Grand Doctor » →',reasonsH='Pourquoi l’Ordre est remis')}
for lg,d in OV.items():
    a=s.index(f'\n  {lg}: {{\n'); b=s.index('\n  },',a)
    add=''.join(f'    {k}: '+(v if v.startswith('`') else json.dumps(v,ensure_ascii=False))+',\n' for k,v in d.items())
    s=s[:b]+'\n'+add.rstrip('\n')+s[b:]
s=s.replace('<span>🇺🇦</span><b data-t="countries"></b><span>🇺🇦</span>','<span>🇺🇦</span><b data-t="countries"></b><span>🇨🇦</span>')
s=s.replace('<a href="${S[s]}" target="_blank" rel="noopener">${L.src_}</a>','${S[s]?`<a href="${S[s]}" target="_blank" rel="noopener">${L.src_}</a>`:""}')
s=s.replace('href="../ivan-marchuk/emblem.jpg" target="_blank" rel="noopener"><img src="../ivan-marchuk/emblem.jpg"','href="order.jpg" target="_blank" rel="noopener"><img src="order.jpg"')
open(f,'w',encoding='utf-8').write(s); print('ok')
