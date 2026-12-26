// Öğretici: dört kişilik alıştırma vakası ve adımları. Oyun #ogren ile açılınca oyun.js bu vakayı yükler; kayıt tutulmaz.
globalThis.OGRETICI = {
  vaka: {
    id: 'egitim', ad: 'Alıştırma: Son Dilim Kek', bolum: 0, zorluk: 'Alıştırma', n: 4, nesne: 'Son dilim kek',
    giris: 'Çay saatinde Tahir Bey bahçeye çıktı ve bir daha dönmedi. Evde üç kişi daha vardı.',
    son: 'Handan, Tahir Bey’in son dilim keki kimseye haber vermeden bahçeye kaçırdığını görmüştü. O keki kendisi için saklıyordu.',
    ipucu: [[['ust', 'k']], [['yan', 'O']], [['yan', 'A']], []],
    odalar: { S: { ad: 'Salon', de: 'salonda', zemin: 'parke', renk: '#c98f5a' }, M: { ad: 'Mutfak', de: 'mutfakta', zemin: 'karo', renk: '#8fc3c0' }, B: { ad: 'Bahçe', de: 'bahçede', zemin: 'cim', renk: '#7fa85a' } },
    oda: ['SSMM', 'SSMM', 'BBBB', 'BBBB'], esya: ['.k.O', 'M...', '....', '.B.A'], pencere: [[0, 0, 'k'], [1, 3, 'd']],
    kisiler: [
      { ad: 'Aylin', soz: 'Kitabıma dalmıştım, çayım bile soğudu.', is: 'Öğretmen', govde: 'elbise', renk: '#7a4bb0', renk2: '#f3d9c4', ten: '#e8b48f', sac: ['uzun', '#4a2a1a'], yuz: ['gozluk'], el: 'nota' },
      { ad: 'Nuri', soz: 'Kek benim tarifim, o yüzden mutfaktan çıkmam.', is: 'Aşçı', govde: 'onluk', renk: '#f1ece0', renk2: '#e58a2f', ten: '#d79b73', sac: ['kisa', '#2a1a16'], sapka: ['asci', '#ffffff'], el: 'oklava', en: 1.1 },
      { ad: 'Handan', soz: 'Dalları buduyordum, kek falan görmedim.', is: 'Bahçıvan', govde: 'tulum', renk: '#4f8a4a', renk2: '#d9b36a', ten: '#b97850', sac: ['topuz', '#1d1512'], sapka: ['hasir', '#e2c37a'], el: 'makas' },
      { ad: 'Tahir', soz: 'Kurban. Tabağında yalnızca kırıntı kalmıştı.', is: 'Ev sahibi', govde: 'ceket', renk: '#24406e', renk2: '#e9e4d6', ten: '#e5b795', sac: ['kel', '#8b8580'], yuz: ['biyik'], el: 'fincan' }
    ]
  },
  // yaz: metin, dev: "Devam" ile geçilir, kart: parlayan ifade, kare: parlayan kareler, yer: [kişi, kare] izinli hamle, carpi: izinli çarpı, arac: parlayan düğme
  adim: [
    { yaz: 'Hoş geldin dedektif. Evde dört kişi var: üç şüpheli ve kurban Tahir. <b>Herkesi doğru kareye koyunca katil ortaya çıkar.</b>', dev: 'Başlayalım' },
    { yaz: 'Önce ifadeler. Adın altındaki bilgi her zaman doğrudur: <b>Aylin koltukta oturuyordu.</b> Aylin’e dokun.', kart: 0, yer: [0, 1], bit: g => g.secili === 0 || g.yer[0] === 1 },
    { yaz: 'Haritada tek koltuk var. <b>Parlayan kareye dokun</b> ya da Aylin’in taşını oraya sürükle.', kare: [1], yer: [0, 1], bit: g => g.yer[0] === 1 },
    { yaz: 'En önemli kural: <b>her satırda ve her sütunda yalnızca bir kişi olur.</b> Aylin’in satırı ve sütunu artık herkese kapalı.', kare: [0, 2, 3, 5, 9, 13], renk: '#c8202f', dev: 'Anladım' },
    { yaz: 'Nuri <b>ocağın yanındaydı.</b> Ocağın yanında C1 ve D2 var ama C1 Aylin’in satırında, olamaz. Bunu işaretleyelim: <b>Çarpı</b> aracını seç.', arac: 'carpi', bit: g => g.arac === 'carpi' },
    { yaz: 'Şimdi <b>C1 karesine dokun.</b> Çarpılar sana “buraya kimse gelemez” diye hatırlatır.', kare: [2], carpi: 2, bit: g => g.carpi.includes(2) },
    { yaz: 'Geriye tek yer kaldı. <b>Nuri’yi D2 karesine koy.</b>', kart: 1, kare: [7], yer: [1, 7], bit: g => g.yer[1] === 7 },
    { yaz: 'Sıra sende. <b>Handan ağacın yanındaydı.</b> Ağacın iki yanı boş ama biri Nuri’nin sütununda. Handan’ı öteki kareye koy.', kart: 2, yer: [2, 14], yardim: { yaz: 'D3 olamaz, çünkü D sütununda Nuri var. <b>Handan’ı parlayan kareye koy.</b>', kare: [14] }, bit: g => g.yer[2] === 14 },
    { yaz: 'Kurbanın ifadesi yoktur, o <b>geriye kalan yere</b> gelir. Boş kalan tek satır 3, tek sütun A. Tahir’i oraya koy.', kart: 3, kare: [8], yer: [3, 8], bit: g => g.yer[3] === 8 },
    { yaz: 'Herkes yerinde. <b>Katil, kurbanla aynı odada yalnız kalan kişidir.</b> Şimdi <b>Katili suçla</b> düğmesine bas.', arac: 'sucla', bit: g => g.arac === 'sucla' || g.bitti },
    { yaz: 'Tahir bahçede. Bahçede onunla baş başa kalan kim? <b>Haritada o kişinin taşına dokun.</b>', bit: g => g.bitti }
  ]
};
