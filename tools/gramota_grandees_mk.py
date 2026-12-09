import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter
R='/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf'; B='/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf'
im=Image.open('gramota_src.jpg').convert('RGB')
def inpaint(im,mask):
  a=np.array(im); mask=cv2.dilate(mask,np.ones((3,3),np.uint8),iterations=2)
  out=cv2.inpaint(cv2.cvtColor(a,cv2.COLOR_RGB2BGR),mask,5,cv2.INPAINT_TELEA)
  return Image.fromarray(cv2.cvtColor(out,cv2.COLOR_BGR2RGB))
def boxmask(shape,box,a,th):
  m=np.zeros(shape,np.uint8); x0,y0,x1,y1=box; m[y0:y1,x0:x1]=(a[y0:y1,x0:x1].mean(2)<th)*255; return m
def text(im,t,font,cap_h,col,cx=None,x=None,top=None,maxw=None,sx=1.0):
  sz=200; ft=ImageFont.truetype(font,sz); bb=ft.getbbox('НЖH'); k=cap_h/(bb[3]-bb[1])
  w=ft.getlength(t)*k*sx
  if maxw and w>maxw: sx*=maxw/w; w=maxw
  L=Image.new('L',(int(ft.getlength(t))+40,int(sz*1.5)),0); ImageDraw.Draw(L).text((20,0),t,font=ft,fill=255)
  L=L.crop((0,bb[1]-60,L.width,L.height)); L=L.resize((max(1,int(L.width*k*sx)),max(1,int(L.height*k))),Image.LANCZOS).filter(ImageFilter.GaussianBlur(.3))
  X=int(cx-w/2-20*k*sx) if cx is not None else int(x-20*k*sx)
  im.paste(Image.new('RGB',L.size,col),(X,int(top-60*k)),L); return im
a=np.array(im); sh=a.shape[:2]
# header line 2
m=boxmask(sh,(370,246,880,270),a,110); im=inpaint(im,m)
im=text(im,'"EMBASSY OF CULTURAL DIPLOMACY"',B,15,(40,36,32),cx=620,top=251)
# nomination
a=np.array(im); m=boxmask(sh,(318,980,925,1010),a,125); im=inpaint(im,m)
im=text(im,'Grandiose Contribution to Odessa’s Musical Scene',B,16,(40,36,32),cx=620,top=985)
a=np.array(im).astype(int); hsv=cv2.cvtColor(np.array(im),cv2.COLOR_RGB2HSV).astype(int)
Y,X=np.mgrid[:sh[0],:sh[1]]
purple=(hsv[...,0]>115)&(hsv[...,0]<178)&(hsv[...,1]>22)&(a[...,2]>a[...,1]+8)&(X>770)&(Y>1290)&(Y<1600)
red=(a[...,0]-a[...,2]>50)&(a[...,0]-a[...,1]>40)&(X>600)&(X<900)&(Y>1425)&(Y<1525)
m=((purple|red)*255).astype(np.uint8); m=cv2.dilate(m,np.ones((3,3),np.uint8),iterations=2)
m|=boxmask(sh,(200,1377,880,1436),a.astype(np.uint8),140)
im=inpaint(im,m)
DK=(22,20,18)
im=text(im,'Head of the Public Organization',R,16,DK,x=208,top=1382)
im=text(im,'"Embassy of Cultural Diplomacy"',R,16,DK,x=208,top=1411)
st=Image.open('../sigstamp.png'); s_=440/st.width; st=st.resize((440,int(st.height*s_)),Image.LANCZOS)
im.paste(st,(610,1345),st)
im.save('gramota.jpg',quality=92)
im.crop((180,200,1060,290)).save('c1.png'); im.crop((180,940,1060,1020)).save('c2.png'); im.crop((180,1330,1060,1650)).save('c3.png')
