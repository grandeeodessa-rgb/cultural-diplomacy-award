import sys,json
from PIL import Image
slug,src=sys.argv[1],sys.argv[2]
d=f'/home/claude/cultural-diplomacy-award/laureates/{slug}/'
im=Image.open(src).convert('RGB'); im.save(d+'ceremony.jpg',quality=88,optimize=True); w,h=im.size
f=d+'index.html'; s=open(f,encoding='utf-8').read()
assert 'id="photo"' not in s
sec=f'''<section id="photo" style="background:#0d1b2e;color:#fff">
  <div class="container" style="text-align:center">
    <div class="eyebrow" data-t="phEb"></div>
    <h2 data-t="phH" style="color:#fff"></h2>
    <a href="ceremony.jpg" target="_blank" rel="noopener" style="display:block;max-width:{min(960,w) if w>=h else 460}px;margin:26px auto 0;border-radius:18px;overflow:hidden;box-shadow:0 26px 60px rgba(0,0,0,.45),0 0 0 3px rgba(201,164,92,.6)"><img src="ceremony.jpg" width="{w}" height="{h}" loading="lazy" alt="" data-t-alt="phH" style="display:block;width:100%;height:auto"></a>
  </div>
</section>

'''
s=s.replace('<footer>',sec+'<footer>',1)
PH={'uk':('📸 Вручення','Вручення ордена «Кредо»'),'de':('📸 Verleihung','Verleihung des Ordens „Credo“'),'en':('📸 Ceremony','Presentation of the Order “Credo”'),'fr':('📸 Cérémonie','Remise de l’Ordre « Credo »')}
for lg,(a,b) in PH.items():
    s=s.replace(f'  {lg}: {{\n',f'  {lg}: {{\n    phEb: {json.dumps(a,ensure_ascii=False)}, phH: {json.dumps(b,ensure_ascii=False)},\n',1)
open(f,'w',encoding='utf-8').write(s); print('ok')
