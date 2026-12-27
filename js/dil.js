// Oyunun dili. Koddaki yazılar Türkçedir ve sözlüğün anahtarıdır (js/ingilizce.js). İngilizcede sayfaya düşen her yazı
// ekrana çizilmeden önce burada çevrilir; {0} içeren satırlar kalıptır. Türkçede hiçbir şey yapılmaz.
globalThis.Dil = (() => {
  let k = ''; try { k = localStorage.getItem('odada-dil') || ''; } catch { }
  const en = (k || (/^tr\b/i.test(navigator.language || 'tr') ? 'tr' : 'en')) === 'en';
  const sec = d => { try { localStorage.setItem('odada-dil', d); } catch { } location.reload(); };
  if (!en) return { en, sec, c: s => s, vaka: v => v, eksik: null };
  document.documentElement.lang = 'en'; const S = INGILIZCE, eksik = new Set(), bellek = new Map(), cikan = new Set(Object.values(S).filter(x => !Object.hasOwn(S, x))), kac = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const kalip = Object.keys(S).filter(a => a.includes('{0}')).sort((a, b) => b.replace(/\{\d\}/g, '').length - a.replace(/\{\d\}/g, '').length).map(a => { const no = []; return [new RegExp('^' + a.split(/(\{\d\})/).map(p => /^\{\d\}$/.test(p) ? (no.push(+p[1]), '([\\s\\S]+?)') : kac(p)).join('') + '$'), no, S[a]]; });
  function c(s, ic) {
    if (typeof s !== 'string' || !/\p{L}{2}/u.test(s)) return s; const m = s.trim(); if (cikan.has(m)) return s; if (Object.hasOwn(S, m)) return s.replace(m, () => S[m]); if (bellek.has(m)) return s.replace(m, () => bellek.get(m));
    let y = m; for (const [r, no, h] of kalip) { const e = m.match(r); if (e) { y = h.replace(/\{(\d)\}/g, (_, i) => c(e[no.indexOf(+i) + 1], true)); break; } }
    if (y === m && m.includes(', ') && ic) y = m.split(', ').map(x => c(x)).join(', '); if (y === m && !ic) eksik.add(m); if (bellek.size > 2000) bellek.clear(); bellek.set(m, y); if (y !== m) { if (cikan.size > 9000) cikan.clear(); cikan.add(y); } return s.replace(m, () => y);
  }
  // vaka verisi: adlar ve yazılar kopyalanmadan yerinde çevrilir
  function vaka(v) { if (!v || v.cevrildi) return v; Object.defineProperty(v, 'cevrildi', { value: true }); for (const a of ['ad', 'giris', 'son', 'nesne']) if (v[a]) v[a] = c(v[a]); for (const o of Object.values(v.odalar)) o.ad = c(o.ad); for (const x of v.kisiler) { x.is = c(x.is); x.soz = c(x.soz); } return v; }
  const OZ = ['title', 'aria-label', 'placeholder'], atla = e => !e || e.closest('textarea,script,style,[data-dilsiz]');
  const dugum = t => { if (atla(t.parentElement)) return; let y = c(t.data); if (y === t.data) return; y = y.replace(/^\s+(?=[:.,])/, ''); if (y !== t.data) t.data = y; }, oz = e => { if (e.closest('script,style')) return; for (const a of OZ) { const x = e.getAttribute(a); if (x) { const y = c(x); if (y !== x) e.setAttribute(a, y); } } };
  const gez = n => { if (n.nodeType === 3) return dugum(n); if (n.nodeType !== 1) return; oz(n); for (const e of n.querySelectorAll('[title],[aria-label],[placeholder]')) oz(e); const w = document.createTreeWalker(n, 4); let t; while (t = w.nextNode()) dugum(t); };
  new MutationObserver(l => { for (const m of l) if (m.type === 'childList') m.addedNodes.forEach(gez); else if (m.type === 'characterData') dugum(m.target); else oz(m.target); }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: OZ });
  document.title = c(document.title); gez(document.documentElement);
  const P = CanvasRenderingContext2D.prototype; for (const a of ['fillText', 'strokeText', 'measureText']) { const eski = P[a]; P[a] = function (s, ...x) { return eski.call(this, c(s), ...x); }; } // haritadaki ve filmlerdeki tabelalar
  return { en, sec, c, vaka, eksik };
})();
