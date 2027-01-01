/**
 * YOZMA-ISH-VARIANTLAR.JS — yakuniy nazoratning 30 ta umumiy varianti (egasi ruxsati bilan ochiq).
 * Har variant: 3 ta savol, keyin 2 ta keys; har biri [ma'ruza raqami, matn].
 * Kutilgan javob va baholash rubrikasi bu yerga YOZILMAYDI (repozitoriy ochiq).
 */
(function (root) {
  'use strict';
  const LIST = [
    /* 1 */ [
      [4, "Differensial tenglamalarni sonli diskretlash nazariyasini va vaqt qadami (Δt) tanlashning natijaga ta’sirini izohlang."],
      [8, "AI bilan juftlikda dasturlash (Pair-Programming) metodikasining bosqichlari va o‘qituvchi/talaba rollarini bayon qiling."],
      [9, "Prompt-muhandislik tushunchasini va uning fizika bo‘yicha kod generatsiyasidagi ahamiyatini tushuntiring."],
      [12, "PhET va Vascak.cz dagi mexanika simulyatsiyalarini teskari muhandislik matritsasi asosida tahlil qiling."],
      [14, "PhET va Vascak.cz dagi elektromagnit modellarni teskari muhandislik matritsasi asosida tahlil qiling."]
    ],
    /* 2 */ [
      [7, "requestAnimationFrame funksiyasining setInterval ga nisbatan afzalliklarini fizik animatsiya misolida asoslang."],
      [10, "V-sync, sub-stepping va kadr chastotasi tushunchalarining simulyatsiya aniqligiga ta’sirini tushuntiring."],
      [3, "Fizika ta’limida qo‘llaniladigan zamonaviy sun’iy intellekt vositalarini vazifasiga ko‘ra tasniflang va har bir guruhga misol keltiring."],
      [15, "Zanjir yadro reaksiyasining sodda kompyuter modelini va ko‘payish koeffitsientining rolini tushuntiring."],
      [11, "To‘rt haftalik masofaviy fizika kursini loyihalashtirish bosqichlari va kontent tuzilishini bayon qiling."]
    ],
    /* 3 */ [
      [5, "Modellashtirishning ilmiy bilishning universal metodi sifatidagi o‘rnini fizika tarixi misollari bilan asoslang."],
      [7, "Fizik animatsiya arxitekturasining asosiy qatlamlarini (holat, fizika yangilanishi, render, foydalanuvchi boshqaruvi) tavsiflang."],
      [3, "Pullik AI vositalarining bepul muqobillarini tanlash mezonlarini va ularning ta’lim muassasasi uchun ahamiyatini asoslang."],
      [15, "Radioaktiv yemirilish qonunining matematik modelini va uni stoxastik (Monte-Karlo) usulda simulyatsiya qilishni tushuntiring."],
      [13, "PhET “Gas Properties” va Vascak.cz termodinamika simulyatsiyalarini teskari muhandislik asosida tahlil qiling."]
    ],
    /* 4 */ [
      [8, "2D vektor arifmetikasining (qo‘shish, ayirish, skalyar ko‘paytma, normallash) fizika dvigatelidagi vazifalarini tushuntiring."],
      [1, "Fanning didaktik maqsadi va yakuniy mahorat mezonlarini sanab bering hamda ularning bo‘lajak fizika o‘qituvchisi kasbiy kompetensiyasidagi o‘rnini asoslang."],
      [12, "Klassik mexanika jarayonlarini kompyuterda modellashtirishning asosiy bosqichlarini Nyuton qonunlari misolida tushuntiring."],
      [6, "Erkin jism diagrammasi (EJD) tushunchasini va uni to‘g‘ri tuzish qoidalarini misol bilan bayon qiling."],
      [15, "Yarim yemirilish davrini simulyatsiya natijalari asosida aniqlash metodikasini bayon qiling."]
    ],
    /* 5 */ [
      [2, "Fizik modellashtirishning umumiy metodologik zanjiri (hodisa → idealizatsiya → matematik model → algoritm → kod → tekshiruv) bosqichlarini tushuntiring."],
      [4, "Hisoblash xatoligining turlari (yaxlitlash, kesish, global xatolik) va xatolik normasini hisoblash usullarini tushuntiring."],
      [10, "Fizik va astronomik ma’lumotlarni vizuallashtirishning didaktik ahamiyati va asosiy turlarini (grafik, diagramma, interaktiv sahna) tushuntiring."],
      [5, "PhET Interactive Simulations loyihasining didaktik tamoyillarini va uni teskari muhandislik asosida tahlil qilish tartibini yoriting."],
      [13, "Gaz molekulalarining stoxastik harakati simulyatsiyasi algoritmini (tasodifiy tezliklar, devor bilan to‘qnashuv) bayon qiling."]
    ],
    /* 6 */ [
      [11, "Masofaviy ta’lim platformalari (LMS) arxitekturasini va fizika kursi uchun asosiy talablarni tushuntiring."],
      [5, "Fizik modellashtirish zanjirining bilish jarayonidagi gnoseologik ahamiyatini tushuntiring."],
      [7, "HTML5 Canvas elementining tuzilishi va 2D chizish kontekstining (getContext('2d')) asosiy metodlarini tushuntiring."],
      [2, "Teskari muhandislik (Reverse Engineering) tushunchasini PhET va Vascak.cz simulyatsiyalari misolida izohlang."],
      [4, "Koshi masalasi tushunchasini bering va uni WolframAlpha yordamida yechish hamda analitik yechim bilan solishtirish tartibini ko‘rsating."]
    ],
    /* 7 */ [
      [12, "Mexanika masalalarida qo‘llaniladigan sonli integratorlarni (Eyler, yarim-oshkor Eyler, Verlet, RK4) qiyosiy tahlil qiling."],
      [1, "Semestrning 5 bosqichli yo‘l xaritasini (nazariya va ssenariy, namunani tahlil, AI bilan kodlash, ovoz, Capstone) ketma-ketlikda tavsiflang."],
      [5, "Teskari muhandislikning 5 bosqichli ilmiy-metodologik algoritmini bayon qiling."],
      [6, "Claude (Vision) yordamida qo‘lda chizilgan erkin jism diagrammasini optik dekonstruksiya qilish imkoniyatlarini yoriting."],
      [8, "Ikki diskning elastik to‘qnashuvida impuls va kinetik energiya saqlanishiga asoslangan tezliklarni hisoblash formulalarini keltiring."]
    ],
    /* 8 */ [
      [2, "Fizik jarayonlarni tavsiflashda oddiy differensial tenglamalar apparatining o‘rnini misollar bilan ko‘rsating."],
      [13, "Termodinamik jarayonlarni modellashtirishda makroskopik va mikroskopik (molekulyar-kinetik) yondashuvlarning farqini tushuntiring."],
      [3, "AI-pipeline tushunchasini izohlang: ssenariy, kod, vizual, ovoz va nazorat bosqichlarida qaysi vositalar qo‘llanadi?"],
      [14, "Nuqtaviy zaryadlar tizimining elektr maydon kuch chiziqlarini Canvas da vizuallashtirish algoritmini bayon qiling."],
      [9, "2D snaryad harakati misolida turli promptlash strategiyalari natijalarini taqqoslash eksperimentini tavsiflang."]
    ],
    /* 9 */ [
      [1, "An’anaviy va AI-native fizik modellashtirish paradigmalarini o‘qituvchi roli, talaba faolligi va natija turi bo‘yicha qiyosiy tahlil qiling."],
      [4, "Kompyuter modeliga qo‘yiladigan asosiy talablarni (adekvatlik, aniqlik, barqarorlik, samaradorlik) tushuntiring."],
      [14, "Elektrodinamika hodisalarini kompyuterda modellashtirishning o‘ziga xos qiyinchiliklarini (maydonlar, singulyarlik, masshtab) tushuntiring."],
      [10, "Fizik koordinatalarni ekran koordinatalariga o‘tkazish (World to Screen) transformatsiyasini formulalar bilan izohlang."],
      [2, "4 qatlamli dekonstruksiya matritsasi yordamida tayyor simulyatsiyani tahlil qilish tartibini bayon qiling."]
    ],
    /* 10 */ [
      [11, "Moodle, Google Classroom va boshqa LMS larni STEM/fizika mezonlari bo‘yicha qiyosiy tahlil qiling."],
      [9, "Zero-shot, few-shot va chain-of-thought promptlash strategiyalarini qiyosiy tahlil qiling."],
      [6, "Raqamli texnologiyalar yordamida fizik model shakllantirishning texnologik konveyerini (tasvir → vektorlar → tenglamalar → algoritm → kod) tushuntiring."],
      [1, "Gemini va ChatGPT yordamida 4 bosqichli fizika darsi ssenariysini tuzish texnologiyasini aniq mavzu misolida yoritib bering."],
      [3, "Google Antigravity muhitida 15 ta laboratoriya bosqichi uchun loyiha jurnali (Project Log) yuritish tartibini tavsiflang."]
    ],
    /* 11 */ [
      [5, "Vascak.cz fizik simulyatsiyalari bazasining tuzilishi va dars jarayonida qo‘llash imkoniyatlarini tahlil qiling."],
      [15, "Capstone (yakuniy mustaqil loyiha) metodologiyasining bosqichlarini va natijalarini tavsiflang."],
      [8, "To‘qnashuvni aniqlash (collision detection) va to‘qnashuvga javob (collision response) bosqichlari farqini tushuntiring."],
      [10, "Ochiq astronomik ma’lumotlar bazalaridan (masalan, NASA, ESA) olingan ko‘rsatkichlar asosida sayyora trayektoriyasini vizuallashtirish algoritmini tuzing."],
      [13, "ChatGPT (Code Interpreter) yordamida P–V diagrammasida izotermik, izobarik, izoxorik va adiabatik jarayonlarni qurish tartibini yoriting."]
    ],
    /* 12 */ [
      [4, "Fon Neyman usuli bilan sonli sxemaning barqarorligini tahlil qilish g‘oyasini sodda misolda tushuntiring."],
      [10, "Harakat trayektoriyasi grafiklari va audio-vizual sinxronizatsiyaning o‘quv materialini o‘zlashtirishga ta’sirini asoslang."],
      [3, "Muxlisa AI, ElevenLabs va Google TTS nutq sintezi vositalarini o‘zbek tilidagi audio-narratsiya uchun qiyosiy tahlil qiling."],
      [9, "5 elementli professional prompt arxitekturasi (rol, kontekst, vazifa, cheklovlar, chiqish formati) ni fizik simulyatsiya misolida yozib ko‘rsating."],
      [11, "Otter.ai va Claude yordamida ma’ruza konspekti va topshiriqlar xulosasini tayyorlash texnologiyasini tavsiflang."]
    ],
    /* 13 */ [
      [9, "AI generatsiya qilgan kodning fizik to‘g‘riligini tekshirish mezonlari va usullarini sanab bering."],
      [5, "Deterministik va stoxastik modellarning farqini Kepler orbitasi va gaz molekulalari harakati misolida tushuntiring."],
      [3, "Gemini va ChatGPT ni bitta pipeline ga integratsiya qilishda ularning vazifalarini taqsimlash tamoyillarini tushuntiring."],
      [2, "Havo qarshiligi (aerodinamik drag) hisobga olingan otilgan jism harakatining matematik modelini tuzing va uni RK4 bilan yechish g‘oyasini tushuntiring."],
      [12, "Prujinali mayatnik harakatining matematik modelini tuzing va uni dasturlash algoritmini bayon qiling."]
    ],
    /* 14 */ [
      [4, "Log-log konvergensiya grafigi nima va undan sonli usulning aniqlik tartibini qanday aniqlash mumkin?"],
      [1, "So‘nuvchi mayatnik simulyatorida Runge–Kutta (RK4) usuli qo‘llanishining sababini va boshqariladigan parametrlarning fizik ma’nosini izohlang."],
      [12, "Google Antigravity yordamida mexanika simulyatsiyasi ustidagi ish jarayonini monitoring qilish tartibini tushuntiring."],
      [7, "Kadr chastotasini (FPS) o‘lchash va optimallashtirish usullarini ChatGPT Code Interpreter tahlili misolida yoriting."],
      [8, "AI yordamida yozilgan fizika kodida uchraydigan tipik xatolarni va ularni debugging qilish usullarini misollar bilan ko‘rsating."]
    ],
    /* 15 */ [
      [5, "Fizik modellarni tasniflashning uchta asosiy mezonini (tabiati, vaqtga bog‘liqligi, tasodifiylik) misollar bilan tushuntiring."],
      [2, "Eyler va RK4 sonli integratorlarining aniqligi va xatolik tartibini qiyosiy tahlil qiling."],
      [8, "Noelastik to‘qnashuvda tiklanish koeffitsientining fizik ma’nosi va uning kodga kiritilishini izohlang."],
      [14, "Magnit maydondagi zaryadli zarra harakatini (Lorens kuchi) modellashtirish va trayektoriya turini tahlil qilish tartibini tushuntiring."],
      [15, "PhET va Vascak.cz dagi yadro fizikasi simulyatsiyalarini teskari muhandislik asosida tahlil qiling."]
    ],
    /* 16 */ [
      [11, "Zimmerman (2002) o‘z-o‘zini boshqaruvchi ta’lim modelining 3 fazali siklini masofaviy fizika kursi misolida tushuntiring."],
      [6, "Fizik model algoritmini blok-sxema va psevdokod ko‘rinishida ifodalashning didaktik ahamiyatini asoslang."],
      [7, "Glenn Fiedler “Fix Your Timestep” akkumulyator usulining mohiyatini va fizik barqarorlikka ta’sirini izohlang."],
      [12, "Gorizontga burchak ostida otilgan jism harakatini havo qarshiligi bilan va qarshiliksiz modellashtirish natijalarini taqqoslang."],
      [4, "ChatGPT (Code Interpreter) yordamida xatolik grafiklarini qurish va tahlil qilish ketma-ketligini bayon qiling."]
    ],
    /* 17 */ [
      [14, "Elektr zanjirlarini (Om va Kirxgof qonunlari) animatsiya qilish yondashuvlarini bayon qiling."],
      [7, "Retina/high-DPI ekranlar uchun Canvas masshtablash (devicePixelRatio) zaruriyatini va uni amalga oshirish tartibini tushuntiring."],
      [3, "Otter.ai yordamida dars qaydlari va transkripsiya tayyorlashning o‘quv jarayonidagi imkoniyatlarini yoriting."],
      [8, "Fizika dvigatelida kuchlar (og‘irlik, ishqalanish, prujina kuchi) yig‘indisidan tezlanish va yangi holatni hisoblash algoritmini tuzing."],
      [6, "AI tomonidan yaratilgan fizik tasvir yoki diagrammadagi mantiqiy xatolarni Claude/Gemini yordamida tekshirish usullarini tushuntiring."]
    ],
    /* 18 */ [
      [10, "Google Antigravity da AST linter qoidalari va self-healing sikli qanday ishlashini bayon qiling."],
      [2, "Jismlar to‘qnashuvini modellashtirishda impuls saqlanishi va tiklanish koeffitsienti (restitution) qanday hisobga olinishini tushuntiring."],
      [6, "Midjourney/DALL‑E kabi tasvir generatorlaridan fizik diagramma yaratishda yuzaga keladigan ilmiy noaniqliklarni tahlil qiling."],
      [14, "Superpozitsiya prinsipi asosida bir necha zaryadning elektr maydon kuchlanganligi va potensialini hisoblash dasturini tavsiflang."],
      [11, "MagicSchool AI yordamida talabaning individual o‘quv trayektoriyasini yangilash tartibini yoriting."]
    ],
    /* 19 */ [
      [13, "T–S (harorat–entropiya) diagrammasining fizik ma’nosini va Karno siklini shu diagrammada tasvirlashni tushuntiring."],
      [9, "Fizikaning 5 fundamental bo‘limi uchun prompt shablonlari kutubxonasini shakllantirish tamoyillarini bayon qiling."],
      [10, "Yetakchi TTS dvigatellarini sifat, til qo‘llab-quvvatlashi va narx mezonlari bo‘yicha qiyosiy tahlil qiling."],
      [1, "MagicSchool AI orqali boshlang‘ich diagnostika o‘tkazish va talabalarni 3 klasterli adaptiv trayektoriyaga ajratish tartibini tushuntiring."],
      [15, "Claude yordamida yadro fizikasi bo‘yicha to‘liq simulyator kodini generatsiya qilish uchun professional prompt tuzing."]
    ],
    /* 20 */ [
      [1, "Midjourney va Runway kabi multimodal vositalar yordamida ilmiy vizual aktivlar yaratishning didaktik imkoniyatlari va cheklovlarini ko‘rsating."],
      [7, "Delta-time (Δt) tushunchasini va animatsiya tezligining kadr chastotasiga bog‘liq bo‘lmasligini ta’minlash usulini tushuntiring."],
      [9, "Google Antigravity AI ning agentlik kod nazorati va refinement (takomillashtirish) sikli qanday ishlashini tushuntiring."],
      [13, "Maksvell taqsimotini simulyatsiya natijalari asosida olish va tahlil qilish tartibini tushuntiring."],
      [6, "Qiya tekislikdagi jism uchun vektor kuchlar tizimi va harakat tenglamalarini tuzing, ularni WolframAlpha yordamida tekshirish tartibini ko‘rsating."]
    ],
    /* 21 */ [
      [11, "Helen Barrett (2010) ePortfolio modelining mohiyatini va uning fizika ta’limidagi qo‘llanishini tushuntiring."],
      [15, "Mustaqil loyihada AI dan foydalanishning akademik halollik qoidalari va mualliflikni hujjatlashtirish talablarini tushuntiring."],
      [13, "Termodinamika simulyatsiyasida zarralar sonining natijalar statistik ishonchliligiga ta’sirini izohlang."],
      [2, "Burchak birliklari (gradus va radian) chalkashligi kabi debugging xatolarini aniqlash uchun AI ga beriladigan teskari muhandislik promptiga misol tuzing."],
      [6, "Ishqalanish kuchi ta’siridagi jism harakatining raqamli modelini qurish uchun to‘liq algoritm (kirish, hisoblash, chiqish) tuzing."]
    ],
    /* 22 */ [
      [10, "Logarifmik masshtabdan astronomik kattaliklarni (masofa, yorqinlik, massa) vizuallashtirishda foydalanish zaruriyatini izohlang."],
      [6, "4 haftalik adaptiv modellashtirish yo‘l xaritasining tuzilishi va kognitiv klasterlarga moslashtirilishini tushuntiring."],
      [3, "Talabalar mustaqil ishining originalligini nazorat qilishda Turnitin kabi vositalarning o‘rni va AI matnlarini aniqlashning cheklovlarini muhokama qiling."],
      [5, "Taksonomik taqqoslash matritsasi yordamida ikki xil modelni solishtirish bo‘yicha talabalar uchun topshiriq ishlab chiqing."],
      [14, "Elektromagnit induksiya hodisasini interaktiv simulyatsiya yordamida o‘rgatish metodikasini tushuntiring."]
    ],
    /* 23 */ [
      [12, "Mexanika bo‘limi bo‘yicha simulyatsiyaga asoslangan topshiriqlar to‘plamini tuzish tamoyillarini tushuntiring."],
      [7, "Google Antigravity yordamida dastur arxitekturasi va resurs sarfini monitoring qilish imkoniyatlarini bayon qiling."],
      [4, "Simplektik integratorlar (masalan, Verlet yoki simplektik Eyler) nima uchun uzoq muddatli orbital va tebranma harakatlarda energiyani yaxshi saqlashini izohlang."],
      [11, "Masofaviy fizika kursida interaktiv simulyatsiyalar va virtual laboratoriyalarni LMS ga joylashtirish usullarini bayon qiling."],
      [14, "Elektrodinamika mavzusi bo‘yicha simulyatsiya va audio-narratsiyani birlashtirgan dars ishlanmasini taklif qiling."]
    ],
    /* 24 */ [
      [1, "Doppler effekti va Max konusi hamda Yung interferensiyasi simulyatorlarining fizika darsida qo‘llanish metodikasini bayon qiling."],
      [9, "Promptda o‘lchov birliklari, boshlang‘ich shartlar va sonli usulni aniq ko‘rsatishning natija sifatiga ta’sirini asoslang."],
      [14, "Muxlisa AI va ElevenLabs yordamida elektrodinamika darsi uchun audio-narratsiya tayyorlash bosqichlarini yoriting."],
      [5, "Kepler qonunlariga asoslangan deterministik orbital harakat modelining dasturiy algoritmini tavsiflang."],
      [13, "Termodinamik modellashtirish bo‘yicha uslubiy qo‘llanmaning tuzilmasini va laboratoriya topshiriqlarini taklif qiling."]
    ],
    /* 25 */ [
      [1, "5 mezonli baholash standarti va Capstone portfolioga qo‘yiladigan talablarni tavsiflab, ularning shaffof baholashdagi ahamiyatini asoslang."],
      [2, "Gravitatsion yoki Kulon modelida r → 0 da yuzaga keladigan singulyarlik muammosi va uni dasturiy yumshatish usullarini tushuntiring."],
      [12, "Algodoo dasturida Nyuton qonunlarini modellashtirish imkoniyatlari va cheklovlarini tushuntiring."],
      [13, "Ikkinchi termodinamika qonunini (entropiyaning o‘sishi) stoxastik model yordamida namoyish qilish metodikasini bayon qiling."],
      [10, "Interaktiv astronomiya simulyatori asosida o‘tkaziladigan dars ishlanmasining tuzilmasini taklif qiling."]
    ],
    /* 26 */ [
      [1, "Lorens kuchi ta’sirida zaryadli zarra harakatini modellashtirishda Boris usulining afzalliklarini tushuntiring."],
      [8, "Harakat trayektoriyasi va saqlanish qonunlari grafiklarini ChatGPT yordamida qurish va tahlil qilish tartibini tushuntiring."],
      [9, "AI “gallyutsinatsiyalari” tushunchasini va ularning fizika ta’limidagi xavfini misol bilan izohlang."],
      [12, "Mexanik energiyaning saqlanishini simulyatsiya natijalari asosida tekshirish metodikasini bayon qiling."],
      [15, "O‘zingiz tanlagan fizik hodisa bo‘yicha Capstone loyihasining konsepsiyasini (maqsad, model, vositalar, natija, baholash) ishlab chiqing."]
    ],
    /* 27 */ [
      [14, "Elektrodinamika simulyatsiyasi loyihasini Google Antigravity da boshqarish va monitoring qilish tartibini tushuntiring."],
      [10, "Interaktiv grafiklarda ma’lumotlarni to‘g‘ri tasvirlash qoidalarini (o‘qlar, masshtab, birliklar, legenda) tushuntiring."],
      [3, "AI vositalaridan fizika ta’limida foydalanishning akademik halollik va axborot xavfsizligi bilan bog‘liq xatarlarini tahlil qiling."],
      [8, "WolframAlpha yordamida 2D to‘qnashuv masalasini analitik yechish va dastur natijasi bilan solishtirish metodikasini bayon qiling."],
      [7, "Erkin tushish animatsiyasini HTML5 Canvas va JavaScript da yaratish algoritmini psevdokod ko‘rinishida yozing."]
    ],
    /* 28 */ [
      [12, "Runway va Pika Labs yordamida kinematik video illyustratsiyalar yaratishning 3 ta didaktik bosqichini yoriting."],
      [2, "“Eyler beqarorligi (energiya portlashi)” va “devor tunnel effekti” xatolarining kelib chiqish sabablari va ularni bartaraf etish usullarini yoriting."],
      [8, "Kichik fizika dvigatelining modulli arxitekturasini (Vector, Body, World, Renderer) tavsiflang."],
      [15, "MagicSchool AI yordamida loyiha ishlari uchun baholash rubrikasini ishlab chiqish tartibini tushuntiring."],
      [3, "Fizika o‘qituvchisi uchun integratsiyalashgan virtual ish muhitini (akkauntlar, bulut xotira, AI vositalar) sozlash bosqichlarini bayon qiling."]
    ],
    /* 29 */ [
      [15, "Capstone loyihasini Google Antigravity da rejalashtirish va bosqichma-bosqich monitoring qilishni yoriting."],
      [11, "Masofaviy ta’limda talabalar faolligini monitoring qilish va baholashning raqamli vositalarini tahlil qiling."],
      [13, "Broun harakati yoki diffuziya jarayonini Monte-Karlo usulida modellashtirish g‘oyasini tushuntiring."],
      [6, "PhET “Forces and Motion: Basics” simulyatsiyasidan Nyuton qonunlarini o‘rgatishda foydalanish metodikasini bayon qiling."],
      [4, "Fizik modelning hisoblash aniqligini tekshirish uchun talabalarga beriladigan laboratoriya topshirig‘ining metodik tuzilmasini ishlab chiqing."]
    ],
    /* 30 */ [
      [4, "Garmonik ossillyator misolida oshkor Eyler usulida energiyaning o‘sib borishini tushuntiring va uni bartaraf etish yo‘llarini ko‘rsating."],
      [11, "Raqamli portfolioning 5 ta asosiy tarkibiy qismini sanab bering va har birining vazifasini izohlang."],
      [5, "Ideal gazning 2D stoxastik to‘qnashuv modelida makroskopik parametrlar (bosim, harorat) qanday hosil bo‘lishini tushuntiring."],
      [7, "Matematik mayatnik tebranishlari animatsiyasini kodlashda delta-time ni hisobga olish zarurligini misol bilan ko‘rsating."],
      [9, "Talabalar uchun shaxsiy prompt-kutubxona yaratish bo‘yicha laboratoriya topshirig‘ining tuzilmasi va baholash mezonlarini ishlab chiqing."]
    ]
  ];
  if (typeof module === 'object' && module.exports) module.exports = LIST;
  else root.YOZMA_ISH_VARIANTLAR = LIST;
})(typeof window === 'undefined' ? globalThis : window);
