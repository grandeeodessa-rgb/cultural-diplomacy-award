"""Рельєф ордена Золотої Зірки культурної дипломатії. З кореня: python3 tools/3d/golden_star.py"""
import cv2,numpy as np,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from common import *
K=1.25                                             # трохи більше полотно — рівніший рельєф
src=cv2.imread('order-golden-star/knyha/img/order-star.webp',-1)
src=cv2.copyMakeBorder(src,6,6,6,6,cv2.BORDER_CONSTANT,value=(0,0,0,0))
src=cv2.resize(src,None,fx=K,fy=K,interpolation=cv2.INTER_CUBIC)
im=src[:,:,:3];A=src[:,:,3];h,w=A.shape
f=im.astype(np.float32);b,g,r=cv2.split(f);lum=f.mean(2)/255
yy,xx=np.mgrid[:h,:w].astype(np.float32)
P=lambda x,y:((x+6)*K,(y+6)*K)
C=P(357,358.5);DR=201*K;R=np.hypot(xx-C[0],yy-C[1])
# великі промені через 45°, малі між ними
T=[(357,4,1),(107,105,2),(605,114,2),(6,356,1),(704,360,1),(106,606,2),(606,614,2),(354,714,1),
   (240,77,0),(471,80,0),(75,240,0),(635,248,0),(75,475,0),(635,479,0),(237,640,0),(472,641,0)]
par={1:(112,.52,.42),2:(84,.42,.42),0:(44,.42,.42)}
tips=[(*P(x,y),par[k][0]*K,par[k][1],par[k][2]) for x,y,k in T]
Hr,M,I=star((h,w),outline(A),C,tips,DR)
alpha=bl(np.maximum(M,np.clip(DR-R+.5,0,1)),.8)
H=Hr+1.2*(bl(lum,1.2)-bl(lum,9))
gold=((r-b)>38)&(r>75)
det=bl(lum,1)-bl(lum,7)
# --- біле кільце: емаль між золотими кантами, літери виступають
FC=P(357.5,357);FR=137*K;F=np.hypot(xx-FC[0],yy-FC[1])
sat=(f.max(2)-f.min(2))/(f.max(2)+1)
let=bl(sm(.075,.17,bl(sat,.6))*(F>FR+6*K)*(R<DR-10*K),.8)
ring=37+7*let
ring=np.maximum(ring,torus(R,DR-6*K,6.5*K,36,43));ring=np.maximum(ring,torus(F,FR+2*K,4.5*K,36,42))
# --- синє поле: тонкі золоті промінці, над ними — Гермес
fg=gold&(F<FR-3*K);op=cv2.morphologyEx(fg.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
op=cv2.morphologyEx(op,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(9,9)))
hand=np.zeros((h,w),np.uint8)                      # межа, поза якою фігури точно немає
poly=[(272,250),(300,240),(318,262),(330,318),(362,292),(372,268),(362,232),(400,222),(432,250),(432,282),(462,280),(466,318),(425,330),(410,332),(424,378),(352,424),(330,408),(300,440),(282,470),(270,440),(272,392),(300,384),(338,350),(318,350),(296,300),(268,276)]
cv2.fillPoly(hand,[np.int32([P(*p) for p in poly])],1)
fig=bl(cv2.morphologyEx((hand&fg.astype(np.uint8)),cv2.MORPH_CLOSE,np.ones((7,7),np.uint8)),1.)
fig=np.maximum(bl(comps(fig>.5,300)*1.,1.),lines((h,w),[[P(277,258),P(291,262),P(289,276),P(299,296),P(304,312),P(316,330),P(322,346)]],7,1.))
th=cv2.morphologyEx(bl(lum,.6),cv2.MORPH_TOPHAT,np.ones((9,9),np.uint8));lines_=bl(sm(.05,.12,th)*(fig<.3)*(F<FR-3*K),.7)
field=24+3.5*lines_
figH=30+inflate(fig,15,17*K,1.5)+13*(bl(lum,1.4)-bl(lum,11))
field=field*(1-fig)+fig*np.maximum(figH,field)
fm=1-sm(-1.5,1.5,F-FR)
disc=ring*(1-fm)+fm*field
H=bl(H,.8);disc=bl(disc,.9);dm=1-sm(DR-1.6,DR+.4,R);H=H*(1-dm)+dm*disc
ST=[P(357,99),P(356,619)];stone=np.zeros((h,w),np.float32)
for x,y in ST:
    q=np.hypot(xx-x,yy-y);rr=17*K;k=1-sm(rr-1.5,rr+1.5,q);H=H*(1-k)+k*(26+10*np.sqrt(np.clip(1-(q/rr)**2,0,1))+8*det);stone=np.maximum(stone,1-sm(rr-5,rr-3,q))
en=np.clip(1-np.maximum(np.maximum(let,lines_),fig),0,1)*((R<DR-11*K)&~((F>FR-2*K)&(F<FR+6*K)))
MAT=np.where(stone>.5,.5,bl(en,.7))
save('order-golden-star/3d',im,alpha,H,MAT,(0,0,w,h),C,[[*ST[0],.10,2.8,.1],[*ST[1],.10,3.3,.6]],depth=27,rings=[DR],metal=[.86,.62,.22],back=[.84,.62,.24])
preview(im,alpha,H,cv2.Canny((I*255).astype(np.uint8),50,100))
