# Сторінки кожного кавалера (для посилань і прев'ю в месенджерах) — Альманах ордена Золотої Зірки культурної дипломатії
import json,re,html,os,sys
K=sys.argv[1] if len(sys.argv)>1 else 'knyha'
t=open(f'{K}/data.js').read(); B=json.loads(t[t.index('=')+1:].strip().rstrip(';'))
ROOT=B['root']; V='202612141730'
for lang in ['uk','en']:
    base=open(f'{K}/'+('en/' if lang=='en' else '')+'index.html').read()
    for l in B['laureates']:
        d=l['en'] if lang=='en' else l; name=d['name']; slug=l['slug']
        g={'m':'кавалер','f':'кавалерка','p':'кавалери'}[l['g']]
        tit=f"{name} — Альманах кавалерів Ордена Золотої Зірки культурної дипломатії" if lang=='uk' else f"{name} — Almanac of the Holders of the Order of the Golden Star of Cultural Diplomacy"
        ogt=f"{name} — {g} Всесвітнього Ордена Золотої Зірки культурної дипломатії" if lang=='uk' else f"{name} — holder of the World Order of the Golden Star of Cultural Diplomacy"
        desc=html.escape(' · '.join(d['roles']),quote=True)
        url=ROOT+('en/' if lang=='en' else '')+slug+'/'
        img=ROOT+'og/'+('en/' if lang=='en' else '')+slug+'.jpg?v='+V
        s=base
        s=s.replace('<base href="./">','<base href="../">').replace('<base href="../">\n','<base href="../../">\n') if lang=='en' else s.replace('<base href="./">','<base href="../">')
        s=re.sub(r'<title>.*?</title>',f'<title>{html.escape(tit)}</title>',s)
        s=re.sub(r'(<meta name="description" content=")[^"]*',r'\g<1>'+desc.replace('\\','\\\\'),s)
        s=re.sub(r'(<meta (?:property="og|name="twitter):description" content=")[^"]*',lambda m:m.group(1)+desc,s)
        s=re.sub(r'(<meta (?:property="og|name="twitter):title" content=")[^"]*',lambda m:m.group(1)+html.escape(ogt,quote=True),s)
        s=re.sub(r'(<meta property="og:image:alt" content=")[^"]*',lambda m:m.group(1)+html.escape(ogt,quote=True),s)
        s=re.sub(r'(<meta (?:property="og:image(?::secure_url)?"|name="twitter:image") content=")[^"]*',lambda m:m.group(1)+img,s)
        s=re.sub(r'(<meta property="og:url" content=")[^"]*',lambda m:m.group(1)+url,s)
        s=re.sub(r'(<link rel="canonical" href=")[^"]*',lambda m:m.group(1)+url,s)
        s=re.sub(r'(<link rel="alternate" hreflang="uk" href=")[^"]*',lambda m:m.group(1)+ROOT+slug+'/',s)
        s=re.sub(r'(<link rel="alternate" hreflang="en" href=")[^"]*',lambda m:m.group(1)+ROOT+'en/'+slug+'/',s)
        s=s.replace('content="book">','content="profile">')
        s=s.replace('window.START=null;',f'window.START="{slug}";')
        assert f'window.START="{slug}"' in s
        out=f'{K}/'+('en/' if lang=='en' else '')+slug; os.makedirs(out,exist_ok=True); open(out+'/index.html','w').write(s)
print('ok',len(B['laureates']))
