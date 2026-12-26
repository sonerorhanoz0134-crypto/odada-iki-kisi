// Müzik çalar: her vakanın kendi parçası muzik/<id>.mp3. Dosyalar araclar/muzik.py ile (ACE-Step 1.5) üretildi, özgündür.
// Açılış filminde başlar, oyunda kesilmeden sürer; bitmesine az kala baştan girer, arada boşluk kalmaz.
globalThis.Calgi = (() => {
  const DUZEY = .6, BIN = 2.6; // genel düzey, iki tur arasında üst üste binen saniye
  const MEKAN = ['kosk', 'vapur', 'yayla', 'gazete', 'okul', 'otel', 'tiyatro', 'kosu']; // oyuncunun yaptığı vakalar, Atolye.MEKAN sırası
  // kendi parçası hazır olanlar; ötekiler çalgısı en yakın olanı kullanır. Yeni dosya eklenince adını buraya yaz.
  const HAZIR = new Set('ada akademi antika bag bakkal banka berber casus cicek ciftlik degirmen eczane fener film firin galeri gazete gizli gozlemevi hamam hastane istasyon kamp kazi kitapci kosk kosu kumarhane laboratuvar liman manastir metro muze okul operada otel pansiyon pastane piknik radyo saatci saray sirk terzihane tiyatro tren ucak uzay vapur yali yayla yilbasi'.split(' ')), YAKIN = { kutu: 'saatci', marimba: 'cicek', piyano: 'kitapci', ud: 'bag', akordeon: 'terzihane', org: 'pansiyon', tel: 'kosk' };
  const ad = v => { const x = v.ozelVaka ? MEKAN[v.mekan] || 'kosk' : v.id, F = Acilis.FILM[x]; return HAZIR.has(x) ? x : YAKIN[F && F.ses && F.ses.calgi] || 'kosk'; };
  let l = [], id = '', acik = true, kisik = 1, zmn = 0;
  const ekle = (x, ses) => { const a = new Audio(`muzik/${x}.mp3`); a.preload = 'auto'; a.volume = ses; const o = { a, x, ses, son: false, dolu: false }; l.push(o); cal(o); return o; };
  const cal = o => { if (document.hidden) return; const s = o.a.play(); if (s) s.catch(() => { }); };
  const sil = o => { o.a.pause(); o.a.removeAttribute('src'); o.a.load(); l.splice(l.indexOf(o), 1); };
  function adim() { // saniyede 25 kez: düzeyler yumuşak değişir, tur sonu yaklaşınca yenisi girer
    for (const o of [...l]) {
      const h = o.son || !acik ? 0 : DUZEY * kisik, f = h - o.ses; o.ses += Math.sign(f) * Math.min(Math.abs(f), o.son ? .03 : .018); o.a.volume = Math.max(0, Math.min(1, o.ses));
      if ((o.son || !acik) && o.ses < .004 || o.a.ended) { sil(o); continue; }
      if (!o.son && !o.dolu && o.a.duration > 9 && o.a.currentTime > o.a.duration - BIN) { o.dolu = true; ekle(o.x, o.ses); }
    }
    if (!l.length) { clearInterval(zmn); zmn = 0; }
  }
  const calis = () => { if (!zmn) zmn = setInterval(adim, 40); };
  document.addEventListener('visibilitychange', () => { for (const o of l) document.hidden ? o.a.pause() : cal(o); });
  return {
    basla(v) { const x = ad(v); if (!acik) return; kisik = 1; if (id === x && l.some(o => !o.son)) return; for (const o of l) o.son = true; id = x; ekle(x, 0); calis(); },
    dur() { id = ''; for (const o of l) o.son = true; }, kis(k) { kisik = k; },
    ayar(a) { if (a === acik) return; acik = a; if (!a) id = ''; }, ad, _l: () => l, get durum() { return l.map(o => ({ x: o.x, t: o.a.currentTime, sure: o.a.duration, ses: o.ses, calar: !o.a.paused, son: o.son, hata: o.a.error && o.a.error.code })); }
  };
})();
