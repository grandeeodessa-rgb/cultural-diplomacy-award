"""Рельєф ордена EcoArt (за tools-3d.txt зразка). З кореня: python3 tools/3d/ecoart.py"""
import cv2,numpy as np,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from common import *
im=cv2.imread('order-ecoart/order.webp',-1);A=im[:,:,3];h,w=A.shape;rgb=bleed(im[:,:,:3],A/255.,1)
f=rgb.astype(np.float32);b,g,r=cv2.split(f);lum=f.mean(2)/255;sat=(f.max(2)-f.min(2))/(f.max(2)+1)
yy,xx=np.mgrid[:h,:w].astype(np.float32);R=np.hypot(xx-552,yy-420);RF=np.hypot(xx-556,yy-418)
# вузькі прорізи всередині пелюсток — тінь, а не отвір
n,l,st,_=cv2.connectedComponentsWithStats((A<128).astype(np.uint8));a=(A>=128).astype(np.uint8)
for i in range(1,n):
    if st[i,4]<1500:a[l==i]=1
alpha=np.maximum(A/255.*(a>0),bl(a,1.));alpha=sm(.3,.7,alpha)
d=cv2.distanceTransform((alpha>.5).astype(np.uint8),cv2.DIST_L2,5)
H=13*sm(0,24,d)+20*(1-np.clip(R/530,0,1))+11*(bl(lum,2)-bl(lum,16))
C6=[(387,185),(683,172),(250,428),(848,412),(417,673),(718,662)]
cr=np.zeros((h,w),np.float32);s6=cr.copy()
for x,y in C6:
    q=np.hypot(xx-x,yy-y);cr=np.maximum(cr,1-sm(92,116,q));s6=np.maximum(s6,1-sm(9,24,q))
grey=(sat<.33).astype(np.float32)*cr*(R>246);grey=cv2.morphologyEx(grey,cv2.MORPH_CLOSE,np.ones((17,17)));grey=cv2.morphologyEx(grey,cv2.MORPH_OPEN,np.ones((9,9)))
gd=cv2.distanceTransform((grey>.5).astype(np.uint8),cv2.DIST_L2,5);m=bl(grey>.5,2.5)
H=H*(1-m)+m*(34+14*sm(0,34,gd)+9*(bl(lum,2)-bl(lum,14)))+8*s6*m
top=40+6*np.exp(-((R-242)/6)**2)+4*(bl(lum,1.2)-bl(lum,9));fl=1-sm(181,186,RF)
top=top*(1-fl)+fl*(30+15*(1-np.clip(RF/184,0,1)**2)-13*(1-sm(.28,.52,bl(lum,1))))
rib=np.zeros((h,w),np.uint8);cv2.fillPoly(rib,[np.array([[345,502],[410,506],[414,545],[552,553],[706,543],[706,508],[770,500],[755,535],[765,560],[718,580],[716,604],[552,614],[396,600],[394,580],[350,560],[366,530]])],1)
rm=bl(rib,2);top=top*(1-rm)+rm*(53+5*(bl(lum,1.2)-bl(lum,9)))
H=bl(np.clip(H,0,64),1.1);DR=247;dm=1-sm(DR-1.6,DR+.4,R);H=H*(1-dm)+dm*bl(top,1.)
en=((sat>.62)&((g>1.35*np.maximum(r,b))|(r>1.7*np.maximum(g,b)))&(R<DR-6)&(fl+rm<1.5)).astype(np.float32)*np.maximum(1-fl,rm)
stone=np.zeros((h,w),np.float32)
for x,y in C6: stone=np.maximum(stone,1-sm(13,16,np.hypot(xx-x,yy-y)))
MAT=np.where(stone>.5,.5,bl(en,.7))
S=[[x,y,.09,2.6+i%3*.5,round(i*.37%1,2)] for i,(x,y) in enumerate(C6)]+[[x,y,.05,4.4+i%3*.7,round(i*.61%1,2),'g'] for i,(x,y) in enumerate([(285,60),(765,40),(60,452),(1035,424),(325,850),(820,840)])]
save('order-ecoart/3d',rgb,alpha,H,MAT,(0,0,w,h),(552,420),S,depth=25,rings=[DR],metal=[.86,.58,.18],back=[.82,.60,.24])
