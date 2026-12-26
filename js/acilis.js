// Açılış filmleri: motor. Film oyunun kendi sahnesinde, kitabın sağ sayfasında oynar; taşlar filmin oyuncularıdır.
// Her vakanın dekoru ve olayı js/filmler.js içindedir. ciz(t) herhangi bir saniyeyi tek başına kurar.
globalThis.Acilis = (() => {
const T = THREE, PI = Math.PI, MO = Modeller, FILM = {}, K = MO.kutu, C = MO.sil, U = MO.kure, H = MO.halka;
const kis = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ar = (t, a, b) => kis((t - a) / (b - a)), yum = x => x * x * (3 - 2 * x), yay = x => { const c = 1.7; return x <= 0 ? 0 : 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; }, kar = (a, b, k) => a + (b - a) * k, kar3 = (a, b, k) => a.map((x, i) => kar(x, b[i], k));
let th = 9; const rs = () => (th = th * 16807 % 2147483647) / 2147483647, tohum = s => { th = s; };
const doku = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
const std = (color, o) => new T.MeshStandardMaterial(Object.assign({ color, roughness: .82 }, o)), duzM = (color, o) => new T.MeshBasicMaterial(Object.assign({ color }, o));
const ton = (c, k) => '#' + new T.Color(c).multiplyScalar(k).getHexString();

/* ---------- ek biçimler ---------- */
const koni = (r, h, n = 20) => new T.ConeGeometry(r, h, n), yari = r => new T.SphereGeometry(r, 30, 14, 0, PI * 2, 0, PI / 2), kapsul = (r, h) => new T.CapsuleGeometry(r, h, 5, 12), torna = p => new T.LatheGeometry(p.map(q => new T.Vector2(...q)), 28);
const prizma = (w, h, d) => { const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g; };
const kirma = (w, h, d) => { const g = new T.ConeGeometry(Math.SQRT1_2, 1, 4); g.rotateY(PI / 4); g.scale(w, h, d); g.translate(0, h / 2, 0); return g; };
const pencere = (y, c, x, h, z, w = .5, b = .8, d = 0, cer = '#f1e6da', isik = '#ffcf7a') => { const n = Math.sin(d), m = Math.cos(d), on = o => [x + n * o, h, z + m * o]; y.ekle(K(w + .16, b + .16, .08), cer, on(0), [0, d, 0]); c.ekle(K(w, b, .06), isik, on(.03), [0, d, 0]); y.ekle(K(.04, b, .05), cer, on(.07), [0, d, 0]); y.ekle(K(w, .04, .05), cer, on(.07), [0, d, 0]); y.ekle(K(w + .3, .07, .2), cer, [x + n * .07, h - b / 2 - .1, z + m * .07], [0, d, 0]); };
const kapi = (y, x, z, renk = '#7a2a2a', w = .72, b = 1.3, yer = .1) => { y.ekle(K(w + .18, b + .12, .1), '#f1e6da', [x, yer + b / 2 + .04, z]); y.ekle(K(w, b, .1), renk, [x, yer + b / 2, z + .04]); for (const h of [.3, .7]) y.ekle(K(w * .66, b * .28, .04), ton(renk, 1.25), [x, yer + b * h, z + .09]); y.ekle(U(.04), '#cf9f4a', [x + w * .36, yer + b * .5, z + .12]); };

/* ---------- gökyüzü: kitaptan kalkan yarım daire pano ---------- */
const GOK = {
  uzay: { r: ['#070a20', '#1b1a4c', '#43307a'], yil: 420, tepe: [], bulutsu: ['#b04a9a', '#3f7fd0', '#36b5a8', '#7a4ad0'], gok: ['#a9b4ff', '#2a1d3c', 1.15], gun: ['#dfe6ff', 2.1, [-7, 11, 9]] },
  gece: { r: ['#0a0f2c', '#222a60', '#525092'], yil: 160, ay: '#f6f0d8', bulut: '#2c3468', tepe: ['#1b2350', '#131a3e'], gok: ['#8fa4e6', '#2c1c2c', 1.0], gun: ['#b6c8ff', 1.9, [-8, 12, 9]] },
  firtina: { r: ['#10141f', '#2b3448', '#59657a'], bulut: '#3a4356', cok: 1, tepe: ['#232c3c', '#171d2a'], gok: ['#93a6c8', '#241c26', .95], gun: ['#b9c9e6', 1.4, [-7, 12, 9]] },
  safak: { r: ['#39437e', '#e88d86', '#ffd79a'], yil: 30, gunes: '#fff0c0', bulut: '#f7b3a0', tepe: ['#8a5f86', '#5f4673'], gok: ['#ffdccd', '#6a4450', 1.25], gun: ['#ffc08a', 2.4, [8, 8, 8]] },
  sabah: { r: ['#5fb2de', '#aadcec', '#fdf1d2'], gunes: '#fffbe6', bulut: '#ffffff', tepe: ['#9ccf9a', '#6fae78'], gok: ['#ffffff', '#9a8a76', 1.55], gun: ['#fff1d6', 2.4, [-7, 11, 9]] },
  aksam: { r: ['#3f2d6b', '#d9605f', '#ffbf74'], yil: 25, gunes: '#ffe3a0', bulut: '#c25a72', tepe: ['#7a3a66', '#4c2650'], gok: ['#ffc9b4', '#4a2a3e', 1.2], gun: ['#ffab6e', 2.3, [-9, 7, 7]] },
  sis: { r: ['#2c4550', '#6d8d92', '#b9cbc6'], ay: '#eef3e6', bulut: '#8fa9ab', cok: 1, tepe: ['#557379', '#40595f'], gok: ['#c4dcdc', '#2c3438', 1.1], gun: ['#dcebea', 1.4, [-6, 12, 8]] }
};
const gokD = g => doku(2048, 640, (c, w, h) => {
  const q = c.createLinearGradient(0, 0, 0, h); g.r.forEach((r, i) => q.addColorStop(i * .5, r)); c.fillStyle = q; c.fillRect(0, 0, w, h); tohum(77);
  for (const [i, r] of (g.bulutsu || []).entries()) for (let j = 0; j < 7; j++) { const x = w * (.12 + i * .25) + (rs() - .5) * 420, y = h * (.25 + rs() * .55), R = 90 + rs() * 170, q2 = c.createRadialGradient(x, y, 0, x, y, R); q2.addColorStop(0, r + '38'); q2.addColorStop(1, r + '00'); c.fillStyle = q2; c.fillRect(x - R, y - R, R * 2, R * 2); }
  for (let i = 0; i < (g.yil || 0); i++) { c.fillStyle = `rgba(255,250,225,${.35 + rs() * .65})`; c.beginPath(); c.arc(rs() * w, rs() * h * .62, .8 + rs() * 1.9, 0, 7); c.fill(); }
  const is = g.ay || g.gunes; if (is) { const x = w * .39, y = g.ay ? h * .25 : h * .5, R = g.ay ? 50 : 66; for (const [k, a] of [[3.2, .07], [2.2, .1], [1.5, .16]]) { c.globalAlpha = a; c.fillStyle = is; c.beginPath(); c.arc(x, y, R * k, 0, 7); c.fill(); } c.globalAlpha = 1; c.beginPath(); c.arc(x, y, R, 0, 7); c.fill(); if (g.ay) { c.globalAlpha = .12; c.fillStyle = '#6a6a80'; for (const [a, b, r] of [[-16, -10, 11], [14, 8, 15], [-8, 20, 7]]) { c.beginPath(); c.arc(x + a, y + b, r, 0, 7); c.fill(); } c.globalAlpha = 1; } }
  for (let i = 0; i < (g.bulutsu ? 0 : g.cok ? 26 : 11); i++) { const x = rs() * w, y = h * (.08 + rs() * (g.cok ? .5 : .4)), s = 26 + rs() * 34; c.globalAlpha = .5 + rs() * .4; c.fillStyle = g.bulut; for (let j = -2; j < 3; j++) { c.beginPath(); c.arc(x + j * s * .85, y - (2 - Math.abs(j)) * s * .28, s * (1 - Math.abs(j) * .2), PI, 0); c.fill(); } } c.globalAlpha = 1;
  g.tepe.forEach((r, i) => { c.fillStyle = r; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 16) c.lineTo(x, h * (.79 + i * .09) - Math.sin(x / (150 - i * 40) + i * 2) * 26 - Math.sin(x / 57 + i) * 9); c.lineTo(w, h); c.fill(); });
});
const pano = g => { const m = new T.Mesh(new T.CylinderGeometry(13, 13, 12.5, 56, 1, true, PI * .4, PI * 1.2), new T.MeshBasicMaterial({ map: gokD(g), side: T.BackSide })); m.geometry.translate(0, 6.25, 0); return m; };

/* ---------- zemin ve duvar dokuları ---------- */
const zeminD = (tur, renk, w = 1024, h = 640) => doku(w, h, c => {
  c.fillStyle = renk; c.fillRect(0, 0, w, h); tohum(31); const ko = a => c.fillStyle = `rgba(35,12,18,${a})`, ac = a => c.fillStyle = `rgba(255,248,232,${a})`;
  if (tur === 'parke' || tur === 'guverte') { const n = 12, a = h / n; for (let i = 0; i < n; i++) for (let j = -1; j < 7; j++) { const x = j * 180 + (i % 3) * 60; rs() < .5 ? ko(rs() * .13) : ac(rs() * .15); c.fillRect(x, i * a, 180, a); ko(.3); c.fillRect(x, i * a, 180, 2.5); if (tur === 'parke') c.fillRect(x, i * a, 2.5, a); } }
  else if (tur === 'cim') for (let i = 0; i < 2600; i++) { c.strokeStyle = rs() < .5 ? 'rgba(25,70,25,.28)' : 'rgba(235,255,180,.3)'; c.lineWidth = 2; const x = rs() * w, y = rs() * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + rs() * 6 - 3, y - 7 - rs() * 9); c.stroke(); }
  else { const s = tur === 'tas' ? 80 : 64; for (let y = 0; y < h; y += s) for (let x = -s; x < w; x += s) { const o = tur === 'tas' ? (y / s % 2) * s / 2 : 0; if (tur === 'tas') rs() < .5 ? ac(rs() * .2) : ko(rs() * .16); else (x / s + y / s) % 2 ? ac(tur === 'mermer' ? .5 : .38) : ac(.05); c.fillRect(x + o + 1.5, y + 1.5, s - 3, s - 3); } }
});
const duvarD = (tur, renk, w = 1024, h = 376) => doku(w, h, c => {
  c.fillStyle = renk; c.fillRect(0, 0, w, h); tohum(53); const ac = a => c.fillStyle = `rgba(255,244,220,${a})`, ko = a => c.fillStyle = `rgba(30,8,16,${a})`;
  if (tur === 'cizgi' || tur === 'cicek') for (let x = 0; x < w; x += 46) { ac(.09); c.fillRect(x, 0, 23, h); if (tur === 'cicek') for (let y = 24 + (x / 46 % 2) * 26; y < h; y += 52) { c.fillStyle = 'rgba(245,212,150,.42)'; c.beginPath(); c.moveTo(x + 11, y - 9); c.quadraticCurveTo(x + 21, y, x + 11, y + 9); c.quadraticCurveTo(x + 1, y, x + 11, y - 9); c.fill(); } }
  if (tur === 'karo') for (let y = 0; y < h; y += 32) for (let x = 0; x < w; x += 32) { ac(rs() * .22); c.fillRect(x + 1, y + 1, 30, 30); ko(.2); c.fillRect(x, y, 32, 1.5); c.fillRect(x, y, 1.5, 32); }
  if (tur === 'tugla' || tur === 'tas') { const a = tur === 'tas' ? 47 : 23.5, b = tur === 'tas' ? 92 : 58; for (let y = 0, i = 0; y < h; y += a, i++) for (let x = -b; x < w; x += b) { rs() < .5 ? ac(rs() * .17) : ko(rs() * .2); c.fillRect(x + (i % 2) * b / 2 + 2, y + 2, b - 4, a - 4); ac(.1); c.fillRect(x + (i % 2) * b / 2, y, b, 2); } }
  if (tur === 'ahsap') for (let x = 0; x < w; x += 48) { rs() < .5 ? ac(rs() * .13) : ko(rs() * .15); c.fillRect(x, 0, 48, h); ko(.34); c.fillRect(x, 0, 3, h); for (let i = 0; i < 5; i++) { ko(.09); c.fillRect(x + 5 + rs() * 38, rs() * h, 2, 40 + rs() * 90); } }
  if (tur === 'nokta') for (let y = 20, i = 0; y < h; y += 34, i++) for (let x = (i % 2) * 24; x < w; x += 48) { ac(.32); c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); }
  if (tur === 'kapitone') for (let y = 0; y < h; y += 47) for (let x = 0; x < w; x += 47) { ko(.26); c.fillRect(x, y, 47, 47); ac(.12); c.beginPath(); c.moveTo(x + 4, y + 43); c.lineTo(x + 43, y + 4); c.lineTo(x + 4, y + 4); c.fill(); ko(.2); c.beginPath(); c.moveTo(x + 4, y + 43); c.lineTo(x + 43, y + 4); c.lineTo(x + 43, y + 43); c.fill(); }
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(20,5,12,.28)'); g.addColorStop(.35, 'rgba(20,5,12,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
});

/* ---------- dekor yapıcısı ---------- */
function dekor(dis) {
  const g = new T.Group(), kareler = [], parca = [], camM = new T.MeshBasicMaterial({ vertexColors: true });
  const S = { g, dis, camM, camlar: [], sol: [], y0: dis ? .08 : .12,
    kare: f => kareler.push(f), oyna: (t, x) => { for (const f of kareler) f(t, x); },
    buyu: t => { for (const [o, b, s] of parca) { const k = yay(ar(t, b, b + .85)); o.scale.set(s, Math.max(.001, s * k), s); o.visible = k > .001; } },
    ekle(o, b, s = 1) { g.add(o); if (dis && b != null) parca.push([o, b, s]); else o.scale.setScalar(s); return o; },
    ag(geo, m, p = [0, 0, 0], r = [0, 0, 0], golge = true) { const a = new T.Mesh(geo, m); a.position.set(...p); a.rotation.set(...r); a.castShadow = golge; a.receiveShadow = golge; return a; },
    yapi(b, f, p = [0, 0, 0], r = 0, s = 1) { const G = new T.Group(), y = new MO.Yigin(), c = new MO.Yigin(); f(y, c); if (!y.bos) G.add(y.ag()); if (!c.bos) { const m = c.ag(true); m.material = camM; G.add(m); } G.position.set(...p); G.rotation.y = r; return S.ekle(G, b, s); },
    esya(e, x, z, r = 0, s = 1.15, b, c) { const o = MO.esya(e, c); o.traverse(q => { if (q.isMesh && q.material.isMeshBasicMaterial) q.material = camM; }); o.position.set(x, S.y0, z); o.rotation.y = r; return S.ekle(o, b, s); },
    yazi(m, w, h, { zemin = '#2a1b22', renk = '#fbe3cf', font = 'Abril, serif', isik, cer } = {}) { const P = 220, t = doku(w * P, h * P, (c, W, HH) => { c.fillStyle = zemin; c.fillRect(0, 0, W, HH); if (cer !== 0) { c.strokeStyle = cer || renk; c.lineWidth = 6; c.strokeRect(11, 11, W - 22, HH - 22); } c.fillStyle = renk; c.textAlign = 'center'; c.textBaseline = 'middle'; const l = m.split('\n'); let p = HH / l.length * .66; const yz = () => { c.font = /^800/.test(font) ? `800 ${p}px Alegreya, sans-serif` : `${p}px ${font}`; }; yz(); const q = Math.max(...l.map(x => c.measureText(x).width)); if (q > W * .86) { p *= W * .86 / q; yz(); } l.forEach((x, i) => c.fillText(x, W / 2, HH / 2 + (i - (l.length - 1) / 2) * p * 1.15 + p * .04)); }); const yan = std(ton(zemin, .7)), on = isik ? duzM('#fff', { map: t }) : std('#fff', { map: t }); const a = S.ag(new T.BoxGeometry(w, h, .07), [yan, yan, yan, yan, on, yan]); a.on = on; return a; },
    tane(N, geo, renk, f, { o = 1, isik } = {}) { const cok = Array.isArray(renk), r = cok ? '#fff' : renk, m = new T.InstancedMesh(geo, isik || o < 1 ? duzM(r, { transparent: o < 1, opacity: o, depthWrite: o >= 1 }) : std(r, { side: T.DoubleSide }), N); m.frustumCulled = false; m.castShadow = !isik && o >= 1; if (cok) for (let i = 0; i < N; i++) m.setColorAt(i, new T.Color(renk[i % renk.length])); const D = new T.Object3D(); g.add(m); S.kare((t, x) => { for (let i = 0; i < N; i++) { D.position.set(0, 0, 0); D.rotation.set(0, 0, 0); D.scale.setScalar(1); f(D, i, t, x); D.updateMatrix(); m.setMatrixAt(i, D.matrix); } m.instanceMatrix.needsUpdate = true; }); return m; },
    duman(p, { renk = '#d9d5d2', n = 14, h = 2.2, r = .22, hiz = .28, o = .4, yay: ya = .35, bas = 0 } = {}) { return S.tane(n, new T.SphereGeometry(1, 12, 9), renk, (D, i, t, x) => { const q = (t * hiz + i / n) % 1; D.position.set(p[0] + Math.sin(q * 5 + i * 2) * ya * q, p[1] + q * h, p[2] + Math.cos(q * 4 + i) * ya * q * .6); D.scale.setScalar(Math.max(.001, r * (.4 + q * 1.3) * Math.sin(Math.min(1, q * 1.15) * PI) * (typeof bas === 'function' ? bas(t, x) : ar(t, bas, bas + .8)))); }, { o }); },
    yagmur(N = 800, alan = [22, 13, 20], bas = 1.1) { const g2 = new T.BufferGeometry(), a = new Float32Array(N * 6), t = [...Array(N)].map(() => [rs() * alan[0] - alan[0] / 2, rs() * alan[1], rs() * alan[2] - alan[2] * .4, 11 + rs() * 5]); g2.setAttribute('position', new T.BufferAttribute(a, 3)); const l = new T.LineSegments(g2, new T.LineBasicMaterial({ color: '#c4d4ff', transparent: true })); l.frustumCulled = false; g.add(l); S.kare(z => { l.material.opacity = .42 * ar(z, bas, bas + 1); t.forEach(([x, h, d, v], i) => { const q = alan[1] - ((h + z * v) % alan[1]); a.set([x + q * .12, q, d, x + q * .12 + .045, q + .4, d], i * 6); }); g2.attributes.position.needsUpdate = true; }); return l; }
  };
  return S;
}
// dış sahne zemini: sayfanın üstünde küçük bir ada
const ada = (S, renk = '#5d8f55', o = {}) => { const { rx = 6.1, rz = 5, x = 0, z = -.3 } = o, m = S.ag(new T.CylinderGeometry(1, 1.03, .1, 64), [std(ton(renk, .7)), std('#fff', { map: zeminD(o.tur || 'cim', renk, 768, 768) }), std(renk)], [x, .03, z]); m.scale.set(rx, 1, rz); S.g.add(m); return m; };
const yol = (S, x, z0, z1, renk = '#b3a99e', w = 1.1) => S.g.add(S.ag(new T.BoxGeometry(w, .04, z1 - z0), std('#fff', { map: zeminD('tas', renk, 256, 512) }), [x, .09, (z0 + z1) / 2]));
// cadde dükkânı
function dukkan(S, o) {
  const { w = 4.6, h = 1.9, kat = 1, d = 2.7, duvar, sus = '#f1e6da', cati = '#7a3b3a', tur = 'besik', tente, ad, tz = '#2a1b22', tr = '#fbe3cf', kx = 1.45, kr = '#7a2a2a', b = .4, z = -1.2, vitrin = '#ffd98f', kat2 = 3 } = o, on = d / 2, HH = h + kat * 1.5, G = S.yapi(b, (y, c) => {
    y.ekle(K(w, HH, d), duvar, [0, HH / 2, 0]); y.ekle(K(w + .16, .24, d + .16), sus, [0, .12, 0]); y.ekle(K(w + .2, .13, d + .2), sus, [0, h + .06, 0]); y.ekle(K(w + .3, .16, d + .3), sus, [0, HH, 0]); for (const x of [-w / 2 + .1, w / 2 - .1]) y.ekle(K(.24, HH, .1), sus, [x, HH / 2, on + .02]);
    const v0 = -w / 2 + .4, v1 = kx - .62, vw = v1 - v0, vx = (v0 + v1) / 2; if (vitrin) { y.ekle(K(vw + .16, 1.16, .1), sus, [vx, .95, on]); c.ekle(K(vw, 1, .06), vitrin, [vx, .95, on + .04]); for (const q of [-.17, .17]) y.ekle(K(.04, 1, .06), sus, [vx + vw * q, .95, on + .08]); y.ekle(K(vw + .3, .1, .26), sus, [vx, .38, on + .1]); }
    kapi(y, kx, on + .02, kr, .78, 1.32); c.ekle(K(.4, .34, .05), vitrin || '#ffd98f', [kx, 1.1, on + .1]);
    for (let i = 0; i < kat; i++) for (let j = 0; j < kat2; j++) pencere(y, c, (j - (kat2 - 1) / 2) * (w - 1) / Math.max(1, kat2 - 1), h + 1.02 + i * 1.5, on + .01, .52, .66); for (const s of [-1, 1]) pencere(y, c, s * (w / 2 + .01), h + .85, -.2, .5, .7, s * PI / 2);
    if (tur === 'besik') { y.ekle(prizma(w + .5, 1.35, d + .5), cati, [0, HH + .06, 0]); y.ekle(prizma(w - .3, 1.02, .06), duvar, [0, HH + .08, on + .26]); pencere(y, c, 0, HH + .46, on + .3, .34, .36); } else if (tur === 'kirma') y.ekle(kirma(w + .6, 1.35, d + .6), cati, [0, HH + .06, 0]); else { for (const q of [-1, 1]) y.ekle(K(w + .3, .4, .14), cati, [0, HH + .22, q * (on + .06)]); for (const q of [-1, 1]) y.ekle(K(.14, .4, d + .2), cati, [q * (w / 2 + .06), HH + .22, 0]); }
    if (tente) { const n = 9, a = (w - .1) / n; for (let i = 0; i < n; i++) { const x = -w / 2 + .05 + (i + .5) * a, r = tente[i % 2]; y.ekle(K(a, .05, .95), r, [x, h - .3, on + .42], [.42, 0, 0]); y.ekle(C(a / 2, a / 2, .05, 14), r, [x, h - .52, on + .86], [PI / 2, 0, 0]); } }
  }, [0, .02, z]); G.HH = HH; G.on = on;
  if (ad) { const t = S.yazi(ad, w * .66, .44, { zemin: tz, renk: tr }); t.position.set(0, h + .36, on + .12); G.add(t); } return G;
}
const cicekSaksi = (y, x, z, renkler, s = 1, yer = .08) => { y.ekle(C(.2 * s, .14 * s, .28 * s), '#6d7f86', [x, yer + .14 * s, z]); for (let i = 0; i < 13; i++) { const a = i * 2.4, r = Math.sqrt(i / 13) * .21 * s, q = [x + Math.cos(a) * r, yer + (.46 - r * .4 / s + .03 * (i % 3)) * s, z + Math.sin(a) * r]; y.ekle(U(.07), renkler[i % renkler.length], q, [0, 0, 0], s); y.ekle(U(.05), '#3f8a45', [q[0], q[1] - .08 * s, q[2]], [0, 0, 0], s); } };

/* ---------- iç sahne: oda ya da açık alan ---------- */
function oda(S, o) {
  const { duvar = '#2d5f63', desen = 'cicek', zemin = 'parke', zr = '#a8683f', lambri = '#5f3527', hali, pen = [], perde = '#b3264a', gokR = '#1f2c57', sus = '#f1e6da', boy = 3.3 } = o, g = S.g, yn = std(ton(duvar, .82)), et = std('#5a3140');
  g.add(S.ag(new T.BoxGeometry(9, .12, 5.6), [et, et, std('#fff', { map: zeminD(zemin, zr), roughness: .6 }), et, et, et], [0, .06, -.1]));
  g.add(S.ag(new T.BoxGeometry(9, boy, .16), [yn, yn, yn, yn, std('#fff', { map: duvarD(desen, duvar) }), yn], [0, boy / 2 + .1, -2.85])); for (const x of [-4.5, 4.5]) g.add(S.ag(new T.BoxGeometry(.16, boy, 2.6), yn, [x, boy / 2 + .1, -1.6]));
  S.yapi(null, y => {
    if (lambri) { y.ekle(K(9, .8, .06), lambri, [0, .5, -2.75]); y.ekle(K(9, .08, .1), ton(lambri, 1.45), [0, .92, -2.73]); for (let i = 0; i < 12; i++) y.ekle(K(.56, .5, .03), ton(lambri, 1.22), [-4.1 + i * .745, .5, -2.71]); }
    y.ekle(K(9.2, .14, .26), sus, [0, boy + .12, -2.8]); y.ekle(K(9, .12, .08), sus, [0, .18, -2.73]);
    for (const [x, w = 1.66, b = 1.5, h = 2.02] of pen) { y.ekle(K(w + .24, b + .25, .12), sus, [x, h, -2.74]); y.ekle(K(.06, b, .05), sus, [x, h, -2.63]); y.ekle(K(w, .06, .05), sus, [x, h + .16, -2.63]); y.ekle(K(w + .4, .1, .3), sus, [x, h - b / 2 - .14, -2.68]); if (perde) { for (const s of [-1, 1]) y.ekle(K(.36, b + .7, .16), perde, [x + s * (w / 2 + .2), h - .08, -2.6], [0, 0, s * .04]); y.ekle(C(.035, .035, w + 1.3, 10), '#cf9f4a', [x, h + b / 2 + .3, -2.58], [0, 0, PI / 2]); } }
    if (hali) for (const [r, c, i] of [[2.1, hali[0], 0], [1.86, '#f0d9b0', 1], [1.73, hali[1], 2]]) y.ekle(C(r, r, .02, 56), c, [0, .127 + i * .006, .25], [0, 0, 0], [1.3, 1, .82]);
  });
  for (const [x, w = 1.66, b = 1.5, h = 2.02] of pen) { const m = S.ag(new T.PlaneGeometry(w, b), duzM(gokR), [x, h, -2.67], [0, 0, 0], false); m.r = gokR; S.camlar.push(m); g.add(m); }
}
const meydan = (S, renk, tur = 'cim', rx = 6.2, rz = 4.4) => { const m = S.ag(new T.CylinderGeometry(1, 1.02, .12, 64), [std(ton(renk, .7)), std('#fff', { map: zeminD(tur, renk, 1024, 768) }), std(renk)], [0, .06, -.4]); m.scale.set(rx, 1, rz); S.g.add(m); { const c = S.ag(new T.CylinderGeometry(12.9, 12.9, .02, 64), std(ton(renk, .62)), [0, .02, 0]); S.g.add(c); S.sol.push(c); } return m; };
const cerceve = (S, x, h, w, b, ciz, cer = '#cf9f4a', z = -2.72) => { const t = doku(256, 256 * b / w, ciz), a = S.ag(new T.BoxGeometry(w, b, .05), [std(cer), std(cer), std(cer), std(cer), std('#fff', { map: t }), std(cer)], [x, h, z + .02]); S.yapi(null, y => { for (const s of [-1, 1]) { y.ekle(K(.09, b + .16, .1), cer, [x + s * (w / 2 + .03), h, z]); y.ekle(K(w + .16, .09, .1), cer, [x, h + s * (b / 2 + .03), z]); } }); S.g.add(a); return a; };
const raf = (y, x, h, w, r = '#7a4b2c', z = -2.5) => { y.ekle(K(w, .06, .42), r, [x, h, z]); };

/* ---------- ses ---------- */
const Muzik = (() => {
  let c, ana, kaynak = [], gur;
  const N = m => 440 * 2 ** ((m - 69) / 12);
  function kur(ctx, hedef) {
    const L = ctx.sampleRate * 2, b = ctx.createBuffer(1, L, ctx.sampleRate), d = b.getChannelData(0); let q = 77; for (let i = 0; i < L; i++) { q = q * 16807 % 2147483647; d[i] = q / 1073741823.5 - 1; } gur = b;
    const cik = ctx.createGain(), sik = ctx.createDynamicsCompressor(), yan = ctx.createConvolver(), yg = ctx.createGain(), ir = ctx.createBuffer(2, ctx.sampleRate * 1.8, ctx.sampleRate); for (let k = 0; k < 2; k++) { const e = ir.getChannelData(k); for (let i = 0; i < e.length; i++) e[i] = (Math.random() * 2 - 1) * (1 - i / e.length) ** 3; }
    yan.buffer = ir; yg.gain.value = .22; cik.connect(sik); cik.connect(yan); yan.connect(yg).connect(sik); sik.threshold.value = -14; sik.ratio.value = 3; const yum2 = ctx.createBiquadFilter(), kisG = ctx.createGain(); yum2.type = 'lowpass'; yum2.frequency.value = 4200; yum2.Q.value = .5; kisG.gain.value = .6; sik.connect(yum2).connect(kisG).connect(hedef); return cik;
  }
  function yaz(ctx, D, b, F, Z, n) {
    const S = F.ses || {}, { kok = 62, gam = [0, 2, 3, 5, 7, 8, 11], vurus = .35, calgi = 'kutu', ortam = 'ruzgar', ic = null, tohum: td = 5 } = S, src = [];
    const pan = p => { const x = ctx.createStereoPanner(); x.pan.value = p; x.connect(D); return x; };
    const o1 = (t, f, s, tip = 'sine', g = .1, { a = .004, f2, p = 0, suz, tut } = {}) => { const o = ctx.createOscillator(), v = ctx.createGain(); o.type = tip; o.frequency.setValueAtTime(f, b + t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, b + t + s); v.gain.setValueAtTime(.0001, b + t); v.gain.linearRampToValueAtTime(g, b + t + a); if (tut) { v.gain.setValueAtTime(g, b + t + Math.max(a, s - tut)); v.gain.linearRampToValueAtTime(.0001, b + t + s); } else v.gain.exponentialRampToValueAtTime(.0001, b + t + s); if (suz) { const q = ctx.createBiquadFilter(); q.type = 'lowpass'; q.frequency.setValueAtTime(suz, b + t); q.frequency.exponentialRampToValueAtTime(Math.max(180, suz * .25), b + t + s); o.connect(q).connect(v); } else o.connect(v); v.connect(p ? pan(p) : D); o.start(b + t); o.stop(b + t + s + .02); src.push(o); };
    const h1 = (t, s, f, g = .2, { q = 1, f2, a = .3, tip = 'bandpass', p = 0 } = {}) => { const k = ctx.createBufferSource(), x = ctx.createBiquadFilter(), v = ctx.createGain(); k.buffer = gur; k.loop = true; x.type = tip; x.Q.value = q; x.frequency.setValueAtTime(f, b + t); if (f2) x.frequency.exponentialRampToValueAtTime(f2, b + t + s); v.gain.setValueAtTime(.0001, b + t); v.gain.linearRampToValueAtTime(g, b + t + s * a); v.gain.linearRampToValueAtTime(.0001, b + t + s); k.connect(x).connect(v).connect(p ? pan(p) : D); k.start(b + t); k.stop(b + t + s + .02); src.push(k); };
    const nota = i => kok + gam[((i % gam.length) + gam.length) % gam.length] + 12 * Math.floor(i / gam.length), dolgu = (t, s, ms, g = .03) => ms.forEach((m, j) => { for (const k of [1, 1.004]) o1(t, N(m) * k, s, 'sawtooth', g, { a: s * .25, tut: s * .3, p: (j - 1) * .4, suz: 900 }); }), vur = (t, g = .4, f = 62) => o1(t, f * 1.7, .7, 'sine', g, { f2: f * .6 });
    const EF = {
      gok: (t, g = .8) => { h1(t, 3, 130, g, { tip: 'lowpass', a: .03, f2: 60 }); h1(t, .35, 1300, g * .35, { a: .05 }); }, can: (t, f = 660) => [1, 2.76, 5.4].forEach((k, i) => o1(t, f * k, 2.2 / (i + 1), 'sine', .16 / (i + 1))), okulcan: t => { for (let i = 0; i < 14; i++) o1(t + i * .06, 1500, .12, 'square', .03); },
      horoz: t => [[0, .16, 620, 800], [.2, .16, 760, 900], [.4, .7, 980, 560]].forEach(([a, s, f, f2]) => { o1(t + a, f, s, 'sawtooth', .1, { f2, a: .03, suz: 3200 }); }), korna: (t, f = 116) => [1, 1.26, 1.5].forEach(k => o1(t, f * k, 1.9, 'sawtooth', .09, { a: .15, tut: .4, suz: 800 })), duduk: t => [1, 1.19, 1.41].forEach(k => o1(t, 480 * k, 1.1, 'square', .025, { a: .08, tut: .3, suz: 2600 })),
      kirik: t => { [2093, 2794, 3520, 4410, 5230].forEach((f, i) => o1(t + i * .035, f, .55, 'sine', .07, { p: i * .15 - .3 })); h1(t, .14, 5200, .3, { a: .02 }); }, tik: t => { for (let i = 0; i < 6; i++) h1(t + i * .33, .03, 2600 + (i % 2) * 900, .5, { q: 5, a: .05 }); }, metal: t => { o1(t, 95, .9, 'sine', .4, { f2: 45 }); [311, 633, 977].forEach(f => o1(t, f, 1.1, 'triangle', .05)); h1(t, .25, 900, .3, { a: .02 }); },
      gicirti: t => o1(t, 210, 1.2, 'sawtooth', .025, { f2: 420, a: .2, tut: .3, suz: 1800 }), alkis: t => { for (let i = 0; i < 30; i++) h1(t + i * .055 + (i % 3) * .012, .05, 1500 + (i * 131 % 900), .22, { a: .05, p: (i % 5) * .3 - .6 }); }, hisir: t => h1(t, .8, 900, .4, { f2: 3400 }), cizirti: t => { h1(t, .5, 3000, .22, { q: .5 }); o1(t, 1800, .5, 'sawtooth', .04, { f2: 2700, tut: .1 }); }, flas: t => { h1(t, .08, 4200, .5, { a: .05 }); o1(t + .05, 900, .7, 'sine', .035, { f2: 5200 }); },
      su: t => { for (let i = 0; i < 9; i++) o1(t + i * .13, 500 + (i * 317 % 700), .1, 'sine', .06, { f2: 1300 }); }, tren: t => { h1(t, 2, 260, .7, { tip: 'lowpass', a: .5 }); for (let i = 0; i < 9; i++) { vur(t + i * .22, .22, 70); vur(t + i * .22 + .08, .16, 80); } }, zil: t => { for (const a of [0, .5]) for (let i = 0; i < 8; i++) o1(t + a + i * .045, i % 2 ? 1900 : 1500, .06, 'triangle', .07); }, ciglik: t => o1(t, 760, .8, 'sawtooth', .07, { f2: 1250, a: .05, tut: .25, suz: 3600 }), sus: t => o1(t, 240, .9, 'sawtooth', .14, { f2: 34, suz: 1400 }), top: t => [0, .5, .85, 1.1].forEach((a, i) => o1(t + a, 190, .12, 'sine', .3 - i * .06, { f2: 90 })), makine: t => { for (let i = 0; i < 12; i++) { vur(t + i * .17, .16, 90); h1(t + i * .17 + .08, .05, 1900, .2, { a: .05 }); } }, yirt: t => h1(t, .4, 2600, .5, { q: .6, f2: 5200, a: .2 }), davul: t => [0, .33, .5, .83, 1, 1.33, 1.5].forEach((a, i) => vur(t + a, i % 3 ? .25 : .45, i % 3 ? 95 : 65)), buhar: t => h1(t, 2.2, 3800, .3, { q: .4, a: .4 })
    };
    // müzik dosyadan çalar (Calgi); burada yalnızca sahnenin efektleri vardır
    h1(Z.I - .8, 1.1, 600, .2, { f2: 1900 }); for (let p = 0; p < n; p++) vur(Z.K + p * Z.Ks + .42, .2, 85);
    const X = Z.O; for (let t = 1.7, a = .74; t < 3.2; t += a, a *= .86) { vur(X + t, .28, 50); vur(X + t + .16, .18, 46); } vur(X + 3.45, .45, 48);
    for (const [z, a, ...e] of F.efekt || []) EF[a](z < 0 ? -z : X + z, ...e); vur(Z.B + .25, .4, 42);
    return src;
  }
  return {
    N, yaz, kur,
    basla(F, Z, n, sesli) { try { if (!c) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; c = new A(); } c.resume(); this.sus(0); ana = c.createGain(); ana.gain.value = sesli ? .8 : 0; ana.connect(c.destination); const cik = kur(c, ana); kaynak = yaz(c, cik, c.currentTime + .05, F, Z, n); } catch (e) { console.warn(e); } },
    sus(s = .6) { if (!ana) return; const a = ana, k = kaynak; ana = null; kaynak = []; a.gain.cancelScheduledValues(c.currentTime); a.gain.setTargetAtTime(0, c.currentTime, s / 4 + .001); setTimeout(() => { for (const x of k) try { x.stop(); } catch { } a.disconnect(); }, s * 1000 + 60); },
    ses(on) { if (ana) ana.gain.setTargetAtTime(on ? .8 : 0, c.currentTime, .05); }, dur() { if (c && ana) c.suspend(); }, devam() { if (c) c.resume(); }
  };
})();

/* ---------- film ---------- */
const TUR = { kos: 0 };
const cumleler = (v, F) => { if (F.alt) return F.alt; const m = v.giris.match(/[^.!?]+[.!?]+/g).map(x => x.trim()); return m.length < 2 ? [m[0], ''] : [m[0], m.slice(1).join(' ')]; };
const rakam = ['', 'Bir', 'İki', 'Üç', 'Dört', 'Beş', 'Altı', 'Yedi', 'Sekiz'];

// A: oyunun verdiği sahne nesneleri. bitti() haritaya geçiş tamamlanınca çağrılır.
function baslat(A, v, sira, sesli) {
  const F = FILM[v.id], n = v.n, Ks = n <= 5 ? 1.32 : n === 6 ? 1.16 : n === 7 ? 1.03 : n === 8 ? .92 : .83, Z = { I: 5.6, K: 6.55, Ks }; Z.O = Z.K + n * Ks; Z.B = Z.O + 6.5; Z.S = Z.B + 2.8; const yon = F.yon || 1, V2 = n - 1;
  const { sahne, kam, gok, gunes, spot, p1, p2, tas } = A, el = id => document.getElementById(id), kutu = el('film'), olcek = Math.min(1, A.sayfaW / 9.6);
  const kok = new T.Group(); kok.scale.setScalar(olcek); sahne.add(kok); const G1 = GOK[F.gok], G2 = F.icGok && GOK[F.icGok];
  tohum(sira * 131 + 7); const D = dekor(true); F.dis(D, v); const pan1 = pano(G1); D.g.add(pan1); tohum(sira * 97 + 3); const I = dekor(false); F.ic(I, v); const pan2 = G2 ? pano(G2) : null; if (pan2) I.g.add(pan2); kok.add(D.g, I.g); const sahneAlti = new T.Mesh(new T.CircleGeometry(13.5, 48), duzM('#1c0f16', { transparent: true })); sahneAlti.rotation.x = -PI / 2; sahneAlti.position.y = .012; if (!pan2) I.g.add(sahneAlti);
  // ufuk ve çevre zemini, sahne sayfaya dönerken saydamlaşır
  D.sol.push(pan1); if (pan2) I.sol.push(pan2); const solM = S => { const l = new Set(); for (const o of S.sol) o.traverse(q => q.material && l.add(q.material)); return [...l]; }, solan = [solM(D), solM(I)]; for (const l of solan) for (const m of l) m.transparent = true;
  const solT = (i, k) => { for (const m of solan[i]) { m.opacity = k; m.visible = k > .004; } };
  // oyun ışıklarının ilk hâli
  const ilk = { g: [gok.color.clone(), gok.groundColor.clone(), gok.intensity], d: [gunes.color.clone(), gunes.intensity, gunes.position.clone()], b: sahne.background.clone(), s: [spot.color.clone(), spot.angle, spot.penumbra, spot.position.clone()] }, ren = new T.Color(), ren2 = new T.Color();
  { const q = gunes.shadow.camera; q.left = q.bottom = -8.5; q.right = q.top = 8.5; q.near = .1; q.far = 40; q.updateProjectionMatrix(); } spot.color.set('#fff0d0'); spot.angle = .3; spot.penumbra = .9;
  // oyuncular
  const m = n - 1, sol = Math.ceil(m / 2), sag = m - sol, YER = []; for (let p = 0; p < m; p++) { const s = p < sol ? -1 : 1, j = p < sol ? sol - 1 - p : p - sol, c = s < 0 ? sol : sag, x = c === 1 ? 1.5 : 1.12 + j * 2.12 / Math.max(1, c - 1); YER.push([s * x, -.72 + (x - 1.1) * .42, -s * (.1 + x * .1)]); } YER.push([0, .45, 0]);
  const KY = F.yer || .15, O2 = 1.1, gozler = []; tas.forEach((f, p) => { kok.add(f); f.visible = false; f.harf.visible = false; f.ic.scale.y = .98 * (v.kisiler[p].boy || 1); if (F.goz) { const g = new T.Group(); for (const s of [-1, 1]) { const b = new T.Mesh(new T.SphereGeometry(.05, 14, 10), duzM('#ffffff')); b.position.set(s * .07, .015, .185); b.scale.set(1, 1.25, .5); const q = new T.Mesh(new T.SphereGeometry(.024, 10, 8), duzM('#141018')); q.position.set(s * .07, .012, .212); g.add(b, q); } f.bas.add(g); gozler[p] = g; g.visible = false; } });
  const fk = new T.PerspectiveCamera(36, 1, .1, 90);
  let bakP = [0, 5, 10], bakH = [0, 0, 0]; const bak = (p, h, f = 36) => { bakP = p; bakH = h; const a = innerWidth / innerHeight; fk.aspect = a; fk.fov = 2 * Math.atan(Math.tan(f * PI / 360) * Math.max(1, 1.08 / a)) * 180 / PI; fk.updateProjectionMatrix(); fk.position.set(...p).multiplyScalar(olcek); fk.up.set(0, 1, 0); fk.lookAt(h[0] * olcek, h[1] * olcek, h[2] * olcek); };
  const kamYaz = () => { kam.position.copy(fk.position); kam.quaternion.copy(fk.quaternion); kam.projectionMatrix.copy(fk.projectionMatrix); kam.projectionMatrixInverse.copy(kam.projectionMatrix).invert(); kam.updateMatrixWorld(); };
  const cek = () => ({ p: kam.position.clone(), q: kam.quaternion.clone(), m: kam.projectionMatrix.clone() }), karis = (a, b, k) => { kam.position.lerpVectors(a.p, b.p, k); kam.quaternion.slerpQuaternions(a.q, b.q, k); kam.projectionMatrix.elements.forEach((_, i, e) => { e[i] = kar(a.m.elements[i], b.m.elements[i], k); }); kam.projectionMatrixInverse.copy(kam.projectionMatrix).invert(); kam.updateMatrixWorld(); };
  const isik = (L, k = 1) => { gok.color.copy(ilk.g[0]).lerp(ren.set(L.gok[0]), k); gok.groundColor.copy(ilk.g[1]).lerp(ren.set(L.gok[1]), k); gok.intensity = kar(ilk.g[2], L.gok[2], k); gunes.color.copy(ilk.d[0]).lerp(ren.set(L.gun[0]), k); gunes.intensity = kar(ilk.d[1], L.gun[1], k); gunes.position.set(...L.gun[2]).multiplyScalar(olcek).lerp(ilk.d[2], 1 - k); sahne.background.copy(ilk.b).lerp(ren.set(L.fon), k); };
  const nokta = (o, l, k) => { if (!l) return o.intensity = 0; o.color.set(l[0]); o.intensity = l[1] * k * olcek; o.position.set(...l[2]).multiplyScalar(olcek); };
  const ALT = cumleler(v, F), stil = new Map(), op = (id, a) => { a = a < .004 ? 0 : Math.round(a * 250) / 250; if (stil.get(id) !== a) { stil.set(id, a); el(id).style.opacity = a; el(id).style.visibility = a ? '' : 'hidden'; } }, yazd = (id, m) => { if (stil.get(id + '#') !== m) { stil.set(id + '#', m); el(id).textContent = m; } }, gir = (t, a, b, k = .35) => Math.min(ar(t, a, a + k), 1 - ar(t, b - k, b));
  kutu.hidden = false; el('fbas').innerHTML = `<small>${v.id === 'gizli' ? 'Gizli dosya' : v.id === 'uzay' ? 'Bonus vaka' : sira + 1 + '. vaka'}</small><strong></strong><p>${rakam[m]} şüpheli, bir katil. Olay anında kim neredeydi?</p>`; el('fbas').querySelector('strong').textContent = v.ad; for (const x of ['fpen', 'falt', 'fkisi', 'fbas']) op(x, 0);
  const SIM = F.simsek || [], cak = t => { let a = 0; for (const [z, g] of SIM) { const q = z < 0 ? -z : Z.O + z; if (t >= q) a = Math.max(a, g * Math.exp(-(t - q) * 9)); } return a; };
  const KD = Object.assign({ a: [5.4, 6.8, 17], b: [1.7, 3, 12.8], h0: [0, 1.4, 0], h1: [0, 2.75, 0], dal: [0, 1.4, 1] }, F.kam), yn = p => [p[0] * yon, p[1], p[2]];

  function disari(t) {
    D.g.visible = true; I.g.visible = false; tas.forEach(f => f.visible = false); D.buyu(t); const pk = yum(ar(t, .1, 1.3)); pan1.scale.y = Math.max(.001, pk); const c = cak(t), yan = ar(t, 1.5, 2.1) * (F.titre && Math.sin(t * 61) + Math.sin(t * 23) > 1.45 ? .4 : 1); D.camM.color.setScalar(.22 + .78 * yan); D.oyna(t, -9);
    pan1.material.color.setScalar(1 + c * 1.4); const L = { gok: [G1.gok[0], G1.gok[1], G1.gok[2] + c * 2.2], gun: [G1.gun[0], G1.gun[1] + c * 2, G1.gun[2]], fon: G1.r[0] }; isik(L, yum(ar(t, 0, 1.2))); nokta(p1, F.disP1, yan); nokta(p2, F.disP2, yan); spot.intensity = 0;
    const k = yum(ar(t, .2, Z.I)), son = ar(t, Z.I - 1.25, Z.I) ** 2.2; const dl = KD.dal; bak(kar3(kar3(yn(KD.a), yn(KD.b), k), [dl[0], dl[1], dl[2] + 1.5], son), kar3(kar3(yn(KD.h0), yn(KD.h1), k), dl, son));
  }
  const GR = F.gir || 0, KS = F.kad || 0;
  const kadraj = p => { const [x, z] = YER[p], s = x < 0 ? -1 : 1, b = v.kisiler[p].boy || 1; return KS === 1 ? [[x + s * .9, .75, z + 3.4], [x - .42, 1.05 * b, z]] : KS === 2 ? [[x - s * 1.5, 1.75, z + 3.3], [x - .38 - s * .1, 1.08 * b, z]] : KS === 3 ? [[x * .6, 2.35, z + 3.7], [x - .36, 1 * b, z]] : [[x * .74, 1.5, z + 3.75], [x - .42, 1.08 * b, z - .2]]; };
  const [tip, or_] = [F.ortu, F.ortuR || '#eef3f2'], KAPSA = x => tip === 'flas' ? (x < 2.35 ? 0 : x < 2.42 ? 1 : 1 - ar(x, 2.75, 3.5)) : Math.min(yum(ar(x, 1.75, 2.45)), 1 - yum(ar(x, 3.05, 3.75)));
  const KAR = tip === 'karanlik', ISI = Object.assign({ gok: ['#ffe9d2', '#5a3038', 1.15], gun: ['#ffe6c4', 2.1, [-3.2, 8.5, 7]], fon: '#1c0f16' }, G2 ? { gok: G2.gok, gun: G2.gun, fon: G2.r[0] } : null, F.isik);
  function iceri(t) {
    D.g.visible = false; I.g.visible = true; const x = t - Z.O, c = cak(t), ort = x > 0 ? KAPSA(x) : 0, kr = KAR && x > 1.95 && x < 3.4, tit = KAR && ((x > 1.2 && x < 1.95) || (x >= 3.4 && x < 3.8)) && Math.sin(t * 60) + Math.sin(t * 37) > .5 ? .35 : 1, sonuk = tip === 'golge' ? 1 - ort * (.84 + .1 * Math.sin(t * 17)) : tip === 'kizil' || tip === 'simsek' ? 1 - ort * .85 : 1;
    let g = (kr ? 0 : tit) * sonuk; if (F.los) g *= F.los(t, x); const us = yum(ar(t, Z.B, Z.B + 2.4)), oldu = x > 2.62;
    isik({ gok: [ISI.gok[0], ISI.gok[1], (kr ? .1 : 0) + .04 + ISI.gok[2] * g + c * 1.4], gun: [ISI.gun[0], ISI.gun[1] * g + c * 2.2 + .02, ISI.gun[2]], fon: ISI.fon }); const al = 1 + Math.sin(t * 23) * .08 + Math.sin(t * 37) * .06; nokta(p1, F.p1, (F.p1K ? F.p1K(t, x) : kr ? .12 : 1) * (F.p1 && F.p1[3] ? al : 1)); nokta(p2, F.p2, F.p2K ? F.p2K(t, x) : g);
    I.camM.color.setScalar(F.isikK ? F.isikK(t, x) : kr ? .06 : .15 + .85 * g); for (const w of I.camlar) w.material.color.set(w.r).lerp(ren2.set('#eaf0ff'), Math.min(1, c)); if (pan2) pan2.material.color.setScalar((kr ? .3 : .35 + .65 * g) + c); I.oyna(t, x); sahneAlti.material.opacity = 1 - us; sahneAlti.visible = us < .99; solT(1, 1 - ar(us, .3, .85));
    spot.position.set(1.2 * olcek, 9 * olcek, 4 * olcek); spot.target.position.set(-.5 * yon * olcek, 0, .5 * olcek); spot.intensity = 2.4 * yum(ar(x, 3.7, 4.5)) * (1 - us);
    const no = Math.floor((t - Z.K) / Ks), ic = t - Z.K - no * Ks, dans = F.dans && x < 1.9 ? 1 : 0;
    tas.forEach((f, p) => {
      const s = Math.sin(t * 2 + p * 1.7), ben = no === p && x < 0, gec = t - Z.K - p * Ks; let [X, zz, ry] = YER[p], y = KY; f.visible = true; f.kol.rotation.set(s * .06, 0, 0); f.bas.rotation.set(s * .03, Math.sin(t * .8 + p * 2) * .22, 0); f.ic.position.set(0, 0, 0); f.ic.rotation.set(0, 0, 0); let e = s * .008;
      // sahneye giriş biçimi
      if (GR === 1) { const a = ar(gec, -.18, .34); y += (1 - a * a) * 5; f.visible = gec > -.2; e = -Math.sin(ar(gec, .34, .75) * PI * 2) * .14 * (1 - ar(gec, .34, .75)); } else if (GR === 2) { const a = yum(ar(gec, -.25, .4)); y -= (1 - a) * 1.75; ry += (1 - a) * 6.3; f.visible = gec > -.25; } else if (GR === 3) { const a = yum(ar(gec, -.4, .42)); X += (1 - a) * (X < 0 ? -2.4 : 2.4) * (p === V2 ? 0 : 1); zz += p === V2 ? (1 - a) * 2.6 : 0; y += Math.abs(Math.sin(a * PI * 3)) * .16; f.ic.rotation.z = Math.sin(a * PI * 6) * .07 * (1 - a); f.visible = gec > -.4; }
      if (ben) { const a = ar(ic, .05, .42); if (!GR) { y += Math.sin(a * PI) * .3; e = -Math.sin(ar(ic, .42, .78) * PI * 2) * .07 * (1 - ar(ic, .42, .78)); } f.kol.rotation.x = -Math.abs(Math.sin(ar(ic, .3, Ks) * PI * 2)) * .95; f.bas.rotation.y = Math.sin(ic * 3) * .12; f.bas.rotation.z = Math.sin(ic * 5) * .07; }
      if (dans) { const a = t * PI * 2 / (F.ses.vurus * 4); y += Math.abs(Math.sin(a + (p % 2) * .3)) * .16; f.ic.rotation.z = Math.sin(a) * .1; f.kol.rotation.x = -1.2 - Math.sin(a * 2) * .5; }
      const gz = gozler[p]; if (gz) { gz.visible = kr; if (kr) { const a = p === V2 ? x < 2.55 : x < 2.55 || x > 2.82, kirp = [2.3, 3.1].some(z => Math.abs(x - z - p * .05) < .06); gz.scale.y = !a || x < 2.02 ? .001 : kirp ? .1 : 1; f.bas.rotation.y = x > 2.8 ? Math.sin(t * 5 + p * 2) * .5 : Math.sin(t * 2.6 + p) * .3; } }
      if (p === V2 && x > 2.42) { const a = KAR || tip === 'flas' ? +oldu : ar(x, 2.42, 2.75) ** 2; f.ic.rotation.set((-PI / 2 - .13) * a, 0, 0); f.ic.position.set(0, .26 * a, .55 * a); f.bas.rotation.set(0, .3 * a, 0); f.kol.rotation.x = -.3; ry = 1.25 * yon * a; X -= .72 * yon * a; e = 0; }
      if (x > 3.4 && p < V2) { const a = ar(x, 3.55 + p * .05, 4 + p * .05); y += Math.sin(a * PI) * .42; f.kol.rotation.x = -1.3 * ar(x, 3.55, 3.8) * (1 - ar(x, 5.4, 6.1)); const kork = yum(ar(x, 3.9, 4.4)), sup = ar(x, 5.1, 5.5); ry = kar(ry, Math.atan2(-X - .4 * yon, 1.15 - zz) * .75, kork); f.bas.rotation.y = kar(0, Math.sin(t * 3.2 + p * 2.3) * .75, sup); f.bas.rotation.x = .22 * kork * (1 - sup); }
      if (F.salla) { f.ic.rotation.z += Math.sin(t * 1.1) * .035; }
      f.scale.set(O2 * (1 - e * .8), O2 * (1 + e), O2 * (1 - e * .8)); f.position.set(X, y, zz); f.rotation.y = ry;
    });
    // kamera
    const genis = F.genis || [0, 2.5, 8.2], bas = F.bas || [[0, 1.95, 6.7], [0, 1.35, -.6]], a0 = F.yakin || [.85 * yon, 1.2, 4.7]; let p, h;
    if (t < Z.K) { const k = yum(ar(t, Z.I, Z.K + .1)); p = kar3([genis[0], genis[1], genis[2]], [genis[0] * .5, genis[1] * .85, genis[2] - 1.6], k); h = kar3([0, 1.3, -.4], [0, 1.25, -.3], k); }
    else if (x < -.25) { const i = Math.min(n - 1, no), o = i ? kadraj(i - 1) : [[genis[0] * .5, genis[1] * .85, genis[2] - 1.6], [0, 1.25, -.3]], b = kadraj(i), k = yum(ar(ic, 0, .4)); p = kar3(o[0], b[0], k); h = kar3(o[1], b[1], k); p[2] -= ic * .12; }
    else if (x < 3.4) { const o = kadraj(V2), k = yum(ar(x, -.25, .65)); p = kar3(o[0], bas[0], k); h = kar3(o[1], bas[1], k); p[2] -= ar(x, .65, 3.4) * .8; }
    else if (t < Z.B) { const k = yum(ar(x, 4.2, 6.1)); p = kar3([0, 2, 6.9], a0, k); h = kar3([0, 1, 0], [-.05 * yon, .6, .4], k); } else { p = kar3(a0, [0, 13.5, 11], us); h = kar3([-.05 * yon, .6, .4], [0, 0, -.5], us); }
    if (x > 3.4 && x < 4.6) { const s = .05 * (1 - ar(x, 3.4, 4.6)); p[0] += Math.sin(t * 71) * s; p[1] += Math.sin(t * 93) * s; } if (F.salla) { p[0] += Math.sin(t * .9) * .12; p[1] += Math.sin(t * 1.3) * .05; } bak(p, h);
  }
  let basK = null, gec = null, bitik = false;
  function ciz(t) {
    if (gec) return gecis(t); t < Z.I ? disari(t) : iceri(t); kamYaz();
    if (t < 1.7) { const f = cek(); A.oyunKam(); const o = cek(); karis(o, f, yum(ar(t, 0, 1.7))); }
    const x = t - Z.O, pr = Math.max(t < Z.I ? ar(t, Z.I - .42, Z.I) : 1 - ar(t, Z.I, Z.I + .55), 0), ort = x > 0 && tip !== 'karanlik' && tip !== 'golge' && tip !== 'simsek' && tip !== 'tren' ? KAPSA(x) * (tip === 'kizil' ? .55 : tip === 'flas' ? 1 : .93) : 0; if (pr || ort) { const r = ort > pr ? or_ : F.pen || '#ffdc9a'; if (stil.get('r') !== r) { stil.set('r', r); el('fpen').style.background = r; } } op('fpen', Math.max(pr, ort));
    const a1 = gir(t, 1.4, Z.I - .25), a2 = gir(x, 1.7, 6.35); yazd('falt', t < Z.I ? ALT[0] : ALT[1]); op('falt', ALT[t < Z.I ? 0 : 1] ? Math.max(a1, x > 0 ? a2 : 0) : 0);
    const no = Math.floor((t - Z.K) / Ks); if (t >= Z.K && no < n) { const ic = t - Z.K - no * Ks, k = v.kisiler[no]; if (stil.get('no') !== no) { stil.set('no', no); const e = el('fkisi'); e.children[0].textContent = k.ad; e.children[1].textContent = k.is + (no === V2 ? '' : ''); e.style.setProperty('--r', k.renk); } op('fkisi', gir(ic, .1, Ks, .18)); el('fkisi').style.transform = `translateX(${(1 - yum(ar(ic, .1, .42))) * -50}px)`; } else op('fkisi', 0);
    const bb = ar(t, Z.B + .2, Z.B + .8); op('fbas', bb); if (bb) el('fbas').children[1].style.transform = `scale(${kar(1.16, 1, yay(ar(t, Z.B + .2, Z.B + .85)))})`;
  }
  // dekor sayfaya katlanır, harita kabarır, taşlar yerine sıçrar, kamera oyun açısına oturur
  const GS = 2.7;
  function gecisBasla(t0) {
    const acikG = D.g.visible ? D : I, b = { gok: [gok.color.clone(), gok.groundColor.clone(), gok.intensity], gun: [gunes.color.clone(), gunes.intensity, gunes.position.clone()], fon: sahne.background.clone(), s: spot.intensity, p1: p1.intensity, p2: p2.intensity }; gozler.forEach(g => g && g.removeFromParent());
    gec = { t0, acikG, b, p: [...bakP], h: [...bakH], sol0: acikG === I ? solan[1].length && solan[1][0].opacity : 1, yuk: ar(13.5 - bakP[1], 1, 6), kam: cek(), harita: 0, op: ['fpen', 'falt', 'fkisi', 'fbas'].map(x => [x, stil.get(x) || 0]), tas: tas.map((f, p) => { const h = A.poz(p); const gor = f.visible && !D.g.visible; f.visible = true; const o = { f, h, gor, a: gor ? f.position.clone().multiplyScalar(olcek) : new T.Vector3(...h.yer), s: gor ? f.scale.y * olcek : .001, ry: gor ? f.rotation.y : 0, q: f.ic.rotation.x, ip: f.ic.position.clone(), don: p % 2 ? -1 : 1, kon: 0 }; A.tahtaG.add(f); f.position.copy(o.a); f.scale.setScalar(o.s); return o; }) };
    A.gunesKur(); A.hazirla();
  }
  function gecis(t) {
    const x = t - gec.t0, k = yum(ar(x, 0, GS - .25)), { b, acikG } = gec; const kat = 1 - ar(x, .1, .95) ** 2; acikG.g.scale.y = Math.max(.001, kat); acikG.g.visible = kat > .004; acikG.g.position.y = -(1 - kat) * .13; const w = kar(1, .72, ar(x, .1, .95)); acikG.g.scale.x = acikG.g.scale.z = w;
    if (x > .72 && !gec.harita) { gec.harita = 1; A.kabart(); } A.zemin(yay(ar(x, .62, 1.15)));
    for (const [i, o] of gec.tas.entries()) { const { f, h } = o, a = yum(ar(x, .55 + i * .07, 1.5 + i * .07)); if (!o.gor) { f.harf.visible = true; const q = yay(ar(x, 1.1 + i * .07, 1.6 + i * .07)); f.position.set(...h.yer); f.rotation.y = 0; f.scale.set(1, Math.max(.001, q), 1); f.ic.rotation.set(h.egim, 0, 0); f.ic.position.set(...h.ic); } else { f.position.lerpVectors(o.a, ren3.set(...h.yer), a); f.position.y += Math.sin(a * PI) * 1.7; f.rotation.y = (o.ry + PI * 2 * o.don * a) * (1 - a) + 0; f.rotation.y = a >= 1 ? 0 : kar(o.ry, PI * 2 * o.don, a); const e = Math.sin(ar(x, 1.5 + i * .07, 1.85 + i * .07) * PI * 2) * .13 * (1 - ar(x, 1.5 + i * .07, 1.85 + i * .07)); const s = kar(o.s, 1, a); f.scale.set(s * (1 + e), s * (1 - e), s * (1 + e)); f.ic.rotation.set(kar(o.q, h.egim, a), 0, 0); f.ic.position.set(kar(o.ip.x, h.ic[0], a), kar(o.ip.y, h.ic[1], a), kar(o.ip.z, h.ic[2], a)); f.kol.rotation.x = -Math.sin(a * PI) * 1.4; f.bas.rotation.set(0, 0, 0); f.harf.visible = a > .62; if (a >= 1 && !o.kon) { o.kon = 1; A.kondu(i); } } }
    gok.color.copy(b.gok[0]).lerp(ilk.g[0], k); gok.groundColor.copy(b.gok[1]).lerp(ilk.g[1], k); gok.intensity = kar(b.gok[2], ilk.g[2], k); gunes.color.copy(b.gun[0]).lerp(ilk.d[0], k); gunes.intensity = kar(b.gun[1], ilk.d[1], k); gunes.position.lerpVectors(b.gun[2], A.gunesYer(), k); sahne.background.copy(b.fon).lerp(ilk.b, k); spot.intensity = b.s * (1 - k); p1.intensity = b.p1 * (1 - ar(x, 0, .8)); p2.intensity = b.p2 * (1 - ar(x, 0, .8));
    const sn = 1 - ar(x, 0, .45); for (const [i, a] of gec.op) op(i, a * sn); solT(acikG === I ? 1 : 0, gec.sol0 * (1 - ar(x, .05, .65))); const yk = yum(ar(x, 0, 1.25)); bak(kar3(gec.p, [0, 13.5, 11], yk), kar3(gec.h, [0, 0, -.5], yk)); kamYaz(); const f0 = cek(); A.oyunKam(); const o = cek(); karis(f0, o, yum(ar(x, .55 * gec.yuk, GS - .25))); if (x > GS - 1.05 && !gec.ui) { gec.ui = 1; A.arayuzAc(); } if (x >= GS && !bitik) bitir();
  }
  const ren3 = new T.Vector3();
  function bitir() {
    bitik = true; kok.removeFromParent(); kok.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); for (const m of [].concat(o.material || [])) { if (m === MO.mat) continue; if (m.map) m.map.dispose(); m.dispose(); } }); spot.color.copy(ilk.s[0]); spot.angle = ilk.s[1]; spot.penumbra = ilk.s[2]; spot.intensity = p1.intensity = p2.intensity = 0; tas.forEach((f, p) => { const h = A.poz(p); f.position.set(...h.yer); f.rotation.set(0, 0, 0); f.scale.setScalar(1); f.ic.rotation.set(h.egim, 0, 0); f.ic.position.set(...h.ic); }); gok.color.copy(ilk.g[0]); gok.groundColor.copy(ilk.g[1]); gok.intensity = ilk.g[2]; gunes.color.copy(ilk.d[0]); gunes.intensity = ilk.d[1]; gunes.position.copy(A.gunesYer()); sahne.background.copy(ilk.b); kutu.hidden = true; document.removeEventListener('visibilitychange', gizli); A.bitti();
  }
  // saat: sekme gizlenince film de ses de durur
  let b0 = null, durdu = 0; const gizli = () => { if (document.hidden) { durdu = performance.now(); Muzik.dur(); } else { if (durdu && b0 != null) b0 += performance.now() - durdu; durdu = 0; Muzik.devam(); } }; document.addEventListener('visibilitychange', gizli);
  // gölgelendiricileri ve dokuları önden yükle: ilk karelerde takılma olmasın
  for (const g of [D.g, I.g]) { g.visible = true; g.traverse(o => { for (const m of [].concat(o.material || [])) if (m.map) A.cizer.initTexture(m.map); }); } A.cizer.compile(sahne, kam);
  { // her şeyi bir kez gizlice çiz, hemen ardından filmin ilk karesini üstüne çiz: sahne değişirken takılma olmaz
    const eski = []; for (const g of [kok, A.tahtaG]) g.traverse(o => { eski.push([o, o.visible, o.frustumCulled]); o.visible = true; o.frustumCulled = false; }); A.cizer.render(sahne, kam); for (const [o, a, b] of eski) { o.visible = a; o.frustumCulled = b; } ciz(0); A.cizer.render(sahne, kam);
    // yazılar da ilk kez görünürken bekletmesin: 0,8 sn boyunca fark edilmeyecek saydamlıkta çizilir
    const k = v.kisiler[0], e = el('fkisi'); e.children[0].textContent = k.ad; e.children[1].textContent = k.is; for (const id of ['fkisi', 'fbas']) { stil.set(id, 0); el(id).style.opacity = .003; el(id).style.visibility = ''; } setTimeout(() => { if (!bitik) for (const id of ['fkisi', 'fbas']) if (!stil.get(id)) { el(id).style.opacity = 0; el(id).style.visibility = 'hidden'; } }, 800);
  }
  const film = { Z, sabit: null, get gecti() { return !!gec; }, get t() { return b0 == null ? 0 : (performance.now() - b0) / 1000; },
    kare() { if (film.sabit != null) return ciz(film.sabit); if (b0 == null) { b0 = performance.now(); Muzik.basla(F, Z, n, sesli); } const t = film.t; if (!gec && t >= Z.S) gecisBasla(t); const x = t - Z.O; Calgi.kis(!gec && x > 1.8 && x < 3.5 ? .22 : 1); ciz(t); },
    atla() { if (gec || b0 == null) return; Muzik.sus(.9); gecisBasla(film.t); }, ses: on => Muzik.ses(on) };
  return film;
}
return { FILM, var: id => !!FILM[id], baslat, Muzik, arac: { T, PI, MO, K, C, U, H, kis, ar, yum, yay, kar, kar3, rs, doku, std, duzM, ton, koni, yari, kapsul, torna, prizma, kirma, pencere, kapi, ada, yol, dukkan, cicekSaksi, oda, meydan, cerceve, raf, zeminD, duvarD } };
})();
