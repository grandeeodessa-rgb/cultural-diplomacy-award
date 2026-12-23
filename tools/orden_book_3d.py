#!/usr/bin/env python3
"""Сторінки 3D-альманаху кавалерок Всесвітнього ордена «Велич Жінки України».
Бере шапки (<head>: OG-картки, назви, описи) з наявних сторінок velich-zhinky-ukrainy/orden-knyha/
і пише сторінки книги з 3D-гортанням у вказану теку:
  python3 tools/orden_book_3d.py orden-knyha-3d   — тестова копія
  python3 tools/orden_book_3d.py orden-knyha      — основна адреса
Запускати після додавання кавалерки або зміни підключень. Тексти книги — у orden-knyha/book.js
(PART.uk і PART.en), дані — data.js; цей скрипт їх не змінює."""
import os, re, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "velich-zhinky-ukrainy")
SRC = os.path.join(ROOT, "orden-knyha")
DST_NAME = sys.argv[1] if len(sys.argv) > 1 else "orden-knyha-3d"
DST = os.path.join(ROOT, DST_NAME)
V = "202612231255"
URL = "https://grandeeodessa-rgb.github.io/cultural-diplomacy-award/velich-zhinky-ukrainy/"

def read(p): return open(p, encoding="utf8").read()
STYLE_EMBL = re.search(r'<style>\.bar a\.embl.*?</style>', read(os.path.join(SRC, "index.html")), re.S).group(0)
STYLE_HINT = '<style id="hint-low">@media(max-width:760px){.hint{top:112px!important}}</style>'
CSS = ('<link rel="stylesheet" href="book.css?v=%s">\n'
       '<link rel="stylesheet" href="../../assets/almanakh/gal.css?v=%s">\n'
       '<link rel="stylesheet" href="fx/fx.css?v=%s">\n%s\n%s\n') % (V, V, V, STYLE_EMBL, STYLE_HINT)

def body_tpl(path):
    b = read(path)
    return b[b.index("<body>"):b.index("<noscript>")]
TPL = {"uk": body_tpl(os.path.join(SRC, "index.html")), "en": body_tpl(os.path.join(SRC, "en", "index.html"))}
NOSCRIPT = {"uk": '<noscript><p style="padding:90px 20px;text-align:center">Для гортання альманаху увімкніть JavaScript.</p></noscript>\n',
            "en": '<noscript><p style="padding:90px 20px;text-align:center">Please enable JavaScript to turn the pages of the almanac.</p></noscript>\n'}

def scripts(lang, slug):
    st = ('window.LANG="en";' if lang == "en" else "") + ("window.START=%s;" % ('"%s"' % slug if slug else "null"))
    return ("<script>%s</script>\n"
            '<script src="data.js?v=%s"></script>\n'
            '<script src="../../assets/almanakh/gal.js?v=%s"></script>\n'
            '<script src="book.js?v=%s"></script>\n'
            '<script src="chrome.js?v=%s"></script>\n'
            '<script src="lang.js?v=%s"></script>\n'
            '<script src="fx/starsky.js?v=%s" data-mode="page"></script>\n'
            '<script src="fx/fx.js?v=%s"></script>\n'
            '<script src="../../assets/stone-sparkle.js?v=%s"></script>\n'
            "</body>\n</html>\n") % (st, V, V, V, V, V, V, V, V)

def page(rel, lang, slug):
    src = read(os.path.join(SRC, rel))
    head = src[:src.index("</head>")]
    head = re.sub(r'<link rel="stylesheet" href="[^"]*(?:book|gal|fx)\.css[^"]*">\n?', "", head)
    head = re.sub(r'<style>\.bar a\.embl.*?</style>\n?', "", head, flags=re.S)
    head = re.sub(r'<style id="hint-low">.*?</style>\n?', "", head, flags=re.S)
    if DST_NAME != "orden-knyha":
        head = head.replace(URL + "orden-knyha/", URL + DST_NAME + "/")
    out = head + CSS + "</head>\n" + TPL[lang] + NOSCRIPT[lang] + scripts(lang, slug)
    p = os.path.join(DST, rel); os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, "w", encoding="utf8").write(out)

slugs = sorted(d for d in os.listdir(SRC) if os.path.isfile(os.path.join(SRC, d, "index.html")) and d != "en")
pages = [("index.html", "uk", None), (os.path.join("en", "index.html"), "en", None)]
for s in slugs:
    pages += [(os.path.join(s, "index.html"), "uk", s), (os.path.join("en", s, "index.html"), "en", s)]
for rel, lang, slug in pages: page(rel, lang, slug)
print(DST_NAME, "pages:", len(pages))
