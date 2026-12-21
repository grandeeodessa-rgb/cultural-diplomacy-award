"""Спільні кроки для 3D-орденів (assets/jewel3d.js).
Скрипт кожного ордена (credo.py, …) описує лише свій рельєф H у пікселях знака
(0 — край металу, до 63 — найвища точка) і карту матеріалу MAT (0 метал, .5 камінь, 1 емаль),
а save() складає теку 3d/: c.webp (колір), n.webp (нормалі), h.webp (R матеріал, G контур, B висота), order.json."""
import cv2,json,os,sys
import numpy as np

def sm(e0,e1,x):
    t=np.clip((x-e0)/(e1-e0),0,1);return t*t*(3-2*t)
def bl(a,s): return cv2.GaussianBlur(a.astype(np.float32),(0,0),s)
def lines(shape,polys,width,soft=1.):
    """М'яка маска ламаних (літери, дроти): 1 на лінії, 0 поза нею."""
    m=np.zeros(shape,np.uint8)
    for p in polys:
        cv2.polylines(m,[np.round(np.float32(p)*16).astype(np.int32)],False,255,int(width),cv2.LINE_AA,4)
    return bl(m/255.,soft)
def outline(A):
    return max(cv2.findContours((bl(A,1.2)>128).astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)[0],key=len)[:,0].astype(np.float32)
def star(shape,cnt,C,tips,base,slope=.44,drop=4.5):
    """Гранені промені. tips: (x, y, a, t, w) — вістря, відстань до внутрішнього трикутника, його нахил, межа ширини.
    Повертає висоту, маску променів і маску внутрішніх трикутників."""
    h,w=shape;yy,xx=np.mgrid[:h,:w].astype(np.float32);Hr=np.zeros(shape,np.float32);M=Hr.copy();I=Hr.copy()
    for tx,ty,a,t,wd in tips:
        v=np.float32([C[0]-tx,C[1]-ty]);L=np.hypot(*v);v/=L;p=np.float32([-v[1],v[0]])
        q=cnt-np.float32([tx,ty]);u=q@v;s=q@p;F=[]
        for sg in(1,-1):
            k=(s*sg>0)&(u>10)&(u<L-base-8)&(abs(s)<u*wd+6);F.append(np.polyfit(u[k],s[k],1))
        U=(xx-tx)*v[0]+(yy-ty)*v[1];S=(xx-tx)*p[0]+(yy-ty)*p[1]
        d=np.minimum((F[0][0]*U+F[0][1]-S)/np.hypot(1,F[0][0]),(S-F[1][0]*U-F[1][1])/np.hypot(1,F[1][0]));ok=U<L
        M=np.maximum(M,np.where(ok,np.clip(d+.5,0,1),0))
        di=((U-a)*t-abs(S))/np.hypot(1,t);roof=slope*np.clip(d,0,60)
        inn=roof-drop*sm(-.8,1.6,di)+.10*np.clip(di,0,60)-2.2*np.exp(-(di/1.4)**2)
        I=np.maximum(I,ok*(di>0)*(d>0)*1.);Hr=np.maximum(Hr,np.where(ok&(d>0),1.5+np.where(di>-4,inn,roof),0))
    return bl(Hr,.8),M,I
def inflate(mask,height,rmax,soft=1.2):
    """Округла фігура з маски: край низько, середина на height."""
    d=cv2.distanceTransform((mask>.5).astype(np.uint8),cv2.DIST_L2,5)
    return bl(height*np.sqrt(np.clip(1-(1-np.clip(d/rmax,0,1))**2,0,1)),soft)
def torus(R,r,wd,z0,top):
    return z0+(top-z0)*np.sqrt(np.clip(1-((R-r)/wd)**2,0,1))
def comps(m,mn):
    n,l,s,_=cv2.connectedComponentsWithStats((m>0).astype(np.uint8));k=np.zeros(n,np.uint8);k[1:]=s[1:,4]>=mn;return k[l]
def preview(rgb,alpha,H,extra=None,name='/tmp/p.png'):
    o=(rgb*alpha[:,:,None]+80*(1-alpha[:,:,None])).astype(np.uint8);h=cv2.cvtColor((H*4).clip(0,255).astype(np.uint8),8)
    if extra is not None: o[extra>0]=(0,255,0)
    cv2.imwrite(name,np.hstack([o,h]))
def bleed(rgb,alpha,inner=3):
    """Колір металу продовжено за контур, щоб на краю не було кольору тла."""
    solid=(cv2.erode((alpha>.5).astype(np.uint8),np.ones((2*inner+1,)*2,np.uint8))).astype(np.uint8)
    d,lab=cv2.distanceTransformWithLabels(1-solid,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
    ys,xs=np.nonzero(solid);lut=np.zeros((lab.max()+1,3),np.uint8);lut[lab[ys,xs]]=rgb[ys,xs]
    out=np.where(solid[:,:,None]>0,rgb,lut[lab])
    soft=cv2.GaussianBlur(out,(0,0),1.5);out=np.where(solid[:,:,None]>0,out,soft)
    out[d>16]=np.median(rgb[solid>0],axis=0);return out
def save(out,rgb,alpha,H,MAT,box,center,stones,k=1.1,**cfg):
    x0,y0,x1,y1=box;os.makedirs(out,exist_ok=True)
    H=np.where(cv2.dilate((alpha>.4).astype(np.uint8),np.ones((5,5),np.uint8))>0,H,0);rgb=bleed(rgb,alpha)[y0:y1,x0:x1];H=np.clip(H,0,63.5)[y0:y1,x0:x1].astype(np.float32)
    alpha=alpha[y0:y1,x0:x1];MAT=MAT[y0:y1,x0:x1];h,w=H.shape
    cv2.imwrite(f'{out}/c.webp',rgb,[cv2.IMWRITE_WEBP_QUALITY,90])
    gx=cv2.Sobel(H,cv2.CV_32F,1,0,ksize=3)/8;gy=cv2.Sobel(H,cv2.CV_32F,0,1,ksize=3)/8
    n=np.dstack([-gx*k,gy*k,np.ones_like(H)]);n/=np.linalg.norm(n,axis=2,keepdims=True)
    cv2.imwrite(f'{out}/n.webp',((n*.5+.5)*255).round().astype(np.uint8)[:,:,::-1],[cv2.IMWRITE_WEBP_QUALITY,90])
    q=lambda a:(np.clip(a,0,1)*255).round().astype(np.uint8)
    cv2.imwrite(f'{out}/h.webp',np.dstack([q(H/63.75),q(alpha),q(MAT)]),[cv2.IMWRITE_WEBP_QUALITY,101])
    # полегшені карти для карток «Наші нагороди»
    os.makedirs(f'{out}/s',exist_ok=True)
    for f,qq in(('c',88),('n',90),('h',101)):
        a=cv2.resize(cv2.imread(f'{out}/{f}.webp'),(320,round(320*h/w)),interpolation=cv2.INTER_AREA)
        cv2.imwrite(f'{out}/s/{f}.webp',a,[cv2.IMWRITE_WEBP_QUALITY,qq])
    r=lambda v:round(float(v),4)
    j={'size':[w,h],'center':[r((center[0]-x0)/w),r((center[1]-y0)/h)],
       'stones':[[r((s[0]-x0)/w),r((s[1]-y0)/h),*s[2:]] for s in stones],**cfg}
    json.dump(j,open(f'{out}/order.json','w'),ensure_ascii=False,separators=(',',':'))
    print(w,h,{f:os.path.getsize(f'{out}/{f}')//1024 for f in os.listdir(out)},'КБ')
