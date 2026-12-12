"use strict";
// Formulalarni ovozlashtirish (TeX → so'z) testlari: js/yaf-voice.js dagi tex2words funksiyasi alohida ishga tushiriladi.
const test = require("node:test"), assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const src = fs.readFileSync(path.join(__dirname, "..", "js", "yaf-voice.js"), "utf8");
const start = src.indexOf("const DICT = {"), end = src.indexOf("function textOf(");
assert.ok(start > 0 && end > start, "tex2words bloki topilmadi");
const ctx = {};
vm.runInNewContext(src.slice(start, end) + "\nthis.tex2words = tex2words; this.UNKNOWN = UNKNOWN;", ctx);
const say = (tex, lang) => ctx.tex2words(tex, lang);

test("oddiy formulalar uch tilda", () => {
  assert.equal(say("F = ma", "en"), "F equals ma");
  assert.equal(say("F = ma", "ru"), "F равно ma");
  assert.equal(say("F = ma", "uz"), "F teng ma");
  assert.match(say("E = mc^2", "en"), /E equals mc squared/);
  assert.match(say("E = mc^2", "ru"), /в квадрате/);
  assert.match(say("v = \\lambda \\nu", "en"), /v equals lambda nu/);
  assert.match(say("v = \\lambda \\nu", "ru"), /лямбда ню/);
});

test("kasrlar va ichma-ich ildizlar", () => {
  assert.match(say("\\frac{a}{b}", "en"), /a, over b/);
  assert.match(say("\\frac{\\frac{1}{2}}{3}", "en"), /1, over 2, over 3/);
  assert.match(say("\\sqrt{\\sqrt{x}}", "en"), /square root of square root of x/);
  assert.match(say("T = 2\\pi\\sqrt{\\frac{L}{g}}", "uz"), /T teng 2 pi kvadrat ildiz ostida L, bo‘lingan g/);
});

test("manfiy darajalar va ilmiy sonlar", () => {
  assert.match(say("10^{-6}", "en"), /10 to the power minus 6/);
  assert.match(say("3 \\times 10^{8}", "ru"), /3 умножить на 10 в степени 8/);
  assert.match(say("10^{-6}", "uz"), /10 ning minus 6-darajasi/);
  assert.match(say("\\pm 0.05", "en"), /plus or minus 0.05/);
});

test("yunon harflari uch tilda", () => {
  for (const [g, uz, ru, en] of [["alpha", "alfa", "альфа", "alpha"], ["omega", "omega", "омега", "omega"], ["rho", "ro", "ро", "rho"], ["mu", "myu", "мю", "mu"], ["Delta", "delta", "дельта", "delta"]]) {
    assert.equal(say("\\" + g, "uz"), uz); assert.equal(say("\\" + g, "ru"), ru); assert.equal(say("\\" + g, "en"), en);
  }
});

test("hosila, integral, vektor, matritsa", () => {
  assert.match(say("\\frac{dv}{dt}", "en"), /dv, over dt/);
  assert.match(say("\\int_0^T f\\,dt", "en"), /integral from 0 to T f dt/);
  assert.match(say("\\int_0^T f\\,dt", "ru"), /интеграл от 0 до T/);
  assert.match(say("\\int_0^T f\\,dt", "uz"), /0 dan T gacha integral/);
  assert.match(say("\\sum_{i=1}^{N} x_i", "en"), /sum from i equals 1 to N x i/);
  assert.match(say("\\vec{F} = m\\vec{a}", "en"), /vector F equals m vector a/);
  assert.match(say("\\vec{F}", "ru"), /вектор F/);
  assert.match(say("\\nabla \\cdot \\vec{E}", "en"), /nabla times vector E/);
  assert.match(say("\\dot{x}", "en"), /x dot/);
  assert.match(say("\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}", "en"), /matrix: a, b; c, d; end of matrix/);
  assert.match(say("\\partial_t u", "en"), /partial t u/);
});

test("trigonometriya va boshqa funksiyalar", () => {
  assert.match(say("\\sin\\theta", "en"), /sine theta/);
  assert.match(say("\\cos\\omega t", "ru"), /косинус омега t/);
  assert.match(say("\\lim_{x \\to 0}", "en"), /limit x tends to 0/);
  assert.match(say("a \\neq b", "en"), /a is not equal to b/);
  assert.match(say("a \\implies b", "ru"), /a следовательно b/);
  assert.match(say("\\mathcal{O}(\\Delta t)", "en"), /O delta t/);
  assert.match(say("\\langle E \\rangle", "uz"), /^E$/);
});

test("noma'lum TeX buyruqlari yashirin tashlab ketilmaydi, ro'yxatga olinadi", () => {
  ctx.UNKNOWN.clear();
  const out = say("\\foobar x", "en");
  assert.match(out, /foobar x/);
  assert.ok(ctx.UNKNOWN.has("foobar"));
});
