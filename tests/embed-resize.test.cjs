const test = require('node:test');
const assert = require('node:assert/strict');
const { isTrustedFrame } = require('../embed-resize.js');

const formId = 'w4R2Ad';
const frame = (src, dataTallySrc = false) => ({
  src,
  hasAttribute(name) { return name === 'data-tally-src' && dataTallySrc; }
});

test('accepts only the canonical direct Tally embed with dynamic height enabled', () => {
  assert.equal(isTrustedFrame(frame('https://tally.so/embed/w4R2Ad?dynamicHeight=1'), formId), true);
  assert.equal(isTrustedFrame(frame('https://tally.so/embed/w4R2Ad?dynamicHeight=0'), formId), false);
});

test('rejects foreign origins, other forms and automatic parameter-forwarding embeds', () => {
  assert.equal(isTrustedFrame(frame('https://evil.example/embed/w4R2Ad?dynamicHeight=1'), formId), false);
  assert.equal(isTrustedFrame(frame('https://tally.so/embed/other?dynamicHeight=1'), formId), false);
  assert.equal(isTrustedFrame(frame('https://tally.so/embed/w4R2Ad?dynamicHeight=1', true), formId), false);
  assert.equal(isTrustedFrame(frame('about:blank'), formId), false);
  assert.equal(isTrustedFrame(frame('https://tally.so/embed/w4R2Ad?dynamicHeight=1'), 'bad/id'), false);
});
