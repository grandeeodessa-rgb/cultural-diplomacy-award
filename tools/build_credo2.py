import re,sys
sys.path.insert(0,'/home/claude/scripts')
import build_credo2_base as B
from credo_people2 import P2
ROOT=B.ROOT
ORDP={'uk':'`${bl("Орден вручено від імені")}${ln("громадської організації")}${ln("«Посольство культурної дипломатії»")}`',
'de':'`${bl("Der Orden wurde verliehen im Namen der")}${ln("gemeinnützigen Organisation")}${ln("„Botschaft der Kulturdiplomatie“")}`',
'en':'`${bl("The Order was presented on behalf of the")}${ln("public organization")}${ln("“Embassy of Cultural Diplomacy”")}`',
'fr':'`${bl("L’Ordre a été remis au nom de")}${ln("l’organisation publique")}${ln("« Ambassade de la diplomatie culturelle »")}`'}
CR={'uk':('Офіційний сайт ордена','Орден «Кредо»','← Орден «Кредо»','← На головну'),
'de':('Offizielle Website des Ordens','Orden „Credo“','← Orden „Credo“','← Startseite'),
'en':('Official website of the Order','Order “Credo”','← Order “Credo”','← Home'),
'fr':('Site officiel de l’Ordre','Ordre « Credo »','← Ordre « Credo »','← Accueil')}
import json
for slug,p in P2.items():
    q=dict(p); q['no']='§NO§'; q['date']='01.01.2000'
    B.build(slug,q)
    f=ROOT+slug+'/index.html'; s=open(f,encoding='utf-8').read()
    s=re.sub(r'<section id="photo".*?</section>\n\n','',s,count=1,flags=re.S); s=re.sub(r'    phEb: "[^"]*", phH: "[^"]*",\n','',s)
    for t in [' № §NO§',' Nr. §NO§',' No. §NO§',' n° §NO§']: s=s.replace(t,'')
    s=re.sub(r'\s*<div><span data-t="mNo"></span><b>№ §NO§</b></div>','',s)
    s=re.sub(r'\s*<div><span data-t="mDate"></span><b>01.01.2000</b></div>','',s)
    s=s.replace(' Рішення від 01.01.2000, Київ.','')
    s=s.replace('. Рішення № §NO§ від 01.01.2000, Київ.','.')
    for lg in ['uk','de','en','fr']:
        a=s.index(f'  {lg}: {{\n'); seg_end=s.index('\n  },',a)
        seg=s[a:seg_end]
        seg=re.sub(r'ordP: `.*?`,',lambda m:'ordP: '+ORDP[lg]+',',seg,count=1,flags=re.S)
        seg=seg.replace('back: '+json.dumps(CR[lg][3],ensure_ascii=False),'back: '+json.dumps(CR[lg][2],ensure_ascii=False))
        seg=seg.replace(f'  {lg}: {{\n',f'  {lg}: {{\n    credoLbl: {json.dumps(CR[lg][0],ensure_ascii=False)}, credoName: {json.dumps(CR[lg][1],ensure_ascii=False)},\n',1)
        s=s[:a]+seg+s[seg_end:]
    assert '§NO§' not in s and '2000' not in s, (slug,[m.start() for m in re.finditer('§NO§|2000',s)][:3], s[s.find('§NO§')-200:s.find('§NO§')+50])
    open(f,'w',encoding='utf-8').write(s); print('ok',slug)
