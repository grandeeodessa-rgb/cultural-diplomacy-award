"""Рельєф ордена «Гранди Одеси». З кореня: python3 tools/3d/grandees.py"""
import cv2,numpy as np,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from common import *
src=cv2.imread('grandy-odesy/order.webp',-1);A=src[:,:,3];im=bleed(src[:,:,:3],A/255.);h,w=A.shape
f=im.astype(np.float32);b,g,r=cv2.split(f);lum=f.mean(2)/255;sat=(f.max(2)-f.min(2))/(f.max(2)+1)
yy,xx=np.mgrid[:h,:w].astype(np.float32);C=(549.,549.);DR=286.;R=np.hypot(xx-C[0],yy-C[1])
alpha=sm(.3,.7,bl(A/255.,1.));d=cv2.distanceTransform((alpha>.5).astype(np.uint8),cv2.DIST_L2,5)
det=bl(lum,1.2)-bl(lum,14);fine=bl(lum,1)-bl(lum,5)
H=16*np.sqrt(np.clip(1-(1-np.clip(d/20,0,1))**2,0,1))+15*det+4*fine+7*np.clip(1-(R-DR)/220,0,1)
# чотири великі промені з гребенем
for tx,ty in [(555,64),(1045,551),(544,1033),(68,544)]:
    v=np.array([C[0]-tx,C[1]-ty]);L=np.hypot(*v);v/=L;U=(xx-tx)*v[0]+(yy-ty)*v[1];S=-(xx-tx)*v[1]+(yy-ty)*v[0]
    t=.135;e=(U*t-abs(S));k=sm(-1,1.5,e)*(U>0)*(U<L-DR+10);H=np.maximum(H,k*(14+.62*np.clip(e,0,40)))
F=np.hypot(xx-554,yy-551);FR=199.
blue=bl(sm(.0,.10,(b-r)/255.),.9)
band=(R<DR-13)&(F>FR+8)
gold=(1-blue)*band
ring=39+6.5*bl(gold,.8)+3*fine
ring=np.maximum(ring,torus(R,DR-7,8,38,47));ring=np.maximum(ring,torus(F,FR+4,6,38,45))
rim=torus(F,FR-9,8,30,42)
sky=blue*(F<FR-14)
stair=30+10*sm(700,480,yy*1.)*0+22*det+7*fine
stat=np.zeros((h,w),np.uint8);cv2.fillPoly(stat,[np.int32([(515,392),(540,380),(552,382),(560,410),(556,440),(560,470),(570,488),(522,488),(534,470),(538,440),(532,402)])],1)
scene=np.maximum(rim,np.where(F<FR-15,31+bl(stat*(1-sky),2)*8+(1-sky)*3+(18*det+7*fine)*(1-sky),30))
fm=1-sm(-1.5,1.5,F-FR);disc=bl(ring*(1-fm)+fm*scene,.8)
H=bl(H,.9);dm=1-sm(DR-1.6,DR+.4,R);H=H*(1-dm)+dm*disc
S0=(547,308);q=np.hypot(xx-S0[0],yy-S0[1]);k=1-sm(29,32,q);H=H*(1-k)+k*(44+11*np.sqrt(np.clip(1-(q/30)**2,0,1))+7*fine)
MAT=np.where(q<23,.5,np.maximum(blue*band*(q>30),sky))
save('grandy-odesy/3d',im,alpha,H,MAT,(58,54,1056,1044),C,[[*S0,.13,2.9,.1],[555,72,.05,4.3,.3,'g'],[1034,551,.05,4.9,.6,'g'],[544,1022,.05,4.5,.8,'g'],[80,544,.05,5.1,.05,'g']],
     depth=30,rings=[DR],metal=[.84,.62,.30],back=[.82,.62,.32])
preview(im,alpha,H)
