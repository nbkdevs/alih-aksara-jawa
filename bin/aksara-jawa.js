#!/usr/bin/env node
'use strict';
const { keAksara, keLatin, version } = require('../src/index.js');
const fs = require('fs');

const bantuan = `alih-aksara-jawa ${version} — alih aksara Latin <-> Aksara Jawa

Pemakaian:
  aksara-jawa [opsi] "teks Latin"          Latin -> Aksara Jawa
  aksara-jawa --balik "ꦲꦤꦕꦫꦏ"             Aksara Jawa -> Latin
  echo "matur nuwun" | aksara-jawa         baca dari stdin

Opsi:
  -b, --balik     arah balik (Aksara Jawa -> Latin)
  -m, --murda     pakai aksara murda untuk huruf kapital (N K T S P G B)
  -s, --swara     pakai aksara swara untuk vokal di awal kata
  -v, --versi     tampilkan versi
  -h, --bantuan   tampilkan bantuan

Catatan: huruf e tanpa tanda dibaca pepet; tulis é atau è untuk taling.`;

const args = process.argv.slice(2);
const opsi = { murda: false, swara: false };
let balik = false;
const teks = [];
for (const a of args) {
  if (a === '-h' || a === '--bantuan' || a === '--help') { console.log(bantuan); process.exit(0); }
  else if (a === '-v' || a === '--versi' || a === '--version') { console.log(version); process.exit(0); }
  else if (a === '-b' || a === '--balik') balik = true;
  else if (a === '-m' || a === '--murda') opsi.murda = true;
  else if (a === '-s' || a === '--swara') opsi.swara = true;
  else teks.push(a);
}
function jalan(t) {
  process.stdout.write((balik ? keLatin(t) : keAksara(t, opsi)) + '\n');
}
if (teks.length) jalan(teks.join(' '));
else if (process.stdin.isTTY) { console.log(bantuan); }
else jalan(fs.readFileSync(0, 'utf8').replace(/\n$/, ''));
