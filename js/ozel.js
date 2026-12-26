// Özel kurallı vakalar. araclar/ozel.js üretir: harita ve çözüm aynıdır, ifadeler kurala göre seçilmiştir.
for (const [id, o] of Object.entries({
"pansiyon":{"kural":{"kilit":"B"},"ipucu":[[["ust","y"]],[["yan","B"]],[["oda","A"],["bati",3,1]],[["sutun",3],["guney",0,3]],[["anahtar",0]],[]]},
"kitapci":{"kural":{"karanlik":"C","esik":3},"ipucu":[[["pencere"]],[["yan","R"],["oda","B"]],[["ust","s"]],[["birlikte",0]],[["yalniz"],["kuzey",3,2]],[]]},
"degirmen":{"kural":{"karanlik":"A","esik":3},"ipucu":[[["yan","E"]],[["oda","D"],["ust","s"]],[["kuzey",4,0]],[["yalniz"],["pencere"]],[["guney",0,1]],[]]},
"radyo":{"kural":{"yalanci":2},"ipucu":[[["dogu",3,3],["yan","P"]],[["sutun",4],["birlikte",4]],[["pencere"]],[["birlikte",2]],[["satir",5]],[["oda","D"],["kuzey",3,2]],[]]},
"banka":{"kural":{"kilit":"B"},"ipucu":[[["ust","s"]],[["yan","T"]],[["yan","R"]],[["anahtar",0]],[["satir",0],["birlikte",3]],[["bati",3,2]],[]]},
"galeri":{"kural":{"yalanci":2},"ipucu":[[["dogu",1,3],["yan","V"]],[["satir",1]],[["birlikte",0]],[["birlikte",5],["guney",2,2]],[["sutun",0],["yan","H"]],[["yan","F"]],[["pencere"]],[]]},
"kumarhane":{"kural":{"yalanci":5},"ipucu":[[["yan","H"]],[["yan","L"],["bati",2,1]],[["degil","C"],["ayri",4]],[["sutun",7]],[["birlikte",5],["yan","S"]],[["oda","F"]],[["ust","t"],["satir",6]],[]]},
"manastir":{"kural":{"kilit":"D"},"ipucu":[[["ust","b"]],[["guney",2,3]],[["ust","h"],["yalniz"]],[["anahtar",0],["guney",4,0]],[["satir",4]],[["pencere"]],[["sutun",5]],[]]},
"casus":{"kural":{"yalanci":4},"ipucu":[[["yan","M"],["satir",3]],[["kuzey",4,1],["ust","s"]],[["birlikte",1],["sutun",4]],[["guney",1,3],["bati",5,1]],[["sutun",4]],[["guney",0,0],["yan","M"]],[["bati",0,3],["ayri",1]],[["yan","T"]],[]]},
"metro":{"kural":{"karanlik":"D","esik":3},"ipucu":[[["birlikte",2]],[["yan","L"]],[["sutun",3],["guney",7,1]],[["yan","O"],["kuzey",6,3]],[["bati",5,1]],[["ust","t"]],[["sutun",8]],[["birlikte",1]],[]]}})) Object.assign(VAKALAR.find(v => v.id === id), o);
