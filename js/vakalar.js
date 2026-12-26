// Vakalar. oda/esya haritaları satır satır; eşya harfleri mantik.js içindeki ESYA tablosunda.
// kisiler: son kişi kurbandır. Görünüş alanlarını modeller.js çizer. ipucu dili için mantik.js'e bak.
globalThis.VAKALAR = [
{
  id: 'kosk', ad: 'Köşkte Son Kahve', zorluk: 'Çok kolay', n: 5,
  giris: 'Yağmurlu bir pazar akşamı, elektrikler üç dakika kesildi. Işıklar geldiğinde Evren Bey kahvesini bitirememişti.',
  son: 'Doruk, Evren Bey’in kış bahçesini söktürüp yerine otopark yaptıracağını öğrenmişti. Otuz yıllık limon ağacı için kütüphanede son kez yalvardı. Işıklar geldiğinde pencerenin altında çamurlu çizme izi kalmıştı.',
  ipucu: [[["ust","k"]],[["yalniz"],["guney",2,0]],[["yan","B"]],[["oda","K"],["pencere"]],[]],
  odalar: { S: { ad: 'Salon', de: 'salonda', zemin: 'parke', renk: '#c98f5a' }, M: { ad: 'Mutfak', de: 'mutfakta', zemin: 'karo', renk: '#8fc3c0' }, K: { ad: 'Kütüphane', de: 'kütüphanede', zemin: 'parke', renk: '#9c5a4a' }, B: { ad: 'Kış bahçesi', de: 'kış bahçesinde', zemin: 'cim', renk: '#7fa85a' } },
  oda: ['SSSMM', 'SSSMM', 'SSKKK', 'BBKKK', 'BBKKK'],
  esya: ['N.kO.', 'hh.Ms', 'B..R.', 'A.sMh', '.b..B'],
  pencere: [[0, 1, 'k'], [2, 0, 'b'], [4, 3, 'g'], [1, 4, 'd']],
  kisiler: [
    { ad: 'Ayla', soz: 'Karanlıkta bile notaları ezbere bilirim.', is: 'Piyanist', govde: 'elbise', renk: '#c4313f', renk2: '#f3d9c4', ten: '#e8b48f', sac: ['uzun', '#2a1a16'], sapka: ['kurdele', '#f2c14e'], el: 'nota' },
    { ad: 'Burhan', soz: 'Kırk yıl fırtına gördüm, bir kesintiden korkmam.', is: 'Emekli kaptan', govde: 'ceket', renk: '#24406e', renk2: '#e9e4d6', ten: '#d79b73', sac: ['kisa', '#d9d5cc'], sapka: ['kaptan', '#f4f1e8'], yuz: ['sakal'], el: 'pipo', en: 1.12 },
    { ad: 'Ceyda', soz: 'Kahveyi ben pişirdim ama şekeri o istemedi.', is: 'Aşçı', govde: 'onluk', renk: '#f1ece0', renk2: '#e58a2f', ten: '#f0c3a0', sac: ['topuz', '#a5502a'], sapka: ['asci', '#ffffff'], el: 'oklava' },
    { ad: 'Doruk', soz: 'Çizmelerim çamurluydu, kimseye görünmek istemedim.', is: 'Bahçıvan', govde: 'tulum', renk: '#4f8a4a', renk2: '#d9b36a', ten: '#b97850', sac: ['kisa', '#1d1512'], sapka: ['hasir', '#e2c37a'], el: 'makas', boy: 1.1 },
    { ad: 'Evren', soz: 'Kurban. Fincanı hâlâ sıcaktı.', is: 'Köşkün sahibi', govde: 'ceket', renk: '#6b4a86', renk2: '#e9d9f0', ten: '#e5b795', sac: ['kel', '#8b8580'], yuz: ['biyik', 'monokl'], el: 'fincan' }
  ]
},
{
  id: 'vapur', ad: 'Gece Yarısı Vapuru', zorluk: 'Kolay', n: 6,
  giris: 'Son vapur sisin ortasında durdu. Makine dairesi sustu, sonra yolcu Leman Hanım da sustu.',
  son: 'Leman Hanım’ın antika diye sattığı broş, Gonca’nın annesinden çalınmıştı. Gonca onu yolcu salonunda tanıdı. Şarkının son notası motor sustuğu için değil, broş avucunda olduğu için yarım kaldı.',
  ipucu: [[["oda","G"]],[["ust","b"],["satir",4]],[["yan","F"],["birlikte",0]],[["guney",0,0]],[["pencere"]],[]],
  odalar: { K: { ad: 'Kaptan köşkü', de: 'kaptan köşkünde', zemin: 'parke', renk: '#a9683f' }, G: { ad: 'Ön güverte', de: 'ön güvertede', zemin: 'guverte', renk: '#cfae7f' }, Y: { ad: 'Yolcu salonu', de: 'yolcu salonunda', zemin: 'hali', renk: '#456a8f' }, C: { ad: 'Çay ocağı', de: 'çay ocağında', zemin: 'karo', renk: '#e0b7a0' }, A: { ad: 'Kıç güverte', de: 'kıç güvertede', zemin: 'guverte', renk: '#b9946a' } },
  oda: ['KKGGGG', 'KKGGGG', 'YYYYCC', 'YYYYCC', 'YYYYCC', 'AAAAAA'],
  esya: ['D.b..F', '.L..bS', 'sM.s.O', '..s.M.', 'B.bL.s', 'F..bS.'],
  pencere: [[2, 0, 'b'], [4, 0, 'b'], [3, 5, 'd'], [0, 1, 'k']],
  kisiler: [
    { ad: 'Fikret', soz: 'Sis bastı mı gözüm ufuktan ayrılmaz.', is: 'Kaptan', govde: 'ceket', renk: '#1f2f52', renk2: '#f0c24b', ten: '#d39a70', sac: ['kisa', '#6b6660'], sapka: ['kaptan', '#ffffff'], yuz: ['biyik'], el: 'durbun' },
    { ad: 'Gonca', soz: 'Şarkımı yarıda kesmeyi hiç sevmem.', is: 'Şarkıcı', govde: 'elbise', renk: '#d8447f', renk2: '#ffe3ee', ten: '#eebc98', sac: ['kivircik', '#7a2a1c'], sapka: ['cicek', '#ffd54d'], el: 'mikrofon' },
    { ad: 'Harun', soz: 'On iki bardak çay dağıttım, on biri geri geldi.', is: 'Çaycı', govde: 'onluk', renk: '#b7472f', renk2: '#f7efe0', ten: '#c88758', sac: ['kisa', '#1c1412'], yuz: ['biyik'], el: 'tepsi', en: 1.14 },
    { ad: 'İpek', soz: 'Karanlıkta çektiğim karelerin çoğu yandı.', is: 'Fotoğrafçı', govde: 'palto', renk: '#e0a92e', renk2: '#5a3c1c', ten: '#f2cba9', sac: ['kut', '#17131a'], sapka: ['bere', '#a82a36'], el: 'kamera' },
    { ad: 'Kemal', soz: 'Motor kendi kendine susmaz, birisi kapatmış.', is: 'Makinist', govde: 'tulum', renk: '#4a7a92', renk2: '#d9d3c4', ten: '#a96b45', sac: ['kisa', '#2a201a'], sapka: ['kasket', '#38434a'], yuz: ['sakal'], el: 'anahtar', boy: 1.12 },
    { ad: 'Leman', soz: 'Kurban. Çantası bomboştu.', is: 'Antikacı', govde: 'palto', renk: '#5c7f5a', renk2: '#dfe7d2', ten: '#efc7aa', sac: ['topuz', '#d8d3cc'], sapka: ['genis', '#36543a'], yuz: ['gozluk'], el: 'canta' }
  ]
},
{
  id: 'firin', ad: 'Fırında Son Vardiya', zorluk: 'Kolay', n: 6,
  giris: 'Mahalle fırını sabaha karşı her zamanki gibi tütüyordu. Yalnızca Sadık Usta ekmeğin başında değildi.',
  son: 'Pelin’in ödüllü haberi baştan sona uydurmaydı ve Sadık Usta bunu kanıtlayan kupürü saklıyordu. Depoda pazarlık sonuç vermedi. Un tozunun üzerindeki topuk izleri bütün haberi yazdı.',
  ipucu: [[["pencere"],["yan","V"]],[["dogu",4,2]],[["ust","s"],["oda","D"]],[["satir",4]],[["yalniz"]],[]],
  odalar: { D: { ad: 'Dükkân', de: 'dükkânda', zemin: 'karo', renk: '#e9c98f' }, I: { ad: 'İmalathane', de: 'imalathanede', zemin: 'tas', renk: '#b9aaa0' }, V: { ad: 'Avlu', de: 'avluda', zemin: 'cim', renk: '#86a65c' }, P: { ad: 'Depo', de: 'depoda', zemin: 'parke', renk: '#8f6f55' } },
  oda: ['DDDIII', 'DDDIII', 'DDIIII', 'VVVPPP', 'VVVPPP', 'VVVPPP'],
  esya: ['V.s.OO', '.B.M..', 's.M..s', 'A..FSS', '.b.F..', '..A..s'],
  pencere: [[0, 1, 'k'], [2, 0, 'b'], [4, 5, 'd'], [2, 5, 'd']],
  kisiler: [
    { ad: 'Melih', soz: 'Hamura bakıyordum desem inanır mısınız?', is: 'Çırak', govde: 'onluk', renk: '#f4efe2', renk2: '#5b93b8', ten: '#eab994', sac: ['kivircik', '#c2622b'], el: 'ekmek', boy: .88 },
    { ad: 'Nergis', soz: 'Kremam kesilmesin diye saatten gözümü ayırmadım.', is: 'Pasta ustası', govde: 'elbise', renk: '#f0b9c8', renk2: '#ffffff', ten: '#c98a60', sac: ['topuz', '#2b1a14'], sapka: ['asci', '#fff4f7'], el: 'pasta' },
    { ad: 'Orkun', soz: 'Siparişi bekliyordum, kaskımı bile çıkarmadım.', is: 'Motorlu kurye', govde: 'ceket', renk: '#e4572e', renk2: '#2b2b30', ten: '#d8a47c', sac: ['kisa', '#201712'], sapka: ['kask', '#f2f2ee'], el: 'paket', boy: 1.08 },
    { ad: 'Pelin', soz: 'Ben yalnızca bir haberin peşindeydim.', is: 'Gazeteci', govde: 'palto', renk: '#a88a5e', renk2: '#3a2d1f', ten: '#f1c8a6', sac: ['kuyruk', '#e0b057'], sapka: ['fotr', '#6b5236'], yuz: ['gozluk'], el: 'defter' },
    { ad: 'Rıza', soz: 'Kırk çuval un taşıdım, sırtım tutuldu.', is: 'Değirmenci', govde: 'tulum', renk: '#6f7f8c', renk2: '#e9e2d2', ten: '#b77d55', sac: ['kel', '#bbb'], yuz: ['sakal'], el: 'cuval', en: 1.2 },
    { ad: 'Sadık', soz: 'Kurban. Önlüğünde un, elinde bir gazete kupürü vardı.', is: 'Fırıncı', govde: 'onluk', renk: '#ffffff', renk2: '#8c2f39', ten: '#e2ac84', sac: ['kisa', '#cfcac2'], sapka: ['kep', '#ffffff'], yuz: ['biyik'], el: 'kurek' }
  ]
},
{
  id: 'muze', ad: 'Müzede Sessiz Alarm', zorluk: 'Orta', n: 7,
  giris: 'Alarm çalmadı, çünkü biri fişini çekmişti. Sabah müdür Bahar Hanım sergilenen parçaların arasında bulundu.',
  son: 'Galerideki en ünlü tablo aslında Aras’ındı; Bahar Hanım imzayı kazıyıp başka bir ad yazdırmıştı. Aras alarmın fişini yalnızca resmini geri almak için çekti. Güvenlik odasında yakalanınca iş büyüdü.',
  ipucu: [[["birlikte",2]],[["yan","M"]],[["satir",2]],[["ust","b"],["kuzey",5,2]],[["yalniz"],["pencere"]],[["sutun",2]],[]],
  odalar: { H: { ad: 'Heykel salonu', de: 'heykel salonunda', zemin: 'mermer', renk: '#d9d3cc' }, T: { ad: 'Resim galerisi', de: 'resim galerisinde', zemin: 'parke', renk: '#b5533c' }, G: { ad: 'Güvenlik odası', de: 'güvenlik odasında', zemin: 'karo', renk: '#7c9db0' }, A: { ad: 'Arşiv', de: 'arşivde', zemin: 'parke', renk: '#7a6450' }, E: { ad: 'Giriş holü', de: 'giriş holünde', zemin: 'mermer', renk: '#e8c9a2' } },
  oda: ['HHHHTTT', 'HHHHTTT', 'HHHTTTT', 'GGGTTAA', 'GGEEEAA', 'EEEEEAA', 'EEEEEAA'],
  esya: ['H..V..V', '.b...b.', '..H.h.L', 'KMs..R.', '.sB..sM', 'V.hhB..', '..b...R'],
  pencere: [[0, 1, 'k'], [0, 5, 'k'], [2, 0, 'b'], [6, 1, 'g'], [5, 6, 'd']],
  kisiler: [
    { ad: 'Tarık', soz: 'Düdüğümü üç kez çaldım, duyan olmadı.', is: 'Gece bekçisi', govde: 'ceket', renk: '#2f4858', renk2: '#d8b74a', ten: '#c68a5f', sac: ['kisa', '#1f1a17'], sapka: ['bekci', '#22343f'], el: 'fener', en: 1.12 },
    { ad: 'Umut', soz: 'Bir tablonun kalbini duyarım, alarmı duymadım.', is: 'Restoratör', govde: 'onluk', renk: '#cfd8c6', renk2: '#6a8f6b', ten: '#efc09a', sac: ['uzun', '#8a5a2e'], yuz: ['gozluk'], el: 'firca' },
    { ad: 'Vildan', soz: 'Paramla alamadığım şey azdır.', is: 'Koleksiyoncu', govde: 'palto', renk: '#7b2d5b', renk2: '#e8c56a', ten: '#f0cbb0', sac: ['kut', '#e6e0d8'], sapka: ['genis', '#4a1836'], el: 'canta' },
    { ad: 'Yasemin', soz: 'Son grubu saat beşte uğurlamıştım.', is: 'Tur rehberi', govde: 'elbise', renk: '#f08a3c', renk2: '#fff0dd', ten: '#8f5a3c', sac: ['kivircik', '#1a1110'], el: 'bayrak', boy: 1.08 },
    { ad: 'Zeki', soz: 'İlginç olan, saatin neden durduğudur.', is: 'Profesör', govde: 'ceket', renk: '#8a6a3d', renk2: '#d7e0e8', ten: '#ecbb96', sac: ['dagin', '#f0ece4'], yuz: ['gozluk', 'biyik'], el: 'kitap', boy: .92 },
    { ad: 'Aras', soz: 'Benim resimlerim duvarda değil, sokakta.', is: 'Sokak ressamı', govde: 'yelek', renk: '#2d8c8c', renk2: '#f4d35e', ten: '#d59f78', sac: ['kisa', '#5a2f1a'], sapka: ['bere', '#1f2a2a'], yuz: ['sakal'], el: 'palet' },
    { ad: 'Bahar', soz: 'Kurban. Avucunda kurumuş bir boya lekesi vardı.', is: 'Müze müdürü', govde: 'ceket', renk: '#d6dbe4', renk2: '#c0392b', ten: '#f0c2a2', sac: ['topuz', '#5b2b1a'], yuz: ['gozluk'], el: 'anahtar' }
  ]
},
{
  id: 'otel', ad: 'Kar Altında Otel', zorluk: 'Zor', n: 8,
  giris: 'Yol kapalı, telefon hattı kopuk. Dağ otelinde sekiz kişi vardı; kahvaltıya yedi kişi indi.',
  son: 'Esin’in çok satan ilk romanı Kaya’nın kayıp dağ günlüğünden kopyalanmıştı. Kaya lobide günlüğünü geri istedi. Esin sonunda bir son yazdı, ama kendi hikâyesine.',
  ipucu: [[["satir",7]],[["ust","y"]],[["ust","k"]],[["yan","M"],["yalniz"]],[["birlikte",1]],[["sutun",2],["guney",3,1]],[["yan","M"]],[]],
  odalar: { T: { ad: 'Teras', de: 'terasta', zemin: 'kar', renk: '#e6edf2' }, F: { ad: 'Mutfak', de: 'mutfakta', zemin: 'karo', renk: '#e2b15c' }, M: { ad: 'Mavi oda', de: 'mavi odada', zemin: 'hali', renk: '#5b84b1' }, L: { ad: 'Lobi', de: 'lobide', zemin: 'parke', renk: '#a86c45' }, R: { ad: 'Restoran', de: 'restoranda', zemin: 'mermer', renk: '#dcc6b0' }, K: { ad: 'Kırmızı oda', de: 'kırmızı odada', zemin: 'hali', renk: '#b0413e' } },
  oda: ['TTTTTFFF', 'TTTTTFFF', 'MMLLLFFF', 'MMLLLRRR', 'MMLLLRRR', 'KKKLLRRR', 'KKKLLRRR', 'KKKLLRRR'],
  esya: ['A..b.O.M', '.L..A..s', 'y.N.BR..', '.RL..hhB', 'M..k..Ms', 'y.Bk.R.P', '.h..M.s.', 'R.k..Ms.'],
  pencere: [[2, 0, 'b'], [6, 0, 'b'], [1, 7, 'd'], [4, 7, 'd'], [7, 4, 'g'], [7, 1, 'g']],
  kisiler: [
    { ad: 'Cemre', soz: 'Bu karda iz bırakmadan yürünmez.', is: 'Kayak hocası', govde: 'yelek', renk: '#e63f4c', renk2: '#f7f7f7', ten: '#d99e74', sac: ['kuyruk', '#d9a441'], sapka: ['ponpon', '#2a6fb0'], el: 'baton' },
    { ad: 'Demir', soz: 'Otelimde otuz yıldır tek bir tabak bile kırılmadı.', is: 'Otel sahibi', govde: 'ceket', renk: '#3b3b44', renk2: '#a33a3a', ten: '#e2ae88', sac: ['kisa', '#77716a'], yuz: ['biyik'], el: 'anahtar', en: 1.18 },
    { ad: 'Esin', soz: 'Romanımın sonunu bir türlü yazamıyordum.', is: 'Romancı', govde: 'palto', renk: '#79589c', renk2: '#ece0f5', ten: '#f3cdb0', sac: ['kut', '#7b2f1c'], yuz: ['gozluk'], el: 'kitap' },
    { ad: 'Ferit', soz: 'Çorbanın altını kısmıştım, hepsi bu.', is: 'Şef', govde: 'onluk', renk: '#fafafa', renk2: '#d98324', ten: '#c98d63', sac: ['kisa', '#1b1412'], sapka: ['asci', '#ffffff'], yuz: ['sakal'], el: 'kepce', boy: 1.1 },
    { ad: 'Gülten', soz: 'Yastıkları düzelttim, soru sormadım.', is: 'Kâhya', govde: 'elbise', renk: '#22324a', renk2: '#ffffff', ten: '#eab997', sac: ['topuz', '#b9b2a8'], sapka: ['dantel', '#ffffff'], el: 'tepsi' },
    { ad: 'Hakan', soz: 'Blöf yaparım ama yalan söylemem.', is: 'Kumarbaz', govde: 'yelek', renk: '#1f6b4f', renk2: '#f3ead6', ten: '#dca27a', sac: ['kisa', '#120e0c'], sapka: ['silindir', '#1c1c20'], el: 'kart' },
    { ad: 'Irmak', soz: 'Nabzına baktığımda çok geçti.', is: 'Doktor', govde: 'palto', renk: '#eef2f2', renk2: '#3aa0a0', ten: '#a56a45', sac: ['kivircik', '#17100e'], el: 'canta', boy: 1.04 },
    { ad: 'Kaya', soz: 'Kurban. Halatı düzgünce kesilmişti.', is: 'Dağcı', govde: 'tulum', renk: '#d97a1e', renk2: '#3c4a3c', ten: '#d08f66', sac: ['uzun', '#a88a5a'], yuz: ['sakal'], el: 'ip', boy: 1.14 }
  ]
},
{
  id: 'tiyatro', ad: 'Son Perde', zorluk: 'Uzman', n: 9,
  giris: 'Üçüncü perdede silah patlamamalıydı. Alkışlar kesildiğinde başrol oyuncusu Volkan sahnede değildi.',
  son: 'Volkan, Oya’yı turneden sildirmiş, rolünü de bir dekora vermişti. Fuaye boşken son bir reverans istedi, sonra perde indi. Alkış bekleyen tek kişi hâlâ parmak uçlarında duruyordu.',
  ipucu: [[["ust","h"]],[["birlikte",6]],[["satir",0]],[["sutun",8]],[["guney",5,2]],[["birlikte",6],["guney",6,1]],[["sutun",5]],[["birlikte",4],["dogu",1,2]],[]],
  odalar: { I: { ad: 'Işık odası', de: 'ışık odasında', zemin: 'tas', renk: '#7d7f96' }, S: { ad: 'Sahne', de: 'sahnede', zemin: 'parke', renk: '#d19a5b' }, K: { ad: 'Kulis', de: 'kuliste', zemin: 'karo', renk: '#c0808a' }, C: { ad: 'Kostüm odası', de: 'kostüm odasında', zemin: 'hali', renk: '#5a7d6e' }, D: { ad: 'Seyirci salonu', de: 'seyirci salonunda', zemin: 'hali', renk: '#96303a' }, F: { ad: 'Fuaye', de: 'fuayede', zemin: 'mermer', renk: '#e3cfa8' } },
  oda: ['IISSSSSKK', 'IISSSSSKK', 'IISSSSSKK', 'CCCSSSKKK', 'CCCDDDDDD', 'CCCDDDDDD', 'FFFDDDDDD', 'FFFFDDDDD', 'FFFFFFFFF'],
  esya: ['J.L..P.W.', '.s.hh.L.s', 'M..hh..M.', 'W.S.H..sB', '.h.k.k.k.', 'S.W..k.k.', 'B..k...kL', '.V.Mk.k..', '..b.B.V.b'],
  pencere: [[8, 1, 'g'], [8, 5, 'g'], [4, 0, 'b'], [2, 8, 'd'], [7, 0, 'b']],
  kisiler: [
    { ad: 'Levent', soz: 'Bu sahne provada böyle değildi!', is: 'Yönetmen', govde: 'palto', renk: '#2c2c33', renk2: '#c0392b', ten: '#e5b08a', sac: ['dagin', '#4a4440'], sapka: ['bere', '#5a1f28'], yuz: ['sakal'], el: 'megafon' },
    { ad: 'Mine', soz: 'Bir düğme kopmuş, rengi bana yabancı değil.', is: 'Terzi', govde: 'elbise', renk: '#4c9a8a', renk2: '#f6e27a', ten: '#f0c4a3', sac: ['kut', '#b5462a'], yuz: ['gozluk'], el: 'makas' },
    { ad: 'Nejat', soz: 'Spot söndüğünde elim şalterde değildi.', is: 'Işıkçı', govde: 'tulum', renk: '#565d78', renk2: '#f2b632', ten: '#b57a52', sac: ['kisa', '#15100e'], sapka: ['kasket', '#f2b632'], el: 'fener', boy: 1.1 },
    { ad: 'Oya', soz: 'Dansım bitince kimse alkışlamadı.', is: 'Balerin', govde: 'tutu', renk: '#f5a9c0', renk2: '#ffffff', ten: '#f4d0b6', sac: ['topuz', '#3a2018'], sapka: ['tac', '#ffd86b'], el: 'cicek' },
    { ad: 'Polat', soz: 'Dekoru tek başıma kaldırırım, sır taşıyamam.', is: 'Halterci', govde: 'yelek', renk: '#c8372d', renk2: '#f7d9b0', ten: '#cf9168', sac: ['kel', '#333'], yuz: ['biyik'], el: 'halter', en: 1.28, boy: 1.05 },
    { ad: 'Rana', soz: 'Oyunu yarım yıldızla geçiştirecektim.', is: 'Eleştirmen', govde: 'ceket', renk: '#8c8f3a', renk2: '#f0eed8', ten: '#d6a07c', sac: ['uzun', '#dcd6cf'], sapka: ['fotr', '#5a5c24'], el: 'defter' },
    { ad: 'Selçuk', soz: 'Kaybolmak benim işim, kaybetmek değil.', is: 'Sihirbaz', govde: 'pelerin', renk: '#3b2a6e', renk2: '#e23e57', ten: '#eebd98', sac: ['kisa', '#0f0c10'], sapka: ['silindir', '#241a48'], yuz: ['biyik'], el: 'degnek' },
    { ad: 'Tülin', soz: 'Bir koltuk iki kez satılmış, tuhaf değil mi?', is: 'Gişe görevlisi', govde: 'ceket', renk: '#d9742b', renk2: '#fff3dc', ten: '#8a5539', sac: ['kivircik', '#2a1712'], sapka: ['kurdele', '#fff3dc'], el: 'bilet', boy: .94 },
    { ad: 'Volkan', soz: 'Kurban. Tacı başındaydı, repliği yarım kalmıştı.', is: 'Başrol oyuncusu', govde: 'pelerin', renk: '#e8e2d2', renk2: '#b02a3a', ten: '#e9b48c', sac: ['uzun', '#c99a3f'], sapka: ['tac', '#e8b923'], el: 'kilic' }
  ]
}
];
