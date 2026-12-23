# Інструменти сайтів (для Claude)

- ЗАСТАРІЛО, не запускати: `build_embassy.py` + `embassy_template.html` + `embassy_langs.py` + `reg.json` колись збирали `embassy/index.html` одним файлом. Тепер сторінка розділена (`embassy/i18n/<код>.js`, `embassy.js`, `registry.js`, `lib-books.js`, `embassy.css`) і правиться напряму — див. ARCHITECTURE.md, розділ «Сторінка Посольства».
- `build_cd.py`, `vas_build.py`, `kuchma_build.py`, `ogan_build.py` … — сторінки лауреатів «Культурна дипломатія».
- `build_credo2_base.py`, `credo_people2.py`, `ogan_credo.py` — сторінки ордена «Кредо».
- `hip_*.py` — орден Гіппократа.
- `gramota_velich_mk.py` — грамота «Велич Жінки України» з шаблону (`laureates/liudmyla-naivert/diploma.jpg`).
- `chk.py` — перевірка переповнення та переносів назв.

Печатка й підпис (`sigstamp.png`) у публічний репозиторій НЕ кладуться — зберігаються окремо в користувача.
- `velich_book_en.py` — англійська версія альманаху «Велич Жінки України» (`velich-zhinky-ukrainy/knyha/en/`): сторінки розворотів, перемикач УКР/ENG; англійські тексти лауреаток — у `data.js` (поле `en`).
- `almanac_cards.py` — картки-прев’ю всіх альманахів (обкладинки + розвороти, uk/en) і мета-теги; `orden_book_3d.py` — сторінки 3D-альманаху кавалерок ордена «Велич Жінки України» (`python3 tools/orden_book_3d.py orden-knyha`).

**Правило двох альманахів «Велич Жінки України» (23.12.2026).** `knyha/` (премія) — лише грамоти, без світлин з орденом. Світлини з орденом, вручення ордена, посвідчення — лише в `orden-knyha/` (поля `photo`, `pw`, `ph`, `photos`, `videos` у `data.js`).
