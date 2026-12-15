const test = require('node:test');
const assert = require('node:assert/strict');
const { buildEmbedUrl, buildFullFormUrl, verifiedShapeSlug } = require('../attribution.js');

const slug = 'p-' + 'a'.repeat(32);
const query = (page) => new URL(buildEmbedUrl(page)).searchParams;
const base = 'https://funding-any-reason.vercel.app/';

test('direct traffic preserves Tally embed options without manufactured attribution', () => {
  const url = new URL(buildEmbedUrl(base));
  assert.equal(url.origin, 'https://tally.so');
  assert.equal(url.pathname, '/embed/w4R2Ad');
  assert.equal(url.searchParams.get('dynamicHeight'), '1');
  assert.equal(url.searchParams.has('referral_code'), false);
  assert.equal(url.searchParams.has('partner_id'), false);
});

test('valid PCC studio slug becomes only the referral_code hidden value', () => {
  assert.equal(query(base + '?ref=' + slug).get('referral_code'), slug);
  assert.equal(query(base + '?referral_code=' + slug).get('referral_code'), slug);
  assert.equal(query(base + '?ref=' + slug + '&referral_code=' + slug).get('referral_code'), slug);
  assert.equal(query(base + '?ref=' + slug).has('ref'), false);
});

test('a URL never proves partner identity and does not forward unapproved fields', () => {
  const params = query(base + '?ref=' + slug + '&partner_id=claimed&email=private%40example.com&session_id=someone-else&token=secret&ssn=123');
  assert.equal(params.get('referral_code'), slug);
  for (const key of ['partner_id', 'email', 'session_id', 'token', 'ssn', 'source', 'originPage']) {
    assert.equal(params.has(key), false, key + ' leaked');
  }
});

test('duplicate or conflicting studio claims fail closed', () => {
  for (const value of [
    '?ref=' + slug + '&ref=' + slug,
    '?ref=' + slug + '&referral_code=p-' + 'b'.repeat(32),
    '?referral_code=' + slug + '&referral_code=' + slug,
    '?ref=other',
    '?ref=p-' + 'A'.repeat(32),
    '?ref=' + slug + '%0A'
  ]) {
    assert.equal(query(base + value).has('referral_code'), false, value);
  }
  assert.equal(verifiedShapeSlug(new URLSearchParams('ref=' + slug)), slug);
});

test('UTM parameters are forwarded only if unique and safe, preserving URL encoding', () => {
  const params = query(base + '?utm_source=Partner+News&utm_medium=email&utm_campaign=Holiday%2F2026&utm_content=CTA%2Bfooter');
  assert.deepEqual(['utm_source','utm_medium','utm_campaign','utm_content'].map(k => params.get(k)), [
    'Partner News', 'email', 'Holiday/2026', 'CTA+footer'
  ]);
  assert.equal(query(base + '?utm_source=one&utm_source=two').has('utm_source'), false);
  assert.equal(query(base + '?utm_campaign=' + encodeURIComponent('<img src=x>')).has('utm_campaign'), false);
  assert.equal(query(base + '?utm_medium=' + 'a'.repeat(101)).has('utm_medium'), false);
});

test('unapproved link claims never become canonical partner IDs', () => {
  const params = query(base + '?partner_id=anyone&referral_code=plain-code');
  assert.equal(params.has('partner_id'), false);
  assert.equal(params.has('referral_code'), false);
});

test('full-screen form fallback retains only sanitized attribution', () => {
  const url = new URL(buildFullFormUrl(base + '?ref=' + slug + '&utm_source=Partner+News&email=private%40example.com&partner_id=forged'));
  assert.equal(url.origin, 'https://tally.so');
  assert.equal(url.pathname, '/r/w4R2Ad');
  assert.equal(url.searchParams.get('referral_code'), slug);
  assert.equal(url.searchParams.get('utm_source'), 'Partner News');
  for (const key of ['email', 'partner_id', 'ref', 'alignLeft', 'dynamicHeight']) {
    assert.equal(url.searchParams.has(key), false, key + ' leaked');
  }
});
