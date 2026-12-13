# CHANGELOG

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
