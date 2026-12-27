// Bulmaca mantığı: ipucu dili, Türkçe cümleler ve tahminsiz çözücü.
// Kare numarası = satır * n + sütun. Kurban her zaman kişi listesinin sonuncusudur.
globalThis.Mantik = (() => {
  // ust: üzerinde kişi durabilir. Diğer eşyalar kareyi tamamen kapatır.
  const ESYA = {
    s: { ad: 'sandalye', in: 'sandalyenin', ust: 'sandalyede oturuyordu' },
    y: { ad: 'yatak', in: 'yatağın', ust: 'yatakta uzanıyordu' },
    k: { ad: 'koltuk', in: 'koltuğun', ust: 'koltukta oturuyordu' },
    b: { ad: 'bank', in: 'bankın', ust: 'bankta oturuyordu' },
    h: { ad: 'halı', in: 'halının', ust: 'halının üzerindeydi' },
    t: { ad: 'tabure', in: 'taburenin', ust: 'taburede oturuyordu' },
    m: { ad: 'minder', in: 'minderin', ust: 'minderde oturuyordu' },
    M: { ad: 'masa', in: 'masanın' }, B: { ad: 'saksı bitkisi', in: 'saksı bitkisinin' },
    R: { ad: 'kitaplık', in: 'kitaplığın' }, O: { ad: 'ocak', in: 'ocağın' },
    F: { ad: 'fıçı', in: 'fıçının' }, S: { ad: 'sandık', in: 'sandığın' },
    P: { ad: 'piyano', in: 'piyanonun' }, H: { ad: 'heykel', in: 'heykelin' },
    V: { ad: 'vitrin', in: 'vitrinin' }, A: { ad: 'ağaç', in: 'ağacın' },
    L: { ad: 'lamba', in: 'lambanın' }, D: { ad: 'dümen', in: 'dümenin' },
    K: { ad: 'çelik kasa', in: 'çelik kasanın' }, N: { ad: 'şömine', in: 'şöminenin' },
    W: { ad: 'ayna', in: 'aynanın' }, J: { ad: 'projektör', in: 'projektörün' },
    C: { ad: 'çeşme', in: 'çeşmenin' }, T: { ad: 'tezgâh', in: 'tezgâhın' }, G: { ad: 'gramofon', in: 'gramofonun' }, U: { ad: 'kuyu', in: 'kuyunun' },
    Z: { ad: 'yerküre', in: 'yerkürenin' }, Q: { ad: 'bilgisayar', in: 'bilgisayarın' }, E: { ad: 'el arabası', in: 'el arabasının' }, X: { ad: 'telefon kulübesi', in: 'telefon kulübesinin' }, '?': { ad: 'karanlık', in: 'karanlığın', ust: 'karanlıktaydı' }
  };
  const YON = { kuzey: [-1, 0], guney: [1, 0], bati: [0, -1], dogu: [0, 1] };

  function hazirla(v) {
    if (v._) return v._;
    const n = v.n, oda = v.oda.join(''), esya = v.esya.join('');
    const satir = c => Math.floor(c / n), sutun = c => c % n;
    const komsu = c => {
      const r = satir(c), s = sutun(c), l = [];
      if (r) l.push(c - n); if (r < n - 1) l.push(c + n);
      if (s) l.push(c - 1); if (s < n - 1) l.push(c + 1);
      return l;
    };
    const acik = [];
    for (let c = 0; c < n * n; c++) if (esya[c] === '.' || ESYA[esya[c]].ust) acik.push(c);
    const pencere = new Set((v.pencere || []).map(p => p[0] * n + p[1]));
    const h = { n, kilit: v.kural && v.kural.kilit || null, oda, esya, satir, sutun, komsu, acik, acikSet: new Set(acik), pencere, odalar: [...new Set(oda)] };
    Object.defineProperty(v, '_', { value: h });
    return h;
  }

  // Tek kişilik ipucu: kare uygun mu?
  function tekli(h, i, c) {
    switch (i[0]) {
      case 'oda': return h.oda[c] === i[1];
      case 'degil': return h.oda[c] !== i[1];
      case '!': return i[1][0] === 'yalniz' || !tekli(h, i[1], c);
      case 'anahtar': return (h.oda[c] === h.kilit) === !!i[1];
      case 'ust': return h.esya[c] === i[1] || h.esya[c] === '?' && !!ESYA[i[1]].ust;
      case 'yan': return h.komsu(c).some(k => (h.esya[k] === i[1] || h.esya[k] === '?' && !ESYA[i[1]].ust) && h.oda[k] === h.oda[c]);
      case 'pencere': return h.pencere.has(c);
      case 'satir': return h.satir(c) === i[1];
      case 'sutun': return h.sutun(c) === i[1];
    }
    return true;
  }
  // İki kişilik ipucu: a karesindeki kişi, b karesindeki kişiye göre doğru mu?
  function ikili(h, i, a, b) {
    if (i[0] === '!') return !ikili(h, i[1], a, b);
    if (i[0] === 'birlikte') return h.oda[a] === h.oda[b];
    if (i[0] === 'ayri') return h.oda[a] !== h.oda[b];
    const y = YON[i[0]]; if (!y) return true;
    const f = y[0] ? (h.satir(a) - h.satir(b)) * y[0] : (h.sutun(a) - h.sutun(b)) * y[1];
    return i[2] ? f === i[2] : f > 0;
  }
  const hedef = i => i[0] === '!' ? i[1][1] : i[1]; // iki kişilik ipucunun öteki ucu
  const iliski = i => i[0] === '!' ? iliski(i[1]) : i[0] === 'birlikte' || i[0] === 'ayri' || i[0] in YON;

  // Yayılımlı çözücü. baslangic: {kişi: kare}. Her turda insanın yapabileceği elemeleri uygular.
  function coz(v, ipuclari, baslangic = {}, dur) {
    const h = hazirla(v), K = v.n, kurban = K - 1;
    let D = [];
    for (let p = 0; p < K; p++) {
      if (baslangic[p] !== undefined) D.push([baslangic[p]]);
      else D.push(h.acik.filter(c => (ipuclari[p] || []).every(i => iliski(i) || tekli(h, i, c))));
    }
    const yalniz = p => (ipuclari[p] || []).some(i => i[0] === 'yalniz');
    let tur = 0, degisti = true;
    const ele = (p, f) => { const y = D[p].filter(f); if (y.length < D[p].length) { D[p] = y; degisti = true; } };
    const tekOda = p => { const o = h.oda[D[p][0]]; return D[p].every(c => h.oda[c] === o) ? o : null; };
    while (degisti) {
      if (D.some(d => !d.length)) return { D, tamam: false, bozuk: true, tur };
      if (dur) { const t = D.findIndex((d, p) => d.length === 1 && baslangic[p] === undefined); if (t >= 0) return { D, tek: t, tur }; }
      degisti = false; tur++;
      for (const eks of [h.satir, h.sutun]) {
        for (let p = 0; p < K; p++) {           // kişi tek çizgiye sıkıştıysa o çizgi başkasına kapanır
          const e = eks(D[p][0]);
          if (D[p].every(c => eks(c) === e)) for (let q = 0; q < K; q++) if (q !== p) ele(q, c => eks(c) !== e);
          if (D.some(d => !d.length)) return { D, tamam: false, bozuk: true, tur };
        }
        for (let e = 0; e < K; e++) {           // çizgiye yalnızca bir kişi sığıyorsa oradadır
          const kim = []; for (let p = 0; p < K; p++) if (D[p].some(c => eks(c) === e)) kim.push(p);
          if (!kim.length) return { D, tamam: false, bozuk: true, tur };
          if (kim.length === 1) ele(kim[0], c => eks(c) === e);
        }
      }
      for (let p = 0; p < K; p++) for (const i of ipuclari[p] || []) if (iliski(i)) {
        const q = hedef(i), uy = (a, b) => h.satir(a) !== h.satir(b) && h.sutun(a) !== h.sutun(b) && ikili(h, i, a, b);
        ele(p, a => D[q].some(b => uy(a, b))); ele(q, b => D[p].some(a => uy(a, b)));
      }
      if (D.some(d => !d.length)) continue;
      const kesin = D.map((_, p) => tekOda(p));
      for (let p = 0; p < K; p++) if (yalniz(p)) {
        ele(p, c => !kesin.some((o, q) => q !== p && o === h.oda[c]));
        if (kesin[p]) for (let q = 0; q < K; q++) if (q !== p) ele(q, c => h.oda[c] !== kesin[p]);
      }
      ele(kurban, c => {                        // kurbanın odasında tam bir kişi daha olmalı
        const o = h.oda[c]; let var1 = 0, belki = 0;
        for (let q = 0; q < kurban; q++) { if (kesin[q] === o) var1++; if (!yalniz(q) && D[q].some(x => h.oda[x] === o && h.satir(x) !== h.satir(c) && h.sutun(x) !== h.sutun(c))) belki++; }
        return var1 <= 1 && belki >= 1;
      });
      if (h.kilit) {                            // kilitli odada tam bir kişi (anahtarın sahibi) vardı
        ele(kurban, c => h.oda[c] !== h.kilit); const ic = kesin.findIndex(o => o === h.kilit), ol = []; for (let q = 0; q < kurban; q++) if (D[q].some(c => h.oda[c] === h.kilit)) ol.push(q);
        if (ic >= 0) { for (let q = 0; q < K; q++) if (q !== ic) ele(q, c => h.oda[c] !== h.kilit); } else if (ol.length === 1) ele(ol[0], c => h.oda[c] === h.kilit); else if (!ol.length) return { D, tamam: false, bozuk: true, tur };
      }
      const ko = D[kurban].length && kesin[kurban];
      if (ko) {
        const ic = []; for (let q = 0; q < kurban; q++) if (kesin[q] === ko) ic.push(q);
        const ol = []; for (let q = 0; q < kurban; q++) if (D[q].some(c => h.oda[c] === ko)) ol.push(q);
        if (ic.length === 1) { for (let q = 0; q < kurban; q++) if (q !== ic[0]) ele(q, c => h.oda[c] !== ko); }
        else if (ol.length === 1) ele(ol[0], c => h.oda[c] === ko);
      }
    }
    return { D, tamam: D.every(d => d.length === 1), tur };
  }

  function dogruMu(v, ipuclari, y) {
    const h = hazirla(v), K = v.n, k = K - 1;
    if (new Set(y.map(h.satir)).size < K || new Set(y.map(h.sutun)).size < K || !y.every(c => h.acikSet.has(c))) return false;
    if (y.filter(c => h.oda[c] === h.oda[y[k]]).length !== 2) return false;
    if (h.kilit && y.filter(c => h.oda[c] === h.kilit).length !== 1) return false;
    const yal = p => y.filter(c => h.oda[c] === h.oda[y[p]]).length === 1;
    return ipuclari.every((l, p) => l.every(i => iliski(i) ? ikili(h, i, y[p], y[hedef(i)])
      : i[0] === 'yalniz' ? yal(p) : i[0] === '!' && i[1][0] === 'yalniz' ? !yal(p) : tekli(h, i, y[p])));
  }
  // Kaba kuvvet: çözüm sayısı (en çok "sinir" kadar arar)
  function say(v, ipuclari, sinir = 2) {
    const h = hazirla(v), K = v.n, y = []; let adet = 0;
    const D = []; for (let p = 0; p < K; p++) D.push(h.acik.filter(c => (ipuclari[p] || []).every(i => iliski(i) || tekli(h, i, c))));
    const sira = [...D.keys()].sort((a, b) => D[a].length - D[b].length);
    const git = (d, R, C) => {
      if (adet >= sinir) return;
      if (d === K) { if (dogruMu(v, ipuclari, y)) adet++; return; }
      const p = sira[d];
      for (const c of D[p]) {
        const r = 1 << h.satir(c), s = 1 << h.sutun(c); if (R & r || C & s) continue;
        let ok = true; y[p] = c;
        for (let e = 0; e <= d && ok; e++) for (const i of ipuclari[sira[e]] || []) if (iliski(i) && sira.indexOf(hedef(i)) <= d && !ikili(h, i, y[sira[e]], y[hedef(i)])) { ok = false; break; }
        if (ok) git(d + 1, R | r, C | s);
      }
    };
    git(0, 0, 0); return adet;
  }

  /* Özel kurallar. v.kural: { yalanci: kişi, kilit: oda, karanlik: oda, esik: ışığı yakan doğru taş sayısı } (biri ya da birkaçı) */
  // q'nun her sözü yanlış sayılırsa geçerli olan ipuçları
  const tersle = (ip, q) => ip.map((l, p) => p === q ? l.map(i => ['!', i]) : l);
  const gercek = v => v._g || (Object.defineProperty(v, '_g', { value: v.kural && v.kural.yalanci != null ? tersle(v.ipucu, v.kural.yalanci) : v.ipucu }), v._g);
  // karanlık odanın eşyaları bilinmiyormuş gibi olan kopya
  const karart = v => { const n = v.n; return Object.assign({}, v, { esya: v.esya.map((s, r) => [...s].map((e, k) => v.oda[r][k] === v.kural.karanlik ? '?' : e).join('')) }); };
  // Yalancı bulmacası: tek varsayım tutmalı, ötekiler çelişmeli. Tutanın kimliğini, yoksa -1 verir.
  function yalanciBul(v, ip) {
    let bul = -1; for (let q = 0; q < v.n - 1; q++) { const e = tersle(ip, q), s = coz(v, e); if (s.bozuk) continue; if (!s.tamam) return -1; if (!dogruMu(v, e, s.D.map(d => d[0]))) continue; if (bul >= 0) return -1; bul = q; } return bul;
  }

  // Türkçe ek yardımcıları (özel adlar)
  const INCE = new Set(['Kemal', 'Celal', 'Nihal', 'İclal', 'Meral', 'Zuhal', 'Hilal']); // sonu ince okunan adlar
  const unlu = s => INCE.has(s) ? 'e' : [...s.toLocaleLowerCase('tr')].filter(c => 'aıoueiöü'.includes(c)).pop();
  const sonUnlu = s => 'aıoueiöü'.includes(s.slice(-1).toLocaleLowerCase('tr'));
  const dar = s => ({ a: 'ı', ı: 'ı', o: 'u', u: 'u', e: 'i', i: 'i', ö: 'ü', ü: 'ü' })[unlu(s)];
  const EN = globalThis.Dil && Dil.en;
  const nin = s => EN ? s + '’s' : s + "'" + (sonUnlu(s) ? 'n' : '') + dar(s) + 'n';
  const den = s => EN ? s : s + "'" + ('fstkçşhp'.includes(s.slice(-1)) ? 't' : 'd') + ('aıou'.includes(unlu(s)) ? 'an' : 'en');
  const yi = s => EN ? s : s + "'" + (sonUnlu(s) ? 'y' : '') + dar(s), ye = s => EN ? s : s + "'" + (sonUnlu(s) ? 'y' : '') + ('aıou'.includes(unlu(s)) ? 'a' : 'e');
  const YAD = { kuzey: 'kuzey', guney: 'güney', bati: 'batı', dogu: 'doğu' };
  const SAYI = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz'];
  const buyuk = s => s[0].toLocaleUpperCase('tr') + s.slice(1);
  // İngilizce ifadeler: kişinin adı üstte yazdığı için öznesiz
  const EE = { s: ['sitting on', 'chair'], y: ['lying on', 'bed'], k: ['sitting in', 'armchair'], b: ['sitting on', 'bench'], h: ['standing on', 'rug'], t: ['sitting on', 'stool'], m: ['sitting on', 'cushion'], M: 'table', B: 'potted plant', R: 'bookcase', O: 'stove', F: 'barrel', S: 'crate', P: 'piano', H: 'statue', V: 'display case', A: 'tree', L: 'lamp', D: 'ship’s wheel', K: 'steel safe', N: 'fireplace', W: 'mirror', J: 'projector', C: 'fountain', T: 'counter', G: 'gramophone', U: 'well', Z: 'globe', Q: 'computer', E: 'wheelbarrow', X: 'phone booth', '?': ['in', 'dark'] };
  if (EN) for (const e in ESYA) ESYA[e].ad = Array.isArray(EE[e]) ? EE[e][1] : EE[e];
  const icinde = ad => (/^(Terrace|Deck|Foredeck|Aft deck|Pier|Stage|Platform|Bridge|Pitch|Field|Ring|Backstage|Stands|Snowfield|Square)$/.test(ad) ? 'on the ' : /^(Campsite|Riverside|Market place|Dig site|Customs|Tea counter)$/.test(ad) ? 'at the ' : 'in the ') + ad[0].toLowerCase() + ad.slice(1);
  function ing(v, i, ad, cok) {
    const n = v.n, SY = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'], art = x => cok(x) ? (/^[aeiou]/.test(ESYA[x].ad) ? 'an ' : 'a ') : 'the ', oda = o => icinde(v.odalar[o].ad).replace('on the backstage', 'backstage').replace('at the customs', 'at customs').replace('on the stands', 'in the stands');
    switch (i[0]) {
      case 'oda': return 'Was ' + oda(i[1]) + '.'; case 'degil': return 'Was not ' + oda(i[1]) + '.';
      case 'ust': return 'Was ' + EE[i[1]][0] + ' ' + art(i[1]) + EE[i[1]][1] + '.'; case 'yan': return 'Was next to ' + art(i[1]) + ESYA[i[1]].ad + '.';
      case 'pencere': return 'Was in front of a window.'; case 'yalniz': return 'Was alone in the room.'; case 'anahtar': return i[1] ? 'Had the key.' : 'Did not have the key.';
      case 'satir': return i[1] === 0 ? 'Was in the northernmost row.' : i[1] === n - 1 ? 'Was in the southernmost row.' : `Was in row ${i[1] + 1}.`;
      case 'sutun': return i[1] === 0 ? 'Was in the westernmost column.' : i[1] === n - 1 ? 'Was in the easternmost column.' : `Was in column ${String.fromCharCode(65 + i[1])}.`;
      case 'birlikte': return `Was in the same room as ${ad(i[1])}.`; case 'ayri': return `Was not in the same room as ${ad(i[1])}.`;
      default: { const y = { kuzey: 'north', guney: 'south', bati: 'west', dogu: 'east' }[i[0]], dik = YON[i[0]][0]; return i[2] ? `Was exactly ${SY[i[2]]} ${dik ? 'row' : 'column'}${i[2] > 1 ? 's' : ''} ${y} of ${ad(i[1])}.` : `Was further ${y} than ${ad(i[1])}.`; }
    }
  }
  function cumle(v, i) {
    const h = hazirla(v), ad = p => v.kisiler[p].ad, cok = e => [...h.esya].filter(x => x === e).length > 1; if (EN) return ing(v, i, ad, cok);
    switch (i[0]) {
      case 'oda': return buyuk(v.odalar[i[1]].de) + 'ydı.'.replace('ı', 'aı'.includes(v.odalar[i[1]].de.slice(-1)) ? 'ı' : 'i');
      case 'degil': return buyuk(v.odalar[i[1]].de) + ' değildi.';
      case 'ust': return (i[1] === 'h' ? (cok('h') ? 'Bir ' : '') : cok(i[1]) ? 'Bir ' : '') + (cok(i[1]) ? ESYA[i[1]].ust : buyuk(ESYA[i[1]].ust)) + '.';
      case 'yan': return (cok(i[1]) ? 'Bir ' + ESYA[i[1]].in : buyuk(ESYA[i[1]].in)) + ' yanındaydı.';
      case 'pencere': return 'Bir pencerenin önündeydi.';
      case 'satir': return i[1] === 0 ? 'En kuzeydeki satırdaydı.' : i[1] === v.n - 1 ? 'En güneydeki satırdaydı.' : (i[1] + 1) + '. satırdaydı.';
      case 'sutun': return i[1] === 0 ? 'En batıdaki sütundaydı.' : i[1] === v.n - 1 ? 'En doğudaki sütundaydı.' : String.fromCharCode(65 + i[1]) + ' sütunundaydı.';
      case 'yalniz': return 'Bulunduğu odada tek başınaydı.';
      case 'anahtar': return i[1] ? 'Anahtar ondaydı.' : 'Anahtarı yoktu.';
      case 'birlikte': return ad(i[1]) + ' ile aynı odadaydı.';
      case 'ayri': return ad(i[1]) + ' ile aynı odada değildi.';
      default: {
        const dik = YON[i[0]][0], y = YAD[i[0]];
        if (!i[2]) return den(ad(i[1])) + ' daha ' + y + (y === 'batı' ? 'daydı.' : y === 'doğu' ? 'daydı.' : 'deydi.');
        return nin(ad(i[1])) + ' tam ' + SAYI[i[2]] + (dik ? ' satır ' : ' sütun ') + ({ kuzey: 'kuzeyindeydi.', guney: 'güneyindeydi.', bati: 'batısındaydı.', dogu: 'doğusundaydı.' })[i[0]];
      }
    }
  }
  // aynı cümle, kişinin kendi ağzından
  const ben = c => EN ? 'I ' + c[0].toLowerCase() + c.slice(1).replace('in the room', 'in my room') : ({ 'Bulunduğu odada tek başınaydı.': 'Bulunduğum odada tek başımaydım.', 'Anahtar ondaydı.': 'Anahtar bendeydi.', 'Anahtarı yoktu.': 'Anahtarım yoktu.' })[c] || c.replace(/([ıiuü])\.$/, '$1m.');
  return { gercek, karart, tersle, yalanciBul, ben, ESYA, hazirla, tekli, ikili, iliski, coz, say, dogruMu, cumle, nin, den, yi, ye };
})();
