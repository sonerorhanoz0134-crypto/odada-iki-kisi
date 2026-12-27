/* Reklamların tek kapısı. Yalnız Android uygulamasında vardır; sitede ve birlikte oynarken hiç çıkmaz.
   Ödüllü: vakadaki bedava ipuçları bitince, oyuncu isterse. Hazır reklam yoksa ipucu yine bedavadır, oyuncu hiç takılmaz.
   Ara: yalnız çözülmüş bir vakadan çıkarken. İlk ILK vakada yoktur, sonra en az ARALIK vakada ve BOSLUK sürede bir. */
globalThis.Reklam = (() => {
  const BEDAVA = 3, ODUL = 3, ILK = 3, ARALIK = 2, BOSLUK = 4 * 60000;
  const K = globalThis.Telefon, var_ = !!(K && K.reklamGoster), sor = (f, ...x) => { try { return var_ && K[f](...x); } catch { return false; } };
  let bekleyen = null, son = 0, cikis = false;
  const oku = () => { try { return +localStorage.getItem('odada-reklam') || 0; } catch { return 0; } }, yaz = n => { try { localStorage.setItem('odada-reklam', String(n)); } catch { } };
  globalThis.reklamSonuc = n => { const b = bekleyen; bekleyen = null; if (b) b(n); };
  const goster = (t, ses) => bekleyen || !sor('reklamHazir', t) ? Promise.resolve('yok') : new Promise(r => { bekleyen = r; if (sor('reklamGoster', t, !!ses) === false) globalThis.reklamSonuc('yok'); })
    .then(n => { if (n !== 'yok') { son = Date.now(); yaz(0); } return n; }); // isteyerek izlenen reklam da sayılır, ardından ikincisi çıkmaz
  return {
    var: var_, BEDAVA, ODUL,
    hazirla: () => { sor('reklamBasla'); },
    // d: vakanın kaydı. true: ipucu verilebilir
    ipucuVar: d => !var_ || (d.ipHak === undefined ? BEDAVA : d.ipHak) > 0 || !sor('reklamHazir', 'odul'),
    ipucuDus: d => { if (var_) d.ipHak = Math.max(0, (d.ipHak === undefined ? BEDAVA : d.ipHak) - 1); },
    odul: async (d, ses) => { const n = await goster('odul', ses); if (n === 'odul') d.ipHak = (d.ipHak || 0) + ODUL; return n; },
    cozuldu: () => { if (var_) { yaz(oku() + 1); cikis = true; } },
    // çözülen vakadan çıkılıyor; reklam gösterildiyse true
    ara: async (cozulen, ses) => {
      const c = cikis; cikis = false; if (!var_ || !c || cozulen <= ILK || oku() < ARALIK || Date.now() - son < BOSLUK) return false;
      return await goster('ara', ses) !== 'yok';
    },
    birak: () => { cikis = false; },
    tercihVar: () => !!sor('reklamTercihVar'), tercih: () => { sor('reklamTercih'); }
  };
})();
