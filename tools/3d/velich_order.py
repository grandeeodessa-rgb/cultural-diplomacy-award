"""Рельєф ордена Зірки «Велич Жінки України» (ордена, НЕ премії). З кореня: python3 tools/3d/velich_order.py"""
import cv2,numpy as np,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from common import *
src=cv2.imread('velich-zhinky-ukrainy/orden-knyha/img/order-star.webp',-1);src=cv2.copyMakeBorder(src,6,6,6,6,cv2.BORDER_CONSTANT,value=(0,0,0,0))
A=src[:,:,3];im=bleed(src[:,:,:3],A/255.,1);h,w=A.shape;P=lambda x,y:(x+6,y+6)
f=im.astype(np.float32);b,g,r=cv2.split(f);lum=f.mean(2)/255
yy,xx=np.mgrid[:h,:w].astype(np.float32);C=P(421,337);DR=201.;R=np.hypot(xx-C[0],yy-C[1]);FC=P(421,327);FR=151.;F=np.hypot(xx-FC[0],yy-FC[1])
alpha=sm(.3,.7,bl(A/255.,1.));d=cv2.distanceTransform((alpha>.5).astype(np.uint8),cv2.DIST_L2,5)
det=bl(lum,1.2)-bl(lum,11);fine=bl(lum,1)-bl(lum,4)
# --- сріблясте листя: нижчий ярус, жилки за світлотою
H=9*np.sqrt(np.clip(1-(1-np.clip(d/14,0,1))**2,0,1))+9*np.clip(1-(R-DR)/210,0,1)+13*det
# --- золота восьмипроменева зірка: увігнуті боки, гребінь, заглиблений трикутник біля диска
gs=np.zeros((h,w),np.float32)
for x,y,W in [(420,68,58),(650,140,62),(752,343,72),(656,568,66),(420,672,62),(188,568,66),(91,345,72),(188,140,62)]:
    x,y=P(x,y);v=np.array([C[0]-x,C[1]-y],float);L=np.hypot(*v);v/=L;U=(xx-x)*v[0]+(yy-y)*v[1];S=abs(-(xx-x)*v[1]+(yy-y)*v[0])
    q=np.clip(U/(L-DR+12),0,1.3);e=W*q**1.35-S;k=sm(-1.5,1.5,e)*(U>0)*(U<L-120);gs=np.maximum(gs,k)
    t=((U-(L-DR)*.62)*.8-S)/1.28;roof=23+.34*np.clip(e,0,60)-3.5*sm(-1,1.5,t)-1.6*np.exp(-(t/1.4)**2)+4*fine
    H=np.where(k>0,H*(1-k)+k*np.maximum(roof,H*0),H)
H=bl(H,.8)
# --- диск: джгут по краю, літери вдавлені, канти
ring=41+9*fine-1.5*bl(sm(.02,.12,bl(lum,9)-bl(lum,1)),.8);ring=np.maximum(ring,torus(R,DR-6,7,38,46)+6*fine*(R>DR-14));ring=np.maximum(ring,torus(F,FR+3,4.5,38,45))
blue=bl(sm(8,34,b-r),.9)*(F<FR-2)
gold=(1-blue)*(F<FR-1);gm=comps(gold>.5,80)
body=[(404,262),(420,250),(436,262),(438,284),(470,280),(520,250),(524,258),(474,298),(446,312),(444,340),(454,366),(446,398),(446,440),(424,466),(402,440),(398,398),(392,366),(400,340),(396,312),(366,298),(320,258),(324,250),(370,280),(402,284)]
m=np.zeros((h,w),np.uint8);cv2.fillPoly(m,[np.int32([P(*p) for p in body])],1)
sun=1-sm(16,30,np.hypot(xx-P(421,213)[0],yy-P(421,213)[1]))
field=30+inflate(gm,7,9,1.)*(1-.5*sun)+inflate(m,10,18,1.8)+13*det*(1-.8*sun)+4*sun
fm=1-sm(-1.5,1.5,F-FR);disc=bl(ring*(1-fm)+fm*field,.8)
dm=1-sm(DR-2,DR+1.5,R);H=bl(H*(1-dm)+dm*disc,.7)
SP=P(421,213);MAT=np.where(R<DR,blue,0)
save('velich-zhinky-ukrainy/orden-3d',im,alpha,H,MAT,(0,0,w,h),C,[[*SP,.15,2.8,.2]]+[[*P(x,y),.06,3.3+i%4*.5,i*.37%1] for i,(x,y) in enumerate([(422,24),(800,360),(50,362),(422,735),(690,118),(152,122),(655,630),(200,625)])],
     depth=26,rings=[],metal=[.70,.70,.72],back=[.72,.71,.70])
preview(im,alpha,H)
