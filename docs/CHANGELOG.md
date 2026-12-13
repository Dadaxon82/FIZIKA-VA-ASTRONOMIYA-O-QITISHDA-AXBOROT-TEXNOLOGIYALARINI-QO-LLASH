# CHANGELOG

## ILIMZIYO 3.0 — `development/ilimziyo-3-pedagogy`

### 4-modul: Pedagogik bo‘limlar (2026-12-13)
- 15 ma’ruzaning 1-bo‘limiga «🎓 Pedagogik tayanch»: muammoli vaziyat (hook), zarur boshlang‘ich bilimlar (oldingi ma’ruzalarga havola bilan), 2 ta tipik noto‘g‘ri tushuncha va to‘g‘risi, qadamma-qadam ishlangan misol.
- 15 laboratoriyaning 1-bo‘limiga «🧪 Tajriba metodikasi»: gipoteza, natijalar jadvali shabloni, xatolik manbalari va nisbiy xatolik formulasi.
- Barcha yangi matnlar UZ/RU/EN; ovoz (MP3) merge’dan keyin avtomatik yaratiladi.
- `js/i18n-content.js` + `js/a11y.js`: kontrast tuzatilgan elementlarda tarjima kaliti asl `style` bo‘yicha hisoblanadi (keyin qo‘shilgan matnlar ham tarjima qilinadi).
- `lecture8.html`: 1-bo‘limdagi yopilmagan `.grid-3` yopildi.

## ILIMZIYO 3.0 — `development/ilimziyo-3-a11y`

### 3-modul: Accessibility (2026-12-13)
- `js/a11y.js` (yangi, barcha 41 sahifada): nomsiz slayder/`select`/maydonlarni ko‘rinib turgan matnga `aria-labelledby` bilan bog‘laydi; scroll bo‘ladigan formulalar va kod bloklarini klaviaturadan fokuslanadigan qiladi; past kontrastli matn rangini o‘sha tusda 4.5:1 gacha moslaydi (JS keyin o‘zgartirgan ranglar va tun rejimi ham hisobga olinadi).
- `css/main.css`: `--text-muted` #5B6478, `--accent-amber` #8A5306, `--accent-rose` #BE123C.
- `css/i18n.css`: ≤480 px ekranlar uchun formulalar, inline gridlar, tugma/label qatorlari, sarlavha.
- `css/lecture-redesign.css`: mundarija tugmasi 24×24 px.
- axe-core (WCAG 2.2 AA): 495 → 0 (kun va tun rejimi). `tests/a11y-contrast.test.cjs` (4 test).

## ILIMZIYO 3.0 — `development/ilimziyo-3-translations`

### 2-modul: RU/EN tarjimalar (2026-12-13)
- 420 ta tarjimasiz matn birligi (ma’ruza rejalari, bo‘lim sarlavhalari, simulyator narratsiyalari, laboratoriya kartalari, birliklar) rus va ingliz tiliga tarjima qilindi: `locales/content/*.json`, `locales/pages/{ru,en}/*.js`.
- Qamrov: RU 99,9 %, EN 99,9 % (6 277 birlik). Qolgan 7 ta — simulyatorlarning jonli ko‘rsatkichlari.
- `tools/i18n_coverage.cjs`: `FULL=1` bilan tarjimasiz birliklarning to‘liq matni chiqadi; asl matni bilan bir xil bo‘lishi kerak bo‘lgan yozuvlar endi yetishmayotgan deb sanalmaydi.
- Tarjimalar inson tomonidan ko‘rib chiqilishi kerak.

## ILIMZIYO 3.0 — `development/ilimziyo-3-international`

### 1-to‘plam (2026-12-12)

**Audit**
- `docs/FULL_AUDIT_REPORT.md` — 41 sahifa bo‘yicha brauzer, axe-core, tarjima va ovoz qamrovi tekshiruvlari, 22 topilma.
- `docs/PAGE_QUALITY_MATRIX.csv` — har bir sahifa uchun 20 ustunli sifat matritsasi.
- `docs/TRANSLATION_COVERAGE.json` va `tools/i18n_coverage.cjs` — render qilingan mazmun bo‘yicha RU/EN tarjima qamrovi.

**Ovoz (YAF Voice)**
- Ovoz tili faqat sayt tanlovidan olinadi (eski `googtrans` cookie endi aralashmaydi).
- Boshqa tildagi ovozga yashirin o‘tish olib tashlandi; ovoz bo‘lmasa tanlangan tilda xabar.
- Tinglash tezligi 0.75×–2×, qurilmada saqlanadi.
- Panel, `aria-label` va xabarlar UZ/RU/EN.
- Til almashganda o‘qish to‘xtaydi.

**Formulalarni ovozlashtirish**
- Integral/yig‘indi chegaralari, vektor, aksentlar, matritsalar, trigonometrik funksiyalar va 30+ buyruq uch tilda.
- Noma’lum TeX buyruqlari `window.YAF_TTS.unknown`da qayd etiladi.
- `tests/formula-narration.test.cjs`.

**Accessibility va xavfsizlik**
- 94 ta `<label>` boshqaruv elementlari bilan bog‘landi.
- Barcha sahifalar uchun `prefers-reduced-motion`.
- 15-ma’ruza PhET iframe’iga `title`.
- KaTeX CDN fayllariga SRI (`integrity`, `crossorigin`) — 33 sahifa.

**Ilmiy formulalar**
- 15-ma’ruza: bog‘lanish energiyasi formulasi KaTeX’da render bo‘lmay, xom TeX ko‘rinardi — tuzatildi.
