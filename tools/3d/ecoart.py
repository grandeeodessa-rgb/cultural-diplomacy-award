"""Рельєф ордена EcoArt. З кореня: python3 tools/3d/ecoart.py"""
import cv2,numpy as np,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from common import *
src=cv2.imread('order-ecoart/order.webp',-1);im=src[:,:,:3];A=src[:,:,3];h,w=A.shape;alpha=A/255.
f=bleed(im,alpha,1).astype(np.float32);lum=f.mean(2)/255;sat=(f.max(2)-f.min(2))/(f.max(2)+1)
yy,xx=np.mgrid[:h,:w].astype(np.float32);C=(552,420);R=np.hypot(xx-C[0],yy-C[1]);RF=np.hypot(xx-556,yy-418)
P=[(387,185),(683,172),(250,428),(848,412),(417,673),(718,662)]          # камені в кристалах
d=cv2.distanceTransform((A>128).astype(np.uint8),cv2.DIST_L2,5)
H=13*sm(0,24,d)+20*(1-np.clip(R/530,0,1))+11*(bl(lum,2)-bl(lum,16))       # промені
cr=np.zeros((h,w),np.float32);st=np.zeros_like(cr);stone=np.zeros_like(cr)
for x,y in P:
    q=np.hypot(xx-x,yy-y);cr=np.maximum(cr,1-sm(92,116,q));st=np.maximum(st,1-sm(9,24,q));stone=np.maximum(stone,1-sm(13,16,q))
grey=(sat<.33).astype(np.float32)*cr*(R>246)                             # сріблясті кристали
grey=cv2.morphologyEx(grey,cv2.MORPH_CLOSE,np.ones((17,17)));grey=cv2.morphologyEx(grey,cv2.MORPH_OPEN,np.ones((9,9)))
gd=cv2.distanceTransform((grey>.5).astype(np.uint8),cv2.DIST_L2,5);m=bl((grey>.5)*1.,2.5)
H=H*(1-m)+m*(34+14*sm(0,34,gd)+9*(bl(lum,2)-bl(lum,14)))+8*st*m
disc=1-sm(243,249,R)                                                     # медальйон, Квітка Життя
top=40+6*np.exp(-((R-242)/6)**2)+4*(bl(lum,1.2)-bl(lum,9));fl=1-sm(181,186,RF)
top=top*(1-fl)+fl*(30+15*(1-np.clip(RF/184,0,1)**2)-13*(1-sm(.28,.52,bl(lum,1))))
H=H*(1-disc)+disc*top
rib=np.zeros((h,w),np.uint8);cv2.fillPoly(rib,[np.array([[345,502],[410,506],[414,545],[552,553],[706,543],[706,508],[770,500],[755,535],[765,560],[718,580],[716,604],[552,614],[396,600],[394,580],[350,560],[366,530]])],1)
rm=bl(rib*1.,2);H=H*(1-rm)+rm*(53+5*(bl(lum,1.2)-bl(lum,9)))             # стрічка
H=bl(np.clip(H,0,64),1.1)
b,g,r=cv2.split(f);en=((g>1.35*r)&(g>1.25*b)|(r>1.9*g)&(r>1.5*b)&(rib>0))&(R<240)&((RF>187)|(rib>0))
MAT=np.where(stone>.5,.5,sm(.3,.7,bl(en*1.,1.)))
gl=[(285,60),(765,40),(60,452),(1035,424),(325,850),(820,840)]
save('order-ecoart/3d',im,alpha,H,MAT,(0,0,w,h),C,[[*p,.08,2.6+i%3*.5,i*.37%1] for i,p in enumerate(P)]+[[*p,.055,4.4+i%3*.7,i*.61%1] for i,p in enumerate(gl)],depth=25,rings=[],metal=[.86,.58,.18],back=[.8,.56,.2])
preview(im,alpha,H,name='/tmp/p.png')
