// Sorgu odası: şüphelinin yakın çekimi, soruları, sinirleri; masadaki eşyalar, yüzleştirme, final sorgusu ve iki kişilik sorgu.
// Kendi sahnesi vardır, oyunun çizicisiyle çizilir. Yazıları js/sorguveri.js'tedir. Oyunun durumunu yalnız ac()'a verilen işlevlerle görür.
globalThis.Sorgu = (() => {
  const T = THREE, PI = Math.PI, MO = Modeller, SV = SorguVeri, AZ = matchMedia('(prefers-reduced-motion: reduce)').matches, el = i => document.getElementById(i), kutu = el('sorgu'), kis = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), EN = !!(globalThis.Dil && Dil.en), Y = (tr, en) => EN ? en : tr;
  const MIZAC = ['gergin', 'sinirli', 'soguk', 'aglak', 'neseli', 'ukala', 'korkak', 'yorgun'];
  // kurban: {V}, başkası: {B}. Hiçbiri kanıt değildir ve katile göre seçilmez.
  const SOZ = {
    gergin: { selam: ['Ben... ben bir şey yapmadım. Su alabilir miyim?', 'Ne kadar sürecek bu? Ellerim terledi.'], kurban: ['{V} mi? İyi, iyiydi. Yani fena değildi. Yani normal!', 'Bir kere tartıştık. Bir kere! Herkes tartışır.'], kim: ['Bilmiyorum ama {B} gözünü benden kaçırıyordu.', '{B} desem... yok, demeyeyim. Dedim mi?'], bas: ['Tamam tamam! Bardağı ben kırdım! Ama yalnızca bardağı!', 'Bağırmayın, elim ayağım birbirine dolanıyor!'] },
    sinirli: { selam: ['Beni burada tutamazsınız!', 'Çabuk sorun, işim gücüm var.'], kurban: ['{V} ile konuşmazdım. Konuşsam kavga çıkardı.', 'Borcu vardı, ödemedi. Bu beni katil yapmaz!'], kim: ['{B}! Gidip onu sorgulasanıza!', 'Herkes şüpheli. En çok da {B}.'], bas: ['Bir daha vurursanız masanızı kendim kırarım!', 'Sesinizi yükseltmeyin, benimki daha yüksek!'] },
    soguk: { selam: ['Oturuyorum. Sorun.', 'Vaktiniz var, benim de.'], kurban: ['{V} ile yalnızca selamlaşırdık.', 'Tanırdım. Şimdi geçmiş zaman kullanıyoruz, değil mi?'], kim: ['Tahmin yürütmem. Siz {B} ile konuştunuz mu?', 'Benim işim değil. Ama {B} erken kalkmıştı.'], bas: ['Masa size bir şey yapmadı.', 'Bu numarayı filmlerde gördüm.'] },
    aglak: { selam: ['Özür dilerim, gözüme bir şey kaçtı...', 'Hâlâ inanamıyorum. Mendiliniz var mı?'], kurban: ['{V} bana hep iyi davranırdı. Hep!', 'Son sözüm ona kötüydü, keşke geri alabilsem.'], kim: ['Kimseye konduramam. {B} bile... yok, konduramam.', '{B} hiç ağlamadı. Tuhaf değil mi?'], bas: ['Vurmayın, zaten içim paramparça!', 'Ağlıyorum diye suçlu olmuyorum ya!'] },
    neseli: { selam: ['Aa, gerçek bir sorgu odası! Fotoğraf çekebilir miyiz?', 'Merhaba! Sandalyeniz çok rahatmış.'], kurban: ['{V} harika fıkra anlatırdı. Sonunu hep unuturdu.', 'Severdim. Borç vermese daha çok severdim, hep geri istedi.'], kim: ['{B} olsa şaşarım, geçen bana kurabiye verdi.', 'Bahse girelim mi? Ben {B} diyorum.'], bas: ['Vay, korktum! Bir daha yapın!', 'Masanın sesi sol diyez, biliyor muydunuz?'] },
    ukala: { selam: ['Yanlış kişiyi çağırdınız ama dinliyorum.', 'Sorularınızı hazırladınız mı, yoksa ben mi yardım edeyim?'], kurban: ['{V} bana hep akıl danışırdı. Akıllılık etmiş.', 'Ortalama bir insandı. Çoğu insan gibi.'], kim: ['Ben çoktan çözdüm. Siz {B} üzerinde çalışın.', '{B} derdim ama bu kadarını becerebileceğini sanmam.'], bas: ['Teknik olarak bu bir soru değildi.', 'Avucunuz acımıştır. Buz ister misiniz?'] },
    korkak: { selam: ['Ka-kapı açık kalabilir mi?', 'Aynanın arkasında biri mi var?'], kurban: ['{V} beni korkuturdu. Ama iyi anlamda.', 'Işıklar sönünce gözümü kapattım, hiçbir şey görmedim!'], kim: ['Söylersem {B} duyar mı?', '{B} arkamdan yürüyordu. Belki de önümden.'], bas: ['Aaa! Yapmayın, kalbim!', 'Masanın altına girebilir miyim?'] },
    yorgun: { selam: ['Hmm? Evet, buradayım. Buradayım.', 'Bütün gece uyumadım. Siz de uyumamışsınız.'], kurban: ['{V} çok konuşurdu. Ben daha çok dinlerdim.', 'İyi biriydi. Kahvesini hep benimle bölüşürdü.'], kim: ['{B} olabilir. Ya da olmayabilir. Uykum var.', 'Sabah olsun söylerim. {B} diyelim.'], bas: ['Uyandım, uyandım!', 'Bunu alarm olarak kaydedebilir miyim?'] }
  };
  const kar = (s, n) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return ((h >>> 0) % 9973) % n; };
  let sah, kam, lamba, isik, koni, S = null, masa, kapi, duvarM, zemM, golge, bardak, foto, kanit, led;
  const doku = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
  function kur() {
    sah = new T.Scene(); sah.background = new T.Color('#0b0a10'); kam = new T.PerspectiveCamera(30, 1, .1, 40); const K = MO.kutu, C = MO.sil, m = (o) => new T.MeshStandardMaterial(Object.assign({ roughness: .8 }, o)), ag = (g, mt, x, y, z, go = true) => { const a = new T.Mesh(g, mt); a.position.set(x, y, z); a.castShadow = go; a.receiveShadow = true; sah.add(a); return a; };
    const duv = doku(1024, 512, (c, w, h) => { c.fillStyle = '#5d6f6a'; c.fillRect(0, 0, w, h); c.fillStyle = '#2f4a48'; c.fillRect(0, h * .55, w, h * .45); for (let y = 0; y < 6; y++) for (let x = 0; x < 24; x++) { c.fillStyle = `rgba(255,255,255,${.02 + ((x * 7 + y * 5) % 5) * .012})`; c.fillRect(x * 43 + 2, h * .55 + y * 40 + 2, 39, 36); } c.fillStyle = '#c9b27a'; c.fillRect(0, h * .54, w, 7); for (let i = 0; i < 12; i++) { c.fillStyle = 'rgba(20,10,10,.1)'; c.beginPath(); c.ellipse((i * 331) % w, (i * 97) % 260, 30 + i * 5, 14 + i * 3, i, 0, 7); c.fill(); } });
    duvarM = ag(new T.PlaneGeometry(9, 4.5), m({ map: duv }), 0, 1.9, -2.4, false); duvarM.polis = duv; const zem = zemM = ag(new T.PlaneGeometry(12, 9), m({ color: '#33292b' }), 0, -.35, 0, false); zem.rotation.x = -PI / 2;
    const y = new MO.Yigin(); // ayna, masa ve üstündekiler
    y.ekle(K(2.5, 1.15, .1), '#241d20', [1.15, 2.05, -2.33]); 
    y.ekle(K(3.6, .09, 1.05), '#8d979c', [0, .5, .72]); y.ekle(K(3.64, .05, .06), '#5d666b', [0, .47, 1.25]); y.ekle(K(3.3, 1, .05), '#46525a', [0, .02, 1.12]); for (const x of [-1.05, 0, 1.05]) y.ekle(K(.9, .7, .03), '#515f68', [x, .05, 1.15]); for (const x of [-1.6, 1.6]) y.ekle(K(.09, .9, .09), '#5d666b', [x, .05, .9]);
    y.ekle(K(.52, .03, .38), '#d8c08a', [-.98, .56, .78], [0, .2, 0]); y.ekle(K(.46, .02, .32), '#fbf6ea', [-.96, .583, .79], [0, .26, 0]); y.ekle(K(.12, .012, .05), '#c8202f', [-.85, .597, .7], [0, .26, 0]); y.ekle(C(.09, .075, .17, 20), '#f4f1ea', [1.02, .63, .74]); y.ekle(C(.077, .077, .01, 20), '#3a1f14', [1.02, .71, .74]); y.ekle(MO.halka(.05, .015), '#f4f1ea', [1.13, .63, .74]);
    y.ekle(K(.3, .1, .2), '#23262b', [.55, .595, .95], [0, -.25, 0]); y.ekle(C(.05, .05, .02, 16), '#d9d3cc', [.49, .65, .95]); y.ekle(C(.05, .05, .02, 16), '#d9d3cc', [.61, .65, .92]); y.ekle(MO.kure(.014), '#ff4a3a', [.55, .65, 1.02]); y.ekle(C(.03, .03, .012, 16), '#5a1a14', [.55, .652, 1.0]); masa = y.ag(); sah.add(masa);
    const kp = new MO.Yigin(); kp.ekle(K(.95, 2.3, .1), '#4a5450', [-2.35, .8, -2.34]); kp.ekle(K(.5, .34, .06), '#1c2a2c', [-2.35, 1.5, -2.28]); for (let i = 0; i < 4; i++) kp.ekle(C(.015, .015, .34, 6), '#8f979a', [-2.53 + i * .12, 1.5, -2.24]); kapi = kp.ag(); sah.add(kapi);
    ag(new T.PlaneGeometry(2.3, .95), new T.MeshStandardMaterial({ color: '#39505a', roughness: .15, metalness: .4 }), 1.15, 2.05, -2.27, false);
    lamba = new T.Group(); const ly = new MO.Yigin(), li = new MO.Yigin(); ly.ekle(C(.012, .012, 1.7, 6), '#1c1c20', [0, .95, 0]); ly.ekle(C(.07, .34, .24, 28), '#2f5c4c', [0, .06, 0]); li.ekle(MO.kure(.1), '#fff0c4', [0, -.03, 0]); lamba.add(ly.ag(), li.ag(true)); lamba.position.set(0, 1.98, .35); sah.add(lamba);
    isik = new T.SpotLight('#ffe3ac', 26, 9, .78, .55, 1.4); isik.castShadow = true; isik.shadow.mapSize.set(1024, 1024); isik.shadow.bias = -.002; sah.add(isik, isik.target, new T.HemisphereLight('#a9bccb', '#3a2a2e', 1)); const on = new T.DirectionalLight('#dfe8ff', .9); on.position.set(-2, 2, 4); sah.add(on);
    koni = new T.Mesh(new T.ConeGeometry(1.15, 1.75, 40, 1, true), new T.MeshBasicMaterial({ color: '#ffe3ac', transparent: true, opacity: .03, depthWrite: false, side: T.DoubleSide })); koni.position.set(0, -.86, 0); lamba.add(koni);
    // aynanın arkasında ara sıra beliren biri
    golge = new T.Mesh(new T.PlaneGeometry(.95, .95), new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, map: doku(256, 256, (c, w, h) => { c.filter = 'blur(5px)'; c.fillStyle = '#05070a'; c.beginPath(); c.arc(128, 92, 44, 0, 7); c.fill(); c.beginPath(); c.ellipse(128, 238, 96, 92, 0, 0, 7); c.fill(); c.fillRect(74, 52, 108, 14); c.fillRect(96, 20, 64, 40); }) })); golge.position.set(1.2, 2.02, -2.25); sah.add(golge);
    // bardak, fotoğraf, kanıt kartı, kayıt ışığı
    const su = new MO.Yigin(); su.ekle(C(.07, .055, .17, 20), '#bfe3ee', [0, .085, 0]); su.ekle(C(.062, .062, .01, 20), '#e9fbff', [0, .172, 0]); bardak = su.ag(); bardak.visible = false; sah.add(bardak);
    const cer = (w, h) => { const g = new T.Group(), a = new T.Mesh(new T.BoxGeometry(w, h, .015), new T.MeshStandardMaterial({ color: '#fbf6ea' })), b = new T.Mesh(new T.PlaneGeometry(w - .04, h - .04), new T.MeshBasicMaterial({ color: '#fff' })); a.castShadow = true; b.position.z = .009; g.add(a, b); g.yuz = b; g.visible = false; sah.add(g); return g; };
    foto = cer(.34, .4); kanit = cer(.66, .42); led = new T.Mesh(new T.SphereGeometry(.02, 12, 8), new T.MeshBasicMaterial({ color: '#ff3b2a' })); led.position.set(.55, .665, 1.0); led.visible = false; sah.add(led);
  }
  // odanın süsü vakaya göre: gemi, deniz, ahşap, saray; ötekiler karakol
  const ODA = {
    gemi: ['#3d4358', (c, w, h) => { c.fillStyle = '#59627c'; c.fillRect(0, 0, w, h); for (let x = 0; x < 8; x++) { c.fillStyle = x % 2 ? '#525b74' : '#626c88'; c.fillRect(x * 128 + 3, 0, 122, h); c.fillStyle = '#343b50'; for (let y = 0; y < 5; y++) for (const u of [14, 114]) { c.beginPath(); c.arc(x * 128 + u, 24 + y * 116, 5, 0, 7); c.fill(); } } c.fillStyle = '#e0a63a'; c.fillRect(0, h * .6, w, 12); for (const x of [230, 420]) { c.fillStyle = '#262c3d'; c.beginPath(); c.arc(x, 200, 74, 0, 7); c.fill(); c.fillStyle = '#080b1e'; c.beginPath(); c.arc(x, 200, 60, 0, 7); c.fill(); for (let i = 0; i < 26; i++) { const a = i * 2.4, r = Math.sqrt(i / 26) * 54; c.fillStyle = i % 5 ? '#cfe0ff' : '#ffe7a8'; c.fillRect(x + Math.cos(a) * r, 200 + Math.sin(a) * r, i % 4 ? 2 : 4, i % 4 ? 2 : 4); } } }],
    deniz: ['#5b4431', (c, w, h) => { for (let x = 0; x < 16; x++) { c.fillStyle = x % 2 ? '#3f6d7a' : '#467884'; c.fillRect(x * 64, 0, 62, h); } c.fillStyle = '#d9cfb6'; c.fillRect(0, h * .56, w, 14); for (let x = 0; x < 16; x++) { c.fillStyle = x % 2 ? '#7a5638' : '#85603f'; c.fillRect(x * 64, h * .6, 62, h * .4); } for (const x of [230, 420]) { c.fillStyle = '#b98a3e'; c.beginPath(); c.arc(x, 190, 72, 0, 7); c.fill(); c.fillStyle = '#16283c'; c.beginPath(); c.arc(x, 190, 56, 0, 7); c.fill(); c.fillStyle = '#254a63'; c.beginPath(); c.arc(x, 190, 56, .25, Math.PI - .25); c.fill(); } }],
    ahsap: ['#4b3325', (c, w, h) => { for (let y = 0; y < 9; y++) { const g = c.createLinearGradient(0, y * 57, 0, y * 57 + 57); g.addColorStop(0, '#9a6a42'); g.addColorStop(.7, '#7f5433'); g.addColorStop(1, '#4e311d'); c.fillStyle = g; c.fillRect(0, y * 57, w, 57); c.fillStyle = 'rgba(60,34,18,.35)'; for (let i = 0; i < 5; i++) c.fillRect((i * 271 + y * 97) % w, y * 57 + 14 + i * 6, 130, 2); } }],
    saray: ['#4a2a2e', (c, w, h) => { c.fillStyle = '#6d2f42'; c.fillRect(0, 0, w, h); c.strokeStyle = '#8f4a55'; c.lineWidth = 4; for (let y = 0; y < 6; y++) for (let x = 0; x < 13; x++) { const X = x * 84 + (y % 2 ? 42 : 0), Y = y * 56 + 10; c.beginPath(); c.moveTo(X, Y - 26); c.quadraticCurveTo(X + 26, Y, X, Y + 26); c.quadraticCurveTo(X - 26, Y, X, Y - 26); c.stroke(); } c.fillStyle = '#3d2320'; c.fillRect(0, h * .6, w, h * .4); c.strokeStyle = '#c99a4a'; c.lineWidth = 5; for (let x = 0; x < 6; x++) c.strokeRect(x * 172 + 16, h * .66, 140, h * .28); c.fillStyle = '#c99a4a'; c.fillRect(0, h * .585, w, 10); }]
  };
  const dokular = {}; function odaSus(ad) { const o = ODA[ad]; duvarM.material.map = o ? dokular[ad] || (dokular[ad] = doku(1024, 512, o[1])) : duvarM.polis; duvarM.material.needsUpdate = true; zemM.material.color.set(o ? o[0] : '#33292b'); kapi.visible = !o; }
  const yuzKur = k => { let agiz, kas, damla; const g = new T.Group(), mt = c => new T.MeshBasicMaterial({ color: c });
    agiz = new T.Mesh(new T.SphereGeometry(.034, 16, 10), mt('#5a1620')); agiz.position.set(0, -.086, .168); agiz.scale.set(1, .1, .35); agiz.visible = false; const kr = k.robot ? '#f2c14e' : k.sac[0] === 'kel' ? '#5a4a40' : MO.koyu(k.sac[1], .5); kas = [-1, 1].map(s => { const a = new T.Mesh(new T.BoxGeometry(.066, .02, .02), mt(kr)); a.position.set(s * .07, .078, .178); a.s = s; g.add(a); return a; });
    damla = [0, 1, 2].map(i => { const a = new T.Mesh(new T.SphereGeometry(.02, 10, 8), new T.MeshBasicMaterial({ color: '#a9ddf2', transparent: true })); a.visible = false; a.i = i; g.add(a); return a; }); g.add(agiz); return { g, agiz, kas, damla }; };
  const mizacOf = (v, p) => { const k = v.kisiler[p]; return k.mizac || MIZAC[(kar(k.ad + (k.is0 || k.is), 8) + p) % 8]; };

  /* ---------- ek söz ----------
     Her vakada bir kişi, doğru yoldan yaklaşılınca doğru bir söz daha verir. Çözümden hesaplanır; yalancı ve kurban seçilmez,
     kurbandan ya da odada kimin olduğundan söz etmez. Vaka onsuz da çözülür. */
  function ekSoz(v) {
    if (v._ek !== undefined) return v._ek; let son = null; const M = Mantik, h = M.hazirla(v), n = v.n, s = M.coz(v, M.gercek(v));
    if (s.tamam) {
      const c = s.D.map(x => x[0]), L = [];
      for (let p = 0; p < n - 1; p++) {
        if (v.kural && (v.kural.yalanci === p || v.kural.karanlik === h.oda[c[p]])) continue;
        const soz = v.ipucu[p].filter(i => !M.iliski(i)), var1 = h.acik.filter(k => soz.every(i => M.tekli(h, i, k))), ad = [];
        for (const e of new Set(h.komsu(c[p]).filter(k => h.oda[k] === h.oda[c[p]]).map(k => h.esya[k]))) if (e !== '.' && !M.ESYA[e].ust) ad.push(['yan', e]);
        const e = h.esya[c[p]]; if (e !== '.') ad.push(['ust', e]); if (h.pencere.has(c[p])) ad.push(['pencere']); for (const o of h.odalar) if (o !== h.oda[c[p]]) ad.push(['degil', o]);
        for (const i of ad) { if (v.ipucu[p].some(x => JSON.stringify(x) === JSON.stringify(i))) continue; const kal = var1.filter(k => M.tekli(h, i, k)).length; if (kal >= 2 && kal < var1.length) L.push({ p, i, puan: Math.abs(kal - 4) + (i[0] === 'degil' ? 3 : 0) + kar(v.id + p, 5) }); }
      }
      if (L.length) { L.sort((a, b) => a.puan - b.puan || a.p - b.p); son = { p: L[0].p, i: L[0].i }; }
    }
    Object.defineProperty(v, '_ek', { value: son }); return son;
  }
  const soyler = (v, i) => Mantik.ben(Mantik.cumle(v, i));
  const ifadeSoz = (v, p, ek) => [...v.ipucu[p], ...(ek && ekSoz(v) && ekSoz(v).p === p ? [ekSoz(v).i] : [])].map(i => soyler(v, i)).join(' ');
  // haritadaki yeri kendi sözüyle uyuşuyor mu? yer: {kişi: kare}
  function celisen(v, p, yer) {
    const M = Mantik, h = M.hazirla(v), c = yer[p]; let eksik = null;
    for (const i of v.ipucu[p]) {
      if (M.iliski(i)) { const o = i[0] === '!' ? i[1][1] : i[1]; if (yer[o] === undefined) { eksik = o; continue; } if (!M.ikili(h, i, c, yer[o])) return { i }; }
      else if (i[0] === 'yalniz') { if (Object.entries(yer).some(([q, k]) => +q !== p && h.oda[k] === h.oda[c])) return { i }; }
      else if (!M.tekli(h, i, c)) return { i };
    } return { eksik };
  }
  // iki söz aynı anda doğru olabilir mi?
  function birArada(v, a, b) {
    const M = Mantik, h = M.hazirla(v), tek = p => h.acik.filter(c => v.ipucu[p].every(i => M.iliski(i) || M.tekli(h, i, c))), A = tek(a), B = tek(b), yal = p => v.ipucu[p].some(i => i[0] === 'yalniz'), ik = (p, q, x, y) => v.ipucu[p].every(i => !M.iliski(i) || i[1] !== q || M.ikili(h, i, x, y));
    return A.some(x => B.some(y => h.satir(x) !== h.satir(y) && h.sutun(x) !== h.sutun(y) && ik(a, b, x, y) && ik(b, a, y, x) && !(h.oda[x] === h.oda[y] && (yal(a) || yal(b)))));
  }

  /* ---------- konuşma sırası ---------- */
  const kisiAd = p => S.v.kisiler[p].ad, KURBAN = () => S.v.n - 1;
  function oyuncu(p, x, olc) { const k = S.v.kisiler[p], g = MO.karakter(k), y = yuzKur(k); g.bas.add(y.g); g.ic.rotation.x = 0; g.traverse(o => { if (o.isMesh) o.castShadow = true; }); sah.add(g); return { p, k, g, agiz: y.agiz, kas: y.kas, damla: y.damla, mizac: mizacOf(S.v, p), x, hx: x, olc, ho: olc, gir: 1, tb: performance.now(), tepki: '', sesT: 170 + kar(k.ad, 9) * 22 + (k.boy ? (1 - k.boy) * 300 : 0) }; }
  const sil = o => { if (!o) return; sah.remove(o.g); o.g.traverse(q => { if (q.geometry) q.geometry.dispose(); if (q.material) for (const m of [].concat(q.material)) if (m !== MO.mat) m.dispose(); }); };
  // s: { m: söz, k: konuşan (kişi no ya da -1: sen), t: tür (laf|kanit|sen), h: hareket, y: yakın çekim, n: alttaki not, f: söz başlarken yapılacak }
  const sirala = l => { if (S.kuyruk.some(s => s.ek)) S.o.ekYaz(); S.kuyruk = l.slice(); ilerle(); };
  function ilerle() {
    const s = S.kuyruk.shift(); if (!s) { S.bitti1 = true; return ciz(); } S.bitti1 = false; const o = s.k === undefined ? S.o1 : s.k < 0 ? null : S.o2 && S.o2.p === s.k ? S.o2 : S.o1; S.kim = o; S.metin = s.m; S.b = performance.now(); S.harf = 0; S.yak = s.y || 0; S.sonN = s.n;
    if (o) { o.tepki = s.h || ''; o.tb = S.b; } if (s.f) s.f(); el('sorguSoz').textContent = ''; el('sorguKim').textContent = s.k === -1 ? Y('Sen', 'You') : S.o2 ? o.k.ad : ''; el('sorguOku').textContent = (el('sorguKim').textContent ? el('sorguKim').textContent + ': ' : '') + s.m;
    const t = s.t || 'laf', e = el('sorguNot'); e.className = t; e.textContent = s.n || (t === 'kanit' ? Y('İfadesi budur.', 'This is the statement.') : t === 'sen' ? '' : S.final ? '' : Y('Bu söz kanıt sayılmaz.', 'This does not count as evidence.')); ciz();
  }
  const dolu = () => S.harf >= S.metin.length;
  function atla() { if (!S || S.kapan) return; if (!dolu()) S.b = performance.now() - S.metin.length * 26 - 400; else if (S.kuyruk.length) ilerle(); }
  const sec = (l, a) => { const i = (S.say[a] = (S.say[a] ?? kar(S.o1.k.ad + a, 2) - 1) + 1); return dolgu(globalThis.Dil ? Dil.c(l[i % l.length]) : l[i % l.length]); };
  const dolgu = s => s.replace(/\{V\}/g, kisiAd(KURBAN())).replace(/\{B\}/g, kisiAd(S.baska)), laf = (o, ad) => dolgu(o.k.laf && o.k.laf[ad] ? o.k.laf[ad][EN ? 1 : 0] : SV.laf(o.mizac, ad)), kalip = o => o.k.sorgu || SOZ[o.mizac];
  const ger = (o, x) => { S.sinir[o.p] = kis((S.sinir[o.p] || 0) + x); };

  /* ---------- eylemler ----------
     Aynı durumda aynı eylem iki ekranda da aynı sonucu verir; birlikte sorguda yalnız eylemin adı yollanır. */
  const YOLN = { su: ['Bir şey saklıyor gibi. Dudakları kurumuş.', 'Seems to be hiding something. Lips look dry.'], foto: ['Bir şey saklıyor gibi. {V} deyince gözleri dalıyor.', 'Seems to be hiding something. Goes quiet at the name {V}.'], kayit: ['Bir şey saklıyor gibi. Sözlerinin kayda geçmesini istiyor.', 'Seems to be hiding something. Wants to be on the record.'], bas: ['Bir şey saklıyor gibi. Ama uyumak üzere.', 'Seems to be hiding something. But nearly asleep.'] };
  const sakli = o => { const e = ekSoz(S.v); return !!e && e.p === o.p && !S.o.ekVar(); }, yol = o => SV.YOL[o.mizac];
  const acil = o => { const e = ekSoz(S.v); return [{ m: laf(o, 'sir'), h: 'anlat', y: .6, n: ' ' }, { m: soyler(S.v, e.i), t: 'kanit', ek: 1, h: 'anlat', y: 1, n: Y('Yeni ifade! Kartına yazıldı, kesinlikle doğru.', 'New statement! Added to the card. It is certainly true.'), f: () => { Ses.ipucu(); S.o.ekYaz(); } }]; };
  const susuyor = o => ({ m: laf(o, 'sus'), h: 'sus', n: Y('Konuşmayı kesti. Bir bardak su iyi gelebilir.', 'Has stopped talking. A glass of water might help.') });
  function yap(q) {
    if (!S || S.kapan) return; const o = S.o1; S.sorulan[q] = 1;
    if (S.final) return sonrakiKanit(); if (q === 'gonder') { if (S.o2) { sil(S.o2); S.o2 = null; } o.hx = 0; o.ho = 1.28; Ses.koy(); return sirala([{ m: sec(kalip(o).selam, 's'), h: 'selam' }]); }
    if (/^y\d$/.test(q)) return yuzlestir(+q[1]); if (S.o2) return ikili(q);
    if (S.sus && q !== 'su') { if (q === 'bas') { o.vurus = performance.now(); Ses.masa(); } else if (q === 'kayit') S.kayit = !S.kayit; return sirala([susuyor(o)]); }
    if (q === 'yer') return sirala([{ m: ifadeSoz(S.v, o.p, S.o.ekVar()), t: 'kanit', h: 'anlat' }]);
    if (q === 'kurban') return sirala([{ m: sec(kalip(o).kurban, 'v'), h: 'dusun' }]);
    if (q === 'vaka') return sirala([{ m: dolgu(SV.cevap(S.v, o.p)), h: 'dusun' }]);
    if (q === 'kim') return sirala([{ m: sec(kalip(o).kim, 'b'), h: 'isaret' }]);
    if (q === 'bas') { o.vurus = performance.now(); S.sars = performance.now(); Ses.masa(); ger(o, o.mizac === 'soguk' ? .2 : o.mizac === 'yorgun' ? .24 : .34); if (S.sinir[o.p] >= .99) { S.sus = true; return sirala([{ ...susuyor(o), h: 'sars' }]); } const l = [{ m: sec(kalip(o).bas, 'm'), h: 'sars' }]; return sirala(sakli(o) && yol(o) === 'bas' ? [...l, ...acil(o)] : l); }
    if (q === 'su') { const ilk = !S.su || S.sus; S.su = performance.now(); Ses.koy(); ger(o, -.45); S.sus = false; const l = [{ m: laf(o, 'su'), h: 'icer', n: ilk ? undefined : Y('Bardağı doldurdun.', 'You refilled the glass.') }]; return sirala(sakli(o) && yol(o) === 'su' ? [...l, ...acil(o)] : l); }
    if (q === 'foto') { if (!S.foto) { S.foto = performance.now(); fotoKoy(); } Ses.sayfa(); ger(o, .12); const l = [{ m: laf(o, 'foto'), h: 'cek', y: .5 }]; return sirala(sakli(o) && yol(o) === 'foto' ? [...l, ...acil(o)] : l); }
    if (q === 'kayit') { S.kayit = !S.kayit; Ses.salter(); if (!S.kayit) return sirala([{ m: Y('Kayıt durdu.', 'Recording stopped.'), k: -1, t: 'sen' }]); ger(o, .06); const l = [{ m: laf(o, 'kayit'), h: 'isaret' }]; return sirala(sakli(o) && yol(o) === 'kayit' ? [...l, ...acil(o)] : l); }
    if (q === 'celiski') {
      const yer = S.o.yer(), c = yer[o.p]; if (c === undefined) return sirala([{ m: Y('Seni henüz haritada bir yere koymadım.', 'I have not placed you on the map yet.'), k: -1, t: 'sen', n: Y('Önce taşını yerleştir, sonra yüzüne vur.', 'Place the piece first, then confront.') }]);
      const x = celisen(S.v, o.p, yer), kr = S.o.kareAd(c); if (!x.i) return sirala([{ m: Y(`Haritada yerin ${kr}. Sözün buna uyuyor.`, `The map has you at ${kr}. Your story fits.`), k: -1, t: 'sen' }, { m: laf(o, 'tutuyor'), h: 'anlat', n: x.eksik != null ? Y(`${kisiAd(x.eksik)} yerleşince bir daha sor.`, `Ask again once ${kisiAd(x.eksik)} is placed.`) : Y('Sözü yerine uyuyor. Kare yine de kesin değil.', 'The story fits the square. That does not prove it is right.') }]);
      ger(o, .18); return sirala([{ m: Y(`“${soyler(S.v, x.i)}” dedin. Ama haritada yerin ${kr}. Bu uymuyor!`, `You said “${soyler(S.v, x.i)}” But the map has you at ${kr}. That doesn’t fit!`), k: -1, t: 'sen' }, { m: laf(o, 'celiski'), h: 'cek', y: 1, n: S.o.yalanVar() ? Y('Ya yeri yanlış ya da yalan söylüyor.', 'Either the square is wrong, or this is a lie.') : Y('Bu vakada kimse yalan söylemiyor. Taşının yerini değiştir.', 'Nobody lies in this case. Move the piece.') }]);
    }
  }
  function yuzlestir(p) { const o = S.o1; if (p === o.p || p >= KURBAN() || S.o2) return; S.secim = false; S.o2 = oyuncu(p, .56, 1.04); S.o2.gir = 0; o.hx = -.56; o.ho = 1.04; S.tur = 0; Ses.kilit(); sirala([{ m: Y(`${kisiAd(p)}, sen de otur. Bunu yüz yüze konuşacağız.`, `${kisiAd(p)}, take a seat. We’ll settle this face to face.`), k: -1, t: 'sen' }, ...kapis()]); }
  function kapis() { const [a, b] = S.tur++ % 2 ? [S.o2, S.o1] : [S.o1, S.o2]; return [{ m: laf(a, 'saldiri'), k: a.p, h: 'isaret', f: () => ger(b, .12) }, { m: laf(b, 'savunma'), k: b.p, h: 'cek', f: () => ger(a, .06) }]; }
  function ikili(q) {
    if (q === 'kapis') return sirala(kapis());
    if (q === 'karsi') { const a = S.o1, b = S.o2, ek = S.o.ekVar(), iyi = birArada(S.v, a.p, b.p); return sirala([{ m: ifadeSoz(S.v, a.p, ek), k: a.p, t: 'kanit', h: 'anlat' }, { m: ifadeSoz(S.v, b.p, ek), k: b.p, t: 'kanit', h: 'anlat' }, { m: iyi ? Y('İki söz yan yana durabiliyor.', 'The two statements can both be true.') : Y('Bu iki söz aynı anda doğru olamaz. Biriniz yalan söylüyor!', 'These two statements can’t both be true. One of you is lying!'), k: -1, t: 'sen', n: iyi ? '' : Y('Yalancı bu ikisinden biri.', 'The liar is one of these two.') }]); }
    if (q === 'bas') { S.sars = S.o1.vurus = S.o2.vurus = performance.now(); Ses.masa(); ger(S.o1, .2); ger(S.o2, .2); return sirala([{ m: sec(kalip(S.o1).bas, 'm'), k: S.o1.p, h: 'sars' }, { m: laf(S.o2, 'savunma'), k: S.o2.p, h: 'sars' }]); }
  }
  // final: üç kanıt, sonra itiraf
  function sonrakiKanit() {
    const o = S.o1, v = S.v, n = S.final++; if (n > 3) return kapat(); const V = kisiAd(KURBAN()), od = S.o.finalOda;
    if (n === 1) { ger(o, .3); return sirala([{ m: Y(`O anda ${od.de[0].toLocaleLowerCase('tr') + od.de.slice(1)} yalnız ikiniz vardınız: Sen ve ${V}.`, `At that moment there were only two of you in there (${od.ad}): you and ${V}.`), k: -1, t: 'sen' }, { m: laf(o, 'inkar'), h: 'cek' }]); }
    if (n === 2) { ger(o, .3); return sirala([{ m: Y(`Peki bunu tanıyor musun? “${S.o.nesne}”.`, `Then do you recognise this? “${S.o.nesne}”.`), k: -1, t: 'sen', f: () => { S.kanit = performance.now(); kanitKoy(S.o.nesne); Ses.sayfa(); } }, { m: laf(o, 'inkar2'), h: 'sars', y: .4 }]); }
    S.sinir[o.p] = 1; return sirala([{ m: Y('Herkesin yeri belli. O odaya üçüncü biri hiç girmedi.', 'Everyone is accounted for. No third person ever entered that room.'), k: -1, t: 'sen', f: () => { S.sars = o.vurus = performance.now(); Ses.masa(); } }, { m: laf(o, 'itiraf'), h: 'cok', y: 1, n: Y('İtiraf etti.', 'Confessed.'), f: () => Ses.kalp() }]);
  }
  const kap = (m, t) => { if (m.map) m.map.dispose(); m.map = t; m.needsUpdate = true; };
  function fotoKoy() { const i = new Image(), s = S; i.onload = () => { if (S !== s) return; kap(foto.yuz.material, doku(272, 320, (c, w, h) => { c.fillStyle = '#c9a98a'; c.fillRect(0, 0, w, h); c.drawImage(i, 6, 0, w - 12, (w - 12) * 240 / 220); c.fillStyle = '#fbf6ea'; c.fillRect(0, h - 56, w, 56); c.fillStyle = '#2a1b22'; c.font = '600 42px Caveat, cursive'; c.textAlign = 'center'; c.fillText(s.v.kisiler[s.v.n - 1].ad, w / 2, h - 16); })); }; i.src = S.o.portre(S.v.kisiler[KURBAN()]); }
  function kanitKoy(m) { kap(kanit.yuz.material, doku(620, 380, (c, w, h) => { c.fillStyle = '#fbf5e4'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d9cdb2'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(30, 70 + i * 50); c.lineTo(w - 30, 70 + i * 50); c.stroke(); } c.fillStyle = '#c8202f'; c.beginPath(); c.arc(w - 66, h - 58, 36, 0, 7); c.fill(); c.fillStyle = '#2c2a63'; c.textAlign = 'center'; let p = 92; do { c.font = `600 ${p -= 4}px Caveat, cursive`; } while (c.measureText(m).width > w - 60 && p > 30); c.fillText(m, w / 2, h / 2 + 18); })); }

  /* ---------- düğmeler ---------- */
  const IKON = { bas: 'M6 12V7a1.6 1.6 0 0 1 3 0V6a1.6 1.6 0 0 1 3.200 0V6.500a1.600 1.600 0 0 1 3.200 0V8a1.500 1.500 0 0 1 3 0v6c0 4-2 7-6.200 7S6 18 5 15l-1-2.500', su: 'M6 3h12l-1.500 18h-9zM6.700 10h10.600', foto: 'M4 4h16v16H4zM8 15.500c1-2 2.500-3 4-3s3 1 4 3M12 7.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4', kayit: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21', celiski: 'M12 3L2.500 20h19zM12 9.500v5M12 17.300v.2', yuz: 'M7.500 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6M16.500 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6M2.500 20c0-4 2-6.500 5-6.500s4.500 2 4.500 6.500c0-4.500 1.500-6.500 4.500-6.500s5 2.500 5 6.500', kapis: 'M4 8h12l-3-4M20 16H8l3 4', karsi: 'M4 5h7v14H4zM13 5h7v14h-7z', gonder: 'M14 4h6v16h-6M3 12h11M10 8l4 4-4 4' };
  // birlikte: biri kötü polis (masaya vurur, yüzleştirir), öteki iyi polis (su, fotoğraf, kayıt)
  const SERT = ['bas', 'celiski', 'yuz', 'kapis'], YUMUSAK = ['su', 'foto', 'kayit', 'karsi', 'gonder'];
  const benimMi = q => !S.es || (S.rol === 'kotu' ? !YUMUSAK.includes(q) : !SERT.includes(q));
  function ciz() {
    if (!S) return; const kt = el('sorguTuslar'), et = el('sorguEylem'), d = (q, m, ik) => `<button type="button" data-q="${q}"${S.sorulan[q] && !ik ? ' class="soruldu"' : ''}${q === 'kayit' ? ` aria-pressed="${!!S.kayit}"` : ''}>${ik ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IKON[ik]}"/></svg>` : ''}<span>${m}</span></button>`; let a = '', b = ''; const V = kisiAd(KURBAN());
    if (S.final) { a = S.final > 3 ? d('son', Y('O geceyi göster', 'Show that night')) : d('son', Y(`Kanıtı masaya koy (${S.final}/3)`, `Put down the evidence (${S.final}/3)`)); if (!S.bitti1) a = `<button type="button" data-q="atla">${Y('Devam', 'Continue')}</button>`; }
    else if (S.secim) { a = S.v.kisiler.map((k, p) => p === S.o1.p || p === KURBAN() ? '' : d('y' + p, k.ad)).join(''); b = `<button type="button" data-q="vaz"><span>${Y('Vazgeç', 'Cancel')}</span></button>`; }
    else if (S.o2) b = [['kapis', Y('Kapıştır', 'Let them argue')], ['karsi', Y('Sözleri karşılaştır', 'Compare statements')], ['bas', Y('Masaya vur', 'Bang the table')], ['gonder', Y(kisiAd(S.o2.p) + ' çıksın', 'Send ' + kisiAd(S.o2.p) + ' out')]].filter(x => benimMi(x[0])).map(x => d(x[0], x[1], x[0])).join('');
    else { a = d('yer', Y('O sırada neredeydin?', 'Where were you at the time?')) + d('kurban', Y(Mantik.yi(V) + ' tanır mıydın?', `Did you know ${V}?`)) + d('vaka', dolgu(SV.soru(S.v))) + d('kim', Y('Kimden şüpheleniyorsun?', 'Who do you suspect?')); b = [['bas', Y('Masaya vur', 'Bang the table')], ['su', Y('Su uzat', 'Offer water')], ['foto', Y('Fotoğrafı göster', 'Show the photo')], ['kayit', S.kayit ? Y('Kaydı durdur', 'Stop recording') : Y('Kayda al', 'Record')], ['celiski', Y('Haritayla sına', 'Test on the map')], ['yuz', Y('Yüzleştir', 'Face-off')]].filter(x => benimMi(x[0])).map(x => d(x[0], x[1], x[0])).join(''); }
    const od = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.q : null; if (S.cizim !== a + b) { S.cizim = a + b; kt.innerHTML = a; et.innerHTML = b; if (od) { const x = kutu.querySelector(`[data-q="${od}"]`) || kutu.querySelector('[data-q]'); if (x) x.focus({ preventScroll: true }); } }
    kt.hidden = !a; et.hidden = !b; const r = el('sorguRol'); r.hidden = !S.es; if (S.es) r.innerHTML = `<b>${S.rol === 'kotu' ? Y('Sen kötü polissin', 'You are the bad cop') : Y('Sen iyi polissin', 'You are the good cop')}</b><span>${Y('Değiştir', 'Swap')}</span>`;
    el('sorguAd').textContent = S.o2 ? S.o1.k.ad + ' & ' + S.o2.k.ad : S.o1.k.ad; kutu.classList.toggle('cift', !!S.o2); el('sorguIs').textContent = S.o2 ? Y('Yüzleştirme', 'Face-off') : S.o1.k.is; el('sorguKapat').textContent = S.final ? Y('Geç', 'Skip') : Y('Masadan kalk', 'Leave the table');
  }

  /* ---------- açma, kapama, birlikte ----------
     o: { yer(), kareAd(c), portre(k), ekVar(), ekYaz(), yalanVar(), yolla(m) | null, final, finalOda, nesne, hal } */
  function ac(cizer, v, p, bitti, o) {
    if (S) return; if (!sah) kur(); const k = v.kisiler[p]; let b = kar(k.ad + v.id, v.n - 2); if (b >= p) b++;
    S = { cizer, v, p, k, bitti, o, baska: b, say: {}, sinir: {}, sorulan: {}, b0: performance.now(), kuyruk: [], metin: '', harf: 0, zm: 0, yak: 0, final: o.final ? 1 : 0, es: false, rol: 'kotu', konuk: !!o.hal }; S.o1 = oyuncu(p, 0, 1.28); S.mizac = S.o1.mizac; S.sinir[p] = { gergin: .3, sinirli: .3, korkak: .3 }[S.mizac] || .1; odaSus(SV.oda(v.id)); bardak.visible = foto.visible = kanit.visible = led.visible = false; golge.material.opacity = 0;
    kutu.hidden = false; kutu.classList.remove('git'); kutu.classList.toggle('final2', !!o.final); Ses.lamba();
    if (o.hal) { const h = o.hal; Object.assign(S, { say: h.say, sinir: h.sinir, sus: h.sus, kayit: h.kayit, es: true, rol: h.rol, sorulan: h.sorulan }); if (h.su) S.su = performance.now(); if (h.foto) { S.foto = performance.now(); fotoKoy(); } if (h.y2 != null) { S.o2 = oyuncu(h.y2, .56, 1.04); S.o1.hx = -.56; S.o1.ho = 1.04; S.tur = h.tur; } sirala([{ m: Y('Eşinin yanına oturdun.', 'You sat down next to your partner.'), k: -1, t: 'sen' }]); }
    else if (o.final) sirala([{ m: Y(`Otur, ${k.ad}. Bu sefer soru sormayacağım.`, `Sit down, ${k.ad}. No questions this time.`), k: -1, t: 'sen' }]);
    else sirala([{ m: sec(kalip(S.o1).selam, 's'), h: 'selam', n: sakli(S.o1) ? dolgu(Y(...YOLN[yol(S.o1)])) : undefined }]);
    if (o.yolla && !o.hal && !o.final) o.yolla({ e: 'ac', p }); kutu.querySelector('[data-q],#sorguKapat').focus({ preventScroll: true });
  }
  function kapat(uzak) { if (!S || S.kapan) return; const s = S; S.kapan = 1; kutu.classList.add('git'); Ses.sayfa(); if (uzak !== true && s.o.yolla && !s.o.final) s.o.yolla({ e: s.konuk ? 'cik' : 'kapat' }); setTimeout(() => { kutu.hidden = true; sil(s.o1); sil(s.o2); S = null; s.bitti(s.p); }, 260); }
  const hal = () => ({ say: S.say, sinir: S.sinir, sus: !!S.sus, kayit: !!S.kayit, sorulan: S.sorulan, su: !!S.su, foto: !!S.foto, y2: S.o2 ? S.o2.p : null, tur: S.tur || 0, rol: S.rol === 'kotu' ? 'iyi' : 'kotu' });
  function bas(q) {
    if (!S || S.kapan) return; if (q === 'atla') return atla(); Ses.sec(); if (q === 'yuz') { S.secim = true; return ciz(); } if (q === 'vaz') { S.secim = false; return ciz(); } if (S.final) return yap(q); if (/^y\d$/.test(q)) S.secim = false;
    if (S.es && S.konuk) return S.o.yolla({ e: 'iste', q }); yap(q); if (S && S.es) S.o.yolla({ e: 'q', q });
  }
  const temizSay = (x, u) => { const o = {}; if (x && typeof x === 'object') for (const k of Object.keys(x).slice(0, 30)) if (/^\w{1,8}$/.test(k) && Number.isFinite(x[k])) o[k] = kis(x[k], -1, u); return o; };
  const HER = ['yer', 'kurban', 'vaka', 'kim', ...SERT, ...YUMUSAK], qOlur = q => typeof q === 'string' && (HER.includes(q) && q !== 'yuz' || /^y\d$/.test(q) && +q[1] < KURBAN());
  // karşıdan gelen hâl denetlenip açılır; bozuksa null
  const halTemiz = (h, v, p) => { if (!h || typeof h !== 'object') return null; const y2 = Number.isInteger(h.y2) && h.y2 >= 0 && h.y2 < v.n - 1 && h.y2 !== p ? h.y2 : null; return { say: temizSay(h.say, 1e4), sinir: temizSay(h.sinir, 1), sorulan: temizSay(h.sorulan, 1), sus: h.sus === true, kayit: h.kayit === true, su: h.su === true, foto: h.foto === true, y2, tur: Number.isInteger(h.tur) ? kis(h.tur, 0, 1e4) : 0, rol: h.rol === 'kotu' ? 'kotu' : 'iyi' }; };
  function uzak(m) { // eşten gelen sorgu mesajı
    if (!S || S.final || S.kapan) return;
    if (m.e === 'gir' && !S.konuk) { S.es = true; S.o.yolla({ e: 'hal', p: S.p, h: hal() }); el('sorguNot').textContent = Y('Eşin de masaya oturdu.', 'Your partner sat down too.'); Ses.koy(); return ciz(); }
    if (m.e === 'cik' && !S.konuk) { S.es = false; el('sorguNot').textContent = Y('Eşin masadan kalktı.', 'Your partner left the table.'); return ciz(); }
    if (m.e === 'iste' && !S.konuk && S.es && qOlur(m.q)) { yap(m.q); if (S) S.o.yolla({ e: 'q', q: m.q }); return; }
    if (m.e === 'q' && S.konuk && qOlur(m.q)) return yap(m.q); if (m.e === 'kapat' && S.konuk) return kapat(true); if (m.e === 'rol' && S.es) { S.rol = S.rol === 'kotu' ? 'iyi' : 'kotu'; return ciz(); }
  }
  function koptu() { if (!S || !S.es) return; if (S.konuk) return kapat(true); S.es = false; ciz(); }

  /* ---------- her kare ---------- */
  function poz(o, z, t, konus) {
    const g = o.g, M = o.mizac, { agiz, kas, damla } = o, sin = S.sinir[o.p] || 0, tb = (z - o.tb) / 1000, ilk = kis(1 - tb / 1.2), sn = Math.sin; let bx = sn(t * 1.7) * .02, by = sn(t * .8) * .1, bz = 0, gx = 0, gy = 0, gz = 0, kl = sn(t * 1.2) * .05, yk = 0, ks = 0, kh = 0, nefes = 1 + sn(t * (M === 'korkak' || M === 'gergin' ? 4.5 : 1.8)) * .009, ter = 0, yas = 0;
    if (M === 'gergin') { by += sn(t * 3.1) * .16; gz = sn(t * 13) * .008; ks = .22; ter = 1; } if (M === 'sinirli') { gx = .1; ks = -.38; kh = -.016; bx += .06; if (konus) kl = -.7 - Math.abs(sn(t * 7)) * .5; } if (M === 'soguk') { by *= .35; bz = .05; } if (M === 'aglak') { bx += .16; ks = .34; yas = 1; gz = sn(t * 6) * .008; } if (M === 'neseli') { yk = Math.abs(sn(t * 3)) * .035; bz = sn(t * 3) * .1; kh = .016; if (konus) kl = -1 + sn(t * 9) * .3; } if (M === 'ukala') { bx -= .15; gx = -.06; bz = -.08; kh = .008; } if (M === 'korkak') { yk = -.06; by += sn(t * 1.6) * .42; gz = sn(t * 27) * .007; ks = .34; kh = .014; ter = 1; } if (M === 'yorgun') { const u = kis(sn(t * .7) * 1.6 - .5); bx += u * .32 * (konus ? .2 : 1); ks = .12; kh = -.008; }
    if (o.tepki === 'anlat' && konus) kl = -.75 + sn(t * 6) * .28; if (o.tepki === 'dusun') { by += .3 * ilk; bx -= .1 * ilk; } if (o.tepki === 'isaret') { kl = -1.5 * kis(tb * 4) * kis(3 - tb); gy = .22 * kis(tb * 3) * kis(3 - tb); by += sn(tb * 5) * .3 * ilk; } if (o.tepki === 'sars') { yk += Math.abs(sn(tb * 14)) * .12 * ilk; gz += sn(tb * 30) * .07 * ilk; ks += .3 * ilk; kh += .02 * ilk; if (M === 'sinirli') { gx += .2 * ilk; kl = -1.3 * ilk; } if (M === 'soguk') yk *= .12; }
    if (o.vurus && z - o.vurus < 420) { yk += sn(kis((z - o.vurus) / 420) * PI) * .16 * (M === 'soguk' ? .15 : 1); kl = -1.2; } if (konus) bx += sn(t * 9) * .035;
    if (sin > .35) { gz += sn(t * 26) * .011 * sin; by += sn(t * 5) * .1 * sin; } if (sin > .6 && M !== 'soguk') ter = 1; if (o.tepki === 'cok') { bx += .34 * kis(tb * 2); ks = .4; kl = -.4; } if (o.tepki === 'cek') { bx -= .12 * kis(tb * 5) * kis(2 - tb); gx -= .1 * kis(tb * 5) * kis(2 - tb); } if (o.tepki === 'sus') { bx += .2; by = .5; ks -= .2; } if (o.tepki === 'icer') { const u = kis(tb * 2) * kis(3 - tb * 1.4); kl = -1.55 * u; bx -= .12 * u; } if (S.o2) by += o.x < 0 ? .42 : -.42;
    g.position.set(o.x, -.2 + (1.28 - o.olc) * .95 + yk + (o.gir < 1 ? (1 - o.gir) * -1.6 : 0), -.1); g.scale.setScalar(o.olc); g.ic.rotation.set(gx, gy, gz); g.ic.scale.set(1, nefes * .98 * (o.k.boy || 1), 1); g.bas.rotation.set(bx, by, bz); g.kol.rotation.x = kl; for (const q of kas) { q.rotation.z = q.s * -(ks + .12); q.position.y = .078 + kh + (M === 'ukala' && q.s > 0 ? .014 : 0); }
    for (const e of damla) { const q = (t * .55 + e.i * .37) % 1; e.visible = !!(ter || yas) && (yas || e.i < 2); e.position.set(yas ? (e.i % 2 ? .072 : -.072) : (e.i ? .17 : -.16), yas ? -.02 - q * .16 : .12 - q * .17, yas ? .172 : .1); e.material.opacity = 1 - q * .8; e.scale.set(.8, 1.2, .8); }
    const ag = konus ? Math.abs(Math.sin(z * .021)) * .75 + .2 : 0; agiz.visible = konus; agiz.scale.y = .15 + ag * .75;
  }
  function kare() {
    const z = performance.now(), t = (z - S.b0) / 1000, a = innerWidth / innerHeight, sn = Math.sin; kam.aspect = a; const dik = a < .9, gir = 1 - (1 - kis(t / 1.1)) ** 3; kam.fov = dik ? 40 : 28; kam.updateProjectionMatrix(); const vr = S.sars && !AZ ? kis(1 - (z - S.sars) / 500) : 0;
    const alcak = innerHeight < 520 && !dik, yk = S.o2 ? 0 : S.yak * (alcak ? .35 : 1); S.zm += (yk - S.zm) * .045; S.iki = (S.iki || 0) + ((S.o2 ? 1 : 0) - (S.iki || 0)) * .07; const zm = S.zm, ik = S.iki;
    kam.position.set(sn(t * .3) * .06 + vr * sn(z * .09) * .03, (dik ? 1.25 : 1.28) + vr * sn(z * .11) * .03 + zm * .06, (dik ? 4.9 : 4.1) + (1 - gir) * 1.6 - zm * (dik ? 1.5 : 1.15) + ik * (dik ? .9 : .5)); kam.lookAt(0, (dik ? .55 : alcak ? .34 : .62) + zm * (dik ? .1 : .13), 0);
    // yazı kutusu yüzü örtmesin: bakılan nokta kutunun üstünde kalan alana kayar
    if (!((S.say2 = (S.say2 || 0) + 1) % 8) || S.kay === undefined) S.kayH = Math.max(0, innerHeight * .56 - (innerHeight - el('sorguAlt').offsetHeight)); S.kay = S.kay === undefined ? S.kayH : S.kay + (S.kayH - S.kay) * .12; if (S.kay > .5) kam.setViewOffset(innerWidth, innerHeight, 0, S.kay, innerWidth, innerHeight); else kam.clearViewOffset();
    lamba.rotation.z = sn(t * 1.5) * (.05 + .1 * Math.exp(-t * .5) + vr * .12); const yan = t < .5 ? (sn(t * 70) > .1 ? 1 : .15) * kis(t * 3) : 1; isik.intensity = 26 * yan; koni.material.opacity = .03 * yan; isik.position.set(sn(lamba.rotation.z) * -.2, 2.15, .6); isik.target.position.set(sn(lamba.rotation.z) * 1.4, 0, .1);
    // söz: harf harf yazılır, her üç harfte bir hece sesi; bitince sıradaki söze geçer
    const o = S.kim, ge = z - S.b, hz = o ? 26 : 17, n = Math.min(S.metin.length, Math.floor(Math.max(0, ge - (o ? 160 : 40)) / hz)); if (n !== S.harf) { if (o && n % 3 === 0 && /\p{L}/u.test(S.metin[n - 1] || '')) Ses.hece(o.sesT * (1 + ((n * 37) % 7 - 3) * .035)); S.harf = n; el('sorguSoz').textContent = S.metin.slice(0, n); if (n === S.metin.length) S.son = z; }
    if (!S.kapan && S.kuyruk.length && dolu() && z - S.son > 500 + S.metin.length * 15) ilerle(); else if (!S.bitti1 && !S.kuyruk.length && dolu()) { S.bitti1 = true; ciz(); }
    const kon = n > 0 && n < S.metin.length; for (const q of [S.o1, S.o2]) if (q) { q.x += (q.hx - q.x) * .1; q.olc += (q.ho - q.olc) * .1; if (q.gir < 1) q.gir = Math.min(1, q.gir + .045); poz(q, z, t, kon && q === o); }
    // masadaki eşyalar
    if (S.su) { const u = 1 - (1 - kis((z - S.su) / 500)) ** 3; bardak.visible = true; bardak.position.set(.12 + .2 * u, .545, 1.2 - .62 * u); } if (S.foto) { const u = 1 - (1 - kis((z - S.foto) / 450)) ** 3; foto.visible = true; foto.position.set(-.42 + .42 * ik, .74 - .07 * ik, 1.35 - .32 * u - .3 * ik); foto.rotation.set(-.24 - .3 * ik, .2 * (1 - ik), .05 * (1 - u)); foto.scale.setScalar(1 - .32 * ik); } if (S.kanit) { const u = 1 - (1 - kis((z - S.kanit) / 450)) ** 3; kanit.visible = true; kanit.position.set(dik ? .1 : .52, dik ? .63 : alcak ? .7 : .84, 1.4 - (dik ? .3 : .18) * u); kanit.rotation.set(dik ? -.75 : -.3, dik ? 0 : -.22, 0); kanit.scale.setScalar(dik ? .62 : alcak ? .8 : .7); }
    led.visible = !!S.kayit && sn(t * 5) > -.3; { const u = (t + S.p * 3) % 19, g = kis((u - 8) / 1.5) * kis((13.5 - u) / 1.5); golge.material.opacity = g * .6; golge.position.x = 1.0 + g * .12 + sn(t * .4) * .1; }
    const si = S.sinir[S.p] || 0, e = el('sorguSinir').firstElementChild; if (S.cS !== si) { S.cS = si; e.style.width = Math.round(si * 100) + '%'; el('sorguSinir').classList.toggle('cok', si > .66); }
    masa.position.y = vr ? Math.abs(sn(z * .05)) * .02 * vr : 0; S.cizer.render(sah, kam);
  }
  kutu.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return atla(); if (b.dataset.q) return bas(b.dataset.q); if (b.id === 'sorguKapat') return kapat(); if (b.id === 'sorguRol' && S && S.es) { Ses.sec(); S.rol = S.rol === 'kotu' ? 'iyi' : 'kotu'; S.o.yolla({ e: 'rol' }); ciz(); } });
  addEventListener('keydown', e => { if (S && e.key === 'Escape') { e.preventDefault(); kapat(); } });
  return { ac, kapat, kare, bas, atla, uzak, koptu, halTemiz, ekSoz, soyler, celisen, birArada, mizacOf, MIZAC, SOZ, get acik() { return !!S; }, get durum() { return S; } };
})();
