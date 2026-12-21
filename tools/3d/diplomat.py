"""Рельєф почесного знака «Культурний дипломат» (плаский емалевий знак). З кореня: python3 tools/3d/diplomat.py"""
import cv2,numpy as np,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from common import *
K=1.4
src=cv2.resize(cv2.imread('cultural-diplomat/medal.png',-1),None,fx=K,fy=K,interpolation=cv2.INTER_CUBIC)
im=src[:,:,:3];A=src[:,:,3];h,w=A.shape;f=im.astype(np.float32);b,g,r=cv2.split(f);lum=f.mean(2)/255;sat=(f.max(2)-f.min(2))/(f.max(2)+1)
yy,xx=np.mgrid[:h,:w].astype(np.float32)
(cx,cy),DR=cv2.minEnclosingCircle(outline(A));DR-=2;C=(cx,cy);R=np.hypot(xx-cx,yy-cy)
alpha=bl(np.clip(DR-R+.5,0,1),.8);det=bl(lum,1.2)-bl(lum,8)
blue=bl(sm(5,45,b-r),1.);F=np.hypot(xx-299*K,yy-298*K);FR=203*K
gold=bl(sm(.30,.46,bl(sat,.8))*(F>FR)*(R<DR-8*K),1.)
fig=(1-blue)*(F<FR-2)
hm=cv2.morphologyEx((fig>.5).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((5,5),np.uint8));hm=cv2.morphologyEx(hm,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(13,13)))
hm=bl(comps(hm,900)*1.,1.5)
ring=30+3.5*gold+3*det;ring=np.maximum(ring,torus(R,DR-5*K,6*K,29,35));ring=np.maximum(ring,torus(F,FR+1*K,3*K,29,33.5))
field=27+4*bl(fig,.8)+hm*(3+inflate(hm>.5,7,18*K,1.5)+11*det)
fm=1-sm(-1.5,1.5,F-FR);H=bl(ring*(1-fm)+fm*field,.9)-20
H=np.where(R>DR-2,9,H)
MAT=np.where(F<FR,blue,(1-gold)*(R<DR-10*K));MAT=bl(MAT,.7)
q=lambda x,y:(x*K,y*K)
save('cultural-diplomat/3d',im,alpha,H,MAT,(0,0,w,h),C,[[*q(198,126),.07,3.1,.1,'g'],[*q(348,93),.07,3.7,.4,'g'],[*q(432,180),.06,4.2,.7,'g'],[*q(183,378),.06,3.5,.25,'g'],[*q(300,558),.07,4.4,.55,'g']],
     depth=20,rings=[],side=round(float(DR)+.4,1),lift=8,metal=[.84,.64,.34],back=[.84,.64,.34])
preview(im,alpha,H)
