// Vakayı çözerken süren atmosfer: haritanın açık havadaki yerlerine düşen yağmur, kar, yaprak... ve yere göre hafif müzik.
globalThis.Atmosfer = (() => {
  const T = THREE, PI = Math.PI, AZ = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // vaka: [hava, günün saati, (şimşek)]
  const HAVA = { kosk: ['yagmur', 'gece', 1], cicek: ['yaprakpembe', 'sabah'], saatci: ['toz', 'aksam'], berber: ['toz', 'sabah'], bag: ['yaprak', 'aksam'], pansiyon: ['yagmur', 'firtina', 1], kosu: ['konfeti', 'sabah'], terzihane: ['toz', 'aksam'], kitapci: ['yagmur', 'safak'], piknik: ['yaprakpembe', 'sabah'], firin: ['kar', 'safak'], bakkal: ['toz', 'sabah'], hamam: ['buhar', 'aksam'], degirmen: ['ates', 'gece'], vapur: ['sis', 'sis'], radyo: ['yagmur', 'gece'], pastane: ['toz', 'sabah'], ciftlik: ['yaprak', 'safak'], istasyon: ['kar', 'gece'], okul: ['yaprak', 'sabah'], muze: ['toz', 'gece'], gazete: ['yagmur', 'gece'], yayla: ['ates', 'gece'], eczane: ['yagmur', 'aksam'], banka: ['toz', 'aksam'],
    tren: ['yagmur', 'gece'], sirk: ['konfeti', 'gece'], liman: ['sis', 'sis'], galeri: ['toz', 'aksam'], yali: ['ates', 'gece'], gozlemevi: ['yildiz', 'gece'], ada: ['yaprakpembe', 'aksam'], kumarhane: ['toz', 'gece'], film: ['toz', 'aksam'], hastane: ['yagmur', 'gece', 1], otel: ['kar', 'gece'], manastir: ['yagmur', 'firtina', 1], kamp: ['kar', 'firtina'], ucak: ['yagmur', 'firtina'], antika: ['toz', 'aksam'], operada: ['toz', 'gece'], akademi: ['yaprak', 'aksam'], kazi: ['kum', 'aksam'], saray: ['ates', 'gece'], casus: ['yagmur', 'gece'], laboratuvar: ['buhar', 'gece'], metro: ['toz', 'gece'], yilbasi: ['kar', 'gece'], fener: ['yagmur', 'firtina', 1], tiyatro: ['toz', 'gece'], gizli: ['yagmur', 'firtina', 1], uzay: ['yildiz', 'gece'] };
  const TON = { gece: '#dbe1ff', firtina: '#dfe5f0', safak: '#ffeee6', sabah: '#ffffff', aksam: '#ffeadb', sis: '#e8f2f1' };
  const DIS = new Set(['Avlu', 'Bahçe', 'Teras', 'Tarla', 'Orman', 'Kamp alanı', 'Nehir kıyısı', 'İskele', 'Güverte', 'Ön güverte', 'Kıç güverte', 'Meydan', 'Pazar yeri', 'Kar alanı', 'Kazı alanı', 'Saha', 'Peron', 'Hayvan barınağı']);
  // sayı, boyut, renkler, düşme hızı, yükseklik, saydamlık, yer: d = yalnızca açık hava ve haritanın çevresi, h = her yer
  const TUR = {
    yagmur: [230, () => new T.BoxGeometry(.012, .42, .012), ['#8fb4d8'], 5.2, 3, .5, 'd'], kar: [210, () => new T.SphereGeometry(.03, 8, 6), ['#ffffff', '#eaf3ff'], .55, 2.6, .95, 'd'], yaprak: [34, () => new T.CircleGeometry(.075, 5), ['#c9702c', '#d9a441', '#a8452a', '#8a8f3a'], .42, 2.6, .95, 'd'], yaprakpembe: [40, () => new T.CircleGeometry(.055, 6), ['#f4a9c0', '#ffd9e3', '#f7c4b4'], .36, 2.4, .95, 'd'],
    toz: [44, () => new T.SphereGeometry(.014, 6, 5), ['#fff0c0'], -.06, 1.7, .6, 'h'], konfeti: [46, () => new T.PlaneGeometry(.07, .05), ['#c8202f', '#f0c24b', '#2f7f86', '#f7f3ea', '#6b4a96'], .5, 2.8, 1, 'd'], buhar: [16, () => new T.SphereGeometry(.2, 12, 9), ['#ffffff'], -.22, 1.5, .1, 'h'], sis: [15, () => new T.SphereGeometry(.62, 16, 10), ['#e9f3f2'], 0, .5, .11, 'd'], ates: [26, () => new T.SphereGeometry(.026, 8, 6), ['#e8ff7a', '#ffd76a'], 0, .9, 1, 'd'], yildiz: [30, () => new T.OctahedronGeometry(.03), ['#fff6c8', '#cfe0ff'], .1, 2, 1, 'h'], kum: [70, () => new T.SphereGeometry(.014, 5, 4), ['#c99a55', '#e2bf86'], 0, .7, .8, 'd']
  };
  let c, S = null, ag = null, halka = null, D = new T.Object3D(), sonraki = 9, cakis = 0;
  const bilgi = v => { const m = v.ozelVaka && Atolye.MEKAN[v.mekan]; return m ? [m.hava, m.gok] : HAVA[v.id] || ['toz', 'sabah']; };
  const tonu = v => TON[bilgi(v)[1]];
  /* ---- parçacıklar ---- */
  function kur(G, v, h) {
    sil(); if (AZ) return; const [ad, , sim] = bilgi(v), [N0, geo, renk, hiz, boy, op, yer] = TUR[ad], n = v.n, ev = [], h2 = n / 2; for (let k = 0; k < n * n; k++) if (yer === 'h' || DIS.has(v.odalar[h.oda[k]].ad)) ev.push([h.sutun(k) - h2, h.satir(k) - h2, 1]);
    const icer = ev.length; if (yer === 'd') for (let i = -1; i <= n; i++) for (let j = -1; j < n; j++) if (i < 0 || i === n || j < 0) ev.push([i - h2 + (i < 0 ? .25 : i === n ? -.25 : 0), j - h2 + (j < 0 ? .25 : 0), 0]); // haritayı çevreleyen dar şerit
    const N = Math.round(N0 * Math.min(1.35, .55 + ev.length / 70)), g = geo(), m = new T.MeshBasicMaterial({ color: renk.length > 1 ? '#fff' : renk[0], transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); ag = new T.InstancedMesh(g, m, N); ag.frustumCulled = false; ag.renderOrder = 4; if (renk.length > 1) for (let i = 0; i < N; i++) ag.setColorAt(i, new T.Color(renk[i % renk.length]));
    const l = [...Array(N)].map((_, i) => { const e = ev[Math.floor(Math.random() * (icer && i % 3 ? icer : ev.length))] || ev[0]; return { x: e[0] + Math.random(), z: e[1] + Math.random(), f: Math.random(), k: .75 + Math.random() * .5, a: Math.random() * 7 }; }); G.add(ag);
    if (ad === 'yagmur') { halka = new T.InstancedMesh(new T.RingGeometry(.05, .066, 14), new T.MeshBasicMaterial({ color: '#dcecff', transparent: true, opacity: .6, depthWrite: false }), 40); halka.frustumCulled = false; halka.renderOrder = 4; G.add(halka); }
    S = { ad, hiz, boy, l, sim, G }; sonraki = 8 + Math.random() * 10; kare(0, 0);
  }
  function sil() { for (const o of [ag, halka]) if (o) { o.removeFromParent(); o.geometry.dispose(); o.material.dispose(); o.dispose(); } ag = halka = S = null; }
  function kare(t, dt) { // t: saniye. Şimşek için 0..1 parlaklık döndürür
    if (!S || !ag) return 0; const { ad, hiz, boy, l } = S, sn = Math.sin;
    for (let i = 0; i < l.length; i++) {
      const p = l[i], q = ((p.f + t * hiz * p.k / boy) % 1 + 1) % 1; D.position.set(p.x, .1 + (1 - q) * boy, p.z); D.rotation.set(0, 0, 0); let s = Math.min(1, q * 9, (1 - q) * 9);
      if (ad === 'yagmur') { D.position.x += (1 - q) * -.18; D.rotation.z = -.06; s = 1; } else if (ad === 'kar') D.position.x += sn(t * .8 * p.k + p.a) * .14; else if (ad === 'yaprak' || ad === 'yaprakpembe' || ad === 'konfeti') { D.position.x += sn(t * 1.1 * p.k + p.a) * .24; D.position.z += Math.cos(t * .8 + p.a) * .12; D.rotation.set(t * 1.7 * p.k + p.a, t + p.a, sn(t + p.a)); } else if (ad === 'toz' || ad === 'yildiz') { D.position.x += sn(t * .3 + p.a) * .3; D.position.z += Math.cos(t * .23 + p.a) * .25; s *= ad === 'yildiz' ? .4 + .6 * Math.abs(sn(t * 1.3 + p.a)) : .6 + .4 * sn(t + p.a); if (ad === 'yildiz') D.rotation.y = t; }
      else if (ad === 'ates') { D.position.set(p.x + sn(t * .5 * p.k + p.a) * .5, .35 + sn(t * .7 + p.a * 2) * .22 + p.f * .3, p.z + Math.cos(t * .43 * p.k + p.a) * .5); s = Math.max(0, sn(t * 1.6 * p.k + p.a)) ** 1.5; } else if (ad === 'sis') { D.position.set(p.x + sn(t * .13 + p.a) * .9, .22 + p.f * .3, p.z + Math.cos(t * .1 + p.a) * .5); s = .8 + .25 * sn(t * .3 + p.a); D.scale.set(1.5, .3, 1); } else if (ad === 'kum') { const x = ((p.f + t * .11 * p.k) % 1) * 3 - 1.5; D.position.set(p.x + x, .12 + Math.abs(sn(t * 2 + p.a)) * .22 * p.k, p.z + sn(t + p.a) * .1); s = 1 - Math.abs(x) / 1.5; } else if (ad === 'buhar') s = (.6 + (1 - q) * 1.2) * Math.min(1, q * 3, (1 - q) * 3);
      if (ad === 'sis') D.scale.multiplyScalar(s); else D.scale.setScalar(Math.max(.001, s)); D.updateMatrix(); ag.setMatrixAt(i, D.matrix);
    }
    ag.instanceMatrix.needsUpdate = true;
    if (halka) { for (let i = 0; i < 40; i++) { const p = l[(i * 5) % l.length], q = (t * .9 * p.k + p.f * 3) % 1; D.position.set(p.x, .085, p.z); D.rotation.set(-PI / 2, 0, 0); D.scale.setScalar(.3 + q * 1.5 * (1 - q * .2)); if (q > .6) D.scale.setScalar(.001); D.updateMatrix(); halka.setMatrixAt(i, D.matrix); } halka.instanceMatrix.needsUpdate = true; }
    if (S.sim && dt) { sonraki -= dt; if (sonraki < 0) { sonraki = 16 + Math.random() * 22; cakis = 1; } } if (cakis > 0) cakis = Math.max(0, cakis - dt * 1.7); return cakis ? Math.sin(cakis * PI) * .5 : 0;
  }
  /* ---- ses: müzik js/calgi.js içindedir ---- */
  return { HAVA, DIS, kur, sil, kare, tonu, bilgi, basla: v => Calgi.basla(v), dur: () => Calgi.dur(), kis: k => Calgi.kis(k), ayar: (s, m) => Calgi.ayar(s && m), get parca() { return ag ? ag.count : 0; } };
})();
