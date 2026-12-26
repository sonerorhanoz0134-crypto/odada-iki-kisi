// Bonus vakanın açılış filmi: Turna gemisi ve kuyruklu yıldız. Düzen filmler.js ile aynıdır.
{
const { T, PI, MO, K, C, U, H, ar, yum, kar, rs, doku, std, duzM, koni, kapsul, torna, meydan } = Acilis.arac, F = Acilis.FILM;
const { ALTIN, KREM, sin, cos, yildizlar, kuyruklu } = Acilis.ortak;
const TURK = '#2f8f9a', KIZIL = '#d8432f';
// yıldız tozundan yer: koyu disk ve pembe, mavi bulut öbekleri
const bosluk = S => {
  const t = doku(1024, 1024, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, w / 2); g.addColorStop(0, '#3a2c70'); g.addColorStop(.6, '#1b1a4c'); g.addColorStop(1, '#0a0c28'); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let i = 0; i < 420; i++) { c.fillStyle = `rgba(255,246,220,${.25 + rs() * .7})`; c.beginPath(); c.arc(rs() * w, rs() * h, .7 + rs() * 2, 0, 7); c.fill(); } });
  const d = S.ag(new T.CircleGeometry(12.9, 64), duzM('#ffffff', { map: t }), [0, .025, 0], [-PI / 2, 0, 0], false); S.g.add(d); S.sol.push(d);
};
const gezegen = (S, b, p, r, renk, serit, halka) => { const g = S.yapi(b, y => { y.ekle(U(r), renk); for (const [h, k, e] of serit) y.ekle(C(Math.sqrt(1 - h * h) * r * 1.012, Math.sqrt(1 - h * h) * r * 1.012, r * e, 40), k, [0, h * r, 0]); if (halka) { y.ekle(H(r * 1.65, r * .09), halka, [0, 0, 0], [PI / 2, 0, 0], [1, 1, .25]); y.ekle(H(r * 1.95, r * .05), KREM, [0, 0, 0], [PI / 2, 0, 0], [1, 1, .25]); } }, p); g.rotation.z = .35; S.kare(t => { g.rotation.y = t * .12; }); return g; };
// Turna: uzun boyunlu, kanat yelkenli kuş gemi. Burnu +x yönünde
const turna = (S, b, p, s) => {
  const g = S.yapi(b, (y, c) => {
    y.ekle(U(.8), '#f4f1ea', [0, 0, 0], [0, 0, 0], [1.75, .72, .8]); y.ekle(U(.8), TURK, [-.06, -.1, 0], [0, 0, 0], [1.68, .62, .76]); y.ekle(H(.56, .05), ALTIN, [.62, 0, 0], [0, PI / 2, 0], [1, .92, 1]);
    for (let i = 0; i < 9; i++) { const q = i / 8; y.ekle(U(.24 - q * .09), i % 2 ? '#f4f1ea' : '#e2e6ea', [1.25 + sin(q * 1.9) * .62, .12 + q * 1.35, 0]); }
    y.ekle(U(.24), '#f4f1ea', [1.98, 1.6, 0], [0, 0, 0], [1.25, .95, .95]); y.ekle(U(.17), KIZIL, [1.9, 1.76, 0], [0, 0, 0], [1.2, .6, .95]); y.ekle(koni(.09, .62, 14), '#e9b44c', [2.5, 1.56, 0], [0, 0, -PI / 2 - .06]);
    for (const z of [-1, 1]) { c.ekle(U(.05), '#bff4ff', [2.12, 1.65, z * .2]); for (let i = 0; i < 6; i++) c.ekle(C(.085, .085, .05, 18), '#ffe3a0', [-.85 + i * .32, .16, z * (.52 + sin((i + .6) / 6 * PI) * .08)], [PI / 2, 0, 0]); }
    for (const z of [-.3, 0, .3]) { y.ekle(koni(.17, .8, 14), z ? KIZIL : '#f4f1ea', [-1.6, .08 + (z ? 0 : .12), z], [0, 0, PI / 2 + (z ? .1 : -.05)]); y.ekle(C(.15, .11, .22, 18), '#4d5a63', [-1.3, -.24, z], [0, 0, PI / 2]); }
  }, p, 0, s);
  const kn = [-1, 1].map(z => { const k = S.yapi(null, y => { for (let i = 0; i < 6; i++) { const u = 2.5 - i * .24; y.ekle(K(.36, .035, u), i > 3 ? '#23262b' : i % 2 ? '#f4f1ea' : '#ffd9a8', [.5 - i * .34, .02 * i, z * u / 2]); y.ekle(U(.18), i > 3 ? '#23262b' : i % 2 ? '#f4f1ea' : '#ffd9a8', [.5 - i * .34, .02 * i, z * u], [0, 0, 0], [1, .1, 1]); } y.ekle(C(.035, .05, 2.5, 10), ALTIN, [.68, .02, z * 1.25], [PI / 2, 0, 0]); }, [0, .3, z * .45]); g.add(k); return k; });
  const alev = [-.3, 0, .3].map((z, i) => { const m = S.ag(new T.ConeGeometry(.12, 1.1, 16, 1, true).rotateZ(PI / 2).translate(-.55, 0, 0), duzM(i === 1 ? '#fff2b8' : '#7fe8ff', { transparent: true, opacity: .75, depthWrite: false, side: 2 }), [-1.4, -.24, z], [0, 0, 0], false); g.add(m); return m; });
  S.kare(t => { kn.forEach((k, i) => { k.rotation.x = (i ? -1 : 1) * (.12 + sin(t * 1.7) * .24); }); alev.forEach((m, i) => { m.scale.x = .8 + sin(t * 27 + i * 2) * .16; }); }); return g;
};
// pencereden bakınca görünen, süzülen küçük eşyalar: ışık sönünce yerçekimi de kesilir
const suzul = (S, f, p, i) => { const g = S.yapi(null, f, p); S.kare((t, x) => { const k = yum(ar(x, 1.2, 2.3)) * (1 - yum(ar(x, 3.3, 3.9))); g.position.y = p[1] + k * (.75 + (i % 3) * .35) + sin(t * 1.4 + i) * .06 * k; g.rotation.set(k * (t * .5 + i) % 6.28, 0, k * sin(t * .7 + i) * .9); }); return g; };

F.uzay = {
  gok: 'uzay', icGok: 'uzay', ortu: 'karanlik', gir: 2, kad: 2, yer: .13, yon: 1, efekt: [[-4.7, 'flas'], [-2.2, 'hisir'], [1.2, 'cizirti'], [2, 'sus'], [3.4, 'metal'], [3.7, 'buhar']],
  // özgün ezgi: ağır, orgla çalınan, geniş aralıklı bir uzay ninnisi
  ses: { kok: 57, gam: [0, 2, 4, 6, 7, 9, 11], vurus: .46, calgi: 'org', ortam: 'uzay', tohum: 152, tema: [2, 4, 9, null, 8, 5, 6, 4], ezgi: [2, null, 4, null, 9, null, null, 8, null, 5, null, 6, 4, null, null, null], akor: [0, 5, 1, 4], derin: 1 },
  disP1: ['#9fe8ff', 10, [-3, 3, 3]], p1: ['#7fd8ff', 9, [-2.6, 2.7, .2]], p2: ['#ff9a7a', 8, [2.7, 2.3, 0]], p1K: (t, x) => x > 1.9 && x < 3.4 ? .22 : 1, kam: { a: [6.4, 6.2, 17], b: [1.6, 3.6, 13.6], h0: [0, 2.2, 0], h1: [0, 3.1, 0], dal: [.4, 2.9, .8] },
  dis(S) {
    bosluk(S); yildizlar(S, 150, 1.5); gezegen(S, .5, [-4.7, 1.7, -3.4], 1.25, '#e08a5a', [[.35, '#f2b98a', .16], [-.1, '#c96a44', .2], [-.5, '#f2b98a', .1]], '#7fd0d8'); gezegen(S, .9, [5, 1, -2.6], .75, '#6fb7a0', [[.3, '#bfe6cf', .2], [-.35, '#3f8a7a', .18]]);
    S.yapi(.3, y => { for (const [x, z, r, c] of [[-3.6, 1.6, .8, '#7a4ad0'], [-2.5, 2.2, .6, '#b04a9a'], [-1.3, 2.5, .45, '#5b57c8'], [3.7, 1.5, .75, '#3f6fd0'], [2.6, 2.3, .55, '#7a4ad0'], [1.3, 2.6, .4, '#b04a9a'], [-4.6, .4, .6, '#5b57c8'], [4.7, .3, .55, '#36909f']]) for (let i = 0; i < 4; i++) y.ekle(U(r * (1 - i * .16)), c, [x + (i - 1.5) * r * .8, r * .25, z + (i % 2) * .3], [0, 0, 0], [1, .55, .8]); });
    const g = turna(S, .7, [0, 3, 0], .92); S.kare(t => { const q = yum(ar(t, .8, 5.4)); g.position.set(-1.5 + q * 1.6, 2.55 + q * .35 + sin(t * 1.3) * .12, .2); g.rotation.set(.16 + sin(t * .9) * .06, .85 - q * .25, .06 + sin(t * 1.1) * .04); });
    kuyruklu(S, (k, t) => { const q = ar(t, 1.1, 6.6); k.position.set(-2.6 + q * 7.6, 6.9 - q * 1.5, -6.4); k.rotation.z = -.2 + PI; k.scale.setScalar((1.5 + q * .7) * ar(t, 1.1, 1.8) + .001); }, 1.6);
    const l = [...Array(26)].map(() => [rs() * 10 - 5, rs() * 5 + 1, rs() * 3 - 2, .04 + rs() * .07, rs() * 6]); S.tane(26, new T.DodecahedronGeometry(1, 0), ['#bfeaf5', '#e8fbff', '#8fc4e0'], (D, i, t) => { const [a, b, c, r, f] = l[i]; D.position.set(((a - t * .5 + 5 + 100) % 10) - 5, b + sin(t + f) * .15, c); D.rotation.set(t + f, t * .7, 0); D.scale.setScalar(r * ar(t, 1.2, 1.9) + .001); });
  },
  ic(S) {
    meydan(S, '#5a6f96', 'mermer', 6.4, 4.1); yildizlar(S, 120, 1);
    // kubbeli büyük pencere, kaburgaları ve kumanda masası
    S.yapi(null, (y, c) => { for (const r of [3.05, 3.35]) y.ekle(H(r, .1, PI), r > 3.2 ? '#e2e6ea' : ALTIN, [0, .15, -2.75]); for (const a of [.52, 1.05, PI / 2, 2.09, 2.62]) y.ekle(C(.035, .035, 3, 8), '#cfd6da', [cos(a) * 1.5, .15 + sin(a) * 1.5, -2.76], [0, 0, a - PI / 2]);
      for (const s of [-1, 1]) { y.ekle(K(1.5, 2.3, .3), '#d9dfe4', [s * 4.15, 1.25, -2.4], [0, -s * .35, 0]); y.ekle(K(1.56, .1, .36), TURK, [s * 4.15, 2.42, -2.4], [0, -s * .35, 0]); for (let i = 0; i < 12; i++) c.ekle(K(.2, .12, .04), ['#ff6a4a', '#ffd35a', '#6ff0d8', '#8fb8ff'][(i * 5 + (s > 0 ? 1 : 0)) % 4], [s * 4.1 + (-.42 + (i % 4) * .28) * cos(.35), .95 + Math.floor(i / 4) * .42, -2.21 + s * (-.42 + (i % 4) * .28) * sin(.35)], [0, -s * .35, 0]); }
      y.ekle(K(4.6, .1, .75), '#e9edf0', [0, .98, -2.1], [.2, 0, 0]); y.ekle(K(4.4, .8, .5), TURK, [0, .55, -2.2]); for (let i = 0; i < 15; i++) c.ekle(C(.05, .05, .05, 12), ['#ff6a4a', '#ffd35a', '#6ff0d8'][i % 3], [-2 + i * .285, 1.06 - (i % 2) * .03, -2 + (i % 2) * .16], [.2, 0, 0]); for (const x of [-1.35, 0, 1.35]) { y.ekle(K(.9, .56, .06), '#2b2f36', [x, 1.38, -2.35], [-.15, 0, 0]); c.ekle(K(.8, .46, .02), '#1f6f8a', [x, 1.385, -2.31], [-.15, 0, 0]); c.ekle(H(.13, .014), '#9ff4ff', [x - .15, 1.39, -2.29], [-.15, 0, 0]); c.ekle(K(.22, .02, .02), '#ffd35a', [x + .2, 1.45, -2.29], [-.15, 0, 0]); c.ekle(K(.15, .02, .02), '#ff8a6a', [x + .17, 1.36, -2.29], [-.15, 0, 0]); }
    });
    S.esya('D', 0, -1.35, 0, 1.2); S.esya('B', -4.9, -.9, 0, 1.2); S.esya('L', 4.9, -.9, 0, 1.3);
    kuyruklu(S, (k, t, x) => { const q = ar(x, -9, 5.5); k.position.set(-4.4 + q * 7.4, 4.9 - q * 1.5, -7.2); k.rotation.z = -.2 + PI; k.scale.setScalar(1.7 + q * .5); }, 1.8);
    suzul(S, y => { y.ekle(C(.09, .07, .16), KIZIL); y.ekle(H(.05, .016), KIZIL, [.11, 0, 0]); }, [-1.6, 1.12, -1.8], 0); suzul(S, y => { y.ekle(K(.34, .04, .26), '#fbf6ea'); y.ekle(K(.36, .02, .28), TURK, [0, -.03, 0]); }, [1.7, 1.12, -1.8], 1); suzul(S, y => y.ekle(U(.11), '#ffb14a'), [.8, 1.15, -1.75], 2); suzul(S, y => { y.ekle(C(.03, .03, .34, 10), '#cfd6da', [0, 0, 0], [0, 0, 1.2]); y.ekle(H(.06, .02), '#cfd6da', [.18, .07, 0]); }, [-.8, 1.14, -1.75], 3);
  }
};
}
