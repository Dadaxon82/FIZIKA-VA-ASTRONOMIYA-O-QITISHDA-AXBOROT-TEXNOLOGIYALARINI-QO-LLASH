const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const vm = require('vm');

const win = { addEventListener() {} };
vm.runInNewContext(fs.readFileSync(__dirname + '/../js/a11y.js', 'utf8'), { window: win });
const { ratio, adjust, rgba } = win.ILIMZIYO_A11Y;

test('contrast ratio matches WCAG reference values', () => {
  assert.strictEqual(Math.round(ratio([0, 0, 0], [255, 255, 255])), 21);
  assert.strictEqual(ratio([255, 255, 255], [255, 255, 255]), 1);
});

test('pastel text on light background is darkened to 4.5:1', () => {
  const out = adjust([186, 230, 253], [255, 255, 255], 4.5); // #BAE6FD on white
  assert.ok(ratio(out, [255, 255, 255]) >= 4.5);
});

test('dark text on dark panel is lightened to 4.5:1', () => {
  const out = adjust([17, 24, 43], [6, 9, 17], 4.5); // #11182B on #060911
  assert.ok(ratio(out, [6, 9, 17]) >= 4.5);
});

test('rgba() parser handles both syntaxes', () => {
  assert.deepStrictEqual([...rgba('rgb(1, 2, 3)')], [1, 2, 3, 1]);
  assert.deepStrictEqual([...rgba('rgba(1, 2, 3, 0.5)')], [1, 2, 3, 0.5]);
  assert.strictEqual(rgba('transparent'), null);
});
