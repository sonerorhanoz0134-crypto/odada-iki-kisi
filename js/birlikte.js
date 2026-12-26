// Birlikte oynama: iki tarayıcıyı doğrudan bağlar (PeerJS, WebRTC) ve vaka durumunu parça parça eşitler.
// Oda sahibinin durumu esastır. Oyun tarafı oyun.js içindeki "birlikte" bölümündedir.
globalThis.Birlikte = (() => {
  const SITE = 'https://sonerorhanoz0134-crypto.github.io/odada-iki-kisi/'; // oyunun internet adresi; dosyadan açılan oyunda da link buradan kurulur
  const ON = 'odada-iki-kisi-', HARF = 'abcdefghjkmnpqrstuvwxyz23456789', OLU = 12000;
  const rasgele = n => [...crypto.getRandomValues(new Uint8Array(n))].map(x => HARF[x % HARF.length]).join('');
  const kim = rasgele(12);
  let K = {}, rol = '', kod = '', peer = null, bag = null, aday = null, sonAl = 0, bekle = 0, tur = 0, basarisiz = 0, durum = 'kapali';
  const de = x => { if (durum !== x) { durum = x; if (K.durum) K.durum(x); } };
  // claude.ai sayfası dış bağlantıya izin vermez; dosyadan açılınca da link ancak site varsa işe yarar
  const olur = () => /^https?:$/.test(location.protocol) ? !/claude/.test(location.hostname) : !!SITE;
  const link = () => (/^https?:$/.test(location.protocol) ? location.origin + location.pathname : SITE) + '#oda=' + kod;
  const yukle = () => globalThis.Peer ? Promise.resolve() : new Promise((r, x) => { const s = document.createElement('script'); s.src = 'js/peerjs.min.js'; s.onload = r; s.onerror = () => { s.remove(); x(); }; document.head.append(s); });

  function sil() { tur++; const p = peer; peer = bag = aday = null; if (p) try { p.destroy(); } catch { } }
  function yeniden(ms) { sil(); bekle = Date.now() + ms; }
  async function dene() {
    const t = ++tur; bekle = Infinity; try { await yukle(); } catch { if (t === tur) { bekle = Date.now() + 5000; de('ag'); } return; } if (t !== tur || !rol) return;
    const p = peer = rol === 'ev' ? new Peer(ON + kod, { debug: 0 }) : new Peer({ debug: 0 }), benim = () => p === peer;
    const sure = setTimeout(() => { if (benim() && !p.open) { de('ag'); yeniden(3000); } }, 15000);
    p.on('open', () => { clearTimeout(sure); if (!benim()) return; if (rol === 'ev') de('bekliyor'); else baglan(p.connect(ON + kod, { reliable: true, metadata: { kim } })); });
    p.on('connection', c => { if (!benim() || rol !== 'ev') return c.close(); const ayni = bag && bag.metadata && c.metadata && bag.metadata.kim === c.metadata.kim; if (bag && !ayni && Date.now() - sonAl < 7000) { c.on('open', () => { c.send('{"t":"dolu"}'); setTimeout(() => c.close(), 800); }); return; } baglan(c); });
    p.on('disconnected', () => { if (benim() && !p.destroyed) setTimeout(() => { if (benim() && p.disconnected && !p.destroyed) try { p.reconnect(); } catch { } }, 2500); });
    p.on('error', e => { if (!benim()) return; if (bag && e.type !== 'unavailable-id') return; clearTimeout(sure); if (e.type === 'peer-unavailable') de('yok'); else if (e.type !== 'unavailable-id') de('ag'); yeniden(rol === 'ev' ? 2500 : 4000); });
  }
  function baglan(c) {
    if (rol === 'konuk') aday = c;
    const son = setTimeout(() => { if (!c.open) { c.close(); if (c === aday) { de(++basarisiz > 1 ? 'engel' : 'yok'); yeniden(1500); } } }, 16000);
    c.on('open', () => { clearTimeout(son); if (rol === 'konuk' && c !== aday) return c.close(); const eski = bag; bag = c; if (eski && eski !== c) eski.close(); sonAl = Date.now(); basarisiz = 0; de('bagli'); K.baglandi(); });
    c.on('data', s => { if (c !== bag || typeof s !== 'string' || s.length > 9e5) return; sonAl = Date.now(); let m; try { m = JSON.parse(s); } catch { return; } if (!m || typeof m !== 'object') return; if (m.t === 'dolu') { de('dolu'); yeniden(8000); } else if (m.t !== 'p') K.mesaj(m); });
    c.on('close', () => { clearTimeout(son); if (c === bag) koptu(); }); c.on('error', () => { });
  }
  function koptu() { const b = bag; bag = null; if (b) try { b.close(); } catch { } if (!rol) return; de('koptu'); if (rol === 'konuk') yeniden(1500); }
  setInterval(() => {
    if (!rol) return; if (bag) { if (Date.now() - sonAl > OLU) koptu(); else yolla({ t: 'p' }); } else if (!peer && Date.now() >= bekle) dene();
  }, 1500);
  addEventListener('pagehide', () => { if (rol) sil(); }); addEventListener('pageshow', e => { if (e.persisted && rol) { bekle = 0; de('koptu'); } });
  function yolla(m) { if (bag && bag.open) try { bag.send(JSON.stringify(m)); return true; } catch { } return false; }
  function ac(r, k, geri) { K = geri; rol = r; kod = k || rasgele(10); basarisiz = 0; de(r === 'ev' ? 'aciliyor' : 'baglaniyor'); dene(); return kod; }
  function kapat() { rol = ''; sil(); de('kapali'); }

  /* ---------- durum: düz anahtarlar ----------
     y3: 3. kişinin karesi, c12: 12. karede çarpı, a12: adaylar, g3: damga, ötekiler tek değer */
  const TEK = ['bitti', 'devir', 'isik', 'yalanciB', 'ipucu', 'yipucu', 'sure'];
  function duz(d, parca) {
    const o = {}; for (const p in d.yer) o['y' + p] = d.yer[p]; for (const c of d.carpi) o['c' + c] = 1; for (const c in d.aday) o['a' + c] = d.aday[c].join(); for (const p in d.damga) if (d.damga[p]) o['g' + p] = d.damga[p];
    if (d.not) o.not = d.not; for (const k of TEK) if (d[k]) o[k] = d[k]; if (parca) o.parca = true; return o;
  }
  const fark = (a, b) => { const f = {}; for (const k in b) if (a[k] !== b[k]) f[k] = b[k]; for (const k in a) if (!(k in b)) f[k] = null; return f; };
  const tam = (x, u) => Number.isInteger(x) && x >= 0 && x < u;
  // karşıdan gelen her değer denetlenir; tanınmayan anahtar ve değer atılır
  function temiz(f, n) {
    const o = {}; if (!f || typeof f !== 'object') return o;
    for (const k of Object.keys(f)) {
      const x = f[k], m = /^([ycag])(\d{1,2})$/.exec(k); let iyi = false;
      if (m) { const i = +m[2], K1 = m[1]; if (String(i) !== m[2] || i >= (K1 === 'y' || K1 === 'g' ? n : n * n)) continue; iyi = x === null || (K1 === 'y' ? tam(x, n * n) : K1 === 'c' ? x === 1 : K1 === 'g' ? tam(x, 4) : typeof x === 'string' && /^\d(,\d)*$/.test(x) && x.split(',').every(q => +q < n)); }
      else if (k === 'not') iyi = x === null || typeof x === 'string' && x.length <= 20000; else if (k === 'devir') iyi = x === null || x === 'acik' || x === 'sonuc';
      else if (k === 'bitti' || k === 'isik' || k === 'yalanciB' || k === 'parca') iyi = x === null || x === true; else if (k === 'ipucu' || k === 'yipucu' || k === 'sure') iyi = x === null || tam(x, 1e7);
      if (iyi) o[k] = x;
    } return o;
  }
  function yaz(d, f) {
    for (const k in f) {
      const x = f[k], i = k.slice(1);
      if (k === 'parca') continue; if (k === 'not') d.not = x || ''; else if (k === 'bitti') d.bitti = !!x; else if (k === 'ipucu' || k === 'sure') d[k] = x || 0; else if (TEK.includes(k)) { if (x === null) delete d[k]; else d[k] = x; }
      else if (k[0] === 'y') { if (x === null) delete d.yer[i]; else d.yer[i] = x; } else if (k[0] === 'c') { d.carpi = d.carpi.filter(c => c !== +i); if (x) d.carpi.push(+i); }
      else if (k[0] === 'a') { if (x === null) delete d.aday[i]; else d.aday[i] = x.split(',').map(Number); } else if (k[0] === 'g') { if (x === null) delete d.damga[i]; else d.damga[i] = x; }
    } return d;
  }
  // aynı anda yapılan iki hamle çakışırsa: bir karede tek taş (son gelen kalır), taşın altında çarpı olmaz
  function duzelt(d, f = {}) {
    const g = {}; for (const [p, c] of Object.entries(d.yer)) { if (g[c] === undefined) g[c] = p; else if ('y' + p in f) { delete d.yer[g[c]]; g[c] = p; } else delete d.yer[p]; }
    d.carpi = d.carpi.filter(c => g[c] === undefined); return d;
  }
  // tek kesitlik metin değişikliği: a -> b
  const kesit = (a, b) => { let i = 0, j = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++; while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++; return [i, a.length - i - j, b.slice(i, b.length - j)]; };
  // temel -> benim değişikliğini, bu arada temel -> su olmuş metne işler
  function birles(temel, benim, su) {
    if (su === temel || su === benim) return benim; if (benim === temel) return su; const [i, s, e] = kesit(temel, benim), [i2, s2, e2] = kesit(temel, su), k = e2.length - s2;
    if (i + s <= i2) return su.slice(0, i) + e + su.slice(i + s); if (i >= i2 + s2) return su.slice(0, i + k) + e + su.slice(i + k + s);
    const q = i2 + e2.length; return su.slice(0, q) + e + su.slice(q); // aynı yere yazıldı: ikisi de kalsın
  }
  return { ac, kapat, yolla, link, olur, duz, fark, temiz, yaz, duzelt, birles, kesit, get durum() { return durum; }, get bagli() { return !!bag && durum === 'bagli'; }, get kod() { return kod; }, _kopar() { if (bag) bag.close(); } };
})();
