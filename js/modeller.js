// Üç boyutlu modeller: hepsi kodla üretilir, dışarıdan dosya yüklenmez.
// Yigin, birçok küçük parçayı köşe renkleriyle tek ağa birleştirir (hızlı çizim için).
globalThis.Modeller = (() => {
  const T = THREE, PI = Math.PI;
  const mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: .72, metalness: .02 });
  const matIsik = new T.MeshBasicMaterial({ vertexColors: true });
  const _m = new T.Matrix4(), _q = new T.Quaternion(), _e = new T.Euler(), _c = new T.Color(), _v = new T.Vector3(), _o = new T.Vector3();
  const _n = new T.Matrix3(), duzle = geo => { if (!geo._duz) { const g = geo.index ? geo.toNonIndexed() : geo; geo._duz = [g.attributes.position.array, g.attributes.normal.array]; } return geo._duz; }; // parça dizileri bir kez açılır
  class Yigin {
    constructor() { this.u = 0; this.P = new Float32Array(6000); this.N = new Float32Array(6000); this.C = new Float32Array(6000); }
    // k: konum [x,y,z], d: dönüş [x,y,z], o: ölçek
    ekle(geo, renk, k = [0, 0, 0], d = [0, 0, 0], o = [1, 1, 1]) {
      if (typeof o === 'number') o = [o, o, o];
      const [p, q] = duzle(geo), L = p.length; if (this.u + L > this.P.length) { const b = Math.max(this.u + L, this.P.length * 2); for (const a of ['P', 'N', 'C']) { const y = new Float32Array(b); y.set(this[a].subarray(0, this.u)); this[a] = y; } }
      const m = _m.compose(_v.set(...k), _q.setFromEuler(_e.set(...d)), _o.set(...o)).elements, r = _n.getNormalMatrix(_m).elements, P = this.P, N = this.N, C = this.C; _c.set(renk); const cr = _c.r, cg = _c.g, cb = _c.b;
      for (let i = 0, j = this.u; i < L; i += 3, j += 3) {
        const x = p[i], y = p[i + 1], z = p[i + 2], a = q[i], b = q[i + 1], c = q[i + 2]; P[j] = m[0] * x + m[4] * y + m[8] * z + m[12]; P[j + 1] = m[1] * x + m[5] * y + m[9] * z + m[13]; P[j + 2] = m[2] * x + m[6] * y + m[10] * z + m[14];
        const X = r[0] * a + r[3] * b + r[6] * c, Y = r[1] * a + r[4] * b + r[7] * c, Z = r[2] * a + r[5] * b + r[8] * c, h = 1 / (Math.sqrt(X * X + Y * Y + Z * Z) || 1); N[j] = X * h; N[j + 1] = Y * h; N[j + 2] = Z * h; C[j] = cr; C[j + 1] = cg; C[j + 2] = cb;
      }
      this.u += L; return this;
    }
    ag(isik) {
      const g = new T.BufferGeometry();
      for (const [a, v] of [['position', this.P], ['normal', this.N], ['color', this.C]]) g.setAttribute(a, new T.BufferAttribute(v.slice(0, this.u), 3));
      const m = new T.Mesh(g, isik ? matIsik : mat); m.castShadow = !isik; m.receiveShadow = !isik; return m;
    }
    get bos() { return !this.u; }
  }
  const bellek = {}, tut = (k, f) => bellek[k] || (bellek[k] = f());
  const kutu = (w, h, d) => tut('k' + [w, h, d], () => {
    const r = Math.min(w, h, d) * .18, s = new T.Shape(), a = w / 2 - r, b = h / 2 - r;
    s.moveTo(-a, -b); s.lineTo(a, -b); s.lineTo(a, b); s.lineTo(-a, b); s.closePath();
    const g = new T.ExtrudeGeometry(s, { depth: Math.max(.001, d - 2 * r), bevelThickness: r, bevelSize: r, bevelSegments: 2, curveSegments: 1 });
    g.translate(0, 0, -(d - 2 * r) / 2); return g;
  });
  const sil = (a, b, h, n = 18) => tut('s' + [a, b, h, n], () => new T.CylinderGeometry(a, b, h, Math.max(a, b) < .07 ? Math.min(n, 10) : n));
  const kure = r => tut('u' + r, () => r < .06 ? new T.SphereGeometry(r, 10, 7) : r < .16 ? new T.SphereGeometry(r, 14, 10) : new T.SphereGeometry(r, 18, 14));
  const yari = r => tut('y' + r, () => new T.SphereGeometry(r, 20, 10, 0, PI * 2, 0, PI / 2));
  const koni = (r, h, n = 18) => tut('o' + [r, h, n], () => new T.ConeGeometry(r, h, n));
  const halka = (r, t, a = PI * 2) => tut('h' + [r, t, a], () => new T.TorusGeometry(r, t, 8, 24, a));
  const kapsul = (r, h) => tut('p' + [r, h], () => new T.CapsuleGeometry(r, h, 5, 12));
  const torna = (ad, pts) => tut('t' + ad, () => new T.LatheGeometry(pts.map(p => new T.Vector2(...p)), 26));
  const koyu = (c, k) => '#' + new T.Color(c).multiplyScalar(k).getHexString();
  const AHSAP = '#9a6238', AHSAP2 = '#6d4126', PIRINC = '#cf9f4a', DEMIR = '#5a626b';

  // ---- eşyalar: kare ortası (0,0,0), ön yüz +z ----
  const ESYA = {
    s(y, g, r) { const c = '#a86a3d'; for (const x of [-.19, .19]) { y.ekle(kutu(.06, .3, .06), c, [x, .15, .19]); y.ekle(kutu(.06, .72, .06), c, [x, .36, -.22]); } y.ekle(kutu(.5, .07, .48), c, [0, .3, 0]); y.ekle(kutu(.42, .05, .4), r, [0, .345, 0]); for (const h of [.5, .65]) y.ekle(kutu(.4, .09, .04), c, [0, h, -.22]); },
    k(y, g, r) { const c = r; y.ekle(kutu(.84, .24, .72), c, [0, .15, .02]); y.ekle(kutu(.84, .5, .2), koyu(c, .85), [0, .38, -.32]); for (const x of [-.36, .36]) y.ekle(kutu(.16, .4, .72), koyu(c, .9), [x, .22, .02]); y.ekle(kutu(.52, .09, .52), koyu(c, 1.25), [0, .29, .07]); },
    b(y) { const c = '#b98552'; for (const x of [-.34, .34]) y.ekle(kutu(.07, .26, .4), DEMIR, [x, .13, 0]); for (const z of [-.14, 0, .14]) y.ekle(kutu(.88, .05, .12), c, [0, .28, z]); for (const h of [.44, .57]) y.ekle(kutu(.88, .1, .04), c, [0, h, -.23], [-.12, 0, 0]); },
    y(y, g, r) { y.ekle(kutu(.8, .16, .92), AHSAP2, [0, .1, 0]); y.ekle(kutu(.76, .14, .86), '#f3efe6', [0, .22, 0]); y.ekle(kutu(.8, .12, .58), r, [0, .26, .16]); y.ekle(kutu(.8, .05, .12), koyu(r, 1.4), [0, .31, -.1]); y.ekle(kutu(.5, .12, .2), '#ffffff', [0, .32, -.3]); y.ekle(kutu(.86, .56, .07), AHSAP, [0, .28, -.45]); },
    M(y, g) { y.ekle(sil(.42, .4, .06, 28), AHSAP, [0, .46, 0]); y.ekle(sil(.36, .36, .012, 28), '#f0e7d8', [0, .497, 0]); y.ekle(sil(.05, .08, .42), AHSAP2, [0, .22, 0]); y.ekle(sil(.2, .24, .05), AHSAP2, [0, .03, 0]); y.ekle(sil(.055, .04, .08), '#d7263d', [.13, .54, .08]); y.ekle(sil(.1, .1, .012), '#ffffff', [.13, .508, .08]); y.ekle(kutu(.2, .035, .14), '#2f7f86', [-.13, .52, -.05], [0, .4, 0]); y.ekle(kutu(.18, .03, .13), '#e9b44c', [-.12, .553, -.05], [0, .1, 0]); },
    B(y) { y.ekle(sil(.2, .14, .28), '#c75f3e', [0, .15, 0]); y.ekle(sil(.22, .22, .06), '#d9734f', [0, .29, 0]); y.ekle(sil(.18, .18, .02), '#3b2a20', [0, .32, 0]); for (let i = 0; i < 11; i++) { const a = i * 2.4, r = .1 + (i % 3) * .055; y.ekle(kure(.1), i % 2 ? '#3f8f4f' : '#5fae57', [Math.cos(a) * r, .48 + (i % 4) * .09, Math.sin(a) * r], [Math.sin(a) * .8, 0, -Math.cos(a) * .8], [.55, 1.7, .55]); } },
    R(y) { y.ekle(kutu(.9, .95, .34), AHSAP2, [0, .48, -.24]); const r = ['#c4313f', '#2f7f86', '#e9b44c', '#efe7da', '#5a4a8a', '#5fae57', '#d9734f']; for (let s = 0; s < 3; s++) { y.ekle(kutu(.8, .25, .03), '#3a2115', [0, .2 + s * .28, -.075]); for (let i = 0; i < 9; i++) if ((i * 7 + s * 3) % 10) y.ekle(kutu(.065, .16 + ((i * 5 + s) % 4) * .02, .1), r[(i * 3 + s * 2) % 7], [-.34 + i * .085, .18 + s * .28, -.05]); } y.ekle(kutu(.94, .05, .38), AHSAP, [0, .96, -.24]); },
    O(y, g) { y.ekle(kutu(.86, .56, .7), '#dfe3e3', [0, .28, -.05]); y.ekle(kutu(.88, .04, .72), '#39424a', [0, .58, -.05]); y.ekle(kutu(.6, .28, .03), '#2a3138', [0, .26, .31]); g.ekle(kutu(.5, .18, .02), '#ff9b42', [0, .25, .325]); for (const x of [-.2, .2]) { y.ekle(halka(.12, .015), '#11161a', [x, .61, -.05], [PI / 2, 0, 0]); } y.ekle(sil(.15, .14, .17), '#c4313f', [-.2, .7, -.05]); y.ekle(sil(.16, .16, .02), koyu('#c4313f', .8), [-.2, .79, -.05]); y.ekle(kure(.025), '#111', [-.2, .82, -.05]); for (const x of [-.25, -.08, .08, .25]) y.ekle(sil(.03, .03, .03), PIRINC, [x, .48, .31], [PI / 2, 0, 0]); },
    F(y) { const g = torna('fici', [[0, 0], [.25, 0], [.31, .17], [.33, .33], [.31, .49], [.25, .66], [0, .66]]); y.ekle(g, '#a4683a'); for (const [h, r] of [[.13, .3], [.33, .335], [.53, .3]]) y.ekle(halka(r, .018), DEMIR, [0, h, 0], [PI / 2, 0, 0]); y.ekle(sil(.23, .23, .01), '#c08a55', [0, .665, 0]); },
    S(y) { y.ekle(kutu(.74, .5, .62), '#b98552', [0, .26, 0]); for (const x of [-.32, .32]) y.ekle(kutu(.09, .53, .66), '#8a5a33', [x, .265, 0]); y.ekle(kutu(.78, .07, .66), '#c99762', [0, .53, 0]); y.ekle(kutu(.12, .13, .04), PIRINC, [0, .42, .33]); },
    P(y) { y.ekle(kutu(.9, .74, .4), '#22191c', [0, .4, -.22]); y.ekle(kutu(.9, .1, .3), '#2d2226', [0, .42, .1]); y.ekle(kutu(.8, .03, .16), '#fbf8f0', [0, .485, .14]); for (let i = 0; i < 9; i++) if (i % 7 !== 2 && i % 7 !== 6) y.ekle(kutu(.035, .03, .09), '#111', [-.35 + i * .085, .505, .11]); y.ekle(kutu(.3, .2, .02), '#fff8e2', [0, .72, 0], [-.3, 0, 0]); for (const x of [-.38, .38]) y.ekle(kutu(.07, .4, .07), '#22191c', [x, .2, .2]); y.ekle(kutu(.94, .05, .44), '#33282c', [0, .8, -.22]); },
    H(y) { const c = '#e9e4da'; y.ekle(kutu(.56, .26, .56), '#b8afa4', [0, .13, 0]); y.ekle(kutu(.62, .05, .62), '#cfc7bb', [0, .27, 0]); y.ekle(torna('bust', [[0, 0], [.2, 0], [.12, .1], [.19, .28], [.22, .38], [.08, .46], [.07, .54], [0, .54]]), c, [0, .29, 0], [0, 0, 0], [1, 1, .75]); y.ekle(kure(.14), c, [0, .92, 0], [0, 0, 0], [.9, 1.12, .95]); y.ekle(koni(.03, .07), c, [0, .92, .14], [.4, 0, 0]); for (let i = 0; i < 8; i++) y.ekle(kure(.05), c, [Math.cos(i * .8) * .12, 1.02, Math.sin(i * .8) * .12]); },
    V(y, g) { y.ekle(kutu(.82, .4, .56), '#4b2f36', [0, .2, 0]); y.ekle(kutu(.86, .04, .6), PIRINC, [0, .41, 0]); y.ekle(kutu(.72, .02, .46), '#7b1f32', [0, .44, 0]); for (const x of [-.38, .38]) for (const z of [-.25, .25]) y.ekle(kutu(.03, .42, .03), PIRINC, [x, .62, z]); y.ekle(kutu(.82, .03, .56), '#d8eef0', [0, .83, 0], [0, 0, 0], [1, 1, .12]); for (const z of [-.25, .25]) y.ekle(kutu(.82, .03, .03), PIRINC, [0, .83, z]); y.ekle(sil(.1, .05, .14), '#f0c24b', [-.17, .55, 0]); g.ekle(new T.OctahedronGeometry(.1), '#7fe3dc', [.16, .57, 0]); },
    A(y) { y.ekle(sil(.07, .12, .5, 10), '#7a4b2c', [0, .25, 0]); for (const [x, h, z, r, c] of [[0, .82, 0, .33, '#4f9a4b'], [-.2, .66, .1, .23, '#3f8442'], [.21, .68, .06, .22, '#5fae57'], [.02, 1.05, -.04, .22, '#74bd63'], [0, .66, .22, .18, '#5fae57']]) y.ekle(kure(r), c, [x, h, z]); for (let i = 0; i < 6; i++) y.ekle(kure(.045), '#e4572e', [Math.cos(i * 1.7) * .27, .68 + (i % 3) * .14, Math.abs(Math.sin(i * 1.7)) * .25 + .06]); },
    L(y, g) { y.ekle(sil(.18, .2, .05), PIRINC, [0, .03, 0]); y.ekle(sil(.025, .025, .8, 10), PIRINC, [0, .42, 0]); g.ekle(sil(.13, .25, .26), '#ffe2a0', [0, .88, 0]); y.ekle(halka(.25, .015), '#c4313f', [0, .75, 0], [PI / 2, 0, 0]); y.ekle(halka(.13, .015), '#c4313f', [0, 1.01, 0], [PI / 2, 0, 0]); },
    D(y) { y.ekle(kutu(.5, .34, .4), AHSAP2, [0, .17, -.1]); y.ekle(sil(.05, .05, .2), PIRINC, [0, .55, .05], [PI / 2, 0, 0]); y.ekle(halka(.25, .035), AHSAP, [0, .55, .14]); for (let i = 0; i < 4; i++) y.ekle(kutu(.72, .04, .04), '#c08a55', [0, .55, .14], [0, 0, i * PI / 4]); y.ekle(sil(.07, .07, .06), PIRINC, [0, .55, .15], [PI / 2, 0, 0]); },
    K(y) { y.ekle(kutu(.76, .76, .64), '#4d5a63', [0, .4, -.03]); y.ekle(kutu(.62, .62, .04), '#66757f', [0, .4, .3]); y.ekle(sil(.1, .1, .05), PIRINC, [-.05, .44, .335], [PI / 2, 0, 0]); y.ekle(halka(.1, .015), PIRINC, [.17, .44, .35]); y.ekle(kutu(.2, .025, .025), PIRINC, [.17, .44, .35], [0, 0, .7]); for (const x of [-.3, .3]) y.ekle(kutu(.1, .05, .5), '#2d353b', [x, .02, 0]); },
    N(y, g) { const c = '#c9bfb2'; for (const x of [-.34, .34]) y.ekle(kutu(.2, .62, .5), c, [x, .31, -.14]); y.ekle(kutu(.9, .2, .5), c, [0, .66, -.14]); y.ekle(kutu(.98, .06, .58), '#e8e0d5', [0, .79, -.12]); y.ekle(kutu(.5, .56, .06), '#2b1a16', [0, .28, -.32]); y.ekle(sil(.045, .045, .4, 8), AHSAP2, [0, .07, 0], [0, 0, PI / 2]); y.ekle(sil(.045, .045, .36, 8), AHSAP, [0, .13, -.06], [0, .5, PI / 2]); for (const [x, h, c2] of [[0, .34, '#ff7a2a'], [-.11, .24, '#ff9b42'], [.11, .26, '#ff9b42'], [0, .2, '#ffe08a']]) g.ekle(koni(.09, h, 8), c2, [x, .14 + h / 2, c2 === '#ffe08a' ? .04 : -.03]); y.ekle(sil(.05, .035, .1), '#2f7f86', [-.3, .87, -.1]); y.ekle(kure(.06), '#e9b44c', [.28, .87, -.1]); },
    W(y) { y.ekle(kutu(.62, 1, .07), PIRINC, [0, .56, -.1], [-.08, 0, 0]); y.ekle(kutu(.52, .88, .03), '#bfe3e6', [0, .565, -.058], [-.08, 0, 0]); y.ekle(kutu(.07, .7, .015), '#ffffff', [-.08, .58, -.04], [-.08, 0, -.35]); for (const x of [-.24, .24]) y.ekle(kutu(.08, .07, .5), AHSAP2, [x, .035, 0]); },
    J(y, g) { for (let i = 0; i < 3; i++) y.ekle(sil(.02, .02, .62, 8), DEMIR, [Math.cos(i * 2.09 + .5) * .16, .28, Math.sin(i * 2.09 + .5) * .16], [Math.sin(i * 2.09 + .5) * -.5, 0, Math.cos(i * 2.09 + .5) * .5]); y.ekle(sil(.2, .15, .38), '#2c3036', [0, .7, 0], [PI / 2 - .3, 0, 0]); g.ekle(sil(.165, .165, .02), '#fff1c0', [0, .645, .19], [PI / 2 - .3, 0, 0]); }
  };
  Object.assign(ESYA, {
    t(y) { y.ekle(sil(.24, .24, .07, 24), '#c4313f', [0, .36, 0]); y.ekle(sil(.25, .25, .03, 24), PIRINC, [0, .325, 0]); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; y.ekle(sil(.025, .03, .34, 8), AHSAP2, [Math.cos(a) * .17, .16, Math.sin(a) * .17], [Math.sin(a) * .2, 0, -Math.cos(a) * .2]); } y.ekle(halka(.17, .014), PIRINC, [0, .13, 0], [PI / 2, 0, 0]); },
    m(y) { y.ekle(kutu(.72, .15, .72), '#e0852f', [0, .075, 0]); y.ekle(kutu(.5, .03, .5), '#f6d58a', [0, .145, 0], [0, PI / 4, 0]); for (const x of [-.36, .36]) for (const z of [-.36, .36]) y.ekle(kure(.05), '#b3264a', [x, .07, z]); },
    C(y) { y.ekle(sil(.46, .42, .22, 32), '#cfc7bb', [0, .11, 0]); y.ekle(sil(.39, .39, .02, 32), '#4fb4cf', [0, .215, 0]); y.ekle(halka(.43, .035), '#e9e4da', [0, .22, 0], [PI / 2, 0, 0]); y.ekle(sil(.06, .09, .42), '#cfc7bb', [0, .38, 0]); y.ekle(sil(.22, .08, .1, 24), '#e9e4da', [0, .6, 0]); y.ekle(sil(.18, .18, .02, 24), '#7fd0e0', [0, .65, 0]); y.ekle(koni(.05, .2, 10), '#bfeaf2', [0, .74, 0]); for (let i = 0; i < 6; i++) y.ekle(kapsul(.014, .28), '#bfeaf2', [Math.cos(i * 1.047) * .24, .42, Math.sin(i * 1.047) * .24]); },
    T(y) { y.ekle(kutu(.9, .5, .5), '#a8623a', [0, .25, 0]); for (let i = 0; i < 4; i++) y.ekle(kutu(.18, .36, .03), i % 2 ? '#c4313f' : '#f3efe6', [-.32 + i * .213, .26, .255]); y.ekle(kutu(.96, .06, .58), '#d9a867', [0, .53, 0]); y.ekle(kutu(.24, .2, .22), '#4d5a63', [.26, .66, -.06]); y.ekle(kutu(.18, .08, .03), '#bfe3e6', [.26, .72, .06]); for (const [x, c] of [[-.34, '#e4572e'], [-.2, '#5fae57'], [-.06, '#e9b44c']]) { y.ekle(sil(.055, .055, .16), c, [x, .64, 0]); y.ekle(sil(.035, .035, .05), '#fff', [x, .74, 0]); } },
    G(y) { y.ekle(kutu(.5, .44, .46), AHSAP2, [0, .22, 0]); y.ekle(kutu(.54, .05, .5), AHSAP, [0, .46, 0]); y.ekle(sil(.2, .2, .025, 28), '#1d1719', [0, .5, .03]); y.ekle(sil(.06, .06, .03, 18), '#c4313f', [0, .505, .03]); y.ekle(sil(.02, .02, .3, 8), PIRINC, [.16, .62, -.14], [.3, 0, .3]); y.ekle(torna('boru', [[.02, 0], [.05, .14], [.12, .26], [.27, .36], [.25, .36], [.1, .27], [.02, .02]]), PIRINC, [.1, .7, -.16], [.85, 0, .25]); },
    U(y) { y.ekle(sil(.4, .42, .34, 14), '#a79f96', [0, .17, 0]); y.ekle(sil(.3, .3, .02, 24), '#17323a', [0, .335, 0]); y.ekle(halka(.36, .05), '#c0b8ae', [0, .34, 0], [PI / 2, 0, 0]); for (const x of [-.34, .34]) y.ekle(kutu(.06, .62, .06), AHSAP2, [x, .62, 0]); y.ekle(sil(.035, .035, .7, 8), AHSAP, [0, .72, 0], [0, 0, PI / 2]); y.ekle(sil(.008, .008, .2, 6), '#e9d3a0', [0, .62, 0]); y.ekle(sil(.08, .06, .12), '#8a5a33', [0, .47, 0]); for (const s of [-1, 1]) y.ekle(kutu(.92, .04, .3), '#c4574a', [0, .98, s * .11], [s * .65, 0, 0]); },
    Z(y) { y.ekle(sil(.2, .24, .05), AHSAP2, [0, .03, 0]); y.ekle(sil(.03, .04, .32), AHSAP2, [0, .2, 0]); y.ekle(halka(.3, .02), PIRINC, [0, .62, 0], [0, 0, .4]); y.ekle(kure(.26), '#3f8fb5', [0, .62, 0]); for (const [a, b, s] of [[.3, .5, .13], [1.2, .1, .11], [2.2, .6, .1], [-.7, .2, .12], [.6, -.4, .1], [3.4, .3, .13]]) y.ekle(kure(s), '#6fae5a', [Math.sin(a) * Math.cos(b) * .2, .62 + Math.sin(b) * .2, Math.cos(a) * Math.cos(b) * .2], [0, a, 0], [1, .8, .75]); },
    Q(y, g) { y.ekle(kutu(.9, .06, .56), '#c49a63', [0, .44, 0]); for (const x of [-.38, .38]) y.ekle(kutu(.08, .42, .5), '#8a5a33', [x, .21, 0]); y.ekle(kutu(.5, .36, .06), '#2b2f36', [0, .74, -.12], [-.1, 0, 0]); g.ekle(kutu(.44, .29, .02), '#8fe0e6', [0, .745, -.085], [-.1, 0, 0]); y.ekle(kutu(.06, .12, .06), '#2b2f36', [0, .52, -.14]); y.ekle(kutu(.38, .025, .14), '#eef0f0', [-.03, .485, .13]); y.ekle(kure(.035), '#eef0f0', [.25, .49, .13], [0, 0, 0], [1, .6, 1.4]); },
    E(y) { y.ekle(kutu(.56, .22, .5), '#3f8f4f', [0, .34, -.04], [.08, 0, 0]); y.ekle(kutu(.48, .1, .42), '#6b4a2e', [0, .44, -.04], [.08, 0, 0]); for (let i = 0; i < 5; i++) y.ekle(kure(.09), i % 2 ? '#e4572e' : '#e9b44c', [-.16 + (i % 3) * .16, .52, -.14 + Math.floor(i / 3) * .2]); y.ekle(sil(.15, .15, .07, 20), '#2b2b30', [0, .15, -.3], [0, 0, PI / 2]); y.ekle(sil(.06, .06, .08, 14), '#cfd6da', [0, .15, -.3], [0, 0, PI / 2]); for (const x of [-.22, .22]) { y.ekle(kutu(.045, .045, .5), AHSAP, [x, .34, .28], [-.12, 0, 0]); y.ekle(kutu(.05, .24, .05), DEMIR, [x, .13, .16]); } },
    X(y, g) { const c = '#c8202f'; y.ekle(kutu(.62, .06, .62), koyu(c, .6), [0, .03, 0]); for (const x of [-.27, .27]) for (const z of [-.27, .27]) y.ekle(kutu(.08, 1, .08), c, [x, .54, z]); y.ekle(kutu(.64, .14, .64), c, [0, 1.08, 0]); g.ekle(kutu(.4, .07, .02), '#fff4d8', [0, 1.08, .325]); y.ekle(kutu(.46, .9, .03), '#a9dbe2', [0, .54, -.26]); for (const h of [.3, .55, .8]) y.ekle(kutu(.5, .025, .03), c, [0, h, .27]); y.ekle(kutu(.2, .28, .1), '#26262c', [0, .62, -.17]); y.ekle(sil(.3, .33, .05, 4), koyu(c, .8), [0, 1.17, 0], [0, PI / 4, 0]); }
  });
  const YUKSEK = { t: .4, m: .16, s: .37, k: .33, b: .31, y: .33, h: .03 }; // üzerinde duran kişinin zemini
  const ODARENK = { s: '#c4313f', k: '#2f7f86', y: '#5b74b8' };
  function esya(h, renk) {
    const y = new Yigin(), g = new Yigin(), G = new T.Group();
    ESYA[h](y, g, renk || ODARENK[h]); G.add(y.ag()); if (!g.bos) G.add(g.ag(true)); return G;
  }

  // ---- karakterler ----
  // robotlar: taşla aynı parçalar (ic, baş, kol), gövde ve yüz başka
  function robot(k) {
    const b = new Yigin(), bas = new Yigin(), kol = new Yigin(), r1 = k.renk, r2 = k.renk2, MT = k.ten, KOYU = '#23262b', cay = k.robot === 'demlik';
    b.ekle(torna('taban', [[0, 0], [.31, 0], [.33, .03], [.31, .07], [.24, .09], [0, .09]]), '#2b2023'); b.ekle(halka(.3, .018), r1, [0, .075, 0], [PI / 2, 0, 0]);
    if (cay) { // altlı üstlü çaydanlık: gövde su kabı, baş demlik
      for (const [x, z] of [[-.13, .08], [.13, .08], [0, -.13]]) { b.ekle(sil(.055, .055, .05, 16), KOYU, [x, .145, z], [0, 0, PI / 2]); b.ekle(sil(.025, .025, .056, 12), PIRINC, [x, .145, z], [0, 0, PI / 2]); }
      b.ekle(torna('caydan', [[0, .18], [.17, .18], [.245, .25], [.262, .36], [.22, .5], [.16, .6], [.13, .64], [0, .65]]), r1); b.ekle(halka(.252, .014), r2, [0, .3, 0], [PI / 2, 0, 0]); b.ekle(halka(.145, .02), PIRINC, [0, .63, 0], [PI / 2, 0, 0]);
      for (let i = 0; i < 9; i++) { const a = i * PI * 2 / 9 + .35; b.ekle(kure(.027), r2, [Math.sin(a) * .222, .485, Math.cos(a) * .222], [0, 0, 0], [1, 1, 1]); }
      b.ekle(sil(.085, .085, .03, 24), PIRINC, [0, .4, .245], [PI / 2 - .12, 0, 0]); b.ekle(sil(.07, .07, .034, 24), '#fffaf0', [0, .4, .247], [PI / 2 - .12, 0, 0]); b.ekle(kutu(.01, .06, .01), '#c8202f', [.014, .415, .268], [-.12, 0, -.5]);
      bas.ekle(sil(.1, .12, .06, 20), PIRINC, [0, -.17, 0]); bas.ekle(torna('demkap', [[0, -.15], [.12, -.15], [.19, -.06], [.2, .03], [.165, .12], [.12, .15], [0, .15]]), r2, [0, 0, 0], [0, 0, 0], [1, 1, .86]); bas.ekle(yari(.13), r1, [0, .14, 0], [0, 0, 0], [1, .5, 1]); bas.ekle(kure(.035), PIRINC, [0, .235, 0]);
      bas.ekle(sil(.022, .045, .2, 14), r2, [.235, .03, 0], [0, 0, -.75]); bas.ekle(halka(.085, .018), r1, [-.215, .01, 0], [0, 0, 0], [.9, 1.15, 1]);
      bas.ekle(kure(.13), KOYU, [0, .01, .092], [0, 0, 0], [1.15, .8, .72]); for (const s of [-1, 1]) { bas.ekle(kure(.03), '#7ff0dc', [s * .066, .012, .172], [0, 0, 0], [.95, 1.25, .5]); bas.ekle(kure(.01), '#ffffff', [s * .066 + .008, .028, .187]); } bas.ekle(kutu(.05, .01, .01), '#7ff0dc', [0, -.046, .176]);
    } else { // tek gözlü fındık, tek tekerin üstünde
      b.ekle(kure(.105), KOYU, [0, .17, 0]); b.ekle(halka(.11, .018), PIRINC, [0, .17, 0], [0, PI / 2, 0]); for (const s of [-1, 1]) b.ekle(kapsul(.022, .12), MT, [s * .115, .24, 0], [0, 0, s * -.25]);
      b.ekle(torna('findikg', [[0, .24], [.09, .25], [.185, .33], [.21, .45], [.185, .57], [.12, .65], [0, .67]]), r1); b.ekle(kure(.13), koyu(r1, 1.35), [0, .43, .085], [0, 0, 0], [1, 1.1, .95]); for (const [x, y, c] of [[-.045, .47, '#e63f4c'], [.045, .47, r2], [0, .4, '#7fd8f0']]) b.ekle(kure(.022), c, [x, y, .205]); b.ekle(halka(.135, .018), r2, [0, .635, 0], [PI / 2, 0, 0]);
      bas.ekle(sil(.05, .07, .08, 16), '#8f979a', [0, -.18, 0]); bas.ekle(torna('findikb', [[0, -.17], [.1, -.15], [.18, -.06], [.198, .03], [.17, .12], [.1, .17], [0, .18]]), MT); for (let i = 0; i < 9; i++) { const a = i * PI * 2 / 9; bas.ekle(koni(.055, .15, 7), i % 2 ? k.sac[1] : koyu(k.sac[1], .82), [Math.sin(a) * .15, .115, Math.cos(a) * .15 - .02], [Math.cos(a) * 2.35, 0, Math.sin(a) * -2.35]); } bas.ekle(yari(.15), k.sac[1], [0, .11, -.02], [0, 0, 0], [1.05, .6, 1.05]);
      bas.ekle(sil(.008, .008, .16, 6), KOYU, [.03, .25, -.02], [0, 0, -.2]); bas.ekle(kure(.03), '#ff5a4a', [.046, .34, -.02]);
      bas.ekle(sil(.1, .1, .05, 26), PIRINC, [0, .005, .155], [PI / 2, 0, 0]); bas.ekle(kure(.085), '#ffffff', [0, .005, .158], [0, 0, 0], [1, 1, .4]); bas.ekle(kure(.045), '#2f6fd0', [0, .005, .182], [0, 0, 0], [1, 1, .4]); bas.ekle(kure(.024), '#141018', [0, .005, .196], [0, 0, 0], [1, 1, .4]); bas.ekle(kure(.012), '#ffffff', [.018, .025, .205]);
    }
    const kis2 = (y, x, h, z, d) => { for (const s of [-1, 1]) y.ekle(kapsul(.012, .035), KOYU, [x + s * .025, h, z], [d, 0, s * .35]); }, ox = cay ? .235 : .205;
    b.ekle(kure(.045), PIRINC, [-ox, .55, .01]); b.ekle(kapsul(.024, .15), MT, [-ox - .025, .47, .03], [-.2, 0, -.2]); b.ekle(kure(.036), PIRINC, [-ox - .045, .38, .05]); kis2(b, -ox - .045, .335, .06, 0);
    kol.ekle(kure(.045), PIRINC, [.02, 0, 0]); kol.ekle(kapsul(.024, .13), MT, [.02, -.06, .055], [-.85, 0, 0]); kol.ekle(kure(.036), PIRINC, [.02, -.12, .115]); kis2(kol, .02, -.125, .16, 1.4);
    const e = (g, c, x, y, z, d) => kol.ekle(g, c, [.02 + x, -.13 + y, .15 + z], d);
    if (k.el === 'fincan') { e(sil(.032, .024, .05, 16), '#e6f4f6', 0, .05, .03); e(sil(.036, .03, .05, 16), '#a8321f', 0, .085, .03); e(sil(.07, .055, .012, 20), '#ffffff', 0, .015, .03); } else { e(halka(.05, .014), '#cfd6da', 0, .17, .03, [0, 0, 0]); e(kutu(.026, .17, .02), '#cfd6da', 0, .06, .03); }
    return bitir(b, bas, kol, cay ? 1.08 : 1, k);
  }
  function bitir(b, bas, kol, en, k) {
    const kok = new T.Group(), ic = new T.Group(); kok.add(ic); ic.add(b.ag());
    const B = bas.ag(), Kl = kol.ag(); B.position.set(0, .88, .01); B.scale.setScalar(1.06); Kl.position.set(.19 * en, .63, 0); ic.add(B, Kl);
    ic.scale.set(.98, .98 * (k.boy || 1), .98); ic.rotation.x = -.3;
    return Object.assign(kok, { ic, bas: B, kol: Kl });
  }
  function karakter(k) {
    if (k.robot) return robot(k);
    const b = new Yigin(), bas = new Yigin(), kol = new Yigin(), en = k.en || 1, r1 = k.renk, r2 = k.renk2;
    // satranç taşı tabanı
    b.ekle(torna('taban', [[0, 0], [.31, 0], [.33, .03], [.31, .07], [.24, .09], [0, .09]]), '#2b2023'); b.ekle(halka(.3, .018), r1, [0, .075, 0], [PI / 2, 0, 0]);
    const etek = ['elbise', 'tutu'].includes(k.govde), uzun = ['palto', 'pelerin'].includes(k.govde);
    if (!etek) for (const x of [-.075, .075]) { b.ekle(kapsul(.06, .12), uzun ? '#2a2428' : koyu(k.govde === 'tulum' ? r1 : r2, .45), [x * en, .2, 0]); b.ekle(kure(.07), '#1d1719', [x * en, .11, .04], [0, 0, 0], [.9, .6, 1.35]); }
    const pr = etek ? (k.govde === 'tutu' ? [[0, .36], [.09, .36], [.31, .38], [.3, .42], [.11, .45], [.13, .58], [.15, .66], [.07, .73], [0, .74]] : [[0, .1], [.27, .1], [.25, .2], [.12, .44], [.14, .58], [.15, .66], [.07, .73], [0, .74]])
      : uzun ? [[0, .14], [.23, .14], [.21, .28], [.16, .46], [.18, .6], [.17, .67], [.07, .73], [0, .74]]
        : [[0, .26], [.15, .26], [.17, .34], [.16, .46], [.18, .6], [.17, .67], [.07, .73], [0, .74]];
    b.ekle(torna('g' + (etek ? k.govde : uzun), pr), r1, [0, 0, 0], [0, 0, 0], [en, 1, .82 * Math.min(en, 1.12)]);
    const on = .145 * Math.min(en, 1.12);
    if (k.govde === 'tutu') { for (const x of [-.05, .05]) b.ekle(kapsul(.035, .2), k.ten, [x, .22, 0]); b.ekle(halka(.29, .025), r2, [0, .4, 0], [PI / 2, 0, 0], [1, .82, 1]); }
    if (k.govde === 'elbise') { b.ekle(halka(.125, .02), r2, [0, .44, 0], [PI / 2, 0, 0], [1, .82, 1]); b.ekle(halka(.26, .018), r2, [0, .12, 0], [PI / 2, 0, 0], [1, .82, 1]); }
    if (k.govde === 'ceket' || k.govde === 'palto') { b.ekle(kutu(.09, .2, .03), k.govde === 'ceket' ? '#f7f3ea' : r2, [0, .61, on - .012], [-.12, 0, 0]); for (const s of [-1, 1]) b.ekle(kutu(.055, .2, .03), koyu(r1, .75), [s * .06, .62, on], [-.12, 0, s * .28]); b.ekle(kutu(.032, .15, .02), r2, [0, .6, on + .012], [-.12, 0, 0]); for (const h of [.4, .47]) b.ekle(kure(.016), PIRINC, [.03, h, on - .012]); }
    if (k.govde === 'palto') b.ekle(halka(.162 * en, .022), koyu(r1, .6), [0, .45, 0], [PI / 2, 0, 0], [1, .84, 1]);
    if (k.govde === 'onluk') { b.ekle(kutu(.23 * en, .3, .03), r2, [0, .39, on + .008]); b.ekle(kutu(.15, .16, .03), r2, [0, .59, on - .004], [-.1, 0, 0]); b.ekle(kutu(.1, .07, .02), koyu(r2, .82), [0, .38, on + .028]); }
    if (k.govde === 'tulum') { b.ekle(kutu(.19, .17, .03), koyu(r1, 1.18), [0, .53, on - .002]); for (const s of [-1, 1]) { b.ekle(kutu(.035, .18, .03), r2, [s * .08, .63, on - .018], [-.25, 0, 0]); b.ekle(kure(.018), PIRINC, [s * .08, .59, on + .012]); } }
    if (k.govde === 'yelek') { b.ekle(kutu(.1, .3, .03), r2, [0, .54, on - .008], [-.05, 0, 0]); b.ekle(halka(.155 * en, .02), koyu(r1, .55), [0, .36, 0], [PI / 2, 0, 0], [1, .82, 1]); }
    if (k.govde === 'pelerin') { b.ekle(torna('pel', [[.3, .1], [.27, .3], [.2, .55], [.12, .7], [.1, .7], [.18, .55], [.25, .3], [.27, .1], [.3, .1]]), r2, [0, 0, -.06], [0, 0, 0], [1, 1, .72]); b.ekle(kutu(.17, .4, .06), r1, [0, .45, .13]); b.ekle(kure(.03), PIRINC, [0, .68, .13]); }
    // sol kol gövdede sabit
    const kr = k.govde === 'yelek' || k.govde === 'tutu' ? (k.govde === 'yelek' ? r2 : k.ten) : r1;
    b.ekle(kapsul(.045, .17), kr, [-.2 * en, .54, .02], [-.15, 0, -.28]); b.ekle(kure(.05), k.ten, [-.235 * en, .41, .05]);

    // baş: yerel merkez (0,0,0)
    const S = k.sac[1], R = .185;
    bas.ekle(sil(.05, .06, .1), k.ten, [0, -.19, 0]); bas.ekle(kure(R), k.ten, [0, 0, 0], [0, 0, 0], [1, 1.05, .97]);
    for (const s of [-1, 1]) { bas.ekle(kure(.027), '#1b1416', [s * .068, .015, .165], [0, 0, 0], [.85, 1.25, .6]); bas.ekle(kure(.009), '#ffffff', [s * .068 + .008, .03, .182]); bas.ekle(kutu(.062, .016, .02), k.sac[0] === 'kel' ? '#5a4a40' : koyu(S, .7), [s * .07, .075, .168], [0, 0, s * -.12]); bas.ekle(kure(.035), k.ten, [s * .182, -.005, 0]); bas.ekle(kure(.03), koyu(k.ten, .93), [s * .105, -.045, .14], [0, 0, 0], [1, .7, .5]); }
    bas.ekle(kure(.03), koyu(k.ten, .94), [0, -.022, .185]);
    if (!(k.yuz || []).includes('sakal')) bas.ekle(kutu(.06, .014, .015), '#a03c3c', [0, -.085, .165]);
    const tepe = (o = 1) => bas.ekle(yari(R + .018), S, [0, .025, -.02], [-.28, 0, 0], [1.03 * o, 1.02 * o, 1.05 * o]);
    switch (k.sac[0]) {
      case 'kisa': tepe(); for (const x of [-.08, 0, .08]) bas.ekle(kure(.05), S, [x, .14, .1], [0, 0, 0], [1.1, .7, .8]); break;
      case 'uzun': tepe(1.03); bas.ekle(kapsul(.1, .22), S, [0, -.1, -.13], [.08, 0, 0], [1.75, 1, .8]); for (const s of [-1, 1]) bas.ekle(kapsul(.045, .2), S, [s * .175, -.09, .01], [0, 0, s * .1]); break;
      case 'topuz': tepe(); bas.ekle(kure(.09), S, [0, .23, -.06]); bas.ekle(halka(.06, .015), r2, [0, .18, -.05], [PI / 2 - .3, 0, 0]); break;
      case 'kivircik': for (let i = 0; i < 26; i++) { const a = i * 2.39996, h = 1 - i / 25 * 1.05, q = Math.sqrt(Math.max(0, 1 - h * h)); const x = Math.cos(a) * q * .2, z = Math.sin(a) * q * .2 - .03; if (z > .09 && h < .55) continue; bas.ekle(kure(.07), i % 3 ? S : koyu(S, 1.25), [x, h * .2 + .02, z]); } break;
      case 'kut': tepe(1.04); bas.ekle(torna('kut', [[.17, -.13], [.205, -.12], [.21, 0], [.2, .08], [.17, .08]]), S, [0, 0, -.035], [0, 0, 0], [1, 1, .85]); bas.ekle(kutu(.27, .06, .05), S, [0, .125, .135], [-.35, 0, 0]); break;
      case 'kuyruk': tepe(); bas.ekle(kure(.06), r2, [0, .1, -.2]); bas.ekle(kapsul(.06, .2), S, [.03, -.04, -.26], [.35, 0, .2]); break;
      case 'dagin': for (let i = 0; i < 14; i++) { const a = i * 2.4, h = .35 + (i % 5) * .14; bas.ekle(koni(.055, .15, 7), S, [Math.cos(a) * .17 * (1.15 - h), h * .22, Math.sin(a) * .16 * (1.15 - h) - .04], [Math.sin(a) * 1.1, 0, -Math.cos(a) * 1.1]); } tepe(.98); for (const s of [-1, 1]) bas.ekle(kure(.07), S, [s * .185, .03, -.04]); break;
      case 'kel': bas.ekle(torna('kelk', [[.17, -.06], [.198, -.04], [.198, .03], [.18, .05]]), S, [0, 0, -.045], [0, 0, 0], [1, 1, .85]); break;
    }
    for (const f of k.yuz || []) {
      if (f === 'gozluk') { for (const s of [-1, 1]) bas.ekle(halka(.05, .01), '#22191c', [s * .07, .015, .19]); bas.ekle(kutu(.04, .012, .012), '#22191c', [0, .02, .195]); }
      if (f === 'monokl') { bas.ekle(halka(.052, .011), PIRINC, [.07, .015, .19]); bas.ekle(sil(.004, .004, .16, 6), PIRINC, [.115, -.075, .165]); }
      const sk = k.sac[0] === 'kel' ? '#6b5a4e' : S;
      if (f === 'biyik') for (const s of [-1, 1]) bas.ekle(kure(.04), sk, [s * .035, -.06, .172], [0, 0, s * -.35], [1.35, .55, .6]);
      if (f === 'sakal') { bas.ekle(kure(.13), sk, [0, -.105, .065], [0, 0, 0], [1.05, .85, .88]); bas.ekle(kutu(.05, .014, .02), '#8d3535', [0, -.082, .182]); }
    }
    if (k.sapka) {
      const [t, c] = k.sapka, yy = .11;
      const siper = (w = .13) => bas.ekle(sil(.13, .13, .022), koyu(c, .55), [0, yy, w], [.22, 0, 0], [1.05, 1, .8]);
      switch (t) {
        case 'fotr': case 'hasir': case 'genis': { const g = t === 'genis' ? .36 : t === 'hasir' ? .32 : .275; bas.ekle(torna('br' + t, [[0, 0], [g, .012], [g, .028], [0, .03]]), c, [0, yy, -.01]); bas.ekle(torna('tac' + t, [[.185, 0], [.175, .1], [.15, .145], [0, t === 'fotr' ? .12 : .155]]), c, [0, yy + .015, -.01]); bas.ekle(halka(.183, .02), t === 'hasir' ? '#c4313f' : r2, [0, yy + .045, -.01], [PI / 2, 0, 0]); if (t === 'genis') bas.ekle(kure(.05), r2, [.17, yy + .07, .08]); break; }
        case 'silindir': bas.ekle(sil(.27, .27, .025, 26), c, [0, yy + .01, -.01]); bas.ekle(sil(.18, .165, .27, 24), c, [0, yy + .14, -.01]); bas.ekle(sil(.172, .17, .05, 24), k.renk2 === '#f3ead6' ? '#1f6b4f' : r2, [0, yy + .05, -.01], [0, 0, 0], [1.03, 1, 1.03]); break;
        case 'kaptan': case 'bekci': bas.ekle(sil(.185, .18, .07, 24), koyu(t === 'bekci' ? c : '#1f2f52', 1), [0, yy + .03, -.01]); bas.ekle(sil(.23, .19, .07, 24), c, [0, yy + .1, -.01], [.08, 0, 0]); siper(.15); bas.ekle(kure(.03), PIRINC, [0, yy + .06, .175]); break;
        case 'kasket': bas.ekle(yari(.2), c, [0, yy - .02, -.015], [0, 0, 0], [1.03, .72, 1.05]); siper(.17); break;
        case 'bere': bas.ekle(kure(.2), c, [.035, yy + .055, -.02], [0, 0, -.22], [1.12, .42, 1.1]); bas.ekle(sil(.01, .012, .05, 6), c, [.05, yy + .15, -.02]); break;
        case 'asci': bas.ekle(sil(.165, .165, .12, 22), c, [0, yy + .05, -.01]); for (let i = 0; i < 6; i++) bas.ekle(kure(.09), c, [Math.cos(i * 1.047) * .1, yy + .16, Math.sin(i * 1.047) * .1 - .01]); bas.ekle(kure(.11), c, [0, yy + .2, -.01]); break;
        case 'fes': bas.ekle(sil(.13, .165, .19, 22), c, [0, yy + .09, -.01]); bas.ekle(sil(.008, .008, .12, 6), '#1b1416', [.09, yy + .17, .06], [.6, 0, -.7]); bas.ekle(kure(.028), '#1b1416', [.135, yy + .11, .1]); break;
        case 'kep': bas.ekle(kutu(.3, .1, .2), c, [0, yy + .06, -.01]); bas.ekle(kutu(.31, .03, .21), k.renk2, [0, yy + .025, -.01]); break;
        case 'kask': bas.ekle(kure(.215), c, [0, .055, -.03], [0, 0, 0], [1, .95, 1]); bas.ekle(kutu(.04, .02, .36), r1, [0, .255, -.03]); bas.ekle(kutu(.3, .06, .06), '#2b2b30', [0, .13, .15], [-.4, 0, 0]); break;
        case 'ponpon': bas.ekle(yari(.205), c, [0, .05, -.02], [-.1, 0, 0], [1, 1.1, 1]); bas.ekle(halka(.195, .03), '#ffffff', [0, .075, -.02], [PI / 2 - .1, 0, 0]); bas.ekle(kure(.065), '#ffffff', [0, .3, -.04]); break;
        case 'dantel': for (let i = -3; i <= 3; i++) bas.ekle(kure(.04), c, [Math.sin(i * .38) * .19, .15 + Math.cos(i * .38) * .03, .05], [0, 0, 0], [1, 1.2, .5]); break;
        case 'tac': bas.ekle(halka(.13, .02), c, [0, .17, 0], [PI / 2 - .1, 0, 0]); for (let i = 0; i < 7; i++) bas.ekle(koni(.03, .1, 6), c, [Math.cos(i * .9) * .13, .22, Math.sin(i * .9) * .13]); bas.ekle(kure(.022), '#c4313f', [0, .2, .14]); break;
        case 'kurdele': for (const s of [-1, 1]) bas.ekle(koni(.06, .12, 10), c, [.1 + s * .06, .19, .05], [0, 0, s * PI / 2]); bas.ekle(kure(.03), koyu(c, .8), [.1, .19, .06]); break;
        case 'cicek': for (let i = 0; i < 5; i++) bas.ekle(kure(.035), c, [.15 + Math.cos(i * 1.257) * .045, .11 + Math.sin(i * 1.257) * .045, .1]); bas.ekle(kure(.028), '#ffffff', [.155, .11, .13]); break;
      }
    }
    // sağ kol + elindeki eşya; omuz merkezli, el (0,-.13,.13)
    kol.ekle(kapsul(.045, .13), kr, [.02, -.055, .045], [-.85, 0, 0]); kol.ekle(kure(.05), k.ten, [.02, -.13, .13]);
    const e = (g, c, x, y, z, d, o) => kol.ekle(g, c, [.02 + x, -.13 + y, .13 + z], d, o);
    switch (k.el) {
      case 'nota': e(kutu(.16, .2, .012), '#fffaf0', 0, .08, .03, [-.3, 0, .1]); for (const h of [.04, .08, .12]) e(kutu(.12, .008, .014), '#222', 0, h, .04, [-.3, 0, .1]); break;
      case 'defter': e(kutu(.15, .19, .03), '#2f7f86', 0, .06, .03, [-.4, 0, .1]); e(kutu(.12, .15, .032), '#fffaf0', 0, .066, .036, [-.4, 0, .1]); e(sil(.01, .01, .16, 6), '#e9b44c', .09, .1, .05, [0, 0, -.5]); break;
      case 'kitap': e(kutu(.17, .21, .05), '#c4313f', 0, .06, .03, [-.4, 0, .1]); e(kutu(.06, .02, .055), PIRINC, 0, .1, .035, [-.4, 0, .1]); break;
      case 'pipo': e(sil(.035, .028, .07), '#5a2f1a', 0, .05, .05); e(sil(.01, .01, .12, 6), '#22191c', -.03, .06, 0, [.9, 0, .5]); break;
      case 'oklava': e(sil(.028, .028, .34), '#d9a867', 0, .07, .02, [0, 0, .35]); for (const s of [-1, 1]) e(sil(.014, .014, .07, 8), '#8a5a33', -s * .07, .07 + s * .19, .02, [0, 0, .35]); break;
      case 'makas': for (const s of [-1, 1]) { e(kutu(.02, .2, .012), '#cfd6da', s * .02, .1, .02, [0, 0, s * .2]); e(halka(.028, .01), '#c4313f', s * -.03, -.02, .02); } break;
      case 'fincan': e(sil(.05, .035, .07), '#ffffff', 0, .06, .03); e(sil(.044, .044, .01), '#4a2a18', 0, .093, .03); e(halka(.022, .008), '#fff', .06, .06, .03); e(sil(.08, .06, .014), '#fff', 0, .02, .03); break;
      case 'durbun': for (const s of [-1, 1]) e(sil(.035, .045, .13), '#22191c', s * .045, .06, .05, [PI / 2 - .3, 0, 0]); break;
      case 'mikrofon': e(sil(.018, .014, .15, 10), '#2b2b30', 0, .05, .02); e(kure(.045), '#cfd6da', 0, .15, .02); break;
      case 'megafon': e(koni(.1, .2), '#f4f1e8', 0, .07, .09, [-PI / 2 + .3, 0, 0]); e(sil(.03, .03, .05), '#c4313f', 0, .04, -.01, [PI / 2, 0, 0]); break;
      case 'tepsi': e(sil(.15, .15, .015), '#cfd6da', .02, .06, .03); for (const [x, z] of [[-.05, 0], [.06, .02], [.02, -.06]]) { e(sil(.025, .02, .07, 10), '#b5391f', .02 + x, .1, .03 + z); } break;
      case 'kamera': e(kutu(.16, .11, .07), '#2b2b30', 0, .05, .04); e(sil(.04, .045, .06), '#8fb6c4', 0, .05, .09, [PI / 2, 0, 0]); e(kutu(.05, .03, .04), '#fff', .04, .12, .04); break;
      case 'anahtar': e(halka(.04, .012), PIRINC, 0, .03, .02); e(kutu(.02, .16, .02), PIRINC, 0, .14, .02); for (const h of [.17, .21]) e(kutu(.05, .02, .02), PIRINC, .025, h, .02); break;
      case 'canta': e(kutu(.2, .15, .08), '#7a3b2a', .02, -.12, 0); e(halka(.05, .012, PI), '#5a2a1e', .02, -.05, 0); e(kutu(.04, .03, .09), PIRINC, .02, -.1, 0); break;
      case 'ekmek': e(kapsul(.04, .22), '#c98a45', 0, .08, .02, [0, 0, .3]); for (const h of [.02, .08, .14]) e(kutu(.07, .012, .05), '#f0d29a', -(h - .08) * .3, h, .045, [0, 0, .8]); break;
      case 'pasta': e(sil(.13, .13, .012), '#fff', .02, .04, .04); e(sil(.1, .1, .08), '#f7dfe6', .02, .09, .04); e(sil(.102, .102, .02), '#c4313f', .02, .09, .04); e(kure(.028), '#c4313f', .02, .15, .04); break;
      case 'paket': e(kutu(.24, .16, .2), '#c99762', .01, .05, .06); e(kutu(.05, .165, .205), '#e9b44c', .01, .05, .06); break;
      case 'cuval': e(kure(.13), '#e6d8bb', .06, .02, .02, [0, 0, 0], [.95, 1.15, .8]); e(koni(.05, .08, 8), '#d4c29c', .06, .19, .02, [PI, 0, 0]); break;
      case 'kurek': e(sil(.015, .015, .55, 8), '#b98552', 0, .1, .02); e(kutu(.17, .2, .02), '#d9a867', 0, .42, .02); break;
      case 'kepce': e(sil(.012, .012, .26, 8), '#cfd6da', 0, .1, .02); e(yari(.055), '#cfd6da', 0, .24, .03, [PI, 0, 0]); break;
      case 'fener': e(sil(.03, .03, .13), '#2b2b30', 0, .04, .05, [PI / 2, 0, 0]); e(sil(.055, .035, .06), '#f2c14e', 0, .04, .13, [PI / 2, 0, 0]); e(sil(.045, .045, .01), '#fff7d0', 0, .04, .163, [PI / 2, 0, 0]); break;
      case 'firca': e(sil(.012, .012, .2, 8), '#b98552', 0, .08, .02, [0, 0, -.2]); e(koni(.025, .07, 8), '#2f7f86', .03, .21, .02, [0, 0, -.2]); break;
      case 'palet': e(sil(.13, .13, .015), '#d9a867', .02, .07, .05, [.7, 0, 0], [1.1, 1, .85]); ['#c4313f', '#2f7f86', '#e9b44c', '#fff'].forEach((c, i) => e(kure(.022), c, .02 + Math.cos(i * 1.3) * .08, .085 - Math.sin(i * 1.3) * .035, .06 + Math.sin(i * 1.3) * .05)); break;
      case 'bayrak': e(sil(.01, .01, .42, 6), '#8a5a33', 0, .15, .02); e(koni(.08, .2, 3), '#c4313f', .1, .3, .02, [0, 0, -PI / 2], [1, 1, .2]); break;
      case 'baton': for (const x of [0, .05]) { e(sil(.01, .01, .55, 6), '#e63f4c', x, 0, .02, [0, 0, x]); e(halka(.035, .008), '#222', x, -.23, .02, [PI / 2, 0, 0]); } break;
      case 'kart': [-.3, 0, .3].forEach((a, i) => { e(kutu(.09, .14, .008), '#fffdf6', -a * .15, .08, .03 + i * .01, [-.2, 0, a]); e(kure(.016), i % 2 ? '#c4313f' : '#111', -a * .15, .08, .038 + i * .01); }); break;
      case 'ip': e(halka(.08, .025), '#e9d3a0', .02, -.02, .03, [.3, .3, 0]); e(halka(.07, .02), '#d4b678', .02, -.03, .055, [.2, .3, 0]); break;
      case 'cicek': e(sil(.01, .01, .14, 6), '#3f8f4f', 0, .06, .02); for (let i = 0; i < 6; i++) e(kure(.032), i % 2 ? '#d7263d' : '#ff8fa8', Math.cos(i * 1.05) * .045, .16 + (i % 2) * .03, .02 + Math.sin(i * 1.05) * .045); break;
      case 'halter': e(sil(.018, .018, .36, 8), '#cfd6da', .02, .04, .03, [0, 0, PI / 2]); for (const s of [-1, 1]) e(sil(.09, .09, .06), '#2b2b30', .02 + s * .16, .04, .03, [0, 0, PI / 2]); break;
      case 'degnek': e(sil(.013, .013, .32, 8), '#16121a', 0, .1, .04, [.3, 0, -.2]); e(kure(.02), '#fff', .032, .255, .09); break;
      case 'bilet': e(kutu(.16, .09, .01), '#e9b44c', 0, .08, .03, [-.2, 0, .3]); e(kutu(.16, .09, .01), '#fff3dc', .03, .1, .02, [-.2, 0, -.1]); break;
      case 'gitar': e(kure(.1), '#c9722e', -.06, .0, .06, [0, 0, .5], [1, 1.1, .4]); e(kure(.075), '#c9722e', -.01, .1, .06, [0, 0, .5], [1, 1, .45]); e(sil(.03, .03, .01), '#2a1a12', -.04, .04, .1, [PI / 2, 0, 0]); e(kutu(.03, .3, .03), '#5a2f1a', .1, .26, .06, [0, 0, -.45]); e(kutu(.05, .07, .03), '#22191c', .175, .41, .06, [0, 0, -.45]); break;
      case 'olta': e(sil(.01, .016, .75, 8), '#8a5a33', .03, .3, .06, [.35, 0, -.12]); e(sil(.003, .003, .5, 5), '#ffffff', .07, .38, .26); e(kure(.035), '#c8202f', .07, .12, .26); break;
      case 'top': e(kure(.11), '#ffffff', .03, .06, .05); for (const [x, y2, z] of [[0, 0, .1], [.08, .05, .05], [-.08, .04, .05], [0, .1, .02], [.05, -.08, .05], [-.05, -.08, .05]]) e(kure(.035), '#22191c', .03 + x, .06 + y2, .05 + z * .82, [0, 0, 0], [1, 1, .8]); break;
      case 'kova': e(sil(.1, .075, .15), '#8fb6c4', .03, -.12, .02); e(sil(.09, .09, .01), '#4fb4cf', .03, -.05, .02); e(halka(.09, .009, PI), '#5a626b', .03, -.045, .02); break;
      case 'balon': ['#c8202f', '#2f7f86', '#e9b44c'].forEach((c, i) => { const x = (i - 1) * .13, h = .52 + (i % 2) * .12; e(kure(.1), c, x + .04, h, .02, [0, 0, 0], [1, 1.2, 1]); e(sil(.003, .003, h - .1, 5), '#ffffff', x * .5 + .04, h / 2 - .02, .02, [0, 0, -x * .9]); }); break;
      case 'kilic': e(kutu(.03, .38, .012), '#dfe6ea', 0, .24, .02, [0, 0, -.12]); e(kutu(.13, .025, .03), PIRINC, 0, .05, .02, [0, 0, -.12]); break;
    }
    return bitir(b, bas, kol, en, k);
  }

  function kafes() {
    const y = new Yigin(); y.ekle(halka(.46, .035), '#4d5a63', [0, 1.35, 0], [PI / 2, 0, 0]); for (const a of [0, PI / 2]) y.ekle(halka(.46, .02, PI), '#4d5a63', [0, 1.35, 0], [0, a, 0], [1, .45, 1]); y.ekle(halka(.46, .03), '#3a4148', [0, .03, 0], [PI / 2, 0, 0]); y.ekle(halka(.08, .02), PIRINC, [0, 1.58, 0]);
    for (let i = 0; i < 12; i++) y.ekle(sil(.018, .018, 1.35, 8), '#6b7882', [Math.cos(i * PI / 6 + .26) * .45, .68, Math.sin(i * PI / 6 + .26) * .45]);
    return y.ag();
  }
  function carpi() {
    const G = new T.Group(); G.kol = [];
    for (const s of [1, -1]) { const y = new Yigin(); y.ekle(kutu(.72, .05, .11), '#d7263d'); const m = y.ag(); m.rotation.y = s * PI / 4; m.position.y = .06 + (s < 0 ? .012 : 0); G.add(m); G.kol.push(m); }
    return G;
  }
  // masadaki eşyalar (piksel ölçeğinde kullanılacak, birim ~100px)
  function fincan() { const y = new Yigin(); y.ekle(sil(.95, .7, .08, 36), '#f4f1ea', [0, .04, 0]); y.ekle(torna('buyukf', [[0, .08], [.36, .08], [.52, .3], [.56, .62], [.52, .62], [.48, .3], [0, .2]]), '#d7263d'); y.ekle(sil(.51, .51, .02, 30), '#3a1f14', [0, .52, 0]); y.ekle(halka(.2, .06), '#d7263d', [.65, .38, 0]); return y.ag(); }
  function buyutec() { const y = new Yigin(); y.ekle(halka(.7, .09), PIRINC, [0, .1, 0], [PI / 2, 0, 0]); y.ekle(sil(.1, .13, 1.3), '#3a1a20', [.98, .1, .98], [PI / 2, 0, -PI / 4]); const G = new T.Group(); G.add(y.ag()); const c = new T.Mesh(new T.CircleGeometry(.68, 36), new T.MeshStandardMaterial({ color: '#d6f0ef', transparent: true, opacity: .28, roughness: .05 })); c.rotation.x = -PI / 2; c.position.y = .1; G.add(c); return G; }

  return { Yigin, kutu, sil, kure, halka, esya, YUKSEK, karakter, kafes, carpi, fincan, buyutec, koyu, mat };
})();
