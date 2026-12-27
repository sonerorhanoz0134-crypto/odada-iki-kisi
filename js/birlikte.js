// Birlikte oynama: iki tarayıcıyı bağlar ve vaka durumunu parça parça eşitler.
// Önce doğrudan yol denenir (PeerJS, WebRTC). Ağlar buna izin vermezse şifreli yedek yol devreye girer (ortak MQTT sunucuları).
// Oda sahibinin durumu esastır. Oyun tarafı oyun.js içindeki "birlikte" bölümündedir.
globalThis.Birlikte = (() => {
  const DAVET = 'https://platform81.web.app/oda/'; // uygulamadan yollanan linkler: oyun yüklüyse uygulamada, değilse SITE'da açılır (ciftlik-hasadi/site/oda)
  const SITE = 'https://sonerorhanoz0134-crypto.github.io/odada-iki-kisi/'; // oyunun internet adresi; dosyadan açılan oyunda da link buradan kurulur
  const ON = 'odada-iki-kisi-', HARF = 'abcdefghjkmnpqrstuvwxyz23456789', OLU = 12000;
  const ICE = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }] };
  const rasgele = n => [...crypto.getRandomValues(new Uint8Array(n))].map(x => HARF[x % HARF.length]).join('');
  let kim = rasgele(12); try { kim = sessionStorage.getItem('odada-kim') || kim; sessionStorage.setItem('odada-kim', kim); } catch { } // sayfa yenilenince aynı kişi sayılır
  const acilis = rasgele(12);
  let sonP = 0, K = {}, rol = '', kod = '', peer = null, bag = null, aday = null, sonAl = 0, bekle = 0, tur = 0, basarisiz = 0, izin = 0, durum = 'kapali';
  const de = x => { if (durum !== x) { durum = x; if (K.durum) K.durum(x); } };
  // claude.ai sayfası dış bağlantıya izin vermez; dosyadan açılınca da link ancak site varsa işe yarar
  const olur = () => /^https?:$/.test(location.protocol) ? !/claude/.test(location.hostname) : !!SITE;
  const link = () => (/^https?:$/.test(location.protocol) && !globalThis.Telefon ? location.origin + location.pathname : globalThis.Telefon ? DAVET : SITE) + '#oda=' + kod;
  const yukle = () => globalThis.Peer ? Promise.resolve() : new Promise((r, x) => { const s = document.createElement('script'); s.src = 'js/peerjs.min.js'; s.onload = r; s.onerror = () => { s.remove(); x(); }; document.head.append(s); });

  /* ---------- yedek yol ----------
     Her mesaj iki ortak sunucuya da yazılır, alan taraf sıra numarasıyla tekler; biri kapansa öteki sürdürür.
     Konu adı ve AES anahtarı oda kodundan türer: sunucu yalnız şifreli bayt görür. */
  const Yedek = (() => {
    const SUNUCU = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'], yaziya = new TextEncoder(), oku = new TextDecoder();
    let hat = [], konu = '', anahtar = null, nesil = 0, kanal = new Map(), g = '';
    const bayt = (...p) => { const u = new Uint8Array(p.reduce((t, x) => t + x.length, 0)); let i = 0; for (const x of p) { u.set(x, i); i += x.length; } return u; };
    const metin = s => { const b = yaziya.encode(s); return bayt([b.length >> 8, b.length & 255], b); };
    const paket = (tip, ...p) => { const g = bayt(...p), u = []; let n = g.length; do { let x = n & 127; n >>= 7; if (n) x |= 128; u.push(x); } while (n); return bayt([tip], u, g); };
    const yon = () => rol === 'ev' ? '/k' : '/e', benimYon = () => rol === 'ev' ? '/e' : '/k';
    async function hazirla(k) {
      const h = await crypto.subtle.importKey('raw', yaziya.encode(k), 'PBKDF2', false, ['deriveBits']), b = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: yaziya.encode(ON), iterations: 150000 }, h, 384));
      return { konu: 'oik/' + [...b.slice(32)].map(x => x.toString(16).padStart(2, '0')).join(''), anahtar: await crypto.subtle.importKey('raw', b.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']) };
    }
    async function ac() { kapat(); if (!globalThis.crypto || !crypto.subtle || !globalThis.WebSocket) return; const t = nesil; try { const h = await hazirla(kod); if (t !== nesil) return; ({ konu, anahtar } = h); } catch { return; } hat = SUNUCU.map(adres => ({ adres, ws: null, hazir: false, son: 0, ara: 0, hata: 0 })); hat.forEach(bagla); }
    function kapat() { nesil++; for (const h of hat) birak(h); hat = []; kanal.clear(); anahtar = null; g = ''; }
    function birak(h) { const w = h.ws; h.ws = null; h.hazir = false; if (w) { w.onopen = w.onmessage = w.onclose = w.onerror = null; try { w.close(); } catch { } } }
    function bagla(h) {
      birak(h); h.son = h.basla = Date.now(); let w; try { w = h.ws = new WebSocket(h.adres, 'mqtt'); } catch { h.ara = Date.now() + 20000; return; } w.binaryType = 'arraybuffer'; let art = new Uint8Array(0);
      w.onopen = () => w.send(paket(0x10, metin('MQTT'), [4, 2, 0, 120], metin('oik' + rasgele(16))));
      w.onclose = w.onerror = () => { if (h.ws !== w) return; birak(h); h.ara = Date.now() + Math.min(30000, 1500 * 2 ** h.hata++); };
      w.onmessage = e => {
        if (!(e.data instanceof ArrayBuffer)) return; h.son = Date.now(); art = bayt(art, new Uint8Array(e.data));
        for (;;) {
          let n = 0, i = 1, c = 1; for (;; i++) { if (i >= art.length) return; n += (art[i] & 127) * c; c *= 128; if (!(art[i] & 128)) break; if (i > 4) return w.onerror(); } i++;
          if (n > 2e6) return w.onerror(); if (art.length < i + n) return; const tip = art[0] >> 4, q = art.slice(i, i + n); art = art.slice(i + n);
          if (tip === 2) { if (q[1]) return w.onerror(); w.send(paket(0x82, [0, 1], metin(konu + benimYon()), [0])); }
          else if (tip === 9) { if (q[2] > 2) return w.onerror(); h.hazir = true; h.hata = 0; if (rol === 'ev' && !bag && durum !== 'koptu') de('bekliyor'); if (rol === 'konuk') sel(); else yay({ t: 'acildi', a: acilis }); }
          else if (tip === 3) coz(q.slice(2 + (q[0] << 8 | q[1])));
        }
      };
    }
    async function yay(o) { const t = nesil, iv = crypto.getRandomValues(new Uint8Array(12)); try { const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, anahtar, yaziya.encode(JSON.stringify({ ...o, y: yon() })))); if (t !== nesil) return; const p = paket(0x30, metin(konu + yon()), iv, c); for (const h of hat) if (h.hazir) try { h.ws.send(p); } catch { } } catch { } }
    async function coz(b) { const t = nesil; let o; try { o = JSON.parse(oku.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, anahtar, b.slice(12)))); } catch { return; } if (t === nesil && rol && o && o.y === benimYon()) al(o); }
    // konuk "sel" der, ev "kabul" eder, konuğun ilk mesajıyla kanal iki yanda da açılır
    function sel() { if (rol !== 'konuk' || bag || Date.now() < izin || !hat.some(h => h.hazir)) return; g = g || rasgele(12); yay({ t: 'sel', g, kim }); }
    function al(o) {
      if (o.t === 'sel' && rol === 'ev') { if (typeof o.g !== 'string' || typeof o.kim !== 'string') return; let c = [...kanal.values()].find(c => c.g === o.g); if (!c) { for (const [k, x] of kanal) if (!x.open && Date.now() - x.dogum > 30000) kanal.delete(k); if (kanal.size > 20) return; c = yeni(o.g + rasgele(12), { kim: o.kim }); c.g = o.g; } if (!c.open) yay({ t: 'kabul', g: o.g, o: c.o, a: acilis }); return; }
      if (o.t === 'kabul' && rol === 'konuk') { if (o.g !== g || !g || bag || typeof o.o !== 'string') return; g = ''; peerSil(); bekle = Infinity; const c = yeni(o.o, { kim }); c.a = o.a; baglan(c); c.open = true; c.at(''); c.ver('open'); return; }
      if (o.t === 'acildi' && rol === 'konuk') { if (bag && !(bag.yedek && bag.a !== o.a)) return; if (bag) bag.bitir(); izin = Date.now(); return sel(); } // oda sahibi sayfayı yeniledi ya da yeni geldi
      const c = kanal.get(o.o); if (!c) return; if (o.son) return c.bitir(); if (Number.isInteger(o.ist)) { for (const x of c.eski) if (x.n >= o.ist) yay(x); return; } if (!Number.isInteger(o.n) || o.n < c.gelen || typeof o.m !== 'string') return; if (c.sira.size > 400) return c.close(); c.sira.set(o.n, o.m); c.bosalt();
    }
    function yeni(o, metadata) {
      const dinle = {}, c = { yedek: true, o, metadata, open: false, dogum: Date.now(), giden: 0, gelen: 0, sira: new Map(), eski: [], acik: 0, im: null, imS: 0 };
      c.on = (a, f) => (dinle[a] = dinle[a] || []).push(f); c.ver = (a, x) => (dinle[a] || []).forEach(f => f(x));
      const at = m => { const x = { o, n: c.giden++, m }; c.eski.push(x); if (c.eski.length > 200) c.eski.shift(); yay(x); }, // kaybolan mesaj karşı taraf isteyince yeniden yollanır
        imAt = () => { clearTimeout(c.imT); c.imT = 0; if (c.im !== null) { const m = c.im; c.im = null; c.imS = Date.now(); at(m); } };
      c.at = at; c.send = m => { if (!c.open) return; if (m.startsWith('{"t":"im"')) { c.im = m; if (!c.imT) c.imT = setTimeout(imAt, Math.max(0, 120 - Date.now() + c.imS)); return; } imAt(); at(m); }; // imleç seyreltilir
      c.bosalt = () => { while (kanal.get(o) === c && c.sira.has(c.gelen)) { const m = c.sira.get(c.gelen); c.sira.delete(c.gelen++); if (!c.open) { c.open = true; gelen(c); c.ver('open'); } if (m) c.ver('data', m); } c.acik = c.sira.size ? c.acik || Date.now() : 0; };
      c.bitir = () => { if (kanal.get(o) !== c) return; kanal.delete(o); clearTimeout(c.imT); c.open = false; c.ver('close'); }; c.close = () => { if (kanal.get(o) !== c) return; yay({ o, son: 1 }); c.bitir(); };
      kanal.set(o, c); return c;
    }
    function kare() { const s = Date.now(); for (const h of hat) { if (!h.ws) { if (s >= h.ara) bagla(h); } else if (!h.hazir) { if (s - h.basla > 15000) h.ws.onerror(); } else if (s - h.son > 100000) h.ws.onerror(); else if (s - h.son > 40000) try { h.ws.send(paket(0xC0)); } catch { } } for (const c of [...kanal.values()]) if (c.acik) { if (s - c.acik > 10000) c.close(); else if (s - c.acik > 500) yay({ o: c.o, ist: c.gelen }); } sel(); }
    const tazele = () => { for (const h of hat) if (!h.ws || Date.now() - h.son > 9000) { h.hata = 0; bagla(h); } };
    return { ac, kapat, kare, tazele, get acik() { return hat.some(h => h.hazir); } };
  })();

  function peerSil() { tur++; const p = peer; peer = aday = null; if (p) try { p.destroy(); } catch { } }
  function sil() { const b = bag; bag = null; if (b && b.yedek) b.close(); peerSil(); }
  function yeniden(ms) { sil(); bekle = Date.now() + ms; }
  async function dene() {
    const t = ++tur; bekle = Infinity; try { await yukle(); } catch { if (t === tur) aksadi('ag', 5000); return; } if (t !== tur || !rol) return;
    const p = peer = rol === 'ev' ? new Peer(ON + kod, { debug: 0, config: ICE }) : new Peer({ debug: 0, config: ICE }), benim = () => p === peer;
    const sure = setTimeout(() => { if (benim() && !p.open) aksadi('ag', 3000); }, 15000);
    p.on('open', () => { clearTimeout(sure); if (!benim()) return; if (rol === 'ev') { if (!bag) de('bekliyor'); } else baglan(p.connect(ON + kod, { reliable: true, metadata: { kim } })); });
    p.on('connection', c => { if (!benim() || rol !== 'ev') return c.close(); gelen(c); });
    p.on('disconnected', () => { if (benim() && !p.destroyed) setTimeout(() => { if (benim() && p.disconnected && !p.destroyed) try { p.reconnect(); } catch { } }, 2500); });
    p.on('error', e => { if (!benim()) return; if (bag && e.type !== 'unavailable-id') return; clearTimeout(sure); aksadi(e.type === 'peer-unavailable' ? 'yok' : e.type === 'unavailable-id' ? '' : 'ag', rol === 'ev' ? 2500 : 4000); });
  }
  function gelen(c) { const ayni = bag && bag.metadata && c.metadata && bag.metadata.kim === c.metadata.kim; if (bag && !ayni && Date.now() - sonAl < 7000) { c.on('open', () => { c.send('{"t":"dolu"}'); setTimeout(() => c.close(), 800); }); return; } baglan(c); }
  // peer tarafı olmadı: yedek yol çalışıyorsa bağlantı ve yazı bozulmaz
  function aksadi(x, ms) { izin = Date.now(); if (bag) { peerSil(); bekle = Date.now() + ms; return; } if (x === 'ag' && Yedek.acik) { if (rol === 'ev') de('bekliyor'); } else if (x) de(x); yeniden(ms); }
  function baglan(c) {
    if (rol === 'konuk') aday = c;
    const son = setTimeout(() => { if (!c.open) { c.close(); if (c === aday) { de(++basarisiz > 1 ? 'engel' : 'yok'); yeniden(1500); } } }, 16000);
    c.on('open', () => { clearTimeout(son); if (rol === 'konuk' && c !== aday) return c.close(); const eski = bag; bag = c; if (eski && eski !== c) eski.close(); sonAl = Date.now(); basarisiz = 0; de('bagli'); K.baglandi(); });
    c.on('data', s => { if (c !== bag || typeof s !== 'string' || s.length > 9e5) return; sonAl = Date.now(); let m; try { m = JSON.parse(s); } catch { return; } if (!m || typeof m !== 'object') return; if (m.t === 'dolu') { de('dolu'); yeniden(8000); izin = Date.now() + 8000; } else if (m.t === 'p') { if (Date.now() - sonP > 1400) yolla({ t: 'p' }); } else K.mesaj(m); });
    c.on('close', () => { clearTimeout(son); if (c === bag) koptu(); }); c.on('error', () => { });
  }
  function koptu() { const b = bag; bag = null; if (b) try { b.close(); } catch { } if (!rol) return; de('koptu'); izin = Date.now() + 3000; Yedek.tazele(); if (rol === 'konuk') yeniden(1500); }
  setInterval(() => {
    if (!rol) return; Yedek.kare(); if (bag) { if (Date.now() - sonAl > OLU) koptu(); else yolla({ t: 'p' }); } else if (!peer && Date.now() >= bekle) dene();
  }, 1500);
  addEventListener('pagehide', () => { if (rol) { sil(); Yedek.kapat(); } }); addEventListener('pageshow', e => { if (e.persisted && rol) { bekle = 0; de('koptu'); Yedek.ac(); } });
  // telefonda link yollamak için başka uygulamaya geçilince tarayıcı uyur; dönünce beklemeden toparlan
  const uyan = () => { if (!rol || document.hidden) return; Yedek.tazele(); if (bag) return; if (!peer) bekle = 0; else if (peer.disconnected && !peer.destroyed) try { peer.reconnect(); } catch { } };
  document.addEventListener('visibilitychange', uyan); addEventListener('online', uyan);
  function yolla(m) { if (m.t === 'p') sonP = Date.now(); if (bag && bag.open) try { bag.send(JSON.stringify(m)); return true; } catch { } return false; }
  function ac(r, k, geri) { K = geri; rol = r; kod = k || rasgele(10); basarisiz = 0; de(r === 'ev' ? 'aciliyor' : 'baglaniyor'); izin = Date.now() + 4500; Yedek.ac(); dene(); return kod; }
  function kapat() { rol = ''; sil(); Yedek.kapat(); de('kapali'); }

  /* ---------- durum: düz anahtarlar ----------
     y3: 3. kişinin karesi, c12: 12. karede çarpı, a12: adaylar, g3: damga, ötekiler tek değer */
  const TEK = ['bitti', 'devir', 'isik', 'yalanciB', 'ipucu', 'yipucu', 'sure', 'ek'];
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
      else if (k === 'bitti' || k === 'isik' || k === 'yalanciB' || k === 'parca' || k === 'ek') iyi = x === null || x === true; else if (k === 'ipucu' || k === 'yipucu' || k === 'sure') iyi = x === null || tam(x, 1e7);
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
  return { SITE, DAVET, ac, kapat, yolla, link, olur, duz, fark, temiz, yaz, duzelt, birles, kesit, get durum() { return durum; }, get bagli() { return !!bag && durum === 'bagli'; }, get kod() { return kod; }, get yol() { return !bag ? '' : bag.yedek ? 'yedek' : 'dogrudan'; }, _kopar() { if (bag) bag.close(); } };
})();
