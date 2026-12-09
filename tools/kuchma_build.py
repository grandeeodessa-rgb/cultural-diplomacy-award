import sys,re,json
sys.path.insert(0,'/home/claude/scripts')
from build_cd import build, ROOT
J=lambda v: json.dumps(v,ensure_ascii=False)
slug='taras-kuchma'; EN='Taras Kuchma'
p=dict(flag='🇺🇦',latin=EN,icon='🏛️',hero='../oleh-pinchuk/order-full.jpg',extra=[],
 roleIcons=['🏛️','🩺','🎖️','🏅'],
 ogRole='Міський голова Дрогобича · Україна',ogLine='ГО «Посольство культурної дипломатії» · Київ',
 ogDesc='Міський голова Дрогобича, лікар анестезіолог-реаніматолог. Міжнародна премія «Культурна дипломатія».',
 tags=['ТарасКучма','Дрогобич','КультурнаДипломатія','МіжнароднаПремія','ПосольствоКультурноїДипломатії','Львівщина','TarasKuchma','Drohobych','CulturalDiplomacy'],
 S=dict(ai='https://armyinform.com.ua/2020/02/07/dok-ty-zrobyv-use-shho-mig-dlya-mene-ale-znaj-mushu-pity-zroby-tak-shhob-cze-ne-bulo-daremno/'),
 name=dict(uk='Тарас Кучма',de=EN,en=EN,fr=EN),
 dat=dict(uk='Тарасу Ярославовичу Кучмі',de=EN,en=EN,fr=EN),
 country=dict(uk='Україна',de='Ukraine',en='Ukraine',fr='Ukraine'),
 who=dict(uk='міському голові Дрогобича',de='an den Bürgermeister von Drohobytsch',en='the Mayor of Drohobych',fr='au maire de Drohobytch'),
 roles=dict(
  uk=['Міський голова Дрогобича; народився 11 листопада 1965 року в Дрогобичі','Лікар анестезіолог-реаніматолог Дрогобицької міської лікарні № 1 (1996–2015)'],
  de=['Bürgermeister von Drohobytsch; geboren am 11. November 1965 in Drohobytsch','Anästhesist und Intensivmediziner am Stadtkrankenhaus Nr. 1 in Drohobytsch (1996–2015)'],
  en=['Mayor of Drohobych; born on 11 November 1965 in Drohobych','Anaesthesiologist and intensive care physician at Drohobych City Hospital No. 1 (1996–2015)'],
  fr=['Maire de Drohobytch ; né le 11 novembre 1965 à Drohobytch','Anesthésiste-réanimateur à l’hôpital municipal n° 1 de Drohobytch (1996–2015)']),
 reasons=dict(
  uk=['За значний особистий внесок у служіння громаді Дрогобича;','За самовіддану лікарську працю та порятунок життів;','За відданість рідному місту та Україні;','За збереження та утвердження культурної спадщини древнього Дрогобича. 🏛️'],
  de=['Für den bedeutenden persönlichen Beitrag zum Dienst an der Gemeinde Drohobytsch;','Für aufopferungsvolle ärztliche Arbeit und die Rettung von Leben;','Für die Treue zur Heimatstadt und zur Ukraine;','Für die Bewahrung und Stärkung des kulturellen Erbes des alten Drohobytsch. 🏛️'],
  en=['For a significant personal contribution to serving the Drohobych community;','For devoted medical work and saving lives;','For devotion to his native city and to Ukraine;','For preserving and upholding the cultural heritage of ancient Drohobych. 🏛️'],
  fr=['Pour une contribution personnelle importante au service de la communauté de Drohobytch ;','Pour un travail médical dévoué et des vies sauvées ;','Pour son dévouement à sa ville natale et à l’Ukraine ;','Pour la préservation et l’affirmation du patrimoine culturel de l’antique Drohobytch. 🏛️']),
 wk=dict(uk=('🏛️ Шлях','Лікар і міський голова','Головні сторінки біографії.'),de=('🏛️ Weg','Arzt und Bürgermeister','Die wichtigsten Stationen.'),en=('🏛️ Path','Doctor and mayor','Key chapters of his life.'),fr=('🏛️ Parcours','Médecin et maire','Les grandes étapes.')),
 works=dict(
  uk=[['Медицина','1996–2015','Лікар анестезіолог-реаніматолог Дрогобицької міської лікарні № 1.','ai'],['Дрогобич','Міський голова','Очолює Дрогобицьку міську територіальну громаду.','']],
  de=[['Medizin','1996–2015','Anästhesist und Intensivmediziner am Stadtkrankenhaus Nr. 1.','ai'],['Drohobytsch','Bürgermeister','Leitet die Stadtgemeinde Drohobytsch.','']],
  en=[['Medicine','1996–2015','Anaesthesiologist and intensive care physician, City Hospital No. 1.','ai'],['Drohobych','Mayor','Heads the Drohobych city community.','']],
  fr=[['Médecine','1996–2015','Anesthésiste-réanimateur, hôpital municipal n° 1.','ai'],['Drohobytch','Maire','Dirige la communauté urbaine de Drohobytch.','']]))
build(slug,p)
f=ROOT+slug+'/index.html'; s=open(f,encoding='utf-8').read()
s=s.replace('<a href="${S[s]}" target="_blank" rel="noopener">${L.src_}</a>','${S[s]?`<a href="${S[s]}" target="_blank" rel="noopener">${L.src_}</a>`:""}')
FB='https://www.facebook.com/share/v/1EJDLphMzo/'
sec=f'''<section id="video" style="background:#0d1b2e;color:#fff;padding:70px 0">
  <div class="container" style="text-align:center">
    <div class="eyebrow" data-t="vidEb"></div>
    <h2 data-t="vidH" style="color:#fff"></h2>
    <a href="{FB}" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:16px;max-width:560px;margin:26px auto 0;padding:18px 22px;border-radius:18px;background:#1877f2;color:#fff;text-decoration:none;box-shadow:0 18px 40px rgba(0,0,0,.4)">
      <span style="flex:none;width:64px;height:64px;border-radius:50%;background:rgba(255,255,255,.18);display:grid;place-items:center;font-size:30px">▶</span>
      <span style="text-align:left;min-width:0"><b data-t="vidBtn" style="display:block;font-size:1.1rem"></b><small style="opacity:.85">Facebook · Посольство культурної дипломатії</small></span>
    </a>
  </div>
</section>
'''
s=s.replace('<footer>',sec+'\n<footer>',1)
K={'uk':('🎬 Відео','Нагородження міського голови Дрогобича','Дивитися відео у Facebook'),'de':('🎬 Video','Auszeichnung des Bürgermeisters von Drohobytsch','Video auf Facebook ansehen'),'en':('🎬 Video','Award presented to the Mayor of Drohobych','Watch the video on Facebook'),'fr':('🎬 Vidéo','Remise de la distinction au maire de Drohobytch','Voir la vidéo sur Facebook')}
for lg,(a,b,c) in K.items():
  i=s.index(f'\n  {lg}: {{\n'); k=s.index('\n  },',i)
  s=s[:k]+f'\n    vidEb: {J(a)},\n    vidH: {J(b)},\n    vidBtn: {J(c)},'+s[k:]
open(f,'w',encoding='utf-8').write(s); print('ok')
