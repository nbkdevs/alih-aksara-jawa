# alih-aksara-jawa

Pustaka dan CLI JavaScript untuk alih aksara Latin ⇄ [Aksara Jawa](https://alihaksarajawa.id/) (Unicode blok Javanese, U+A980–U+A9DF). Ringan, tanpa dependensi, jalan di Node.js dan di peramban.

> `ꦲꦤꦕꦫꦏ` = `hanacaraka`

Untuk mencoba langsung tanpa memasang apa pun, pakai konverter Aksara Jawa online di [alihaksarajawa.id](https://alihaksarajawa.id/). Paket ini membawa aturan alih aksara yang sama ke kode Anda.

## Pasang

```bash
npm install alih-aksara-jawa
# atau pakai CLI langsung:
npx alih-aksara-jawa "matur nuwun"
```

## Pemakaian

```js
const { keAksara, keLatin } = require('alih-aksara-jawa');
// atau: import { keAksara, keLatin } from 'alih-aksara-jawa';

keAksara('matur nuwun');            // 'ꦩꦠꦸꦂ ꦤꦸꦮꦸꦤ꧀'
keAksara('Yogyakarta');             // 'ꦪꦺꦴꦒꦾꦏꦂꦠ'
keAksara('Surabaya', { murda: true }); // huruf kapital memakai aksara murda
keAksara('ibu', { swara: true });   // vokal awal kata memakai aksara swara
keLatin('ꦲꦤꦕꦫꦏ');                 // 'hanacaraka'
```

### CLI

```bash
aksara-jawa "sugeng enjang"        # Latin -> Aksara Jawa
aksara-jawa --balik "ꦲꦤꦕꦫꦏ"       # Aksara Jawa -> Latin
aksara-jawa --murda "Surabaya"     # murda untuk huruf kapital
echo "sampun" | aksara-jawa        # dari stdin
```

## Aturan yang dipakai

| Kasus | Cara penulisan |
|---|---|
| Aksara dasar | 20 aksara Hanacaraka (ha na ca ra ka … nga), vokal bawaan *a* |
| Vokal | wulu (i), suku (u), taling (é/è), taling tarung (o), pepet (e) |
| Konsonan akhir | `-ng` → cecak, `-r` → layar, `-h` → wignyan, lainnya → pangkon |
| Gugus konsonan | pangkon + aksara berikutnya (membentuk pasangan saat dirender); `-ya-` → pengkal, `-ra-` → cakra, `-re-` → keret |
| Rekan | f, z, v, kh, sy, dz, gh memakai cecak telu |
| Angka dan tanda | angka 0–9, koma dan titik menjadi tanda Jawa |

Huruf **e** tanpa tanda dibaca **pepet**; tulis **é** atau **è** untuk taling. Alih aksara hanya mengubah sistem tulisan, bukan menerjemahkan makna. Pilihan ejaan untuk nama, kata serapan, dan bunyi e dapat berbeda menurut kata dan pedoman, jadi periksa hasilnya untuk keperluan penting.

Arah balik (Aksara Jawa → Latin) membaca vokal di awal kata yang ditulis dengan aksara ha sebagai `ha…`, karena kedua tulisan itu tidak dapat dibedakan tanpa konteks kata.

Agar aksara tampil dengan benar, perangkat perlu font yang mendukung Aksara Jawa, misalnya Noto Sans Javanese. Lihat [panduan Aksara Jawa](https://alihaksarajawa.id/) bila tampil sebagai kotak.

## Coba tanpa memasang

Ingin mencoba dulu di peramban? Buka [Space Alih Aksara Jawa di Hugging Face](https://huggingface.co/spaces/iamnazzal/alih-aksara-jawa). Halaman paket di npm: [alih-aksara-jawa](https://www.npmjs.com/package/alih-aksara-jawa).

## Tes

```bash
npm test
```

## Lisensi

MIT. Dibuat oleh Alih Aksara Jawa.
