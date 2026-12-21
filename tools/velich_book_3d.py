#!/usr/bin/env python3
"""Сторінки 3D-альманаху «Велич Жінки України».
Бере шапки (<head>: OG-картки, назви, описи) з наявних сторінок velich-zhinky-ukrainy/knyha/
і пише сторінки книги з 3D-гортанням у вказану теку (за замовчуванням knyha-3d).
  python3 tools/velich_book_3d.py knyha-3d   — тестова копія
  python3 tools/velich_book_3d.py knyha      — основна адреса
Тексти, дані (data.js), зображення не змінюються."""
import os, re, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "velich-zhinky-ukrainy")
SRC = os.path.join(ROOT, "knyha")
DST_NAME = sys.argv[1] if len(sys.argv) > 1 else "knyha-3d"
DST = os.path.join(ROOT, DST_NAME)
V = "202612211210"
URL = "https://grandeeodessa-rgb.github.io/cultural-diplomacy-award/velich-zhinky-ukrainy/"

def read(p): return open(p, encoding="utf8").read()
STYLE_EMBL = re.search(r'<style>\.bar a\.embl.*?</style>', read(os.path.join(SRC, "index.html")), re.S).group(0)
STYLE_HINT = '<style id="hint-low">@media(max-width:760px){.hint{top:112px!important}}</style>'
CSS = ('<link rel="stylesheet" href="book.css?v=%s">\n'
       '<link rel="stylesheet" href="../../assets/almanakh/gal.css?v=202612151300">\n'
       '<link rel="stylesheet" href="fx/fx.css?v=%s">\n%s\n%s\n') % (V, V, STYLE_EMBL, STYLE_HINT)

def body_tpl(path):
    b = read(path)
    b = b[b.index("<body>"):b.index("<noscript>")]
    return b
TPL = {"uk": body_tpl(os.path.join(SRC, "index.html")), "en": body_tpl(os.path.join(SRC, "en", "index.html"))}
NOSCRIPT = {"uk": '<noscript><p style="padding:90px 20px;text-align:center">Для гортання альманаху увімкніть JavaScript.</p></noscript>\n',
            "en": '<noscript><p style="padding:90px 20px;text-align:center">Please enable JavaScript to turn the pages of the almanac.</p></noscript>\n'}

def scripts(lang, slug):
    st = ('window.LANG="en";' if lang == "en" else "") + ("window.START=%s;" % ('"%s"' % slug if slug else "null"))
    return ("<script>%s</script>\n"
            '<script src="data.js?v=202612211210"></script>\n'
            '<script src="../../assets/almanakh/gal.js?v=202612151300"></script>\n'
            '<script src="book.js?v=%s"></script>\n'
            '<script src="chrome.js?v=202612151300"></script>\n'
            '<script src="lang.js?v=%s"></script>\n'
            '<script src="fx/starsky.js?v=%s" data-mode="page"></script>\n'
            '<script src="fx/fx.js?v=%s"></script>\n'
            '<script src="../../assets/stone-sparkle.js?v=%s"></script>\n'
            "</body>\n</html>\n") % (st, V, V, V, V, V)

def page(rel, lang, slug):
    src = read(os.path.join(SRC, rel))
    head = src[:src.index("</head>")]
    head = re.sub(r'<link rel="stylesheet" href="[^"]*(?:book|gal|fx)\.css[^"]*">\n?', "", head)
    head = re.sub(r'<style>\.bar a\.embl.*?</style>\n?', "", head, flags=re.S)
    head = re.sub(r'<style id="hint-low">.*?</style>\n?', "", head, flags=re.S)
    if DST_NAME != "knyha":
        head = head.replace(URL + "knyha/", URL + DST_NAME + "/")
    out = head + CSS + "</head>\n" + TPL[lang] + NOSCRIPT[lang] + scripts(lang, slug)
    p = os.path.join(DST, rel); os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, "w", encoding="utf8").write(out)

slugs = sorted(d for d in os.listdir(SRC) if os.path.isfile(os.path.join(SRC, d, "index.html")) and d not in ("en",))
page("index.html", "uk", None)
page(os.path.join("en", "index.html"), "en", None)
for s in slugs:
    page(os.path.join(s, "index.html"), "uk", s)
    page(os.path.join("en", s, "index.html"), "en", s)
print(DST_NAME, "pages:", 2 + 2 * len(slugs))
