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
    rgb=bleed(rgb,alpha)[y0:y1,x0:x1];H=np.clip(H,0,63.5)[y0:y1,x0:x1].astype(np.float32)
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
