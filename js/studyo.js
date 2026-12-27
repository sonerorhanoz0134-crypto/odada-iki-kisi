// Platform 81 stüdyo açılışı: gece göğünde harfli pano dönerek stüdyonun adını yazar, altında sarı taş platformdan platforma zıplayıp ortaya konar.
// Hiçbir oyuna özel bir şey taşımaz, bütün oyunlarımızda aynısı kullanılır. Dokununca geçilir.
// Harvest Express'teki tanıtımın (godot/kod/giris.gd) aynısıdır. Oyun bu sırada arkada hazırlanır: ağır işler "durgun" anı bekler.
if (!CanvasRenderingContext2D.prototype.roundRect) CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) { r = Math.min(Math.abs(+r || 0), Math.abs(w) / 2, Math.abs(h) / 2); this.moveTo(x + r, y); this.arcTo(x + w, y, x + w, y + h, r); this.arcTo(x + w, y + h, x, y + h, r); this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + w, y, r); this.closePath(); }; // 2022 öncesi tarayıcıda yok
globalThis.Studyo = (() => {
  const k = document.getElementById('studyo'), SURE = 3.3, DURGUN = 2.25, AD = 'PLATFORM 81', HARF = 'ABCDEFGHIKLMNOPRSTUVYZ0123456789', bos = { durgun: Promise.resolve(), bitti: Promise.resolve(), acik: false };
  let var_ = !/^#(oda|ogren|tek|dava|deneme)\b/.test(location.hash) && !matchMedia('(prefers-reduced-motion: reduce)').matches; // davetle gelen beklemez
  try { if (sessionStorage.getItem('odada-studyo')) var_ = false; sessionStorage.setItem('odada-studyo', '1'); } catch { }
  if (!var_) { k.remove(); return bos; }
  const c = k.querySelector('canvas'), g = c.getContext('2d'), kis = (x, a, b) => Math.max(a, Math.min(b, x)), o = { acik: true }; k.hidden = false;
  let durgunR, bittiR, t = 0, ms = performance.now(), son = false, BOY = 915, sol = 0, en = 412, s = 81, sesli = !!globalThis.Telefon; o.durgun = new Promise(r => durgunR = r); o.bitti = new Promise(r => bittiR = r);
  try { if (JSON.parse(localStorage.getItem('odada-iki-kisi-1') || '{}').ses === false) sesli = false; } catch { }
  const rs = () => (s = s * 16807 % 2147483647) / 2147483647, yz = Array.from({ length: 46 }, () => [rs() * 932 - 260, 8 + rs() * 512, .7 + rs() * 1.2, rs() * 6.28]), H = [...AD].map((x, i) => ({ c: x, dur: .75 + i * .09 })).filter(h => h.c !== ' ');
  const cal = a => { if (sesli && globalThis.Ses) Ses[a](); };
  function bitir() { if (son) return; son = true; o.acik = false; durgunR(); k.style.opacity = 0; k.style.pointerEvents = 'none'; bittiR(); setTimeout(() => k.remove(), 420); }
  k.addEventListener('pointerdown', bitir); addEventListener('keydown', () => bitir(), { once: true });
  const F = b => `700 ${b}px Fredoka,sans-serif`, orta = (y, x, yy, b, r) => { g.font = F(b); g.fillStyle = r; g.textAlign = 'center'; g.fillText(y, x, yy); }, kutu = (x, y, w, h, r, q) => { g.fillStyle = r; g.beginPath(); g.roundRect(x, y, w, h, q); g.fill(); }, daire = (x, y, r, f) => { g.fillStyle = f; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  function ciz() {
    const W = innerWidth, Y = innerHeight, D = Math.min(devicePixelRatio, 2); if (c.width !== Math.round(W * D) || c.height !== Math.round(Y * D)) { c.width = Math.round(W * D); c.height = Math.round(Y * D); }
    const yan = W > Y; BOY = yan ? 690 : 915; const K = Y / BOY, X = (W - 412 * K) / 2; sol = -X / K; en = W / K; g.setTransform(K * D, 0, 0, K * D, X * D, 0); // sol: ekranın sol kenarı, en: eni
    const gr = g.createLinearGradient(0, 0, 0, 640); gr.addColorStop(0, '#141a45'); gr.addColorStop(1, '#6a4a94'); g.fillStyle = gr; g.fillRect(sol, 0, en, 640); const ac = kis(t / .4, 0, 1);
    for (const y of yz) daire(yan ? 206 + (y[0] - 206) * 1.7 : y[0], y[1], y[2], `rgba(255,245,217,${ac * (.45 + .35 * Math.sin(t * 2.4 + y[3]))})`);
    daire(206, 108, 60, `rgba(255,237,179,${.07 * ac})`); daire(206, 108, 30, `rgba(255,242,204,${ac})`);
    tepe('#33285f', 556, 20, .013, 1); tepe('#1c1a3f', 706, 16, .011, 3);
    PL.forEach((p, i) => plat(p, i)); pano(); patla(); kup();
  }
  // Platformlar [orta x, üst y, yarım en, renk, koyusu] ve sarı taşın zıplayışı [an, x, y]
  const PL = [[38, 640, 34, '#3fc1b0', '#23877f'], [122, 604, 34, '#ff7a6b', '#b94a55'], [206, 566, 46, '#9b86ff', '#6350c4'], [290, 604, 34, '#ff7a6b', '#b94a55'], [374, 640, 34, '#3fc1b0', '#23877f']], ZIP = [[.35, -80, 980], [.8, 38, 640], [1.2, 122, 604], [1.7, 206, 566]], KON = 1.7, RENK = ['#f6b81f', '#3fc1b0', '#ff7a6b', '#9b86ff'];
  const coz = (a, b = 12) => a < 0 ? 0 : Math.exp(-a * b) * Math.cos(a * 22), sus = i => Math.sin(t * 2 + i * 1.3) * 1.5 + (ZIP[i + 1] ? 9 * coz(t - ZIP[i + 1][0], 7) : 0); // coz: konunca esneme, sus: platformun süzülmesi
  function tepe(r, y, b, f, q) { g.fillStyle = r; g.beginPath(); g.moveTo(sol, BOY); for (let x = sol; x <= sol + en + 12; x += 12) g.lineTo(x, y + Math.sin(x * f + q) * b + Math.sin(x * .031) * 7); g.lineTo(sol + en + 12, BOY); g.fill(); }
  function plat(p, i) { const y = p[1] + sus(i) + 420 * (1 - kis((t - .1 - i * .09) / .5, 0, 1)) ** 3; kutu(p[0] - p[2], y, p[2] * 2, 26, p[4], 11); kutu(p[0] - p[2], y, p[2] * 2, 17, p[3], 8.5); kutu(p[0] - p[2] + 8, y + 4, p[2] * 2 - 16, 4, '#ffffff59', 2); }
  function sekil(n, x, y, r, f) { g.save(); g.translate(x, y); g.rotate(t * 3 + n); g.fillStyle = f; g.beginPath(); if (n % 4 === 0) { g.rect(-r, -r * .34, r * 2, r * .68); g.rect(-r * .34, -r, r * .68, r * 2); } else if (n % 4 === 1) g.arc(0, 0, r * .8, 0, 7); else { const k = n % 4 === 2 ? 3 : 4; for (let i = 0; i < k; i++) g.lineTo(Math.cos(i * 6.2832 / k) * r, Math.sin(i * 6.2832 / k) * r); } g.fill(); g.restore(); }
  function patla() { // ortaya konunca saçılan şekiller
    const a = (t - KON) / .62; if (a < 0 || a > 1) return; const q = 1 - (1 - a) ** 3; g.globalAlpha = 1 - a * a;
    g.strokeStyle = '#fff4d8'; g.lineWidth = 5 * (1 - a); g.beginPath(); g.ellipse(206, 566, 40 + 120 * q, 10 + 26 * q, 0, 0, 7); g.stroke();
    for (let i = 0; i < 14; i++) { const w = -Math.PI * (i + .5) / 14, r = 30 + (i % 2 ? 122 : 94) * q; sekil(i, 206 + Math.cos(w) * r * 1.35, 546 + Math.sin(w) * r, 9 - 3 * a, RENK[i % 4]); } g.globalAlpha = 1;
  }
  function kup() {
    if (t < ZIP[0][0]) return; let i = 0; while (i < 3 && t >= ZIP[i + 1][0]) i++; let [, x, y] = ZIP[i], d = 0, e = 1;
    if (i < 3) { const [t0, x0, y0] = ZIP[i], [t1, x1, y1] = ZIP[i + 1], u = (t - t0) / (t1 - t0); x = x0 + (x1 - x0) * u; y = y0 + (y1 - y0) * u - [150, 62, 84][i] * 4 * u * (1 - u); d = i === 1 ? .22 * Math.sin(u * Math.PI) : 6.2832 * u; e = 1 + .1 * Math.sin(u * Math.PI); }
    else y += sus(2); if (i) { const z = t - ZIP[i][0]; if (i === 3 || z < .12) e -= .26 * coz(z); }
    g.save(); g.translate(x, y); g.scale(1 / e, e); g.translate(0, -23); g.rotate(d); kutu(-23, -23, 46, 46, '#c98a10', 12); kutu(-23, -23, 46, 41, '#f6b81f', 12); kutu(-15, -19, 30, 4, '#ffffff66', 2);
    const goz = i === 3 && t > 2 && t < 2.1 ? .15 : 1; for (const q of [-8, 8]) { g.fillStyle = '#1a1c3c'; g.beginPath(); g.ellipse(q, -4, 3.6, 5.2 * goz, 0, 0, 7); g.fill(); if (goz === 1) daire(q + 1.2, -6, 1.3, '#fff'); }
    g.strokeStyle = '#1a1c3c'; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); g.arc(0, 3, 5.5, .35, 2.8); g.stroke(); g.restore();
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
    const e = t; t += t < DURGUN ? Math.min((n - ms) / 1000, .05) : Math.max(0, (n - ms) / 1000); ms = n; try { ciz(); } catch (h) { console.error(h); return bitir(); } // durgun sonda gerçek saat: arkadaki iş uzarsa tanıtım uzamaz
    if (son) { if (k.isConnected) requestAnimationFrame(kare); return; } for (const q of [.8, 1.2]) if (e < q && t >= q) cal('zipla'); if (e < KON && t >= KON) cal('kondu'); if (t >= DURGUN) durgunR();
    if (t >= SURE) bitir(); requestAnimationFrame(kare);
  }
  Promise.race([document.fonts.load('700 48px Fredoka', 'PLATFORM81').catch(() => { }), new Promise(r => setTimeout(r, 900))]).then(() => { ms = performance.now(); requestAnimationFrame(kare); });
  return o;
})();
