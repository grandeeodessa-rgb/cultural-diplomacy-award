"""Рельєф Ордена Дев'яти Муз. З кореня: python3 tools/3d/muses.py
Дев'ять зірок із каменями — німби над головами муз (окремі диски), а не вістря променів."""
import cv2,numpy as np,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from common import *
K=.8
src=cv2.imread('order-nine-muses/order.webp',-1);src=cv2.resize(src,None,fx=K,fy=K,interpolation=cv2.INTER_AREA)
im=src[:,:,:3];A=src[:,:,3];h,w=A.shape
f=im.astype(np.float32);b,g,r=cv2.split(f);lum=f.mean(2)/255
yy,xx=np.mgrid[:h,:w].astype(np.float32);C=(681*K,682*K);R=np.hypot(xx-C[0],yy-C[1])
hal=[(669,107),(1038,238),(1239,583),(1163,960),(883,1209),(484,1210),(192,961),(125,582),(317,246)];hal=[(x*K,y*K) for x,y in hal]
# сірувата тінь і серпанок навколо деталей — не метал
sat=(f.max(2)-f.min(2))/(f.max(2)+1)
near=np.zeros((h,w),bool)
for x,y in hal: near|=np.hypot(xx-x,yy-y)<30*K
for x,y,q in [(545,600,62),(812,600,62),(800,770,58),(680,678,30)]: near|=np.hypot(xx-x*K,yy-y*K)<q*K
std=np.sqrt(np.clip(bl(lum*lum,2.5)-bl(lum,2.5)**2,0,1))
grey=((sat<.17)&~near)|((sat<.22)&(std<.07)&(lum<.62)&(R<205*K)&(np.hypot(xx-678*K,yy-678*K)>32*K))
a=bl(A/255.*(1-bl(grey,.8)),.7);a=(a>.55).astype(np.uint8)
a=comps(a,120);n,l,s_,_=cv2.connectedComponentsWithStats(1-a)
for i in range(1,n):
    if s_[i,4]<40:a[l==i]=1
a=comps(a,3000);alpha=sm(.3,.7,bl(a,.9))
d=cv2.distanceTransform((alpha>.5).astype(np.uint8),cv2.DIST_L2,5)
det=bl(lum,1.)-bl(lum,10);fine=bl(lum,.8)-bl(lum,4)
H=9*np.sqrt(np.clip(1-(1-np.clip(d/12,0,1))**2,0,1))+17*det+4*fine+8*np.clip(1-R/(560*K),0,1)
stone=np.zeros((h,w),np.float32)
for x,y in hal:
    v=np.array([C[0]-x,C[1]-y]);L=np.hypot(*v);v/=L;U=(xx-x)*v[0]+(yy-y)*v[1];S=-(xx-x)*v[1]+(yy-y)*v[0]
    wd=np.interp(U,[25*K,45*K,75*K,110*K,170*K,300*K],[14*K,24*K,40*K,50*K,50*K,52*K])
    body=np.sqrt(np.clip(1-(S/wd)**2,0,1))*sm(26*K,44*K,U)*(1-sm(285*K,300*K,U))          # постать музи
    H=H+16*body
    q=np.hypot(xx-x,yy-y);k=1-sm(56*K,60*K,q);H=H*(1-k)+k*(15+6*(1-np.clip(q/(58*K),0,1))+13*det) # німб
    k=1-sm(23*K,26*K,q);H=H*(1-k)+k*(24+8*np.sqrt(np.clip(1-(q/(25*K))**2,0,1))+6*det);stone=np.maximum(stone,1-sm(17*K,20*K,q))
# лілії між музами
for i in range(9):
    x0,y0=hal[i];x1,y1=hal[(i+1)%9];m=np.array([(x0+x1)/2-C[0],(y0+y1)/2-C[1]]);m/=np.hypot(*m);c=np.array(C)+m*350*K
    H+=7*np.exp(-((xx-c[0])**2+(yy-c[1])**2)/(2*(42*K)**2))
# вінець з девізом
IO,II=276*K,205*K;RC=(681*K,682*K);Q=np.hypot(xx-RC[0],yy-RC[1])
band=(Q<IO)&(Q>II-14*K)
ring=33+5*fine;ring=np.maximum(ring,torus(Q,IO-9*K,11*K,34,42));ring=np.maximum(ring,torus(Q,II-1*K,8*K,34,40))
ring=np.where((Q<IO-18*K)&(Q>II+6*K),37+6*fine,ring)
rm=(1-sm(IO-1.,IO+1.,Q))*sm(II-11*K,II-8*K,Q)
inn=1-sm(II-11*K,II-8*K,Q)
key=22+inflate(alpha>.5,9,12*K,1.)+13*det                       # ключі під ліхтарем
lan=np.zeros((h,w),np.uint8);cv2.fillPoly(lan,[np.int32(np.float32([(678,478),(706,505),(712,545),(764,592),(752,625),(756,800),(728,822),(716,846),(732,872),(690,884),(640,884),(622,872),(642,846),(632,822),(600,800),(606,625),(594,592),(646,545),(650,505)])*K)],1)
la=bl(lan*1.,1.2);S=(xx-678*K)/(82*K)
key=key*(1-la)+la*(33+15*np.sqrt(np.clip(1-S**2,0,1))+15*det)
H=H*(1-inn)+inn*key;H=H*(1-rm)+rm*ring;H=np.where(la*(Q<II+26*K)>.5,np.maximum(H,33+15*np.sqrt(np.clip(1-S**2,0,1))+15*det),H)
q=np.hypot(xx-678*K,yy-678*K);stone=np.maximum(stone,1-sm(14*K,17*K,q))
H=bl(H,.75);MAT=np.where(stone>.5,.5,0.)
ys,xs=np.nonzero(alpha>.5);bx=(max(xs.min()-4,0),max(ys.min()-4,0),min(xs.max()+5,w),min(ys.max()+5,h))
save('order-nine-muses/3d',im,alpha,H,MAT,bx,C,[[*p,.075,2.8+i%4*.5,i*.37%1] for i,p in enumerate(hal)]+[[678*K,678*K,.085,3.2,.5,'g']],depth=24,rings=[],metal=[.72,.55,.22],back=[.74,.57,.25])
preview(im,alpha,H)
