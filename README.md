# ILIMZIYO 3.0 — Ochiq elektron darslik

[![DOI](https://zenodo.org/badge/1376269311.svg)](https://zenodo.org/badge/latestdoi/1376269311)

Fizika va astronomiya o‘qitishda axborot texnologiyalarini qo‘llash fanining ochiq elektron darsligi.

Tarkib: 15 ta ma’ruza, 15 ta laboratoriya, 15 ta mustaqil ta’lim mavzusi (har biri 4 soat, jami 60 soat) va alohida 15 ta metodik yo‘riqnoma. Astronomiya, interaktiv simulyator va lug‘at materiallari saqlangan.

Muhim: ILIMZIYO o‘quv materiali, baholash tizimi emas. Rasmiy topshiriqlar, joriy, oraliq va yakuniy nazorat hamda baholash HEMIS platformasida amalga oshiriladi. Saytda foydalanuvchi ro‘yxati, talaba kabineti, rasmiy baho yoki fayl yuborish yo‘q.

Tekshiruv: node --check app.js; node --check js/mustaqil-public.js; node --test tests/public-site.test.cjs; node --test tests/yozma-ish.test.cjs; python3 tests/check_local_links.py.

Sayt statik GitHub Pages asosida bepul ishlaydi, CNAME (ilimziyo.uz) o‘zgartirilmagan. Metodik namunalar yangi majburiy baholash mezonlari emas.

Brauzerda avval 1440px va 390px ekranlar uchun bosh sahifa, simulyator, qidiruv va navigatsiya smoke-testdan o‘tgan. Barcha fizik modellarning ilmiy ekspertizasi va tashqi CDN resurslarini doimiy ishlashi alohida baholanishi lozim.

## Yakuniy yozma ish (mashq rejimi)

`yakuniy-yozma-ish.html` — yakuniy nazoratning 30 ta umumiy varianti (har birida 3 ta savol va 2 ta keys, har biri 20 ball) bo‘yicha yozma javob yozish sahifasi. Variantlar: `js/yozma-ish-variantlar.js`. Javoblar faqat foydalanuvchi brauzerida saqlanadi, hech qayerga yuborilmaydi va ball qo‘yilmaydi; natija sahifasi qo‘lda tuzilgan namuna. Repozitoriy ochiq bo‘lgani uchun kutilgan javoblar, rubrika va talaba ma’lumotlari bu yerga joylanmaydi. Kod: `js/yozma-ish.js`, `css/yozma-ish.css`.

## Ovozli o‘qish (YAF Voice)

Har bir ma’ruza, laboratoriya va astronomiya sahifasi sarlavhasida "Tinglash" tugmasi bor: sahifani xatboshma-xatboshi ovoz bilan o‘qiydi (pauza/davom, oldingi/keyingi, istalgan xatboshidan boshlash, Esc — to‘xtatish). Formulalar KaTeX annotatsiyasidan so‘zga aylantirilib o‘qiladi. Har bir til uchun oldindan tayyorlangan MP3 fayllar (`audio/uz/`, `audio/ru/`, `audio/en/`) ishlatiladi; ular `.github/workflows/ovoz.yml` orqali GitHub Actions’da `edge-tts` yordamida avtomatik yaratiladi (API kalit kerak emas; ovozlar: uz-UZ-SardorNeural, ru-RU-DmitryNeural, en-US-GuyNeural — qo‘lda ishga tushirishda boshqasini tanlash mumkin). RU/EN sahifadagi hali tarjima qilinmagan bloklar ovozlashtirilmaydi. MP3 tayyor bo‘lmagan blok tanlangan tildagi brauzer ovozi bilan o‘qiladi; u ham bo‘lmasa, boshqa tildagi ovoz ishlatilmaydi — xabar chiqadi. Tinglash tezligi: 0.75×–2×. Kod: `js/yaf-voice.js`, `css/yaf-voice.css`; tekshiruv: `python3 tools/voice_check.py .`.
