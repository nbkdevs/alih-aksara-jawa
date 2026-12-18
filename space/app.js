(function () {
  'use strict';
  var A = window.AlihAksara;
  var $ = function (id) { return document.getElementById(id); };
  var masuk = $('masuk'), hasil = $('hasil'), info = $('info');
  var arah = 'lj'; // lj: Latin -> Jawa, jl: Jawa -> Latin
  var ukuran = 28, infoTimer = null;
  var contoh = { lj: ['Hanacaraka', 'Matur nuwun', 'Yogyakarta', 'Sugeng enjang'], jl: ['ꦲꦤꦕꦫꦏ', 'ꦩꦠꦸꦂ ꦤꦸꦮꦸꦤ꧀', 'ꦪꦺꦴꦒꦾꦏꦂꦠ'] };
  var contohIdx = 0;

  function say(msg) {
    info.textContent = msg;
    clearTimeout(infoTimer);
    infoTimer = setTimeout(function () { info.textContent = 'Hasil saran · periksa kembali'; }, 2200);
  }

  function perbarui() {
    var t = masuk.value;
    var h = arah === 'lj'
      ? A.keAksara(t, { murda: $('o-murda').checked, swara: $('o-swara').checked })
      : A.keLatin(t);
    hasil.value = h;
    var n = Array.from(t).length;
    var kata = t.trim() ? t.trim().split(/\s+/).length : 0;
    $('hitung').textContent = n + ' karakter · ' + kata + ' kata';
  }

  function aturArah(baru) {
    arah = baru;
    var lj = arah === 'lj';
    $('arah-lj').setAttribute('aria-pressed', String(lj));
    $('arah-jl').setAttribute('aria-pressed', String(!lj));
    $('label-masuk').textContent = lj ? 'Teks Latin' : 'Teks Aksara Jawa';
    $('label-hasil').textContent = lj ? 'Hasil Aksara Jawa' : 'Hasil Latin';
    masuk.placeholder = lj ? 'mis. Sugeng enjang, matur nuwun' : 'mis. ꦱꦸꦒꦼꦁ ꦌꦚ꧀ꦗꦁ';
    masuk.classList.toggle('jawa', !lj);
    masuk.lang = lj ? 'id' : 'jv';
    hasil.classList.toggle('jawa', lj);
    hasil.lang = lj ? 'jv' : 'id';
    $('opsi').hidden = !lj;
    contohIdx = 0;
    perbarui();
  }

  function aturUkuran(px) {
    ukuran = Math.max(16, Math.min(56, px));
    document.documentElement.style.setProperty('--ukuran', ukuran + 'px');
  }

  $('arah-lj').addEventListener('click', function () { aturArah('lj'); });
  $('arah-jl').addEventListener('click', function () { aturArah('jl'); });
  $('tukar').addEventListener('click', function () {
    var h = hasil.value;
    aturArah(arah === 'lj' ? 'jl' : 'lj');
    masuk.value = h;
    perbarui();
    masuk.focus();
  });
  masuk.addEventListener('input', perbarui);
  $('o-murda').addEventListener('change', perbarui);
  $('o-swara').addEventListener('change', perbarui);
  $('hapus').addEventListener('click', function () { masuk.value = ''; perbarui(); masuk.focus(); });
  $('contoh').addEventListener('click', function () {
    var d = contoh[arah];
    masuk.value = d[contohIdx % d.length];
    contohIdx++;
    perbarui();
  });
  $('besar').addEventListener('click', function () { aturUkuran(ukuran + 4); });
  $('kecil').addEventListener('click', function () { aturUkuran(ukuran - 4); });
  $('salin').addEventListener('click', function () {
    if (!hasil.value) { say('Belum ada hasil untuk disalin.'); return; }
    var done = function () { say('Tersalin ke papan klip.'); };
    var fallback = function () {
      hasil.focus(); hasil.select();
      try { document.execCommand('copy') ? done() : say('Gagal menyalin. Salin manual (Ctrl+C).'); }
      catch (e) { say('Gagal menyalin. Salin manual (Ctrl+C).'); }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(hasil.value).then(done, fallback);
    else fallback();
  });

  aturArah('lj');
})();
