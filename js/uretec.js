// Vaka üreticisi: harita planı, eşya dizme, ipucu seçme. "Kendi vakanı yap" ve araclar/ozel.js kullanır.
globalThis.Uretec = (() => {
  const M = Mantik;
  let t = 1; const rnd = () => { t |= 0; t = t + 0x6D2B79F5 | 0; let x = Math.imul(t ^ t >>> 15, 1 | t); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
  const tohum = s => { t = s | 0; }, sec = a => a[Math.floor(rnd() * a.length)], kar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const ACIK = ['cim', 'kar', 'guverte'];
  function plan(n, k) {
    for (let den = 0; den < 400; den++) {
      let R = [[0, 0, n, n]]; const ek = n >= 7 && rnd() < .6 ? 1 : 0;
      while (R.length < k + ek) { R.sort((a, b) => b[2] * b[3] - a[2] * a[3] + (rnd() - .5) * 4); const i = R.findIndex(r => r[2] >= 4 || r[3] >= 4); if (i < 0) break; const [y, x, h, w] = R.splice(i, 1)[0], dik = h >= 4 && w >= 4 ? rnd() < .5 : w >= 4; if (dik) { const c = 2 + Math.floor(rnd() * (w - 3)); R.push([y, x, h, c], [y, x + c, h, w - c]); } else { const c = 2 + Math.floor(rnd() * (h - 3)); R.push([y, x, c, w], [y + c, x, h - c, w]); } }
      if (R.length < k + ek) continue;
      const g = Array(n * n).fill(0); R.forEach(([y, x, h, w], i) => { for (let a = 0; a < h; a++) for (let b = 0; b < w; b++) g[(y + a) * n + x + b] = i; });
      if (ek) { const kom = []; for (let c = 0; c < n * n; c++) for (const e of [c % n < n - 1 ? c + 1 : -1, c + n < n * n ? c + n : -1]) if (e >= 0 && g[c] !== g[e] && R[g[c]][2] * R[g[c]][3] + R[g[e]][2] * R[g[e]][3] <= n * n * .36) kom.push([g[c], g[e]]); if (!kom.length) continue; const [a, b] = sec(kom); g.forEach((v, i) => { if (v === b) g[i] = a; }); }
      const id = [...new Set(g)]; if (id.length !== k) continue; const h = kar([...Array(k).keys()].map(i => String.fromCharCode(65 + i))); return g.map(v => h[id.indexOf(v)]);
    }
    return null;
  }
  function dose(n, g, oda) {
    const e = Array(n * n).fill('.'), kom = c => [c >= n ? c - n : -1, c < n * n - n ? c + n : -1, c % n ? c - 1 : -1, c % n < n - 1 ? c + 1 : -1].filter(x => x >= 0);
    for (const L of Object.keys(oda)) {
      const K = g.map((v, i) => v === L ? i : -1).filter(i => i >= 0); let hedef = Math.round(K.length * (.44 + rnd() * .14)), kati = 0; const tor = kar([...oda[L].esya]);
      for (let i = 0; hedef > 0 && i < 30; i++) {
        const x = tor[i % tor.length], us = M.ESYA[x].ust, bos = K.filter(c => e[c] === '.'); if (!bos.length) break; if (!us && kati >= K.length * .36) continue;
        if (x === 'h') { const c = sec(bos), blok = sec([[0, 1], [0, n], [0, 1, n, n + 1]]).map(o => c + o); if (blok.every(q => bos.includes(q)) && (c % n < n - 1 || blok[1] === c + n && blok.length === 2)) { blok.forEach(q => e[q] = 'h'); hedef -= blok.length; } continue; }
        const p = c => rnd() * 2 + ('st'.includes(x) && kom(c).some(q => 'MTQP'.includes(e[q]) && g[q] === L) ? 3 : 0) + ('RONKPWV'.includes(x) && (c < n || g[c - n] !== L) ? 2.5 : 0) + (!us && kom(c).filter(q => g[q] === L).length < 4 ? .7 : 0);
        const c = bos.map(q => [p(q), q]).sort((a, b) => b[0] - a[0])[0][1]; e[c] = x; hedef--; if (!us) kati++;
      }
      if (K.filter(c => e[c] === '.' || M.ESYA[e[c]].ust).length < 2) return null;
    }
    const ac = c => e[c] === '.' || M.ESYA[e[c]].ust, enaz = n > 5 ? 3 : 2;
    for (let i = 0; i < n; i++) { let a = 0, b = 0; for (let j = 0; j < n; j++) { a += ac(i * n + j) ? 1 : 0; b += ac(j * n + i) ? 1 : 0; } if (a < enaz || b < enaz) return null; }
    const bag = { A: 1 }; for (let d = 1; d;) { d = 0; for (let c = 0; c < n * n; c++) for (const q of [c % n < n - 1 ? c + 1 : -1, c + n < n * n ? c + n : -1]) if (q >= 0 && g[c] !== g[q] && ac(c) && ac(q) && !!bag[g[c]] !== !!bag[g[q]]) { bag[g[c]] = bag[g[q]] = 1; d = 1; } }
    if (Object.keys(bag).length < Object.keys(oda).length) return null;
    const pen = [], al = new Set(); for (const [r, s, y] of kar([...Array(n).keys()].flatMap(i => [[0, i, 'k'], [n - 1, i, 'g'], [i, 0, 'b'], [i, n - 1, 'd']]))) { const c = r * n + s; if (al.has(c) || !ac(c) || ACIK.includes(oda[g[c]].zemin)) continue; al.add(c); pen.push([r, s, y]); if (pen.length >= Math.min(6, n - 2)) break; }
    return pen.length >= 2 ? { e, pen } : null;
  }
  // bir kişinin c karesindeyken söyleyebileceği doğru şeyler
  function dogrular(v, h, y, p, c, zor) {
    const K = v.n - 1, odl = y.map((k, q) => h.oda[q === p ? c : k]), l = [['oda', h.oda[c]]]; if (h.esya[c] !== '.') l.push(['ust', h.esya[c]], ['ust', h.esya[c]]);
    for (const e of new Set(h.komsu(c).filter(k => h.oda[k] === h.oda[c] && h.esya[k] !== '.' && !M.ESYA[h.esya[k]].ust).map(k => h.esya[k]))) l.push(['yan', e], ['yan', e]);
    if (h.pencere.has(c)) l.push(['pencere'], ['pencere']); l.push(['satir', h.satir(c)], ['sutun', h.sutun(c)]); if (odl.filter(o => o === odl[p]).length === 1) l.push(['yalniz'], ['yalniz']);
    if (zor > 2) l.push(['degil', sec(h.odalar.filter(o => o !== h.oda[c]))]); if (h.kilit && h.oda[c] !== h.kilit) l.push(['anahtar', 0], ['anahtar', 0]);
    for (let q = 0; q < K; q++) if (q !== p) { if (odl[q] === odl[p]) l.push(['birlikte', q], ['birlikte', q]); else if (zor > 3 && rnd() < .3) l.push(['ayri', q]); const dr = h.satir(c) - h.satir(y[q]), dc = h.sutun(c) - h.sutun(y[q]); if (dr && rnd() < .7) l.push([dr < 0 ? 'kuzey' : 'guney', q, rnd() < .6 && Math.abs(dr) < 4 ? Math.abs(dr) : 0]); if (dc && rnd() < .7) l.push([dc < 0 ? 'bati' : 'dogu', q, rnd() < .6 && Math.abs(dc) < 4 ? Math.abs(dc) : 0]); }
    return l;
  }
  const AYAR = { 1: [3, 3, 3, 1], 2: [2, 3, 4, 1], 3: [1, 3, 5, 0], 4: [1, 4, 6, 0], 5: [2, 5, 6, 0] };
  const puanla = ip => { const tip = {}; ip.flat().forEach(i => { const k = M.iliski(i) && i[0] !== 'birlikte' ? 'yon' : i[0]; tip[k] = (tip[k] || 0) + 1; }); return Object.keys(tip).length * 3 - Object.values(tip).reduce((a, b) => a + b * b, 0) / 3 - ((tip.satir || 0) + (tip.sutun || 0)) * 1.5 - ip.flat().length * .3; };
  const karsilikli = ip => ip.some((l, p) => l.some(i => M.iliski(i) && ip[i[1]].some(j => M.iliski(j) && j[1] === p)));
  const isik = (v, ip) => { const s = M.coz(M.karart(v), ip); const h = M.hazirla(v); return s.bozuk ? 0 : s.D.filter(d => d.length === 1 && h.oda[d[0]] !== v.kural.karanlik).length; }; // karanlıkta kesin bulunabilen kişi sayısı
  // Bu harita ve bu çözüm için bir ipucu takımı dener. Tutarsa {ip, puan, tur} verir.
  function dene(v, y, zor, gevsek) {
    const h = M.hazirla(v), K = v.n - 1, [tek, cift, tur, enaz] = AYAR[zor], kr = v.kural || {}, L = kr.yalanci ?? -1;
    const aday = y.slice(0, K).map((c, p) => {
      if (p !== L) return dogrular(v, h, y, p, c, zor);
      for (; ;) { const c2 = sec(h.acik.filter(k => k !== c)), l = dogrular(v, h, y, p, c2, zor).filter(i => i[0] === 'yalniz' ? y.filter(k => h.oda[k] === h.oda[c]).length > 1 : M.iliski(i) ? !M.ikili(h, i, c, y[i[1]]) : !M.tekli(h, i, c)); if (l.length) return l; }
    });
    const ip = aday.map(a => [sec(a)]); ip.push([]);
    for (const p of kar([...Array(K).keys()]).slice(0, v.n > 7 ? K : L >= 0 ? cift + 1 : cift)) { if (p === L) continue; const e = sec(aday[p]); if (e[0] !== ip[p][0][0]) ip[p].push(e); }
    if (kr.kilit && !ip.some(l => l.some(i => i[0] === 'anahtar'))) { const p = sec([...Array(K).keys()].filter(q => q !== L && h.oda[y[q]] !== kr.kilit)); ip[p] = [['anahtar', 0], ...ip[p].filter(i => i[0] !== 'oda').slice(0, 1)]; }
    const g = L >= 0 ? M.tersle(ip, L) : ip; let s = M.coz(v, g); if (!s.tamam) return null;
    if (L >= 0) { // yalancı tek kalmalı; fazla sözler kalabildiği kadar ayıklanır
      if (M.yalanciBul(v, ip) !== L) return null;
      if (v.n > 7) for (const p of kar([...Array(K).keys()])) if (p !== L && ip[p].length > 1) for (const k of [0, 1]) { const y2 = ip.map((l, i) => i === p ? [l[k]] : l); if (M.coz(v, M.tersle(y2, L)).tamam && M.yalanciBul(v, y2) === L) { ip[p] = y2[p]; break; } }
    }
    else for (let p = 0; p < K; p++) if (ip[p].length > 1) for (const k of [0, 1]) { const y2 = ip.map((l, i) => i === p ? [l[k]] : l), r = M.coz(v, y2); if (r.tamam && (!kr.karanlik || isik(v, y2) >= 2)) { ip[p] = y2[p]; s = r; break; } }
    if (!gevsek && karsilikli(ip)) return null;
    if (kr.karanlik && isik(v, ip) < 2) return null;
    if (kr.kilit) { const an = ip.flat().filter(i => i[0] === 'anahtar').length, sahip = y.findIndex(c => h.oda[c] === kr.kilit); if (sahip < 0 || sahip === K || !an || an > 3 || ip[sahip].some(i => i[0] === 'oda')) return null; const v2 = Object.assign({}, v, { kural: null }), ip2 = g.map(l => l.map(i => i[0] === 'anahtar' ? ['degil', kr.kilit] : i)); if (M.coz(v2, ip2).tamam) return null; }
    const dog = ip.slice(0, K).filter((l, p) => p !== L && h.acik.filter(c => l.every(i => M.iliski(i) || M.tekli(h, i, c))).length === 1).length; if (dog > tek + (gevsek ? 1 : 0) || !gevsek && L < 0 && (dog < enaz || s.tur < tur)) return null;
    const son = L >= 0 ? M.tersle(ip, L) : ip; if (!M.dogruMu(v, son, y) || M.say(v, son) !== 1) return null;
    return { ip, puan: puanla(ip), tur: s.tur, esik: kr.karanlik ? Math.min(3, isik(v, ip)) : 0 };
  }
  const dil = (a, n) => [...Array(n).keys()].map(r => a.slice(r * n, r * n + n).join(''));
  // Sıfırdan vaka: odalar [{ad,de,zemin,renk,esya}], katil kişi sırası. ara() doğru dönerse ya da süre biterse en iyisiyle biter.
  function* kur({ n, odalar, katil, zor, kural: kural0, katilOda, tohum: td, enCok = 14 }) {
    tohum(td); const K = n - 1; let en = null, bul = 0;
    for (; bul < enCok;) {
      yield { en, bul }; const oda = {}, sira = kar(odalar.map((_, i) => i)); sira.forEach((o, i) => { oda[String.fromCharCode(65 + i)] = odalar[o]; });
      const kural = kural0 && { ...kural0 }; if (kural) for (const k of ['kilit', 'karanlik']) if (kural[k] != null) kural[k] = String.fromCharCode(65 + sira.indexOf(kural[k])); // oda sırası -> harf
      const g = plan(n, odalar.length), ds = g && dose(n, g, oda); if (!ds) continue; const hed = katilOda != null ? String.fromCharCode(65 + sira.indexOf(katilOda)) : null;
      const v = { n, odalar: oda, oda: dil(g, n), esya: dil(ds.e, n), pencere: ds.pen, kural: kural || null }, h = M.hazirla(v); let yer = 0;
      for (let den = 0; den < 1500 && yer < 5; den++) {
        const y = kar(kar([...Array(n).keys()]).map((s, r) => r * n + s)); if (!y.every(c => h.acikSet.has(c))) continue; const od = y.map(c => h.oda[c]); if (od.filter(o => o === od[K]).length !== 2 || hed && od[K] !== hed || kural && kural.kilit && (od[K] === kural.kilit || od.filter(o => o === kural.kilit).length !== 1)) continue;
        const k = od.slice(0, K).indexOf(od[K]); [y[k], y[katil]] = [y[katil], y[k]]; yer++; if (yer % 2) yield { en, bul };
        for (let d = 0; d < 40; d++) { const s = dene(v, y, zor, zor < 3 ? 0 : 1); if (s) { bul++; if (!en || s.puan > en.puan) en = { ...s, v, y, kural: s.esik ? { ...kural, esik: s.esik } : kural }; } }
      }
    }
    yield { en, bul, son: true };
  }
  return { tohum, rnd, sec, kar, dene, kur, dogrular, isik };
})();
