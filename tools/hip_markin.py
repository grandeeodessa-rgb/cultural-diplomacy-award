import sys,json,re
sys.path.insert(0,'/home/claude/scripts')
import build_hip_base as B
ln=lambda x:'<span class="ln">'+x+'</span>'; bl=lambda x:'<span class="bl">'+x+'</span>'
p=dict(flag='🇺🇦', latin='Yevhen Markin', icon='⚕️', hero='portrait.jpg', extra=[],
 roleIcons=['🧠','👶','⚡','🩺'], ogRole='Невролог, дитячий невролог, епілептолог · Україна', ogLine='x', ogDesc='Невролог, дитячий невролог, епілептолог; 10 років медичної практики, ЕЕГ-діагностика. Всесвітній орден Золотої Зірки Гіппократа «Гранд Доктор», рішення № 009 від 22.09.2026.',
 tags=['ЄвгенМаркін','ОрденГіппократа','ГрандДоктор','Невролог','Епілептолог','ДитячийНевролог','ЕЕГ','Неврологія','ПосольствоКультурноїДипломатії','YevhenMarkin','MagnusDoctor','PrimumNonNocere'],
 S={},
 name=dict(uk='Євген Маркін',de='Jewhen Markin',en='Yevhen Markin',fr='Yevhen Markin'),
 dat=dict(uk='Євгену Вікторовичу Маркіну',de='Yevhen Markin',en='Yevhen Markin',fr='Yevhen Markin'),
 country=dict(uk='Україна',de='Ukraine',en='Ukraine',fr='Ukraine'),
 who=dict(uk='неврологу, дитячому неврологу, епілептологу',de='an den Neurologen, Kinderneurologen und Epileptologen',en='the neurologist, paediatric neurologist and epileptologist',fr='au neurologue, neuropédiatre et épileptologue'),
 roles=dict(
  uk=['Невролог, дитячий невролог, епілептолог','10 років плідної медичної практики','Основний напрямок — епілептологія та високоточна діагностика: електроенцефалографія (ЕЕГ)','Професійні консультації щодо захворювань нервової системи для дітей та дорослих'],
  de=['Neurologe, Kinderneurologe, Epileptologe','10 Jahre ärztliche Praxis','Schwerpunkt: Epileptologie und hochpräzise Diagnostik — Elektroenzephalografie (EEG)','Fachkonsultationen zu Erkrankungen des Nervensystems für Kinder und Erwachsene'],
  en=['Neurologist, paediatric neurologist, epileptologist','10 years of medical practice','Main field: epileptology and high-precision diagnostics — electroencephalography (EEG)','Professional consultations on nervous system disorders for children and adults'],
  fr=['Neurologue, neuropédiatre, épileptologue','10 ans de pratique médicale','Domaine principal : épileptologie et diagnostic de haute précision — électroencéphalographie (EEG)','Consultations spécialisées sur les maladies du système nerveux pour enfants et adultes']),
 reasons=dict(
  uk=['За високий професіоналізм і вагомий внесок у неврологію та епілептологію;','За впровадження високоточної діагностики (ЕЕГ) на благо пацієнтів;','За турботу про здоров’я нервової системи дітей і дорослих;','За 10 років сумлінного служіння медицині та вірність клятві «Primum non nocere». ⚕️'],
  de=['Für hohe Professionalität und einen bedeutenden Beitrag zu Neurologie und Epileptologie;','Für die Einführung hochpräziser Diagnostik (EEG) zum Wohl der Patienten;','Für die Sorge um die Gesundheit des Nervensystems von Kindern und Erwachsenen;','Für 10 Jahre gewissenhaften Dienst an der Medizin und Treue zum Grundsatz „Primum non nocere“. ⚕️'],
  en=['For high professionalism and a significant contribution to neurology and epileptology;','For introducing high-precision diagnostics (EEG) for the benefit of patients;','For caring for the nervous-system health of children and adults;','For 10 years of conscientious service to medicine and fidelity to “Primum non nocere”. ⚕️'],
  fr=['Pour un grand professionnalisme et une contribution importante à la neurologie et à l’épileptologie ;','Pour la mise en œuvre d’un diagnostic de haute précision (EEG) au service des patients ;','Pour son attention à la santé du système nerveux des enfants et des adultes ;','Pour 10 ans de service consciencieux à la médecine et la fidélité au principe « Primum non nocere ». ⚕️']),
 wk=dict(uk=('⚕️ Покликання','Нервова система — під захистом','Знання, точність і турбота.'),de=('⚕️ Berufung','Das Nervensystem im Blick','Wissen, Präzision und Fürsorge.'),en=('⚕️ Calling','Guarding the nervous system','Knowledge, precision and care.'),fr=('⚕️ Vocation','Au service du système nerveux','Savoir, précision et attention.')),
 works=dict(
  uk=[['Неврологія','Діти та дорослі','Консультації щодо захворювань нервової системи.',''],['Епілептологія','Основний напрямок','Діагностика та лікування епілепсії.',''],['ЕЕГ','Високоточна діагностика','Електроенцефалографія як ключовий метод дослідження.','']],
  de=[['Neurologie','Kinder und Erwachsene','Konsultationen zu Erkrankungen des Nervensystems.',''],['Epileptologie','Schwerpunkt','Diagnostik und Behandlung von Epilepsie.',''],['EEG','Hochpräzise Diagnostik','Elektroenzephalografie als zentrale Methode.','']],
  en=[['Neurology','Children and adults','Consultations on nervous system disorders.',''],['Epileptology','Main field','Diagnosis and treatment of epilepsy.',''],['EEG','High-precision diagnostics','Electroencephalography as a key method.','']],
  fr=[['Neurologie','Enfants et adultes','Consultations sur les maladies du système nerveux.',''],['Épileptologie','Domaine principal','Diagnostic et traitement de l’épilepsie.',''],['EEG','Diagnostic de haute précision','L’électroencéphalographie, méthode clé.','']]))
B.build('yevhen-markin',p)
f=B.ROOT+'yevhen-markin/index.html'; s=open(f,encoding='utf-8').read()
OV={
'uk':dict(title='Євген Маркін — кавалер Всесвітнього ордена Золотої Зірки Гіппократа «Гранд Доктор»',brand='Орден Гіппократа',brandSub='«Гранд Доктор»',back='← Орден Гіппократа',
 eyebrow='`'+ln('⚕️ Кавалер')+ln('Всесвітнього ордена Золотої Зірки')+ln('Гіппократа «Гранд Доктор»')+'`',
 intro='`'+bl('Золотим Орденом Гіппократа нагороджується')+ln('<b>Маркін Євген Вікторович</b> ⚕️✨')+bl('невролог, дитячий невролог, епілептолог; основний напрямок — епілептологія та високоточна діагностика (ЕЕГ).')+'`',
 ordEb='⚕️ Орден',ordH='`'+ln('Всесвітній орден Золотої Зірки')+ln('Гіппократа «Гранд Доктор»')+'`',ordName='Всесвітній орден Золотої Зірки Гіппократа «Гранд Доктор»',
 ordP='`'+bl('Рішення про нагородження Всесвітнім орденом')+ln('Золотої Зірки Гіппократа «Гранд Доктор»')+bl('№ 009 від 22.09.2026 року, місто Київ.')+'`',
 toHome='⚕️ Про орден',back2='Всесвітній орден Гіппократа «Гранд Доктор» →',profileEb='💼 Професійний профіль',profileH='Діяльність',reasonsH='За що вручається орден'),
'en':dict(title='Yevhen Markin — holder of the World Order of the Golden Star of Hippocrates “Grand Doctor”',brand='Order of Hippocrates',brandSub='“Grand Doctor”',back='← Order of Hippocrates',
 eyebrow='`'+ln('⚕️ Holder of the')+ln('World Order of the Golden Star')+ln('of Hippocrates “Grand Doctor”')+'`',
 intro='`'+bl('The Golden Order of Hippocrates is presented to')+ln('<b>Yevhen Markin</b> ⚕️✨')+bl('neurologist, paediatric neurologist, epileptologist; main field — epileptology and high-precision diagnostics (EEG).')+'`',
 ordEb='⚕️ Order',ordH='`'+ln('World Order of the Golden Star')+ln('of Hippocrates “Grand Doctor”')+'`',ordName='World Order of the Golden Star of Hippocrates “Grand Doctor”',
 ordP='`'+bl('Award decision on the World Order')+ln('of the Golden Star of Hippocrates “Grand Doctor”')+bl('No. 009 dated 22 September 2026, Kyiv.')+'`',
 toHome='⚕️ About the Order',back2='World Order of Hippocrates “Grand Doctor” →',reasonsH='Grounds for the Order'),
'de':dict(title='Yevhen Markin — Träger des Weltordens des Goldenen Sterns des Hippokrates „Grand Doctor“',brand='Orden des Hippokrates',brandSub='„Grand Doctor“',back='← Orden des Hippokrates',
 eyebrow='`'+ln('⚕️ Träger des')+ln('Weltordens des Goldenen Sterns')+ln('des Hippokrates „Grand Doctor“')+'`',
 intro='`'+bl('Mit dem Goldenen Orden des Hippokrates wird ausgezeichnet:')+ln('<b>Yevhen Markin</b> ⚕️✨')+bl('Neurologe, Kinderneurologe, Epileptologe; Schwerpunkt Epileptologie und hochpräzise Diagnostik (EEG).')+'`',
 ordEb='⚕️ Orden',ordH='`'+ln('Weltorden des Goldenen Sterns')+ln('des Hippokrates „Grand Doctor“')+'`',ordName='Weltorden des Goldenen Sterns des Hippokrates „Grand Doctor“',
 ordP='`'+bl('Verleihungsbeschluss über den Weltorden')+ln('des Goldenen Sterns des Hippokrates „Grand Doctor“')+bl('Nr. 009 vom 22. September 2026, Kyjiw.')+'`',
 toHome='⚕️ Über den Orden',back2='Weltorden des Hippokrates „Grand Doctor“ →',reasonsH='Wofür der Orden verliehen wird'),
'fr':dict(title='Yevhen Markin — titulaire de l’Ordre mondial de l’Étoile d’or d’Hippocrate « Grand Doctor »',brand='Ordre d’Hippocrate',brandSub='« Grand Doctor »',back='← Ordre d’Hippocrate',
 eyebrow='`'+ln('⚕️ Titulaire de')+ln('l’Ordre mondial de l’Étoile d’or')+ln('d’Hippocrate « Grand Doctor »')+'`',
 intro='`'+bl('L’Ordre d’or d’Hippocrate est remis à')+ln('<b>Yevhen Markin</b> ⚕️✨')+bl('neurologue, neuropédiatre, épileptologue ; domaine principal : épileptologie et diagnostic de haute précision (EEG).')+'`',
 ordEb='⚕️ Ordre',ordH='`'+ln('Ordre mondial de l’Étoile d’or')+ln('d’Hippocrate « Grand Doctor »')+'`',ordName='Ordre mondial de l’Étoile d’or d’Hippocrate « Grand Doctor »',
 ordP='`'+bl('Décision d’attribution de l’Ordre mondial')+ln('de l’Étoile d’or d’Hippocrate « Grand Doctor »')+bl('n° 009 du 22 septembre 2026, Kyiv.')+'`',
 toHome='⚕️ À propos de l’Ordre',back2='Ordre mondial d’Hippocrate « Grand Doctor » →',reasonsH='Pourquoi l’Ordre est remis')}
for lg,d in OV.items():
    a=s.index(f'\n  {lg}: {{\n'); b=s.index('\n  },',a)
    add=''.join(f'    {k}: '+(v if v.startswith('`') else json.dumps(v,ensure_ascii=False))+',\n' for k,v in d.items())
    s=s[:b]+'\n'+add.rstrip('\n')+s[b:]
s=s.replace('<a href="${S[s]}" target="_blank" rel="noopener">${L.src_}</a>','${S[s]?`<a href="${S[s]}" target="_blank" rel="noopener">${L.src_}</a>`:""}')
s=s.replace('href="../ivan-marchuk/emblem.jpg" target="_blank" rel="noopener"><img src="../ivan-marchuk/emblem.jpg"','href="order.jpg" target="_blank" rel="noopener"><img src="order.jpg"')
open(f,'w',encoding='utf-8').write(s); print('ok')
