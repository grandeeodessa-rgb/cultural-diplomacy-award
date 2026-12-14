import json,re,html,os
R='/home/claude/cultural-diplomacy-award/velich-zhinky-ukrainy/knyha/'
V='202612141600'
s=open(R+'data.js',encoding='utf-8').read(); D=json.loads(s[s.index('{'):s.rindex('}')+1])
ROOT=D['root']; EN=ROOT+'en/'
uk=open(R+'index.html',encoding='utf-8').read()
body=uk[uk.index('<body>'):]
TR=[('aria-label="Зміст"','aria-label="Contents"'),('<span class="lbl">Зміст</span>','<span class="lbl">Contents</span>'),
('aria-label="Звук"','aria-label="Sound"'),('aria-label="Поділитися цим розворотом"','aria-label="Share this spread"'),('<span class="lbl">Поділитися</span>','<span class="lbl">Share</span>'),
('aria-label="Альманах лауреаток"','aria-label="Almanac of the Laureates"'),('aria-label="Гортання"','aria-label="Page turning"'),('aria-label="Назад"','aria-label="Back"'),('aria-label="Далі"','aria-label="Next"'),
('Гортайте пальцем, стрілками або торкніться краю сторінки','Swipe, use the arrows or tap the edge of the page to turn it'),
('aria-label="Грамота"','aria-label="Certificate"'),('aria-label="Закрити"','aria-label="Close"'),('Для гортання альманаху увімкніть JavaScript.','Please enable JavaScript to turn the pages of the almanac.'),
('<span>Велич Жінки України</span>','<span>Greatness of the Woman of Ukraine</span>'),('<script>window.START=null;</script>','<script>window.LANG="en";window.START=null;</script>')]
ebody=body
for a,b in TR:
    assert a in ebody,a; ebody=ebody.replace(a,b)
ebody=re.sub(r'\?v=\d+','?v='+V,ebody)
def redir(lang):
    return ('<script>(function(){try{if(/[?&]og\\b/.test(location.search))return;var p=localStorage.getItem("vz-lang");if((p==="en"||p==="uk")&&p!=="'+lang+'"){var m=location.pathname.match(/\\/knyha\\/(?:en\\/)?([^\\/]+\\/)?(?:index\\.html)?$/);if(m)location.replace("'+ROOT+'"+(p==="en"?"en/":"")+(m[1]||"")+location.hash);}}catch(e){}})();</script>')
def alts(sl):
    p=(sl+'/') if sl else ''
    return f'<link rel="alternate" hreflang="uk" href="{ROOT}{p}">\n<link rel="alternate" hreflang="en" href="{EN}{p}">'
e=lambda t: html.escape(t,quote=True)
BOOKT='Almanac of the Laureates of the International Award “Greatness of the Woman of Ukraine”'
BOOKD='A book of honour for Ukrainian women: the laureates of the International Award “Greatness of the Woman of Ukraine”, their certificates and the grounds for the award. Public organization “Embassy of Cultural Diplomacy”.'
SRCH='An interactive almanac book of the laureates of the International Award “Greatness of the Woman of Ukraine”: a blue leather cover with the round insignia of the Award, gilded page edges and pages that turn with a sound. Each laureate has her own spread with the certificate and the grounds for the award.'
def head(base,title,desc,url,img,imgalt,typ,canon,sl):
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<base href="{base}">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{e(title)}</title>
<meta name="claude:search" content="{e(SRCH)}">
<meta name="description" content="{e(desc)}">
{redir("en")}
{alts(sl)}
<link rel="canonical" href="{canon}">
<meta property="og:type" content="{typ}">
<meta property="og:site_name" content="Public organization “Embassy of Cultural Diplomacy”">
<meta property="og:locale" content="en_GB">
<meta property="og:locale:alternate" content="uk_UA">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{e(imgalt)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:image" content="{img}">
<meta property="og:image:secure_url" content="{img}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{e(imgalt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{e(imgalt)}">
<meta name="twitter:description" content="{e(desc)}">
<meta name="twitter:image" content="{img}">
<meta name="theme-color" content="#0b1438">
<link rel="icon" href="img/medal.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Montserrat:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="book.css?v={V}">
</head>
'''
os.makedirs(R+'en',exist_ok=True)
open(R+'en/index.html','w',encoding='utf-8').write(head('../',BOOKT,BOOKD,EN,f'{ROOT}og/en/book.jpg?v={V}',BOOKT,'book',EN,'')+ebody)
for l in D['laureates']:
    sl=l['slug'];x=l['en'];nm=f"{x['given']} {x['surname']}"
    desc=' · '.join(x['roles']); desc=desc if len(desc)<=200 else desc[:197].rsplit(' ',1)[0]+'…'
    t=f'{nm} — Laureate of the International Award “Greatness of the Woman of Ukraine”'
    b=ebody.replace('window.START=null;',f'window.START="{sl}";')
    os.makedirs(R+'en/'+sl,exist_ok=True)
    open(R+f'en/{sl}/index.html','w',encoding='utf-8').write(head('../../',f'{nm} — Almanac “Greatness of the Woman of Ukraine”',desc,EN+sl+'/',f'{ROOT}og/en/{sl}.jpg?v={V}',t,'profile',EN+sl+'/',sl)+b)
# український бік: перенаправлення за вибором мови + hreflang, нові версії
for f,sl in [('index.html','')]+[(l['slug']+'/index.html',l['slug']) for l in D['laureates']]:
    t=open(R+f,encoding='utf-8').read()
    t=re.sub(r'\?v=20\d+(?=")',lambda m:m.group(0),t)
    t=re.sub(r'((?:book\.js|book\.css|data\.js)\?v=)\d+',r'\g<1>'+V,t)
    if 'vz-lang' not in t:
        t=t.replace('<link rel="canonical"',redir('uk')+'\n'+alts(sl)+'\n<link rel="canonical"',1)
        t=t.replace('<meta property="og:locale" content="uk_UA">','<meta property="og:locale" content="uk_UA">\n<meta property="og:locale:alternate" content="en_GB">',1)
    open(R+f,'w',encoding='utf-8').write(t)
print('ok',len(D['laureates']))
