"""Рельєф ордена «Кредо». Запуск з кореня репозиторію: python3 tools/3d/credo.py
Контур узято з knyha/img/order-star.webp, чіткіший колір — з того самого знімка star.jpg."""
import cv2,numpy as np,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from common import *
im=cv2.imread('order-credo/star.jpg');h,w=im.shape[:2]
A=cv2.imread('order-credo/knyha/img/order-star.webp',-1)[:,:,3]
A=cv2.warpAffine(A,np.float32([[1.23194,0,27.035],[0,1.23138,43.085]]),(w,h),flags=cv2.INTER_CUBIC)
yy,xx=np.mgrid[:h,:w].astype(np.float32);lum=im.astype(np.float32).mean(2)/255
DC=(466.5,478.5);DR=260.5                       # диск
R=np.hypot(xx-DC[0],yy-DC[1])
E=np.hypot((xx-465.5)/191.5,(yy-476.5)/188.)     # чорне поле: 1 — край
# --- промені: грані сходяться до гребеня, усередині заглиблений трикутник
TIPS=[(473,50,1),(910,481,1),(467,917,1),(30,476,1),(276,151,0),(145,287,0),(669,154,0),(805,291,0),(798,674,0),(664,810,0),(271,806,0),(137,667,0)]
cnt=max(cv2.findContours((bl(A,1.2)>128).astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)[0],key=len)[:,0].astype(np.float32)
Hr=np.zeros((h,w),np.float32);rays=np.zeros((h,w),np.float32)
for tx,ty,big in TIPS:
    v=np.float32([DC[0]-tx,DC[1]-ty]);L=np.hypot(*v);v/=L;p=np.float32([-v[1],v[0]])
    q=cnt-np.float32([tx,ty]);u=q@v;s=q@p;top=L-268
    F=[]
    for sg in(1,-1):
        k=(s*sg>0)&(u>14)&(u<top)&(abs(s)<u*(.42 if big else .62)+6);F.append(np.polyfit(u[k],s[k],1))
    U=(xx-tx)*v[0]+(yy-ty)*v[1];S=(xx-tx)*p[0]+(yy-ty)*p[1]
    d1=(F[0][0]*U+F[0][1]-S)/np.hypot(1,F[0][0]);d2=(S-F[1][0]*U-F[1][1])/np.hypot(1,F[1][0])
    d=np.minimum(d1,d2);ok=U<L
    rays=np.maximum(rays,np.where(ok,np.clip(d+.5,0,1),0))
    a,t=(94,.475) if big else (69,.65)
    di=((U-a)*t-abs(S))/np.hypot(1,t)
    roof=.44*np.clip(d,0,60)
    inner=roof-4.5*sm(-.8,1.6,di)+.10*np.clip(di,0,60)-2.2*np.exp(-(di/1.4)**2)
    Hr=np.maximum(Hr,np.where(ok&(d>0),1.5+np.where(di>-4,inner,roof),0))
Hr=bl(Hr,.8)
alpha=bl(np.maximum(rays,np.clip(DR-R+.5,0,1)),.7)
H=Hr+1.5*(bl(lum,1)-bl(lum,8))
# --- диск: кантик, зернисте кільце, літери
det=bl(lum,.9)-bl(lum,6)
ring=39+7*det
ring=np.maximum(ring,38+9*np.sqrt(np.clip(1-((R-253)/7.8)**2,0,1)))
lip=np.hypot(xx-465.5,yy-476.5);le=(E-1)*190
ring=np.maximum(ring,38+6*np.sqrt(np.clip(1-((le-4.5)/5)**2,0,1)))
arc=[[568+15.5*np.cos(t),282+14.5*np.sin(t)] for t in np.linspace(0,6.2832,40)]
T1=[[(382,265),(370,263.5),(361,268),(356,278),(359,288),(369,293.5),(379,291),(387,283)],
 [(406,253),(412,281)],[(407,253),(424,249),(431,252),(432,259),(426,264),(411,267)],[(425,266),(440,276)],
 [(483,245),(460,245),(460,273),(483,273)],[(460,258.5),(482,258.5)],
 [(510,250),(522,250),(532,256),(535,266),(531,277),(521,280),(504,275),(510,250)],arc]
T2=[[(323,662),(349,645.5),(346,678)],[(337,657),(347,664)],
 [(375,662),(386,664),(394,672),(391,684),(383,690),(366,686),(375,662)],
 [(423,708),(438,680),(446,710)],[(430,701),(443,701)],
 [(487,687),(482,681),(473,681),(467,686),(469,692),(478,696),(485,701),(484,708),(476,711),(468,706)],
 [(500,678),(523,674)],[(513,677),(517,706)],
 [(547,697),(539,670),(551,665),(558,668),(557,675),(546,682)],[(552,680),(568,690)],
 [(607,667),(580,648),(586,681)],[(585,667),(597,660)]]
let=np.maximum(lines((h,w),T1,7,.9),lines((h,w),T2,5,.9))
ring=ring*(1-let)+let*(44.5+3*det)
# --- чорна емаль: опукла куля, над нею дротики глобуса, планки сузір'я, камені
ST=[(532,157),(852,298),(117,438),(231,456),(464,599),(517,731),(832,632),(999,732),(1120,818),(460,931),(932,1031)]
ST=[(260+x/3,270+y/3) for x,y in ST];RB=(260+267/3,270+1003/3)
f=25+8*np.clip(1-E**2,0,1)
wire=sm(.30,.52,bl(lum,.7));field=f+4.5*bl(wire,1.)+1.5*det*wire
seg=[(3,0),(0,1),(1,6),(6,5),(5,9),(5,4),(4,3),(3,2),(6,7),(7,8),(8,10)]
bars=lines((h,w),[[ST[a],ST[b]] for a,b in seg]+[[RB,ST[9]]],17,1.)
bars=bl(np.clip(bars*1.6,0,1)*wire,1.)
field=np.maximum(field,f+10*bars)
enamel=1-wire
stone=np.zeros((h,w),np.float32)
for (x,y),r in [(s,8.5) for s in ST]+[(RB,12.5)]:
    q=np.hypot(xx-x,yy-y);dome=f+9+6*np.sqrt(np.clip(1-(q/r)**2,0,1))+9*det
    k=1-sm(r-1,r+1,q);field=field*(1-k)+k*dome;stone=np.maximum(stone,1-sm(r-3,r-1.5,q));enamel*=1-k
inn=1-sm(-1.5,1.,le)
disc=ring*(1-inn)+inn*field
H=bl(H,.75);disc=bl(disc,.75);dm=1-sm(DR-1.6,DR+.4,R);H=H*(1-dm)+dm*disc
MAT=np.where(stone>.5,.5,enamel*inn*(R<DR))
save('order-credo/3d',im,alpha,H,MAT,(22,42,918,926),DC,
     [[*s,.05,2.6+i%4*.55,round(i*.37%1,2)] for i,s in enumerate(ST)]+[[*RB,.07,3.4,.5,'r']],
     depth=26,rings=[DR],metal=[.86,.60,.24],back=[.82,.60,.26])
cv2.imwrite('/tmp/h.png',(H*4).clip(0,255).astype(np.uint8))
ov=im.copy();ov[bl(A,1)<128]=ov[bl(A,1)<128]//3;c=cv2.findContours((alpha>.5).astype(np.uint8),0,1)[0];cv2.drawContours(ov,c,-1,(0,255,0),1);cv2.imwrite('/tmp/ov.png',cv2.resize(ov[30:500],None,fx=2,fy=2))
