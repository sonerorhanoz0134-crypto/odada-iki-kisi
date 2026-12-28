// Oyunun kendisi: 3B sahne, kitap, harita, etkileşim, kayıt.
{
const T = THREE, PI = Math.PI, $ = s => document.querySelector(s), M = Mantik, MO = Modeller;
const AZ = matchMedia('(prefers-reduced-motion: reduce)').matches;
const kacis = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const SIMGE = {
  gunes: '<path d="M5 5h14v15H5zM5 10h14M9 3v4M15 3v4"/><path d="M9 15l2 2 4-4"/>', kart: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M12 8v5M12 16v.1"/>', sonsuz: '<path d="M12 12c-2-3-3.600-4-5.200-4a4 4 0 0 0 0 8c1.600 0 3.200-1 5.200-4zM12 12c2 3 3.600 4 5.200 4a4 4 0 0 0 0-8c-1.600 0-3.200 1-5.200 4z"/>',
  kitap: '<path d="M12 6c-2-1.600-5-2-9-2v14c4 0 7 .4 9 2 2-1.600 5-2 9-2V4c-4 0-7 .4-9 2zM12 6v14"/>', ogren: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21M8.600 9a2 2 0 1 1 2.600 2.100c-.5.200-.7.500-.7 1M10.500 14v.1"/>', dosya: '<path d="M3 6h6l2 2h10v11H3zM3 11h18"/>', ayar: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.200"/><circle cx="9" cy="17" r="2.200"/>', yildiz: '<path d="M12 3.500l2.600 5.500 6 .8-4.400 4.200 1.100 6L12 17l-5.300 3 1.100-6L3.400 9.800l6-.8z"/>', oner: '<path d="M12 15V3M7.500 7.500L12 3l4.500 4.500M5 12v8h14v-8"/>', git: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  dil: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>', asagi: '<path d="M5 9l7 7 7-7"/>', kur: '<path d="M12 3v11M7.500 10l4.500 4.500 4.500-4.500M4 19h16"/>',
  yerlestir: '<path d="M9 21h6M8 21c0-5 2-6 2-9h4c0 3 2 4 2 9M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8"/>', carpi: '<path d="M5 5l14 14M19 5L5 19"/>', aday: '<path d="M4 20l1-5L16 4l4 4L9 19z"/>',
  geri: '<path d="M9 6L4 11l5 5M4 11h10a5 5 0 0 1 0 10h-3"/>', ileri: '<path d="M15 6l5 5-5 5M20 11H10a5 5 0 0 0 0 10h3"/>', temizle: '<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>',
  ipucu: '<path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 4H9c0-2 0-3-1-4"/>', kontrol: '<path d="M4 13l5 5L20 6"/>', sucla: '<path d="M12 3v11M12 19v1M5 21h14"/>',
  sorgu: '<path d="M4 5h16v11h-9l-5 4v-4H4zM8 9h8M8 12h5"/>', birlikte: '<circle cx="8.5" cy="8" r="3.5"/><path d="M2 20c0-4 2.5-6 6.5-6s6.5 2 6.500 6M15.500 4.800a3.500 3.500 0 0 1 0 6.400M17.500 14.400c3 .6 4.500 2.600 4.500 5.600"/>', tam1: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>', tam0: '<path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/>', bakis: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12"/><circle cx="12" cy="12" r="3"/>', ses1: '<path d="M4 9h4l5-4v14l-5-4H4zM17 9c1.500 2 1.500 4 0 6M19.500 6.500c3 3.500 3 7.500 0 11"/>', ses0: '<path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6"/>'
};
SIMGE.hesap = '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3.500-7.500 8-7.500s8 2.500 8 7.500"/>';
const GOOGLE = '<svg class="gog" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
const svg = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${SIMGE[k]}</svg>`;

/* ---------- kayıt ---------- */
// #oda=... ile gelen konuk ayrı bir kayıt kullanır, kendi ilerlemesine dokunulmaz
// oda bir kez kurulunca iki tarafta da hatırlanır: odada-oda (sahibi), odada-konuk (konuk). #tek: bu seferlik odasız aç
const hafiza = { al(k) { try { return localStorage.getItem(k) || ''; } catch { return ''; } }, yaz(k, x) { try { x ? localStorage.setItem(k, x) : localStorage.removeItem(k); } catch { } } };
try { const k = sessionStorage.getItem('odada-oda'); if (k) { hafiza.yaz('odada-oda', k); sessionStorage.removeItem('odada-oda'); } } catch { } // önceki sürümde açılmış oda
const OGREN = /^#ogren\b/.test(location.hash), TEKBASINA = OGREN || /^#tek\b/.test(location.hash), LINKTEN = (location.hash.match(/^#oda=([a-z0-9]{8,20})\b/) || [])[1], ODA = LINKTEN || !TEKBASINA && (hafiza.al('odada-konuk').match(/^[a-z0-9]{8,20}$/) || [])[0] || undefined, ANAHTAR = ODA ? 'odada-iki-kisi-oda' : 'odada-iki-kisi-1';
let oda = null; // birlikte oynama açıkken: { ev, son, bek, no, ac, kuyruk, uzak }
let kayit = { vaka: {}, id: '', ses: true, bakis: 0, muzik: true, hava: true, parca: {}, ozel: [], buyuk: false, renk: false };
try { kayit = Object.assign(kayit, JSON.parse(localStorage.getItem(ANAHTAR) || '{}')); } catch { }
if (ODA && kayit.oda !== ODA) kayit = { vaka: {}, id: 'kosk', ses: kayit.ses, bakis: kayit.bakis, muzik: kayit.muzik, hava: kayit.hava, parca: {}, ozel: [], oda: ODA };
if (OGREN) kayit = { vaka: {}, id: 'egitim', ses: kayit.ses, bakis: kayit.bakis, muzik: kayit.muzik, hava: kayit.hava, parca: {}, ozel: [] }; // alıştırma kayda dokunmaz
if (OGREN) document.body.classList.add('derste');
if (!kayit.id) kayit.id = ['kosk', 'vapur', 'firin', 'muze', 'otel', 'tiyatro'][kayit.son] || 'kosk'; // altı vakalık ilk sürümün kaydı
if (!Array.isArray(kayit.ozel)) kayit.ozel = []; if (!kayit.parca) kayit.parca = {};
if (Dil.en) { for (const x of [...VAKALAR, GIZLI, BONUS, OGRETICI.vaka]) Dil.vaka(x); for (const x of Komplo.PARCA) for (const a of ['ad', 'yer', 'metin']) x[a] = Dil.c(x[a]); for (const x of OGRETICI.adim) for (const y of [x, x.yardim]) if (y) y.yaz = Dil.c(y.yaz); }
const ozeller = kayit.ozel.map(p => Atolye.coz2(p)).filter(Boolean); // oyuncunun yaptığı ya da kodla aldığı vakalar
const sonsuzYap = p => { const y = p && Atolye.coz2(p); if (y) y.sonsuz = true; return y; }; let sonsuzV = sonsuzYap(kayit.sonsuz); if (!OGREN) Gunluk.topla(kayit);
const bul = id => id === 'egitim' ? OGREN && OGRETICI.vaka : id === 'gizli' ? GIZLI : id === 'uzay' ? BONUS : /^g\d+$/.test(id) ? Gunluk.vaka(+id.slice(1)) : sonsuzV && id === sonsuzV.id ? sonsuzV : VAKALAR.find(x => x.id === id) || ozeller.find(x => x.id === id);
const kaydet = () => { if (OGREN) return; try { localStorage.setItem(ANAHTAR, JSON.stringify(kayit)); } catch { } yay(); bulutaAz(); };
const bosDurum = () => ({ yer: {}, carpi: [], aday: {}, not: '', damga: {}, sure: 0, bitti: false, ipucu: 0 });
const parcaSay = () => Komplo.PARCA.filter(x => kayit.parca[x.vaka]).length, gizliAcik = () => parcaSay() === 5 && durumu(kayit.vaka.tiyatro) === 'cozuldu';

/* ---------- canlandırma ---------- */
const isler = new Set();
const E = { cik: t => 1 - (1 - t) ** 3, ara: t => t < .5 ? 4 * t ** 3 : 1 - ((-2 * t + 2) ** 3) / 2, yay: t => { const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; }, duz: t => t, dus: t => t * t };
let simdi = performance.now();
// f(0..1) çağırır; bitince söz tutulur. anahtar verilirse aynı anahtarlı eski iş iptal olur.
const oynat = (sure, f, e = E.cik, bekle = 0, anahtar) => new Promise(bit => {
  if (anahtar) for (const i of isler) if (i.anahtar === anahtar) { isler.delete(i); i.bit(); }
  if (AZ) { sure = Math.min(sure, 60); bekle = 0; }
  isler.add({ b: performance.now() + bekle, sure, f, e, bit, anahtar });
});

/* ---------- sahne ---------- */
const DOKUN = matchMedia('(pointer: coarse)').matches; // telefon ve tablet
const cizer = new T.WebGLRenderer({ canvas: $('#tuval'), antialias: true });
const ORAN_TAM = Math.min(devicePixelRatio, Math.min(innerWidth, innerHeight) < 600 ? 2.25 : 2); cizer.setPixelRatio(ORAN_TAM);
cizer.debug.checkShaderErrors = false; cizer.shadowMap.enabled = true; cizer.shadowMap.autoUpdate = false; cizer.shadowMap.type = T.PCFSoftShadowMap;
const sahne = new T.Scene(); sahne.background = new T.Color('#2a171f');
const kam = new T.PerspectiveCamera(); kam.rotation.set(-PI / 2, 0, 0); kam.matrixAutoUpdate = true;
const gok = new T.HemisphereLight('#ffffff', '#cbbdb8', 1.6), gunes = new T.DirectionalLight('#fff8f0', 1.7);
gunes.castShadow = true; gunes.shadow.mapSize.setScalar(DOKUN ? 1024 : 2048); gunes.shadow.bias = -.0006; gunes.shadow.normalBias = .02; gunes.shadow.radius = 5;
const spot = new T.SpotLight('#fff0cf', 0, 0, .13, .5, 0); spot.position.set(0, 14, 3);
const p1 = new T.PointLight('#fff', 0, 13, 1.5), p2 = new T.PointLight('#fff', 0, 13, 1.5); // açılış filmlerinin lambaları, oyunda kapalı
sahne.add(gok, gunes, gunes.target, spot, spot.target, p1, p2);

const doku = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
let tohum = 5; const rs = () => (tohum = (tohum * 16807) % 2147483647) / 2147483647;

/* Kitap piksel ölçüsündedir; tahta birimi (1 kare) = u piksel. Ters ölçek grup üzerinde. */
const kitapG = new T.Group(), tahtaG = new T.Group(); sahne.add(kitapG, tahtaG);
let yer = {}, u = 80, kapakG, yaprak, bakisI = kayit.bakis || 0;
const BAKIS = [.6, .34, .04];
const goz = { x0: 0, x1: 1, z0: 0, z1: 1, s: BAKIS[bakisI], px: 0, pz: 0, sars: 0 };

const AHSAPD = doku(1024, 1024, (c, w, h) => {
  c.fillStyle = '#4a2933'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 6; i++) { const y = i * h / 6; c.fillStyle = `rgba(${i % 2 ? '20,6,12' : '120,70,70'},.16)`; c.fillRect(0, y, w, h / 6); c.fillStyle = '#1c0c12'; c.fillRect(0, y, w, 4); }
  for (let i = 0; i < 420; i++) { const y = rs() * h, a = rs() * w; c.strokeStyle = `rgba(${rs() < .5 ? '20,6,12' : '150,95,90'},${.05 + rs() * .12})`; c.lineWidth = 1 + rs() * 2; c.beginPath(); c.moveTo(a, y); c.bezierCurveTo(a + 100, y + rs() * 6 - 3, a + 200, y + rs() * 6 - 3, a + 200 + rs() * 300, y); c.stroke(); }
});
AHSAPD.wrapS = AHSAPD.wrapT = T.RepeatWrapping;

function kapakResmi(w, h) {
  return doku(Math.round(1100 * w / h), 1100, (c, W, H) => {
    c.fillStyle = '#0e5257'; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rs() < .5 ? '0,0,0' : '255,255,255'},.045)`; c.fillRect(rs() * W, rs() * H, 2 + rs() * 5, 1.5); }
    c.fillStyle = '#0003'; c.fillRect(0, 0, W * .055, H); c.fillStyle = '#0004'; c.fillRect(W * .055, 0, 4, H);
    const X = W * .53, Y = H * .585, R = Math.min(W * .22, H * .155);
    // anahtar deliği ve ardındaki aydınlık oda
    const delik = () => { c.beginPath(); c.arc(X, Y - R * .45, R, PI * .69, PI * .31); c.lineTo(X + R * 1.02, Y + R * 1.75); c.lineTo(X - R * 1.02, Y + R * 1.75); c.closePath(); };
    c.save(); c.shadowColor = '#000a'; c.shadowBlur = 40; c.shadowOffsetY = 12; c.lineWidth = R * .3; c.lineJoin = 'round'; c.strokeStyle = '#d9b9a6'; delik(); c.stroke(); c.restore();
    c.lineWidth = R * .06; c.strokeStyle = '#8b5a4e'; delik(); c.stroke();
    c.save(); delik(); c.clip();
    const g = c.createLinearGradient(0, Y - R * 1.5, 0, Y + R * 1.7); g.addColorStop(0, '#f7a58d'); g.addColorStop(1, '#fbe3cf'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = '#c8202f'; c.fillRect(0, Y + R * 1.12, W, R);
    c.fillStyle = '#fff6ea'; c.fillRect(X - R * .3, Y - R * 1.05, R * .6, R * .8); c.fillStyle = '#f7a58d'; c.fillRect(X - R * .03, Y - R * 1.05, R * .06, R * .8); c.fillRect(X - R * .3, Y - R * .68, R * .6, R * .06);
    c.fillStyle = '#241a1f';
    const adam = (x, o, sap) => { c.beginPath(); c.arc(x, Y - R * .02 * o, R * .17 * o, 0, 7); c.fill(); c.beginPath(); c.moveTo(x - R * .3 * o, Y + R * 1.3); c.quadraticCurveTo(x - R * .32 * o, Y + R * .2, x, Y + R * .14); c.quadraticCurveTo(x + R * .32 * o, Y + R * .2, x + R * .3 * o, Y + R * 1.3); c.fill(); if (sap) { c.fillRect(x - R * .29, Y - R * .12, R * .58, R * .07); c.fillRect(x - R * .16, Y - R * .34, R * .32, R * .26); } };
    adam(X - R * .4, 1.05, true); adam(X + R * .42, .95, false);
    c.lineWidth = R * .09; c.lineCap = 'round'; c.strokeStyle = '#241a1f'; c.beginPath(); c.moveTo(X - R * .2, Y + R * .45); c.lineTo(X + R * .02, Y + R * .3); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(X, Y + R * .36); c.lineTo(X + R * .2, Y + R * .1); c.lineTo(X + R * .07, Y + R * .38); c.fill();
    c.restore();
    c.textAlign = 'center'; c.fillStyle = '#fbe3cf'; c.shadowColor = '#0009'; c.shadowOffsetY = 5; c.shadowBlur = 3;
    let p = H * .13; c.font = `${p}px Abril, serif`; const g1 = c.measureText('Odada').width, g2 = c.measureText('İki Kişi').width, k = Math.min(1, W * .78 / Math.max(g1, g2)); p *= k; c.font = `${p}px Abril, serif`;
    c.fillText('Odada', X, H * .165); c.fillText('İki Kişi', X, H * .165 + p * .98);
    c.shadowBlur = 0; c.shadowOffsetY = 0; c.font = `700 ${H * .032}px Alegreya, sans-serif`; c.fillText(durumu(kayit.vaka.gizli) === 'cozuldu' ? 'Elli bir vaka, elli bir katil, bir yazar' : 'Elli vaka, elli harita, elli katil', X, H * .943, W * .7);
  });
}
const kagitD = (w, h, sol) => doku(512, 512, (c, W, H) => {
  c.fillStyle = '#f3f0ea'; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 1600; i++) { c.fillStyle = `rgba(120,90,80,${rs() * .05})`; c.fillRect(rs() * W, rs() * H, 1 + rs() * 3, 1); }
  const g = c.createLinearGradient(sol ? W : 0, 0, sol ? W * .84 : W * .1, 0); g.addColorStop(0, 'rgba(60,30,35,.42)'); g.addColorStop(.35, 'rgba(60,30,35,.12)'); g.addColorStop(1, 'rgba(60,30,35,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
});
const sm = (o) => new T.MeshStandardMaterial(Object.assign({ roughness: .85 }, o));
const ag = (g, m, x = 0, y = 0, z = 0, golge = true) => { const a = new T.Mesh(g, m); a.position.set(x, y, z); a.castShadow = golge; a.receiveShadow = true; return a; };
const bosalt = g => { g.traverse(o => { if (o.geometry) o.geometry.dispose(); for (const m of [].concat(o.material || [])) if (m.map && m.map !== AHSAPD) m.map.dispose(); }); g.clear(); };

function kitabiKur() {
  bosalt(kitapG);
  const { w, h, solW, dar } = yer, K = 26, C = 9, T1 = 9, sw = dar ? w : solW; // sağ sayfa w×h, sol sayfa solW
  const kenar = sm({ color: '#d9d1c6' }), bez = sm({ color: '#0b4347', roughness: .9 });
  const kat = (gx, gw, sol) => { const g = new T.Group(); g.add(ag(new T.BoxGeometry(gw, K, h), [kenar, kenar, sm({ map: kagitD(gw, h, sol) }), kenar, kenar, kenar], gx + gw / 2, -K / 2, h / 2)); return g; };
  kitapG.add(kat(0, w, false)); kitapG.add(ag(new T.BoxGeometry(w + T1, C, h + 2 * T1), bez, (w + T1) / 2, -K - C / 2, h / 2));
  kitapG.add(ag(new T.BoxGeometry(34, C, h + 2 * T1), bez, 0, -K - C / 2 - 1, h / 2));
  // ön kapak + ilk sayfalar, sırt çizgisi etrafında döner (0: açık, -PI: kapalı)
  kapakG = new T.Group(); const on = w; kapakG.userData.o = sw / w;
  const kk = kat(-on, on, true); kapakG.add(kk);
  const kap = ag(new T.BoxGeometry(on + T1, C, h + 2 * T1), [bez, bez, bez, sm({ map: kapakResmi(w, h), roughness: .7 }), bez, bez], -(on + T1) / 2, -K - C / 2, h / 2);
  // alt yüzün dokusu kapalıyken okunur olsun diye çevrilir
  const uv = kap.geometry.attributes.uv; for (let i = 12; i < 16; i++) uv.setXY(i, 1 - uv.getX(i), 1 - uv.getY(i)); kapakG.add(kap);
  for (const z of [0, 1]) { const m = new MO.Yigin(); m.ekle(MO.kutu(46, 6, 46), '#cf9f4a'); m.ekle(MO.sil(6, 6, 4), '#8a6424', [0, -4, 0]); const a = m.ag(); a.position.set(-on - T1 + 21, -K - C + 1, z ? h + T1 - 21 : -T1 + 21); kapakG.add(a); }
  kitapG.add(kapakG);
  // çevrilen yaprak
  const yg = new T.PlaneGeometry(w, h, 24, 1); yg.rotateX(-PI / 2); yg.translate(w / 2, 0, h / 2);
  yaprak = ag(yg, sm({ color: '#f3f0ea', side: T.DoubleSide })); yaprak.visible = false; yaprak.userData.x = yg.attributes.position.array.slice(); kitapG.add(yaprak);
  // masa
  AHSAPD.repeat.set(4, 4); const masa = ag(new T.PlaneGeometry(5200, 5200), sm({ map: AHSAPD, roughness: .6 }), w / 2, -K - C - 2, h / 2, false); masa.rotation.x = -PI / 2; kitapG.add(masa);
  const esya = (o, x, z, k, r = 0) => { o.position.set(x, -K - C - 1, z); o.scale.setScalar(k); o.rotation.y = r; kitapG.add(o); return o; };
  const b = h / 9;
  esya(MO.fincan(), w + b * 2.3, h * .22, b * 1.25, -.5); esya(MO.buyutec(), w + b * 2.1, h * .72, b * 1.15, .3);
  // soldaki dosya fotoğrafları: kitap açılınca altında kalır
  VAKALAR.slice(0, 3).forEach((v, i) => { const kk2 = v.kisiler[v.n - 1], t = doku(256, 320, (c, W, H) => { c.fillStyle = '#fbf8f2'; c.fillRect(0, 0, W, H); c.fillStyle = ['#c98f7a', '#7ba3a0', '#c9b27a'][i]; c.fillRect(18, 18, 220, 230); c.fillStyle = '#2a1b22'; c.font = '600 46px Caveat, cursive'; c.textAlign = 'center'; c.fillText(kk2.ad, W / 2, 298); }); const f = ag(new T.BoxGeometry(b * 1.9, 2, b * 2.35), [kenar, kenar, sm({ map: t }), kenar, kenar, kenar]); const G = new T.Group(); G.add(f); const im = new Image(); im.onload = () => { const tt = new T.Texture(im); tt.colorSpace = T.SRGBColorSpace; tt.needsUpdate = true; const p = new T.Mesh(new T.PlaneGeometry(b * 1.55, b * 1.7), new T.MeshBasicMaterial({ map: tt, transparent: true })); p.rotation.x = -PI / 2; p.position.set(0, 2, -b * .22); G.add(p); }; im.src = portre(kk2); esya(G, -b * [2.1, 3.3, 1.9][i], h * [.2, .5, .78][i], 1, [.25, -.2, .1][i]).position.y += i * 3 + 2; });
  kitapG.scale.setScalar(1 / u); kitapG.position.set(-(yer.tx) / u, -.002, -(yer.ty) / u);
  kapakAci(acik ? 0 : 1);
}
const kapakAci = t => { kapakG.scale.x = kapakG.userData.o + (1 - kapakG.userData.o) * t; kapakG.rotation.z = -PI * t; kapakG.position.y = t > .999 ? .5 : 0; };

/* ---------- yerleşim: DOM kutularından dünya ölçüsü ---------- */
let v, h, d, acik = false, tahta = null, ikinci, film = null;
const YAN = matchMedia('(orientation: landscape) and (max-height: 520px)'); // yan tutulan telefon
function olcul(kur = true) {
  const S = $('#sag').getBoundingClientRect(), L = $('#sol').getBoundingClientRect(), A = $('#alan').getBoundingClientRect(), dar = innerWidth <= 820 && !YAN.matches, n = v.n;
  u = Math.min(A.width / (n + 1.35), A.height / (n + 3));
  const cx = A.left + A.width / 2 + u * .12, cy = A.top + A.height / 2 - u * .44; // tahta merkezinin ekran yeri
  yer = { w: S.width, h: dar ? innerHeight - 14 : S.height, solW: L.width, dar, tx: cx - S.left, ty: cy - S.top, cx, cy };
  cizer.setSize(innerWidth, innerHeight, false);
  if (!film) { gunes.position.copy(gunesYer()); gunesKur(); }
  if (kur) kitabiKur();
  if (!goz.film) hedefle(acik ? oyunGoz() : kapakGoz());
}
const gunesYer = () => new T.Vector3(-v.n * .55, v.n * 1.5, -v.n * .25 + 4), gunesKur = () => { const n = v.n, g = gunes.shadow.camera, q = n * .95 + 1; g.left = -q; g.right = q; g.top = q; g.bottom = -q; g.near = .1; g.far = n * 4 + 10; g.updateProjectionMatrix(); };
const oyunGoz = () => ({ x0: -yer.cx / u, x1: (innerWidth - yer.cx) / u, z0: -yer.cy / u, z1: (innerHeight - yer.cy) / u });
function kapakGoz() { // kapalı kitap menüden kalan boşluğa sığar
  const m = $('#giris').getBoundingClientRect(), dar = innerWidth <= innerHeight, p = Math.min(innerWidth, innerHeight) * .035, x1 = dar ? innerWidth : m.left, y1 = dar ? m.top : innerHeight, y0 = dar ? $('#ust').getBoundingClientRect().bottom : 0;
  const W = Math.max(80, x1 - 2 * p), H = Math.max(80, y1 - y0 - 2 * p), k = Math.min(W / (yer.w * 1.06), H / (yer.h * 1.07)) * u, cx = dar ? x1 / 2 : p + W * .54, x = (-yer.tx + yer.w / 2) / u, z = (-yer.ty + yer.h * .49) / u;
  return { x0: x - cx / k, x1: x + (innerWidth - cx) / k, z0: z - (y0 + p + H / 2) / k, z1: z + (innerHeight - y0 - p - H / 2) / k };
}
const kapakYer = () => { if (!acik && yer.w && document.body.classList.contains('kapali')) hedefle(kapakGoz()); }; // menünün boyu değişince kitap yeniden yerleşir
const hedefle = g => Object.assign(goz, g);
const gozeGit = (g, sure, e = E.ara) => { const a = { ...goz }; return oynat(sure, t => { for (const k in g) goz[k] = a[k] + (g[k] - a[k]) * t; }, e, 0, 'goz'); };
// Kaydırmalı mercek: kamera hep tam aşağı bakar, kitap düzlemi ekranda hiç eğilmez; yükselen her şey eğik görünür.
function kamerayiKur() {
  const w = goz.x1 - goz.x0, hh = goz.z1 - goz.z0, D = Math.max(hh, w * .55) * 1.55, mx = (goz.x0 + goz.x1) / 2, mz = (goz.z0 + goz.z1) / 2;
  const x = (acik && !goz.film ? 0 : mx) + goz.px, z = (acik && !goz.film ? 0 : mz) + goz.s * D + goz.pz, sa = goz.sars ? (Math.random() - .5) * goz.sars : 0, n = D * .2, f = D * 3, k = n / D;
  kam.position.set(x, D, z); kam.rotation.set(-PI / 2, 0, 0); kam.updateMatrixWorld();
  kam.projectionMatrix.makePerspective((goz.x0 - x + sa) * k, (goz.x1 - x + sa) * k, (z - goz.z0 + sa) * k, (z - goz.z1 + sa) * k, n, f); kam.projectionMatrixInverse.copy(kam.projectionMatrix).invert();
}

/* ---------- portreler ---------- */
const portreler = {}, anahtarP = k => [k.ad, k.renk, k.govde, k.sac, k.sapka, k.el, k.ten].join();
function portre(k) {
  const anh = anahtarP(k); if (portreler[anh]) return portreler[anh];
  if (!ikinci) { const r = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setSize(220, 240, false); const s = new T.Scene(), i = new T.DirectionalLight('#fff4e4', 2.2); i.position.set(-2, 3, 4); s.add(new T.HemisphereLight('#fff', '#d8c4ba', 2), i); const c = new T.PerspectiveCamera(20, 220 / 240, .1, 20); c.position.set(0, 1.25, 3.55); c.lookAt(0, .7, 0); ikinci = { r, s, c }; }
  const f = MO.karakter(k); f.rotation.y = -.22; f.ic.rotation.x = 0; ikinci.s.add(f); ikinci.r.render(ikinci.s, ikinci.c); ikinci.s.remove(f); f.traverse(o => o.geometry && o.geometry.dispose());
  return portreler[anh] = ikinci.r.domElement.toDataURL();
}

/* ---------- tahta ---------- */
const kx = c => h.sutun(c) - (v.n - 1) / 2, kz = c => h.satir(c) - (v.n - 1) / 2;
const adKare = c => String.fromCharCode(65 + h.sutun(c)) + (h.satir(c) + 1);
const tepsiX = p => p - (v.n - 1) / 2, tepsiZ = () => v.n / 2 + 1;
const zeminY = c => (MO.YUKSEK[h.esya[c]] || 0) + .06;

function zeminDoku() {
  const n = v.n, B = Math.min(190, Math.floor(1900 / n));
  return doku(n * B, n * B, (c, W) => {
    for (let k = 0; k < n * n; k++) {
      const o = v.odalar[h.oda[k]], x = h.sutun(k) * B, y = h.satir(k) * B; tohum = k * 97 + 11;
      c.save(); c.beginPath(); c.rect(x, y, B, B); c.clip(); c.fillStyle = o.renk; c.fillRect(x, y, B, B);
      const koyult = a => c.fillStyle = `rgba(40,15,20,${a})`, ac = a => c.fillStyle = `rgba(255,250,240,${a})`;
      if (o.zemin === 'parke' || o.zemin === 'guverte') { const s = o.zemin === 'parke' ? 5 : 4; for (let i = 0; i < s; i++) { rs() < .5 ? koyult(rs() * .1) : ac(rs() * .14); c.fillRect(x, y + i * B / s, B, B / s); koyult(.22); c.fillRect(x, y + i * B / s, B, 2); c.fillRect(x + ((i * 53 + k * 31) % 100) / 100 * B, y + i * B / s, 2, B / s); } }
      if (o.zemin === 'karo') for (let i = 0; i < 9; i++) { (i % 2) ? ac(.42) : ac(.1); c.fillRect(x + (i % 3) * B / 3 + 1, y + Math.floor(i / 3) * B / 3 + 1, B / 3 - 2, B / 3 - 2); }
      if (o.zemin === 'mermer') { ac((h.sutun(k) + h.satir(k)) % 2 ? .38 : .1); c.fillRect(x, y, B, B); c.strokeStyle = 'rgba(120,80,80,.16)'; c.lineWidth = 2; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x + rs() * B, y); c.bezierCurveTo(x + rs() * B, y + B * .3, x + rs() * B, y + B * .6, x + rs() * B, y + B); c.stroke(); } }
      if (o.zemin === 'cim') for (let i = 0; i < 90; i++) { c.strokeStyle = rs() < .5 ? 'rgba(30,70,20,.3)' : 'rgba(240,255,190,.35)'; c.lineWidth = 2; const a = x + rs() * B, b = y + rs() * B; c.beginPath(); c.moveTo(a, b); c.lineTo(a + rs() * 6 - 3, b - 8 - rs() * 8); c.stroke(); }
      if (o.zemin === 'kar') for (let i = 0; i < 26; i++) { c.fillStyle = rs() < .5 ? 'rgba(255,255,255,.75)' : 'rgba(120,150,180,.13)'; c.beginPath(); c.ellipse(x + rs() * B, y + rs() * B, 5 + rs() * 24, 3 + rs() * 9, 0, 0, 7); c.fill(); }
      if (o.zemin === 'hali') { c.strokeStyle = 'rgba(255,245,225,.17)'; c.lineWidth = 2; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const a = x + (i + .5) * B / 4, b = y + (j + .5) * B / 4, r = B / 11; c.beginPath(); c.moveTo(a, b - r); c.lineTo(a + r, b); c.lineTo(a, b + r); c.lineTo(a - r, b); c.closePath(); c.stroke(); } }
      if (o.zemin === 'tas') for (let i = 0; i < 4; i++) { rs() < .5 ? ac(.05 + rs() * .16) : koyult(.03 + rs() * .1); const b = Math.floor(i / 2); c.fillRect(x + (i % 2) * B / 2 + 2, y + b * B / 2 + 2, B / 2 - 4, B / 2 - 4); }
      c.restore(); c.strokeStyle = 'rgba(35,15,22,.34)'; c.lineWidth = 2.5; c.strokeRect(x, y, B, B);
    }
    // oda adları: odanın en boş satır parçasına yazılır
    c.textBaseline = 'middle'; c.textAlign = 'center';
    for (const o of h.odalar) {
      let en = null; const ad = v.odalar[o].ad, puan = k => ({ '.': 3, h: 1 })[h.esya[k]] ?? (M.ESYA[h.esya[k]].ust ? -3 : -8);
      for (let r = 0; r < n; r++) for (let s = 0; s < n; s++) { let q = 0, p; for (let b = 1; b <= 3 && s + b <= n; b++) { const k = r * n + s + b - 1; if (h.oda[k] !== o) break; q += puan(k) + (k + n < n * n && !'.h'.includes(h.esya[k + n]) ? -2.5 : 0); p = q / b + b * .45; if (!en || p > en.p) en = { p, r, s, b }; } }
      const sat = en.b === 1 && ad.includes(' ') ? [ad.slice(0, ad.lastIndexOf(' ')), ad.slice(ad.lastIndexOf(' ') + 1)] : [ad];
      let p = B * .25; c.font = `800 ${p}px Alegreya, sans-serif`; let g = Math.max(...sat.map(x => c.measureText(x).width)); const sig = en.b * B * .86; if (g > sig) { p *= sig / g; g = sig; c.font = `800 ${p}px Alegreya, sans-serif`; }
      const X = (en.s + en.b / 2) * B, Y = (en.r + .5) * B, H2 = p * 1.12 * sat.length; c.fillStyle = 'rgba(255,250,242,.8)'; c.beginPath(); c.roundRect(X - g / 2 - 8, Y - H2 / 2 - 2, g + 16, H2 + 4, 7); c.fill(); c.fillStyle = '#241a1f'; sat.forEach((x, i) => c.fillText(x, X, Y + (i - (sat.length - 1) / 2) * p * 1.08 + p * .05));
    }
  });
}

function tahtaKur() {
  if (tahta) { bosalt(tahtaG); }
  const n = v.n; tahta = { esyalar: [], tas: [], carpi: new Map(), toz: [] };
  // sayfaya basılı kenar yazıları
  const P = 100, kd = doku((n + 1.4) * P, (n + 2) * P, (c, W, H) => { c.clearRect(0, 0, W, H); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 34px Alegreya, sans-serif'; c.fillStyle = '#241a1f'; for (let i = 0; i < n; i++) { c.fillText(String.fromCharCode(65 + i), (i + 1.2) * P, 30); c.fillText(i + 1, 36, (i + 1.5) * P); } c.save(); c.translate(36, 34); c.fillStyle = '#c8202f'; c.beginPath(); c.moveTo(0, -32); c.lineTo(12, 2); c.lineTo(-12, 2); c.fill(); c.font = '800 28px Alegreya, sans-serif'; c.fillText(Dil.en ? 'N' : 'K', 0, 20); c.restore(); });
  const duzlem = (w, d2, map, y, op = {}) => { const m = new T.Mesh(new T.PlaneGeometry(w, d2), new T.MeshBasicMaterial(Object.assign({ map, transparent: true, depthWrite: false }, op))); m.rotation.x = -PI / 2; m.position.y = y; return m; };
  const kenarY = duzlem(n + 1.4, n + 2, kd, .012); tahtaG.add(kenarY);
  // zemin levhası
  const yan = sm({ color: '#5a3140' }); const lev = ag(new T.BoxGeometry(n, .06, n), [yan, yan, sm({ map: zeminDoku(), roughness: .8 }), yan, yan, yan], 0, .03, 0); tahtaG.add(lev);
  const cer = ag(new T.BoxGeometry(n + .2, .035, n + .2), yan, 0, .018, 0); tahtaG.add(cer);
  // duvarlar, pencereler, kapılar
  const dv = new MO.Yigin(), DH = .36, D = .09, pen = new Set((v.pencere || []).map(p => p.join())), cam = [];
  const kilitK = h.kilit, kapi = new Set(), gor = new Set();
  const kati = c => h.esya[c] !== '.' && !M.ESYA[h.esya[c]].ust;
  for (let c = 0; c < n * n; c++) for (const [e, tip] of [[c + 1, 'd'], [c + n, 'g']]) { if ((tip === 'd' && h.sutun(c) === n - 1) || e >= n * n) continue; const a = h.oda[c], b = h.oda[e], k = [a, b].sort().join(); if (a !== b && !gor.has(k) && !kati(c) && !kati(e)) { gor.add(k); kapi.add(c + tip); } }
  const parca = (x, z, yatay, tur) => {
    const L = 1 + D, K2 = (w, hh, ofs, y, r = '#f1e6da', kal = D) => yatay ? dv.ekle(MO.kutu(w, hh, kal), r, [x + ofs, y, z]) : dv.ekle(MO.kutu(kal, hh, w), r, [x, y, z + ofs]);
    if (tur === 'kilit') { K2(L, DH, 0, .06 + DH / 2, '#6d4126', D * .8); for (const s of [-1, 1]) K2(.06, DH + .06, s * .4, .06 + DH / 2, '#8a4b38', D + .04); for (const y of [.14, .34]) K2(.7, .035, 0, y, '#2b2f36', D + .03); K2(.2, .19, 0, .27, '#e3b04b', D + .13); K2(.05, .07, 0, .27, '#22191c', D + .15); for (const s of [-1, 1]) K2(.03, .12, s * .06, .41, '#c9ced2', .05); K2(.15, .03, 0, .47, '#c9ced2', .05); return; }
    if (tur === 'kapi') { for (const s of [-1, 1]) { K2(.24, DH, s * .42, .06 + DH / 2); K2(.05, DH + .06, s * .29, .06 + DH / 2, '#8a4b38', D + .04); } K2(.54, .012, 0, .068, '#8a4b38', D + .02); return; }
    if (tur === 'pencere') { K2(L, .1, 0, .11); for (const s of [-1, 1]) K2(.2, DH + .1, s * .44, .06 + DH / 2 + .05); K2(.72, .06, 0, DH + .13, '#ffffff', D + .05); K2(.72, .04, 0, .17, '#ffffff', D + .07); K2(.035, .24, 0, .29, '#ffffff', D * .6); cam.push([x, z, yatay]); return; }
    K2(L, DH, 0, .06 + DH / 2); K2(L, .025, 0, .06 + DH, '#c9a79a', D + .02);
  };
  for (let r = 0; r < n; r++) for (let s = 0; s < n; s++) {
    const c = r * n + s, x = kx(c), z = kz(c), t = y => pen.has([r, s, y].join()) ? 'pencere' : '';
    if (!r) parca(x, z - .5, true, t('k')); if (!s) parca(x - .5, z, false, t('b'));
    if (r === n - 1) parca(x, z + .5, true, t('g')); else if (h.oda[c] !== h.oda[c + n]) parca(x, z + .5, true, kapi.has(c + 'g') ? (kilitK && [h.oda[c], h.oda[c + n]].includes(kilitK) ? 'kilit' : 'kapi') : '');
    if (s === n - 1) parca(x + .5, z, false, t('d')); else if (h.oda[c] !== h.oda[c + 1]) parca(x + .5, z, false, kapi.has(c + 'd') ? (kilitK && [h.oda[c], h.oda[c + 1]].includes(kilitK) ? 'kilit' : 'kapi') : '');
  }
  const dg = new T.Group(); dg.add(dv.ag());
  for (const [x, z, y] of cam) { const m = new T.Mesh(new T.BoxGeometry(y ? .68 : .03, .26, y ? .03 : .68), new T.MeshStandardMaterial({ color: '#7fd0e0', transparent: true, opacity: .55, roughness: .1, emissive: '#2a8fb0', emissiveIntensity: .4 })); m.position.set(x, .3, z); dg.add(m); const i = new T.Mesh(new T.PlaneGeometry(.62, .8), new T.MeshBasicMaterial({ color: '#e8fbff', transparent: true, opacity: .3, depthWrite: false })); i.rotation.x = -PI / 2; const ix = y ? 0 : x < 0 ? 1 : -1, iz = y ? z < 0 ? 1 : -1 : 0; if (ix) i.rotation.z = PI / 2; i.position.set(x + ix * .45, .066, z + iz * .45); dg.add(i); }
  tahtaG.add(dg); tahta.duvar = dg;
  // eşyalar
  const HR = { S: '#4a5f9a', K: '#b0413e' };
  for (let c = 0; c < n * n; c++) {
    const e = h.esya[c]; if (e === '.') continue; let g;
    if (e === 'h') { const y = new MO.Yigin(), zr = new T.Color(v.odalar[h.oda[c]].renk), R = zr.g < zr.r * .62 ? '#2f7f86' : '#c4574a', k = [c - 1, c + 1, c - n, c + n].map((q, i) => h.komsu(c).includes(q) && h.esya[q] === 'h' && h.oda[q] === h.oda[c]); const x0 = k[0] ? -.5 : -.42, x1 = k[1] ? .5 : .42, z0 = k[2] ? -.5 : -.38, z1 = k[3] ? .5 : .38, cz = (z0 + z1) / 2, cx = (x0 + x1) / 2, B = (w, d2, cc, x, z, yy) => y.ekle(new T.BoxGeometry(w, .02, d2), cc, [x, yy, z]); B(x1 - x0, z1 - z0, R, cx, cz, .012); if (!k[2]) B(x1 - x0, .05, '#f4dfb8', cx, z0 + .08, .016); if (!k[3]) B(x1 - x0, .05, '#f4dfb8', cx, z1 - .08, .016); if (!k[0]) { B(.05, z1 - z0 - .11, '#f4dfb8', x0 + .09, cz, .016); for (let i = 0; i < 9; i++) B(.05, .02, '#f4dfb8', x0 - .02, z0 + .04 + i * (z1 - z0 - .08) / 8, .008); } if (!k[1]) { B(.05, z1 - z0 - .11, '#f4dfb8', x1 - .09, cz, .016); for (let i = 0; i < 9; i++) B(.05, .02, '#f4dfb8', x1 + .02, z0 + .04 + i * (z1 - z0 - .08) / 8, .008); } y.ekle(MO.sil(.15, .15, .02, 4), '#f4dfb8', [0, .017, 0]); y.ekle(MO.sil(.09, .09, .02, 4), R, [0, .02, 0]); g = new T.Group(); g.add(y.ag()); }
    else g = MO.esya(e, e === 'y' ? (v.odalar[h.oda[c]].renk) : e === 'k' ? (v.odalar[h.oda[c]].renk === '#96303a' ? '#d8505c' : h.oda[c] === 'S' ? '#c4313f' : 0) : 0);
    g.position.set(kx(c), .06, kz(c)); g.userData.c = c; tahtaG.add(g); if (karanlikMi(c)) { g.visible = false; (tahta.gizliE ||= []).push(g); } else tahta.esyalar.push(g);
  }
  if (karanlikMi()) { tahta.ortu = ortuYap(); tahtaG.add(tahta.ortu); tahta.esyalar.push(tahta.ortu); }
  // işaret katmanı (adaylar + otomatik kapanan kareler)
  tahta.isaretC = document.createElement('canvas'); tahta.isaretC.width = tahta.isaretC.height = n * 128; tahta.isaretT = new T.CanvasTexture(tahta.isaretC); tahta.isaretT.colorSpace = T.SRGBColorSpace; tahta.isaretT.anisotropy = 8;
  tahta.isaret = duzlem(n, n, tahta.isaretT, .1, { depthTest: false }); tahta.isaret.renderOrder = 3; tahtaG.add(tahta.isaret);
  // imleç ve satır/sütun şeritleri
  const serit = (w, d2, renk, o) => { const m = duzlem(w, d2, null, .075, { color: renk, opacity: o }); m.visible = false; tahtaG.add(m); return m; };
  tahta.sx = serit(n, 1, '#fff3b0', .3); tahta.sz = serit(1, n, '#fff3b0', .3); tahta.im = serit(.96, .96, '#ffffff', .55);
  // taş rafı
  const rd = doku(n * 128 + 40, 200, (c, W, H) => { c.fillStyle = '#6d3a45'; c.fillRect(0, 0, W, H); for (let i = 0; i < 60; i++) { c.strokeStyle = `rgba(${i % 2 ? '30,8,14' : '190,130,120'},.13)`; c.lineWidth = 2; const y = rs() * H; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y + rs() * 10 - 5); c.stroke(); } v.kisiler.forEach((k, i) => { const x = 20 + (i + .5) * 128; c.fillStyle = '#0005'; c.beginPath(); c.ellipse(x, 86, 50, 46, 0, 0, 7); c.fill(); c.fillStyle = i === n - 1 ? '#c8202f' : '#f3f0ea'; c.beginPath(); c.roundRect(x - 60, 148, 120, 42, 6); c.fill(); c.fillStyle = i === n - 1 ? '#fff' : '#241a1f'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 34px Alegreya, sans-serif'; c.fillText(k.ad, x, 170, 112); }); });
  const rw = n + .32, raf = ag(new T.BoxGeometry(rw, .08, 1.5), [yan, yan, sm({ map: rd, roughness: .6 }), yan, yan, yan], 0, .04, tepsiZ() + .12); tahtaG.add(raf); tahta.raf = raf; tahta.taban = [lev, cer, raf]; tahta.kenarY = kenarY;
  // taşlar
  v.kisiler.forEach((k, p) => {
    const f = MO.karakter(k); f.userData = { p, faz: p * 1.7, jest: 3 + p * 1.3 };
    const et = doku(96, 96, (c) => { c.fillStyle = p === n - 1 ? '#c8202f' : '#f3f0ea'; c.beginPath(); c.arc(48, 48, 44, 0, 7); c.fill(); c.lineWidth = 6; c.strokeStyle = k.renk; c.stroke(); c.fillStyle = p === n - 1 ? '#fff' : '#241a1f'; c.font = '800 58px Alegreya, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(k.ad[0], 48, 52); });
    const m = new T.Mesh(new T.PlaneGeometry(.27, .27), new T.MeshBasicMaterial({ map: et, transparent: true })); m.rotation.x = -.75; m.position.set(.24, .13, .27); f.add(m); f.harf = m;
    const s = konum(p); f.position.set(...s); tahtaG.add(f); tahta.tas.push(f);
  });
  for (const c of d.carpi) carpiKoy(c, false);
  if (d.bitti) { const k = MO.kafes(), kb = tahta.tas[n - 1].ic; k.position.set(...konum(katil())); tahtaG.add(k); tahta.kafes = k; tahta.esyalar.push(k); kb.rotation.x = -1.45; kb.position.set(0, .16, .25); }
  isaretCiz(); parcaKoy();
}
// ışığı yanmayan oda: eşyaları görünmez, taş konamaz
const karanlikMi = c => { const k = v.kural && v.kural.karanlik; return !!k && !d.isik && !d.bitti && (c === undefined || h.oda[c] === k); };
function ortuYap() {
  const n = v.n, G = new T.Group(), y = new MO.Yigin(), k = v.kural.karanlik, ic = []; for (let c = 0; c < n * n; c++) if (h.oda[c] === k) { ic.push(c); y.ekle(MO.kutu(1.002, .36, 1.002), '#120d18', [kx(c), .24, kz(c)]); } G.add(y.ag(true));
  let en = null; for (const c of ic) for (let b = 1; b <= 3 && h.sutun(c) + b <= n && h.oda[c + b - 1] === k; b++) if (!en || b > en.b || b === en.b && Math.abs(h.satir(c) - en.m) < Math.abs(h.satir(en.c) - en.m)) en = { c, b, m: ic.reduce((a, x) => a + h.satir(x), 0) / ic.length };
  const m = new T.Mesh(new T.PlaneGeometry(en.b, 1), new T.MeshBasicMaterial({ map: doku(en.b * 160, 160, (c, W, H) => { c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(W / 2, 46, 25, 0, 7); c.fill(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(W / 2 + 12, 38, 23, 0, 7); c.fill(); c.globalCompositeOperation = 'source-over'; c.textAlign = 'center'; c.textBaseline = 'middle'; const ad = v.odalar[k].ad; let p = 36; c.font = `800 ${p}px Alegreya, sans-serif`; const g = c.measureText(ad).width; if (g > W * .92) p *= W * .92 / g; c.font = `800 ${p}px Alegreya, sans-serif`; c.fillStyle = '#f3e6cf'; c.fillText(ad, W / 2, 104); }), transparent: true, depthWrite: false })); m.rotation.x = -PI / 2; m.position.set(kx(en.c) + (en.b - 1) / 2, .425, kz(en.c)); G.add(m); return G;
}
function isikDene() { // yeterince taş doğru yerdeyse ışıklar gelir
  if (!karanlikMi()) return false; const y = cozum(); if (Object.entries(d.yer).filter(([p, c]) => y[p] === c).length < v.kural.esik) return false; isikYak(); kaydet(); return true;
}
function isikYak() {
  if (!tahta.ortu) { d.isik = true; return; } d.isik = true; const o = tahta.ortu, gz = tahta.gizliE || []; tahta.ortu = null; tahta.esyalar = tahta.esyalar.filter(x => x !== o).concat(gz); tahta.gizliE = null; setTimeout(() => Ses.isik(), 300);
  oynat(700, t => { o.visible = t < .15 || t > .3 && t < .45 || t > .6 && t < .7; }, E.duz, 300).then(() => { bosalt(o); o.removeFromParent(); }); gz.forEach((g, i) => oynat(560, t => { g.visible = true; g.scale.y = Math.max(.001, t); }, E.yay, 760 + i * 45));
}
const konum = p => d.yer[p] !== undefined ? [kx(d.yer[p]), zeminY(d.yer[p]), kz(d.yer[p])] : [tepsiX(p), .08, tepsiZ()];

function isaretCiz() {
  const n = v.n, c = tahta.isaretC.getContext('2d'), B = 128; c.clearRect(0, 0, n * B, n * B);
  if (kayit.oto) {
    const R = new Set(), S = new Set(), dolu = new Set(Object.values(d.yer)); dolu.forEach(k => { R.add(h.satir(k)); S.add(h.sutun(k)); }); c.strokeStyle = 'rgba(36,26,31,.5)'; c.lineWidth = 7; c.lineCap = 'round';
    for (const k of h.acik) if (!karanlikMi(k) && !dolu.has(k) && !d.carpi.includes(k) && (R.has(h.satir(k)) || S.has(h.sutun(k)))) { const x = h.sutun(k) * B + 64, y = h.satir(k) * B + 64; c.beginPath(); c.moveTo(x - 17, y - 17); c.lineTo(x + 17, y + 17); c.moveTo(x + 17, y - 17); c.lineTo(x - 17, y + 17); c.stroke(); }
  }
  c.textAlign = 'center'; c.textBaseline = 'middle';
  for (const [k, l] of Object.entries(d.aday)) { if (Object.values(d.yer).includes(+k)) continue; l.forEach((p, i) => { const s = Math.min(3, Math.ceil(Math.sqrt(l.length))), g = s < 2 ? 0 : 40, x = h.sutun(k) * B + 64 + ((i % s) - (s - 1) / 2) * g, y = h.satir(k) * B + 64 + (Math.floor(i / s) - (Math.ceil(l.length / s) - 1) / 2) * 40; c.fillStyle = '#fffdf8'; c.beginPath(); c.arc(x, y, 19, 0, 7); c.fill(); c.lineWidth = 4; c.strokeStyle = v.kisiler[p].renk; c.stroke(); c.fillStyle = '#241a1f'; c.font = '800 27px Alegreya, sans-serif'; c.fillText(v.kisiler[p].ad[0], x, y + 2); }); }
  tahta.isaretT.needsUpdate = true;
}
function carpiKoy(c, canli = true) {
  const g = MO.carpi(); g.position.set(kx(c), M.ESYA[h.esya[c]] ? zeminY(c) - .02 : .04, kz(c)); g.scale.setScalar(.82); tahtaG.add(g); tahta.carpi.set(c, g);
  if (canli) g.kol.forEach((k, i) => { k.scale.x = .001; oynat(170, t => { k.scale.x = Math.max(.001, t); k.position.y = .06 + i * .012 + (1 - t) * .5; }, E.cik, i * 120); });
}
function carpiSil(c) { const g = tahta.carpi.get(c); if (!g) return; tahta.carpi.delete(c); oynat(200, t => { g.scale.setScalar(Math.max(.001, .82 * (1 - t))); g.rotation.y = t * 2; }).then(() => { g.removeFromParent(); g.traverse(o => o.geometry && o.geometry.dispose()); }); }

/* ---------- komplo parçası: çözülen vakanın haritasında parlayan nesne ---------- */
const parcaBilgi = () => { const x = Komplo.PARCA.find(q => q.vaka === v.id); return x && durumu(d) === 'cozuldu' && !kayit.parca[v.id] ? x : null; };
function parcaKoy() {
  if (tahta.parca) { tahta.parca.removeFromParent(); tahta.parca = null; } if (!parcaBilgi()) return; const y = cozum(), bos = h.acik.filter(c => h.esya[c] === '.' && !y.includes(c)), c = bos[Math.floor(bos.length * .62)], g = new T.Group(), k = new MO.Yigin();
  k.ekle(MO.kutu(.34, .03, .23), '#fbf3df', [0, 0, 0]); k.ekle(MO.sil(.055, .055, .03, 18), '#c8202f', [0, .02, .01]); k.ekle(MO.kutu(.02, .032, .23), '#e2d5b4', [-.1, .001, 0]); g.add(k.ag()); g.c = c; const hl = new T.Mesh(new T.CircleGeometry(.42, 32), new T.MeshBasicMaterial({ color: '#ffd23f', transparent: true, opacity: .4, depthWrite: false })); hl.rotation.x = -PI / 2; hl.position.y = -.12; g.add(hl); g.hl = hl; g.position.set(kx(c), .22, kz(c)); tahtaG.add(g); tahta.parca = g;
}
function parcaAl() {
  const x = parcaBilgi(), g = tahta.parca; if (!x || !g) return; tahta.parca = null; kayit.parca[v.id] = 1; kaydet(); Ses.parca(); oynat(700, t => { g.position.y = .22 + t * 1.6; g.rotation.y = t * 7; g.scale.setScalar(1 + t * .5 - Math.max(0, t - .7) * 4.9); }, E.duz).then(() => { g.removeFromParent(); });
  const n = parcaSay(), son = n < 5 ? `Büyük dosyada ${n} parça oldu. Kalanlar öteki bölümlerde.` : gizliAcik() ? 'Beş parça tamam. Gizli dosya açıldı!' : 'Beş parça tamam. Gizli dosya, 50. vaka da çözülünce açılacak.';
  setTimeout(() => sor(`<h2 id="soruBaslik">${x.ad}</h2><p>${x.metin}</p><p><b>${son}</b></p>${gizliAcik() ? '<button type="button" class="kir" data-c="gizli">Gizli dosyayı aç</button>' : ''}<button type="button" class="pet" data-c="dosya">Büyük dosyaya bak</button><button type="button" data-c="don">Kapat</button>`), AZ ? 0 : 650);
}

// pop-up kitap: her şey sayfadan yükselir ya da içine katlanır
async function kabart(ac, taslar = true) {
  tahtaG.visible = true; const it = [tahta.duvar, ...tahta.esyalar, ...(taslar ? tahta.tas : [])], w = [];
  const y = (o, k) => { o.scale.y = Math.max(.001, k); o.visible = k > .003; };
  if (ac) it.forEach(o => y(o, 0)); if (tahta.parca) tahta.parca.visible = ac; if (!ac) Atmosfer.sil(); else if (kayit.hava) Atmosfer.kur(tahtaG, v, h); tahta.carpi.forEach(g => g.visible = ac); tahta.isaret.visible = ac;
  it.forEach((o, i) => w.push(oynat(ac ? 620 : 260, t => y(o, ac ? t : 1 - t), ac ? E.yay : E.dus, ac ? (i ? 180 + (o.position.x + v.n / 2) * 55 + (o.userData.p !== undefined ? 420 : 0) : 0) : i * 5)));
  if (ac && taslar) tahta.tas.forEach((_, p) => setTimeout(() => Ses.sec(), AZ ? 0 : 700 + p * 60));
  await Promise.all(w); if (!ac) tahtaG.visible = false;
}
async function yaprakCevir(ileri = true) {
  Ses.sayfa(); yaprak.visible = true; const a = yaprak.geometry.attributes.position, X = yaprak.userData.x, w = yer.w, sw = yer.dar ? yer.w : yer.solW;
  await oynat(850, t => { const f = ileri ? t : 1 - t, aci = PI * f, bk = Math.sin(PI * f) * .9; for (let i = 0; i < a.count; i++) { const s = X[i * 3] / w, L = w + (sw - w) * f, q = aci - bk * (s - .35) * (ileri ? 1 : -1); a.setXYZ(i, Math.cos(q) * s * L, Math.max(2, Math.sin(q) * s * L + 2), X[i * 3 + 2]); } a.needsUpdate = true; yaprak.geometry.computeVertexNormals(); }, E.ara);
  yaprak.visible = false;
}

/* ---------- taş hareketleri ---------- */
function tozCikar(x, y, z) { for (let i = 0; i < 9; i++) { const m = new T.Mesh(tozG, new T.MeshBasicMaterial({ color: '#fff6e8', transparent: true })); const a = i * .7, r = .5 + Math.random() * .2; tahtaG.add(m); oynat(420, t => { m.position.set(x + Math.cos(a) * r * t, y + .05 + Math.sin(t * PI) * .12, z + Math.sin(a) * r * t); m.scale.setScalar(1 - t * .6); m.material.opacity = .9 * (1 - t); }).then(() => { m.removeFromParent(); m.material.dispose(); }); } }
const tozG = new T.SphereGeometry(.06, 8, 6);
function tasGit(p, sicrama = .9) {
  const f = tahta.tas[p], a = f.position.clone(), b = new T.Vector3(...konum(p)), uz = a.distanceTo(b), don = d.yer[p] !== undefined && uz > .6 ? PI * 2 : 0; f.userData.ucus = true;
  return oynat(260 + Math.min(260, uz * 60), t => { f.position.lerpVectors(a, b, t); f.position.y += Math.sin(t * PI) * Math.min(sicrama, .25 + uz * .3); f.ic.rotation.y = don * t; }, E.ara, 0, 'tas' + p).then(() => {
    if (f.position.distanceTo(b) > .05) return; f.userData.ucus = false; f.ic.rotation.y = 0;
    if (d.yer[p] !== undefined) { Ses.koy(); tozCikar(b.x, b.y, b.z); }
    oynat(330, t => { const e = Math.sin(t * PI * 2.5) * (1 - t) * .2; f.scale.set(1 + e, 1 - e, 1 + e); }, E.duz, 0, 'ez' + p);
  });
}
const salla = p => { const f = tahta.tas[p]; oynat(520, t => { f.ic.rotation.z = Math.sin(t * PI * 6) * .22 * (1 - t); }, E.duz, 0, 'sal' + p); };

/* ---------- oyun durumu ---------- */
let secili = null, arac = 'yerlestir', gecmis = [], gelecek = [], mesgul = true, imlec = null, sekme = 'ifade';
const kopya = () => JSON.stringify({ yer: d.yer, carpi: d.carpi, aday: d.aday });
const kaydaGir = () => { gecmis.push(kopya()); if (gecmis.length > 200) gecmis.shift(); gelecek = []; };
function geriYukle(s) {
  const y = JSON.parse(s), eski = d.yer; Object.assign(d, y);
  v.kisiler.forEach((_, p) => { if (eski[p] !== d.yer[p]) tasGit(p); });
  for (const c of [...tahta.carpi.keys()]) if (!d.carpi.includes(c)) carpiSil(c);
  for (const c of d.carpi) if (!tahta.carpi.has(c)) carpiKoy(c); degisti();
}
const degisti = () => { isaretCiz(); kaydet(); kartlar(); arayuz(); };
let dz; const de = (m, tip = '') => { const e = $('#durum'); e.textContent = m; e.className = tip; clearTimeout(dz); if (tip) dz = setTimeout(() => { e.className = ''; bilgi(); }, 5200); };
const genisMi = () => document.body.classList.contains('genis') && !!$('#genD').offsetParent && !ders; // defter kapalı, harita büyük
function bilgi(c) {
  if ($('#durum').className) return; const e = $('#durum');
  if (arac === 'sucla') return e.textContent = yalanciAra() ? 'Önce kim yalan söyledi? Haritadaki taşına dokun.' : 'Katil kim? Haritadaki taşına dokun.';
  if (c != null && karanlikMi(c)) return e.textContent = `${adKare(c)}, ${v.odalar[h.oda[c]].ad} (karanlık, içi görünmüyor)`;
  if (c != null) { const x = h.esya[c]; e.textContent = `${adKare(c)}, ${v.odalar[h.oda[c]].ad}` + (x !== '.' ? `, ${M.ESYA[x].ad}${M.ESYA[x].ust ? '' : ' (üzerinde durulamaz)'}` : '') + (h.pencere.has(c) ? ', pencere önü' : ''); return; }
  e.textContent = d.bitti ? (tahta && tahta.parca ? 'Vaka çözüldü. Haritada bir şey parlıyor, dokun.' : d.devir === 'sonuc' ? 'Bu dava devredildi, sonucu açıklandı.' : 'Bu vaka çözüldü.') : arac === 'carpi' ? 'Kimsenin gelemeyeceği karelere dokun ya da sürükle.' : secili != null ? (arac === 'aday' ? v.kisiler[secili].ad + ' nerede olabilir? Kareleri işaretle.' : genisMi() && secili < v.n - 1 ? v.kisiler[secili].ad + ': ' + v.ipucu[secili].map(i => M.cumle(v, i)).join(' ') : v.kisiler[secili].ad + ' için bir kareye dokun.') : !ders && u < 27 && $('#genD').offsetParent && !genisMi() ? 'Haritayı aşağıdaki okla büyütebilirsin.' : 'Bir taş seç ya da haritaya sürükle.';
}
function sec(p) {
  if (secili === p) p = null; secili = p; if (arac === 'carpi' && p != null) arac = 'yerlestir';
  if (p != null) { Ses.sec(); const f = tahta.tas[p]; if (!f.userData.ucus) oynat(330, t => { f.position.y = konum(p)[1] + Math.sin(t * PI) * .35; }, E.duz, 0, 'tas' + p); }
  kartlar(); arayuz(); bilgi();
}
const kisiKarede = c => { const e = Object.entries(d.yer).find(([, k]) => k === c); return e ? +e[0] : null; };
const yalanciAra = () => v.kural && v.kural.yalanci != null && !d.yalanciB && !d.bitti;
function yerlestir(p, c) {
  if (ders && !dersYer(p, c)) { Ses.yanlis(); tasGit(p, .3); return false; }
  if (karanlikMi(c)) { de(`${v.odalar[h.oda[c]].ad} karanlık. Işıklar ${v.kural.esik} kişi doğru yere konunca gelecek.`, 'kotu'); Ses.yanlis(); tasGit(p, .3); return false; }
  if (!h.acikSet.has(c)) { const e = M.ESYA[h.esya[c]].ad; de(`Orada ${e} var, üzerinde durulamaz.`, 'kotu'); Ses.yanlis(); tasGit(p, .3); return false; }
  if (d.yer[p] === c) { tasGit(p, .3); return true; }
  kaydaGir(); const q = kisiKarede(c); if (q != null) { delete d.yer[q]; tasGit(q); }
  d.yer[p] = c; if (d.carpi.includes(c)) { d.carpi = d.carpi.filter(k => k !== c); carpiSil(c); }
  tasGit(p); secili = null; degisti();
  const cak = Object.entries(d.yer).find(([r, k]) => +r !== p && (h.satir(k) === h.satir(c) || h.sutun(k) === h.sutun(c)));
  if (isikDene()) de(`Işıklar geldi! ${v.odalar[v.kural.karanlik].ad} artık görünüyor.`, 'iyi');
  else if (cak) { const r = +cak[0]; de(`${v.kisiler[r].ad} zaten bu ${h.satir(cak[1]) === h.satir(c) ? 'satırda' : 'sütunda'}.`, 'kotu'); setTimeout(() => { salla(r); salla(p); }, 420); }
  else if (Object.keys(d.yer).length === v.n) de('Herkes yerinde. Katili suçlayabilirsin.', 'iyi'); else bilgi();
  return true;
}
function kaldir(p) { if (ders || d.yer[p] === undefined) return tasGit(p, .2); kaydaGir(); delete d.yer[p]; Ses.geri(); tasGit(p); degisti(); }
function carpiDegis(c, koy) {
  if (ders && (!koy || c !== dersA().carpi)) return;
  if (karanlikMi(c)) { if (bas && !bas.uyari) { bas.uyari = 1; de('Karanlık odanın içini henüz göremiyorsun.', 'kotu'); } return; } if (!h.acikSet.has(c) || kisiKarede(c) != null) return; const var1 = d.carpi.includes(c); if (var1 === koy) return;
  if (koy) { d.carpi.push(c); carpiKoy(c); Ses.carpi(); } else { d.carpi = d.carpi.filter(k => k !== c); carpiSil(c); Ses.sil(); } isaretCiz(); kaydet(); arayuz();
}
function adayDegis(c) {
  if (secili == null) return de('Önce işaretleyeceğin kişiyi seç.', 'kotu'); if (karanlikMi(c)) return de('Karanlık odanın içini henüz göremiyorsun.', 'kotu'); if (!h.acikSet.has(c) || kisiKarede(c) != null) return;
  kaydaGir(); const l = d.aday[c] || []; d.aday[c] = l.includes(secili) ? l.filter(p => p !== secili) : [...l, secili].sort((a, b) => a - b); if (!d.aday[c].length) delete d.aday[c]; Ses.kalem(); degisti();
}
const cozum = () => v._c || (v._c = M.coz(v, M.gercek(v)).D.map(x => x[0]));
const katil = () => cozum().findIndex((c, p) => p < v.n - 1 && h.oda[c] === h.oda[cozum()[v.n - 1]]);

// Uygulamada her vakada birkaç ipucu bedava, sonrası isteyene kısa bir reklamla. Reklam yoksa, birlikte oynarken ve alıştırmada hep bedava (js/reklam.js).
function ipucuIste() {
  if (oda || ODA || OGREN) return ipucuVer(); if (Reklam.ipucuVar(d)) { Reklam.ipucuDus(d); return ipucuVer(); }
  Ses.sec(); sor(`<h2 id="soruBaslik">Bir ipucu daha?</h2><p>Bu vakadaki bedava ipuçların bitti. Kısa bir reklam izlersen ${Reklam.ODUL} ipucu daha açılır.</p><button type="button" class="pet" data-c="rkIzle">Reklamı izle, ${Reklam.ODUL} ipucu al</button><button type="button" data-c="don">Kendim çözeceğim</button>`);
}
async function reklamIpucu() {
  const dd = d, n = await Reklam.odul(dd, kayit.ses); if (d !== dd || !acik) return; if (n === 'odul' || n === 'yok') { if (n === 'odul') Reklam.ipucuDus(d); return ipucuVer(); } // açılamayan reklam oyuncunun suçu değil
  de('Reklam yarıda kaldı, ipucu açılmadı.', 'kotu');
}
const reklamAra = () => oda || ODA || OGREN ? false : Reklam.ara(Gunluk.ozet(kayit).top, kayit.ses);
function ipucuVer() {
  const y = cozum(), yan = Object.entries(d.yer).find(([p, c]) => y[p] !== c); d.ipucu++; Ses.ipucu();
  if (yan) { salla(+yan[0]); kaydet(); return de(`${v.kisiler[yan[0]].ad} yanlış karede. İfadeleri bir daha oku.`, 'kotu'); }
  const ters = d.carpi.find(c => y.includes(c)); if (ters !== undefined) { const g = tahta.carpi.get(ters); oynat(600, t => { g.position.y = .04 + Math.abs(Math.sin(t * PI * 3)) * .3; }, E.duz); return de(`${adKare(ters)} karesindeki çarpı seni yanıltıyor.`, 'kotu'); }
  if (yalanciAra()) { // özel vaka: önce yalancı daraltılır
    const L = v.kural.yalanci, a = d.yipucu = (d.yipucu || 0) + 1; kaydet(); if (a === 1) { let q = (L + 1 + d.ipucu % (v.n - 2)) % (v.n - 1); if (q === L) q = (q + 1) % (v.n - 1); const [x, y2] = [L, q].sort((m, n) => m - n); return de(`Yalan söyleyen ya ${v.kisiler[x].ad} ya da ${v.kisiler[y2].ad}. Sözünü tersine çevirip dene.`, 'iyi'); } if (a === 2) { salla(L); return de(`${v.kisiler[L].ad} yalan söylüyor. Söylediklerinin tersi doğru.`, 'iyi'); } }
  const kv = karanlikMi() ? v._k || (Object.defineProperty(v, '_k', { value: M.karart(v) }), v._k) : v, s = M.coz(kv, M.gercek(v), Object.fromEntries(Object.entries(d.yer).map(([p, c]) => [p, c])), true); if (s.tek === undefined) return de('Herkes doğru yerde. Şimdi katili suçla.', 'iyi');
  const p = s.tek, c = y[p], ad = v.kisiler[p].ad; if (karanlikMi(c)) return de(`${ad} karanlık odada. Önce ötekileri yerleştir, ışıklar gelsin.`, 'iyi');
  // üç adım: önce hangi ifade, sonra kalan kareler, en son yeri
  if (ipucuVer.son !== v.id + p) { ipucuVer.son = v.id + p; ipucuVer.adim = 0; } const adim = ipucuVer.adim++; if (secili !== p) sec(p); const kart = $(`.kisi[data-p="${p}"]`);
  if (!adim) { if (kart) { kart.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); kart.classList.add('parla'); setTimeout(() => kart.classList.remove('parla'), 3600); } return de(p === v.n - 1 ? 'Şimdi kurbanın yerini bul: odasında tam bir kişi daha olmalı.' : `Şimdi ${M.nin(ad)} sözüne bak: ${v.ipucu[p].map(i => M.cumle(v, i)).join(' ')}`, 'iyi'); }
  if (adim === 1) { const l = kalanlar(kv, p); l.forEach(yanip); return de(l.length < 2 ? `${ad} için uygun tek kare kaldı. Parlayan kareye bak.` : `${ad} ancak parlayan ${l.length} kareden birinde olabilir. Ötekilerin sözleriyle ele.`, 'iyi'); }
  ipucuVer.son = ''; yanip(c); return de(`${ad}: ${adKare(c)}. Neden orası olduğunu bulabildin mi?`, 'iyi');
}
function kalanlar(kv, p) { // p'nin sözüne ve haritadaki taşlara uyan boş kareler
  const g = M.gercek(v), hk = M.hazirla(kv), k = Object.values(d.yer), uyar = (i, c) => { if (!M.iliski(i)) return M.tekli(hk, i, c); const o = i[0] === '!' ? i[1][1] : i[1]; return d.yer[o] === undefined || M.ikili(hk, i, c, d.yer[o]); };
  return h.acik.filter(c => !karanlikMi(c) && k.every(q => h.satir(q) !== h.satir(c) && h.sutun(q) !== h.sutun(c)) && g[p].every(i => uyar(i, c)));
}
function yanip(c) { const m = tahta.im.clone(); m.material = tahta.im.material.clone(); m.material.color.set('#ffd23f'); m.visible = true; m.position.set(kx(c), .09, kz(c)); tahtaG.add(m); oynat(2400, t => { m.material.opacity = Math.abs(Math.sin(t * PI * 4)) * .9; }, E.duz).then(() => m.removeFromParent()); }
function kontrol() {
  const y = cozum(), k = Object.entries(d.yer); if (!k.length) return de('Haritada henüz kimse yok.', 'kotu');
  const yn = k.filter(([p, c]) => y[p] !== c); if (!yn.length) { Ses.ipucu(); return de(k.length === v.n ? 'Hepsi doğru. Katili suçla!' : 'Şimdiye kadar hepsi doğru.', 'iyi'); }
  Ses.yanlis(); yn.forEach(([p]) => salla(+p)); de(yn.length === 1 ? 'Bir kişi yanlış yerde.' : `${yn.length} kişi yanlış yerde.`, 'kotu');
}
function suclaBasla() {
  if (arac === 'sucla') { arac = 'yerlestir'; arayuz(); return bilgi(); }
  const n = Object.keys(d.yer).length; if (n < v.n && karanlikMi()) return de('Önce ışıkları geri getir: birkaç kişi daha doğru yere konmalı.', 'kotu'); if (n < v.n) return de(`Önce herkesi yerleştir. ${v.n - n} kişi rafta bekliyor.`, 'kotu');
  if (!M.dogruMu(v, M.gercek(v), v.kisiler.map((_, p) => d.yer[p]))) { Ses.yanlis(); return de(v.kural && v.kural.yalanci != null ? 'Bu yerleşim olmuyor. Tam bir kişinin sözleri yanlış, ötekilerinki doğru çıkmalı.' : 'Bu yerleşim ifadelerle ya da kurallarla uyuşmuyor.', 'kotu'); }
  secili = null; arac = 'sucla'; kartlar(); arayuz(); bilgi();
}
async function sucla(p) {
  if (yalanciAra() && p !== v.n - 1) { salla(p); if (p !== v.kural.yalanci) { Ses.yanlis(); return de(`${v.kisiler[p].ad} doğruyu söylemiş. Sözleri haritayla uyuşuyor.`, 'kotu'); } d.yalanciB = true; kaydet(); Ses.ipucu(); $('#durum').className = ''; if (sekme === 'ifade') sekmeCiz('ifade'); return de(`Yalancı: ${v.kisiler[p].ad}. Peki katil kim? Taşına dokun.`, 'iyi'); }
  if (p === v.n - 1) return de('O kurban. Suçlu bir başkası.', 'kotu');
  if (p !== katil()) { Ses.yanlis(); salla(p); return de(`${v.kisiler[p].ad} kurbanla yalnız değildi.`, 'kotu'); }
  arac = 'yerlestir'; d.bitti = true; delete d.devir; if (!OGREN) Gunluk.isle(kayit, v, d); kaydet(); arayuz(); final(p);
}
/* ---------- davayı devretme ---------- */
const soru = $('#soru'); let ara = false; // ara: dosya açık bırakıldı, süre durur
const durumu = k => !k ? '' : k.bitti ? (k.devir === 'sonuc' ? 'sonuc' : 'cozuldu') : k.devir === 'acik' ? 'acik' : '';
const sor = html => { soru.innerHTML = html; if (!soru.open) soru.showModal(); soru.querySelector('button').focus({ preventScroll: true }); soru.scrollTop = 0; };
$('#devret').onclick = () => {
  if (mesgul || d.bitti) return; Ses.sec();
  sor(`<h2 id="soruBaslik">Emin misiniz?</h2><p>“${kacis(v.ad)}” davasını devretmek üzeresiniz.</p><button type="button" class="kir" data-c="evet">Evet, davayı devret</button><button type="button" data-c="don">Hayır, davaya dön</button>`);
};
soru.onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const c = b.dataset.c; if (/^oda/.test(c)) return odaTus(c, b); if (/^ay/.test(c)) return ayarTus(c); if (c === 'rkIzle') { soru.close(); return reklamIpucu(); } if (/^hs/.test(c)) return hesapTus(c, b); if (/^gn-\d/.test(c)) { Ses.sec(); soru.close(); return menudenAc(Gunluk.vaka(+c.slice(3))); } if (/^sn-/.test(c)) { Ses.sec(); if (c === 'sn-ac') { soru.close(); return menudenAc(sonsuzV); } return sonsuzKur(+c.slice(3)); }
  if (c === 'kopya') { const a = $('#kodA'), tm = () => { b.textContent = 'Kopyalandı'; }; a.select(); const y = () => { try { document.execCommand('copy') ? tm() : b.textContent = 'Kopyalanamadı, metni elle seç'; } catch { b.textContent = 'Kopyalanamadı, metni elle seç'; } }; navigator.clipboard ? navigator.clipboard.writeText(yollanan).then(tm, y) : y(); return; }
  if (c === 'gonder') { navigator.share({ text: yollanan }).catch(() => { }); return; }
  if (c === 'kodAc') { const m = $('#kodA').value; Atolye.koddan(m).then(y => { if (!y) { Ses.yanlis(); return kodSor('Bu kod okunamadı. Mesajın tamamını yapıştırdığından emin ol.'); } soru.close(); vakaAc(ozelEkle(y)); }); return; }
  if (c === 'evet') { Ses.kalem(); return sor('<h2 id="soruBaslik">Dosya ne olsun?</h2><p>Davayı bırakıyorsunuz. Dosyayı sonraya saklayabilir ya da hemen kapatabilirsiniz.</p><button type="button" class="pet" data-c="acik">Dosya açık kalsın<small>Taşlar, çarpılar ve notlar saklanır. İstediğiniz zaman kaldığınız yerden dönersiniz.</small></button><button type="button" class="kir" data-c="sonuc">Davanın sonucunu gör<small>Katil açıklanır ve dosya kapanır. Bu vaka çözülmüş sayılmaz.</small></button><button type="button" data-c="don">Vazgeç, davaya dön</button>'); }
  soru.close(); if (c === 'dosya') { sekmeCiz('vaka'); const b2 = $('#buyuk'); if (b2) { b2.open = true; $('#icerik').scrollTop = 0; } return; } if (c === 'gizli') return vakaAc(GIZLI); if (c === 'oyna') return vakaAc(yollananV); if (c === 'silinsin') { const y = bul(b.dataset.id); ozeller.splice(ozeller.indexOf(y), 1); kayit.ozel = ozeller.map(q => q.paket); delete kayit.vaka[y.id]; kaydet(); if (v === y) return vakaAc(VAKALAR[0]); return sekmeCiz('vaka'); } if (c === 'tamam' || c === 'don') return bilgi();
  if (c === 'acik') { d.devir = 'acik'; ara = true; secili = null; kaydet(); Ses.sayfa(); sekmeCiz('vaka'); arayuz(); de('Dosya açık kaldı. Başka bir vaka seçebilir ya da haritaya dokunup devam edebilirsin.', 'iyi'); }
  if (c === 'sonuc') sonucuGoster();
};
async function sonucuGoster() {
  mesgul = true; const y = cozum(), eski = d.yer; if (karanlikMi()) isikYak(); secili = null; arac = 'yerlestir'; gecmis = []; gelecek = []; imlecGoster(null);
  d.yer = Object.fromEntries(y.map((c, p) => [p, c])); d.carpi = []; d.aday = {}; d.bitti = true; d.devir = 'sonuc'; kaydet();
  for (const c of [...tahta.carpi.keys()]) carpiSil(c); isaretCiz(); kartlar(); arayuz(); $('#durum').className = ''; $('#durum').textContent = 'Dosya kapanıyor...';
  const w = []; for (let p = 0; p < v.n; p++) if (eski[p] !== y[p]) { w.push(tasGit(p)); await oynat(150, () => { }); }
  await Promise.all(w); await oynat(500, () => { }); final(katil());
}
async function kapanisOynat(p) { // o gece nasıl oldu: aynı haritada küçük bir film
  imlecGoster(null); goz.px = goz.pz = 0; Atmosfer.kis(.25); tahta.isaret.visible = false; tahta.carpi.forEach(g => g.visible = false); if (tahta.parca) tahta.parca.visible = false; document.body.classList.add('film'); $('#fses').innerHTML = svg(kayit.ses ? 'ses1' : 'ses0');
  await new Promise(bitti => { film = Kapanis.baslat({ sahne, tahtaG, tahta, tas: tahta.tas, kam, gok, gunes, spot, cizer, oyunKam: kamerayiKur, konum: (q, c) => c !== undefined ? [kx(c), zeminY(c), kz(c)] : konum(q), h, yerler: cozum(), katil: p, toz: tozCikar, bitti }, v, kayit.ses); $('#gec').focus({ preventScroll: true }); });
  film = null; document.body.classList.remove('film'); Atmosfer.kis(1); tahta.isaret.visible = true; tahta.carpi.forEach(g => g.visible = true); if (tahta.parca) tahta.parca.visible = true;
}
async function final(p) {
  mesgul = true; const itirafli = !OGREN && d.devir !== 'sonuc'; document.body.classList.add('final'); parcaKoy(); if (!AZ) { await Promise.all([...isler].filter(i => /^(tas|ez|sal)/.test(i.anahtar || '')).map(i => new Promise(r => { const b = i.bit; i.bit = () => { b(); r(); }; }))); if (itirafli) await itiraf(p); await kapanisOynat(p); } else if (itirafli) await itiraf(p); goz.film = true; const f = tahta.tas[p], kb = tahta.tas[v.n - 1], a = f.position, b = kb.position, oran = innerWidth / innerHeight, Y = Math.max((Math.abs(a.z - b.z) + 2.9) / .62, (Math.abs(a.x - b.x) + 2.6) / oran), G = Y * oran;
  const cx = (a.x + b.x) / 2, cz = (a.z + b.z) / 2 - .35 + Y * .17; tahta.im.visible = tahta.sx.visible = tahta.sz.visible = false; spot.position.set(a.x, 13, a.z + 3); spot.target.position.copy(a);
  oynat(1200, t => { gok.intensity = 1.6 - 1.25 * t; gunes.intensity = 1.7 - 1.38 * t; spot.intensity = 7 * t; });
  await gozeGit({ x0: cx - G / 2, x1: cx + G / 2, z0: cz - Y / 2, z1: cz + Y / 2, s: .62 }, 1300);
  // kurban devrilir, katilin üzerine kafes iner
  if (AZ) oynat(700, t => { kb.ic.rotation.x = -.3 - 1.15 * t; kb.ic.position.y = .16 * t; kb.ic.position.z = .25 * t; }, E.dus);
  for (let i = 0; i < 3; i++) await oynat(170, t => { f.ic.rotation.y = Math.sin(t * PI) * (i % 2 ? .6 : -.6); f.position.y = konum(p)[1] + Math.sin(t * PI) * .12; }, E.duz);
  const k = MO.kafes(); k.position.set(a.x, 6, a.z); tahtaG.add(k); tahta.kafes = k; Ses.kafes();
  await oynat(420, t => { k.position.y = 6 + (konum(p)[1] - 6) * t; }, E.dus); tozCikar(a.x, a.y, a.z); oynat(450, t => { goz.sars = .16 * (1 - t); }).then(() => goz.sars = 0); Ses.zafer();
  await oynat(800, () => { }); sonKart(p);
}
function sonKart(p) {
  const i = VAKALAR.indexOf(v), gizli = v === GIZLI, bonus = i === 2 && durumu(kayit.vaka.uzay) !== 'cozuldu', sonraki = v === BONUS || i >= 0 && i < VAKALAR.length - 1, gz = i === VAKALAR.length - 1 && gizliAcik(), s = $('#son'), k = v.kisiler[p], kr = v.kisiler[v.n - 1], dv = d.devir === 'sonuc', yeniB = OGREN || dv ? [] : Gunluk.yeniler(kayit); if (yeniB.length) kaydet(); if (!OGREN && !dv && !oda && !ODA) { Reklam.hazirla(); Reklam.cozuldu(); }
  s.innerHTML = `<span class="muhur2${dv ? ' gri' : ''}">${dv ? 'Devredildi' : 'Çözüldü'}</span><h2 id="sonBaslik">Katil: ${kacis(k.ad)}</h2><p>${kacis(v.son)}</p>${gizli && !dv ? `<p><b>${Komplo.SON}</b></p>` : ''}${parcaBilgi() ? '<p><b>Dosya kapandı ama haritada bir şey hâlâ parlıyor.</b></p>' : ''}${v.kural && v.kural.yalanci != null ? `<p>Yalan söyleyen: <b>${kacis(v.kisiler[v.kural.yalanci].ad)}</b>.</p>` : ''}<p><b>${kacis(v.odalar[h.oda[cozum()[p]]].ad)}</b> içinde ${kacis(kr.ad)} ile yalnız kalan tek kişi ${kacis(k.ad)}. ${dv ? 'Temizle düğmesiyle vakayı baştan deneyebilirsin.' : `Süre ${saat(d.sure)}, kullanılan ipucu ${d.ipucu}.`}</p>${yeniB.map(b => `<p class="yeniB">${svg('yildiz')}<span>Yeni başarım: <b>${b.ad}</b></span></p>`).join('')}<div>${parcaBilgi() ? '<button type="button" id="haritaya">Haritaya dön ve bak</button>' : ''}${sonraki ? '<button type="button" id="sonraki">' + (bonus ? 'Bonus vakaya geç' : 'Sonraki vaka') + '</button>' : gz ? '<button type="button" id="sonraki">Gizli dosyayı aç</button>' : v.sonsuz ? '<button type="button" id="sonraki">Yeni vaka kur</button>' : ''}${dv ? '' : '<button type="button" id="payD">Sonucu paylaş</button>'}${parcaBilgi() ? '' : '<button type="button" id="haritaya">Haritaya dön</button>'}</div>`;
  if (OGREN) { hafiza.yaz('odada-ogren', '1'); s.innerHTML = `<span class="muhur2">Hazırsın</span><h2 id="sonBaslik">Katil: ${k.ad}</h2><p>${v.son}</p><p><b>İlk davanı çözdün.</b> Gerçek vakalarda takılırsan <b>İpucu</b> düğmesi yol gösterir, şüphelinin resmine dokununca da onu sorguya çekebilirsin.</p><div>${hafiza.al('odada-konuk') ? '' : '<button type="button" id="dersBitir">Gerçek davaya başla</button>'}<button type="button" id="dersMenu">Ana menü</button></div>`; if ($('#dersBitir')) $('#dersBitir').onclick = () => dersCik(true); $('#dersMenu').onclick = () => dersCik(); s.hidden = false; s.querySelector('button').focus(); return; }
  s.hidden = false; s.querySelector('button').focus();
  const kapat = async () => { s.hidden = true; const a = [gok.intensity, gunes.intensity, spot.intensity]; oynat(700, t => { gok.intensity = a[0] + (1.6 - a[0]) * t; gunes.intensity = a[1] + (1.7 - a[1]) * t; spot.intensity = a[2] * (1 - t); }); await gozeGit({ ...oyunGoz(), s: BAKIS[bakisI] }, 900); goz.film = false; hedefle(oyunGoz()); document.body.classList.remove('final'); mesgul = false; kartlar(); bilgi(); };
  $('#haritaya').onclick = () => { kapat(); puanIste(); }; if ($('#payD')) $('#payD').onclick = sonucPaylas; if ($('#sonraki')) $('#sonraki').onclick = async () => { await kapat(); if (!await reklamAra()) puanIste(); if (v.sonsuz) return sonsuzSor(); vakaAc(gz ? GIZLI : bonus ? BONUS : v === BONUS ? 3 : i + 1); };
}

/* ---------- arayüz ---------- */
const ARAC = [['yerlestir', 'Yerleştir'], ['carpi', 'Çarpı'], ['aday', 'Aday'], ['geri', 'Geri al', 1], ['ileri', 'Yinele', 1], ['temizle', 'Temizle', 1], ['kontrol', 'Kontrol et', 2], ['ipucu', 'İpucu', 2], ['sucla', 'Katili suçla']];
$('#araclar').innerHTML = ARAC.map(([k, a, uz]) => `<button type="button" data-a="${k}" title="${a}" aria-label="${a}">${svg(k)}<span${uz ? ` class="uz${uz}"` : ''}>${a}</span></button>`).join('');
$('#araclar').onclick = e => { const b = e.target.closest('button'); if (!b || mesgul) return; const a = b.dataset.a;
  if (ders && !['yerlestir', 'carpi', 'sucla'].includes(a)) return de('Bu düğmeyi gerçek vakalarda kullanacaksın.', 'iyi');
  if (a === 'geri' && gecmis.length) { gelecek.push(kopya()); Ses.geri(); geriYukle(gecmis.pop()); } else if (a === 'ileri' && gelecek.length) { gecmis.push(kopya()); Ses.geri(); geriYukle(gelecek.pop()); }
  else if (a === 'temizle') { const kapali = d.bitti; kaydaGir(); d.bitti = false; if (kapali) { delete d.devir; delete d.yalanciB; delete d.ek; delete d.yipucu; delete d.isik; d.sure = 0; d.ipucu = 0; delete d.ipHak; gecmis = []; } Ses.sil(); if (tahta.kafes) { tahta.kafes.removeFromParent(); tahta.kafes = null; } dikelt(); geriYukle('{"yer":{},"carpi":[],"aday":{}}'); if (kapali && v.kural) { tahtaKur(); if (sekme === 'ifade') sekmeCiz('ifade'); } else if (tahta.parca) parcaKoy(); de(kapali ? 'Dosya yeniden açıldı, baştan başlayabilirsin.' : 'Harita temizlendi. Geri al ile dönebilirsin.', 'iyi'); }
  else if (a === 'kontrol') kontrol(); else if (a === 'ipucu') ipucuIste(); else if (a === 'sucla') suclaBasla(); else if (['yerlestir', 'carpi', 'aday'].includes(a)) { arac = a; if (a === 'carpi') secili = null; Ses.sec(); kartlar(); arayuz(); $('#durum').className = ''; bilgi(); } };
const dikelt = () => { const k = tahta.tas[v.n - 1].ic; k.rotation.x = -.3; k.position.set(0, 0, 0); };
function arayuz() {
  document.querySelectorAll('#araclar button').forEach(b => { const a = b.dataset.a; if (['yerlestir', 'carpi', 'aday', 'sucla'].includes(a)) b.setAttribute('aria-pressed', a === arac); b.disabled = a === 'geri' && !gecmis.length || a === 'ileri' && !gelecek.length || d.bitti && a !== 'temizle'; }); $('#devret').disabled = !!d.bitti; $('#sorguD').hidden = secili == null || secili === v.n - 1 || d.bitti || mesgul; $('#sorguK').hidden = !oda || oda.sorguP == null || mesgul;
  $('#sesD').innerHTML = svg(kayit.ses ? 'ses1' : 'ses0'); $('#bakis').innerHTML = svg('bakis');
}
$('#sesD').onclick = () => { kayit.ses = !kayit.ses; Ses.acik = kayit.ses; kaydet(); arayuz(); Ses.sec(); atmosSes(); };
const atmosSes = () => { Atmosfer.ayar(kayit.ses, kayit.muzik); if (kayit.ses && acik && !film) Atmosfer.basla(v); };
$('#bakis').onclick = () => { bakisI = kayit.bakis = (bakisI + 1) % 3; kaydet(); gozeGit({ s: BAKIS[bakisI] }, 700); de(['Eğik kuş bakışı', 'Dik kuş bakışı', 'Tam tepeden'][bakisI], 'iyi'); };
const saat = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
setInterval(() => { if (!mesgul && !ara && !d.bitti && document.visibilityState === 'visible') { d.sure++; $('#sure').textContent = saat(d.sure); if (d.sure % 5 === 0) kaydet(); } }, 1000);

const BOLUM = [['Acemi dosyaları', 'Çok kolay'], ['Mahalle dosyaları', 'Kolay'], ['Şehir dosyaları', 'Orta'], ['Kilitli dosyalar', 'Zor'], ['Soğuk dosyalar', 'Uzman']];
const DAMGA = ['İşaretle', 'Şüpheli', 'Temiz'], damgalar = () => v.kural && v.kural.yalanci != null ? [...DAMGA, 'Yalancı?'] : DAMGA;
/* ---------- özel kurallar ---------- */
const kuralParca = () => { const k = v.kural, l = []; if (k.yalanci != null) l.push(['Biri yalan söylüyor', 'Şüphelilerden tam birinin söylediği her şey yanlış, ötekilerinki doğru. Önce onu bul: sözü tersine çevrilince bütün harita oturuyor. Katil o olabilir de olmayabilir de.']); if (k.karanlik) l.push([`${v.odalar[k.karanlik].ad} karanlık`, `Bu odanın eşyaları görünmüyor ve içine taş konamıyor. ${k.esik} kişiyi doğru yere koyunca ışıklar gelir.`]); if (k.kilit) l.push([`${v.odalar[k.kilit].ad} kilitliydi`, 'İçeride yalnızca anahtarın sahibi vardı, tek başına. Anahtarın kimde olduğunu ifadelerden bul. Kurban orada değildi.']); return l; };
const kuralMetni = () => kuralParca().map(([a, b]) => `<b>${a}.</b> ${b}`).join('<br>');
const uyar = () => { if (!v.kural || d.uyari || d.bitti || soru.open) return; d.uyari = true; kaydet(); sor(`${kuralParca().map(([a, b], i) => `<h2${i ? '' : ' id="soruBaslik"'}>${a}</h2><p>${b}</p>`).join('')}<button type="button" class="pet" data-c="tamam">Anladım</button>`); };
function kartlar() { if (sekme === 'ifade') document.querySelectorAll('.kisi').forEach(e => { const p = +e.dataset.p; e.classList.toggle('secili', p === secili); e.classList.toggle('yerlesti', d.yer[p] !== undefined); }); }
const ozelAd = x => x.kural ? ', ' + [x.kural.yalanci != null && 'yalancı var', x.kural.karanlik && 'karanlık oda', x.kural.kilit && 'kilitli oda'].filter(Boolean).join(', ') : '';
const bonusSatir = () => `<button type="button" class="vaka bonus${v === BONUS ? ' simdi' : ''}" data-v="uzay"><span class="no">+</span><span><b>${BONUS.ad}</b><small>Bonus vaka, ${BONUS.n}×${BONUS.n}, ${BONUS.n - 1} şüpheli</small></span>${vakaMuhur(kayit.vaka.uzay)}</button>`;
const vakaMuhur = k => ({ cozuldu: '<span class="muhur">Çözüldü</span>', sonuc: '<span class="muhur gri">Devredildi</span>', acik: '<span class="muhur acikd">Açık dosya</span>' })[durumu(k)] || '';
function buyukDosya() {
  const n = parcaSay(), ac = gizliAcik(), bitti = durumu(kayit.vaka.gizli) === 'cozuldu';
  return `<details class="bolum buyuk" id="buyuk"${v === GIZLI ? ' open' : ''}><summary>Büyük dosya<small>${bitti ? 'Kapandı' : ac ? 'Açıldı' : 'Gizli parçalar'}</small><i>${n}/5</i></summary>` + Komplo.PARCA.map((x, i) => kayit.parca[x.vaka] ? `<div class="parca"><b>${x.ad}</b><span>${x.metin}</span></div>` : `<div class="parca yok"><b>Eksik parça</b><span>${x.yer} Vakayı çözünce haritada parlar.</span></div>`).join('') + (ac || kayit.vaka.gizli && bitti ? `<button type="button" class="vaka${v === GIZLI ? ' simdi' : ''}" data-v="gizli"><span class="no">?</span><span><b>${GIZLI.ad}</b><small>Son dosya, 9×9, 8 şüpheli${ozelAd(GIZLI)}</small></span>${vakaMuhur(kayit.vaka.gizli)}</button>` : `<p class="giris parcaN">${n === 5 ? 'Parçalar tamam. 50. vaka çözülünce gizli dosya açılacak.' : 'Beş parça ve çözülmüş 50. vaka gizli dosyayı açar.'}</p>`) + '</details>';
}
const ozelBolum = () => `<details class="bolum"${ozeller.includes(v) ? ' open' : ''}><summary>Senin vakaların<small>Kendin yap, arkadaşına yolla</small><i>${ozeller.length || ''}</i></summary><div class="hizli"><button type="button" data-at="yeni">Yeni vaka yap</button><button type="button" data-at="kod">Kod gir</button></div>` + ozeller.map((x, i) => `<div class="ozelv"><button type="button" class="vaka${x === v ? ' simdi' : ''}" data-v="${x.id}"><span class="no">${i + 1}</span><span><b>${kacis(x.ad)}</b><small>${Atolye.MEKAN[x.mekan].ad}, ${x.n - 1} şüpheli${ozelAd(x)}</small></span>${vakaMuhur(kayit.vaka[x.id])}</button><button type="button" data-at="yolla" data-id="${x.id}">Yolla</button><button type="button" data-at="sil" data-id="${x.id}">Sil</button></div>`).join('') + '</details>';

/* ---------- atölye: kendi vakanı yap ---------- */
const rast = n => Math.floor(Math.random() * n), yeniKisi = i => ({ ad: '', kal: (rast(24) + i) % 24, td: rast(65536) });
const taslakVar = () => { const x = kayit.taslak; if (!x || !Array.isArray(x.kisiler) || x.kisiler.length < 5 || x.kisiler.length > 9) kayit.taslak = { ad: '', mekan: 0, giris: '', son: '', kural: 'yok', katil: 0, kurban: 5, kisiler: [...Array(6)].map((_, i) => yeniKisi(i)) }; const y = kayit.taslak, kl = new Set(); y.kisiler.forEach(k => { while (kl.has(k.kal)) k.kal = (k.kal + 1) % 24; kl.add(k.kal); }); return y; };
function atolyeCiz(I) {
  const x = taslakVar(), sc = (id, l, s) => `<select id="${id}">${l.map(([a, b]) => `<option value="${a}"${String(a) === String(s) ? ' selected' : ''}>${kacis(b)}</option>`).join('')}</select>`, kisi = x.kisiler.map((k, i) => [i, k.ad || `${i + 1}. kişi`]);
  I.innerHTML = `<button type="button" class="geriD" data-at="don">Vakalara dön</button><h2>Kendi vakanı yap</h2><p class="giris">Arkadaşlarının adlarını yaz, yeri seç. Haritayı ve ifadeleri oyun kurar, tek çözümü olduğunu da kendisi denetler.</p><div class="form"><label for="atAd">Vakanın adı</label><input id="atAd" maxlength="36" placeholder="Doğum gününde cinayet" value="${kacis(x.ad)}"><label for="atMekan">Yer</label>${sc('atMekan', Atolye.MEKAN.map((m, i) => [i, m.ad]), x.mekan)}</div><h3>Kişiler</h3><p class="giris">Her isim başka bir harfle başlamalı. Resme dokununca görünüş değişir.</p>` + x.kisiler.map((k, i) => `<div class="atK" data-i="${i}"><button type="button" class="yuz" data-at="yuz" aria-label="Görünüşü değiştir" title="Görünüşü değiştir"><img alt="" src="${portre(Atolye.gorunus(k.ad || 'X', k.kal, k.td, i))}"></button><input class="atI" maxlength="14" placeholder="${i + 1}. kişinin adı" aria-label="${i + 1}. kişinin adı" autocomplete="off" value="${kacis(k.ad)}"><select class="atM" aria-label="Mesleği">${Atolye.KALIP.map((q, j) => `<option value="${j}"${j === k.kal ? ' selected' : ''}>${q[0]}</option>`).join('')}</select>${x.kisiler.length > 5 ? `<button type="button" class="cik" data-at="cikar" aria-label="${i + 1}. kişiyi çıkar" title="Çıkar">${svg('carpi')}</button>` : ''}</div>`).join('') + `<div class="hizli">${x.kisiler.length < 9 ? '<button type="button" data-at="ekle">Kişi ekle</button>' : ''}</div><div class="form"><label for="atKurban">Kurban kim?</label>${sc('atKurban', kisi, x.kurban)}<label for="atKatil">Katil kim?</label>${sc('atKatil', kisi, x.katil)}<label for="atKural">Özel kural</label>${sc('atKural', [['yok', 'Yok'], ['yalanci', 'Biri yalan söylüyor'], ['karanlik', 'Bir oda karanlık'], ['kilit', 'Bir oda kilitli']], x.kural)}<label for="atGiris">Giriş cümlesi <small>(istersen)</small></label><textarea id="atGiris" rows="2" maxlength="260" placeholder="Boş bırakırsan oyun yazar.">${kacis(x.giris)}</textarea><label for="atSon">Neden yaptı? <small>(istersen)</small></label><textarea id="atSon" rows="3" maxlength="400" placeholder="Katil bulununca okunur. Boş bırakırsan oyun yazar.">${kacis(x.son)}</textarea></div><p id="atDurum" role="status"></p><button type="button" class="kur" data-at="kur">Vakayı kur</button>`;
  const oku = () => { x.ad = $('#atAd').value; x.mekan = +$('#atMekan').value; x.kural = $('#atKural').value; x.giris = $('#atGiris').value; x.son = $('#atSon').value; x.kurban = +$('#atKurban').value; x.katil = +$('#atKatil').value; I.querySelectorAll('.atK').forEach((e, i) => { x.kisiler[i].ad = e.querySelector('.atI').value; x.kisiler[i].kal = +e.querySelector('.atM').value; }); kaydet(); };
  I.oninput = e => { if (sekme !== 'atolye') return; oku(); if (e.target.matches('.atI')) for (const s of ['#atKurban', '#atKatil']) [...$(s).options].forEach((o, i) => o.textContent = x.kisiler[i].ad || `${i + 1}. kişi`); if (e.target.matches('.atM')) { const r = e.target.closest('.atK'), i = +r.dataset.i; r.querySelector('img').src = portre(Atolye.gorunus('X', x.kisiler[i].kal, x.kisiler[i].td, i)); } $('#atDurum').textContent = ''; };
}
let kuruyor = false;
async function atolyeTus(b) {
  const a = b.dataset.at, x = taslakVar(), tekrar = () => { const I = $('#icerik'), y = I.scrollTop; sekmeCiz('atolye'); I.scrollTop = y; }; if (kuruyor) return; Ses.kalem();
  if (a === 'yeni') return sekmeCiz('atolye'); if (a === 'don') return sekmeCiz('vaka'); if (a === 'kod') return kodSor();
  if (a === 'yuz') { const r = b.closest('.atK'), k = x.kisiler[+r.dataset.i]; k.td = rast(65536); r.querySelector('img').src = portre(Atolye.gorunus('X', k.kal, k.td, +r.dataset.i)); return kaydet(); }
  if (a === 'ekle' && x.kisiler.length < 9) { x.kisiler.push(yeniKisi(x.kisiler.length)); kaydet(); return tekrar(); }
  if (a === 'cikar' && x.kisiler.length > 5) { const i = +b.closest('.atK').dataset.i; x.kisiler.splice(i, 1); for (const k of ['kurban', 'katil']) if (x[k] > i || x[k] >= x.kisiler.length) x[k] = Math.max(0, x[k] - 1); if (x.kurban === x.katil) x.katil = x.kurban ? 0 : 1; kaydet(); return tekrar(); }
  if (a === 'yolla') return yolla(bul(b.dataset.id));
  if (a === 'sil') { const y = bul(b.dataset.id); return sor(`<h2 id="soruBaslik">Silinsin mi?</h2><p>“${kacis(y.ad)}” ve bu vakadaki ilerleme silinir. Kodu sakladıysan yeniden ekleyebilirsin.</p><button type="button" class="kir" data-c="silinsin" data-id="${y.id}">Evet, sil</button><button type="button" data-c="don">Vazgeç</button>`); }
  if (a === 'kur') {
    const dr = (m, k) => { const e = $('#atDurum'); if (e) { e.textContent = m; e.className = k ? 'kotu' : ''; } }; x.kisiler.forEach(k => k.ad = Atolye.adDuzelt(k.ad)); if (x.kurban === x.katil) return dr('Katil ile kurban aynı kişi olamaz.', 1);
    const kurban = x.kisiler[x.kurban], sirali = x.kisiler.filter(k => k !== kurban), f = { ad: Atolye.temiz(x.ad, 36) || 'Bizim vaka', mekan: x.mekan, giris: Atolye.temiz(x.giris, 260), son: Atolye.temiz(x.son, 400), kural: x.kural, kisiler: [...sirali, kurban], katil: sirali.indexOf(x.kisiler[x.katil]) }, s = Atolye.sorun(f); if (s) { Ses.yanlis(); return dr(s, 1); }
    kuruyor = true; b.disabled = true; dr('Harita çiziliyor, ifadeler deneniyor...'); let y = null; try { for (let den = 0; den < 5 && !y; den++) { const it = Atolye.yap(f, rast(1e9)); let r, z = performance.now(); do { r = it.next(); if (performance.now() - z > 24) { await new Promise(q => setTimeout(q)); z = performance.now(); } } while (!r.done); y = r.value; } } finally { kuruyor = false; b.disabled = false; }
    if (!y) return dr('Bu seçimle kurulamadı. Bir daha dene ya da özel kuralı değiştir.', 1); ozelEkle(y); Ses.zafer(); yolla(y, true);
  }
}
function ozelEkle(y) { if (!ozeller.some(q => q.id === y.id)) { ozeller.push(y); kayit.ozel = ozeller.map(q => q.paket); kaydet(); } return bul(y.id); }
let yollanan = '', yollananV = null;
async function yolla(y, yeni) {
  const kod = await Atolye.koda(y), web = /^https?:/.test(location.protocol) && self === top, adres = globalThis.Telefon ? B.DAVET : location.href.split('#')[0]; yollananV = y; yollanan = `${Dil.c(`“${y.ad}” vakasını çözebilir misin? Odada İki Kişi oyununda Vakalar, Senin vakaların, Kod gir yolunu izle ve bu mesajı yapıştır:`)}\n${web ? adres + '#dava=' : ''}${kod}`;
  sor(`<h2 id="soruBaslik">${yeni ? 'Vaka hazır' : 'Arkadaşına yolla'}</h2><p>${web ? 'Bağlantıya dokunan arkadaşın vakayı doğrudan açar.' : 'Mesajı arkadaşına gönder. Oyunda “Kod gir” kısmına yapıştırınca vaka açılır.'} Çözüm mesajda okunmaz.</p><textarea readonly rows="4" id="kodA" aria-label="Paylaşım mesajı">${kacis(yollanan)}</textarea><button type="button" class="pet" data-c="kopya">Mesajı kopyala</button>${navigator.share ? '<button type="button" data-c="gonder">Uygulamayla gönder</button>' : ''}<button type="button" data-c="oyna">Vakayı aç</button><button type="button" data-c="don">Kapat</button>`);
}
const kodSor = (m = '') => { sor(`<h2 id="soruBaslik">Kod gir</h2><p>Arkadaşının yolladığı mesajı olduğu gibi yapıştır.</p><textarea rows="4" id="kodA" aria-label="Vaka kodu" placeholder="ODA2..."></textarea><p class="kotu" role="status">${m}</p><button type="button" class="pet" data-c="kodAc">Vakayı aç</button><button type="button" data-c="don">Vazgeç</button>`); $('#kodA').focus(); };

function sekmeCiz(s) {
  sekme = s; document.querySelectorAll('#sekmeler [data-s]').forEach(b => b.setAttribute('aria-selected', b.dataset.s === s)); const I = $('#icerik'); I.scrollTop = 0; I.oninput = null; if (s === 'atolye') $('#sekmeler [data-s=vaka]').setAttribute('aria-selected', true);
  if (s === 'ifade') {
    I.innerHTML = `<p class="giris">${kacis(v.giris)}</p>${v.kural ? `<div class="kuralk">${kuralMetni()}</div>` : ''}${Acilis.var(v.id) ? '<button type="button" id="tekrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>Açılışı izle</button>' : ''}` + v.kisiler.map((k, p) => { const kr = p === v.n - 1, g = d.damga[p] || 0; return `<div class="kisi${kr ? ' kurban' : (d.okundu || {})[p] ? ' okundu' : ''}" data-p="${p}">${kr ? `<img alt="" src="${portre(k)}">` : `<button type="button" class="yuz" aria-label="${k.ad} sorgula" title="Sorguya çek"><img alt="" src="${portre(k)}">${svg('sorgu')}</button>`}<button type="button" class="ad"><b>${k.ad}</b><i>${k.is}</i>${d.yalanciB && v.kural && v.kural.yalanci === p ? '<em>yalancı</em>' : ''}</button><div class="ip">${kr ? 'Kurban. Katille aynı odada yalnızdı.' : v.ipucu[p].map(i => M.cumle(v, i)).join(' ')}${ekOf(p) ? `<span class="ekS">Sorguda söyledi: ${M.cumle(v, ekOf(p))}</span>` : ''}<span class="soz">${kr ? k.soz.replace('Kurban. ', '') : '“' + k.soz + '”'}</span></div>${kr ? '' : `<button type="button" class="damga d${g}" title="Kendi kanaatini işaretle">${damgalar()[g]}</button><button type="button" class="okD" aria-pressed="${!!(d.okundu || {})[p]}">Okundu</button>`}</div>`; }).join(''); kartlar();
  } else if (s === 'not') {
    I.innerHTML = `<h2>Not defteri</h2><div class="hizli">${v.kisiler.map(k => `<button type="button" data-ek="${k.ad}: ">${k.ad}</button>`).join('')}</div><textarea id="defter" spellcheck="false" aria-label="Notların" placeholder="Aklından geçenleri buraya yaz. Notlar bu vakaya özel saklanır."></textarea>`;
    const t = $('#defter'); t.value = d.not; t.oninput = () => { d.not = t.value; kaydet(); };
    I.querySelector('.hizli').onclick = e => { const b = e.target.closest('button'); if (!b) return; t.value += (t.value && !t.value.endsWith('\n') ? '\n' : '') + b.dataset.ek; d.not = t.value; kaydet(); t.focus(); Ses.kalem(); };
  } else if (s === 'vaka') {
    const top = VAKALAR.filter(x => durumu(kayit.vaka[x.id]) === 'cozuldu').length;
    I.innerHTML = `<h2>Vakalar</h2><p class="giris">${VAKALAR.length} vakanın ${top} tanesini çözdün.</p><div class="ilerleme"><b style="width:${top / VAKALAR.length * 100}%"></b></div>${buyukDosya()}${ozelBolum()}` + BOLUM.map(([ad, z], j) => {
      const l = VAKALAR.filter(x => x.bolum === j + 1); return `<details class="bolum"${v.bolum === j + 1 ? ' open' : ''}><summary>${ad}<small>${z}</small><i>${l.filter(x => durumu(kayit.vaka[x.id]) === 'cozuldu').length}/${l.length}</i></summary>` + l.map(x => {
        const i = VAKALAR.indexOf(x), k = kayit.vaka[x.id], s2 = durumu(k); return (i === 3 ? bonusSatir() : '') + `<button type="button" class="vaka${x === v ? ' simdi' : ''}" data-v="${x.id}"><span class="no">${i + 1}</span><span><b>${x.ad}</b><small>${x.n}×${x.n}, ${x.n - 1} şüpheli${ozelAd(x)}</small></span>${{ cozuldu: '<span class="muhur">Çözüldü</span>', sonuc: '<span class="muhur gri">Devredildi</span>', acik: '<span class="muhur acikd">Açık dosya</span>' }[s2] || (k && k.sure ? `<small>${saat(k.sure)}</small>` : '')}</button>`; }).join('') + '</details>'; }).join('');
    const sm2 = I.querySelector('.simdi'); if (sm2) I.scrollTop = Math.max(0, sm2.offsetTop - I.offsetTop - I.clientHeight / 2);
  } else if (s === 'atolye') atolyeCiz(I);
  else I.innerHTML = `<h2>Nasıl oynanır?</h2><p class="giris">Adım adım denemek istersen ana menüdeki <b>Alıştırma</b>’yı aç.</p><ul><li>Her satırda ve her sütunda <b>tam bir kişi</b> bulunur.</li><li>İfadelerin altındaki kalın bilgiler doğrudur. El yazısı sözler yalnızca renk katar.</li><li><b>Katil, kurbanla aynı odada yalnız kalan kişidir.</b> O odada üçüncü biri olamaz.</li><li>Sandalye, koltuk, bank, yatak ve halının üzerinde durulur. Diğer eşyaların üzerinde durulmaz.</li><li>“Yanında”, aynı odadaki üst, alt, sağ veya sol kare demektir. Çapraz sayılmaz.</li><li>Haritanın üstü kuzey, sağı doğudur.</li></ul><h3>Özel vakalar</h3><ul><li><b>Yalancı:</b> Bir şüphelinin söylediği her şey yanlıştır. Katilden önce onu bulursun.</li><li><b>Karanlık oda:</b> Bir odanın içi görünmez. Birkaç kişi doğru yere konunca ışıklar gelir.</li><li><b>Kilitli oda:</b> Bir odada yalnızca anahtarın sahibi, tek başına olabilir.</li></ul><h3>Sorgu ve büyük dosya</h3><ul><li>Şüphelinin resmine dokununca <b>sorgu odası</b> açılır. Yalnızca nerede olduğuna dair söyledikleri kanıttır. Bir şey saklayan kişiye su, fotoğraf ya da kayıtla yaklaşırsan bir ifade daha verir. Fazla sıkıştırılan susar.</li><li>Her on vakalık bölümde bir <b>gizli parça</b> var. Beşini bulup 50. vakayı çözersen gizli dosya açılır.</li></ul><h3>Takılırsan</h3><ul><li><b>İpucu</b> önce kime bakacağını, sonra uygun kareleri, üçüncü basışta yerini gösterir.</li><li><b>Davayı devret</b> ile dosyayı açık bırakıp sonra dönebilir ya da sonucu görebilirsin.</li></ul><h3>İşaretler</h3><ul><li><b>Yerleştir:</b> Taşı sürükle ya da seçip kareye dokun. Rafa bırakırsan geri döner.</li><li><b>Çarpı:</b> “Buraya kimse gelemez” dediğin karelere koy. Sürükleyerek çizebilir, bilgisayarda sağ tıklayabilirsin.</li><li><b>Aday:</b> Seçili kişinin baş harfini kareye not düşer.</li></ul><div class="hizli">${tamVar || iphone ? `<button type="button" id="tamK">${tamAd()}</button>` : ''}<button type="button" id="oto" aria-pressed="${!!kayit.oto}">Dolu satır ve sütunları gri işaretle: ${kayit.oto ? 'açık' : 'kapalı'}</button><button type="button" id="muzikD" aria-pressed="${kayit.muzik}">Müzik: ${kayit.muzik ? 'açık' : 'kapalı'}</button><button type="button" id="havaD" aria-pressed="${kayit.hava}">Yağmur, kar, yaprak: ${kayit.hava ? 'açık' : 'kapalı'}</button></div><h3>Klavye</h3><ul><li>Haritaya odaklan, <kbd>ok tuşları</kbd> ile gez.</li><li>Baş harfle kişi seç, <kbd>Enter</kbd> ile koy, <kbd>X</kbd> ile çarpıla.</li><li><kbd>Ctrl</kbd> + <kbd>Z</kbd> geri alır.</li></ul>`;
}
function genisle(x) { // dik telefonda defteri kapatıp haritayı büyütür
  document.body.classList.toggle('genis', x); hafiza.yaz('odada-genis', x ? '1' : ''); const b = $('#genD'); b.title = x ? 'Defteri aç' : 'Haritayı büyüt'; b.setAttribute('aria-label', b.title); b.setAttribute('aria-expanded', !x); if (v && acik && !mesgul) { olcul(); bilgi(); }
}
$('#genD').innerHTML = svg('asagi'); genisle(hafiza.al('odada-genis') === '1');
$('#sekmeler').onclick = e => { const b = e.target.closest('button'); if (b && b.id === 'evD') return kitapKapat(); if (b && b.id === 'genD') { if (mesgul) return; Ses.sayfa(); return genisle(!document.body.classList.contains('genis')); } if (b) { if (genisMi() && !mesgul) genisle(false); Ses.kalem(); sekmeCiz(b.dataset.s); } };
$('#icerik').onclick = e => {
  const D = e.target.closest('.damga'), K = e.target.closest('.kisi'), V = e.target.closest('.vaka');
  const O = e.target.closest('.okD'); if (O) { const p = K.dataset.p; d.okundu = d.okundu || {}; if (d.okundu[p]) delete d.okundu[p]; else d.okundu[p] = 1; K.classList.toggle('okundu', !!d.okundu[p]); O.setAttribute('aria-pressed', !!d.okundu[p]); Ses.kalem(); kaydet(); }
  else if (D) { const p = K.dataset.p, g = d.damga[p] = ((d.damga[p] || 0) + 1) % damgalar().length; D.className = 'damga d' + g; D.textContent = damgalar()[g]; Ses.koy(); kaydet(); }
  else if (K && !mesgul && !e.target.closest('.yuz')) { ara = false; const p = +K.dataset.p; if (arac === 'sucla') sucla(p); else if (!d.bitti) sec(p); } else if (V && !mesgul) vakaAc(bul(V.dataset.v));
  else if (e.target.closest('.yuz') && !mesgul) sorgula(+K.dataset.p);
  else if (e.target.closest('#tekrar')) tekrarIzle();
  else if (e.target.closest('[data-at]')) atolyeTus(e.target.closest('[data-at]'));
  else if (e.target.id === 'muzikD') { kayit.muzik = !kayit.muzik; kaydet(); atmosSes(); sekmeCiz('kural'); } else if (e.target.id === 'havaD') { kayit.hava = !kayit.hava; kaydet(); kayit.hava ? Atmosfer.kur(tahtaG, v, h) : Atmosfer.sil(); sekmeCiz('kural'); }
  else if (e.target.id === 'tamK') tamEkran();
  else if (e.target.id === 'oto') { kayit.oto = !kayit.oto; isaretCiz(); kaydet(); sekmeCiz('kural'); }
};

/* ---------- sorgu ---------- */
const ekOf = p => { if (!d.ek) return null; const e = Sorgu.ekSoz(v); return e && e.p === p ? e.i : null; }; // sorguda kazanılan ek söz
const sorguO = ek => ({
  yer: () => d.yer, kareAd: adKare, portre, ekVar: () => !!d.ek, yalanVar: () => !!v.kural && v.kural.yalanci != null, ekYaz() { if (d.ek) return; d.ek = true; kaydet(); if (sekme === 'ifade') sekmeCiz('ifade'); },
  yolla: oda && B.bagli ? m => { if (oda && B.bagli) B.yolla({ t: 'sg', v: v.id, ...m }); } : null, ...ek
});
function sorgula(p, hal) {
  if (mesgul || Sorgu.acik) return; if (ders) return sec(p); if (p === v.n - 1) return de('Kurban konuşamaz.', 'kotu'); mesgul = true; arayuz(); Atmosfer.kis(.35); document.body.classList.add('sorguda');
  Sorgu.ac(cizer, v, p, () => { mesgul = false; document.body.classList.remove('sorguda'); Atmosfer.kis(1); const b = $(`.kisi[data-p="${p}"] .yuz`); if (b) b.focus({ preventScroll: true }); arayuz(); bilgi(); }, sorguO({ hal }));
}
// katil bulununca son sorgu: kanıtlar masaya konur, itiraf gelir
const itiraf = p => new Promise(r => { Atmosfer.kis(.35); document.body.classList.add('sorguda'); imlecGoster(null); Sorgu.ac(cizer, v, p, () => { document.body.classList.remove('sorguda'); Atmosfer.kis(1); r(); }, sorguO({ yolla: null, final: true, finalOda: v.odalar[h.oda[cozum()[p]]], nesne: Dil.c((Kapanis.OLAY[v.id] || [v.nesne || 'Eski bir hesap'])[0]) })); });
// eş sorgu odasına girince "Masaya otur" düğmesi çıkar; oturan aynı sorguyu görür
function uzakSorgu(m) {
  if (!oda || m.v !== v.id || !acik) return;
  if (m.e === 'ac' || m.e === 'kapat') { if (m.e === 'ac' && !(Number.isInteger(m.p) && m.p >= 0 && m.p < v.n - 1)) return; oda.sorguP = m.e === 'ac' ? m.p : null; if (m.e === 'ac' && !mesgul) { Ses.ipucu(); de(`Eşin ${v.kisiler[m.p].ad} ile sorgu odasında.`, 'iyi'); } if (m.e === 'kapat') Sorgu.uzak(m); return arayuz(); }
  if (m.e === 'hal') { const x = oda.sorguP === m.p ? Sorgu.halTemiz(m.h, v, m.p) : null; if (!x || mesgul || Sorgu.acik) return B.yolla({ t: 'sg', v: v.id, e: 'cik' }); return sorgula(m.p, x); }
  Sorgu.uzak(m);
}
$('#sorguK').onclick = () => { if (!mesgul && oda && oda.sorguP != null) B.yolla({ t: 'sg', v: v.id, e: 'gir' }); };
$('#sorguD').onclick = () => { if (secili != null) sorgula(secili); };

/* ---------- fare, dokunma, klavye ---------- */
const alan = $('#alan'), isin = new T.Raycaster(), fr = new T.Vector2(), duz = new T.Plane(new T.Vector3(0, 1, 0), -.06), nk = new T.Vector3();
let bas = null, surukle = null;
const isinla = e => { const ust = surukle != null && e.pointerType === 'touch' ? Math.max(24, u * .75) : 0; fr.set(e.clientX / innerWidth * 2 - 1, 1 - (e.clientY - ust) / innerHeight * 2); isin.ray.origin.setFromMatrixPosition(kam.matrixWorld); isin.ray.direction.set(fr.x, fr.y, .5).applyMatrix4(kam.projectionMatrixInverse).applyMatrix4(kam.matrixWorld).sub(isin.ray.origin).normalize(); return isin.ray.intersectPlane(duz, nk); };
const kare = () => { const s = Math.floor(nk.x + v.n / 2), r = Math.floor(nk.z + v.n / 2); return s >= 0 && r >= 0 && s < v.n && r < v.n ? r * v.n + s : null; };
function tasBul() { let en = null, m = 1e9; const a = new T.Vector3(), b = new T.Vector3(); tahta.tas.forEach((f, p) => { a.copy(f.position); a.y += .1; b.copy(f.position); b.y += 1.05; const s = Math.sqrt(isin.ray.distanceSqToSegment(a, b)); if (s < .3 && s + (-f.position.z) * .02 < m) { m = s - f.position.z * .02; en = p; } }); return en; }
function imlecGoster(c, p) {
  imlec = c; const g = c != null && !d.bitti; tahta.im.visible = g; tahta.sx.visible = tahta.sz.visible = g && (p != null); if (!g) return;
  const ok = h.acikSet.has(c) || karanlikMi(c); tahta.im.position.y = 0; tahta.im.position.set(kx(c), karanlikMi(c) ? .44 : .078, kz(c)); tahta.im.material.color.set(ok ? arac === 'carpi' ? '#ff9aa2' : '#ffffff' : kayit.renk ? '#141014' : '#c8202f'); tahta.sx.position.z = kz(c); tahta.sz.position.x = kx(c);
}
alan.addEventListener('contextmenu', e => e.preventDefault());
alan.addEventListener('pointerdown', e => {
  if (mesgul) return; ara = false; if (!isinla(e)) return; alan.setPointerCapture(e.pointerId); const c = kare(), t = tasBul();
  if (arac === 'sucla') { if (t != null) sucla(t); return; } if (tahta.parca && c === tahta.parca.c) return parcaAl(); if (d.bitti) return;
  if ((arac === 'carpi' || e.button === 2) && c != null) { kaydaGir(); const koy = !d.carpi.includes(c); bas = { tur: 'carpi', koy }; carpiDegis(c, koy); return; }
  if (e.button) return;
  bas = { tur: 'tas', x: e.clientX, y: e.clientY, c, t: secili != null && c != null && kisiKarede(c) == null ? null : t };
});
alan.addEventListener('pointermove', e => {
  if (mesgul || !isinla(e)) return; const c = kare();
  if (bas && bas.tur === 'carpi') { if (c != null) carpiDegis(c, bas.koy); return imlecGoster(c); }
  if (bas && bas.t != null && !surukle && Math.hypot(e.clientX - bas.x, e.clientY - bas.y) > 7) { surukle = bas.t; secili = surukle; if (arac !== 'yerlestir') arac = 'yerlestir'; for (const i of isler) if (i.anahtar === 'tas' + surukle) isler.delete(i); tahta.tas[surukle].userData.hx = nk.x; tahta.tas[surukle].userData.hz = nk.z; Ses.sec(); kartlar(); arayuz(); }
  if (surukle != null) { const f = tahta.tas[surukle].userData; f.hx = nk.x; f.hz = nk.z; imlecGoster(c, surukle); alan.style.cursor = 'grabbing'; } else { imlecGoster(c, secili); alan.style.cursor = tasBul() != null ? 'grab' : 'pointer'; }
  bilgi(c);
});
const birak = e => {
  if (!bas || mesgul) { bas = null; return; } const b = bas; bas = null; isinla(e); const c = kare(); if (b.tur === 'carpi') { if (gecmis[gecmis.length - 1] === kopya()) gecmis.pop(); arayuz(); return; }
  if (surukle != null) { const p = surukle; surukle = null; alan.style.cursor = ''; tahta.tas[p].ic.rotation.z = 0; if (e.type === 'pointercancel') { secili = null; tasGit(p); } else if (c == null) { secili = null; kaldir(p); kartlar(); } else if (!yerlestir(p, c)) { secili = null; kartlar(); } imlecGoster(null); return bilgi(); }
  if (e.type === 'pointercancel') return;
  if (arac === 'aday' && c != null && secili != null) return adayDegis(c);
  if (b.t != null) return sec(b.t);
  if (c != null) { if (arac === 'aday') adayDegis(c); else if (secili != null) yerlestir(secili, c); else bilgi(c); } else if (secili != null && nk.z > v.n / 2 + .2) kaldir(secili);
};
alan.addEventListener('pointerup', birak); alan.addEventListener('pointercancel', birak);
alan.addEventListener('pointerleave', () => { if (surukle == null) { imlecGoster(null); if (!mesgul) bilgi(); } });
alan.addEventListener('keydown', e => {
  if (mesgul || e.ctrlKey || e.metaKey) return; if (d.bitti) { if (tahta.parca && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); parcaAl(); } return; } ara = false; const n = v.n, k = e.key; let c = imlec ?? 0;
  if (k.startsWith('Arrow')) { const r = h.satir(c), s = h.sutun(c); if (imlec != null) c = k === 'ArrowUp' ? Math.max(0, r - 1) * n + s : k === 'ArrowDown' ? Math.min(n - 1, r + 1) * n + s : k === 'ArrowLeft' ? r * n + Math.max(0, s - 1) : r * n + Math.min(n - 1, s + 1); imlecGoster(c, secili); $('#durum').className = ''; bilgi(c); }
  else if (k === 'Enter' || k === ' ') { if (imlec == null) return; const t = kisiKarede(c); if (arac === 'aday') adayDegis(c); else if (arac === 'sucla') { if (t != null) sucla(t); } else if (secili != null) yerlestir(secili, c); else if (t != null) sec(t); }
  else if (k === 'x' || k === 'X') { if (imlec != null && h.acikSet.has(c) && kisiKarede(c) == null) { kaydaGir(); carpiDegis(c, !d.carpi.includes(c)); } }
  else if (k === 'Delete' || k === 'Backspace') { const t = imlec != null ? kisiKarede(c) : null; if (t != null) kaldir(t); } else { const p = v.kisiler.findIndex(q => q.ad[0] === k.toLocaleUpperCase('tr')); if (p < 0) return; sec(p); }
  e.preventDefault();
});
addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && !e.target.matches('textarea,input') && !mesgul) { const k = e.key.toLowerCase(); if (k === 'z' || k === 'y') { e.preventDefault(); $(`[data-a=${k === 'y' || e.shiftKey ? 'ileri' : 'geri'}]`).click(); } } });
let fx = 0, fz = 0; addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { fx = e.clientX / innerWidth - .5; fz = e.clientY / innerHeight - .5; } });

/* ---------- tam ekran ---------- */
const TE = document.documentElement, tamda = () => !!(document.fullscreenElement || document.webkitFullscreenElement), tamVar = !globalThis.Telefon && !!((document.fullscreenEnabled || document.webkitFullscreenEnabled) && (TE.requestFullscreen || TE.webkitRequestFullscreen));
const uygulama = !!globalThis.Telefon || navigator.standalone === true || matchMedia('(display-mode: standalone)').matches, iphone = !tamVar && !uygulama && /iPhone|iPod/.test(navigator.userAgent); // iPhone sayfaya tam ekran vermez, ana ekrana eklenince verir
function tamEkran() {
  Ses.sec(); if (iphone) return sor('<h2 id="soruBaslik">iPhone’da tam ekran</h2><p>iPhone tarayıcısı tam ekrana düğmeyle geçemiyor. Safari’de <b>Paylaş</b> simgesine, sonra <b>Ana Ekrana Ekle</b>’ye dokun. Oyunu oradan açınca tam ekran gelir.</p><button type="button" class="pet" data-c="don">Tamam</button>');
  try { const s = tamda() ? (document.exitFullscreen || document.webkitExitFullscreen).call(document) : TE.requestFullscreen ? TE.requestFullscreen({ navigationUI: 'hide' }) : TE.webkitRequestFullscreen(); if (s && s.catch) s.catch(() => { if (acik) de('Tarayıcı tam ekrana izin vermedi.', 'kotu'); }); } catch { }
}
const tamAd = () => tamda() ? 'Tam ekrandan çık' : 'Tam ekran';
function tamCiz() { const b = $('#tamD'); b.hidden = !(tamVar || iphone); b.innerHTML = svg(tamda() ? 'tam0' : 'tam1'); b.title = tamAd(); b.setAttribute('aria-label', tamAd()); const k = $('#tamK'); if (k) k.textContent = tamAd(); const a = $('[data-c=ayTam]'); if (a) a.innerHTML = svg(tamda() ? 'tam0' : 'tam1') + tamAd(); }
for (const o of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(o, tamCiz); $('#tamD').onclick = tamEkran; tamCiz();

/* ---------- Android uygulaması ----------
   Telefon: uygulamanın verdiği köprü (android/ klasörü). Geri tuşu burayı çağırır; false dönerse uygulama arka plana gider. */
if (globalThis.Telefon) navigator.share = async x => Telefon.paylas([x.text, x.url].filter(Boolean).join('\n'));
globalThis.uygulamaGeri = () => {
  if (soru.open) { soru.close(); return true; } if (Sorgu.acik) { $('#sorguKapat').click(); return true; } if (film) { film.atla(); return true; } if (mesgul) return acik || document.body.classList.contains('gecis');
  if (!$('#son').hidden) { const b = $('#haritaya'); if (b) b.click(); return true; } if (ders) { dersCik(); return true; } if (secili != null) { sec(secili); return true; } if (acik) { kitapKapat(); return true; } return false;
};

/* ---------- uygulama olarak kurma ---------- */
let kurIste = null; const elma = /iPhone|iPod|iPad/.test(navigator.userAgent) || /Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1, kurVar = () => !uygulama && location.protocol === 'https:' && !!(kurIste || elma);
addEventListener('beforeinstallprompt', e => { e.preventDefault(); kurIste = e; }); addEventListener('appinstalled', () => { kurIste = null; });
function kur() { if (kurIste) { const k = kurIste; kurIste = null; k.prompt(); return; } sor('<h2 id="soruBaslik">Uygulamayı kur</h2><p>1. Tarayıcının <b>Paylaş</b> düğmesine dokun. Görmüyorsan önce <b>···</b> menüsünü aç.</p><p>2. <b>Ana Ekrana Ekle</b>’yi seç.</p><p>Oyun ana ekrandaki simgeden tam ekran açılır. Uygulamanın kaydı tarayıcıdakinden ayrıdır, yeni başlar.</p><button type="button" class="pet" data-c="don">Tamam</button>'); }
if (!globalThis.Telefon && 'serviceWorker' in navigator && location.protocol !== 'file:' && window === top) { // internetsiz açılış
  const eskiVar = !!navigator.serviceWorker.controller; navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => { });
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (eskiVar && !acik && !mesgulKapak() && performance.now() < 15000) location.reload(); }); // yeni sürüm indi, daha menüdeyken yenile
}
const mesgulKapak = () => $('#ac').disabled || OGREN || soru.open;
/* ekran, oyun sürerken kararmasın; 4 dakika dokunulmazsa bırakılır */
let uyanik = null; const uyanikTut = async () => { if (globalThis.Telefon) return Telefon.uyanik(!document.hidden && acik && performance.now() - sonDok < 240000); if (!navigator.wakeLock || document.hidden) return; const g = acik && performance.now() - sonDok < 240000; try { if (g && (!uyanik || uyanik.released)) uyanik = await navigator.wakeLock.request('screen'); else if (!g && uyanik && !uyanik.released) await uyanik.release(); } catch { } }; setInterval(uyanikTut, 15000);

/* ---------- birlikte oynama ----------
   Her hamle kaydet() üzerinden geçer; yay() son bilinen durumla farkı karşıya yollar.
   Oda sahibi (ev) gelen farkı işleyip sonucu geri bildirir; konuk, yanıtı beklenen anahtarları ezdirmez. */
const B = Birlikte, duzD = () => B.duz(d, kayit.parca[v.id]), KIM = () => 'Eşin';
function yay() {
  if (!oda || oda.uyg || !oda.son || !B.bagli) return; const y = duzD(), f = B.fark(oda.son, y); if (!oda.ev) delete f.sure; if (!Object.keys(f).length) return;
  const m = { t: 'd', v: v.id, f }; if (!oda.ev) { m.no = ++oda.no; for (const k in f) oda.bek[k] = oda.no; if ('not' in f) m.nb = oda.son.not || ''; } oda.son = y; B.yolla(m);
}
const paketi = x => ozeller.includes(x) || x.sonsuz ? x.paket : undefined;
const tamYolla = () => { oda.son = duzD(); B.yolla({ t: 'tam', v: v.id, paket: paketi(v), d: oda.son, iz: !!d.izlendi, ac: oda.ac }); };
function vakaBildir() { // bu tarafta başka vaka açıldı
  if (!oda) return; oda.bek = {}; oda.uzak = {}; oda.son = duzD(); if (oda.takip || !B.bagli) return; if (oda.ev) tamYolla(); else B.yolla({ t: 'istek', v: v.id, paket: paketi(v) });
}
const vakaBul = m => { if (typeof m.v !== 'string') return null; let y = bul(m.v); if (!y && Array.isArray(m.paket)) { let q = null; try { q = Atolye.coz2(m.paket); } catch { } if (q && q.id === m.v) y = ozelEkle(q); } return y; };
function odaAc(ev, kod) {
  oda = { ev, son: null, bek: {}, no: 0, ac: 0, kuyruk: [], uzak: {} };
  const k = B.ac(ev ? 'ev' : 'konuk', kod, { durum: odaDurum, baglandi() { oda.uzak = {}; oda.no = 0; if (!ev) return; oda.ac = 0; const g = {}; for (const id in kayit.vaka) if (id !== v.id && bul(id)) g[id] = { d: B.duz(Object.assign(bosDurum(), kayit.vaka[id]), kayit.parca[id]), iz: !!kayit.vaka[id].izlendi, p: paketi(bul(id)) }; B.yolla({ t: 'genel', g }); tamYolla(); }, mesaj(m) { if (m.t === 'im') return uzakImlec(m); if (m.t === 'sg') return uzakSorgu(m); oda.kuyruk.push(m); isle(); } });
  if (ev) { hafiza.yaz('odada-oda', k); hafiza.yaz('odada-oda-kapali', ''); }
}
// aynı tarayıcıda iki sekme açıksa odayı yalnız biri tutar
let odaKilit = null;
const kilitle = is => { if (!navigator.locks) return is(); navigator.locks.request('odada-oda', () => new Promise(r => { odaKilit = r; is(); })).catch(is); };
const odamiAc = () => { if (!oda) odaAc(true, hafiza.al('odada-oda').match(/^[a-z0-9]{8,20}$/) ? hafiza.al('odada-oda') : undefined); };
function odaKapat() { B.kapat(); oda = null; hafiza.yaz('odada-oda-kapali', '1'); if (odaKilit) { odaKilit(); odaKilit = null; } if (uzakG) { uzakG.removeFromParent(); uzakG = null; } odaDurum('kapali'); }
const DURUM = { kapali: '', aciliyor: 'Oda açılıyor...', baglaniyor: 'Odaya bağlanılıyor...', bekliyor: 'Oda hazır. Eşinin linke tıklaması bekleniyor.', bagli: 'Bağlısınız. İkiniz aynı haritadasınız.', koptu: 'Bağlantı koptu, yeniden deneniyor...', yok: 'Oda şu an kapalı görünüyor. Eşinin oyunu açık olmalı, denemeye devam ediyorum.', ag: 'İnternete ulaşılamıyor, yeniden deneniyor...', dolu: 'Bu odada zaten iki kişi var.', engel: 'Bağlantı kurulamadı, yeniden deneniyor. Uzun sürerse sayfayı yenile ya da başka bir wifi veya mobil veri dene.' };
let odaOnce = '';
function odaDurum(x) {
  const b = $('#birlikteD'); b.className = 'ikon' + (oda ? x === 'bagli' ? ' bagli' : ' bekler' : ''); b.title = oda ? DURUM[x] : 'Birlikte oyna'; b.setAttribute('aria-label', 'Birlikte oyna' + (oda ? ': ' + DURUM[x] : '')); const e = $('#odaDurum'); if (e) e.textContent = DURUM[x];
  if (acik && !film && v) { if (x === 'bagli') { Ses.ipucu(); de(oda.ev ? 'Eşin odaya katıldı.' : 'Eşinin odasındasın.', 'iyi'); } else if (x === 'koptu' && odaOnce === 'bagli') de('Eşinin bağlantısı koptu. Geri gelince kaldığınız yerden sürer.', 'kotu'); }
  if (x !== 'bagli') { Sorgu.koptu(); if (oda) oda.sorguP = null; $('#sorguK').hidden = true; }
  if (x !== 'bagli' && tahta) { if (oda && oda.uzak.s != null) uzakBirak(); if (oda) oda.uzak = {}; }
  if (ODA && !acik) { if (x === 'bagli') return; $('#girisY').textContent = DURUM[x] || ''; if (x === 'yok' || x === 'ag' || x === 'engel' || x === 'dolu') $('#tekG').hidden = false; } if (!acik && v) { menuCiz(); kapakYer(); } odaOnce = x;
}
function odaSor() {
  if (!oda) return sor(`<h2 id="soruBaslik">Birlikte oyna</h2><p>Bir oda açılır ve sana özel bir link çıkar. Linke tıklayan eşin bu vakaya katılır. Taşlar, çarpılar, adaylar ve not defteri ikinizde de aynı olur.</p><p>Linki bir kez yollaman yeter. Oda ikinizde de hatırlanır, oyunu açınca kendiliğinden buluşursunuz.</p>${hafiza.al('odada-konuk') ? '<button type="button" class="pet" data-c="odaDon">Eşinin odasına dön</button>' : ''}<button type="button" class="pet" data-c="odaAc">Oda aç<small>Bu vakadan, kaldığın yerden başlarsınız.</small></button><form class="katil"><input id="odaGir" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Eşinin yolladığı linki yapıştır" aria-label="Eşinin yolladığı link"><button type="button" data-c="odaGir">Katıl</button></form><button type="button" data-c="don">Vazgeç</button>`);
  if (!oda.ev) return sor(`<h2 id="soruBaslik">Eşinin odası</h2><p id="odaDurum" aria-live="polite">${DURUM[B.durum]}</p><button type="button" class="pet" data-c="don">Oyuna dön</button><button type="button" data-c="odaBit">Odadan ayrıl<small>Kendi oyununa dönersin, kendi kaydın duruyor.</small></button>`);
  sor(`<h2 id="soruBaslik">Odan açık</h2><p id="odaDurum" aria-live="polite">${DURUM[B.durum]}</p><p>Bu link hep aynı kalır. Eşin bir kez açtıysa yeniden yollaman gerekmez.</p><input id="odaLink" readonly aria-label="Oda linki" value="${kacis(B.link())}"><button type="button" class="pet" data-c="odaKopya">Linki kopyala</button>${navigator.share ? '<button type="button" data-c="odaPay">Linki yolla</button>' : ''}<button type="button" data-c="don">Oyuna dön</button><button type="button" data-c="odaBit">Odayı kapat</button>`);
}
$('#birlikteD').innerHTML = svg('birlikte'); $('#birlikteD').hidden = !B.olur() && !ODA; $('#birlikteD').onclick = () => { Ses.sec(); odaSor(); };
function odaTus(c, b) {
  if (c === 'odaAc') { odamiAc(); if (navigator.locks && !odaKilit) navigator.locks.request('odada-oda', { ifAvailable: true }, l => l && new Promise(r => { odaKilit = r; })).catch(() => { }); return odaSor(); }
  if (c === 'odaGir') { const m = $('#odaGir').value.trim().match(/(?:#oda=|^)([a-z0-9]{8,20})$/); if (!m) { $('#odaGir').value = ''; $('#odaGir').placeholder = 'Bu bir oda linki değil'; return; } location.hash = 'oda=' + m[1]; return location.reload(); }
  if (c === 'odaDon') { location.replace(location.pathname + location.search); return; }
  if (c === 'odaKopya') { const a = $('#odaLink'), iyi = () => { b.textContent = 'Kopyalandı'; }, el = () => { a.select(); let t = false; try { t = document.execCommand('copy'); } catch { } if (t) iyi(); else b.textContent = 'Kopyalanamadı, linki elle seç'; }; return navigator.clipboard ? navigator.clipboard.writeText(B.link()).then(iyi, el) : el(); }
  if (c === 'odaPay') return navigator.share({ text: Dil.c('Birlikte bir vaka çözelim. Linke tıkla, odama katıl:'), url: B.link() }).catch(() => { });
  if (c === 'odaBit') { if (ODA) { B.kapat(); hafiza.yaz('odada-konuk', ''); location.href = location.pathname + location.search; return; } odaKapat(); soru.close(); de('Oda kapandı. Tek başına devam ediyorsun.', 'iyi'); }
}

// gelen işler sırayla, oyun boşken işlenir
function isle() {
  while (oda && oda.kuyruk.length) {
    if (!oda.ev) { const i = oda.kuyruk.map(m => m.t).lastIndexOf('tam'); if (i > 0) oda.kuyruk = [...oda.kuyruk.slice(0, i).filter(m => m.t === 'genel'), ...oda.kuyruk.slice(i)]; }
    const m = oda.kuyruk[0];
    if (acik && mesgul && m.t !== 'genel') { // öteki oyuncu vaka değiştirdiyse film, kart ya da sorgu kapanır
      if ((m.t === 'tam' || m.t === 'istek') && m.v !== v.id) { if (film) { if (oda.gecilen !== film) { oda.gecilen = film; film.atla(); } } else if (!$('#son').hidden) $('#haritaya').click(); else if (Sorgu.acik && !oda.sorguK) { oda.sorguK = true; $('#sorguKapat').click(); } }
      return;
    }
    oda.sorguK = false; oda.kuyruk.shift(); try { islet(m); } catch (e) { console.warn('birlikte', e); }
  }
}
setInterval(() => { if (oda && oda.kuyruk.length) isle(); }, 150);
function islet(m) {
  if (m.t === 'genel' && !oda.ev) {
    for (const id of Object.keys(m.g || {}).slice(0, 300)) { const g = m.g[id] || {}, y = vakaBul({ v: id, paket: g.p }); if (!y || y === v && acik) continue; const f = B.temiz(g.d, y.n); kayit.vaka[y.id] = Object.assign(B.yaz(bosDurum(), f), { izlendi: g.iz === true }); if (f.parca) kayit.parca[y.id] = 1; } return;
  }
  if (m.t === 'istek' && oda.ev) { const y = vakaBul(m); if (!y || y === v) return tamYolla(); return acik ? vakaAc(y) : (kapakta(y), tamYolla()); }
  if (m.t === 'tam' && !oda.ev) {
    const y = vakaBul(m); if (!y) return; const t = B.temiz(m.d, y.n); oda.sahip = true;
    if (y !== v || !acik) {
      kayit.vaka[y.id] = Object.assign(B.yaz(bosDurum(), t), { izlendi: m.iz === true }); if (t.parca) kayit.parca[y.id] = 1; oda.bek = {};
      if (y !== v && acik) { if (soru.open) soru.close(); de('Eşin başka bir vaka açtı.', 'iyi'); oda.takip = true; vakaAc(y); return; }
      oda.takip = true; kapakta(y); oda.takip = false; $('#girisY').textContent = `Eşinin odasındasın. Vaka: “${v.ad}”.`; $('#ac').disabled = false; $('#tekG').hidden = true; menuCiz(); kapakYer(); return;
    }
    // aynı vaka: kopukken yaptıklarım korunur, gerisi oda sahibindeki gibi olur
    const ben = duzD(), L = oda.son ? B.fark(oda.son, ben) : {}; for (const k in oda.bek) if (!(oda.bek[k] <= m.ac)) L[k] = ben[k] ?? null; delete L.sure; const f = B.fark(ben, t); if ('not' in L) f.not = B.birles((oda.son && oda.son.not) || '', ben.not || '', t.not || ''); for (const k in L) if (k !== 'not') delete f[k];
    oda.bek = {}; uygula(f); oda.son = t; return yay();
  }
  if (m.t !== 'd' || !oda.son) return; if (m.v !== v.id) return; let f = B.temiz(m.f, v.n);
  if (oda.ev) {
    if (Number.isInteger(m.no)) oda.ac = m.no; delete f.sure; const once = duzD(), sor2 = Object.keys(m.f || {}).filter(k => k !== 'sure' && k in B.temiz({ [k]: null }, v.n) || k in f);
    if ('not' in f) f.not = B.birles(typeof m.nb === 'string' ? m.nb.slice(0, 20000) : '', f.not || '', d.not || ''); uygula(f, true);
    const y = duzD(), g = B.fark(once, y); for (const k of sor2) g[k] = y[k] ?? null; oda.son = y; B.yolla({ t: 'd', v: v.id, f: g, ac: oda.ac }); return;
  }
  for (const k in oda.bek) if (oda.bek[k] <= m.ac) delete oda.bek[k]; f = Object.fromEntries(Object.entries(f).filter(([k]) => !(k in oda.bek))); uygula(f); oda.son = duzD();
}
function kapakta(y) { if (y !== v) vakaSec(y); else { d = kayit.vaka[v.id] = Object.assign(bosDurum(), kayit.vaka[v.id]); } $('#sure').textContent = saat(d.sure); olcul(); tahtaKur(); tahtaG.visible = false; if (oda) oda.son = duzD(); kaydet(); }
function uygula(f, duzelt) { // karşıdan gelen farkı duruma ve sahneye işler
  if (!Object.keys(f).length) return; oda.uyg = true;
  try {
    const eskiB = d.bitti, eskiY = { ...d.yer }, eskiN = d.not, isik = f.isik === true && !d.isik, yal = !!d.yalanciB; B.yaz(d, isik ? { ...f, isik: null } : f); if (duzelt) B.duzelt(d, f);
    const tahtaF = Object.fromEntries(Object.entries(f).filter(([k]) => /^[yca]\d/.test(k))); if (Object.keys(tahtaF).length) { const isl = s => JSON.stringify(B.duzelt(B.yaz({ damga: {}, ...JSON.parse(s) }, tahtaF), tahtaF), ['yer', 'carpi', 'aday', ...Array.from({ length: 100 }, (_, i) => String(i))]); gecmis = gecmis.map(isl); gelecek = gelecek.map(isl); }
    if (!acik) { if (isik) d.isik = true; if (f.parca) kayit.parca[v.id] = 1; tahtaKur(); tahtaG.visible = false; $('#sure').textContent = saat(d.sure); return kaydet(); }
    if (d.bitti && !eskiB && surukle != null) { surukle = bas = null; alan.style.cursor = ''; }
    if (d.bitti && !eskiB && d.devir === 'sonuc') { d.bitti = false; d.yer = eskiY; if (soru.open) soru.close(); sonucuGoster(); $('#durum').textContent = 'Eşin davayı devretti. Dosya kapanıyor...'; return; }
    if (eskiB && !d.bitti) { gecmis = []; gelecek = []; secili = null; arac = 'yerlestir'; tahtaKur(); if (sekme === 'ifade') sekmeCiz('ifade'); de('Eşin dosyayı yeniden açtı.', 'iyi'); }
    else {
      let oynadi = false; v.kisiler.forEach((_, p) => { if (eskiY[p] !== d.yer[p]) { oynadi = true; if (oda.uzak.s === p) oda.uzak.s = null; if (p !== surukle) tasGit(p); } }); if (oynadi && arac === 'sucla') { arac = 'yerlestir'; if (!d.bitti) de('Eşin bir taşı oynattı.'); }
      for (const c of [...tahta.carpi.keys()]) if (!d.carpi.includes(c)) carpiSil(c); let yeni = false; for (const c of d.carpi) if (!tahta.carpi.has(c)) { carpiKoy(c); yeni = true; } if (yeni) Ses.carpi();
    }
    if (isik) { isikYak(); de(`Işıklar geldi! ${v.odalar[v.kural.karanlik].ad} artık görünüyor.`, 'iyi'); }
    if (sekme === 'ifade') { for (const k in f) if (/^g\d/.test(k)) { const e = $(`.kisi[data-p="${k.slice(1)}"] .damga`), g = d.damga[k.slice(1)] || 0; if (e) { e.className = 'damga d' + g; e.textContent = damgalar()[g] || damgalar()[0]; } } if (!!d.yalanciB !== yal) { const y = $('#icerik').scrollTop; sekmeCiz('ifade'); $('#icerik').scrollTop = y; if (d.yalanciB) de(`Eşin yalancıyı buldu: ${v.kisiler[v.kural.yalanci].ad}.`, 'iyi'); } }
    if (d.not !== eskiN) { const t = $('#defter'); if (t) { const [i, s, e] = B.kesit(t.value, d.not), k = x => x <= i ? x : x >= i + s ? x + e.length - s : i + e.length, a = k(t.selectionStart), b = k(t.selectionEnd), y = t.scrollTop, o = document.activeElement === t; t.value = d.not; if (o) t.setSelectionRange(a, b); t.scrollTop = y; } }
    if ('sure' in f) $('#sure').textContent = saat(d.sure);
    if (d.bitti && !eskiB) { secili = null; arac = 'yerlestir'; imlecGoster(null); if (soru.open) soru.close(); }
    isaretCiz(); kaydet(); kartlar(); arayuz(); if (!$('#durum').className) bilgi(imlec);
    if (f.parca && !kayit.parca[v.id]) { if (tahta.parca) parcaAl(); else kayit.parca[v.id] = 1; }
    if (d.bitti && !eskiB) { de('Eşin katili buldu!', 'iyi'); final(katil()); }
  } finally { if (oda) oda.uyg = false; }
}

// öteki oyuncunun imleci: renkli halka ve ad; sürüklediği taş havada görünür
let uzakG = null, imSon = 0;
function imYolla(x, z, zorla) { if (!oda || !B.bagli || !zorla && performance.now() - imSon < 45) return; imSon = performance.now(); B.yolla({ t: 'im', v: v.id, x: +x.toFixed(2), z: +z.toFixed(2), s: surukle }); }
function uzakBirak() { const p = oda.uzak.s; oda.uzak.s = null; if (p == null || !tahta.tas[p]) return; tahta.tas[p].ic.rotation.z = 0; if (p !== surukle && !tahta.tas[p].userData.ucus && !mesgul) tasGit(p, .3); }
function uzakImlec(m) {
  if (!oda || m.v !== v.id || !Number.isFinite(m.x) || !Number.isFinite(m.z)) return; const z = oda.uzak, L = v.n, s = Number.isInteger(m.s) && m.s >= 0 && m.s < v.n && m.s !== surukle && !d.bitti ? m.s : null; m.x = Math.max(-L, Math.min(L, m.x)); m.z = Math.max(-L, Math.min(L, m.z));
  if (z.s != null && z.s !== s) setTimeout(() => { if (oda && oda.uzak === z && z.s === null) { z.s = z.bir; uzakBirak(); } }, 260), z.bir = z.s; if (z.hx === undefined) { z.x = m.x; z.z = m.z; } z.hx = m.x; z.hz = m.z; z.s = s; z.an = performance.now(); if (s != null && !mesgul) for (const i of isler) if (i.anahtar === 'tas' + s) { isler.delete(i); i.bit(); }
}
function uzakKare(dt) {
  const z = oda && oda.uzak, var1 = z && z.hx !== undefined && B.bagli && !d.bitti && performance.now() - z.an < 6000; if (z && z.s != null && performance.now() - z.an > 6000) uzakBirak(); if (!var1) { if (uzakG) uzakG.visible = false; return; }
  if (!uzakG || uzakG.parent !== tahtaG) {
    const renk = oda.ev ? '#0fa3a3' : '#e8590c'; uzakG = new T.Group(); const hl = new T.Mesh(new T.RingGeometry(.3, .42, 32), new T.MeshBasicMaterial({ color: renk, transparent: true, opacity: .95, depthTest: false })); hl.rotation.x = -PI / 2; hl.renderOrder = 8;
    const ad = new T.Mesh(new T.PlaneGeometry(1.5, .36), new T.MeshBasicMaterial({ transparent: true, depthTest: false, map: doku(300, 72, (c, w, h2) => { c.fillStyle = renk; c.beginPath(); c.roundRect(2, 2, w - 4, h2 - 4, 34); c.fill(); c.fillStyle = '#fff'; c.font = '800 42px Alegreya, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(KIM(), w / 2, h2 / 2 + 2); }) })); ad.rotation.x = -PI / 2; ad.position.set(0, 0, .66); ad.renderOrder = 9; uzakG.add(hl, ad); tahtaG.add(uzakG);
  }
  const k = 1 - Math.exp(-dt * 16); z.x += (z.hx - z.x) * k; z.z += (z.hz - z.z) * k; uzakG.visible = true; uzakG.position.set(z.x, .5, z.z);
}
alan.addEventListener('pointermove', e => { if (oda && acik && !mesgul && isinla(e)) imYolla(nk.x, nk.z); });
alan.addEventListener('pointerdown', e => { if (oda && acik && !mesgul && isinla(e)) imYolla(nk.x, nk.z, true); });
for (const o of ['pointerup', 'pointercancel']) alan.addEventListener(o, e => { if (oda && acik && isinla(e)) imYolla(nk.x, nk.z, true); });

/* ---------- açılış filmi ---------- */
const filmli = () => Acilis.var(v.id) && !d.izlendi && !d.bitti && !d.devir && !AZ;
async function filmOynat() {
  Atmosfer.ayar(kayit.ses, kayit.muzik); Atmosfer.basla(v); d.izlendi = true; kaydet(); document.body.classList.add('film'); goz.px = goz.pz = 0; hedefle({ ...oyunGoz(), s: BAKIS[bakisI] }); tahtaG.visible = false; $('#fses').innerHTML = svg(kayit.ses ? 'ses1' : 'ses0');
  await new Promise(bitti => {
    film = Acilis.baslat({
      sahne, kam, gok, gunes, spot, p1, p2, cizer, tahtaG, tas: tahta.tas, sayfaW: yer.w / u, oyunKam: kamerayiKur, gunesYer, gunesKur, bitti,
      poz: p => { const y = d.bitti && p === v.n - 1; return { yer: konum(p), egim: y ? -1.45 : -.3, ic: y ? [0, .16, .25] : [0, 0, 0] }; },
      hazirla() { for (const o of [tahta.duvar, ...tahta.esyalar]) o.visible = false; tahta.carpi.forEach(g => g.visible = false); tahta.isaret.visible = false; if (tahta.kafes) tahta.kafes.visible = false; tahtaG.visible = true; this.zemin(0); },
      zemin(k) { for (const o of tahta.taban) { o.visible = k > .003; o.scale.set(.86 + .14 * k, Math.max(.001, k), .86 + .14 * k); } tahta.kenarY.material.opacity = Math.max(0, Math.min(1, k)); tahta.kenarY.visible = k > .01; },
      kabart() { Ses.sayfa(); kabart(true, false); }, kondu(p) { Ses.koy(); const y = konum(p); tozCikar(...y); }, arayuzAc() { document.body.classList.remove('film'); }
    }, v, v === GIZLI ? 50 : v === BONUS ? 52 : VAKALAR.indexOf(v), kayit.ses);
    $('#gec').focus({ preventScroll: true });
  });
  film = null; atmosSes(); if (tahta.kafes) tahta.kafes.visible = true; document.body.classList.remove('film'); alan.focus({ preventScroll: true }); alan.blur();
}
$('#gec').onclick = () => { if (film) film.atla(); };
$('#fses').onclick = () => { kayit.ses = !kayit.ses; Ses.acik = kayit.ses; kaydet(); arayuz(); $('#fses').innerHTML = svg(kayit.ses ? 'ses1' : 'ses0'); Atmosfer.ayar(kayit.ses, kayit.muzik); if (film) { film.ses(kayit.ses); Atmosfer.basla(v); } };
addEventListener('keydown', e => { if (film && e.key === 'Escape') { e.preventDefault(); film.atla(); } });
async function tekrarIzle() { if (mesgul) return; mesgul = true; secili = null; imlecGoster(null); document.body.classList.add('gecis'); await kabart(false); document.body.classList.remove('gecis'); await filmOynat(); mesgul = false; kartlar(); arayuz(); bilgi(); }

/* ---------- vaka değiştirme ve açılış ---------- */
function vakaSec(x) { Reklam.birak(); if (oda) oda.son = null; v = x; gok.color.set(Atmosfer.tonu(v)); h = M.hazirla(v); kayit.id = v.id; d = kayit.vaka[v.id] = Object.assign(bosDurum(), kayit.vaka[v.id]); gecmis = []; gelecek = []; secili = null; arac = 'yerlestir'; imlec = null; $('#baslik').textContent = v.ad; $('#sure').textContent = saat(d.sure); kaydet(); }
async function vakaAc(i) {
  const y = typeof i === 'number' ? VAKALAR[i] : i, sira = x => x === GIZLI ? 50 : x === BONUS ? 2.5 : x.gun != null ? 70 + x.gun : VAKALAR.includes(x) ? VAKALAR.indexOf(x) : 60; if (mesgul || !y) return; if (y === v) { ara = false; sekmeCiz('ifade'); return filmli() ? tekrarIzle() : undefined; } mesgul = true; ara = false; const ileri = sira(y) >= sira(v); Atmosfer.dur(.6); document.body.classList.add('gecis'); await kabart(false);
  vakaSec(y); vakaBildir(); if (oda) oda.takip = false; olcul(); $('#durum').className = ''; bilgi(); arayuz(); await yaprakCevir(ileri); tahtaKur(); await nefes(); await portreHazirla(); sekmeCiz('ifade'); await nefes(); if (filmli()) { document.body.classList.replace('gecis', 'film'); await filmOynat(); } else { document.body.classList.remove('gecis'); atmosSes(); await kabart(true); } mesgul = false; bilgi(); arayuz(); uyar(); if (d.devir === 'acik') de('Açık dosyana döndün, kaldığın yerden devam et.', 'iyi');
}
async function kitapAc(vakalar) {
  if (!v || acik || $('#ac').disabled) return; $('#ac').disabled = true; isikAyar(1); Ses.acik = kayit.ses; Ses.kapak(); document.body.classList.add('gecis'); document.body.classList.remove('kapali'); sekmeCiz('ifade');
  gozeGit({ ...oyunGoz() }, 1500); await oynat(1500, t => kapakAci(1 - t), E.ara); acik = true; olcul(false); const f = !vakalar && filmli(); if (f) { document.body.classList.replace('gecis', 'film'); await filmOynat(); } else { document.body.classList.remove('gecis'); atmosSes(); await kabart(true); } mesgul = false; $('#durum').className = ''; bilgi(); arayuz(); if (vakalar) sekmeCiz('vaka'); else uyar(); if (OGREN) dersBasla();
}
$('#ac').onclick = () => kitapAc();
async function kitapKapat() { // ana menüye dönüş
  if (mesgul || !acik) return; mesgul = true; ara = false; secili = null; arac = 'yerlestir'; imlecGoster(null); kaydet(); Atmosfer.dur(.6); document.body.classList.add('gecis'); await kabart(false); acik = false; menuCiz(); Ses.sayfa(); $('#ac').disabled = false;
  goz.px = goz.pz = 0; gozeGit(kapakGoz(), 1200); await oynat(1200, t => kapakAci(t), E.ara); document.body.classList.remove('gecis'); document.body.classList.add('kapali'); $('#ac').focus({ preventScroll: true }); esitle(); reklamAra();
}

/* ---------- ayarlar ve mağaza ----------
   Oyun Play Store'da açılınca YAYINDA true yapılır: sitede de Play düğmeleri görünür, öneri linki mağazaya gider. */
const YAYINDA = false, PAKET = 'com.platform81.odadaikikisi', PLAY = 'https://play.google.com/store/apps/details?id=' + PAKET, MAGAZA = YAYINDA || !!globalThis.Telefon;
const disari = u => globalThis.Telefon ? Telefon.ac(u) : window.open(u, '_blank', 'noopener');
function puanVer() { Ses.sec(); disari(PLAY); }
function oner() {
  Ses.sec(); const x = { text: Dil.c('Odada İki Kişi: üç boyutlu dedektiflik bulmacası. Bakalım katili bulabilecek misin?'), url: YAYINDA ? PLAY : B.SITE }; if (navigator.share && DOKUN) return navigator.share(x).catch(() => { });
  yollanan = x.text + '\n' + x.url; sor(`<h2 id="soruBaslik">Arkadaşına öner</h2><textarea readonly rows="3" id="kodA" aria-label="Öneri mesajı">${kacis(yollanan)}</textarea><button type="button" class="pet" data-c="kopya">Mesajı kopyala</button><button type="button" data-c="don">Kapat</button>`);
}
const AYAR = { ses: ['Ses', 'Müzik ve efektlerin hepsi'], muzik: ['Müzik', 'Vaka müzikleri'], hava: ['Hava olayları', 'Haritadaki yağmur ve kar'], buyuk: ['Büyük yazı', 'İfadeler ve pencereler daha iri'], renk: ['Renk desteği', 'Renkleri ayırt etmeyi kolaylaştırır'] };
const gorunumYaz = () => { document.body.classList.toggle('buyukY', !!kayit.buyuk); document.body.classList.toggle('renkY', !!kayit.renk); }; gorunumYaz();
function ayarlar() {
  const sat = (c, i, b) => `<button type="button" class="ays" data-c="${c}">${svg(i)}${b}</button>`;
  sor(`<h2 id="soruBaslik">Ayarlar</h2>${Object.entries(AYAR).map(([k, [b, y]]) => `<button type="button" class="aya" role="switch" aria-checked="${!!kayit[k]}" data-c="ay-${k}"${k === 'muzik' && !kayit.ses ? ' disabled' : ''}><span>${b}<small>${y}</small></span><i></i></button>`).join('')}<div class="ayg">${sat('ayDil', 'dil', 'Dil<small>Türkçe</small>')}${tamVar || iphone ? sat('ayTam', tamda() ? 'tam0' : 'tam1', tamAd()) : ''}${kurVar() ? sat('ayKur', 'kur', 'Uygulamayı kur') : ''}${MAGAZA ? sat('ayPuan', 'yildiz', 'Google Play’de puan ver') : ''}${sat('ayOner', 'oner', 'Arkadaşına öner')}${sat('ayGiz', 'kontrol', 'Gizlilik')}${Reklam.tercihVar() ? sat('ayRek', 'kontrol', 'Reklam tercihleri') : ''}</div><button type="button" class="pet" data-c="don">Tamam</button>`);
}
function ayarTus(c) {
  const k = c.slice(3); if (c.startsWith('ay-') && AYAR[k]) { kayit[k] = !kayit[k]; if (k === 'ses') Ses.acik = kayit.ses; kaydet(); Ses.sec(); if (k === 'buyuk' || k === 'renk') { gorunumYaz(); if (acik && !mesgul) olcul(); } else if (k === 'hava') { if (tahta) kayit.hava ? Atmosfer.kur(tahtaG, v, h) : Atmosfer.sil(); } else atmosSes(); arayuz(); ayarlar(); $(`[data-c="${c}"]`).focus(); return; }
  if (c === 'ayDil') return Dil.sec(Dil.en ? 'tr' : 'en'); if (c === 'ayGiz') return disari(B.SITE + 'gizlilik.html'); soru.close(); ({ ayRek: Reklam.tercih, ayTam: tamEkran, ayKur: kur, ayPuan: puanVer, ayOner: oner })[c]();
}

/* ---------- hesap ----------
   Google hesabına bağlanan oyuncunun ilerlemesi buluta da yazılır, yeni telefonda geri gelir (js/hesap.js). Hesapsız da oynanır. */
let bulutZ = 0, hesapNot = '';
const bulutVar = () => Hesap.kim && !ODA && !OGREN, bulutAl = () => ({ vaka: kayit.vaka, parca: kayit.parca, ozel: kayit.ozel, gun: kayit.gun || {}, snr: kayit.snr || {}, bas: kayit.bas || [], enSeri: kayit.enSeri || 0 });
const bulutKoy = y => acik || film || oda && B.bagli || document.body.classList.contains('gecis') ? null : () => { Object.assign(kayit, y); try { localStorage.setItem(ANAHTAR, JSON.stringify(kayit)); } catch { } location.reload(); }; // yalnız ana menüdeyken alınır
const esitle = () => { clearTimeout(bulutZ); bulutZ = 0; return bulutVar() ? Hesap.esitle(bulutAl, bulutKoy).then(x => { const e = $('#hsDurum'); if (e) e.textContent = hesapDurum(); return x; }) : Promise.resolve(false); };
function bulutaAz() { if (!bulutZ && globalThis.Hesap && Hesap.kim) bulutZ = setTimeout(esitle, 60000); }
document.addEventListener('visibilitychange', () => { if (document.hidden ? bulutZ : bulutVar()) esitle(); });
const hesapDurum = () => Hesap.durum === 'suruyor' ? 'Eşitleniyor...' : Hesap.durum === 'olmadi' ? 'Şu an eşitlenemedi. İnternet gelince kendiliğinden yeniden denenir.' : Hesap.kim && Hesap.kim.son ? 'İlerlemen bulutta güvende.' : 'Birazdan eşitlenecek.';
function hesapCiz(ilk) {
  const n = hesapNot ? `<p class="kotu" role="alert">${hesapNot}</p>` : ''; hesapNot = ''; const h = Hesap.kim;
  if (!h) return sor(`<h2 id="soruBaslik">${ilk ? 'İlerlemen kaybolmasın' : 'Hesap'}</h2><p>Google hesabını bağlarsan çözdüğün vakalar ve notların bulutta da saklanır. Telefonun değişse de kaldığın yerden devam edersin.</p>${n}<button type="button" class="goog" data-c="hsBag${ilk ? 'I' : ''}">${GOOGLE}Google ile devam et</button><button type="button" data-c="don">${ilk ? 'Hesapsız oyna' : 'Kapat'}${ilk ? '<small>Sonra menüdeki Hesap’tan bağlayabilirsin.</small>' : ''}</button><p class="kucuk">Adın ve e-postan yalnızca hesabını tanımak için kullanılır. <button type="button" class="bag" data-c="ayGiz">Gizlilik</button></p>`);
  sor(`<h2 id="soruBaslik">Hesap</h2><p class="hesK"><span aria-hidden="true">${kacis((h.ad || h.ep || '?')[0].toLocaleUpperCase('tr'))}</span><b>${kacis(h.ad || 'Google hesabın')}<small>${kacis(h.ep)}</small></b></p><p id="hsDurum" aria-live="polite">${hesapDurum()}</p>${n}<button type="button" class="pet" data-c="hsEs">Şimdi eşitle</button><button type="button" data-c="hsCik">Çıkış yap<small>İlerlemen bu telefonda da bulutta da kalır.</small></button><button type="button" data-c="hsSil">Hesabımı sil</button><button type="button" data-c="don">Kapat</button>`);
}
async function hesapTus(c, b) {
  const HATA = { vazgecti: '', hesapyok: 'Bu telefonda Google hesabı bulunamadı. Telefonun ayarlarından ekleyip yeniden dene.', ag: 'İnternete ulaşılamadı. Bağlantını kontrol edip yeniden dene.', hata: 'Google girişi şu an açılamadı. Biraz sonra yeniden dene.' }, bekle = y => { for (const x of soru.querySelectorAll('button')) x.disabled = true; b.textContent = y; };
  if (c === 'hsBag' || c === 'hsBagI') { bekle('Google açılıyor...'); const n = await Hesap.baglan(); hesapNot = HATA[n] || ''; if (!n) { Ses.ipucu(); const e = esitle(); hesapCiz(); return e; } if (soru.open) hesapCiz(c === 'hsBagI'); return; }
  if (c === 'hsEs') { Ses.sec(); const e = esitle(); $('#hsDurum').textContent = hesapDurum(); return e; }
  if (c === 'hsCik') { bekle('Çıkılıyor...'); await esitle(); Hesap.cik(); return hesapCiz(); }
  if (c === 'hsSil') return sor('<h2 id="soruBaslik">Hesap silinsin mi?</h2><p>Platform 81 hesabın ve buluttaki kayıtların kalıcı olarak silinir. Aynı hesapla oynadığın Harvest Express’in bulut kaydı da silinir.</p><p>Bu telefondaki ilerlemen kalır. Google hesabına bir şey olmaz.</p><button type="button" class="pet" data-c="hsVaz">Vazgeç</button><button type="button" class="kir" data-c="hsEvet">Kalıcı olarak sil</button>');
  if (c === 'hsVaz') return hesapCiz();
  if (c === 'hsEvet') { bekle('Siliniyor...'); const n = await Hesap.hesapSil(); hesapNot = n ? HATA[n] || 'Silme tamamlanmadı, yeniden dene.' : ''; if (n) return hesapCiz(); return sor('<h2 id="soruBaslik">Hesabın silindi</h2><p>Buluttaki kayıtların silindi. Bu telefondaki ilerlemen duruyor.</p><button type="button" class="pet" data-c="don">Tamam</button>'); }
}

/* ---------- ana menü ---------- */
function isikAyar(t) { for (const i of isler) if (i.anahtar === 'lamba') isler.delete(i); gok.intensity = .12 + 1.48 * t; gunes.intensity = .05 + 1.65 * t; }
function menuCiz() {
  const ilk = !Object.values(kayit.vaka).some(k => k.sure > 0 || k.izlendi || k.bitti || Object.keys(k.yer || {}).length), top = VAKALAR.filter(x => durumu(kayit.vaka[x.id]) === 'cozuldu').length, no = VAKALAR.indexOf(v) + 1;
  $('#menu').classList.toggle('ilk', ilk && !hafiza.al('odada-ogren'));
const t = (k, b, y) => `${svg(k)}<span><b>${b}</b><small>${y}</small></span><i>${svg('git')}</i>`, bir = $('#menu').classList.contains('ilk');
  $('#ac').innerHTML = t('kitap', bir ? 'Oyuna geç' : ilk ? 'İlk davaya başla' : d.bitti ? 'Kitabı aç' : 'Devam et', bir ? '1. vaka' : (no ? no + '. vaka: ' : '') + kacis(v.ad));
  $('#mOgren').innerHTML = t('ogren', bir ? 'Nasıl oynanır?' : 'Alıştırma', bir ? 'Kısa alıştırmayla başla' : 'Nasıl oynanır?');
  $('#mVaka').innerHTML = t('dosya', 'Vakalar', `${top} / ${VAKALAR.length}`); $('#mBir').hidden = $('#birlikteD').hidden;
  $('#mBir').innerHTML = t('birlikte', 'Birlikte', !oda ? 'İki kişi' : B.bagli ? 'Bağlısınız' : oda.ev ? 'Bekleniyor' : 'Bağlanıyor'); $('#mBir').classList.toggle('bagli', !!oda && B.bagli);
  if (!ODA && !OGREN) { const g = Gunluk.gunNo(), k = (kayit.gun || {})[g], o = Gunluk.ozet(kayit); $('#mGun').innerHTML = t('gunes', 'Günün davası', k ? 'Çözüldü' : Gunluk.vaka(g) ? `${Gunluk.vaka(g).n - 1} şüpheli` : ''); $('#mGun').classList.toggle('yeni', !k); $('#mKart').innerHTML = t('kart', 'Dedektif kartı', Gunluk.rutbe(o.top).ad); $('#mSon').innerHTML = t('sonsuz', 'Sınırsız', sonsuzV && !Gunluk.coz(kayit.vaka[sonsuzV.id]) ? 'Açık vaka var' : 'Yeni vaka kur'); }
  for (const x of ['#mGun', '#mKart', '#mSon']) $(x).hidden = !!ODA || OGREN;
  $('#mAyar').innerHTML = svg('ayar') + 'Ayarlar'; $('#mPuan').innerHTML = svg('yildiz') + 'Puan ver'; $('#mOner').innerHTML = svg('oner') + 'Öner'; $('#mPuan').hidden = !MAGAZA; $('#mHesap').innerHTML = svg('hesap') + 'Hesap'; $('#mHesap').hidden = !Hesap.var || !!ODA;
}
$('#mOgren').onclick = () => { Ses.sec(); location.hash = 'ogren'; location.reload(); };
$('#mVaka').onclick = () => { if (!$('#ac').disabled) kitapAc(true); else de2('Önce odaya bağlanılması gerekiyor.'); };
$('#mBir').onclick = () => { Ses.sec(); odaSor(); };
$('#mHesap').onclick = () => { Ses.sec(); hesapCiz(); }; $('#mAyar').onclick = () => { Ses.sec(); ayarlar(); }; $('#mPuan').onclick = puanVer; $('#mOner').onclick = oner;
const de2 = m => sor(`<h2 id="soruBaslik">Biraz bekle</h2><p>${m}</p><button type="button" class="pet" data-c="don">Tamam</button>`);

/* ---------- günün davası, sınırsız vaka, dedektif kartı (js/gunluk.js) ---------- */
const menudenAc = async y => { if (!y) return; if (acik) return vakaAc(y); if ($('#ac').disabled) return; kapakta(y); menuCiz(); await kitapAc(); };
function gunSor() {
  const b = Gunluk.gunNo(), y = Gunluk.vaka(b), k = kayit.gun || {}, sr = Gunluk.seri(k); if (!y) return de2('Telefonunun tarihi yanlış görünüyor. Tarihi düzeltip yeniden dene.');
  const gunler = [...Array(6)].map((_, i) => b - 1 - i).filter(g => g >= 0);
  sor(`<h2 id="soruBaslik">Günün davası</h2><p>${Gunluk.tarih(b)}. Bugün herkes aynı davayı çözüyor.${sr ? ` <b>${sr} gün üst üste çözdün.</b>` : ''}</p><button type="button" class="pet" data-c="gn-${b}">${kacis(y.ad)}<small>${y.n - 1} şüpheli${ozelAd(y)}${k[b] ? ', ' + saat(k[b][0]) + ' sürede çözüldü' : ''}</small></button><h3>Kaçırdığın günler</h3><div class="gunler">${gunler.map(g => `<button type="button" data-c="gn-${g}"${k[g] ? ' class="oldu"' : ''}>${Gunluk.tarih(g)}<small>${k[g] ? 'Çözüldü' : 'Bekliyor'}</small></button>`).join('')}</div><button type="button" data-c="don">Kapat</button>`);
}
function sonsuzSor() {
  const a = sonsuzV && !Gunluk.coz(kayit.vaka[sonsuzV.id]);
  sor(`<h2 id="soruBaslik">Sınırsız vaka</h2><p>Oyun senin için yepyeni bir vaka kurar. Her biri tek çözümlüdür.</p>${a ? `<button type="button" class="pet" data-c="sn-ac">Açık vakaya dön<small>${kacis(sonsuzV.ad)}</small></button>` : ''}<div class="gunler">${Gunluk.ZOR.map(([ad, n], i) => `<button type="button" data-c="sn-${i}">${ad}<small>${n - 1} şüpheli</small></button>`).join('')}</div><p id="snD" role="status"></p><button type="button" data-c="don">Kapat</button>`);
}
async function sonsuzKur(z) {
  if (kuruyor) return; kuruyor = true; for (const b of soru.querySelectorAll('button')) b.disabled = true; $('#snD').textContent = 'Vaka kuruluyor...'; let y = null;
  try { const it = Gunluk.yeni(z); let r, zm = performance.now(); do { r = it.next(); if (performance.now() - zm > 24) { await new Promise(q => setTimeout(q)); zm = performance.now(); } } while (!r.done); y = r.value; } finally { kuruyor = false; }
  if (!y) { sonsuzSor(); $('#snD').textContent = 'Bu sefer kurulamadı, bir daha dene.'; return; }
  const eski = sonsuzV; sonsuzV = y; y.sonsuz = true; kayit.sonsuz = y.paket; soru.close(); await menudenAc(y); if (eski && eski.id !== y.id && kayit.vaka[eski.id]) { delete kayit.vaka[eski.id]; kaydet(); }
}
function kartSor() {
  const o = Gunluk.ozet(kayit), r = Gunluk.rutbe(o.top), l = Gunluk.basarimlar(kayit), t = l.filter(b => b.tamam).length, k = (a, b) => `<div><b>${a}</b><small>${b}</small></div>`;
  sor(`<h2 id="soruBaslik">Dedektif kartı</h2><div class="rutbe">${svg('kart')}<span><b>${r.ad}</b><small>${r.sonra ? `${r.sonrakiAd} olmaya ${r.sonra} vaka kaldı` : 'En yüksek rütbe'}</small></span></div><div class="sayilar">${k(o.top, 'çözülen vaka')}${k(o.ipsiz, 'ipucusuz')}${k(o.enIyi ? saat(o.enIyi) : '-', 'en iyi süre')}${k(o.ort ? saat(o.ort) : '-', 'ortalama')}${k(o.seri, 'günlük seri')}${k(o.enSeri, 'en uzun seri')}</div><h3>Başarımlar <small>${t}/${l.length}</small></h3><div class="basL">${[...l].sort((a, b) => b.tamam - a.tamam).map(b => `<div class="${b.tamam ? 'oldu' : ''}">${svg('yildiz')}<span><b>${b.ad}</b><small>${b.yazi}</small></span><i>${b.tamam ? 'Tamam' : b.deger + '/' + b.hedef}</i></div>`).join('')}</div><button type="button" class="pet" data-c="don">Kapat</button>`);
}
function sonucPaylas() { // katili söylemez
  Ses.sec(); const g = v.gun != null, ad = g ? `Günün davası, ${Gunluk.tarih(v.gun)}` : `“${v.ad}” vakası`, url = YAYINDA ? PLAY : globalThis.Telefon ? B.DAVET : B.SITE;
  yollanan = `${Dil.c('Odada İki Kişi')}\n${Dil.c(ad)}\n⏱ ${saat(d.sure)}  🔎 ${Dil.c(d.ipucu ? d.ipucu + ' ipucu' : 'ipucusuz')}\n${Dil.c('Katili benden hızlı bulabilir misin?')}`; if (navigator.share && DOKUN) return navigator.share({ text: yollanan, url }).catch(() => { });
  yollanan += '\n' + url; sor(`<h2 id="soruBaslik">Sonucu paylaş</h2><textarea readonly rows="5" id="kodA" aria-label="Sonuç mesajı">${kacis(yollanan)}</textarea><button type="button" class="pet" data-c="kopya">Mesajı kopyala</button><button type="button" data-c="don">Kapat</button>`);
}
// Play'in kendi puan penceresi: üçüncü, on ikinci ve kırkıncı vakadan sonra. Gösterip göstermemeye Google karar verir.
function puanIste() { if (!globalThis.Telefon || !Telefon.puanIste || ODA || OGREN) return; const n = Gunluk.ozet(kayit).top, e = [3, 12, 40].filter(x => n >= x).length; if (e > (+hafiza.al('odada-puan') || 0)) { hafiza.yaz('odada-puan', String(e)); setTimeout(() => { try { Telefon.puanIste(); } catch { } }, 1500); } }
$('#mGun').onclick = () => { Ses.sec(); gunSor(); }; $('#mSon').onclick = () => { Ses.sec(); sonsuzSor(); }; $('#mKart').onclick = () => { Ses.sec(); kartSor(); };

/* ---------- öğretici ---------- */
let ders = null; // { i, yardim, G }
const dersA = () => { const a = OGRETICI.adim[ders.i]; return ders.yardim && a.yardim ? { ...a, ...a.yardim } : a; };
function dersBasla() { ders = { i: 0, yardim: false, G: null }; $('#ders').hidden = false; dersCiz(); addEventListener('pointerdown', () => { if (kayit.ses) { Atmosfer.ayar(false, kayit.muzik); atmosSes(); } }, { once: true }); } // tarayıcı ilk dokunuşa kadar ses çaldırmaz
function dersCiz() {
  const a = dersA(), N = OGRETICI.adim.length; if (ders.G) { ders.G.removeFromParent(); bosalt(ders.G); ders.G = null; } if (a.yer && arac === 'carpi') arac = 'yerlestir'; arayuz();
  $('#dersY').innerHTML = a.yaz; $('#dersN').textContent = `${ders.i + 1} / ${N}`; $('#dersI').style.width = (ders.i + 1) / N * 100 + '%'; $('#dersD').hidden = !a.dev; if (a.dev) $('#dersD').textContent = a.dev;
  document.querySelectorAll('.parla').forEach(e => e.classList.remove('parla')); const kart = a.kart !== undefined && $(`.kisi[data-p="${a.kart}"]`); if (kart) { kart.classList.add('parla'); kart.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } if (a.arac) $(`#araclar [data-a=${a.arac}]`).classList.add('parla'); if (a.dev) $('#dersD').classList.add('parla');
  if (a.kare) { const G = ders.G = new T.Group(); for (const c of a.kare) { const m = new T.Mesh(new T.PlaneGeometry(.94, .94), new T.MeshBasicMaterial({ color: a.renk || '#ffd23f', transparent: true, depthTest: false, depthWrite: false })); m.rotation.x = -PI / 2; m.position.set(kx(c), .1, kz(c)); m.renderOrder = 4; G.add(m); if (!a.renk) { const f = new T.Mesh(new T.RingGeometry(.57, .68, 4, 1, PI / 4), new T.MeshBasicMaterial({ color: '#ffd23f', depthTest: false, transparent: true })); f.rotation.x = -PI / 2; f.position.copy(m.position); f.renderOrder = 5; f.userData.cer = 1; G.add(f); } } tahtaG.add(G); }
  $('#durum').className = ''; bilgi();
}
function dersIleri() { ders.i++; ders.yardim = false; if (ders.i >= OGRETICI.adim.length) return dersKapat(); Ses.ipucu(); dersCiz(); }
function dersKapat() { if (ders.G) ders.G.removeFromParent(); ders = null; $('#ders').hidden = true; document.querySelectorAll('.parla').forEach(e => e.classList.remove('parla')); }
function dersKare(s) { const a = dersA(); if (ders.G) for (const m of ders.G.children) if (m.userData.cer) m.scale.setScalar(1 + Math.sin(s * 5) * .06); else m.material.opacity = a.renk ? .4 : .32 + Math.sin(s * 5) * .16; if (!mesgul && surukle == null && a.bit && a.bit({ secili, arac, yer: d.yer, carpi: d.carpi, bitti: d.bitti })) dersIleri(); else if (d.bitti) dersKapat(); }
function dersYer(p, c) {
  const a = dersA(); if (a.yer && a.yer[0] === p && a.yer[1] === c) return true; if (d.yer[p] === c) return true;
  if (a.yer && a.yer[0] === p && a.yardim && !ders.yardim) { ders.yardim = true; dersCiz(); }
  de(!a.yer ? 'Önce yukarıdaki adımı bitirelim.' : a.yer[0] !== p ? `Şimdi sıra ${v.kisiler[a.yer[0]].ad} adlı kişide.` : `${v.kisiler[p].ad} oraya uymuyor.`, 'kotu'); return false;
}
function dersCik(hemen) { if (hemen) try { sessionStorage.setItem('odada-hemen', '1'); } catch { } location.replace(location.pathname + location.search); }
$('#dersD').onclick = () => { if (ders && dersA().dev && !mesgul) dersIleri(); }; $('#dersC').onclick = () => dersCik();
let bk; addEventListener('resize', () => { clearTimeout(bk); bk = setTimeout(() => { if (v) olcul(); }, 120); cizer.setSize(innerWidth, innerHeight, false); });

/* ---------- hız ----------
   Hareket varken tam hız; hiçbir şey oynamıyorsa telefonda yarı hız ve seyrek gölge. Cihaz yetişemezse çözünürlük kademeli iner. */
let sonKare = 0, sonDok = 0, kareNo = 0, sonEn = ""; for (const o of ['pointerdown', 'pointermove', 'keydown', 'wheel']) addEventListener(o, () => { sonDok = performance.now(); }, { passive: true });
const nefes = () => new Promise(r => requestAnimationFrame(() => setTimeout(r, 0))); // uzun işlerin arasında ekrana soluk aldırır
async function portreHazirla(y = v) { for (const k of y.kisiler) { if (y !== v) return; if (!portreler[anahtarP(k)]) { portre(k); await nefes(); } } }
const ORAN = [1, .78, .6], hiz = { son: 0, t: 0, n: 0, k: 0, once: 0, dur: false };
function hizOlc(z) {
  const f = z - hiz.son; hiz.son = z; if (hiz.dur || f > 250 || f <= 0 || mesgul && !film) return; hiz.t += f; if (++hiz.n < 90) return; const o = hiz.t / hiz.n; hiz.t = hiz.n = 0;
  const ayar = k => { hiz.k = k; cizer.setPixelRatio(ORAN_TAM * ORAN[k]); };
  if (hiz.once && o > hiz.once * .88) { ayar(Math.max(0, hiz.k - 1)); hiz.dur = true; } else if (o > 26 && hiz.k < ORAN.length - 1) { hiz.once = o; ayar(hiz.k + 1); } else hiz.once = 0; // işe yaramadıysa (pil tasarrufu gibi) geri al
}

function dongu(z) {
  requestAnimationFrame(dongu); hizOlc(z); const canli = isler.size || film || Sorgu.acik || surukle != null || secili != null || performance.now() - sonDok < 500 || !!(oda && oda.uzak.hx !== undefined);
  const en = cizer.domElement.width + "x" + cizer.domElement.height; if (en === sonEn && z - sonKare < (canli || !DOKUN ? 10.5 : 28)) return; sonEn = en; // boyut değişince tuval silinir, kare atlanmaz
  sonKare = z; cizer.shadowMap.needsUpdate = !!canli || ++kareNo % 3 === 0; const dt = Math.min(.05, (z - simdi) / 1000); simdi = z; const s = z / 1000;
  for (const i of [...isler]) { if (!isler.has(i)) continue; const t = Math.min(1, (performance.now() - i.b) / i.sure); if (t < 0) continue; i.f(t >= 1 ? i.e(1) : i.e(t)); if (t >= 1) { isler.delete(i); i.bit(); } }
  if (Sorgu.acik) return Sorgu.kare(); const W = goz.x1 - goz.x0; if (!AZ && !film) { goz.px += (fx * W * .1 - goz.px) * .06; goz.pz += (fz * W * .05 - goz.pz) * .06; }
  if (tahta && tahtaG.visible && !film) tahta.tas.forEach((f, p) => {
    const q = f.userData, sc = p === secili;
    const uz = oda && oda.uzak.s === p && p !== surukle; if (uz) { q.hx = oda.uzak.x; q.hz = oda.uzak.z; }
    if (p === surukle || uz) { const x = q.hx, k = 1 - Math.exp(-dt * 18), ex = f.position.x; f.position.x += (x - ex) * k; f.position.z += (q.hz - f.position.z) * k; f.position.y += (.62 - f.position.y) * k; f.ic.rotation.z += (Math.max(-.5, Math.min(.5, (ex - x) * -.9)) - f.ic.rotation.z) * .25; f.kol.rotation.x = -1.2 + Math.sin(s * 14) * .3; return; }
    if (AZ || (d.bitti && p === v.n - 1)) return;
    const n = Math.sin(s * 1.9 + q.faz); f.ic.scale.y = .98 * (v.kisiler[p].boy || 1) * (1 + n * .012); f.bas.rotation.y = Math.sin(s * .55 + q.faz * 2) * .32 * (sc ? .2 : 1); f.bas.rotation.x = n * .03; f.bas.rotation.z = sc ? Math.sin(s * 5) * .1 : 0;
    const j = (s + q.jest * 3) % 9; f.kol.rotation.x = sc ? -.7 + Math.sin(s * 7) * .35 : j < 1.4 ? -Math.sin(j / 1.4 * PI) * .85 : n * .05; if (sc && !q.ucus) f.ic.position.y = Math.abs(Math.sin(s * 4.5)) * .13; else if (f.ic.position.y) f.ic.position.y *= .7;
    if (d.bitti && tahta.kafes && p === katil()) f.ic.rotation.z = Math.sin(s * 9) * .02;
  });
  if (tahta && tahta.parca && !film) { const g = tahta.parca; g.rotation.y = s * .9; g.position.y = .22 + Math.sin(s * 2.4) * .05; g.hl.material.opacity = .32 + Math.sin(s * 3.6) * .2; }
  if (ders) dersKare(s);
  if (tahta && !film) uzakKare(dt); const cakan = tahtaG.visible && !(film && !film.kapanis) ? Atmosfer.kare(s, dt) : 0; if (!film && !document.body.classList.contains('final') && acik) gok.intensity = 1.6 + cakan * 1.3;
  if (film) film.kare(); else kamerayiKur(); cizer.render(sahne, kam);
}

(async () => {
  Ses.acik = kayit.ses;
  try { await Promise.all(['40px Abril', '600 20px Caveat', '400 17px Alegreya', '700 17px Alegreya', '800 17px Alegreya'].map(f => document.fonts.load(f, 'AaİışğĞŞ'))); } catch { }
  await Studyo.durgun; // stüdyo açılışının hareketi bitsin, ağır işler ondan sonra
  const gunLink = /^#gun\b/.test(location.hash) && !ODA; if (gunLink) history.replaceState(null, '', location.pathname + location.search);
  { const m = location.hash.match(/^#dava=(.+)/), y = m && await Atolye.koddan(m[1]); if (y) { ozelEkle(y); kayit.id = y.id; history.replaceState(null, '', location.pathname + location.search); } }
  vakaSec((kayit.id !== 'gizli' || gizliAcik() || durumu(kayit.vaka.gizli)) && bul(kayit.id) || VAKALAR[0]); olcul(); tahtaKur(); tahtaG.visible = false; arayuz(); requestAnimationFrame(dongu);
  menuCiz(); kapakYer(); isikAyar(0); await Studyo.bitti; document.body.classList.add('hazir'); oynat(1500, t => { gok.intensity = .12 + 1.48 * t; gunes.intensity = .05 + 1.65 * t; }, E.ara, 250, 'lamba'); // masa lambası yanar
  $('#tekG').onclick = () => { location.hash = 'tek'; location.reload(); };
  if (LINKTEN && LINKTEN === hafiza.al('odada-oda')) { // kendi linkine tıkladı: oda başka sekmede açık değilse sahibi olarak aç
    let dolu = false; try { dolu = (await navigator.locks.query()).held.some(l => l.name === 'odada-oda'); } catch { } if (!dolu) { hafiza.yaz('odada-konuk', ''); hafiza.yaz('odada-oda-kapali', ''); location.replace(location.pathname + location.search); return; }
  } else if (LINKTEN) hafiza.yaz('odada-konuk', LINKTEN);
  if (ODA) { $('#ac').disabled = true; $('#girisY').textContent = DURUM.baglaniyor; $('#girisT').hidden = false; odaAc(false, ODA); } else { if (TEKBASINA && !OGREN) history.replaceState(null, '', location.pathname + location.search); if (!OGREN && hafiza.al('odada-oda') && !hafiza.al('odada-oda-kapali') && B.olur()) kilitle(odamiAc); }
  if (/[#&]deneme$/.test(location.hash)) globalThis.__oyun = { get v() { return v; }, get d() { return d; }, get u() { return u; }, goz, yer: () => yer, cozum, katil, yerlestir, vakaAc, suclaBasla, sucla, get mesgul() { return mesgul; }, get film() { return film; }, cizer, sorgula, parcaAl, isikDene, bul, get tahta() { return tahta; }, get kayit() { return kayit; }, get oda() { return oda; }, duzD, sec, carpiDegis, kaldir, tasGit, get gecmis() { return gecmis; }, get acik() { return acik; }, get ders() { return ders; }, get arac() { return arac; }, kitapKapat, kaydet, final, karanlikMi, ipucuVer, ozeller, kalanlar, sonsuzKur, gunSor, get sonsuz() { return sonsuzV; }, tasEkran: (x, z) => [yer.cx + x * u, yer.cy + z * u], kx: c => kx(c), kz: c => kz(c) };
  if (!oda && !ODA && !OGREN && Gunluk.ozet(kayit).top) Reklam.hazirla(); // ilk vaka çözülene kadar reklam hizmeti hiç başlamaz
  if (OGREN) history.replaceState(null, '', location.pathname + location.search);
  let hemen = OGREN; try { hemen = hemen || !ODA && sessionStorage.getItem('odada-hemen') === '1'; sessionStorage.removeItem('odada-hemen'); } catch { } if (hemen) kitapAc(); else if (gunLink) setTimeout(gunSor, 1200); else if (Hesap.var && !ODA && !OGREN) { if (Hesap.kim) esitle(); else if (!hafiza.al('odada-hesap-soruldu') && !LINKTEN) { hafiza.yaz('odada-hesap-soruldu', '1'); setTimeout(() => { if (!acik && !soru.open && !document.body.classList.contains('gecis')) hesapCiz(true); }, 1700); } }
})();
}
