import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter
R='/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf'; B='/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf'
im=Image.open('/home/claude/cultural-diplomacy-award/laureates/liudmyla-naivert/diploma.jpg').convert('RGB')
def erase(im,box,red=False,th=150):
  a=np.array(im); x0,y0,x1,y1=box; sub=a[y0:y1,x0:x1].astype(int)
  m=((sub[...,0]>140)&(sub[...,1]<150)&(sub[...,2]<140)&(sub[...,0]-sub[...,2]>50)) if red else (sub.mean(2)<th)
  mask=np.zeros(a.shape[:2],np.uint8); mask[y0:y1,x0:x1]=m.astype(np.uint8)*255
  mask=cv2.dilate(mask,np.ones((3,3),np.uint8),iterations=2)
  out=cv2.inpaint(cv2.cvtColor(a,cv2.COLOR_RGB2BGR),mask,5,cv2.INPAINT_TELEA)
  return Image.fromarray(cv2.cvtColor(out,cv2.COLOR_BGR2RGB))
def text(im,t,font,cap_h,col,cx=None,x=None,top=None,maxw=None,sx=1.0):
  sz=200; ft=ImageFont.truetype(font,sz); bb=ft.getbbox('НЖ'); k=cap_h/(bb[3]-bb[1])
  w=ft.getlength(t)*k*sx
  if maxw and w>maxw: sx*=maxw/w; w=maxw
  L=Image.new('L',(int(ft.getlength(t))+40,int(sz*1.5)),0); ImageDraw.Draw(L).text((20,0),t,font=ft,fill=255)
  L=L.crop((0,bb[1]-60,L.width,L.height)); L=L.resize((max(1,int(L.width*k*sx)),max(1,int(L.height*k))),Image.LANCZOS).filter(ImageFilter.GaussianBlur(.35))
  X=int(cx-w/2-20*k*sx) if cx is not None else int(x-20*k*sx)
  im.paste(Image.new('RGB',L.size,col),(X,int(top-60*k)),L); return im
RED=(187,94,82); DK=(62,57,43); BT=(74,65,36); CX=812
im=erase(im,(350,1340,1270,1410),red=True)
im=erase(im,(410,1510,1215,1556)); im=erase(im,(470,1562,1145,1606))
im=erase(im,(258,1970,770,2001))
im=text(im,'Любов Романівна Гонтарук',B,45,RED,cx=CX,top=1350,maxw=900)
im=text(im,'Письменниця, авторка прозових та поетичних книг,',B,25,DK,cx=CX,top=1517,maxw=900)
im=text(im,'педагогиня, перекладачка, громадська діячка.',B,25,DK,cx=CX,top=1569,maxw=900)
im=text(im,'№ 075 від 01.07.2026 року, місто Київ.',R,20,BT,x=272,top=1977)
im.save('hontaruk-gramota.jpg',quality=92)
im.crop((250,1140,1380,1620)).resize((565,240)).save('top.png'); im.crop((250,1740,1380,2010)).resize((565,135)).save('bot.png')
