// Google hesabı ve bulut kaydı. Yalnızca Android uygulamasında açılır (giriş penceresini telefon verir). Sunucu: stüdyonun Firebase projesi.
// Kayıt oyuncu/{uid}/oyun/odada belgesindedir; onu yalnızca o hesap okuyup yazabilir (kurallar: ciftlik-hasadi/firestore.rules).
globalThis.Hesap = (() => {
  const D = globalThis.HESAP_DENEME || {}, ANAHTAR = 'AIzaSyBvkXORF5are8BOwr34EDB35JTRU9zVj2I', PROJE = 'platform81-b0273';
  const KIMLIK = (D.kimlik || 'https://identitytoolkit.googleapis.com') + '/v1/accounts:', JETON = (D.jeton || 'https://securetoken.googleapis.com') + '/v1/token?key=' + ANAHTAR, BELGE = (D.belge || 'https://firestore.googleapis.com') + `/v1/projects/${PROJE}/databases/(default)/documents/oyuncu/`;
  const oku = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, yaz = (k, x) => { try { x == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(x)); } catch { } };
  let h = oku('odada-hesap'), kim = '', bitis = 0, geri = null, is = null, son = h ? 'bekliyor' : 'yok';
  const duz = x => Array.isArray(x) ? x.map(duz) : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().map(k => [k, duz(x[k])])) : x, ayni = (a, b) => JSON.stringify(duz(a)) === JSON.stringify(duz(b));
  async function iste(u, yontem, govde, jeton) {
    const c = new AbortController(), z = setTimeout(() => c.abort(), 15000); let r;
    try { r = await fetch(u, { method: yontem, signal: c.signal, headers: { ...(govde ? { 'Content-Type': typeof govde === 'string' ? 'application/x-www-form-urlencoded' : 'application/json' } : {}), ...(jeton ? { Authorization: 'Bearer ' + jeton } : {}) }, body: typeof govde === 'string' ? govde : govde ? JSON.stringify(govde) : undefined }); const m = await r.text(); let j = {}; try { j = JSON.parse(m); } catch { } return { kod: r.status, j }; } catch { return { kod: 0, j: {} }; } finally { clearTimeout(z); }
  }
  const neden = r => (r.j.error && (r.j.error.message || r.j.error.status) || '') + '';
  async function jeton() {
    if (!h) return ''; if (kim && Date.now() < bitis) return kim;
    const r = await iste(JETON, 'POST', 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(h.ref));
    if (r.kod === 400 && /TOKEN_EXPIRED|USER_DISABLED|USER_NOT_FOUND|INVALID_REFRESH_TOKEN/.test(neden(r))) { sil(); return ''; } // hesap silinmiş ya da başka cihazda kapatılmış
    if (r.kod !== 200) return ''; kim = r.j.id_token; bitis = Date.now() + (r.j.expires_in - 120) * 1000; h.ref = r.j.refresh_token; yaz('odada-hesap', h); return kim;
  }
  function sil() { h = null; kim = ''; son = 'yok'; yaz('odada-hesap'); yaz('odada-hesap-temel'); }
  // Google penceresi -> Firebase hesabı. Dönen: '' oldu, yoksa neden
  const pencere = () => new Promise(r => { if (geri) geri(['', 'vazgecti']); geri = r; Telefon.girisAc(); });
  globalThis.googleGiris = (j, n) => { const g = geri; geri = null; if (g) g([j, n]); };
  async function baglan() {
    const [j, n] = await pencere(); if (!j) return n || 'hata';
    const r = await iste(KIMLIK + 'signInWithIdp?key=' + ANAHTAR, 'POST', { postBody: 'id_token=' + encodeURIComponent(j) + '&providerId=google.com', requestUri: 'http://localhost', returnSecureToken: true, returnIdpCredential: false });
    if (r.kod !== 200 || !r.j.localId) return r.kod ? 'hata' : 'ag';
    if (!h || h.uid !== r.j.localId) yaz('odada-hesap-temel'); h = { uid: r.j.localId, ref: r.j.refreshToken, ad: r.j.displayName || '', ep: r.j.email || '' }; kim = r.j.idToken; bitis = Date.now() + (r.j.expiresIn - 120) * 1000; yaz('odada-hesap', h); return '';
  }
  /* ---- birleştirme: son eşitlemeye göre yalnız bir tarafta değişen vaka o taraftan alınır; ikisi de değiştiyse çözülmüş, o da eşitse ilerlemiş olan kalır */
  const puan = d => !d ? -1 : (d.bitti && d.devir !== 'sonuc' ? 2e6 : d.bitti ? 1e6 : 0) + Object.keys(d.yer || {}).length * 1000 + (d.carpi || []).length * 30 + (d.not || '').length + Math.min(900, d.sure || 0);
  function birles(ben, su, temel) {
    const o = { vaka: {}, parca: { ...su.parca, ...ben.parca }, ozel: [], gun: { ...su.gun, ...ben.gun }, snr: { ...su.snr, ...ben.snr }, bas: [...new Set([...(su.bas || []), ...(ben.bas || [])])].sort(), enSeri: Math.max(su.enSeri || 0, ben.enSeri || 0) }, T = temel || { vaka: {}, ozel: [] };
    for (const id of new Set([...Object.keys(ben.vaka), ...Object.keys(su.vaka)])) {
      const a = ben.vaka[id], b = su.vaka[id], t = T.vaka[id]; const y = ayni(a, b) ? a : temel && ayni(b, t) ? a : temel && ayni(a, t) ? b : puan(b) > puan(a) ? b : a; if (y) o.vaka[id] = y;
    }
    const kod = x => JSON.stringify(x), be = ben.ozel.map(kod), se = su.ozel.map(kod), te = (T.ozel || []).map(kod);
    for (const x of new Set([...be, ...se])) if (be.includes(x) && se.includes(x) || !te.includes(x)) o.ozel.push(JSON.parse(x)); return o;
  }
  const temiz = x => { const o = x && typeof x === 'object' ? x : {}, n = y => y && typeof y === 'object' && !Array.isArray(y) ? y : {}; return { vaka: n(o.vaka), parca: n(o.parca), ozel: Array.isArray(o.ozel) ? o.ozel : [], gun: n(o.gun), snr: n(o.snr), bas: Array.isArray(o.bas) ? [...o.bas].sort() : [], enSeri: +o.enSeri || 0 }; };
  const yol = () => BELGE + h.uid + '/oyun/odada';
  // al(): buradaki kayıt; degisti(yeni): birleşmiş kaydı buraya alan işlevi verir, şu an alınamazsa boş. Dönen: true eşitlendi
  async function tur(al, degisti) {
    for (let i = 0; i < 3; i++) {
      const j = await jeton(); if (!j) return false; const r = await iste(yol(), 'GET', null, j); if (r.kod !== 200 && r.kod !== 404) return false;
      const ben = temiz(al()); let su = null; if (r.kod === 200) try { su = temiz(JSON.parse(r.j.fields.s.stringValue)); } catch { return false; } // okunamayan kaydın üstüne yazılmaz
      const y = su ? birles(ben, su, oku('odada-hesap-temel')) : ben;
      if (!su || !ayni(y, su)) {
        const w = await iste(BELGE.replace(/\/oyuncu\/$/, ':commit'), 'POST', { writes: [{ update: { name: BELGE.slice(BELGE.indexOf('projects/')) + h.uid + '/oyun/odada', fields: { s: { stringValue: JSON.stringify(y) }, t: { timestampValue: new Date().toISOString() } } }, currentDocument: r.kod === 200 ? { updateTime: r.j.updateTime } : { exists: false } }] }, j);
        if (w.kod === 409 || w.kod === 400 && /PRECONDITION/.test(w.j.error && w.j.error.status)) continue; if (w.kod !== 200) return false; // arada başka cihaz yazdı: baştan
      }
      if (!h) return false; h.son = Date.now(); yaz('odada-hesap', h);
      const uygula = ayni(y, ben) ? () => { } : ayni(temiz(al()), ben) && degisti(y); if (uygula) { yaz('odada-hesap-temel', y); uygula(); } return true; // şimdi alınamıyorsa temel ilerlemez, sonraki eşitlemede alınır
    } return false;
  }
  function esitle(al, degisti) { if (!h) return Promise.resolve(false); return is || (is = tur(al, degisti).catch(() => false).then(x => { is = null; if (h) son = x ? 'tamam' : 'olmadi'; return x; })); }
  function cik() { sil(); try { Telefon.girisUnut(); } catch { } }
  // bulut kaydını (iki oyununkini de) ve hesabı siler; cihazdaki ilerleme kalır. Dönen: '' oldu, yoksa neden
  async function hesapSil() {
    let j = await jeton(); if (!j) return 'ag'; if (is) await is;
    for (let i = 0; i < 2; i++) {
      for (const o of ['odada', 'harvest']) { const r = await iste(BELGE + h.uid + '/oyun/' + o, 'DELETE', null, j); if (r.kod !== 200 && r.kod !== 404) return 'ag'; }
      const r = await iste(KIMLIK + 'delete?key=' + ANAHTAR, 'POST', { idToken: j }); if (r.kod === 200) { cik(); return ''; }
      if (i || !/CREDENTIAL_TOO_OLD|TOKEN_EXPIRED/.test(neden(r))) return 'ag'; const n = await baglan(); if (n) return n; j = kim; // Google güvenlik için yeniden giriş ister
    } return 'hata';
  }
  return { get var() { return !!(globalThis.Telefon && Telefon.girisAc); }, get kim() { return h; }, get durum() { return is ? 'suruyor' : son; }, baglan, esitle, cik, hesapSil, _birles: birles };
})();
