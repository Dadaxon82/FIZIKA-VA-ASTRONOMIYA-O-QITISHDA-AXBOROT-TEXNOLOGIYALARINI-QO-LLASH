# ILIMZIYO 3.0 — ish jarayoni (PROGRESS)

Bu fayl keyingi seans ishni shu joydan davom ettirishi uchun. Har modul tugaganda yangilanadi.

**Branch:** `development/ilimziyo-3-pedagogy` (asos: `main` @ `1839de0`; 1–3-modullar PR #52, #53, #54 orqali `main`ga qo‘shilgan). `main`ga to‘g‘ridan-to‘g‘ri push va merge qilinmaydi — faqat Pull Request orqali, muallif tasdig‘i bilan.

## Joriy bosqich

4-modul (pedagogik bo‘limlar) bajarildi va PR sifatida ko‘rib chiqishga berildi.
Keyingi bosqich: canvas tavsiflari va skip-link, tekshirilgan ilmiy manbalar (pastga qarang).

## Bajarilgan ishlar

| # | Modul | Natija | Tekshiruv |
|---|---|---|---|
| 1 | Audit | `docs/FULL_AUDIT_REPORT.md`, `docs/PAGE_QUALITY_MATRIX.csv`, `docs/TRANSLATION_COVERAGE.json` | 41 sahifa Chromium’da UZ 1440/320 px, RU/EN 390 px; axe-core; tarjima va ovoz qamrovi skriptlari |
| 2 | Ovoz tizimi | Eski `googtrans` cookie endi tilni bekor qilmaydi; o‘zbekcha o‘rniga turkcha ovozga yashirin o‘tish olib tashlandi; ovoz yo‘q bo‘lsa tanlangan tilda aniq xabar; tezlik 0.75×/1×/1.25×/1.5×/2× (qurilmada saqlanadi); panel va xabarlar RU/EN tilida; til almashganda o‘qish to‘xtaydi | Playwright: RU/EN/UZ’da panel matnlari, tezlik, xabar tekshirildi |
| 3 | Formula ovozlashtirish | Integral/yig‘indi chegaralari, vektor, aksentlar, matritsa, trigonometriya, `\implies`, `\mathcal` va boshqa 30+ buyruq; noma’lum buyruqlar `YAF_TTS.unknown`da qayd etiladi | `tests/formula-narration.test.cjs` (7 test) |
| 4 | Accessibility | 94 ta slayder/maydon `<label for>` bilan bog‘landi; barcha sahifalarga `prefers-reduced-motion`; 15-ma’ruza iframe’iga `title` | axe-core qayta o‘lchandi (hisobotda) |
| 6 | RU/EN tarjima | 420 ta yangi matn birligi (sahifalar bo‘yicha 721 yozuv) `locales/content/*.json` ga qo‘shildi, lug‘atlar qayta yig‘ildi. Qamrov RU 99,9 %, EN 99,9 %. Qolgan 7 ta birlik simulyatorlarning jonli ko‘rsatkichlari (masalan `56 FPS`, `2,14 kPa`) — ular JS tomonidan har kadrda yangilanadi, lug‘at bilan qoplanmaydi | `tools/i18n_coverage.cjs` (40 sahifa, 6 277 birlik) |
| 7 | Accessibility | Yangi `js/a11y.js` (41 sahifa): nomsiz forma elementlarini ko‘rinib turgan matnga bog‘laydi, scroll hududlarini fokuslanadigan qiladi, past kontrastli matn rangini o‘sha tusda 4.5:1 gacha moslaydi (keyin JS o‘zgartirgan ranglar ham, tun rejimi ham). `css/main.css` ranglari to‘qlashtirildi; `css/i18n.css` da ≤480 px qoidalari | axe-core (WCAG 2.2 AA): 495 → 0 (kun), tun rejimida 0; 320 px’da kesilish 12 sahifa → 1 (3 px); `tests/a11y-contrast.test.cjs` |
| 8 | Pedagogik bo‘limlar | 15 ma’ruzaga «Pedagogik tayanch» (muammoli vaziyat, zarur bilimlar, 2 ta tipik noto‘g‘ri tushuncha, sonlari tekshirilgan ishlangan misol), 15 laboratoriyaga «Tajriba metodikasi» (gipoteza, natijalar jadvali shabloni, xatolik manbalari). UZ/RU/EN. Bo‘limlar 1-bo‘lim (reja) ichida — raqamlash va mundarija o‘zgarmagan. `js/i18n-content.js`: `js/a11y.js` rang tuzatishi tarjima kalitlarini buzmasligi tuzatildi; `lecture8.html` dagi yopilmagan `div` tuzatildi | Tarjima qamrovi 99,9 % (6 727 birlik), axe 0, testlar 31/31; misollardagi sonlar Python’da qayta hisoblangan |
| 5 | Xavfsizlik | KaTeX CDN (33 sahifa) uchun SRI `integrity` + `crossorigin` | Xeshlar npm’dagi `katex@0.16.8` fayllaridan hisoblandi va rasmiy qiymatlarga mos |

## Keyingi vazifalar (ustuvorlik bo‘yicha)

1. **RU/EN tarjimalarni inson ko‘rigi** — 2-modul tarjimalari mashina-yordamida yozildi; fan o‘qituvchisi/tarjimon ko‘rib chiqishi kerak. Simulyatorlarning jonli ko‘rsatkichlari va `locales/content/_js.json` dagi JS satrlari alohida tekshirilmagan.
2. **RU/EN neyron audio** — muallif 2026-12-12 da tasdiqladi. Kod tayyor (`audio/<til>/`, `tts_extract.py --lang`, `ovoz.yml` uch til). MP3 lar `main`ga merge’dan keyin Actions’da yaratiladi (RU ≈1 335, EN ≈1 595 fragment; tarjima qilinmagan bloklar chetlab o‘tiladi). Tarjimalar to‘ldirilgach qayta ishga tushganda qolganlari qo‘shiladi.
3. **Formula yangilanishidan keyingi UZ MP3** — 2 237 fragmentdan 135 tasining matni yaxshilandi; `main`ga merge’dan so‘ng `ovoz.yml` faqat shularni qayta yaratadi. Merge’gacha bu fragmentlar brauzer ovozida o‘qiladi.
4. **Accessibility qoldiqlari** — canvas’lar uchun matnli tavsif (68 ta), skip-link; ekran o‘quvchi bilan qo‘lda sinov (TEST QILINMAGAN).
5. **320 px** — faqat lecture4’dagi bitta inline formula 3 px chiqadi; real telefonlarda ko‘rib chiqish kerak.
6. **Pedagogik bo‘limlar — muallif ko‘rigi** — yangi matnlar (4-modul) fan o‘qituvchisi tomonidan ko‘rib chiqilishi kerak; CSV yuklab olish va ma’ruza xulosalari (9/15) hali qo‘shilmagan.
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
