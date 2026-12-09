import sys
from PIL import Image
src,name=sys.argv[1],sys.argv[2]
R='/home/claude/cultural-diplomacy-award/'
im=Image.open(src).convert('RGB'); im.thumbnail((1400,1600)); im.save(R+f'media/{name}.jpg',quality=88,optimize=True); W,H=im.size
for f,prefix in [('index.html',''),('order-credo/index.html','../')]:
    s=open(R+f,encoding='utf-8').read()
    if f'media/{name}.jpg' in s: continue
    a=s.index('id="founder"'); g=s.index('display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))',a); end=s.index('</div>',g)
    s=s[:end]+f'<a href="{prefix}media/{name}.jpg" target="_blank" rel="noopener" style="display:block;border-radius:14px;overflow:hidden;box-shadow:0 14px 34px rgba(0,0,0,.3),0 0 0 2px rgba(201,164,92,.5)"><img src="{prefix}media/{name}.jpg" loading="lazy" alt="" style="display:block;width:100%;height:300px;object-fit:cover;object-position:center 35%"></a>'+s[end:]
    open(R+f,'w',encoding='utf-8').write(s)
for f in ['velich-zhinky-ukrainy/index.html','order-hippocrates/index.html','cultural-diplomat/index.html']:
    s=open(R+f,encoding='utf-8').read()
    if f'media/{name}.jpg' in s: continue
    a=s.index('media/founder-naau.jpg" width'); b=s.index('</a>',a)+4
    mw=420 if H>W else 720
    s=s[:b]+f'\n    <a href="../media/{name}.jpg" target="_blank" rel="noopener" style="display:block;max-width:{mw}px;margin:22px auto 0;border-radius:18px;overflow:hidden;box-shadow:0 26px 60px rgba(0,0,0,.35),0 0 0 3px rgba(201,164,92,.6)"><img src="../media/{name}.jpg" width="{W}" height="{H}" loading="lazy" alt="" style="display:block;width:100%;height:auto"></a>'+s[b:]
    open(R+f,'w',encoding='utf-8').write(s)
print('ok')
