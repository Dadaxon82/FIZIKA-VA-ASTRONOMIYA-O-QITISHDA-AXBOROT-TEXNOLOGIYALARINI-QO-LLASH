# ILIMZIYO 3.0 — ish jarayoni (PROGRESS)

Bu fayl keyingi seans ishni shu joydan davom ettirishi uchun. Har modul tugaganda yangilanadi.

**Branch:** `development/ilimziyo-3-international` (asos: `main` @ `083c27e`). `main`ga to‘g‘ridan-to‘g‘ri push va merge qilinmaydi — faqat Pull Request orqali, muallif tasdig‘i bilan.

## Joriy bosqich

1-bosqich (AUDIT) yakunlandi, birinchi tuzatishlar to‘plami PR sifatida ko‘rib chiqishga berildi.
Keyingi bosqich: **2-modul — RU/EN tarjima bo‘shliqlarini yopish** (pastga qarang).

## Bajarilgan ishlar

| # | Modul | Natija | Tekshiruv |
|---|---|---|---|
| 1 | Audit | `docs/FULL_AUDIT_REPORT.md`, `docs/PAGE_QUALITY_MATRIX.csv`, `docs/TRANSLATION_COVERAGE.json` | 41 sahifa Chromium’da UZ 1440/320 px, RU/EN 390 px; axe-core; tarjima va ovoz qamrovi skriptlari |
| 2 | Ovoz tizimi | Eski `googtrans` cookie endi tilni bekor qilmaydi; o‘zbekcha o‘rniga turkcha ovozga yashirin o‘tish olib tashlandi; ovoz yo‘q bo‘lsa tanlangan tilda aniq xabar; tezlik 0.75×/1×/1.25×/1.5×/2× (qurilmada saqlanadi); panel va xabarlar RU/EN tilida; til almashganda o‘qish to‘xtaydi | Playwright: RU/EN/UZ’da panel matnlari, tezlik, xabar tekshirildi |
| 3 | Formula ovozlashtirish | Integral/yig‘indi chegaralari, vektor, aksentlar, matritsa, trigonometriya, `\implies`, `\mathcal` va boshqa 30+ buyruq; noma’lum buyruqlar `YAF_TTS.unknown`da qayd etiladi | `tests/formula-narration.test.cjs` (7 test) |
| 4 | Accessibility | 94 ta slayder/maydon `<label for>` bilan bog‘landi; barcha sahifalarga `prefers-reduced-motion`; 15-ma’ruza iframe’iga `title` | axe-core qayta o‘lchandi (hisobotda) |
| 5 | Xavfsizlik | KaTeX CDN (33 sahifa) uchun SRI `integrity` + `crossorigin` | Xeshlar npm’dagi `katex@0.16.8` fayllaridan hisoblandi va rasmiy qiymatlarga mos |

## Keyingi vazifalar (ustuvorlik bo‘yicha)

1. **RU/EN tarjima bo‘shliqlari** — 6 278 birlikdan RU’da 1 611 ta, EN’da 1 635 ta tarjima yo‘q (asosan 23-noyabrdagi yangi dizayndan keyin xesh kalitlari o‘zgargan bloklar). Ish tartibi: `docs/TRANSLATION_COVERAGE.json` dagi `missingEnKeys` → `locales/content/<sahifa>.json` ga RU/EN qo‘shish → `python3 tools/i18n_pages.py` → `node tools/i18n_coverage.cjs` bilan 100% ga yetkazish. Inson ekspertizasi kerak.
2. **RU/EN neyron audio** — muallif 2026-12-12 da tasdiqladi. Kod tayyor (`audio/<til>/`, `tts_extract.py --lang`, `ovoz.yml` uch til). MP3 lar `main`ga merge’dan keyin Actions’da yaratiladi (RU ≈1 335, EN ≈1 595 fragment; tarjima qilinmagan bloklar chetlab o‘tiladi). Tarjimalar to‘ldirilgach qayta ishga tushganda qolganlari qo‘shiladi.
3. **Formula yangilanishidan keyingi UZ MP3** — 2 237 fragmentdan 135 tasining matni yaxshilandi; `main`ga merge’dan so‘ng `ovoz.yml` faqat shularni qayta yaratadi. Merge’gacha bu fragmentlar brauzer ovozida o‘qiladi.
4. **Accessibility qoldiqlari** — rang kontrasti (axe `color-contrast`), nomsiz `select`lar (lab2 rubrikasi va b.), canvas’lar uchun matnli tavsif, skip-link.
5. **320 px’da kesilayotgan mazmun** — 15 ga yaqin sahifada inline formulalar va konteynerlar ekrandan chiqib, `body{overflow-x:hidden}` sababli kesiladi (ro‘yxat hisobotda).
6. **Pedagogik struktura** — ma’ruzalarda Hook, Misconceptions, Worked Examples, Prerequisites bo‘limlari yo‘q; laboratoriyalarda gipoteza/natijalar jadvali/xatolik tahlili notekis. Mazmun muallif bilan kelishib qo‘shiladi.
7. **Ilmiy manbalar** — 1–7, 9-ma’ruzalar va 7–15-laboratoriyalarda DOI’li manba yo‘q; manbalar faqat tekshirilgan holda qo‘shiladi.
8. Simulyatsiyalar uchun aniqlik testlari (energiya saqlanishi, analitik yechim bilan solishtirish).
9. Lighthouse/Core Web Vitals o‘lchovi, rasmlarni optimallashtirish, `loading="lazy"`.

## Tekshiruv buyruqlari

```bash
node --check app.js && for f in js/*.js; do node --check "$f"; done
node --test tests/*.test.cjs
python3 tests/check_local_links.py
# brauzer bilan (lokal server kerak): npx http-server -p 8080 . &
node tools/i18n_coverage.cjs . 8080 docs/TRANSLATION_COVERAGE.json
```

## Ochiq savollar (muallif uchun)

- `lab2.html` dagi ballik rubrika (`rubric-select`, `js/sim-lab2-pipeline.js`) “baholash faqat HEMIS’da” tamoyiliga mosmi — o‘z-o‘zini baholash vositasi sifatida qoladimi?
