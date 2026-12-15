# Інструменти сайтів (для Claude)

- `build_embassy.py` + `embassy_template.html` + `embassy_langs.py` + `reg.json` — збирають `embassy/index.html` (46 мов, реєстр лауреатів).
  Запуск: скопіювати `embassy_template.html` і `reg.json` у `/home/claude/work/`, скрипти — у `/home/claude/scripts/`, потім `python3 build_embassy.py`.
- `build_cd.py`, `vas_build.py`, `kuchma_build.py`, `ogan_build.py` … — сторінки лауреатів «Культурна дипломатія».
- `build_credo2_base.py`, `credo_people2.py`, `ogan_credo.py` — сторінки ордена «Кредо».
- `hip_*.py` — орден Гіппократа.
- `gramota_velich_mk.py` — грамота «Велич Жінки України» з шаблону (`laureates/liudmyla-naivert/diploma.jpg`).
- `chk.py` — перевірка переповнення та переносів назв.

Печатка й підпис (`sigstamp.png`) у публічний репозиторій НЕ кладуться — зберігаються окремо в користувача.
- `velich_book_en.py` — англійська версія альманаху «Велич Жінки України» (`velich-zhinky-ukrainy/knyha/en/`): сторінки розворотів, перемикач УКР/ENG; англійські тексти лауреаток — у `data.js` (поле `en`).
- `almanac_cards.py` — картки-прев’ю всіх альманахів (обкладинки + розвороти, uk/en) і мета-теги; `orden_book_en.py` — англійський альманах кавалерок ордена «Велич Жінки України».
