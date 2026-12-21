"""Рельєф герба Посольства культурної дипломатії. З кореня: python3 tools/3d/embassy.py"""
import cv2,numpy as np,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from common import *
K=1.5
src=cv2.resize(cv2.imread('logo.png',-1),None,fx=K,fy=K,interpolation=cv2.INTER_CUBIC);src=cv2.copyMakeBorder(src,6,6,6,6,cv2.BORDER_CONSTANT,value=(0,0,0,0))
P=lambda x,y:(x*K+6,y*K+6)
im=src[:,:,:3];A=src[:,:,3];h,w=A.shape;f=im.astype(np.float32);b,g,r=cv2.split(f);im=bleed(im,A/255.);f=im.astype(np.float32);b,g,r=cv2.split(f);lum=f.mean(2)/255
yy,xx=np.mgrid[:h,:w].astype(np.float32);C=P(312,240);R=np.hypot(xx-C[0],yy-C[1])/K
alpha=sm(.3,.7,bl(A/255.,1.));d=cv2.distanceTransform((alpha>.5).astype(np.uint8),cv2.DIST_L2,5)
det=bl(lum,1.2)-bl(lum,10);fine=bl(lum,1)-bl(lum,4);sat=(f.max(2)-f.min(2))/(f.max(2)+1)
cream=bl((sat<.33)&(lum>.55)&(R>242),1.)                       # світле тло між листям — у глибині
gl=((sat>=.33)|(lum<=.55))
lf=inflate(comps(gl&(alpha>.5),80),9,13,1.2)
H=(8*sm(0,8,d)+lf+16*det)*(1-cream)+cream*7
low=sm(395,420,(yy-6)/K)*(R>228);H+=5*low*(1-cream)
ang=np.arctan2(yy-C[1],xx-C[0])
ring=30+3*fine;ring=np.maximum(ring,torus(R,237,6,29,34))
ring=np.where(R<207,36+7*fine-3.5*sm(.05,.2,bl(lum,8)-bl(lum,1.))*((R<198)&(R>160)),ring)
ring=np.maximum(ring,torus(R,204,5,33,41));ring=np.maximum(ring,torus(R,154,5,33,41))
blue=bl(sm(0,30,b-r),1.)*(R<150)
fig=(1-blue)*(R<149);hm=cv2.morphologyEx((fig>.5).astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(2,(13,13)))
poly=[(320,108),(350,98),(384,118),(392,150),(384,172),(420,160),(434,180),(424,206),(392,196),(374,222),(376,250),(392,262),(384,280),(340,284),(312,276),(306,312),(290,304),(266,316),(244,340),(232,368),(214,358),(216,300),(250,298),(296,252),(300,220),(268,226),(250,220),(210,160),(206,140),(236,124),(262,140),(250,164),(272,206),(312,180),(338,160),(330,128)]
pm=np.zeros((h,w),np.uint8);cv2.fillPoly(pm,[np.int32([P(*p) for p in poly])],1)
hm=bl(comps(cv2.morphologyEx(pm&(fig>.45).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((5,5),np.uint8)),250)*1.,1.4)
globe=25+7*np.sqrt(np.clip(1-(R/152)**2,0,1))
field=globe+3.5*bl(fig,1.)+hm*(5+inflate(hm>.5,13,17*K,1.6)+14*det)
fm=1-sm(148.5,150.5,R);disc=ring*(1-fm)+fm*field
dm=1-sm(241.,242.2,R)
leaf=(R>207)&((yy-6)/K>300)&0
H=bl(H,.8);H=H*(1-dm)+dm*bl(disc,.8)
# нижнє галуззя лежить поверх кільця
br=np.zeros((h,w),np.uint8);cv2.fillPoly(br,[np.int32([P(*p) for p in [(88,338),(120,372),(180,430),(250,462),(312,474),(374,462),(444,430),(504,372),(536,338),(560,420),(500,520),(312,565),(124,520),(64,420)]])],1)
br=bl(br*1.,9.);bh=29+inflate(comps(gl&(alpha>.5),80),8,10,1.)+16*det
edge=sm(0,10,d);H=H*(1-br)+br*(np.where(cream>.5,24,bh)*edge+(1-edge)*3)
H=bl(H,.7)
S=[[50,2.7],[67.8,8.4],[80.9,22.6],[80,42.4],[80.9,62.7],[67.8,76.8],[50,81.7],[32.2,76.8],[19.1,62.7],[20,42.4],[19.1,22.6],[32.2,8.4],[14.2,42.8],[85.8,42.8]]
S=[P(x*6.24,y*5.65) for x,y in S];stone=np.zeros((h,w),np.float32)
for x,y in S:
    q=np.hypot(xx-x,yy-y)/K;k=1-sm(10,12,q);H=H*(1-k)+k*(35+6*np.sqrt(np.clip(1-(q/11)**2,0,1))+7*det);stone=np.maximum(stone,1-sm(7,8.5,q))
MAT=np.where(stone>.5,.5,blue)
save('assets/3d-embassy',im,alpha,H,MAT,(0,0,w,h),C,[[*p,.07,2.8+i%5*.45,i*.37%1] for i,p in enumerate(S)],depth=30,rings=[],metal=[.74,.58,.20],back=[.78,.60,.24])
preview(im,alpha,H)
