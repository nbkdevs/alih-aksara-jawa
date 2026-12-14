'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { keAksara, keLatin } = require('../src/index.js');

const KASUS = [
  ['hanacaraka', 'ꦲꦤꦕꦫꦏ'],
  ['datasawala', 'ꦢꦠꦱꦮꦭ'],
  ['padhajayanya', 'ꦥꦝꦗꦪꦚ'],
  ['magabathanga', 'ꦩꦒꦧꦛꦔ'],
  ['matur nuwun', 'ꦩꦠꦸꦂ ꦤꦸꦮꦸꦤ꧀'],
  ['sampun', 'ꦱꦩ꧀ꦥꦸꦤ꧀'],
  ['mangkat', 'ꦩꦁꦏꦠ꧀'],
  ['tanggal', 'ꦠꦁꦒꦭ꧀'],
  ['nggih', 'ꦔ꧀ꦒꦶꦃ'],
  ['kraton', 'ꦏꦿꦠꦺꦴꦤ꧀'],
  ['putra', 'ꦥꦸꦠꦿ'],
  ['sastra', 'ꦱꦱ꧀ꦠꦿ'],
  ['karya', 'ꦏꦂꦪ'],
  ['yogyakarta', 'ꦪꦺꦴꦒꦾꦏꦂꦠ'],
  ['kréta', 'ꦏꦿꦺꦠ'],
  ['sugeng', 'ꦱꦸꦒꦼꦁ'],
  ['bahasa', 'ꦧꦲꦱ'],
];

for (const [lat, jw] of KASUS) {
  test(`keAksara: ${lat}`, () => assert.equal(keAksara(lat), jw));
}
test('keLatin: kasus balik kembali ke Latin (kecuali ha-pembawa)', () => {
  for (const [lat, jw] of KASUS) assert.equal(keLatin(jw), lat);
});
test('murda untuk huruf kapital', () => {
  assert.equal(keAksara('Surabaya', { murda: true })[0], '\uA9AF');
  assert.equal(keAksara('Surabaya')[0], '\uA9B1');
  assert.equal(keAksara('Pak Gito', { murda: true }).codePointAt(4), 0xA993);
});
test('angka dan tanda baca', () => {
  assert.equal(keAksara('2026'), '꧒꧐꧒꧖');
  assert.equal(keAksara('ya,'), 'ꦪ꧈');
  assert.equal(keLatin('꧒꧐꧒꧖'), '2026');
});
test('rekan (f, z, kh)', () => {
  assert.equal(keAksara('fatwa'), 'ꦥ꦳ꦠ꧀ꦮ');
  assert.equal(keLatin('ꦥ꦳ꦠ꧀ꦮ'), 'fatwa');
});
test('swara untuk vokal awal kata', () => {
  assert.equal(keAksara('ibu', { swara: true })[0], '\uA986');
  assert.equal(keAksara('ibu')[0], '\uA9B2');
});
test('semua keluaran di blok Jawa atau spasi/tanda umum', () => {
  const j = keAksara('Sugeng enjang, kula Budi saking Surabaya 2026.');
  for (const c of j) { const cp = c.codePointAt(0); assert.ok(c === ' ' || (cp >= 0xA980 && cp <= 0xA9DF), c); }
});
test('string kosong dan karakter asing', () => {
  assert.equal(keAksara(''), '');
  assert.equal(keAksara('@#'), '@#');
});
