// Günün davası, sınırsız vaka, dedektif kartı ve başarımlar. Yalnızca kayda bakıp hesap yapar; ekranı oyun.js çizer.
// kayit.gun[gün] ve kayit.snr[vaka]: [süre, ipucu, aynı gün mü]. kayit.sonsuz: açık olan sınırsız vakanın paketi.
globalThis.Gunluk = (() => {
  const G0 = Date.UTC(2026, 0, 1) / 864e5, gunNo = (t = new Date()) => Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) / 864e5 - G0;
  const tarih = g => new Date((g + G0) * 864e5).toLocaleDateString(globalThis.Dil && Dil.en ? 'en-GB' : 'tr-TR', { timeZone: 'UTC', day: 'numeric', month: 'long' });
  const bellek = {};
  function vaka(g) { // g. günün vakası
    if (!Number.isInteger(g) || g < 0 || g > gunNo() + 1) return null; if (bellek[g]) return bellek[g];
    const [h, p] = GUNLUK[g % GUNLUK.length], v = Atolye.coz2(p); if (!v) return null; const V = v.kisiler[v.n - 1].ad, A = v.kisiler[katili(v)].ad;
    Object.assign(v, Hikaye.yazi(h, v.mekan, V, A), { id: 'g' + g, gun: g }); if (globalThis.Dil) Dil.vaka(v); return bellek[g] = v;
  }
  const katili = v => { const y = Mantik.coz(v, Mantik.gercek(v)).D.map(d => d[0]), h = Mantik.hazirla(v); return y.findIndex((c, p) => p < v.n - 1 && h.oda[c] === h.oda[y[v.n - 1]]); };
  const ZOR = [['Çok kolay', 5, 'yok'], ['Kolay', 6, ''], ['Orta', 7, ''], ['Zor', 8, ''], ['Uzman', 9, '']];
  // sınırsız vaka: adım adım kurar (her adımda yield), sonunda vaka verir
  function* yeni(z) {
    const r = n => Math.floor(Math.random() * n), [, n, k] = ZOR[z];
    for (let d = 0; d < 8; d++) {
      const kural = k || ['yok', 'yok', 'karanlik', 'kilit', n < 8 ? 'yalanci' : 'yok'][r(5)], x = Hikaye.taslak(r, n, d > 3 ? 'yok' : kural), it = Atolye.yap(x.f, r(1e9), 1500); let q; do { q = it.next(); if (!q.done) yield; } while (!q.done);
      if (!q.value) continue; const v = q.value, p = [...v.paket], y = Hikaye.yazi(x.h, v.mekan, v.kisiler[n - 1].ad, v.kisiler[katili(v)].ad); p[1] = y.ad; p[3] = y.giris; p[4] = y.son; p[5] = y.nesne; const s = Atolye.coz2(p); if (s) return s;
    }
    return null;
  }
  const coz = k => k && k.bitti && k.devir !== 'sonuc';
  function seri(gun, bugun = gunNo()) { let s = 0, g = gun[bugun] && gun[bugun][2] ? bugun : bugun - 1; while (gun[g] && gun[g][2]) { s++; g--; } return s; }
  function ozet(k) {
    const ana = VAKALAR.filter(v => coz(k.vaka[v.id])), gun = Object.values(k.gun || {}), snr = Object.values(k.snr || {}), ek = [GIZLI, BONUS].filter(v => coz(k.vaka[v.id])), ozel = Object.keys(k.vaka).filter(i => /^o/.test(i) && coz(k.vaka[i]) && !(k.snr || {})[i]);
    const hepsi = [...[...ana, ...ek].map(v => [k.vaka[v.id].sure, k.vaka[v.id].ipucu]), ...ozel.map(i => [k.vaka[i].sure, k.vaka[i].ipucu]), ...gun, ...snr].map(([a, b]) => [+a || 0, +b || 0]), sureler = hepsi.map(x => x[0]).filter(x => x > 9);
    return { top: hepsi.length, ana, gun: gun.length, snr: snr.length, ipsiz: hepsi.filter(x => !x[1]).length, enIyi: sureler.length ? Math.min(...sureler) : 0, ort: sureler.length ? Math.round(sureler.reduce((a, b) => a + b, 0) / sureler.length) : 0, seri: seri(k.gun || {}), enSeri: Math.max(k.enSeri || 0, seri(k.gun || {})), gizli: ek.includes(GIZLI), bonus: ek.includes(BONUS), hepsi };
  }
  const RUTBE = [[0, 'Stajyer'], [3, 'Dedektif yardımcısı'], [10, 'Dedektif'], [25, 'Komiser'], [50, 'Başkomiser'], [90, 'Baş dedektif'], [150, 'Efsane']];
  const rutbe = n => { let i = 0; while (RUTBE[i + 1] && n >= RUTBE[i + 1][0]) i++; return { i, ad: RUTBE[i][1], sonra: RUTBE[i + 1] ? RUTBE[i + 1][0] - n : 0, sonrakiAd: RUTBE[i + 1] ? RUTBE[i + 1][1] : '' }; };
  const kural = (o, x) => o.ana.filter(v => v.kural && v.kural[x] != null).length;
  // id, ad, açıklama, hedef, değer
  const BASARIM = [
    ['ilk', 'İlk mühür', 'İlk vakanı çöz.', 1, o => o.top], ['on', 'Kalın dosya', '10 vaka çöz.', 10, o => o.top], ['elli', 'Dolu raf', '50 vaka çöz.', 50, o => o.top], ['yuz', 'Arşiv sahibi', '100 vaka çöz.', 100, o => o.top],
    ['ip1', 'Kendi aklınla', 'Bir vakayı ipucusuz çöz.', 1, o => o.ipsiz], ['ip10', 'İpucu mu, o ne?', '10 vakayı ipucusuz çöz.', 10, o => o.ipsiz], ['ip40', 'Keskin göz', '40 vakayı ipucusuz çöz.', 40, o => o.ipsiz],
    ['hiz', 'Çabuk karar', 'Bir vakayı 2 dakikadan kısa sürede çöz.', 1, o => o.hepsi.filter(x => x[0] > 9 && x[0] < 120).length], ['yalan', 'Yalan makinesi', 'Yalancının olduğu 3 vaka çöz.', 3, o => kural(o, 'yalanci')], ['isik', 'Işıkları aç', 'Karanlık odalı 3 vaka çöz.', 3, o => kural(o, 'karanlik')], ['kilit', 'Çilingir', 'Kilitli odalı 3 vaka çöz.', 3, o => kural(o, 'kilit')],
    ['uzman', 'Soğuk kanlı', 'Soğuk dosyalar bölümünü bitir.', 10, o => o.ana.filter(v => v.bolum === 5).length], ['tum', 'Elli vaka, elli katil', '50 ana vakanın hepsini çöz.', 50, o => o.ana.length], ['parca', 'Büyük resim', 'Beş gizli parçayı bul.', 5, (o, k) => Komplo.PARCA.filter(x => (k.parca || {})[x.vaka]).length], ['gizli', 'Son sayfa', 'Gizli dosyayı kapat.', 1, o => +o.gizli], ['uzay', 'Yerçekimsiz', 'Bonus vakayı çöz.', 1, o => +o.bonus],
    ['gun1', 'Günaydın dedektif', 'Bir günün davasını çöz.', 1, o => o.gun], ['seri3', 'Üç gün üst üste', 'Günün davasını 3 gün üst üste çöz.', 3, o => o.enSeri], ['seri7', 'Bir hafta', 'Günün davasını 7 gün üst üste çöz.', 7, o => o.enSeri], ['seri30', 'Bir ay', 'Günün davasını 30 gün üst üste çöz.', 30, o => o.enSeri],
    ['snr10', 'Doymayan', '10 sınırsız vaka çöz.', 10, o => o.snr], ['yazar', 'Yazar koltuğu', 'Kendi vakanı yap ya da arkadaşınınkini ekle.', 1, (o, k) => (k.ozel || []).length]
  ];
  const basarimlar = k => { const o = ozet(k); return BASARIM.map(([id, ad, yazi, hedef, f]) => { const d = Math.min(hedef, f(o, k)); return { id, ad, yazi, hedef, deger: d, tamam: d >= hedef || (k.bas || []).includes(id) }; }); };
  // yeni tamamlananları kayda işler, listesini verir
  function yeniler(k) { const l = basarimlar(k).filter(b => b.tamam && !(k.bas || []).includes(b.id)); if (l.length) k.bas = [...(k.bas || []), ...l.map(b => b.id)]; return l; }
  // çözülen vakayı deftere geçirir: aynı vakada ilk çözüm kalır
  function isle(k, v, d) {
    if (d.devir === 'sonuc') return; const x = [d.sure || 0, d.ipucu || 0];
    if (v.gun != null) { k.gun = k.gun || {}; if (!k.gun[v.gun]) k.gun[v.gun] = [...x, +(gunNo() === v.gun)]; k.enSeri = Math.max(k.enSeri || 0, seri(k.gun)); }
    if (v.sonsuz) { k.snr = k.snr || {}; if (!k.snr[v.id]) k.snr[v.id] = x; }
  }
  // eski günlerin taş bilgisi tutulmaz, sonucu kayit.gun içinde kalır
  function topla(k) { const b = gunNo(); for (const i of Object.keys(k.vaka)) if (/^g\d+$/.test(i) && +i.slice(1) < b - 8 && i !== k.id) delete k.vaka[i]; }
  return { gunNo, tarih, vaka, yeni, ZOR, ozet, seri, rutbe, RUTBE, basarimlar, yeniler, isle, topla, coz };
})();
