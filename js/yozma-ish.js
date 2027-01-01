/**
 * YOZMA-ISH.JS — "Yakuniy yozma ish" sahifasi (mashq / demo rejimi).
 *
 * Savollar darslikning ochiq "Muammoli vaziyat" bloklaridan aynan olingan;
 * rasmiy savollar banki bu yerda YO'Q va bo'lmasligi kerak (repozitoriy ochiq).
 * Javoblar hech qayerga yuborilmaydi: faqat shu brauzerning localStorage'ida turadi.
 */
(function (root) {
  'use strict';

  /* ---------- Hisob mantiqi (Node testlari ham shu funksiyalarni ishlatadi) ---------- */
  const sum = list => list.reduce((a, b) => a + b, 0);

  // Variant yaroqli: savol maksimumlari yig'indisi 100, mezonlar yig'indisi savol maksimumiga teng.
  function validateVariant(variant) {
    const errors = [];
    const ids = variant.questions.map(q => q.id);
    if (new Set(ids).size !== ids.length) errors.push('takroriy savol ID');
    if (sum(variant.questions.map(q => q.max)) !== 100) errors.push('savollar yig‘indisi 100 emas');
    for (const q of variant.questions) {
      const cids = q.criteria.map(c => c.id);
      if (new Set(cids).size !== cids.length) errors.push(q.id + ': takroriy mezon ID');
      if (q.criteria.some(c => !(c.max > 0))) errors.push(q.id + ': mezon maksimumi noto‘g‘ri');
      if (sum(q.criteria.map(c => c.max)) !== q.max) errors.push(q.id + ': mezonlar yig‘indisi maksimumga teng emas');
    }
    return errors;
  }

  // Jami ball faqat mezon ballaridan hisoblanadi. Birorta nomuvofiqlik bo'lsa ball chiqmaydi.
  function grade(variant, result) {
    const review = reason => ({ status: 'review', reason });
    if (validateVariant(variant).length) return review('variant');
    const items = result && Array.isArray(result.items) ? result.items : [];
    if (items.length !== variant.questions.length) return review('items');
    const questions = [];
    for (const q of variant.questions) {
      const found = items.filter(i => i && i.id === q.id);
      if (found.length !== 1 || !found[0].points) return review(q.id);
      const points = found[0].points;
      if (Object.keys(points).length !== q.criteria.length) return review(q.id);
      for (const c of q.criteria) {
        const p = points[c.id];
        if (!Number.isInteger(p) || p < 0 || p > c.max) return review(q.id + '.' + c.id);
      }
      questions.push({ id: q.id, max: q.max, score: sum(q.criteria.map(c => points[c.id])) });
    }
    const total = sum(questions.map(q => q.score));
    if ('total' in result && result.total !== total) return review('total');
    return { status: 'ok', total, questions };
  }

  // Qayta o'rganish: eng ko'p ball yo'qotilgan (ko'pi bilan) 3 ta savol.
  const weakest = graded => graded.questions.filter(q => q.score < q.max)
    .sort((a, b) => (b.max - b.score) - (a.max - a.score)).slice(0, 3);

  /* ---------- Demo ma'lumotlari ---------- */
  // Mezon vaznlari (8/6/4/2) — namuna; rasmiy taqsimotni mas'ul o'qituvchi tasdiqlaydi.
  const CRITERIA = [['ilmiy', 8], ['asos', 6], ['misol', 4], ['aniqlik', 2]];
  const question = (id, topic, anchor, text) => ({
    id, topic, text, max: 20, lecture: `lecture${topic}.html#${anchor}`,
    criteria: CRITERIA.map(([cid, max]) => ({ id: cid, max }))
  });
  const VARIANTS = [
    { id: 'DEMO-1', questions: [
      question('D1-1', 3, 'vread-pre1', 'Chat-bot sizga «uzunligi 1 m bo‘lgan matematik mayatnikning davri 1 s» deb javob berdi. Bu javobga ishonasizmi? Uni bir daqiqada qanday tekshirasiz?'),
      question('D1-2', 4, 'tab-sec2', 'Ikki talaba bir xil mayatnik modelini dasturladi. Birinchisida mayatnik soatlab tebranadi, ikkinchisida esa amplituda o‘z-o‘zidan o‘sib, mayatnik aylanib keta boshlaydi. Kod deyarli bir xil — farq qayerda?'),
      question('D1-3', 6, 'tab-sec2', 'Qiya taxtada turgan quti nega ba’zan sirpanadi, ba’zan esa tinch turadi? Buni kompyuter qanday «biladi»?'),
      question('D1-4', 7, 'tab-sec3', 'Bir xil o‘yin kuchli kompyuterda «tezroq», eski telefonda esa «sekinroq» ishlayapti — jismlar boshqacha tezlikda harakatlanadi. Fizika qurilmaga bog‘liq bo‘lishi mumkinmi?'),
      question('D1-5', 15, 'vread-pre1', 'Yerto‘ladagi radon gazi bir necha kunda «yo‘qoladimi»? Agar uning yarim yemirilish davri 3,82 sutka bo‘lsa, 10 kundan keyin qancha qismi qoladi?')
    ] },
    { id: 'DEMO-2', questions: [
      question('D2-1', 1, 'vread-pre1', 'Telefoningizdagi o‘yinda koptok yerga urilib, har safar avvalgidan balandroq sakraydi. Bunday animatsiyada qaysi fizik qonun buzilgan va sun’iy intellekt yozgan kodda buni qanday aniqlash mumkin?'),
      question('D2-2', 5, 'tab-sec3', '1000 ta radioaktiv yadrodan 5 sekunddan keyin aynan nechta yadro qoladi? Formula bitta son beradi, tajriba esa har safar boshqa son. Qaysi biri «to‘g‘ri»?'),
      question('D2-3', 8, 'tab-sec3', 'Bilyard o‘yinida bir shar ikkinchisiga urilib, o‘zi to‘xtab qoladi, ikkinchisi esa xuddi shu tezlikda ketadi. Kod buni qanday hisoblaydi va qachon bunday bo‘lmaydi?'),
      question('D2-4', 10, 'vread-pre1', 'Mars Quyosh atrofini Yerdan sekinroq aylanadi. Faqat uning Quyoshgacha masofasini bilib, Mars yili necha Yer yiliga tengligini hisoblay olasizmi?'),
      question('D2-5', 12, 'vread-pre1', 'Futbolchi to‘pni qanday burchak ostida tepsa, u eng uzoqqa uchadi? Havo qarshiligi bu javobni o‘zgartiradimi?')
    ] }
  ];

  // Natija sahifasi ko'rinishini ko'rsatish uchun qo'lda tuzilgan namuna (haqiqiy talaba ishi emas).
  const SAMPLE = { variant: 'DEMO-1', items: [
    { id: 'D1-1', points: { ilmiy: 8, asos: 6, misol: 3, aniqlik: 2 },
      answer: 'Ishonmayman. T = 2π√(L/g) = 2π√(1/9,81) ≈ 2,01 s. Kalkulyatorda yoki WolframAlpha’da tekshiraman.',
      good: 'Formula to‘g‘ri tanlangan, son qiymat va birlik to‘g‘ri, tekshirish yo‘li ko‘rsatilgan.',
      gap: 'Chat-bot xatosining ehtimoliy sababi aytilmagan: 1 s — yarim davr.',
      advice: 'Ma’ruzadagi ishlangan misolni qayta o‘qing va davr bilan yarim davr farqini bir jumlada yozing.' },
    { id: 'D1-2', points: { ilmiy: 5, asos: 3, misol: 2, aniqlik: 1 },
      answer: 'Ikkinchi talaba vaqt qadamini katta olgan, shuning uchun xatolik yig‘ilib boradi. Qadamni kichraytirish kerak.',
      good: 'Xatolik vaqt qadamiga bog‘liqligi to‘g‘ri aytilgan.',
      gap: 'Asosiy sabab — sonli usul farqi ochilmagan: oshkor Eyler usulida tebranish energiyasi har qadamda o‘sadi, Eyler–Kromer usulida esa chegaralangan qoladi.',
      advice: 'Ikki usulda tezlik va koordinata qaysi tartibda yangilanishini solishtiring, so‘ng laboratoriyada energiya grafigini qayta kuzating.' },
    { id: 'D1-3', points: { ilmiy: 5, asos: 4, misol: 3, aniqlik: 1 },
      answer: 'Og‘irlik kuchining qiyalik bo‘ylab tashkil etuvchisi mg·sinα ishqalanish kuchidan katta bo‘lsa, quti sirpanadi. Ishqalanish kuchi μmg ga teng. Dastur ikkisini if orqali solishtiradi.',
      good: 'Sirpanish sharti kuchlarni solishtirish orqali tushuntirilgan, dasturdagi tekshiruv ko‘rsatilgan.',
      gap: 'Ilmiy xato: qiya tekislikda normal reaksiya kuchi mg emas, N = mg·cosα. Shuning uchun eng katta ishqalanish kuchi μmg·cosα, sirpanish sharti esa tanα > μ.',
      advice: 'Erkin jism diagrammasini qayta chizib, barcha kuchlarni ikkala o‘qqa proyeksiyalang.' },
    { id: 'D1-4', points: { ilmiy: 8, asos: 6, misol: 4, aniqlik: 2 },
      answer: 'Yo‘q. Kod har kadrda bir xil masofa qo‘shgani uchun 120 FPS da jism 60 FPS dagidan ikki marta tez ketadi. x += v·Δt deb yozilsa, 200 px/s tezlik har qanday qurilmada bir xil bo‘ladi.',
      good: 'Sabab, yechim va son misoli to‘liq va to‘g‘ri berilgan.', gap: '', advice: '' },
    { id: 'D1-5', points: { ilmiy: 2, asos: 1, misol: 1, aniqlik: 0 },
      answer: '3,82 sutkada yarmi yemiriladi, demak 7,64 sutkada hammasi tugaydi. 10 kundan keyin radon qolmaydi.',
      good: 'Yarim yemirilish davrining birinchi bosqichi to‘g‘ri tushunilgan.',
      gap: 'Ilmiy xato: yemirilish chiziqli emas. Har davrda qolgan qismning yarmi yemiriladi: N/N₀ = 2^(−10/3,82) ≈ 0,16, ya’ni taxminan 16 % qoladi.',
      advice: 'Yemirilish qonunini qayta o‘qing, 1, 2 va 3 davrdan keyin qolgan ulushni jadvalga yozing.' }
  ] };

  const api = { validateVariant, grade, weakest, VARIANTS, SAMPLE };
  if (typeof module === 'object' && module.exports) { module.exports = api; return; }

  /* ---------- Sahifa ---------- */
  const KEY = 'ilimziyo_yozma_ish_demo';
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const tr = (key, fallback, params) => root.I18N ? root.I18N.t('exam.' + key, params || null, fallback)
    : fallback.replace(/\{(\w+)\}/g, (m, n) => (params && n in params ? params[n] : m));
  const criterionName = id => ({
    ilmiy: tr('critScience', 'Ilmiy to‘g‘rilik'), asos: tr('critReason', 'Asoslash va hisob'),
    misol: tr('critExample', 'Misol va metodika'), aniqlik: tr('critPrecision', 'Aniqlik va birliklar')
  }[id]);
  const variantName = v => tr('variantName', '{n}-variant (namuna)', { n: VARIANTS.indexOf(v) + 1 });
  const time = iso => new Date(iso).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' });

  let state = null;      // { group, variant, answers: {id: matn}, submitted?: {no, at} }
  let sampleOpen = false;

  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      return s && s.answers && VARIANTS.some(v => v.id === s.variant) ? s : null;
    } catch (e) { return null; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch (e) { return false; }
  }
  const current = () => VARIANTS.find(v => v.id === state.variant);
  const answered = () => current().questions.filter(q => (state.answers[q.id] || '').trim());

  function show(id, focus) {
    for (const s of ['yi-start', 'yi-write', 'yi-done', 'yi-sample']) $(s).hidden = s !== id;
    if (focus) { const h = $(id).querySelector('h2'); h.focus(); h.scrollIntoView({ block: 'start' }); }
  }

  function render(focus) {
    if (sampleOpen) { renderSample(); show('yi-sample', focus); }
    else if (!state) { renderStart(); show('yi-start', focus); }
    else if (state.submitted) { renderDone(); show('yi-done', focus); }
    else { renderWrite(); show('yi-write', focus); }
  }

  function renderStart() {
    $('yi-variants').innerHTML = VARIANTS.map(v => `<button type="button" class="yi-variant" data-variant="${v.id}">
      <strong>${esc(variantName(v))}</strong>
      <span>${esc(tr('variantMeta', '{n} ta savol · 100 ball', { n: v.questions.length }))}</span></button>`).join('');
  }

  function renderWrite() {
    const v = current();
    $('yi-write-title').textContent = variantName(v);
    $('yi-questions').innerHTML = v.questions.map((q, i) => `<div class="glass-panel yi-question">
      <div class="yi-qhead"><span class="badge badge-cyan">${esc(tr('questionNo', '{n}-savol', { n: i + 1 }))}</span>
      <span class="yi-max">${esc(tr('maxPoints', 'ko‘pi bilan {n} ball', { n: q.max }))}</span></div>
      <label for="a-${q.id}" lang="uz">${esc(q.text)}</label>
      <textarea id="a-${q.id}" data-q="${q.id}" rows="7" lang="uz"></textarea></div>`).join('');
    for (const t of $('yi-questions').querySelectorAll('textarea')) t.value = state.answers[t.dataset.q] || '';
    progress();
  }

  function progress(saved) {
    const n = answered().length, all = current().questions.length;
    $('yi-progress').textContent = tr('progress', 'Javob yozildi: {n} / {all}', { n, all });
    $('yi-bar').max = all; $('yi-bar').value = n;
    if (saved === undefined) return;
    $('yi-saved').textContent = saved ? tr('saved', 'Shu qurilmada saqlandi')
      : tr('notSaved', 'Saqlab bo‘lmadi: brauzer xotirasi yopiq. Javobni fayl yoki boshqa joyga nusxalang.');
    $('yi-saved').classList.toggle('yi-error', !saved);
  }

  const links = q => `<div class="yi-links"><a class="btn btn-primary btn-sm" href="${q.lecture}">${esc(tr('readLecture', '{n}-ma’ruzani o‘qish', { n: q.topic }))}</a>
    <a class="btn btn-secondary btn-sm" href="lab${q.topic}.html">${esc(tr('openLab', '{n}-laboratoriya', { n: q.topic }))}</a>
    <a class="btn btn-secondary btn-sm" href="mustaqil.html#mt-${String(q.topic).padStart(2, '0')}">${esc(tr('openTask', '{n}-mustaqil ish', { n: q.topic }))}</a></div>`;

  function renderDone() {
    $('yi-no').textContent = state.submitted.no;
    $('yi-at').textContent = time(state.submitted.at);
    $('yi-answers').innerHTML = current().questions.map((q, i) => {
      const a = (state.answers[q.id] || '').trim();
      return `<div class="glass-panel yi-question"><span class="badge badge-cyan">${esc(tr('questionNo', '{n}-savol', { n: i + 1 }))}</span>
        <p lang="uz"><strong>${esc(q.text)}</strong></p>
        <p class="yi-answer" lang="uz">${a ? esc(a) : `<em>${esc(tr('noAnswer', 'Javob yozilmagan'))}</em>`}</p>${links(q)}</div>`;
    }).join('');
  }

  function renderSample() {
    const v = VARIANTS.find(x => x.id === SAMPLE.variant), g = grade(v, SAMPLE);
    if (g.status !== 'ok') { $('yi-sample-body').textContent = tr('review', 'O‘qituvchi tekshiruvi talab etiladi'); return; }
    const part = (key, label, text) => text ? `<p><strong>${esc(tr(key, label))}</strong> <span lang="uz">${esc(text)}</span></p>` : '';
    $('yi-sample-body').innerHTML = `<div class="glass-panel yi-total"><span class="yi-score">${g.total} / 100</span>
      <span class="badge badge-amber">${esc(tr('prelim', 'Dastlabki baho, rasmiy emas'))}</span></div>` +
      v.questions.map((q, i) => {
        const r = SAMPLE.items[i];
        return `<div class="glass-panel yi-question"><div class="yi-qhead"><h3>${esc(tr('questionNo', '{n}-savol', { n: i + 1 }))}</h3>
          <strong>${g.questions[i].score} / ${q.max}</strong></div>
          <p lang="uz">${esc(q.text)}</p><p class="yi-answer" lang="uz">${esc(r.answer)}</p>
          <ul class="yi-criteria">${q.criteria.map(c => `<li><span>${esc(criterionName(c.id))}</span><b>${r.points[c.id]} / ${c.max}</b></li>`).join('')}</ul>
          ${part('good', 'To‘g‘ri qismlar:', r.good)}${part('gap', 'Kamchilik:', r.gap)}${part('advice', 'Tavsiya:', r.advice)}
          ${g.questions[i].score < q.max ? links(q) : ''}</div>`;
      }).join('') +
      `<div class="glass-panel"><h3>${esc(tr('planTitle', 'Qayta o‘rganish rejasi'))}</h3><ol class="yi-plan">${weakest(g).map(w => {
        const q = v.questions.find(x => x.id === w.id);
        return `<li><a href="${q.lecture}">${esc(tr('planItem', '{n}-ma’ruza: {lost} ball yo‘qotilgan', { n: q.topic, lost: w.max - w.score }))}</a></li>`;
      }).join('')}</ol></div>`;
  }

  function download() {
    const v = current();
    const lines = [tr('fileTitle', 'Yakuniy yozma ish — mashq rejimi (rasmiy topshiriq emas)'),
      variantName(v), tr('group', 'Guruh') + ': ' + state.group,
      state.submitted.no + ' · ' + time(state.submitted.at), ''];
    v.questions.forEach((q, i) => lines.push(`${i + 1}. ${q.text}`, '', (state.answers[q.id] || '').trim() || '—', ''));
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' }));
    a.download = state.submitted.no + '.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  $('yi-variants').addEventListener('click', e => {
    const b = e.target.closest('[data-variant]');
    if (!b) return;
    state = load() || { group: $('yi-group').value, variant: b.dataset.variant, answers: {} };
    const ok = save();
    render(true);
    if (!ok) progress(false);
  });

  $('yi-questions').addEventListener('input', e => {
    state.answers[e.target.dataset.q] = e.target.value;
    progress(save());
  });

  $('yi-finish').addEventListener('click', () => {
    const empty = current().questions.map((q, i) => (state.answers[q.id] || '').trim() ? 0 : i + 1).filter(Boolean);
    $('yi-empty').textContent = empty.length ? tr('emptyWarn', 'Javobsiz savollar: {list}.', { list: empty.join(', ') })
      : tr('allDone', 'Barcha savollarga javob yozilgan.');
    $('yi-empty').classList.toggle('yi-error', empty.length > 0);
    $('yi-dialog').showModal();
  });

  $('yi-dialog').addEventListener('close', () => {
    if ($('yi-dialog').returnValue !== 'ok' || state.submitted) return;
    const stored = load();
    if (stored && stored.submitted) state = stored; // boshqa oynada allaqachon yakunlangan
    else {
      state.submitted = { no: 'DEMO-' + Array.from(crypto.getRandomValues(new Uint8Array(4)), b => b.toString(16).padStart(2, '0')).join('').toUpperCase(), at: new Date().toISOString() };
      save();
    }
    render(true);
  });

  for (const b of document.querySelectorAll('[data-reset]')) b.addEventListener('click', () => {
    if (!confirm(tr('resetConfirm', 'Yozilgan javoblar shu qurilmadan o‘chiriladi. Davom etasizmi?'))) return;
    try { localStorage.removeItem(KEY); } catch (e) { /* xotira yopiq */ }
    state = null;
    render(true);
  });
  for (const b of document.querySelectorAll('[data-sample]')) b.addEventListener('click', () => { sampleOpen = true; render(true); });
  $('yi-sample-close').addEventListener('click', () => { sampleOpen = false; render(true); });
  $('yi-download').addEventListener('click', download);

  // Boshqa oynadagi o'zgarish shu oynada ham ko'rinadi: eski nusxa yangisini bosib ketmaydi.
  addEventListener('storage', e => { if (e.key === KEY || e.key === null) { state = load(); render(); } });
  document.addEventListener('i18n:change', () => render());

  state = load();
  render();
})(typeof window === 'undefined' ? globalThis : window);
