#!/usr/bin/env python3
"""Сторінки альманаху премії «Культурна дипломатія» (knyha/): головна, en/ і по дві на лауреата (укр., англ.)
з власними прев'ю. Запуск з кореня репозиторію після зміни data.js або підключень:
  python3 tools/cd_book.py
Картки-прев'ю og/: python3 -m http.server 8765 &  →  python3 tools/almanac_cards.py covers cards only=knyha/"""
import html, json, os, re
V = "202612212130"
SITE = "https://grandeeodessa-rgb.github.io/cultural-diplomacy-award/"
D = "knyha/"
t = open(D + "data.js", encoding="utf8").read(); BOOK = json.loads(t[t.index("window.BOOK=") + 12:t.rindex("}") + 1])
c = open(D + "chrome.js", encoding="utf8").read(); CH = json.loads(c[c.index("{"):c.rindex("}") + 1])
STYLE = re.search(r"<style>\.bar a\.embl.*?</style>", open("order-credo/knyha/index.html", encoding="utf8").read(), re.S).group(0)
e = lambda s: html.escape(s, quote=True)
T = {
 "uk": dict(loc="uk_UA", org="ГО «Посольство культурної дипломатії»", title="Альманах лауреатів Міжнародної премії «Культурна дипломатія»",
   desc="Золота книга шани лауреатів Міжнародної премії «Культурна дипломатія»: митців, учених, дипломатів і подвижників, що єднають народи світлом культури. Гортайте сторінки й відкрийте сузір’я видатних імен.",
   spread="Альманах лауреатів премії «Культурна дипломатія» · {n}", ns="Для гортання альманаху увімкніть JavaScript."),
 "en": dict(loc="en_GB", org="Public organization “Embassy of Cultural Diplomacy”", title="Almanac of the Laureates of the International Award “Cultural Diplomacy”",
   desc="The golden book of honour of the laureates of the International Award “Cultural Diplomacy”: artists, scholars, diplomats and devotees who unite nations by the light of culture. Turn the pages and discover a constellation of outstanding names.",
   spread="Almanac of the Laureates of the “Cultural Diplomacy” Award · {n}", ns="Please enable JavaScript to turn the pages of the almanac."),
}
def page(lang, l=None):
    x, ch = T[lang], CH[lang]; pre = "en/" if lang == "en" else ""; sl = l["slug"] + "/" if l else ""
    rel = pre + sl; base = "../" * rel.count("/") or "./"
    d = l["en"] if l and lang == "en" else l
    title = x["spread"].format(n=d["name"]) if l else x["title"]
    desc = d["praise"] + " " + " · ".join(d["roles"][:2]) if l else x["desc"]
    url = SITE + D + rel; img = f"{SITE}{D}og/{pre}{l['slug'] if l else 'book'}.jpg?v={V}"
    metas = [("property", "og:type", "book"), ("property", "og:site_name", x["org"]), ("property", "og:locale", x["loc"]), ("property", "og:url", url),
      ("property", "og:title", title), ("property", "og:description", desc), ("property", "og:image", img), ("property", "og:image:secure_url", img),
      ("property", "og:image:type", "image/jpeg"), ("property", "og:image:width", "1200"), ("property", "og:image:height", "630"), ("property", "og:image:alt", title),
      ("name", "twitter:card", "summary_large_image"), ("name", "twitter:title", title), ("name", "twitter:description", desc), ("name", "twitter:image", img)]
    st = ('window.LANG="en";' if lang == "en" else "") + "window.START=%s;" % (json.dumps(l["slug"]) if l else "null")
    out = f'''<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<base href="{base}">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{e((d["name"] + " — " if l else "") + x["title"])}</title>
<meta name="description" content="{e(desc)}">
<link rel="alternate" hreflang="uk" href="{SITE}{D}{sl}">
<link rel="alternate" hreflang="en" href="{SITE}{D}en/{sl}">
<link rel="canonical" href="{url}">
''' + "\n".join(f'<meta {a}="{k}" content="{e(v)}">' for a, k, v in metas) + f'''
<meta name="theme-color" content="#0b1438">
<link rel="icon" href="img/badge-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600;1,700&family=Montserrat:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="book.css?v={V}">
<link rel="stylesheet" href="../assets/almanakh/gal.css?v=202612151300">
<link rel="stylesheet" href="fx/fx.css?v={V}">
{STYLE}
<style id="hint-low">@media(max-width:760px){{.hint{{top:112px!important}}}}</style>
</head>
<body>
<header class="bar">
  {ch["bar"]}
</header>
<main class="stage" aria-label="{e(ch["mainL"])}"><div class="viewport"><div class="book"></div></div></main>
<nav class="nav" aria-label="{e(ch["navL"])}">
  {ch["nav"]}
</nav>
<div class="hint">{e(ch["hint"])}</div>
<div class="toast"></div>
<div class="lb" role="dialog" aria-label="{e(ch["lbL"])}"><button class="ib x" type="button" aria-label="{e(ch["close"])}">✕</button><img alt=""></div>
<noscript><p style="padding:90px 20px;text-align:center">{x["ns"]}</p></noscript>
<script>{st}</script>
<script src="data.js?v={V}"></script>
<script src="../assets/almanakh/gal.js?v=202612151300"></script>
<script src="book.js?v={V}"></script>
<script src="chrome.js?v={V}"></script>
<script src="lang.js?v={V}"></script>
<script src="fx/starsky.js?v={V}" data-mode="page"></script>
<script src="fx/fx.js?v={V}"></script>
<script src="../assets/stone-sparkle.js?v={V}"></script>
</body>
</html>
'''
    os.makedirs(D + rel, exist_ok=True); open(D + rel + "index.html", "w", encoding="utf8").write(out)
for lang in T:
    page(lang)
    for l in BOOK["laureates"]: page(lang, l)
print("pages", 2 + 2 * len(BOOK["laureates"]))
