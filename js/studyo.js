// Platform 81 stüdyo açılışı: gece istasyonda harfli pano dönerek stüdyonun adını yazar, altına tren yanaşır. Dokununca geçilir.
// Harvest Express'teki tanıtımın (godot/kod/giris.gd) aynısıdır. Oyun bu sırada arkada hazırlanır: ağır işler "durgun" anı bekler.
globalThis.Studyo = (() => {
  const k = document.getElementById('studyo'), SURE = 3.3, DURGUN = 2.25, AD = 'PLATFORM 81', HARF = 'ABCDEFGHIKLMNOPRSTUVYZ0123456789', bos = { durgun: Promise.resolve(), bitti: Promise.resolve(), acik: false };
  let var_ = !/^#(oda|ogren|tek|dava|deneme)\b/.test(location.hash) && !matchMedia('(prefers-reduced-motion: reduce)').matches; // davetle gelen beklemez
  try { if (sessionStorage.getItem('odada-studyo')) var_ = false; sessionStorage.setItem('odada-studyo', '1'); } catch { }
  if (!var_) { k.remove(); return bos; }
  const c = k.querySelector('canvas'), g = c.getContext('2d'), kis = (x, a, b) => Math.max(a, Math.min(b, x)), tren = new Image(), o = { acik: true }; tren.src = 'studyo/tren.webp'; k.hidden = false;
  let durgunR, bittiR, t = 0, ms = performance.now(), son = false, s = 81, sesli = !!globalThis.Telefon; o.durgun = new Promise(r => durgunR = r); o.bitti = new Promise(r => bittiR = r);
  try { if (JSON.parse(localStorage.getItem('odada-iki-kisi-1') || '{}').ses === false) sesli = false; } catch { }
  const rs = () => (s = s * 16807 % 2147483647) / 2147483647, yz = Array.from({ length: 46 }, () => [rs() * 932 - 260, 8 + rs() * 512, .7 + rs() * 1.2, rs() * 6.28]), H = [...AD].map((x, i) => ({ c: x, dur: .75 + i * .09 })).filter(h => h.c !== ' ');
  const cal = a => { if (sesli && globalThis.Ses) Ses[a](); };
  function bitir() { if (son) return; son = true; o.acik = false; durgunR(); k.style.opacity = 0; k.style.pointerEvents = 'none'; bittiR(); setTimeout(() => k.remove(), 420); }
  k.addEventListener('pointerdown', bitir); addEventListener('keydown', () => bitir(), { once: true });
  const F = b => `700 ${b}px Fredoka,sans-serif`, orta = (y, x, yy, b, r) => { g.font = F(b); g.fillStyle = r; g.textAlign = 'center'; g.fillText(y, x, yy); }, kutu = (x, y, w, h, r, q) => { g.fillStyle = r; g.beginPath(); g.roundRect(x, y, w, h, q); g.fill(); }, daire = (x, y, r, f) => { g.fillStyle = f; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  function ciz() {
    const W = innerWidth, Y = innerHeight, D = Math.min(devicePixelRatio, 2); if (c.width !== Math.round(W * D) || c.height !== Math.round(Y * D)) { c.width = Math.round(W * D); c.height = Math.round(Y * D); }
    const yan = W > Y, BOY = yan ? 690 : 915, K = Y / BOY, X = (W - 412 * K) / 2, sol = -X / K, en = W / K; g.setTransform(K * D, 0, 0, K * D, X * D, 0); // sol: ekranın sol kenarı, en: eni
    const gr = g.createLinearGradient(0, 0, 0, 640); gr.addColorStop(0, '#141a45'); gr.addColorStop(1, '#6a4a94'); g.fillStyle = gr; g.fillRect(sol, 0, en, 640); const ac = kis(t / .4, 0, 1);
    for (const y of yz) daire(yan ? 206 + (y[0] - 206) * 1.7 : y[0], y[1], y[2], `rgba(255,245,217,${ac * (.45 + .35 * Math.sin(t * 2.4 + y[3]))})`);
    daire(206, 108, 60, `rgba(255,237,179,${.07 * ac})`); daire(206, 108, 30, `rgba(255,242,204,${ac})`);
    g.fillStyle = '#33285f'; g.beginPath(); g.moveTo(sol, 640); for (let x = sol; x <= sol + en + 12; x += 12) g.lineTo(x, 556 + Math.sin(x * .013 + 1) * 20 + Math.sin(x * .031) * 7); g.lineTo(sol + en + 12, 640); g.fill();
    g.fillStyle = '#1c1a3f'; g.fillRect(sol, 612, en, BOY - 612); g.fillStyle = '#8d8fb5'; g.fillRect(sol, 612, en, 5); g.fillStyle = '#f2c14e'; g.fillRect(sol, 640, en, 4); // peron ve sarı çizgisi
    pano();
    const u = kis((t - .3) / 1.75, 0, 1), bo = tren.naturalWidth ? 372 * tren.naturalHeight / tren.naturalWidth : 0, yer = q => sol - 402 + (20 - sol + 402) * (1 - (1 - q) ** 2.4);
    for (let i = 0; i < 7; i++) { const a = t - .5 - i * .28; if (a < 0 || a > 1.5) continue; daire(yer(kis((t - a - .3) / 1.75, 0, 1)) + 320 - a * 14, 610 - bo - a * 46, 7 + a * 13, `rgba(255,255,255,${.42 * (1 - a / 1.5)})`); } // bacadan çıkan duman
    if (bo) g.drawImage(tren, yer(u), 614 - bo + Math.sin(t * 30) * .7 * (1 - u), 372, bo);
  }
  function pano() {
    g.save(); g.translate(206, 0); g.rotate(Math.sin(t * 3.2) * .02 * Math.exp(-t * .7)); g.translate(-206, -300 * (1 - kis(t / .45, 0, 1)) ** 3); // iplerinde hafif sallanır
    g.strokeStyle = '#9a9cc0'; g.lineWidth = 3; for (const q of [92, 320]) { g.beginPath(); g.moveTo(q, -60); g.lineTo(q, 182); g.stroke(); }
    kutu(16, 178, 380, 212, '#0c0e24', 20); kutu(20, 182, 372, 204, '#23264d', 17); let px = 28, py = 232;
    H.forEach((h, i) => {
      if (i === 8) { px = 161; py = 310; } let x = h.c, sy = 1;
      if (t < h.dur) { const p = Math.max(0, t - .35) / .085 + px * .0137; if (t > .35) { x = HARF[(Math.floor(p) * 7 + Math.floor(px)) % HARF.length]; sy = Math.max(.06, Math.abs(Math.cos(Math.PI * p))); } else x = '–'; }
      else { sy = 1 - .16 * Math.exp(-(t - h.dur) * 14) * Math.abs(Math.cos((t - h.dur) * 30)); if (!h.ses) { h.ses = true; cal('pul'); } }
      const sari = i > 7; g.save(); g.translate(px + 22, py); g.scale(1, sy); kutu(-21.5, -34, 43, 68, sari ? '#f6b81f' : '#11132e', 7); orta(x, 0, 17, 48, sari ? '#1a1c3c' : '#fff4d8'); g.strokeStyle = '#00000061'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-21, 0); g.lineTo(21, 0); g.stroke(); g.restore(); px += py < 300 ? 44.6 : 46;
    });
    orta('GAME STUDIO', 206, 372, 17, `rgba(245,199,89,${kis((t - 1.5) / .4, 0, 1)})`); g.restore();
  }
  function kare(n) {
    const e = t; t += t < DURGUN ? Math.min((n - ms) / 1000, .05) : Math.max(0, (n - ms) / 1000); ms = n; ciz(); // durgun sonda gerçek saat: arkadaki iş uzarsa tanıtım uzamaz
    if (son) { if (k.isConnected) requestAnimationFrame(kare); return; } for (const q of [.45, .8, 1.2, 1.7]) if (e < q && t >= q) cal('cuf'); if (e < 2.15 && t >= 2.15) cal('duduk'); if (t >= DURGUN) durgunR();
    if (t >= SURE) bitir(); requestAnimationFrame(kare);
  }
  Promise.race([Promise.all([document.fonts.load('700 48px Fredoka', 'PLATFORM81'), tren.decode()]).catch(() => { }), new Promise(r => setTimeout(r, 900))]).then(() => { ms = performance.now(); requestAnimationFrame(kare); });
  return o;
})();
