"""Рельєф знака премії «Велич Жінки України» (НЕ ордена). З кореня: python3 tools/3d/velich.py"""
import cv2,numpy as np,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from common import *
src=cv2.imread('velich-zhinky-ukrainy/medal.jpg');h=w=900
im=cv2.warpAffine(src,np.float32([[1,0,0],[0,403/396.,450-441*403/396.]]),(w,h),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
f=im.astype(np.float32);b,g,r=cv2.split(f);lum=f.mean(2)/255
yy,xx=np.mgrid[:h,:w].astype(np.float32);C=(450.,450.);DR=402.5;R=np.hypot(xx-C[0],yy-C[1])
F=np.hypot(xx-451,yy-456);FR=272
alpha=bl(np.clip(DR-R+.5,0,1),.7)
blue=bl(sm(-6,22,b-r),.8);det=bl(lum,1)-bl(lum,8)
ring=np.full((h,w),34.,np.float32)-4.5*blue*(F>FR+8)
ring=np.maximum(ring,torus(R,392,11,34,41));ring-=3.5*np.exp(-((R-377)/2.2)**2)
ring=np.maximum(ring,torus(F,FR+4,6,33,38))
gold=(1-blue)*(F<FR-1);gm=comps(gold>.5,60)
body=[(436,330),(462,330),(472,350),(474,376),(520,372),(566,340),(612,318),(618,330),(560,376),(496,410),(490,470),(492,520),(488,570),(486,640),(452,715),(420,650),(412,560),(410,500),(414,460),(404,412),(340,376),(282,328),(290,316),(338,342),(384,372),(424,378)]
m=np.zeros((h,w),np.uint8);cv2.fillPoly(m,[np.int32([(x,(y-441)*403/396.+450) for x,y in body])],1)
sun=1-sm(44,47,np.hypot(xx-448,yy-(245-441)*403/396.-450))
field=19+inflate(gm,11,14,1.)*(1-.4*sun)+inflate(m,13,26,2.)*bl(gm,1.)+13*det+3*sun
fm=1-sm(-1.5,1.5,F-FR);H=bl(ring*(1-fm)+fm*field,.8)
H=np.where(R>DR-3,34,H)-16
MAT=blue*1.*(R<370)
save('velich-zhinky-ukrainy/3d',im,alpha,H,MAT,(44,44,856,856),C,[[448,(245-441)*403/396.+450,.16,2.8,.2,'g'],[448,(245-441)*403/396.+450,.09,4.1,.55]],
     depth=30,rings=[],side=DR+.4,metal=[.84,.60,.32],back=[.82,.60,.32],lift=17)
preview(im,alpha,H)
