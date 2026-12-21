"""Рельєф ордена Гіппократа. З кореня: python3 tools/3d/hippocrates.py
Знімок зроблено під кутом: за вістрями восьми променів його випрямлено анфас, диск повернуто в центр."""
import cv2,numpy as np,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from common import *
src=cv2.imread('order-hippocrates/order.jpg')
T=np.float32([(345,58),(638,110),(850,302),(854,573),(599,760),(216,702),(2,431),(78,175)])
an=np.pi/4*np.arange(8);D=np.float32([(450+430*np.sin(a),450-430*np.cos(a)) for a in an])
Mh,_=cv2.findHomography(T,D);h=w=900
yy,xx=np.mgrid[:h,:w].astype(np.float32);C=(450.,450.);R=np.hypot(xx-450,yy-450)
s=1-sm(212,425,R);im=cv2.warpPerspective(src,Mh,(w,h),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
im=cv2.remap(im,xx+19*s,yy-28*s,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
f=im.astype(np.float32);b,g,r=cv2.split(f);lum=f.mean(2)/255
# --- контур: оксамит темно-червоний, метал — золото
gc=np.full((h,w),cv2.GC_PR_BGD,np.uint8);gd=(g>.42*r)&(r>95);gc[gd]=cv2.GC_PR_FGD;gc[(g>.55*r)&(r>140)]=cv2.GC_FGD
gc[(g<.2*r)&(r<150)&(R>235)]=cv2.GC_BGD
for a in an:
    d=np.array([np.sin(a),-np.cos(a)]);p=np.array([-d[1],d[0]])
    cv2.fillPoly(gc,[np.int32([450+d*424,450+d*200+p*66,450+d*200-p*66])],cv2.GC_FGD)
gc[R<205]=cv2.GC_FGD;gc[R>436]=cv2.GC_BGD
cv2.grabCut(im,gc,None,np.zeros((1,65)),np.zeros((1,65)),4,cv2.GC_INIT_WITH_MASK)
A=((gc==1)|(gc==3)).astype(np.uint8);A=cv2.morphologyEx(A,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
n,l,st,_=cv2.connectedComponentsWithStats(1-A)
for i in range(1,n):
    if st[i,4]<700:A[l==i]=1
kt=np.zeros((h,w),np.uint8)
for a in an:
    d=np.array([np.sin(a),-np.cos(a)]);p=np.array([-d[1],d[0]]);cv2.fillPoly(kt,[np.int32([450+d*424,450+d*190+p*76,450+d*190-p*76])],1)
A[(bl((g<.36*r)*1.,1.5)>.5)&(R>205)&(kt==0)]=0             # оксамит у проміжках біля диска
n,l,st,_=cv2.connectedComponentsWithStats(1-A)
for i in range(1,n):
    if st[i,4]<900:A[l==i]=1
A=cv2.morphologyEx(A,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));A=comps(A,5000)
alpha=sm(.3,.7,bl(A,1.6));A8=(alpha*255).astype(np.uint8)
d=cv2.distanceTransform((alpha>.5).astype(np.uint8),cv2.DIST_L2,5)
det=bl(lum,1.)-bl(lum,9)
H=7*sm(0,9,d)+9*np.clip(1-R/430,0,1)+11*det
for i,a in enumerate(an):
    dx,dy=np.sin(a),-np.cos(a);U=430-((xx-450)*dx+(yy-450)*dy);S=(xx-450)*-dy+(yy-450)*dx;t=66/230.
    e=(U*t-abs(S))/np.hypot(1,t);k=sm(-1,1.5,e)*(U<300)*(U>0)
    if i%2: H+=k*(3+.30*np.clip(e,0,70))                    # гранована піраміда
    else:                                                     # філігрань на віялі променів
        q=np.clip(1-abs(S)/np.clip((U-18)*.42,6,82),0,1)*(U>0)*(U<300);H+=sm(0,.3,q)*(8+13*det)
STN=[(462,176),(714,419),(469,671),(218,420)]
def back(x,y):                                                # точка випрямленого знімка -> після повернення диска
    p=np.array([x,y],float)
    for _ in range(30):
        q=np.hypot(*(p-450));s_=1-float(sm(212,425,np.float64(q)));p=np.array([x-19*s_,y+28*s_])
    return p
STN=[back(*p) for p in STN]
DR=203;ce=np.hypot(xx-450,yy-450);FR=150.;FX=(451,449);F=np.hypot(xx-FX[0],yy-FX[1])
red=bl(((g<.40*r)&(R<DR-4)&(F>FR-1)).astype(np.float32),.8)
ring=41-4.5*red+3*det;ring=np.maximum(ring,torus(R,DR-5,6,38,45));ring=np.maximum(ring,torus(F,FR+3,4.5,37,43))
gold=bl(comps(((r-b)>42)&(F<FR-3),900)*1.,1.2)
n,l,st,_=cv2.connectedComponentsWithStats((gold<=.5).astype(np.uint8))
for i in range(1,n):
    if st[i,4]<4000:gold[l==i]=1                            # відблиски на обличчі — теж метал
gold=bl(gold,.8)
fig=36+inflate(cv2.morphologyEx((gold>.5).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((15,15),np.uint8)),17,48,2.)+15*(bl(lum,1.4)-bl(lum,14))
field=33*(1-gold)+gold*fig
fm=1-sm(-1.5,1.5,F-FR);disc=bl(ring*(1-fm)+fm*field,.8)
H=bl(H,.8);dm=1-sm(DR-1.6,DR+.4,R);H=H*(1-dm)+dm*disc
stone=np.zeros((h,w),np.float32)
for x,y in STN:
    q=np.hypot(xx-x,yy-y);k=1-sm(13,16,q);H=H*(1-k)+k*(33+7*np.sqrt(np.clip(1-(q/15)**2,0,1))+6*det);stone=np.maximum(stone,1-sm(10,12,q))
MAT=np.where(stone>.5,.5,np.maximum(red*(R<DR-6),fm*(1-gold)))
save('order-hippocrates/3d',im,alpha,H,MAT,(8,8,892,892),C,[[*p,.09,2.7+i*.4,i*.27] for i,p in enumerate(STN)],depth=27,rings=[DR],metal=[.88,.60,.20],back=[.86,.61,.22])
preview(im,alpha,H)
