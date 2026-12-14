# Світлини й відео лауреатів для трьох альманахів (Золота Зірка, «Кредо», «Велич Жінки України»).
# Стискає фото до 1400 px (JPEG 85) у <альманах>/knyha/img/ і записує поля photos / videos у data.js.
# Відео не копіюються: посилання ведуть на файли в laureates/ та media/ (шлях від папки knyha).
# Запуск з кореня репозиторію: python3 tools/almanakh_media.py
import json, os
from PIL import Image, ImageOps

def shrink(src, dst, mx=1400):
    im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
    if max(im.size) > mx:
        im.thumbnail((mx, mx), Image.LANCZOS)
    im.save(dst, 'JPEG', quality=85, optimize=True, progressive=True)
    return im.size

def size(p):
    with Image.open(p) as im: return im.size

def P(book, src, name, uk, en):
    """фото: src з кореня репозиторію або img/... (вже в книзі)"""
    if src.startswith('img/'):
        w, h = size(f'{book}/knyha/{src}'); path = src
    else:
        path = f'img/{name}.jpg'; w, h = shrink(src, f'{book}/knyha/{path}')
    return {'src': path, 'w': w, 'h': h, 'cap': uk, 'cap_en': en}

def V(book, mp4, poster, name, uk, en):
    """відео з репозиторію: mp4 від кореня, постер стискається в img/"""
    pp = f'img/{name}-video.jpg'; pw, ph = shrink(poster, f'{book}/knyha/{pp}', 900)
    return {'src': '../../' + mp4, 'poster': pp, 'w': pw, 'h': ph, 'cap': uk, 'cap_en': en}

def FB(url, uk, en):
    return {'url': url, 'cap': uk, 'cap_en': en}

STYLE = {}
def load(book):
    t = open(f'{book}/knyha/data.js').read()
    STYLE[book] = ((',', ':') if t.startswith('window.BOOK={"site":"') else (', ', ': '), '\n' if t.endswith('\n') else '')
    return json.loads(t[t.index('=') + 1:].strip().rstrip(';'))

def save(book, B):
    sep, nl = STYLE[book]
    open(f'{book}/knyha/data.js', 'w').write('window.BOOK=' + json.dumps(B, ensure_ascii=False, separators=sep) + ';' + nl)

ORDER_UK = 'Всесвітній Орден Золотої Зірки культурної дипломатії'
ORDER_EN = 'World Order of the Golden Star of Cultural Diplomacy'
CER_UK, CER_EN = 'Урочисте вручення премії та ордена', 'Solemn presentation of the Award and the Order'

# ---------- Орден Золотої Зірки ----------
G = 'order-golden-star'; B = load(G); L = {l['slug']: l for l in B['laureates']}
M = {
 'taras-bahrii': dict(photos=[
    P(G, 'img/taras-bahrii.jpg', '', 'Орден, диплом і посвідчення кавалера', 'The Order, the diploma and the holder’s certificate'),
    P(G, 'laureates/taras-bahrii/ceremony.jpg', 'taras-bahrii-ceremony', CER_UK, CER_EN),
    P(G, 'laureates/taras-bahrii/order.jpg', 'taras-bahrii-order', ORDER_UK, ORDER_EN)]),
 'larysa-bajus': dict(photos=[
    P(G, 'img/larysa-bajus.jpg', '', 'Орден, диплом і посвідчення кавалерки', 'The Order, the diploma and the holder’s certificate'),
    P(G, 'laureates/larysa-bajus/order.jpg', 'larysa-bajus-order', ORDER_UK, ORDER_EN)]),
 'stanislav-vasylyshyn': dict(photos=[
    P(G, 'img/stanislav-vasylyshyn.jpg', '', 'Орден і посвідчення № 496', 'The Order and certificate No. 496'),
    P(G, 'laureates/stanislav-vasylyshyn/certificate.jpg', 'stanislav-vasylyshyn-certificate', 'Посвідчення кавалера ордена', 'The holder’s certificate of the Order')]),
 'vasyl-vovkun': dict(videos=[
    FB('https://www.facebook.com/share/v/1EEuGSBnxA/', 'Вручення премії «Культурна дипломатія» та Всесвітнього Ордена Золотої Зірки', 'Presentation of the “Cultural Diplomacy” Award and the World Order of the Golden Star')]),
 'yevheniia-holovachova': dict(photos=[
    P(G, 'img/yevheniia-holovachova.jpg', '', 'Посвідчення кавалерки ордена № 502', 'The holder’s certificate of the Order No. 502'),
    P(G, 'laureates/yevheniia-holovachova/award-set.jpg', 'yevheniia-holovachova-set', 'Нагороди «Посольства культурної дипломатії»', 'Honours of the “Embassy of Cultural Diplomacy”')]),
 'pavlo-zibrov': dict(photos=[
    P(G, 'img/pavlo-zibrov.jpg', '', CER_UK, CER_EN)],
   videos=[V(G, 'laureates/pavlo-zibrov/ceremony.mp4', 'laureates/pavlo-zibrov/video-poster.jpg', 'pavlo-zibrov', 'Відео урочистого вручення премії та ордена', 'Video of the solemn presentation of the Award and the Order')]),
 'kamaliia': dict(photos=[
    P(G, 'laureates/kamaliia/photo.jpg', 'kamaliia', 'Камалія на урочистій церемонії', 'Kamaliya at a solemn ceremony')]),
 'ihor-sokolyk': dict(photos=[
    P(G, 'img/order-photo.jpg', '', ORDER_UK, ORDER_EN),
    P(G, 'laureates/ihor-sokolyk/badge-certificate.jpg', 'ihor-sokolyk-badge', 'Почесна відзнака «Культурна дипломатія. Україна – Канада» і посвідчення', 'The Honorary Badge “Cultural Diplomacy. Ukraine – Canada” and its certificate'),
    P(G, 'laureates/ihor-sokolyk/credence-uk.jpg', 'ihor-sokolyk-credence', 'Вірча грамота', 'Letter of Credence')]),
 'oleh-pinchuk': dict(photos=[
    P(G, 'img/oleh-pinchuk.jpg', '', 'Посвідчення кавалера ордена № 02', 'The holder’s certificate of the Order No. 02'),
    P(G, 'laureates/oleh-pinchuk/order-full.jpg', 'oleh-pinchuk-order', ORDER_UK, ORDER_EN),
    P(G, 'laureates/oleh-pinchuk/cover.jpg', 'oleh-pinchuk-cover', 'Посвідчення ордена в багряній обкладинці', 'The certificate of the Order in its crimson cover')]),
 'gregory-slayton': dict(photos=[
    P(G, 'img/gregory-slayton.jpg', '', 'Урочисте вручення Всесвітнього ордена', 'Solemn presentation of the World Order')],
   videos=[V(G, 'laureates/gregory-slayton/ceremony.mp4', 'laureates/gregory-slayton/video-poster.jpg', 'gregory-slayton', 'Вручення Всесвітнього Ордена Золотої Зірки культурної дипломатії', 'Presentation of the World Order of the Golden Star of Cultural Diplomacy')]),
 'nataliia-shelepnytska': dict(photos=[
    P(G, 'img/nataliia-shelepnytska.jpg', '', 'На урочистій церемонії нагородження', 'At the solemn award ceremony')],
   videos=[V(G, 'media/award-2022-report.mp4', 'media/award-2022-report.jpg', 'nataliia-shelepnytska', 'Спецрепортаж з церемонії премії «Культурна дипломатія»', 'Special report from the “Cultural Diplomacy” Award ceremony')]),
}
for s, d in M.items():
    l = L[s]; l.pop('photos', None); l.pop('videos', None); l.update(d)
# Камалія: замість знака ордена — світлина з урочистої церемонії
k = L['kamaliia']; ph = M['kamaliia']['photos'][0]
k.update(kind='photo', img=ph['src'], w=ph['w'], h=ph['h'], ebt={'uk': 'Урочиста церемонія', 'en': 'Solemn ceremony'})
# Андранік Оганісян: світлина з урочистої церемонії замість знака ордена
OGAN = ('laureates/andranik-oganisyan/ceremony.jpg', 'Андранік Оганісян серед почесних гостей урочистої церемонії', 'Andranik Oganisyan among the guests of honour at a solemn ceremony')
def ogan(book, l, order_uk, order_en):
    ph = P(book, OGAN[0], 'andranik-oganisyan', OGAN[1], OGAN[2])
    l.update(kind='photo', img=ph['src'], w=ph['w'], h=ph['h'], ebt={'uk': 'Урочиста церемонія', 'en': 'Solemn ceremony'},
             photos=[ph, P(book, 'img/order-photo.jpg', '', order_uk, order_en)])
ogan(G, L['andranik-oganisyan'], ORDER_UK, ORDER_EN)
save(G, B)

# ---------- Орден «Кредо» ----------
C = 'order-credo'; B = load(C); L = {l['slug']: l for l in B['laureates']}
L['nataliia-shelepnytska'].update(photos=[
    P(C, 'img/nataliia-shelepnytska.jpg', '', 'На урочистій церемонії нагородження', 'At the solemn award ceremony')],
  videos=[V(C, 'media/award-2022-report.mp4', 'media/award-2022-report.jpg', 'nataliia-shelepnytska', 'Спецрепортаж з церемонії премії «Культурна дипломатія»', 'Special report from the “Cultural Diplomacy” Award ceremony')])
ogan(C, L['andranik-oganisyan'], 'Всесвітній Орден Золотої Зірки «Кредо»', 'World Order of the Golden Star “Credo”')
save(C, B)

# ---------- «Велич Жінки України» ----------
W_ = 'velich-zhinky-ukrainy'; B = load(W_); L = {l['slug']: l for l in B['laureates']}
VCER_UK, VCER_EN = 'Урочисте вручення премії «Велич Жінки України»', 'Solemn presentation of the “Greatness of the Woman of Ukraine” Award'
def main_photo(l, ph):
    l.update(photo=ph['src'], pw=ph['w'], ph=ph['h'])
VM = {
 'iryna-balan': dict(photos=[
    P(W_, 'laureates/iryna-balan/photo.jpg', 'iryna-balan-photo', VCER_UK, VCER_EN),
    P(W_, 'laureates/iryna-balan/award-set.jpg', 'iryna-balan-set', 'Грамота і Всесвітній орден «Велич Жінки України»', 'The Certificate and the World Order “Greatness of the Woman of Ukraine”')],
   videos=[V(W_, 'laureates/iryna-balan/ceremony.mp4', 'laureates/iryna-balan/video-poster.jpg', 'iryna-balan', 'Відео урочистого вручення премії', 'Video of the solemn presentation of the Award')]),
 'vladyslava-melnykova': dict(photos=[
    P(W_, 'laureates/vladyslava-melnykova/ceremony.jpg', 'vladyslava-melnykova-photo', VCER_UK, VCER_EN),
    P(W_, 'laureates/vladyslava-melnykova/photo.jpg', 'vladyslava-melnykova-photo2', 'З грамотою та орденом премії', 'With the Certificate and the Order of the Award')]),
 'iryna-holovatiuk-yuzefpolska': dict(photos=[
    P(W_, 'laureates/iryna-holovatiuk-yuzefpolska/ceremony.jpg', 'iryna-holovatiuk-yuzefpolska-photo', 'Вручення премії «Велич Жінки України» та Всесвітнього ордена Зірки', 'Presentation of the “Greatness of the Woman of Ukraine” Award and the World Order of the Star')]),
 'valeriia-shynkarova': dict(photos=[
    P(W_, 'laureates/valeriia-shynkarova/photo.jpg', 'valeriia-shynkarova-photo', 'З грамотою премії «Велич Жінки України»', 'With the Certificate of the “Greatness of the Woman of Ukraine” Award')]),
 'oksana-balaieskul': dict(videos=[
    FB('https://www.facebook.com/share/v/1DzdRDm5d9/', VCER_UK, VCER_EN),
    FB('https://www.facebook.com/share/v/1JQoC4nJ6e/', 'Ще одна мить урочистого вручення', 'Another moment of the solemn presentation')]),
}
for s, d in VM.items():
    l = L[s]; l.pop('photos', None); l.pop('videos', None); l.update(d)
    if d.get('photos') and not l.get('photo'): main_photo(l, d['photos'][0])
save(W_, B)
print('ok')
