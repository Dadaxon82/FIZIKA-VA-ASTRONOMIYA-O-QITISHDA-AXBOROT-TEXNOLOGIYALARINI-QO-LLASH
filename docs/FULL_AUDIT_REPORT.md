# ILIMZIYO — to‘liq audit hisoboti (1-bosqich)

**Sana:** 2026-12-12 · **Asos:** `main` @ `083c27e` · **Branch:** `development/ilimziyo-3-international`

Bu hisobot faqat haqiqatan bajarilgan tekshiruvlarga tayanadi. Bajarilmagan tekshiruvlar **NOT TESTED** deb, mutaxassis bahosi kerak bo‘lgan joylar **NEEDS HUMAN REVIEW** deb belgilangan. Avtomatik testdan o‘tish ilmiy mazmun yoki talaffuz to‘g‘riligini kafolatlamaydi.

## 1. Qanday tekshirildi

| Tekshiruv | Vosita | Qamrov |
|---|---|---|
| Fayl inventarizatsiyasi | `find`, `git` | butun repozitoriy (2 436 fayl) |
| JS sintaksisi, JSON, mavjud testlar, ichki havolalar | `node --check`, `node --test`, `tests/check_local_links.py` | barcha `js/*.js`, `app.js`; 3 667 ichki havola |
| Sahifalarni render qilish, JS xatolari, gorizontal sig‘ish, `lang` atributi | Playwright + Chromium | 41 HTML sahifa × 4 rejim: UZ 1440 px, UZ 320 px, RU 390 px, EN 390 px |
| Accessibility | axe-core 4 (WCAG 2.0/2.1/2.2 A–AA qoidalari) | 41 sahifa, UZ 1440 px |
| Tarjima qamrovi (render qilingan mazmun bo‘yicha) | `tools/i18n_coverage.cjs` (yangi) | 40 ta to‘liq lug‘atli sahifa, 6 278 tarjima birligi |
| UZ audio qamrovi | `window.YAF_TTS.items()` ↔ `audio/uz/manifest.json` | 33 sahifa (15 ma’ruza, 15 lab, 3 astronomiya), 2 237 o‘qiladigan fragment |
| Formula ovozlashtirish | `tests/formula-narration.test.cjs` (yangi) + sahifalardagi barcha KaTeX formulalar | 7 test guruhi; saytdagi noma’lum TeX buyruqlari ro‘yxati |

**NOT TESTED:** real Safari/iOS/Android qurilmalari, Firefox, Edge; Lighthouse va real foydalanuvchi Core Web Vitals (real ma’lumot yo‘q); `tools/voice_check.py` (Python Playwright o‘rnatilmagan muhit); simulyatsiyalarning sonli aniqligi; ekran o‘quvchi (NVDA/VoiceOver) bilan qo‘lda sinov; tashqi havolalar va DOI’larning ishlashi.

Eslatma: test muhitida `cdn.jsdelivr.net` yopiq bo‘lgani uchun KaTeX aynan shu versiyaning (`katex@0.16.8`) npm nusxasidan berildi — natija saytdagidek.

## 2. Inventarizatsiya

- **O‘quv sahifalari:** `index.html`, `annotatsiya.html`, `lecture1–15.html`, `lab1–15.html`, `astro1–3.html`, `mustaqil.html` (15 mavzu), `glossariy.html`, `si-vositalari.html`, `sims/` (3 simulyator). Hammasi mavjud.
- **Metodik yo‘riqnomalar:** `yoriqnomalar/MT-01…MT-15.md` — 15 ta, hammasi mavjud.
- **JS:** 43 fayl (`js/sim-*.js` 34 ta simulyator moduli, `physics-engine.js`, i18n, YAF Voice), `js/vendor/three.module.min.js`.
- **i18n:** `locales/{uz,ru,en}.json` (umumiy interfeys, har biri 20 bo‘lim), `locales/content/*.json` (manba), `locales/pages/{ru,en}/*.js` (40 sahifa), `assets/i18n/{ru,en}/` (diagrammalar).
- **Audio:** `audio/uz/` — 1 924 MP3, 156 MB; `audio/ru`, `audio/en` **yo‘q**.
- **CI:** `ilimziyo-public-ci.yml` (faqat o‘qish ruxsati), `ovoz.yml` (UZ MP3 generatsiyasi, `contents: write`, `pages: write`).
- **Boshqa:** `CNAME` (ilimziyo.uz — o‘zgartirilmadi), `sitemap.xml`, `robots.txt`, `telegram_bot/`, eski bir martalik `update_ui.py`.

## 3. Umumiy holat (15 yo‘nalish)

| # | Yo‘nalish | Holat | Asos |
|---|---|---|---|
| 1 | Ilmiy mazmun | NEEDS HUMAN REVIEW | Avtomatik tekshirib bo‘lmaydi |
| 2 | Pedagogik metodika | FAIL | 25 bandlik ma’ruza strukturasining bir qismi yo‘q (4-bo‘lim) |
| 3 | Akademik matn sifati | NEEDS HUMAN REVIEW | — |
| 4 | Formulalar | FAIL → tuzatildi / NEEDS HUMAN REVIEW (ilmiy) | 1 ta formula render bo‘lmasdi (F22, tuzatildi); mazmun tekshirilmagan |
| 5 | Grafik va diagrammalar | NEEDS HUMAN REVIEW | Barcha `<img>`da `alt` bor |
| 6 | Animatsiyalar | NOT TESTED | — |
| 7 | Simulyatsiyalar | NOT TESTED | 68 canvas; aniqlik testlari yo‘q |
| 8 | Interaktiv topshiriqlar | NOT TESTED | — |
| 9 | UI/UX dizayn | NEEDS HUMAN REVIEW | Ma’ruza/lab dizayni bir xillashtirilgan (23-noyabr) |
| 10 | Mobil moslashuvchanlik | FAIL | 320 px’da 15 ga yaqin sahifada mazmun kesiladi (F13) |
| 11 | UZ/RU/EN tarjimalar | PASS (2-modul) | Audit paytida RU 74,3 %, EN 74,0 % (F1); aniq o‘lchovda 87,6 % (tabiiy bir xil yozuvlar hisobga olingach). 2-moduldan keyin RU 99,9 %, EN 99,9 % |
| 12 | UZ/RU/EN audio | FAIL | UZ 100 % (o‘qiladigan qismlar), RU/EN tayyor audio 0 % (F7) |
| 13 | Inklyuzivlik | FAIL → qisman tuzatildi | axe: label, kontrast (F9–F12) |
| 14 | Ishlash tezligi | NOT TESTED | Lighthouse ishlatilmadi; statik belgilar F19 |
| 15 | Kod sifati va xavfsizlik | PASS (JS xatosi 0) / FAIL → tuzatildi (SRI) | F14 |

Brauzerda 41 sahifaning 4 rejimida JS xatosi (`pageerror`, `console.error`) faqat bitta qayd etildi: 15-ma’ruzadagi KaTeX formulasi (F22, tuzatildi). `<html lang>` barcha sahifalarda tanlangan tilga mos (uz/ru/en).

## 4. Topilmalar

Jiddiylik: **CRITICAL** — foydalanuvchi materialdan foydalana olmaydi; **HIGH** — asosiy funksiya noto‘g‘ri; **MEDIUM** — sezilarli kamchilik; **LOW** — kosmetik/texnik qarz.

| ID | Jiddiylik | Fayl / joy | Muammo | Yechim | Holat |
|---|---|---|---|---|---|
| F1 | HIGH | 37 sahifa, `locales/pages/{ru,en}/*.js` | RU/EN rejimida 6 278 birlikdan 1 611 (RU) va 1 635 (EN) tasi o‘zbekcha qoladi. Sabab: 23-noyabrdagi yangi dizayn bloklarning HTML’ini o‘zgartirdi, lug‘at kalitlari (xesh) mos kelmay qoldi. Eng ko‘p: glossariy 139*, lecture11 86, lecture12 82, lecture14 70, lecture3 70, lecture13 69. *Glossariydagi inglizcha atamalar ustuni EN’da o‘zgarmasligi tabiiy — qisman soxta signal. | `locales/content/<sahifa>.json` ga tarjimalar qo‘shib `tools/i18n_pages.py` bilan qayta yig‘ish; qamrovni `tools/i18n_coverage.cjs` bilan o‘lchash | **Bajarildi (2-modul):** 420 birlik tarjima qilindi, qamrov 99,9 % |
| F2 | HIGH | `js/yaf-voice.js` (LANG) | Til aniqlashda eski Google Translate `googtrans` cookie’si sayt tanlovidan ustun edi — ilgari tarjimon ishlatgan foydalanuvchiga boshqa tilda o‘qilardi | Cookie o‘qilmaydi; til faqat i18n tanlovidan (`<html lang>`) | ✅ Tuzatildi |
| F3 | HIGH | `js/yaf-voice.js` (`pickVoice`) | O‘zbekcha ovoz bo‘lmasa yashirin ravishda turkcha ovoz ishlatilardi | Boshqa tildagi ovozga o‘tish olib tashlandi; tanlangan tilda aniq xabar chiqadi, matn sahifada qoladi | ✅ Tuzatildi |
| F4 | MEDIUM | `js/yaf-voice.js` (panel) | Ovoz paneli tugmalari, `aria-label`lar va xabarlar RU/EN sahifada ham o‘zbekcha | Panel matnlari uch tilda | ✅ Tuzatildi |
| F5 | MEDIUM | `js/yaf-voice.js` | Tinglash tezligini tanlash yo‘q | 0.75×, 1×, 1.25×, 1.5×, 2× — MP3 (`playbackRate`, ohang saqlanadi) va brauzer ovozida; tanlov qurilmada saqlanadi | ✅ Tuzatildi |
| F6 | MEDIUM | `js/yaf-voice.js` (`tex2words`) | Saytdagi formulalarda uchragan 21 ta TeX buyrug‘i (`\implies`, `\mathcal`, `\in`, `\perp`, `\max` …) va `\vec`, `\hat`, `\sin`, matritsalar xom nomi bilan o‘qilardi; integral/yig‘indi chegaralari “daraja” sifatida o‘qilardi | Lug‘at kengaytirildi (uz/ru/en), chegaralar “0 dan T gacha integral”, noma’lum buyruqlar `YAF_TTS.unknown`da qayd etiladi; 7 test | ✅ Tuzatildi. 2 237 UZ fragmentdan 135 tasining matni o‘zgardi → merge’dan keyin `ovoz.yml` faqat shularni qayta yaratadi |
| F7 | HIGH | `audio/` | RU va EN uchun tayyor neyron audio yo‘q — faqat qurilmadagi brauzer ovozi (ko‘p qurilmada umuman yo‘q). UZ audio 156 MB; RU+EN qo‘shilsa taxminan +300 MB | Muallif RU/EN MP3 ni tasdiqladi: `yaf-voice.js` `audio/<til>/` dan o‘qiydi, `ovoz.yml` uch tilda yaratadi | ✅ Kod tayyor; MP3 merge’dan keyin yaratiladi |
| F8 | MEDIUM | `mustaqil.html`, `glossariy.html`, `annotatsiya.html`, `si-vositalari.html`, `index.html`, `sims/*`, `yoriqnomalar/*.md` | Ovozli o‘qish yo‘q | YAF Voice’ni ulash (UZ MP3 avtomatik yaratiladi) | Keyingi modul |
| F9 | CRITICAL | 31 sahifa | axe `label`: 117 ta slayder/maydon nomsiz (ekran o‘quvchi “slider” deb o‘qiydi xolos) | 94 ta `<label>` boshqaruv elementi bilan `for` orqali bog‘landi. axe qayta o‘lchovi: `label` 117 → 88, `select-name` 55 → 47; jami buzilishlar 532 → 494 | **Bajarildi (3-modul):** qolgan 88 ta — `js/a11y.js` ko‘rinib turgan matnga `aria-labelledby` bilan bog‘laydi; axe 0 |
| F10 | CRITICAL | 14 sahifa | axe `select-name`: 47 ta `select` nomsiz (masalan `lab2.html` rubrikasi) | Nom berish uchun RU/EN lug‘atiga ham yozuv kerak — tarjima moduli bilan birga | **Bajarildi (3-modul):** `js/a11y.js` (rubrika qatori nomi bilan); axe 0 |
| F11 | SERIOUS | 29 sahifa | axe `color-contrast`: 343 element 4.5:1 dan past (badge’lar, izohlar) | Ranglar palitrasini dizayn tizimida to‘g‘rilash | **Bajarildi (3-modul):** `--text-muted`, `--accent-amber`, `--accent-rose` to‘qlashtirildi + `js/a11y.js` qolgan inline ranglarni 4.5:1 gacha moslaydi; axe 0 (kun va tun rejimi) |
| F12 | MEDIUM | 68 canvas | Simulyator canvas’larida matnli tavsif yo‘q | `role="img"` + tavsif yoki yonida matnli natija | Keyingi modul |
| F13 | HIGH | 320 px: lab4 (430 px), lecture8 (384), lecture15 (359), lecture5 (264), lecture4 (136), lab5 (149), lab6 (77), lab2 (108), lecture12 (102), lab7 (97), lecture10 (64), lecture6 (26), lecture3 (15), lecture9 (6), index (2) | Mazmun ekrandan kengroq; `body{overflow-x:hidden}` sababli gorizontal skroll yo‘q, mazmun **kesiladi** (asosan inline formulalar va keng bloklar) | Inline formulalar uchun o‘ralish/skroll, keng konteynerlarni `max-width:100%` | **Bajarildi (3-modul):** `css/i18n.css` dagi ≤480 px qoidalari; 41 sahifadan faqat lecture4’dagi bitta inline formula 3 px chiqadi |
| F14 | HIGH | 33 sahifa, KaTeX CDN | Tashqi skript/CSS SRI’siz — CDN buzilsa saytga begona kod kiradi | `integrity="sha384-…"` + `crossorigin="anonymous"` | ✅ Tuzatildi |
| F15 | MEDIUM | `css/*` | `prefers-reduced-motion` faqat `styles.css`da (bosh sahifa) | Barcha sahifalarga ulangan `css/i18n.css`ga umumiy qoida; o‘qishda avto-skroll ham hisobga oladi | ✅ Tuzatildi |
| F16 | MEDIUM | barcha sahifa | “Asosiy mazmunga o‘tish” (skip link) yo‘q | Header shabloniga qo‘shish | Keyingi modul |
| F17 | LOW | `lecture15.html:805` | PhET iframe’da `title` yo‘q (axe `frame-title`) | `title` qo‘shildi | ✅ Tuzatildi |
| F18 | MEDIUM | `lecture1.html`, `lecture2.html` (`.toc-expand`); 6 sahifa | axe `target-size` (2), `scrollable-region-focusable` (14) | Tugma o‘lchami ≥ 24 px, skroll bloklariga `tabindex="0"` | **Bajarildi (3-modul):** `.toc-expand` 24×24 px; scroll hududlariga `tabindex="0"` (`js/a11y.js`); axe 0 |
| F19 | MEDIUM | `assets/*.png`, sahifalar | 37 ta `<img>`dan 6 tasida `loading="lazy"`; PNG diagrammalar 540 KB gacha (jami 5,4 MB) | WebP/optimallashtirish, lazy loading | Keyingi modul |
| F20 | NEEDS HUMAN REVIEW | `lab2.html`, `js/sim-lab2-pipeline.js:414` | Ballik rubrika (`rubric-select`, “A’lo (15 ball)”) ball hisoblaydi — “baholash faqat HEMIS’da” tamoyiliga mosligini muallif aniqlashi kerak | O‘zgartirilmadi | Savol |
| F22 | HIGH | `lecture15.html:820` | Bog‘lanish energiyasi formulasi KaTeX’da xato bilan (bazasiz `^{235}` `\quad`dan keyin) — sahifada xom TeX ko‘rinardi | `{}^{235}_{92}\text{U}` | ✅ Tuzatildi |
| F21 | LOW | ildiz papka | `update_ui.py` — bir martalik eski skript; 12 ta eski branch | Muallif bilan kelishib tozalash | — |

## 5. Pedagogik struktura (25 bandlik andoza bo‘yicha)

Sahifa matnidan kalit iboralar qidirildi (taxminiy, NEEDS HUMAN REVIEW):

| Band | Ma’ruzalar (15) | Laboratoriyalar (15) |
|---|---|---|
| Diagnostik savollar | 15/15 | 15/15 |
| Ma’ruza xulosasi | 9/15 | 13/15 |
| Glossariy havolasi | 15/15 | 15/15 |
| Adabiyotlar bo‘limi | 15/15 | 15/15 |
| DOI’li manbalar | 7/15 (1–7, 9-ma’ruzalarda 0) | 6/15 (7–15-lab’larda 0) |
| Blum taksonomiyasi topshiriqlari | 10/15 | 3/15 |
| Muammoli vaziyat (Hook) | 0/15 → 15/15 (4-modul) | — |
| Tipik noto‘g‘ri tushunchalar | 2/15 → 15/15 (4-modul) | 0/15 |
| Ishlangan misollar | 0/15 → 15/15 (4-modul) | — |
| Zarur boshlang‘ich bilimlar | 2/15 → 15/15 (4-modul) | 2/15 |
| Gipoteza | — | 2/15 → 15/15 (4-modul) |
| CSV yuklab olish | — | 0/15 |

Bu bandlarni qo‘shish yangi ilmiy-metodik matn yozishni talab qiladi va mavzu muallifi bilan kelishilishi kerak. Mavjud bo‘lmagan manba, DOI yoki natija o‘ylab topilmaydi.

## 6. Ovoz tizimi — qamrov

| Til | Tayyor neyron audio | Brauzer ovozi | Holat |
|---|---|---|---|
| UZ | 2 237 / 2 237 o‘qiladigan fragment (33 sahifa) — bu PR’dan keyin 2 102 / 2 237, qolgan 135 tasi merge’dan so‘ng avtomatik yaratiladi | qurilmada bo‘lsa | PASS (o‘qiladigan sahifalar) |
| RU | 0 | qurilmada bo‘lsa | FAIL |
| EN | 0 | qurilmada bo‘lsa | FAIL |

Test javoblari oshkor qilinmaydi: `.quiz` bloklari o‘qishdan chiqarilgan (`CFG.skip`).

## 7. Inson ekspertizasi talab qilinadigan joylar

- Barcha formulalarning ilmiy to‘g‘riligi, belgilar va SI birliklari.
- RU/EN akademik tarjima sifati (ayniqsa yangi tarjima qilinadigan ~1 600 birlik).
- UZ/RU/EN ovozdagi ilmiy atamalar talaffuzi.
- Simulyatsiyalarning fizik modeli va parametrlar chegaralari.
- Pedagogik struktura uchun yangi bo‘limlar mazmuni.
