"use strict";
/* "Yakuniy yozma ish" sahifasi: ball hisobi, demo savollar manbasi, havolalar va maxfiylik. */
const test = require("node:test"), assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path");
const root = path.resolve(__dirname, "..");
const read = p => fs.readFileSync(path.join(root, p), "utf8");
const { validateVariant, grade, weakest, VARIANTS, DEMO, SAMPLE } = require("../js/yozma-ish.js");
const V = DEMO;
const result = f => ({ items: V.questions.map(q => ({ id: q.id, points: Object.fromEntries(q.criteria.map(c => [c.id, f(c, q)])) })) });

test("Har variant maksimumi 100, mezonlar yig'indisi savol maksimumiga teng", () => {
  for (const v of [DEMO, ...VARIANTS]) assert.deepEqual(validateVariant(v), []);
  const bad = structuredClone(V);
  bad.questions[0].max = 21;
  assert.equal(validateVariant(bad).length, 2);
  assert.equal(grade(bad, result(c => c.max)).status, "review");
});

test("Chegaralar: bo'sh javob 0, mukammal javob 100, jami = savollar yig'indisi", () => {
  assert.equal(grade(V, result(() => 0)).total, 0);
  assert.equal(grade(V, result(c => c.max)).total, 100);
  const g = grade(V, SAMPLE);
  assert.deepEqual(g.questions.map(q => q.score), [19, 11, 13, 20, 4]);
  assert.equal(g.total, 67);
  assert.deepEqual(weakest(g).map(q => q.id), ["D1-5", "D1-2", "D1-3"]);
  assert.deepEqual(weakest(grade(V, result(c => c.max))), []);
});

test("Nosoz natijada ball chiqmaydi, o'qituvchi tekshiruvi so'raladi", () => {
  const broken = [null, {}, { items: [] }];
  const change = f => { const r = result(c => c.max); f(r); broken.push(r); };
  change(r => { r.items[0].points.ilmiy = 9; });
  change(r => { r.items[0].points.ilmiy = -1; });
  change(r => { r.items[0].points.ilmiy = 1.5; });
  change(r => { r.items[0].points.ilmiy = "8"; });
  change(r => { delete r.items[0].points.misol; });
  change(r => { r.items[0].points.bonus = 5; });
  change(r => { r.items[1] = r.items[0]; });
  change(r => { r.items.pop(); });
  change(r => { r.total = 99; });
  for (const r of broken) {
    const g = grade(V, r);
    assert.equal(g.status, "review", JSON.stringify(r));
    assert.ok(!("total" in g));
  }
});

test("30 ta variant: 5 tadan topshiriq, har biri 20 ball, mavzular va matnlar takrorlanmaydi", () => {
  assert.equal(VARIANTS.length, 30);
  for (const v of VARIANTS) {
    assert.deepEqual(v.questions.map(q => q.max), [20, 20, 20, 20, 20]);
    assert.equal(new Set(v.questions.map(q => q.topic)).size, 5, v.id);
    for (const q of v.questions) for (const f of [q.lecture, `lab${q.topic}.html`]) assert.ok(fs.existsSync(path.join(root, f)), f);
  }
  assert.equal(new Set(VARIANTS.flatMap(v => v.questions.map(q => q.text))).size, 150);
});

test("Demo savollar darslikdagi ochiq matndan aynan olingan, havolalar haqiqiy bo'limga olib boradi", () => {
  for (const q of DEMO.questions) {
    const [file, anchor] = q.lecture.split("#");
    const html = read(file);
    assert.ok(html.includes(`<p>${q.text}</p>`), q.id + ": matn darslikda topilmadi");
    assert.ok(html.includes(`id="${anchor}"`), q.id + ": " + q.lecture);
    assert.ok(fs.existsSync(path.join(root, `lab${q.topic}.html`)));
    assert.ok(read("mustaqil.html").includes(`id="mt-${String(q.topic).padStart(2, "0")}"`));
  }
});

test("Sahifa rasmiy baholash emasligini aytadi, tarmoqqa hech narsa yubormaydi", () => {
  const html = read("yakuniy-yozma-ish.html"), js = read("js/yozma-ish.js") + read("js/yozma-ish-variantlar.js");
  assert.match(html, /ball qo‘yilmaydi/);
  assert.match(html, /baholash HEMIS platformasida/);
  assert.match(read("index.html"), /href="yakuniy-yozma-ish\.html"/);
  assert.doesNotMatch(js, /fetch\(|XMLHttpRequest|sendBeacon|WebSocket|api[_-]?key/i);
});
