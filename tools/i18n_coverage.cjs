// Tarjima qamrovi (render qilingan mazmun bo'yicha): UZ sahifadagi har bir tarjima birligi RU va EN lug'atida bormi.
// Foydalanish: npx http-server -p 8080 . &  node tools/i18n_coverage.cjs . 8080 docs/TRANSLATION_COVERAGE.json
// KATEX_DIR=<katex/dist> berilsa KaTeX CDN o'rniga lokal nusxa ishlatiladi (tarmoq cheklangan muhit uchun).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), vm = require('vm');
const [ROOT, PORT, OUT] = process.argv.slice(2);
const KATEX = process.env.KATEX_DIR || '';
const boot = fs.readFileSync(path.join(ROOT, 'js/i18n-boot.js'), 'utf8');
const IDS = JSON.parse(boot.match(/\/\*PAGE_DICTS\*\/(\[[^\]]*\])/)[1]);
const dict = (l, id) => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, `locales/pages/${l}/${id}.js`), 'utf8'), c); return c.window.I18N_PAGE; };
(async () => {
  const br = await chromium.launch(); const res = {};
  for (const id of IDS) {
    const file = id.startsWith('sims-') ? 'sims/' + id.slice(5) + '.html' : id + '.html';
    const ctx = await br.newContext();
    await ctx.route(/^https?:\/\/(?!localhost)/, r => {
      const m = r.request().url().match(/cdn\.jsdelivr\.net\/npm\/katex@[^/]+\/dist\/(.*)$/);
      if (!m || !KATEX) return m ? r.continue() : r.abort();
      const fp = path.join(KATEX, m[1]); return fs.existsSync(fp) ? r.fulfill({ path: fp, headers: { 'access-control-allow-origin': '*' } }) : r.fulfill({ status: 404 });
    });
    await ctx.addInitScript(() => { try { localStorage.setItem('site_lang', 'uz'); } catch (e) {} });
    const pg = await ctx.newPage();
    await pg.goto(`http://localhost:${PORT}/${file}`, { waitUntil: 'load' }); await pg.waitForTimeout(1000);
    await pg.addScriptTag({ path: path.join(ROOT, 'js/i18n-content.js') });
    const units = await pg.evaluate(() => {
      if (!window.I18NContent) return null;
      const out = []; window.I18NContent.collect(document.body, out);
      const el = u => (u.node.nodeType === 1 ? u.node : u.node.parentElement);
      // data-i18n* elementlar umumiy lug'at (locales/*.json) orqali tarjima qilinadi
      return out.filter(u => !(u.type === 'attr' ? u.node.hasAttribute('data-i18n-attr') : el(u).closest('[data-i18n],[data-i18n-html]')))
        .map(u => ({ key: u.key, src: u.src.replace(/<[^>]+>/g, '').slice(0, 100), full: u.src, type: u.type }));
    });
    if (!units) { res[id] = { error: 'I18NContent missing' }; await ctx.close(); continue; }
    const ru = dict('ru', id), en = dict('en', id);
    // locales/content dagi yozuv tarjimasi manba bilan bir xil bo'lsa (formula, manba, nom) lug'atga tushmaydi — bu ham tarjima qilingan hisoblanadi
    const cp = path.join(ROOT, `locales/content/${id}.json`);
    const same = new Set(fs.existsSync(cp) ? JSON.parse(fs.readFileSync(cp, 'utf8')).map(e => e.k) : []);
    const has = (d, k) => (d.h && k in d.h) || (d.s && k in d.s) || same.has(k);
    const keyed = units.filter(u => /[A-Za-zЀ-ӿ]{3}/.test(u.src));
    const missRu = keyed.filter(u => !has(ru, u.key)), missEn = keyed.filter(u => !has(en, u.key));
    res[id] = { units: keyed.length, missingRu: missRu.length, missingEn: missEn.length, missingEnKeys: missEn.map(u => u.key), missing: process.env.FULL ? [...new Map(missRu.concat(missEn).map(u => [u.key, { k: u.key, s: u.full, type: u.type }])).values()] : undefined, sample: missEn.slice(0, 4).map(u => u.src) };
    await ctx.close(); process.stderr.write('.');
  }
  await br.close();
  const tot = Object.values(res).reduce((a, v) => ({ units: a.units + (v.units || 0), ru: a.ru + (v.missingRu || 0), en: a.en + (v.missingEn || 0) }), { units: 0, ru: 0, en: 0 });
  res._total = { units: tot.units, ruCoverage: +(100 - 100 * tot.ru / tot.units).toFixed(1), enCoverage: +(100 - 100 * tot.en / tot.units).toFixed(1) };
  fs.writeFileSync(OUT, JSON.stringify(res, null, 1)); console.log(JSON.stringify(res._total));
})();
