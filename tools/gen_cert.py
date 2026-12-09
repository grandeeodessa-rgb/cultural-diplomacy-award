import sys, json, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np
cfg=json.load(open(sys.argv[1]))
PW,PH=1050,1560
def page_bg(rosette=None):
    yy,xx=np.mgrid[0:PH,0:PW].astype(float)
    base=np.zeros((PH,PW,3)); base[:]=(241,243,251)
    w=np.zeros((PH,PW))
    for k in range(5):
        ph=k*1.3
        f=np.sin(xx/38+np.sin(yy/57+ph)*2.2+ph)*np.cos(yy/45-np.sin(xx/71)*1.5)
        w=np.maximum(w,np.exp(-((f-0.2*k+0.4)**2)/0.004))
    col=np.array([150,165,215.])
    img=base*(1-0.14*w[...,None])+col*(0.14*w[...,None])
    m=60; inner=(xx>m)&(xx<PW-m)&(yy>m)&(yy<PH-m); band=~inner
    fb=np.sin(xx/9)*np.sin(yy/9)
    img[band]=img[band]*0.9+np.array([200,205,235.])*0.1
    sel=band&(np.abs(fb)>0.85); img[sel]=img[sel]*0.85+np.array([140,150,205.])*0.15
    im=Image.fromarray(np.clip(img,0,255).astype(np.uint8)); d=ImageDraw.Draw(im)
    d.rectangle((m,m,PW-m,PH-m),outline=(150,160,210),width=2)
    d.rectangle((m+10,m+10,PW-m-10,PH-m-10),outline=(185,192,228),width=1)
    if rosette:
        cx,cy,R=rosette
        for i in range(0,360,3):
            a=math.radians(i); pts=[]
            for t in range(0,361,6):
                b=math.radians(t); r=R*(0.55+0.45*math.cos(6*b))
                pts.append((cx+r*math.cos(b+a)*0.98,cy+r*math.sin(b+a)))
            d.line(pts,fill=(203,209,238),width=1)
    return im
F='/usr/share/fonts/truetype/'
def font(n,s): return ImageFont.truetype(F+n,s)
SB='liberation/LiberationSerif-Bold.ttf'; SR='liberation/LiberationSerif-Regular.ttf'; CR='google-fonts/ofl/crimsontext/CrimsonText-Regular.ttf'; CSB='google-fonts/ofl/crimsontext/CrimsonText-SemiBold.ttf'; CB='google-fonts/ofl/crimsontext/CrimsonText-Bold.ttf'
def ctext(d,cx,y,t,ft,fill):
    w=d.textlength(t,font=ft); d.text((cx-w/2,y),t,font=ft,fill=fill)
ink=(25,25,35); red=(200,20,30); slate=(55,70,110)
logo=Image.open('/home/claude/cultural-diplomacy-award/logo.png').convert('RGBA'); logo.thumbnail((230,230))
o=Image.open(cfg['order']).convert('RGBA'); o.thumbnail((720,720),Image.LANCZOS)
L=page_bg(rosette=(525,760,330)); d=ImageDraw.Draw(L)
L.paste(logo,(90,95),logo)
for i,t in enumerate(["EMBASSY OF CULTURAL","DIPLOMACY","NON-GOVERNMENTAL","ORGANIZATION"]): ctext(d,640,118+i*50,t,font(SR,42),ink)
ox,oy=525-o.width//2,760-o.height//2
sh=o.split()[3].filter(ImageFilter.GaussianBlur(10)); shadow=Image.new('RGBA',o.size,(40,40,80,0)); shadow.putalpha(sh.point(lambda p:int(p*0.35)))
L.paste(shadow,(ox+10,oy+14),shadow); L.paste(o,(ox,oy),o)
for i,t in enumerate(cfg['title']): ctext(d,525,1160+i*52,t,font(SR,40),ink)
ctext(d,525,1290,cfg['date'],font(SB,60),ink); ctext(d,525,1370,"№ "+cfg['no'],font(SB,60),ink)
Rp=page_bg(); d=ImageDraw.Draw(Rp)
ctext(d,525,140,"AWARDED",font(SR,76),slate); ctext(d,525,250,cfg['country'],font(SR,52),ink)
ctext(d,525,345,cfg['role'],font(SB,36),ink); ctext(d,525,395,cfg['name'],font(SB,50),red)
ctext(d,525,460,"Official Citation:",font(SB,36),ink)
fc=font(CSB,34); lines=[]; cur=""
for w in cfg['citation'].split():
    t=(cur+" "+w).strip()
    if d.textlength(t,font=fc)>860: lines.append(cur); cur=w
    else: cur=t
lines.append(cur)
for i,t in enumerate(lines): ctext(d,525,512+i*46,t,fc,ink)
y0=1160; fb=font(CR,32)
d.text((90,y0),"Roman Kashyrin",font=font(CB,34),fill=red)
for i,t in enumerate(["Head of the Cultural Diplomacy Mission","Embassy of Cultural Diplomacy,","Non-governmental Organization","Registration Decision No. 923 dated March 13, 2025"]+cfg['decision']):
    d.text((90,y0+42+i*38),t,font=fb,fill=ink)
ss=Image.open('/home/claude/work/sigstamp.png'); s=1.75; ss=ss.resize((int(ss.width*s),int(ss.height*s)),Image.LANCZOS)
R2=Rp.copy(); R2.paste(ss,(105,935),ss)
def spread(l,r,name):
    S=Image.new('RGB',(PW*2+24,PH),(255,255,255)); S.paste(l,(0,0)); S.paste(r,(PW+24,0)); S.save(name,quality=92)
out=cfg['out']
spread(L,R2,out+'.jpg'); spread(L,Rp,out+'-nosign.jpg')
sc=Image.open('/mnt/user-data/uploads/05140c2d-image.jpg').convert('RGB')
lea=sc.crop((10,1235,520,1995)).resize((PW,PH),Image.LANCZOS); lea2=lea.transpose(Image.FLIP_LEFT_RIGHT)
C=Image.new('RGB',(PW*2+24,PH),(90,10,14)); C.paste(lea,(0,0)); C.paste(lea2,(PW+24,0))
sp=Image.new('L',C.size,0); ds=ImageDraw.Draw(sp)
for i in range(60): ds.rectangle((PW-30+i,0,PW-29+i,PH),fill=int(90*math.sin(i/60*math.pi)))
C=Image.composite(Image.new('RGB',C.size,(30,0,0)),C,sp); d=ImageDraw.Draw(C); ox=PW+24; gold=(232,190,80)
def gtext(cx,y,t,ft):
    w=d.textlength(t,font=ft); d.text((cx-w/2+2,y+3),t,font=ft,fill=(70,5,8)); d.text((cx-w/2,y),t,font=ft,fill=gold)
lg=logo.copy(); lg.thumbnail((260,260)); C.paste(lg,(ox+525-lg.width//2,110),lg)
gtext(ox+525,400,"EMBASSY OF CULTURAL DIPLOMACY",font(SB,44)); gtext(ox+525,458,"NON-GOVERNMENTAL ORGANIZATION",font(SB,32))
o2=o.copy(); o2.thumbnail((600,600),Image.LANCZOS); sh2=o2.split()[3].filter(ImageFilter.GaussianBlur(12)); s2=Image.new('RGBA',o2.size,(20,0,0,0)); s2.putalpha(sh2.point(lambda p:int(p*0.6)))
px,py=ox+525-o2.width//2,860-o2.height//2
C.paste(s2,(px+10,py+16),s2); C.paste(o2,(px,py),o2)
for i,t in enumerate(cfg['title']): gtext(ox+525,1230+i*62,t,font(SB,46))
C.save(out+'-cover.jpg',quality=90)
