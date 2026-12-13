/*!
 * YAF Voice — elektron darsliklar uchun ovozli o'qish va virtual laboratoriya namoyishi moduli.
 * Manba: "Yarimo'tkazgich asboblar fizikasi" va "Fizpraktikum" elektron darsliklari (I.M. Eshboltayev, QDU).
 * Litsenziya: CC BY-SA 4.0.
 *
 * Imkoniyatlar:
 *  - Sahifani o'qish ("Tinglash"): pauza/davom, oldingi/keyingi xatboshi, "Shu yerdan o'qish", Esc — to'xtatish.
 *  - UZ/RU/EN: oldindan tayyorlangan neyron MP3 (audio/<til>/<xesh>.mp3) — barcha qurilmada bir xil ovoz;
 *    MP3 bo'lmasa — brauzer ovozi (uz → tr zaxira). RU/EN — brauzer ovozi.
 *  - KaTeX formulalari so'z bilan o'qiladi (TeX annotatsiyasidan), darajalar, kasrlar, birliklar, qisqartmalar.
 *  - Virtual laboratoriyaning ovozli avtomatik namoyishi ([data-tour] tugma + <ol class="tour-steps">).
 *  - window.YAF_TTS.items() — MP3 generatori (tools/tts_extract.py) uchun matnlarni beradi.
 *
 * Sozlash (ixtiyoriy, bu skriptdan OLDIN):
 *   window.YAF_VOICE = {
 *     audioBase: 'audio/uz/',          // sayt ildiziga nisbatan (standart: skript joylashgan papkaning yuqorisi + audio/<til>/)
 *     readButton: '.voice-btn[data-read]',
 *     title: '.page-hero h1, main h1',  // o'qish shu sarlavhadan boshlanadi
 *     blocks: 'h2, h3, p, li, tr, .katex-display',
 *     skip: '.sim-box,.quiz,.prompt-box,.tour-bar,.tour-cap,.vh,.no-read', // o'qilmaydigan joylar
 *     lang: null,                       // 'uz' | 'ru' | 'en' — berilmasa i18n tanlovi (<html lang>) dan
 *     keep: [], multi: {}, units: {}    // talaffuz lug'atini kengaytirish (pastga qarang)
 *   };
 */
(() => {
  'use strict';
  if (window.__YAF_VOICE_LOADED) return; window.__YAF_VOICE_LOADED = true;
  const CFG = Object.assign({ readButton: '.voice-btn[data-read]', title: '.page-hero h1, main h1, h1', blocks: 'h2, h3, p, li, tr, .katex-display', skip: '.sim-box,.quiz,.prompt-box,.tour-bar,.tour-cap,.vh,.no-read,.meas,.err-calc,.mnk-calc', lang: null, keep: [], multi: {}, units: {} }, window.YAF_VOICE || {});
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const AL = window.YAF_ALIF || { A: s => String(s), toOld: s => String(s), toNew: s => String(s) };
  const A0 = AL.A;
  const LANG = (() => {
    if (CFG.lang) return CFG.lang;
    // eski Google Translate "googtrans" cookie'si endi hisobga olinmaydi: u saytdagi til tanlovini bekor qilib, noto'g'ri tilda o'qitardi
    const l = (document.documentElement.lang || 'uz').slice(0, 2).toLowerCase(); return ['uz', 'ru', 'en'].includes(l) ? l : 'uz';
  })();
  // audio papkasi: skript manzilidan sayt ildizini aniqlaymiz (ichki papkalardagi sahifalar uchun ham to'g'ri)
  const AUDIO_BASE = (() => {
    if (CFG.audioBase && /^(https?:)?\/\//.test(CFG.audioBase)) return CFG.audioBase;
    const me = document.currentScript?.src || [...document.scripts].map(s => s.src).find(s => /yaf-voice/.test(s)) || location.href;
    const root = new URL(CFG.root || '../', me).href; // js/yaf-voice.js → sayt ildizi
    return new URL(CFG.audioBase || `audio/${LANG}/`, root).href;
  })();

  // Ovoz paneli matnlari tanlangan tilda (o'zbekcha matn kalit sifatida ishlatiladi)
  const UI = {
    ru: {
      'Pauza': 'Пауза', 'Davom etish': 'Продолжить', 'Tinglash': 'Слушать', 'To‘xtatish': 'Остановить',
      'Ovozli o‘qish boshqaruvi': 'Управление озвучиванием', 'Oldingi xatboshi': 'Предыдущий абзац', 'Keyingi xatboshi': 'Следующий абзац',
      'Pauza / davom etish': 'Пауза / продолжить', 'Istalgan xatboshini bosing — o‘sha joydan o‘qiladi': 'Нажмите на любой абзац, чтобы читать с этого места',
      'Shu yerdan o‘qish': 'Читать отсюда', 'O‘qish tezligi': 'Скорость чтения',
      'Bu brauzer ovozli o‘qishni qo‘llab-quvvatlamaydi. Chrome, Edge yoki Safari’dan foydalaning.': 'Этот браузер не поддерживает озвучивание. Используйте Chrome, Edge или Safari.',
      'NOVOICE': 'На устройстве нет русского голоса. Текст доступен для чтения на странице; установите русский голос в настройках синтеза речи.',
      'Namoyish tugadi. Endi parametrlarni o‘zingiz o‘zgartirib ko‘ring — natijalar darhol yangilanadi.': 'Демонстрация завершена. Теперь измените параметры сами — результаты обновляются сразу.'
    },
    en: {
      'Pauza': 'Pause', 'Davom etish': 'Resume', 'Tinglash': 'Listen', 'To‘xtatish': 'Stop',
      'Ovozli o‘qish boshqaruvi': 'Read-aloud controls', 'Oldingi xatboshi': 'Previous paragraph', 'Keyingi xatboshi': 'Next paragraph',
      'Pauza / davom etish': 'Pause / resume', 'Istalgan xatboshini bosing — o‘sha joydan o‘qiladi': 'Click any paragraph to read from there',
      'Shu yerdan o‘qish': 'Read from here', 'O‘qish tezligi': 'Reading speed',
      'Bu brauzer ovozli o‘qishni qo‘llab-quvvatlamaydi. Chrome, Edge yoki Safari’dan foydalaning.': 'This browser does not support read-aloud. Please use Chrome, Edge or Safari.',
      'NOVOICE': 'No English voice is installed on this device. The text remains available on the page; add an English voice in your speech settings.',
      'Namoyish tugadi. Endi parametrlarni o‘zingiz o‘zgartirib ko‘ring — natijalar darhol yangilanadi.': 'Demonstration finished. Now change the parameters yourself; the results update instantly.'
    },
    uz: { 'NOVOICE': 'Qurilmada o‘zbekcha ovoz topilmadi, matnni sahifada o‘qishingiz mumkin. O‘zbekcha tabiiy ovozlar (Madina, Sardor) Microsoft Edge brauzerida mavjud; telefonda esa matnni ovozga aylantirish sozlamalarini tekshiring.' }
  };
  const A = s => (UI[LANG] && UI[LANG][s]) || A0((UI.uz[s]) || s);
  // O'qish tezligi: 0.75×–2×, qurilmada saqlanadi
  const RATES = [0.75, 1, 1.25, 1.5, 2];
  let RATE = (() => { try { const r = parseFloat(localStorage.getItem('yaf_rate')); return RATES.includes(r) ? r : 1; } catch (e) { return 1; } })();
  function setRate(r) { RATE = r; try { localStorage.setItem('yaf_rate', String(r)); } catch (e) { /* maxfiy rejim */ } if (TTS.el) TTS.el.playbackRate = r; }

  /* =================== OVOZ (Web Speech API) =================== */
  const synth = window.speechSynthesis;
  let warned = false, session = 0;

  function toast(msg, ms = 7000) {
    let t = $('.yaf-toast'); if (!t) { t = document.createElement('div'); t.className = 'yaf-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => { t.hidden = true; }, ms);
  }
  const getVoices = () => new Promise(res => {
    if (!synth) return res([]);
    const v = synth.getVoices(); if (v.length) return res(v);
    const h = () => { synth.removeEventListener('voiceschanged', h); res(synth.getVoices()); };
    synth.addEventListener('voiceschanged', h); setTimeout(() => res(synth.getVoices()), 1500);
  });
  const rank = v => (/Natural|Online|Neural/i.test(v.name) ? 2 : 0) + (/Google|Microsoft/i.test(v.name) ? 1 : 0);
  async function pickVoice(lang) {
    const vs = await getVoices();
    const by = p => vs.filter(v => v.lang.toLowerCase().replace('_', '-').startsWith(p)).sort((a, b) => rank(b) - rank(a))[0];
    let v = by(lang);
    if (v) return { v, mode: 'native' };
    // boshqa tildagi ovoz (masalan, o'zbekcha o'rniga turkcha) ataylab ishlatilmaydi — noto'g'ri talaffuzdan ko'ra ochiq xabar yaxshi
    return { v: null, mode: 'none' };
  }
  function chunks(text) {
    const parts = text.replace(/\s+/g, ' ').match(/[^.!?;:]+[.!?;:]*|[.!?;:]+/g) || [];
    const out = []; let cur = '';
    parts.forEach(p => { if ((cur + p).length > 220 && cur) { out.push(cur.trim()); cur = p; } else cur += p; });
    if (cur.trim()) out.push(cur.trim());
    return out;
  }
  async function speak(text, sid) {
    { const url = await mp3For(speechText(text)); if (sid !== session) return; if (url && (await playMp3(url, sid)) !== 'err') return 'mp3'; }
    if (!synth) { toast(A('Bu brauzer ovozli o‘qishni qo‘llab-quvvatlamaydi. Chrome, Edge yoki Safari’dan foydalaning.')); return; }
    const { v, mode } = await pickVoice(LANG);
    if (!v) { if (!warned) { warned = true; toast(A('NOVOICE'), 11000); } await new Promise(r => setTimeout(r, Math.min(text.length * 60, 12000))); return; }
    const say = LANG === 'uz' && mode === 'native' ? uzSpeech(text) : text;
    for (const c of chunks(say)) {
      if (sid !== session) return;
      await new Promise(res => {
        const u = new SpeechSynthesisUtterance(c);
        u.lang = v.lang; u.voice = v;
        u.rate = (LANG === 'uz' ? 0.95 : 1) * RATE; u.onend = u.onerror = () => res();
        synth.speak(u);
        const guard = setTimeout(res, 30000 + c.length * 120); u.addEventListener('end', () => clearTimeout(guard));
      });
    }
  }
  function stopAll() { session++; synth?.cancel(); if (typeof audioStop === 'function') audioStop(); if (typeof RD !== 'undefined' && RD.state && RD.state !== 'idle') { RD.state = 'idle'; RD.bi = 0; RD.ci = 0; RD.bar && (RD.bar.hidden = true); document.body.classList.remove('has-player'); } $$('.reading').forEach(e => e.classList.remove('reading')); $$('.voice-btn.on').forEach(b => { b.classList.remove('on'); const s = $('span', b); if (s && b.dataset.label) s.textContent = b.dataset.label; }); $$('.sim-box.touring').forEach(b => b.classList.remove('touring')); }

  /* ---- Formulani so'z bilan aytish (TeX → so'zlar) ---- */
  const DICT = {
    uz: { over: 'bo‘lingan', sqrt: 'kvadrat ildiz ostida', pow: 'darajasi', sq: 'kvadrati', cube: 'kubi', eq: 'teng', approx: 'taxminan teng', lt: 'kichik', gt: 'katta', le: 'kichik yoki teng', ge: 'katta yoki teng', plus: 'plyus', minus: 'minus', times: 'ko‘paytirilgan', exp: 'eksponenta', ln: 'natural logarifm', log: 'logarifm', propto: 'proporsional', to: 'intiladi', infty: 'cheksizlik', parallel: 'parallel', pm: 'plyus-minus', partial: 'xususiy hosila', int: 'integral', sum: 'yig‘indi', dots: 'va hokazo', cdots: 'va hokazo' },
    ru: { over: 'делённое на', sqrt: 'корень из', pow: 'в степени', sq: 'в квадрате', cube: 'в кубе', eq: 'равно', approx: 'приблизительно равно', lt: 'меньше', gt: 'больше', le: 'меньше или равно', ge: 'больше или равно', plus: 'плюс', minus: 'минус', times: 'умножить на', exp: 'экспонента', ln: 'натуральный логарифм', log: 'логарифм', propto: 'пропорционально', to: 'стремится к', infty: 'бесконечность', parallel: 'параллельно', pm: 'плюс-минус', partial: 'частная производная', int: 'интеграл', sum: 'сумма', dots: 'и так далее', cdots: 'и так далее' },
    en: { over: 'over', sqrt: 'square root of', pow: 'to the power', sq: 'squared', cube: 'cubed', eq: 'equals', approx: 'approximately equals', lt: 'less than', gt: 'greater than', le: 'less than or equal to', ge: 'greater than or equal to', plus: 'plus', minus: 'minus', times: 'times', exp: 'exponential', ln: 'natural log', log: 'log', propto: 'is proportional to', to: 'tends to', infty: 'infinity', parallel: 'parallel', pm: 'plus or minus', partial: 'partial', int: 'integral', sum: 'sum', dots: 'and so on', cdots: 'and so on' }
  };
  const GREEK = {
    uz: { alpha: 'alfa', beta: 'beta', gamma: 'gamma', delta: 'delta', Delta: 'delta', varepsilon: 'epsilon', epsilon: 'epsilon', eta: 'eta', theta: 'teta', lambda: 'lyambda', mu: 'myu', nu: 'nyu', pi: 'pi', rho: 'ro', sigma: 'sigma', tau: 'tau', varphi: 'fi', phi: 'fi', Phi: 'fi', psi: 'psi', omega: 'omega', Gamma: 'gamma', hbar: 'h chiziqli', chi: 'xi', kappa: 'kappa' },
    ru: { alpha: 'альфа', beta: 'бета', gamma: 'гамма', delta: 'дельта', Delta: 'дельта', varepsilon: 'эпсилон', epsilon: 'эпсилон', eta: 'эта', theta: 'тета', lambda: 'лямбда', mu: 'мю', nu: 'ню', pi: 'пи', rho: 'ро', sigma: 'сигма', tau: 'тау', varphi: 'фи', phi: 'фи', Phi: 'фи', psi: 'пси', omega: 'омега', Gamma: 'гамма', hbar: 'аш с чертой', chi: 'хи', kappa: 'каппа' },
    en: { alpha: 'alpha', beta: 'beta', gamma: 'gamma', delta: 'delta', Delta: 'delta', varepsilon: 'epsilon', epsilon: 'epsilon', eta: 'eta', theta: 'theta', lambda: 'lambda', mu: 'mu', nu: 'nu', pi: 'pi', rho: 'rho', sigma: 'sigma', tau: 'tau', varphi: 'phi', phi: 'phi', Phi: 'phi', psi: 'psi', omega: 'omega', Gamma: 'gamma', hbar: 'h-bar', chi: 'chi', kappa: 'kappa' }
  };
  // Qo'shimcha matematik buyruqlar: funksiyalar, aksentlar, chegaralangan operatorlar, matritsalar
  const MATH = {
    uz: { sin: 'sinus', cos: 'kosinus', tan: 'tangens', tg: 'tangens', cot: 'kotangens', ctg: 'kotangens', arcsin: 'arksinus', arccos: 'arkkosinus', arctan: 'arktangens', neq: 'teng emas', Rightarrow: 'demak', nabla: 'nabla', lim: 'limit', prod: 'ko‘paytma', oint: 'yopiq kontur bo‘yicha integral', iint: 'ikki karrali integral', vec: a => `${a} vektor`, hat: a => `${a} qalpoqli`, dot: a => `${a} nuqtali`, ddot: a => `${a} ikki nuqtali`, bar: a => `${a} chiziqli`, overline: a => `${a} chiziqli`, range: (op, a, b) => `${a ? a + ' dan ' : ''}${b ? b + ' gacha ' : ''}${op}`, matrix: 'matritsa', endMatrix: 'matritsa oxiri' },
    ru: { sin: 'синус', cos: 'косинус', tan: 'тангенс', tg: 'тангенс', cot: 'котангенс', ctg: 'котангенс', arcsin: 'арксинус', arccos: 'арккосинус', arctan: 'арктангенс', neq: 'не равно', Rightarrow: 'следовательно', nabla: 'набла', lim: 'предел', prod: 'произведение', oint: 'интеграл по замкнутому контуру', iint: 'двойной интеграл', vec: a => `вектор ${a}`, hat: a => `${a} с крышкой`, dot: a => `${a} с точкой`, ddot: a => `${a} с двумя точками`, bar: a => `${a} с чертой`, overline: a => `${a} с чертой`, range: (op, a, b) => `${op}${a ? ' от ' + a : ''}${b ? ' до ' + b : ''}`, matrix: 'матрица', endMatrix: 'конец матрицы' },
    en: { sin: 'sine', cos: 'cosine', tan: 'tangent', tg: 'tangent', cot: 'cotangent', ctg: 'cotangent', arcsin: 'arcsine', arccos: 'arccosine', arctan: 'arctangent', neq: 'is not equal to', Rightarrow: 'implies', nabla: 'nabla', lim: 'limit', prod: 'product', oint: 'contour integral', iint: 'double integral', vec: a => `vector ${a}`, hat: a => `${a} hat`, dot: a => `${a} dot`, ddot: a => `${a} double dot`, bar: a => `${a} bar`, overline: a => `${a} bar`, range: (op, a, b) => `${op}${a ? ' from ' + a : ''}${b ? ' to ' + b : ''}`, matrix: 'matrix', endMatrix: 'end of matrix' }
  };
  const MORE = {
    uz: { implies: 'demak', iff: 'faqat va faqat', in: 'tegishli', perp: 'perpendikulyar', equiv: 'aynan teng', lesssim: 'taxminan kichik', max: 'maksimum', min: 'minimum', arg: 'argument', det: 'determinant', lg: 'o‘nli logarifm', odot: 'Quyosh', oplus: 'to‘g‘ri yig‘indi', wedge: 'vektor ko‘paytma', cup: 'birlashma', xi: 'ksi', varpi: 'pi' },
    ru: { implies: 'следовательно', iff: 'тогда и только тогда', in: 'принадлежит', perp: 'перпендикулярно', equiv: 'тождественно равно', lesssim: 'примерно меньше', max: 'максимум', min: 'минимум', arg: 'аргумент', det: 'определитель', lg: 'десятичный логарифм', odot: 'Солнца', oplus: 'прямая сумма', wedge: 'внешнее произведение', cup: 'объединение', xi: 'кси', varpi: 'пи' },
    en: { implies: 'implies', iff: 'if and only if', in: 'in', perp: 'is perpendicular to', equiv: 'is identical to', lesssim: 'is approximately less than', max: 'max', min: 'min', arg: 'arg', det: 'determinant', lg: 'log base ten', odot: 'solar', oplus: 'direct sum', wedge: 'wedge', cup: 'union', xi: 'xi', varpi: 'pi' }
  };
  for (const l of ['uz', 'ru', 'en']) { Object.assign(MATH[l], MORE[l]); MATH[l].ne = MATH[l].neq; MATH[l].Leftrightarrow = MATH[l].iff; }
  const UNKNOWN = new Set(); // ovozlashtirilmagan TeX buyruqlari (audit uchun: window.YAF_TTS.unknown)
  function tex2words(tex, lang) {
    const W = DICT[lang] || DICT.uz, G = GREEK[lang] || GREEK.uz, M = MATH[lang] || MATH.uz;
    let i = 0; const s = tex.replace(/\{,\}/g, ',').replace(/\^\*/g, '');
    const group = () => {
      while (s[i] === ' ') i++;
      if (s[i] === '{') { let d = 0, j = i; for (; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) break; } const g = s.slice(i + 1, j); i = j + 1; return g; }
      if (s[i] === '\\') { let j = i + 1; while (/[a-zA-Z]/.test(s[j] || '')) j++; const g = s.slice(i, Math.max(j, i + 2)); i = Math.max(j, i + 2); return g; }
      return s[i++] || '';
    };
    const out = [];
    while (i < s.length) {
      const c = s[i];
      if (c === '\\') {
        let j = i + 1; while (/[a-zA-Z]/.test(s[j] || '')) j++;
        if (j === i + 1) { const ch = s[j]; i = j + 1; if (ch === '{' || ch === '}') continue; continue; }
        const name = s.slice(i + 1, j); i = j;
        if (/^(d|t)?frac$/.test(name)) { const a = tex2words(group(), lang), b = tex2words(group(), lang); out.push(`${a}, ${W.over} ${b},`); }
        else if (name === 'sqrt') out.push(`${W.sqrt} ${tex2words(group(), lang)},`);
        else if (/^(text|mathrm|mathbf|operatorname|textbf|textit|mathit)$/.test(name)) out.push(group());
        else if (/^(mathcal|mathbb|boldsymbol|mathrel|mathop|mathsf|bm)$/.test(name)) out.push(tex2words(group(), lang));
        else if (/^(langle|rangle|lvert|rvert|lVert|rVert|vert|Vert|ldots|,|;|!)$/.test(name)) out.push(' ');
        else if (/^(left|right|big|Big|bigg|Bigg)$/.test(name)) { if (s[i] === '\\') group(); else i++; }
        else if (/^(quad|qquad|displaystyle|limits|nolimits)$/.test(name)) { /* bo'shliq */ }
        else if (name === 'cdot' || name === 'times') out.push(W.times);
        else if (name === 'lt') out.push(W.lt);
        else if (name === 'gt') out.push(W.gt);
        else if (name === 'le' || name === 'leq') out.push(W.le);
        else if (name === 'ge' || name === 'geq') out.push(W.ge);
        else if (name === 'll') out.push(W.lt);
        else if (name === 'gg') out.push(W.gt);
        else if (name === 'sim') out.push(W.approx);
        else if (/^(int|sum|prod|oint|iint)$/.test(name)) {
          let lo = '', hi = '';
          for (let k = 0; k < 2; k++) { while (s[i] === ' ') i++; if (s[i] === '_') { i++; lo = tex2words(group(), lang); } else if (s[i] === '^') { i++; hi = tex2words(group(), lang); } }
          out.push(M.range(W[name] || M[name], lo, hi));
        }
        else if (name === 'lim') { while (s[i] === ' ') i++; if (s[i] === '_') { i++; out.push(`${M.lim} ${tex2words(group(), lang)}`); } else out.push(M.lim); }
        else if (name === 'begin') {
          const env = group(), close = s.indexOf(`\\end{${env}}`, i);
          const body = s.slice(i, close < 0 ? s.length : close); i = close < 0 ? s.length : close + env.length + 6;
          const rows = body.split(/\\\\/).map(r => r.split('&').map(c => tex2words(c, lang)).join(', ')).filter(r => r.trim());
          out.push(/matrix/.test(env) ? `${M.matrix}: ${rows.join('; ')}; ${M.endMatrix}` : rows.join('; ') + ';');
        }
        else if (typeof M[name] === 'function') out.push(M[name](tex2words(group(), lang)));
        else if (M[name]) out.push(M[name]);
        else if (W[name]) out.push(W[name]);
        else if (G[name]) out.push(G[name]);
        else if (name === 'rightarrow') out.push(W.to);
        else { UNKNOWN.add(name); out.push(name); }
        continue;
      }
      if (c === '^') {
        i++; const g = group();
        if (g === '2') out.push(W.sq); else if (g === '3') out.push(W.cube);
        else if (lang === 'uz') { const e = tex2words(g, lang); const simple = /^(minus )?[A-Za-z0-9]{1,3}$/.test(e); const b = out.pop() || ''; out.push(`${b} ning ${e}${simple ? '-darajasi' : ' darajasi'},`); }
        else out.push(`${W.pow} ${tex2words(g, lang)}`);
        continue;
      }
      if (c === '_') { i++; out.push(tex2words(group(), lang)); continue; }
      if (c === '{' || c === '}') { i++; continue; }
      if (c === '=') out.push(W.eq); else if (c === '+') out.push(W.plus); else if (c === '-' || c === '−') out.push(W.minus);
      else if (c === '<') out.push(W.lt); else if (c === '>') out.push(W.gt); else if (c === '/') out.push(W.over);
      else if (/[()[\]|&~]/.test(c)) out.push(' ');
      else if (/[A-Za-z0-9]/.test(c)) { let j = i; while (j < s.length && /[A-Za-z0-9.,]/.test(s[j])) j++; out.push(s.slice(i, j)); i = j; continue; }
      else out.push(c);
      i++;
    }
    return out.join(' ').replace(/,(\s*,)+/g, ',').replace(/\s+([,.])/g, '$1').replace(/\s{2,}/g, ' ').replace(/(\d) , (\d)/g, '$1,$2').trim();
  }
  function textOf(el) {
    let t = '';
    el.childNodes.forEach(n => {
      if (n.nodeType === 3) t += n.nodeValue;
      else if (n.nodeType === 1) {
        if (n.classList.contains('katex')) { const a = n.querySelector('annotation'); t += ' ' + (a ? tex2words(a.textContent, LANG) : n.textContent) + ' '; }
        else if (n.tagName === 'MJX-CONTAINER') { // MathJax 3
          let tex = n.getAttribute('data-tex'); try { const mi = window.MathJax?.startup?.document?.getMathItemsWithin?.(n); if (!tex && mi && mi[0]) tex = mi[0].math; } catch (e) { /* */ }
          t += ' ' + (tex ? tex2words(tex, LANG) : ($('mjx-assistive-mml', n)?.textContent || '')) + ' ';
        }
        else if (n.tagName === 'SCRIPT' && /math\/tex/.test(n.type)) t += ' ' + tex2words(n.textContent, LANG) + ' '; // MathJax 2
        else if (/^MathJax(_Preview|_Display|_SVG|_CHTML)?$/.test(n.className)) t += '';
        else if (n.classList.contains('num')) t += '';
        else if (n.tagName === 'SUP') t += '^{' + n.textContent + '}';
        else if (n.tagName === 'SUB') t += ' ' + n.textContent + ' ';
        else if (!/^(BUTTON|SCRIPT|STYLE|INPUT|SELECT|CANVAS)$/.test(n.tagName)) t += textOf(n) + (/^(P|LI|TD|TH|H2|H3|DIV)$/.test(n.tagName) ? '. ' : '');
      }
    });
    return t.replace(/\s+/g, ' ').trim();
  }

  /* ---- O'zbekcha neyron ovoz: oldindan tayyorlangan MP3 (barcha qurilmalarda bir xil) ---- */
  const SUPD = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };
  const UNIT = { eV: 'elektron-volt', meV: 'millielektron-volt', keV: 'kiloelektron-volt', mA: 'milliamper', mkA: 'mikroamper', nA: 'nanoamper', pA: 'pikoamper', kA: 'kiloamper', A: 'amper', mV: 'millivolt', kV: 'kilovolt', mkV: 'mikrovolt', V: 'volt', mVt: 'millivatt', mkVt: 'mikrovatt', kVt: 'kilovatt', Vt: 'vatt', K: 'kelvin', Om: 'om', kOm: 'kiloom', MOm: 'megaom', mOm: 'milliom', mkm: 'mikrometr', nm: 'nanometr', mm: 'millimetr', sm: 'santimetr', km: 'kilometr', m: 'metr', ns: 'nanosekund', ps: 'pikosekund', fs: 'femtosekund', mks: 'mikrosekund', ms: 'millisekund', s: 'sekund', Hz: 'gers', kHz: 'kilogers', Gs: 'gers', kGs: 'kilogers', MGs: 'megagers', GGs: 'gigagers', TGs: 'teragers', mS: 'millisimens', S: 'simens', MHz: 'megagers', GHz: 'gigagers', THz: 'teragers', pF: 'pikofarad', nF: 'nanofarad', mkF: 'mikrofarad', F: 'farad', dB: 'detsibel', Gy: 'grey', rad: 'rad', T: 'tesla', W: 'vatt', Pa: 'paskal', J: 'joul', C: 'kulon' };
  const DEN = ['', 'o‘ndan', 'yuzdan', 'mingdan', 'o‘n mingdan', 'yuz mingdan', 'milliondan'];
  const LET = { a: 'a', b: 'be', c: 'se', d: 'de', e: 'e', f: 'ef', g: 'ge', h: 'ha', i: 'i', j: 'je', k: 'ka', l: 'el', m: 'em', n: 'en', p: 'pe', q: 'ku', r: 'er', s: 'es', t: 'te', v: 've', w: 'dubl-ve', x: 'iks', y: 'igrek', z: 'zet' };
  const MULTI = { ox: 'oks', kT: 'ka te', qV: 'ku ve', qN: 'ku en', qn: 'ku en', qE: 'ku e', Fn: 'ef en', Fp: 'ef pe', max: 'maks', VAX: 'volt-amper xarakteristika', VAXi: 'volt-amper xarakteristikasi', VAXini: 'volt-amper xarakteristikasini', VAXlari: 'volt-amper xarakteristikalari', VAXda: 'volt-amper xarakteristikada' };
  const UGR = { 'α': 'alfa', 'β': 'beta', 'γ': 'gamma', 'δ': 'delta', 'Δ': 'delta', 'ε': 'epsilon', 'η': 'eta', 'θ': 'teta', 'λ': 'lyambda', 'μ': 'myu', 'ν': 'nyu', 'π': 'pi', 'ρ': 'ro', 'σ': 'sigma', 'τ': 'tau', 'φ': 'fi', 'Φ': 'fi', 'χ': 'xi', 'ψ': 'psi', 'ω': 'omega', 'Ω': 'om', 'ħ': 'h chiziqli', '∞': 'cheksizlik', '±': 'plyus-minus', '∝': 'proporsional', '·': ' ko‘paytirilgan ' };
  const UPL = { a: 'a', b: 'be', c: 'se', d: 'de', e: 'e', f: 'ef', g: 'ge', h: 'ha', i: 'i', j: 'je', k: 'ka', l: 'el', m: 'em', n: 'en', o: 'o', p: 'pe', q: 'qu', r: 'er', s: 'es', t: 'te', u: 'u', v: 've', w: 'dubl-ve', x: 'xa', y: 'ye', z: 'ze', ya: 'ya', yu: 'yu', ch: 'che', sh: 'sha' };
  const KEEP = new Set(['MOSFET', 'SPICE', 'MATLAB', 'NASA', 'GaAs', 'SiGe', 'InGaN', 'GaN', 'InP', 'SiC', 'AlGaAs', 'InAs', 'GaP', 'ZnO', 'Si', 'Ge', 'Al', 'Au', 'Pt', 'Ti', 'Ni', 'Cu', 'Ag', 'Th', 'Fermi', 'Python', 'Multisim', 'LTspice', 'ngspice']);
  (CFG.keep || []).forEach(k => KEEP.add(k)); Object.assign(MULTI, CFG.multi || {}); Object.assign(UNIT, CFG.units || {});
  function spell(w) {
    const parts = w.match(/Ya|Yu|Ch|Sh|\d+|[A-Za-z]/g) || [];
    let out = '', prevNum = false;
    parts.forEach((x, i) => { const num = /^\d/.test(x); out += (i ? (num || prevNum ? ' ' : '-') : '') + (num ? x : UPL[x.toLowerCase()]); prevNum = num; });
    return out;
  }
  function normUz(t) {
    t = t.replace(/[αβγδΔεηθλμνπρσφΦχψωΩħ∞±∝]/g, c => ' ' + UGR[c] + ' ');
    let s = ' ' + t.replace(/^\s*\d+(\.\d+)+\.?\s+/, '') + ' ';
    s = s.replace(/\(\s*[–−-]\s*\)/g, '(manfiy)').replace(/\(\s*\+\s*\)/g, '(musbat)').replace(/(^|[\s(=])[−–-](\d)/g, '$1minus $2').replace(/−/g, ' minus ');
    s = s.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/g, m => '^{' + [...m].map(c => SUPD[c]).join('') + '}');
    s = s.replace(/\b([A-Za-z]{1,4})·([A-Za-z]{1,4})\b/g, (m, a, b) => UNIT[a] && UNIT[b] ? `${UNIT[a]}-${UNIT[b]}` : m); // Om·m → om-metr
    // birliklar: ko'p harfli birlik daraja oldidan yoki "ning" oldidan; har qanday birlik son ortidan
    s = s.replace(/(^|[\s(\/·])([A-Za-z]{2,4})(?=\^\{| ning |\s*bo‘lingan)/g, (m, p, u) => UNIT[u] ? p + UNIT[u] : m);
    s = s.replace(/(\d|\}|kvadrat|kub|kvadrati|kubi|darajasi,?)(\s*)([A-Za-z]{1,4})(?=[\s.,;:)\/^]|$)/g, (m, d, sp, u) => UNIT[u] && (sp || u.length > 1) ? `${d} ${UNIT[u]}` : m);
    s = s.replace(/\/(\s*)([A-Za-z]{1,4})(?=[\s.,;:)^]|$)/g, (m, sp, u) => UNIT[u] ? '/' + UNIT[u] : m);
    s = s.replace(/(\S+)\^\{2\}/g, '$1 kvadrat').replace(/(\S+)\^\{3\}/g, '$1 kub');
    s = s.replace(/(\S+)\^\{(-?)(\d+)\}/g, (m, b, mn, e) => `${b} ning ${mn ? 'minus ' : ''}${e}-darajasi`);
    s = s.replace(/(\d)\s*[·×]\s*(\d)/g, '$1 ko‘paytirilgan $2');
    s = s.replace(/(\d)\s*%/g, '$1 foiz').replace(/(\d)\s*°C/g, '$1 gradus Selsiy').replace(/(\d)\s*°/g, '$1 gradus');
    s = s.replace(/(\d+),(\d+)/g, (m, a, b) => b.length < DEN.length ? `${a} butun ${DEN[b.length]} ${parseInt(b, 10)}` : m);
    s = s.replace(/(\d)\s*[–—-]\s*(\d)/g, '$1 dan $2 gacha');
    s = s.replace(/\s*\/\s*/g, ' bo‘lingan ').replace(/\s*=\s*/g, ' teng ').replace(/\s*≈\s*/g, ' taxminan ').replace(/\s*→\s*/g, ', keyin ').replace(/\s*[≤]\s*/g, ' kichik yoki teng ').replace(/\s*[≥]\s*/g, ' katta yoki teng ');
    // harfiy belgilar (o'zgaruvchilar) odam o'qiganidek: V → ve, kT → ka te, p-n → pe-en
    s = s.replace(/(^|[\s(,\/–-])([A-Za-z][A-Za-z0-9]{0,6})(?=[\s),.;:\/–-]|$)/g, (m, p, w) => {
      if (MULTI[w]) return p + MULTI[w];
      if (w.length === 1 && !/[uoUO]/.test(w)) return p + LET[w.toLowerCase()];
      if (/^[a-zA-Z]\d$/.test(w)) return p + LET[w[0].toLowerCase()] + ' ' + w[1];
      if (KEEP.has(w)) return m;
      const sf = w.match(/^((?:[A-Z]|Ya|Yu|Ch|Sh){2,})(ning|ni|da|dan|dagi|ga|lar|larda|lari|larini|larni|lardan|i|idan|ining|ini|ida)$/);
      if (sf && !KEEP.has(sf[1])) return p + (sf[1] === 'VAX' ? 'volt-amper xarakteristika' + sf[2].replace(/^i/, 'si') : spell(sf[1]) + '-' + sf[2]);
      if (sf) return m;
      if (/^(?:[A-Z]|Ya|Yu|Ch|Sh)(?:[A-Z]|Ya|Yu|Ch|Sh|\d)+$/.test(w) || /^[a-z]{1,2}[A-Z][A-Za-z]?$/.test(w)) return p + spell(w);
      return m;
    });
    s = s.replace(/\s*[—–]\s*/g, ', ').replace(/[«»“”"]/g, '').replace(/\s+([,.;:!?])/g, '$1').replace(/([,.;:])\1+/g, '$1').replace(/\.\s*\./g, '.').replace(/,\s*([.;:!?])/g, '$1').replace(/\s{2,}/g, ' ');
    return s.trim();
  }
  function h32(str) { let h = 0x811c9dc5; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); }
  const uzSpeech = t => normUz(AL.toOld(t));
  // MP3 kaliti shu matndan olinadi (tools/tts_extract.py ham YAF_TTS.items() orqali aynan shuni oladi)
  const speechText = t => LANG === 'uz' ? uzSpeech(t) : t.replace(/\s+/g, ' ').trim();
  // RU/EN sahifada hali tarjima qilinmagan (o'zbekcha qolgan) blok boshqa til ovoziga berilmaydi.
  // shortcut: so'z belgilariga qarab taxminiy aniqlash; tarjimalar 100% bo'lgach keraksiz bo'ladi
  const untranslated = s => LANG === 'ru' ? !/[А-Яа-яЁё]/.test(s) : /[A-Za-z][‘ʻ][a-z]|\b(ma|ta|sun|E|e)’[a-z]|\b(va|bilan|uchun|yoki|hamda|orqali|ning|haqida|sifatida|ilmiy|savol|rejasi)\b/.test(s);
  const TTS = { base: AUDIO_BASE, set: null, el: null, bi: -1 };
  const ttsReady = (window.fetch ? fetch(TTS.base + 'manifest.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : {}).catch(() => ({})) : Promise.resolve({}))
    .then(j => { TTS.set = new Set(j.files || []); });
  async function mp3For(text) { await ttsReady; const k = h32(text); return TTS.set.has(k) ? `${TTS.base}${k}.mp3` : null; }
  function audioEl() { if (!TTS.el) { TTS.el = new Audio(); TTS.el.preload = 'auto'; } return TTS.el; }
  function prefetch(url) { if (url && window.fetch) fetch(url).catch(() => {}); }
  // url ni ijro etadi; resume=true bo'lsa to'xtagan joyidan davom etadi. 'end' | 'stop' | 'err'
  function playMp3(url, sid, resume) {
    const a = audioEl();
    return new Promise(res => {
      let fin = false; const done = r => { if (fin) return; fin = true; clearInterval(h); a.onended = a.onerror = null; res(r); };
      if (!resume || !a.src.endsWith(url)) { a.src = url; a.currentTime = 0; }
      a.playbackRate = RATE; a.preservesPitch = true;
      a.onended = () => done('end'); a.onerror = () => done('err');
      const h = setInterval(() => { if (sid !== session) { a.pause(); done('stop'); } }, 100);
      const p = a.play(); if (p && p.catch) p.catch(() => done('err'));
    });
  }
  function audioStop() { if (TTS.el) { TTS.el.pause(); } TTS.bi = -1; }
  // Ovoz matnlarini yig'ish (GitHub Actions dagi generator uchun)
  window.YAF_TTS = {
    h32, normUz, tex2words, unknown: UNKNOWN,
    items() {
      const out = [];
      const add = t => { const s = speechText(t); if (LANG !== 'uz' && untranslated(s)) return; if (s.replace(/[^\p{L}\p{N}‘’']/gu, '').length > 1) out.push({ h: h32(s), t: s }); };
      if (RD.btn) collectBlocks().forEach(el => add(textOf(el)));
      $$('.tour-steps li').forEach(li => add(textOf(li)));
      add(A('Namoyish tugadi. Endi parametrlarni o‘zingiz o‘zgartirib ko‘ring — natijalar darhol yangilanadi.'));
      return out;
    }
  };

  /* ---- Sahifani o'qish: pauza, davom, oldingi/keyingi, istalgan joydan boshlash ---- */
  const ICON = {
    prev: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 5h2v14H6zM20 5v14L9 12z"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 5h2v14h-2zM4 5v14l11-7z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',
    stop: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2"/></svg>'
  };
  const RD = { blocks: [], bi: 0, ci: 0, state: 'idle', btn: $(CFG.readButton), bar: null, chip: null };
  function collectBlocks() {
    const b = RD.btn; if (!b) return [];
    const secs = (b.dataset.read || '').split(',').map(id => document.getElementById(id)).filter(Boolean);
    const title = $(CFG.title); const out = title ? [title] : [];
    secs.forEach(sec => $$(CFG.blocks, sec).forEach(el => {
      if (el.closest(CFG.skip)) return;
      if (el.matches('.katex-display') && el.closest('p,li')) return;
      if (el.matches('p,li,h3') && el.parentElement.closest('li,td')) return;
      if (el.matches('tr') && el.querySelector('th')) return;
      out.push(el);
    }));
    return out;
  }
  function heroLabel() {
    const sp = RD.btn && $('span', RD.btn); if (!sp) return;
    sp.textContent = A(RD.state === 'playing' ? 'Pauza' : RD.state === 'paused' ? 'Davom etish' : (RD.btn.dataset.label || 'Tinglash'));
    RD.btn.classList.toggle('on', RD.state === 'playing');
  }
  function ensureBar() {
    if (RD.bar) return RD.bar;
    const bar = document.createElement('div'); bar.className = 'yaf-player'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', A('Ovozli o‘qish boshqaruvi'));
    bar.innerHTML = `<button type="button" data-p="prev" title="${A('Oldingi xatboshi')}" aria-label="${A('Oldingi xatboshi')}">${ICON.prev}</button>`
      + `<button type="button" data-p="toggle" class="main" title="${A('Pauza / davom etish')}" aria-label="${A('Pauza / davom etish')}">${ICON.pause}</button>`
      + `<button type="button" data-p="next" title="${A('Keyingi xatboshi')}" aria-label="${A('Keyingi xatboshi')}">${ICON.next}</button>`
      + `<button type="button" data-p="stop" title="${A('To‘xtatish')}" aria-label="${A('To‘xtatish')}">${ICON.stop}</button>`
      + `<select class="rate notranslate" aria-label="${A('O‘qish tezligi')}" title="${A('O‘qish tezligi')}">${RATES.map(r => `<option value="${r}"${r === RATE ? ' selected' : ''}>${r}×</option>`).join('')}</select>`
      + `<span class="info"><b class="pos notranslate"></b><span class="hint">${A('Istalgan xatboshini bosing — o‘sha joydan o‘qiladi')}</span></span>`;
    bar.addEventListener('click', e => {
      const k = e.target.closest('[data-p]')?.dataset.p; if (!k) return;
      if (k === 'toggle') (RD.state === 'playing' ? readerPause() : readLoop());
      else if (k === 'prev') readerJump(RD.bi - 1);
      else if (k === 'next') readerJump(RD.bi + 1);
      else if (k === 'stop') readerStop();
    });
    $('.rate', bar).addEventListener('change', e => {
      setRate(+e.target.value);
      // Web Speech'da tezlik faqat yangi gapdan qo'llanadi: joriy xatboshini yangi tezlikda qayta boshlaymiz
      if (RD.state === 'playing' && !(TTS.el && !TTS.el.paused)) { RD.ci = 0; readLoop(); }
    });
    document.body.appendChild(bar); RD.bar = bar; return bar;
  }
  function updateBar() {
    const bar = ensureBar(); bar.hidden = RD.state === 'idle';
    $('[data-p="toggle"]', bar).innerHTML = RD.state === 'playing' ? ICON.pause : ICON.play;
    $('.pos', bar).textContent = RD.blocks.length ? `${Math.min(RD.bi + 1, RD.blocks.length)} / ${RD.blocks.length}` : '';
    document.body.classList.toggle('has-player', RD.state !== 'idle');
    heroLabel();
  }
  function mark(el) { $$('.reading').forEach(e => e.classList.remove('reading')); if (el) { el.classList.add('reading'); el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' }); } }
  async function sayChunk(text, v, mode, sid) {
    if (sid !== session) return;
    if (!synth) { await sleepR(Math.min(text.length * 60, 12000), sid); return; }
    if (!v) { await sleepR(Math.min(text.length * 60, 12000), sid); return; }
    await new Promise(res => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = v.lang; u.voice = v;
      u.rate = (LANG === 'uz' ? 0.95 : 1) * RATE;
      const guard = setTimeout(res, 30000 + text.length * 120);
      u.onend = u.onerror = () => { clearTimeout(guard); res(); };
      synth.speak(u);
    });
  }
  const sleepR = (ms, sid) => new Promise(r => { const t0 = Date.now(); const h = setInterval(() => { if (sid !== session || Date.now() - t0 >= ms) { clearInterval(h); r(); } }, 100); });
  async function readLoop() {
    await ttsReady;
    if (!synth && !TTS.set.size) { toast(A('Bu brauzer ovozli o‘qishni qo‘llab-quvvatlamaydi. Chrome, Edge yoki Safari’dan foydalaning.')); return; }
    if (!RD.blocks.length) RD.blocks = collectBlocks();
    if (RD.bi >= RD.blocks.length) { RD.bi = 0; RD.ci = 0; }
    session++; synth?.cancel(); const sid = session;
    RD.state = 'playing'; updateBar();
    const { v, mode } = await pickVoice(LANG);
    await ttsReady;
    if (!v && !warned && !TTS.set.size) { warned = true; toast(A('NOVOICE'), 11000); }
    while (RD.bi < RD.blocks.length) {
      if (sid !== session) return;
      const el = RD.blocks[RD.bi]; mark(el); updateBar();
      const raw = textOf(el);
      {
        const url = await mp3For(speechText(raw));
        if (sid !== session) return;
        if (url) {
          const nx = RD.blocks[RD.bi + 1]; if (nx) mp3For(speechText(textOf(nx))).then(prefetch);
          const r = await playMp3(url, sid, TTS.bi === RD.bi); TTS.bi = RD.bi;
          if (sid !== session) return;
          if (r !== 'err') { RD.ci = 0; RD.bi++; TTS.bi = -1; continue; }
        }
      }
      let t = raw; if (LANG === 'uz' && mode === 'native') t = uzSpeech(t);
      const cs = chunks(t);
      for (; RD.ci < cs.length; RD.ci++) { if (sid !== session) return; await sayChunk(cs[RD.ci], v, mode, sid); }
      if (sid !== session) return;
      RD.ci = 0; RD.bi++;
    }
    readerStop();
  }
  function readerPause() { if (RD.state !== 'playing') return; const keep = TTS.bi; session++; synth?.cancel(); TTS.el?.pause(); RD.state = 'paused'; TTS.bi = keep; updateBar(); }
  function readerJump(i) {
    if (!RD.blocks.length) RD.blocks = collectBlocks();
    RD.bi = Math.max(0, Math.min(i, RD.blocks.length - 1)); RD.ci = 0; TTS.bi = -1;
    if (RD.state === 'paused') { mark(RD.blocks[RD.bi]); updateBar(); return; }
    readLoop();
  }
  function readerStop() { session++; synth?.cancel(); audioStop(); RD.state = 'idle'; RD.bi = 0; RD.ci = 0; mark(null); updateBar(); }
  RD.stop = readerStop;

  if (RD.btn) {
    RD.btn.dataset.label = $('span', RD.btn)?.textContent || '';
    RD.btn.addEventListener('click', () => {
      if (RD.state === 'playing') readerPause();
      else if (RD.state === 'paused') readLoop();
      else { stopAll(); RD.blocks = collectBlocks(); RD.bi = 0; RD.ci = 0; readLoop(); }
    });
    // Istalgan xatboshidan o'qish: xatboshini bosing → "Shu yerdan o'qish"
    const chip = document.createElement('button'); chip.type = 'button'; chip.className = 'yaf-here'; chip.hidden = true;
    chip.innerHTML = `${ICON.play}<span>${A('Shu yerdan o‘qish')}</span>`; document.body.appendChild(chip); RD.chip = chip;
    let target = -1;
    document.addEventListener('click', e => {
      if (e.target.closest('.yaf-here,.yaf-player')) return;
      chip.hidden = true;
      if (e.target.closest('a,button,input,select,label,summary,textarea,.sim-box,.quiz')) return;
      if (String(window.getSelection?.() || '').length > 2) return;
      if (!RD.blocks.length) RD.blocks = collectBlocks();
      const el = e.target.closest('h1, ' + CFG.blocks);
      let i = el ? RD.blocks.indexOf(el) : -1;
      if (i < 0 && el) i = RD.blocks.findIndex(b => b.contains(el) || el.contains(b));
      if (i < 0) return;
      target = i;
      const r = RD.blocks[i].getBoundingClientRect();
      chip.style.top = `${window.scrollY + r.top - 40}px`;
      chip.style.left = `${Math.max(8, Math.min(window.scrollX + r.left, window.scrollX + document.documentElement.clientWidth - 200))}px`;
      chip.hidden = false;
    });
    chip.addEventListener('click', () => {
      chip.hidden = true; if (target < 0) return;
      if (RD.state === 'idle') { stopAll(); RD.blocks = collectBlocks(); }
      RD.bi = target; RD.ci = 0; TTS.bi = -1; readLoop();
    });
    window.addEventListener('keydown', e => { if (e.key === 'Escape' && RD.state !== 'idle') readerStop(); });
  }

  /* ---- Modellarning ovozli avtomatik namoyishi ---- */
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  function animateTo(box, set, ms = 1100) {
    const jobs = Object.entries(set).map(([k, v]) => {
      const el = box.querySelector(`[data-k="${k}"]`); if (!el) return null;
      if (el.tagName === 'SELECT') { el.selectedIndex = +String(v).replace('#', ''); el.dispatchEvent(new Event('change', { bubbles: true })); return null; }
      return { el, from: +el.value, to: +v };
    }).filter(Boolean);
    if (!jobs.length) return Promise.resolve();
    return new Promise(res => {
      const t0 = performance.now();
      const step = now => {
        const p = Math.min(1, (now - t0) / ms), e = p < .5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
        jobs.forEach(j => { j.el.value = j.from + (j.to - j.from) * e; j.el.dispatchEvent(new Event('input', { bubbles: true })); });
        if (p < 1) requestAnimationFrame(step); else res();
      };
      requestAnimationFrame(step);
    });
  }
  $$('[data-tour]').forEach(b => {
    b.dataset.label = $('span', b)?.textContent || '';
    b.addEventListener('click', async () => {
      if (b.classList.contains('on')) { stopAll(); return; }
      stopAll(); const sid = session;
      const wrap = b.closest('.sim-wrap'), box = $('.sim-box', wrap), cap = $('.tour-cap', wrap), list = document.getElementById(b.dataset.tour);
      if (!box || !list) return;
      b.classList.add('on'); box.classList.add('touring'); const sp = $('span', b); if (sp) sp.textContent = A('To‘xtatish');
      box.scrollIntoView({ behavior: 'smooth', block: 'center' }); await sleep(500);
      for (const li of $$('li', list)) {
        if (sid !== session) return;
        let set = {}; try { set = JSON.parse(li.dataset.set || '{}'); } catch (e) { /* noto'g'ri qadam */ }
        await animateTo(box, set);
        const t = textOf(li); cap.textContent = li.textContent.trim();
        const ro = $('.readout', box); ro?.classList.add('reading');
        const t0 = performance.now(); const how = await speak(t, sid);
        const need = t.length * 55 - (performance.now() - t0); if (how !== 'mp3' && need > 0 && sid === session && !synth?.speaking) await sleep(Math.min(need, 9000));
        ro?.classList.remove('reading'); await sleep(450);
      }
      if (sid === session) { const fin = A('Namoyish tugadi. Endi parametrlarni o‘zingiz o‘zgartirib ko‘ring — natijalar darhol yangilanadi.'); cap.textContent = fin; await speak(fin, sid); if (sid === session) { stopAll(); cap.textContent = fin; } }
    });
  });
  window.addEventListener('pagehide', () => { synth?.cancel(); TTS.el?.pause(); });
  // Til almashtirilganda avvalgi tildagi nutq davom etmasin
  document.addEventListener('i18n:change', e => { if (e.detail && e.detail.lang !== LANG) stopAll(); });
  if (synth) getVoices();
  window.YAF_VOICE_API = { stopAll, speak: t => { stopAll(); return speak(t, session); }, lang: LANG, audioBase: AUDIO_BASE };
})();
