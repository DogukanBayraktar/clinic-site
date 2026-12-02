// Geçici içerik. Sonraki adımda veritabanına ve admin paneline taşınacak.
const site = {
  doctor: 'Op. Dr. Münür Selçuk Kendir',
  credential: '',
  specialty: 'Plastik, Rekonstrüktif ve Estetik Cerrahi Uzmanı',
  hospital: 'Acıbadem Atakent Hastanesi',
  city: 'İstanbul',
  district: 'Küçükçekmece',
  phone: '+90 553 984 55 00',
  whatsapp: '905539845500',
  email: 'selcuk_kendir@msn.com',
  address: 'Atakent Mah. 219. Sk. No: 18 E1 Blok, Daire: 14 Küçükçekmece, İstanbul',
  hours: 'Pazartesi - Cumartesi, 09:00 - 18:00'
};
const categories = [
  {
    slug: 'burun-estetigi-rinoplasti',
    name: 'Burun Estetiği (Rinoplasti)',
    text: 'Yüz oranlarıyla uyumlu, nefes alma fonksiyonunu koruyan fonksiyonel ve estetik burun cerrahisi.',
    seoTitle: 'Burun Estetiği (Rinoplasti) — İstanbul Küçükçekmece',
    seoDescription: 'Op. Dr. Münür Selçuk Kendir () ile İstanbul Acıbadem Atakent Hastanesi’nde fonksiyonel ve estetik burun ameliyatı (rinoplasti / septorinoplasti) hakkında bilgi alın.',
    procedures: [
      'Estetik ve Fonksiyonel Rinoplasti (Septorinoplasti)',
      'Burun Ucu Estetiği (Tip Plasti)',
      'Septum Deviasyonu ve Nefes Alma Problemleri Onarımı',
      'Revizyon Burun Cerrahisi'
    ],
    overview: [
      'Burun estetiği (rinoplasti), burnun yüzün diğer yapılarıyla olan oranını dengelerken aynı zamanda sağlıklı nefes alma fonksiyonunu korumayı veya iyileştirmeyi hedefleyen cerrahi bir işlemdir. Başarılı bir septorinoplasti planlamasında burun sırtı, burun ucu desteği, kıkırdak yapısı ve septum eğrilikleri birlikte değerlendirilir.',
      'İstanbul Küçükçekmece’de Acıbadem Atakent Hastanesi bünyesinde gerçekleştirilen muayenede cilt kalınlığı, kıkırdak direnci ve solunum yolu anatomisi detaylı olarak incelenir. Kişinin yüz hatlarına doğal uyum sağlayan, uzun vadede yapısal desteğini koruyan cerrahi yöntemler (septal greft ve destek teknikleri dahil) hastayla şeffaf biçimde paylaşılır.'
    ],
    faqs: [
      { q: 'Rinoplasti sonrası nefes alma problemleri de düzeltilebilir mi?', a: 'Evet. Septorinoplasti yaklaşımıyla dış görünüm planlanırken septum deviasyonu veya burun içi hava yolu darlıklarına yönelik fonksiyonel onarım aynı seansta değerlendirilebilir.' },
      { q: 'Burun estetiği ameliyatı sonrası iyileşme süreci nasıl ilerler?', a: 'İlk hafta burun ateli ve bantlar kullanılır; şişlik ve morlukların büyük kısmı ilk 2–3 haftada azalır. Burnun nihai şeklinin oturması cilt yapısına bağlı olarak 6–12 ayı bulabilir.' },
      { q: 'Rinoplasti muayenesinde nelere dikkat edilir?', a: 'Cilt kalınlığı, kıkırdak yapısı, yüz oranları, varsa önceki burun travmaları veya ameliyatları ile solunum şikayetleri muayenede ayrıntılı olarak değerlendirilir.' }
    ]
  },
  {
    slug: 'meme-estetigi-ve-rekonstruksiyon',
    name: 'Meme Estetiği ve Rekonstrüksiyonu',
    text: 'Meme büyütme, küçültme, dikleştirme ile onkolojik cerrahi sonrası meme onarımı (DIEP flep ve implant yöntemleri).',
    seoTitle: 'Meme Estetiği ve Meme Rekonstrüksiyonu — İstanbul',
    seoDescription: 'Meme büyütme, küçültme, dikleştirme ile DIEP flep ve implant/yağ grefti destekli meme rekonstrüksiyonu hakkında Op. Dr. Münür Selçuk Kendir’den bilgi alın.',
    procedures: [
      'Meme Büyütme (Silikon İmplant / Yağ Enjeksiyonu)',
      'Meme Küçültme (Redüksiyon Mammoplasti)',
      'Meme Dikleştirme (Mastopeksi)',
      'Kanser Sonrası Meme Rekonstrüksiyonu (DIEP Flep ve Prepektoral İmplant)'
    ],
    overview: [
      'Meme cerrahisi hem estetik oranları iyileştirmeye yönelik işlemleri (büyütme, küçültme, dikleştirme) hem de meme kanseri cerrahisi sonrası meme dokusunun yeniden oluşturulmasını (meme rekonstrüksiyonu) kapsar. Her iki alanda da göğüs kafesi yapısı, meme dokusunun hacmi, cilt elastikiyeti ve hastanın beklentileri kişiye özel planlamayı belirler.',
      'Özellikle onkolojik meme rekonstrüksiyonunda hastanın kendi dokusuyla yapılan serbest DIEP flep uygulamaları veya radyoterapi öyküsüne göre planlanan prepektoral implant ve yağ grefti destekli onarım yaklaşımları güncel literatür ışığında değerlendirilir. Amaç, vücut bütünlüğünü ve yaşam konforunu destekleyen doğal bir form elde etmektir.'
    ],
    faqs: [
      { q: 'Meme rekonstrüksiyonu meme kanseri ameliyatıyla eş zamanlı yapılabilir mi?', a: 'Onkoloji ve genel cerrahi ekibinin değerlendirmesine göre uygun hastalarda eş zamanlı (anında) veya tedaviler tamamlandıktan sonra geç dönem meme onarımı planlanabilir.' },
      { q: 'Meme küçültme ameliyatı hangi durumlarda önerilir?', a: 'Büyük meme hacmine bağlı sırt, boyun ve omuz ağrısı, omuzda sütyen askısı izi, cilt tahrişi ve duruş bozukluğu yaşayan hastalarda hem fonksiyonel rahatlama hem estetik orantı amacıyla değerlendirilir.' },
      { q: 'İmplant ile büyütmede boyut nasıl seçilir?', a: 'Göğüs kafesi genişliği, mevcut meme dokusu kalınlığı ve vücut proporsiyonu ölçülerek muayene sırasında hastayla birlikte karar verilir.' }
    ]
  },
  {
    slug: 'yuz-estetigi',
    name: 'Yüz Estetiği',
    text: 'Göz kapağı estetiği (blefaroplasti), yüz germe, kepçe kulak estetiği (otoplasti) ve bişektomi.',
    seoTitle: 'Yüz Estetiği ve Göz Kapağı Cerrahisi — Acıbadem Atakent',
    seoDescription: 'Göz kapağı estetiği (blefaroplasti), yüz germe, kepçe kulak ameliyatı (otoplasti) ve yüz kontur cerrahisi hakkında İstanbul Küçükçekmece’de uzman değerlendirmesi.',
    procedures: [
      'Üst ve Alt Göz Kapağı Estetiği (Blefaroplasti)',
      'Yüz ve Boyun Germe Cerrahisi',
      'Kepçe Kulak Estetiği (Otoplasti)',
      'Bişektomi (Yanak Estetiği) ve Çene Konturu'
    ],
    overview: [
      'Yüz estetiği uygulamaları; zamanla oluşan doku sarkmalarını, göz kapağı fazlalıklarını veya doğumsal şekil farklılıklarını kişinin doğal mimik ve ifadesini bozmadan dengelemeyi amaçlar. Üst ve alt göz kapağı estetiği (blefaroplasti), yorgun ifadeyi azaltmanın yanında görme alanını daraltan kapak fazlalıklarında fonksiyonel fayda da sağlar.',
      'Kepçe kulak düzeltimi (otoplasti), yüz germe ve yanak/çene kontur işlemleri İstanbul Acıbadem Atakent Hastanesi’nde hastanın yaş, kemik yapısı ve yumuşak doku özelliklerine göre planlanır.'
    ],
    faqs: [
      { q: 'Göz kapağı estetiği (blefaroplasti) lokal anesteziyle yapılabilir mi?', a: 'Üst göz kapağı estetiği çoğu hastada lokal anestezi altında konforlu biçimde gerçekleştirilebilir; alt kapak veya kombine yüz işlemlerinde genel anestezi ya da sedasyon tercih edilebilir.' },
      { q: 'Kepçe kulak estetiği (otoplasti) kalıcı mıdır?', a: 'Kulak kıkırdağının yeniden şekillendirilmesine dayanan otoplasti kalıcı sonuç hedefler; ameliyat sonrası ilk haftalarda koruyucu bandaj kullanımı önerilir.' },
      { q: 'Yüz estetiğinde doğal görünüm nasıl korunur?', a: 'Aşırı gerginlikten kaçınarak anatomik katmanlara saygılı, kişinin kendi yüz oranlarıyla uyumlu ve ölçülü bir planlama yapılması temel ilkedir.' }
    ]
  },
  {
    slug: 'vucut-sekillendirme',
    name: 'Vücut Şekillendirme',
    text: 'Karın germe (abdominoplasti), liposuction, lipödem tedavisi ve kol-bacak germe uygulamaları.',
    seoTitle: 'Vücut Şekillendirme, Karın Germe ve Liposuction — İstanbul',
    seoDescription: 'Karın germe (abdominoplasti), ultrason yardımlı liposuction, lipödem tedavisi ve kol-bacak germe ameliyatları hakkında Op. Dr. Münür Selçuk Kendir’den bilgi alın.',
    procedures: [
      'Karın Germe (Tam ve Mini Abdominoplasti)',
      'Liposuction ve Ultrason Yardımlı Yağ Alma',
      'Lipödem Cerrahi Tedavisi',
      'Kol Germe (Brakioplasti) ve Uyluk Germe'
    ],
    overview: [
      'Vücut şekillendirme cerrahisi; doğum, belirgin kilo değişimleri veya yapısal bölgesel yağ birikimleri sonrasında ortaya çıkan form bozukluklarını ve deri fazlalıklarını gidermeye odaklanır. Bu işlemler kilo verme yöntemi değil, vücut konturunu dengelemeye yönelik cerrahi uygulamalardır.',
      'Karın duvarı kas gevşekliğinin onarıldığı karın germe (abdominoplasti), bölgesel dirençli yağlara yönelik liposuction ve lipödem olgularında doku koruyucu yöntemler muayene bulgularına göre tek başına veya kombine biçimde planlanabilir.'
    ],
    faqs: [
      { q: 'Liposuction ile karın germe arasındaki fark nedir?', a: 'Liposuction cilt elastikiyeti iyi olan bölgelerdeki yağ fazlalığını azaltır; karın germe ise hem fazla deriyi çıkarır hem de gevşemiş karın duvarı kaslarını onarır.' },
      { q: 'Lipödem için cerrahi seçenekler ne zaman düşünülür?', a: 'Diyet ve egzersize dirençli, ağrı ve hassasiyetin eşlik ettiği alt ekstremite lipödem olgularında, uygun hasta grubunda doku koruyucu liposuction seçenekleri değerlendirilebilir.' },
      { q: 'Vücut şekillendirme sonrası korse ne kadar süre kullanılır?', a: 'İşlemin kapsamına göre değişmekle birlikte genellikle 4–6 hafta arası medikal korse kullanımı önerilir.' }
    ]
  },
  {
    slug: 'rekonstruktif-cerrahi-ve-mikrocerrahi',
    name: 'Rekonstrüktif Cerrahi ve Mikrocerrahi',
    text: 'Flep cerrahisi, el cerrahisi, sinir onarımları, deri tümörleri ve kronik yara tedavisi.',
    seoTitle: 'Rekonstrüktif Cerrahi, Mikrocerrahi ve El Cerrahisi — İstanbul',
    seoDescription: 'Acıbadem Atakent Hastanesi’nde flep cerrahisi, el ve üst ekstremite cerrahisi, deri tümörü rekonstrüksiyonu ve kronik yara bakımı hakkında bilgi alın.',
    procedures: [
      'Mikrocerrahi ve Serbest Flep Onarımları',
      'El Cerrahisi, Tendon ve Periferik Sinir Onarımları',
      'Deri Tümörleri Eksizyonu ve Doku Rekonstrüksiyonu',
      'Kronik Yara Bakımı ve Travma Sonrası Onarım'
    ],
    overview: [
      'Rekonstrüktif cerrahi ve mikrocerrahi; travma, tümör cerrahisi, yanık, diyabet veya doğumsal nedenlerle oluşan doku kayıplarının hem şekil hem de işlev açısından onarılmasını kapsar. Bu alanda mikroskop altında ince damar ve sinir onarımları ile vücudun farklı bölgelerinden doku aktarımları (flep cerrahisi) kritik rol oynar.',
      'Belçika Gent Üniversitesi’ndeki uluslararası fellowship deneyimi ve onkoloji eğitim hastanesi geçmişiyle Op. Dr. Münür Selçuk Kendir; el yaralanmaları, Dupuytren kontraktürü, yumuşak doku defektleri, deri tümörleri ve zor iyileşen kronik yaraların yönetiminde kapsamlı rekonstrüktif çözümler sunmaktadır.'
    ],
    faqs: [
      { q: 'Rekonstrüktif cerrahi ile estetik cerrahi arasındaki fark nedir?', a: 'Estetik cerrahi normal anatomik yapıların görünümünü iyileştirmeyi hedeflerken; rekonstrüktif cerrahi hastalık, tümör, kaza veya doğumsal nedenlerle bozulan doku ve organ fonksiyonlarını onarmaya odaklanır.' },
      { q: 'Deri tümörü çıkarıldıktan sonra iz veya doku boşluğu nasıl kapatılır?', a: 'Lezyonun boyutuna ve yerine göre doğrudan onarım, komşu dokulardan lokal flepler veya deri greftleri kullanılarak hem onkolojik güvenlik hem estetik iyileşme gözetilir.' },
      { q: 'El cerrahisinde ameliyat sonrası fizik tedavi gerekir mi?', a: 'Tendon, sinir veya eklem içeren el cerrahisi işlemlerinde fonksiyonel kazanım için kontrollü el rehabilitasyonu büyük önem taşır.' }
    ]
  },
  {
    slug: 'medikal-estetik',
    name: 'Medikal Estetik',
    text: 'Cerrahi gerektirmeyen botulinum toksin, dolgu, PRP ve cilt kalitesini destekleyen hekim uygulamaları.',
    seoTitle: 'Medikal Estetik Uygulamaları (Botoks, Dolgu, PRP) — İstanbul',
    seoDescription: 'İstanbul Küçükçekmece’de Plastik Cerrahi Uzmanı kontrolünde botulinum toksin, dermal dolgu ve PRP uygulamaları hakkında bilgilendirme.',
    procedures: [
      'Mimik Kırışıklıkları İçin Botulinum Toksin',
      'Hiyalüronik Asit Dermal Dolgu Uygulamaları',
      'PRP (Trombositten Zengin Plazma) ve Saç-Cilt Desteği',
      'Kişiye Özel Cilt Gençleştirme Planlaması'
    ],
    overview: [
      'Medikal estetik uygulamalar, cerrahi müdahale gerektirmeyen durumlarda yüz ifadesini koruyarak dinlenmiş bir görünüm sağlamayı veya cilt kalitesini desteklemeyi hedefler. Botulinum toksin ve dermal dolgu uygulamalarında yüz anatomisine ve kas dinamiklerine hakimiyet, doğal sonuçların anahtarıdır.',
      'Tüm enjeksiyon ve cilt uygulamaları muayene sonrası kişinin ihtiyacına göre planlanır; gereksiz veya abartılı müdahalelerden kaçınılarak güvenli ürün ve doğru anatomik katman prensibiyle uygulanır.'
    ],
    faqs: [
      { q: 'Botoks ve dolgu uygulamaları ne kadar sürer?', a: 'Klinik ortamında genellikle 15–30 dakika içinde tamamlanır; çoğu kişi aynı gün günlük rutinine dönebilir.' },
      { q: 'Medikal estetik işlemlerin kalıcılığı ne kadardır?', a: 'Kullanılan ürüne, uygulama bölgesine ve kişinin metabolizmasına göre değişmekle birlikte botulinum toksin ortalama 4–6 ay, hiyalüronik asit dolgular ise 6–18 ay civarında etki gösterir.' },
      { q: 'İşlemlerin uzman hekim tarafından yapılması neden önemlidir?', a: 'Yüz damar ve sinir anatomisinin karmaşıklığı nedeniyle olası komplikasyonların önlenmesi ve doğal mimik dengesinin korunması için işlemlerin yetkin hekim tarafından yapılması esastır.' }
    ]
  }
];
const posts = [
  {
    slug: 'rinoplasti-fonksiyon-ve-estetik-denge',
    title: 'Burun Estetiğinde (Rinoplasti) Fonksiyon ve Doğal Görünüm',
    category: 'Burun Estetiği',
    minutes: 4,
    date: '2026-11-18',
    excerpt: 'Septorinoplastide nefes alma sağlığı ve yüz oranları birlikte nasıl planlanır?',
    body: [
      'Burun estetiği (rinoplasti) yalnızca burnun dış şeklini küçültmek veya değiştirmek anlamına gelmez; yüzün orta hattında yer alan bu organın solunum görevini sağlıklı biçimde sürdürmesi en az görünümü kadar önemlidir. Bu nedenle günümüzde burun ameliyatları çoğunlukla septorinoplasti yaklaşımıyla, yani hem estetik hem fonksiyonel açıdan ele alınır.',
      'Muayene aşamasında burun derisinin kalınlığı, kıkırdak ve kemik çatının gücü, burun içi septum eğrilikleri ve konka (burun eti) boyutları birlikte incelenir. Ameliyat sırasında yapısal kıkırdak desteğinin korunması veya greftlerle güçlendirilmesi, uzun vadede burun ucu düşmesi ya da hava yolu daralması gibi sorunların önlenmesine yardımcı olur.',
      'Her hastanın yüz genişliği, alın-çene ilişkisi ve beklentisi farklıdır. Doğal sonuç, tek bir kalıp burun şekli uygulamak yerine kişinin kendi yüz hatlarıyla uyumlu, nefes alabilen ve abartıdan uzak bir oran yakalamaktır.'
    ]
  },
  {
    slug: 'meme-estetigi-ve-rekonstruksiyon-secenekleri',
    title: 'Meme Estetiği ve Onarım Cerrahisinde Yöntem Seçimi',
    category: 'Meme Cerrahisi',
    minutes: 5,
    date: '2026-11-08',
    excerpt: 'Meme büyütme, küçültme ve DIEP flep ile onarımda kişiye uygun karar süreci.',
    body: [
      'Meme cerrahisi estetik amaçlı büyütme, küçültme ve dikleştirme işlemlerinin yanı sıra meme kanseri tedavisi sonrasında kaybedilen dokunun yeniden yapılandırıldığı rekonstrüktif ameliyatları da içerir. Hangi tekniğin uygun olduğu göğüs duvarı ölçümlerine, cilt kalitesine ve hastanın sağlık öyküsüne göre belirlenir.',
      'Estetik meme büyütmede silikon implant seçimi kadar implantın yerleştirileceği anatomik plan da önemlidir. Küçültme ve dikleştirme ameliyatlarında ise hastanın sırt-boyun ağrılarını hafifletmek ve meme başı duyusu ile dolaşımını koruyarak orantılı bir form oluşturmak hedeflenir.',
      'Onkolojik meme onarımında ise hastanın kendi karın dokusundan aktarılan serbest DIEP flep yöntemi veya radyoterapi planına göre şekillendirilen implant ve yağ grefti kombinasyonları değerlendirilir. Ayrıntılı muayene ile her seçeneğin avantajları ve iyileşme takvimi hastayla paylaşılır.'
    ]
  },
  {
    slug: 'rekonstruktif-mikrocerrahi-ve-iyilesme',
    title: 'Rekonstrüktif Mikrocerrahi ve İyileşme Süreci',
    category: 'Mikrocerrahi',
    minutes: 4,
    date: '2026-10-28',
    excerpt: 'Flep cerrahisi, el yaralanmaları ve onarımlarda ameliyat sonrası takip süreci.',
    body: [
      'Rekonstrüktif plastik cerrahi; travmalar, tümör çıkarılması sonrası oluşan doku açıklıkları, el ve sinir yaralanmaları ya da kronik yaralar gibi hem sağlığı hem günlük işlevi etkileyen durumların onarımıyla ilgilenir. Mikrocerrahi teknikleri sayesinde milimetrik damar ve sinirlerin onarımı mümkün hale gelir.',
      'Bu tür ameliyatların başarısı kadar ameliyat sonrası bakım ve takip süreci de belirleyicidir. Aktarılan dokunun (flebin) dolaşımının yakından izlenmesi, sigara kullanımından kesinlikle uzak durulması ve enfeksiyon kontrolü iyileşmeyi doğrudan etkiler.',
      'El ve üst ekstremite cerrahisi sonrasında ise erken dönemde başlatılan kontrollü fizik tedavi ve rehabilitasyon programı, eklem hareket açıklığının ve tutma fonksiyonunun geri kazanılmasında temel rol oynar.'
    ]
  }
];
const videos = [
  { slug: 'estetik-ve-rekonstruktif-muayene', title: 'Plastik cerrahide ilk muayene nasıl yapılır?', category: 'Genel Bilgi', youtubeId: '', desc: 'Op. Dr. Münür Selçuk Kendir ile muayene ve planlama süreci.' },
  { slug: 'rinoplasti-sureci-hakkinda', title: 'Rinoplasti öncesi ve sonrası merak edilenler', category: 'Burun Estetiği (Rinoplasti)', youtubeId: '', desc: 'Fonksiyonel ve estetik burun cerrahisinde iyileşme takvimi.' },
  { slug: 'meme-onarimi-ve-estetigi', title: 'Meme estetiği ve onarım cerrahisinde seçenekler', category: 'Meme Estetiği ve Rekonstrüksiyonu', youtubeId: '', desc: 'Kişiye uygun yöntem belirlenirken dikkat edilen kriterler.' }
];
const gallery = [
  { id: 1, category: 'Burun Estetiği (Rinoplasti)' },
  { id: 2, category: 'Meme Estetiği ve Rekonstrüksiyonu' },
  { id: 3, category: 'Yüz Estetiği' },
  { id: 4, category: 'Vücut Şekillendirme' },
  { id: 5, category: 'Rekonstrüktif Cerrahi ve Mikrocerrahi' },
  { id: 6, category: 'Medikal Estetik' }
];
const journey = [
  { tag: 'Muayene', title: 'Klinik değerlendirme', text: 'Acıbadem Atakent Hastanesi’ndeki görüşmede beklentileriniz, anatomik yapınız ve sağlık öykünüz ayrıntılı incelenir.' },
  { tag: 'Planlama', title: 'Bilimsel ve kişiye özel plan', text: 'Size uygun cerrahi veya medikal seçenekler, alternatifler ve olası riskler şeffaf biçimde paylaşılır.' },
  { tag: 'Uygulama', title: 'Güvenli ameliyathane & klinik', text: 'Planlanan işlem, tam donanımlı hastane koşullarında ve güncel cerrahi standartlarla gerçekleştirilir.' },
  { tag: 'Takip', title: 'Düzenli kontrol ve iyileşme', text: 'Ameliyat veya işlem sonrası tüm kontrol randevuları planlanır, iyileşme süreciniz yakından izlenir.' }
];
const faqs = [
  { q: 'Op. Dr. Münür Selçuk Kendir hangi hastanede hasta kabul etmektedir?', a: 'Op. Dr. Münür Selçuk Kendir, 2024 yılından itibaren İstanbul Küçükçekmece’deki Acıbadem Atakent Hastanesi Plastik, Rekonstrüktif ve Estetik Cerrahi Kliniği’nde hizmet vermektedir.' },
  { q: ' unvanı ne anlama gelir?', a: ' (Fellow of the European Board of Plastic, Reconstructive and Aesthetic Surgery), Avrupa Plastik, Rekonstrüktif ve Estetik Cerrahi Yeterlilik Kurulu sınavlarını başarıyla tamamlayan uzmanlara verilen uluslararası yeterlilik unvanıdır.' },
  { q: 'Hangi estetik ve rekonstrüktif cerrahi işlemleri yapılmaktadır?', a: 'Burun estetiği (rinoplasti), meme estetiği ve kanser sonrası meme rekonstrüksiyonu (DIEP flep/implant), yüz ve göz kapağı estetiği, karın germe ve liposuction gibi vücut şekillendirme işlemleri, el cerrahisi, mikrocerrahi ve medikal estetik uygulamaları yapılmaktadır.' },
  { q: 'İlk muayenede neler değerlendirilir ve fiyat nasıl belirlenir?', a: 'Muayenede anatomik özellikleriniz, tıbbi geçmişiniz ve beklentileriniz değerlendirilir. Uygulanacak işlem kapsamı, anestezi türü ve hastane süreci kişiye göre değiştiğinden maliyet bilgisi muayene sonrasında netleştirilir.' },
  { q: 'İstanbul dışından veya yurt dışından gelen hastalar için süreç nasıl planlanır?', a: 'İlk değerlendirme ve randevu planlaması için iletişim sayfasındaki form veya telefon üzerinden ön görüşme yapılabilir; kontrol takvimi hastanın seyahat planına göre düzenlenir.' }
];
const cv = {
  fullTitle: 'Op. Dr. Münür Selçuk Kendir, ',
  birth: '13.10.1991 – Konya',
  languages: 'İngilizce (Akıcı)',
  currentInstitution: 'Acıbadem Atakent Hastanesi (2024–günümüz)',
  highlights: [
    'Hacettepe Üniversitesi Tıp Fakültesi (İngilizce) & Necmettin Erbakan Üniversitesi Uzmanlık',
    'Gent Üniversitesi (Belçika) Plastik ve Rekonstrüktif Cerrahi Fellowship',
    'Acıbadem Atakent Hastanesi (2024–günümüz)',
    'SCI indeksli dergilerde 11 makale, 6 kitap bölümü ve ulusal bilimsel ödüller'
  ],
  bio: [
    '1991 yılında Konya’da doğan Op. Dr. Münür Selçuk Kendir, Ankara Fen Lisesi’nin ardından 2009–2016 yılları arasında Hacettepe Üniversitesi Tıp Fakültesi (İngilizce) programından mezun olmuştur. Tıpta uzmanlık eğitimini 2017–2022 yılları arasında Necmettin Erbakan Üniversitesi Meram Tıp Fakültesi Plastik, Rekonstrüktif ve Estetik Cerrahi Anabilim Dalı’nda tamamlamıştır.',
    'Uzmanlık eğitimi sırasında Ocak–Mart 2022 döneminde Belçika’da Gent Üniversitesi Plastik ve Rekonstrüktif Cerrahi Bölümü’nde uluslararası fellowship programında bulunmuştur. Ardından Konya Şehir Hastanesi ve Ankara Abdurrahman Yurtaslan Onkoloji Eğitim ve Araştırma Hastanesi’nde görev yapmış; 2024 yılından itibaren Acıbadem Atakent Hastanesi’nde çalışmalarını sürdürmektedir.',
    'European Board of Plastic, Reconstructive and Aesthetic Surgery () yeterliliğine sahip olan Dr. Kendir’in; mikrocerrahi, flep cerrahisi, meme rekonstrüksiyonu ve estetik cerrahi alanlarında ulusal ve uluslararası hakemli dergilerde yayımlanmış çok sayıda makalesi, kitap bölümü ve kongre bildirisi bulunmaktadır.'
  ],
  education: [
    { period: '2017 – 2022', title: 'Necmettin Erbakan Üniversitesi Meram Tıp Fakültesi', detail: 'Plastik, Rekonstrüktif ve Estetik Cerrahi AD (Tıpta Uzmanlık Eğitimi)' },
    { period: 'Ocak – Mart 2022', title: 'Gent Üniversitesi (Belçika)', detail: 'Plastik ve Rekonstrüktif Cerrahi Bölümü (Uluslararası Fellowship)' },
    { period: '2009 – 2016', title: 'Hacettepe Üniversitesi Tıp Fakültesi (İngilizce)', detail: 'Lisans Eğitimi' },
    { period: '2005 – 2009', title: 'Ankara Fen Lisesi', detail: 'Lise Mezuniyeti' }
  ],
  thesis: {
    title: 'Sıçanlarda Ezilme Tipi Travmatik Amputasyonların Yönetiminde, Ektopik Replantasyonun Amputat Yaşayabilirliği Üzerine Etkisinin Araştırılması',
    meta: '2022, Konya · Tez Danışmanı: Prof. Dr. Bilsev İnce'
  },
  career: [
    { period: '2024 – günümüz', place: 'Acıbadem Atakent Hastanesi' },
    { period: '2023 – 2024', place: 'Ankara Abdurrahman Yurtaslan Onkoloji Eğitim ve Araştırma Hastanesi, Plastik, Rekonstrüktif ve Estetik Cerrahi Kliniği' },
    { period: '2022 – 2023', place: 'Konya Şehir Hastanesi, Plastik, Rekonstrüktif ve Estetik Cerrahi Kliniği' },
    { period: '2017 – 2022', place: 'Necmettin Erbakan Üniversitesi, Meram Tıp Fakültesi, Plastik, Rekonstrüktif ve Estetik Cerrahi AD' },
    { period: '2017', place: 'Selçuk Üniversitesi Tıp Fakültesi' },
    { period: '2016 – 2017', place: 'Erzurum Palandöken Devlet Hastanesi' }
  ],
  awards: [
    'Kendir MS, İnce B, Kılınç İ, Avunduk MC, Dadacı M. Trombositten Zengin Plazmadaki (PRP) Estradiol Seviyesi Androjenik Alopesi Tedavisi Etkinliğini Artırır mı? Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 41. Ulusal Kurultayı – Asistan Bildiri Yarışması Klinik Dal İkincilik Ödülü',
    'Necmettin Erbakan Üniversitesi Akademi Ödülleri, NEÜ’nün Genç Yıldızları kategorisi, Sağlık Bilimleri alanı, Yılın Etki Değeri En Yüksek Genç Bilim İnsanı, 2021'
  ],
  panels: [
    'Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 45. Ulusal Kurultayı, Flep Kursu – Derin Inferior Epigastrik Arter Perforatör Flebi (28 Ekim 2023)',
    'Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 45. Ulusal Kurultayı, Flep Kursu – Medial Plantar Arter Flebi (28 Ekim 2023)',
    '11. Ulusal Mikrocerrahi Kongresi ve 4. Ulusal Acil El Cerrahisi ve Mikrocerrahi Kongresi – DİEP Flep ile Meme Rekonstrüksiyonu'
  ],
  courses: [
    'Plastik Cerrahi III. Asistan Temel Eğitim Kursu (26-28 Ocak 2018)',
    'Necmettin Erbakan Üniversitesi KONÜDAM Deneysel Tıp Uygulama ve Araştırma Merkezi HADYEK Deney Hayvanları Kullanım Sertifikası Eğitim Programı (2-11 Nisan 2018)',
    'Rekonstrüktif Mikrocerrahi Derneği 32. Temel Mikrocerrahi Kursu (18-22 Eylül 2018)',
    'Türk Plastik Rekonstrüktif ve Estetik Cerrahi Derneği Batı Akdeniz Bölge Toplantısı Flep Diseksiyon Kursu (25-26 Ocak 2020)',
    'Türk Plastik Rekonstrüktif ve Estetik Cerrahi Derneği, 13’üncü Asistan Okulu (1-2 Mayıs 2021)',
    'Türk Plastik Rekonstrüktif ve Estetik Cerrahi Derneği, 15’inci Rinoplasti ve 8’inci Yüz Estetiği Kursu (28-29 Mayıs 2022)'
  ],
  publications: {
    sci: [
      'Ince B, Kendir MS, Kilinc I, Avunduk MC, Dadaci M, Savaci N. Does Estradiol Level in Platelet-Rich Plasma Improve Efficacy of Androgenic Alopecia Treatment?. Aesthet Surg J. 2020;40(11):NP613-NP618. doi:10.1093/asj/sjaa155',
      'Ince B, Kendir MS, Dadaci M. Visualizing the Pharmacologic Preconditioning Effect of Botulinum Toxin Type A by Infrared Thermography in a Rat Pedicled Perforator Island Flap Model. Plast Reconstr Surg. 2020 Oct;146(4):505e-506e.',
      'Dadaci M, Yildirim MEC, Kendir S, Ince B. Assessment of sensory outcomes after successful fingertip replantation with or without nerve repair according to amputation level. Microsurgery. 2021 Feb 16. doi: 10.1002/micr.30721. PMID: 33590499.',
      'Kendir MS, Ismayilzade M, Ince B, Uyanık O, Dadacı M. Fingertip Replantation Using Artery-Only Anastomosis With a Pulp Tissue Reduction Method. Ann Plast Surg. 2021 Jul 1;87(1):114-115. doi: 10.1097/SAP.0000000000002844. PMID: 34133370.',
      'Ismayilzade M, Dadaci M, Kendir MS, Ince B. Gracilis Muscle Interposition to Fill the Perianal Dead Space May Decrease Hospital Length of Stay in Fournier\'s Gangrene. Ann Plast Surg. 2023 Mar 8. doi: 10.1097/SAP.0000000000003517. PMID: 36921330.',
      'Kendir MS, İnce B, İsmayılzade M, Baycar Z, Nurşen HAB, Dadaci M. Evaluation of the effects of ectopic replantation on amputate survival in the management of crush traumatic amputations in rats: An experimental study. Ulus Travma Acil Cerrahi Derg. 2024 Jun;30(6):382-389. doi: 10.14744/tjtes.2024.39470. PMID: 38863288.',
      'Ismayilzade M, Ince B, Oltulu P, Baycar Z, Kendir MS, Dadaci M. (2024) "Effect of vascularized jejunal conduit flap on peripheral nerve regeneration in rats," Turkish Journal of Medical Sciences: Vol. 54: No. 4, Article 23. https://doi.org/10.55730/1300-0144.5851',
      'Kendir MS, Dadaci M, Erdi MF, Uyar I, Baycar Z, Ince B. Comparative analysis of bipedicled fasciocutaneous flaps in meningomyelocele repair: influence of perforator preservation on postoperative outcomes and hospitalization duration. Childs Nerv Syst. 2025 Apr 26;41(1):170. doi: 10.1007/s00381-025-06829-x. PMID: 40285857.',
      'Kendir, M.S., Zuhurlu, M. Evaluation Large Language Models’ Time Dependent Consistency in Aesthetic Surgery Consultations and Comparison of Their Performance Across Different Clinical Domains. Aesth Plast Surg (2025). https://doi.org/10.1007/s00266-025-05308-7',
      'Kendir MS, Ismayilzade M. Fat Graft Replacement for Reducing Implant Size May Decrease Radiotherapy-Related Complications in Prepectoral Expander-to-Implant Breast Reconstruction. Aesthet Surg J. 2025 Dec 16;46(1):49-56.',
      'Kendir MS, Dadaci M, Baycar Z, Ayçiçek ST, Fındık S, Ismayilzade M. A novel free functional muscle transfer model for animal experiments: rat triceps brachii muscle flap. Cir Cir. 2026;94(4):384-391. doi: 10.24875/CIRU.25000080. PMID: 42641184.'
    ],
    international: [
      'Yarar S, Kendir MS, Altuntas Z. Repairment of Lateral Malleol Defects with Distal Pedicled Peroneus Brevis Muscle Flap. Turkish Journal of Plastic Surgery. 2019; 27(4):217-219.',
      'Kendir MS, Dadaci M, Uyar I, Yildirim MEC. Acquired Constriction Band Syndrome Affecting Multiple Digits - A Case Report. J Hand Surg Asian Pac Vol. 2022 Jun;27(3):570-573. doi: 10.1142/S2424835522720250. PMID: 35808881.',
      'Dadaci M, Kendir MS, Baycar Z, Bilsev I. Polymethylmethacrylate bone cement utilization for hemostasis in an intraosseous arteriovenous malformation. Turkish Journal of Plastic Surgery. 2022; 30(4): 121-124. doi: 10.4103/tjps.tjps_19_22'
    ],
    national: [
      'Ismayilzade M, Dadaci M, Kendir MS, Nursen HAB, Ince B. Application of Mechanical Negative Pressure Drainage (Cupping Method) for Venous Compromise in Flap Surgery. Selcuk Med J 2024;40(3): 129-133',
      'Zuhour M, Dadacı M, Kendir S. Malar fat pad flap for the reconstruction of the orbit: case report. Acta Haematol Oncol Turc. 2025;58(1):55-57',
      'Kendir MS, Karacor Altuntas Z. Evaluation of the efficacy and safety of bipolar cauterization of the orbicularis oculi muscle for the purpose of reshaping: A retrospective, controlled, clinical study. Northwestern Med J. 2026;6(1):312-20. https://doi.org/10.54307/2026.NWMJ.173',
      'Kendir MS, Özaslan C, Dinçer B, Sagdic MF. Breast Reconstruction with Free DIEP Flap: Analysis of the First 14 Cases at an Oncology Branch Hospital. Acıbadem Üniversitesi Sağlık Bilimleri Dergisi 2026;17(2):'
    ],
    chapters: [
      'İnce B, Kendir MS. Üst ve alt ekstremitede sarkom rezeksiyonu sonrası yumuşak doku rekonstrüksiyonu. Aytekin K, Balta O, Eren MB, Kurnaz R, Zengin EÇ, editörler. Kemik Tümörleri. 1. Baskı. Ankara: Akademisyen; 2022. p.409-18.',
      'İnce B, Kendir MS. Yara bakımında vakum uygulamaları. Özbek S, editör. Plastik Cerrahide Genel Prensipler. 1. Baskı. Ankara: Türkiye Klinikleri; 2023. p.70-4.',
      'Kendir MS. Fasiyokütanöz Flepler. Yıldız K, Selimoglu MN, Evin N, editörler. Temel Flep Cerrahisi. 1. Baskı. Ankara: Akademisyen; 2023. p.53-60.',
      'Dadaci, M., Kendir, M.S. (2025). Finger Replantation. In: Ince, B. (eds) Upper Extremity Reconstruction: From Simple to Cmplex. Springer, Cham. https://doi.org/10.1007/978-3-031-89288-2_24',
      'Kendir, M.S. (2026). Examination of the Lower Extremities. In: Ince, B. (eds) Lower Extremity Reconstruction: From Simple to Cmplex. Springer, Cham. https://doi.org/10.1007/978-3-032-12753-2_1',
      'Ercocen, A.R., Kendir, M.S. (2026). Approach to Lower Extremity Osteomyelitis. In: Ince, B. (eds) Lower Extremity Reconstruction: From Simple to Cmplex. Springer, Cham. https://doi.org/10.1007/978-3-032-12753-2_18'
    ],
    oral: [
      'Kendir MS, İnce B, Kılınç İ, Avunduk MC, Dadacı M. Trombositten Zengin Plazmadaki (PRP) Estradiol Seviyesi Androjenik Alopesi Tedavisi Etkinliğini Artırır mı? Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 41. Ulusal Kurultayı – Asistan Bildiri Yarışması',
      'Kendir MS, İnce B, İsmayilzade M, Soylu A, Dadacı M. El Bileği Yerleşimli, Tendinöz Yapıları Çevrelemiş Olan Dev Ganglion Kisti: Olgu Sunumu. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 41. Ulusal Kurultayı – Sözlü Bildiri',
      'Dadacı M, Kendir MS, İnce B, Yıldırım MEC. Dev Arteriyovenöz Malformasyon Cerrahi Tedavisinde Polimetilmetakrilat Kemik Çimentosu Kullanımı. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 40. Ulusal Kurultayı – Sözlü Bildiri',
      'Yarar S, Kendir MS, Altuntaş Z. Lateral Malleol Defektlerinin Distal Pediküllü Kas Flebi ile Onarımı. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 40. Ulusal Kurultayı – Sözlü Bildiri',
      'Ismayılzade M, Dadacı M, Kendir MS, İnce B. Fournier Gangreni’nde Ölü Boşlukların Doldurulması İçin Grasilis Kas Transpozisyonu. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 43. Ulusal Kurultayı – Sözlü Bildiri',
      'Kendir MS, İnce B, Dadacı M. Sıçanlarda Ezilme Tipi Travmatik Amputasyonların Yönetiminde, Ektopik Replantasyonun Amputat Yaşayabilirliği Üzerine Etkisinin Araştırılması. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 44. Ulusal Kurultayı – Sözlü Bildiri',
      'Kendir MS, İnce B, Erol A, Dadacı M. Tümesan Lokal Anestezi ve Genel Anestezi Altında Yapılan Meme Büyütme Ameliyatlarının, Hasta Konforu ve Anestezinin Yeterliliği Açısından Karşılaştırılması. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 44. Ulusal Kurultayı – Sözlü Bildiri',
      'Kendir MS, Baycar Z. Our experience with free DIEP flap breast reconstruction during compulsory service. 2nd International Konya Microsurgery Meeting – Sözlü Bildiri',
      'Baycar Z, Kendir MS. Mandibula Şekillendirmede 3 Boyutlu Modelleme. 2nd International Konya Microsurgery Meeting – Sözlü Bildiri',
      'Kendir MS, Dadaci M, Baycar Z, Ince B. Serbest Fonksiyonel Kas Transferlerinde Kullanılabilecek Yeni Bir Deneysel Model: Rat Triseps Brachii Kas Flebi. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 45. Ulusal Kurultayı – Sözlü Bildiri',
      'Baycar Z, Dadaci M, Kendir MS, Ince B. Papaverin ve Lidokain Yüklü Nanofiberlerin Serbest Doku Transferi Başarısına Etkisi. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 45. Ulusal Kurultayı – Sözlü Bildiri',
      'Kendir MS, Dadaci M, Ismayilzade M. Medial Malleol Yumuşak Doku Defektlerinin Rekonstrüksiyonunda Kullanışlı Bir Alternatif: Medial Plantar Arter Flebi. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 46. Ulusal Kurultayı – Sözlü Bildiri',
      'Kendir MS, Zuhurlu M. The Effectiveness of Local Steroid Injection in the Treatment of Dupuytren\'s Contracture: Analysis of a Series of 22 Cases Between 2019 and 2024. 19th National Congress of Hand and Upper Extremity Surgery and 8th National Hand Rehabilitation Congress – Oral Presentation',
      'Barış T, Kendir MS, Zuhurlu M. Estetik Cerrahi Konsültasyonlarında Yapay Zeka Destekli Genişletilmiş Dil Modellerinin Zamana Bağlı Tutarlılığının Değerlendirilmesi ve Farklı Klinik Alanlardaki Performanslarının Karşılaştırılması. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 47. Ulusal Kurultayı – Sözlü Bildiri',
      'Zuhurlu M, Kendir MS. Septorinoplasti Ameliyatlarında Septal Ekstension Greft Uygulama Yönünün Cerrahi Sonuçlara Etkisi: Tek Taraflı mı, Çift Taraflı mı? Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 47. Ulusal Kurultayı – Sözlü Bildiri'
    ],
    posters: [
      'Dadaci M, Ince B, Sodali T, Yarar S, Uyar I, Yildirim MEC, Kendir MS, Gunduz P. The Influence of Bone Fixation Technique on Success in Childhood Period Finger Replantations: Case Report. The 4th Congress of Asian Pacific Federation of Societies for Reconstructive Microsurgery',
      'Dadacı M, Kendir MS, İnce B, Yıldırım MEC. Üst Dudak Yerleşimli Kaposi Sarkomu Olgusu: Nadir Bir Lokalizasyon. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 40. Ulusal Kurultayı',
      'Kendir MS, İsmayilzade M, Altuntaş Z. Uyluk Medialinde Dev Boyutta Bizar Leiomyom: Nadir Bir Olgu. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 40. Ulusal Kurultayı',
      'Tekecik M, Dadacı M, Yıldırım MEC, Kendir MS, İnce B. Zeytinyağı Enjeksiyonu Sonrası Ölümle Sonuçlanan Nekrotizan Fasiit. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 41. Ulusal Kurultayı',
      'Altuntaş Z, Kendir MS, Uyanık O, Zuhou M, Nurşen HAB. Alt Ekstremitede Gebelik Sonrası Gelişen Lipoödem, Ultrason Yardımlı Liposakşın (UYL) ile Tedavisi: Olgu Sunumu. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 41. Ulusal Kurultayı',
      'Kendir MS, Dadacı M, Baycar Z, Nurşen HAB, İnce B. Karın Ön Duvarı Yerleşimli Glomanjiom: Olgu Sunumu. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 42. Ulusal Kurultayı',
      'Zuhour M, Dadacı M, İsmayilzade M, Kendir MS, İnce B. Parosteal Lipom Basısına Bağlı Gelişen Posterior İnterosseöz Sinir Sendromu. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 42. Ulusal Kurultayı',
      'Altuntaş Z, Nurşen HAB, Kendir MS, Uyanık O. Skalpin Malign Periferik Sinir Kılıfı Tümörü: Nadir Bir Olgu. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 42. Ulusal Kurultayı',
      'Tekecik M, Dadacı M, Kendir MS, Baycar Z, İnce B. Nodüler Fasiit’e Bağlı Orta Falanksta Kortikal Erozyon: Olgu Sunumu. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 42. Ulusal Kurultayı',
      'Soylu A, Dadacı M, İsmayılzade M, Kendir MS, İnce B. Triseps Kasında İntramüsküler Kavernöz Hemanjiyom: Nadir Bir Olgu. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 42. Ulusal Kurultayı',
      'Altuntaş Z, Zuhour M, Kendir MS, Uyanık O. Diyabetes Mellitus Hastasında Kısmi Kalınlıkta Deri Grefti Donör Sahasında Görülen Piyoderma Gangrenozum: Nadir Bir Olgu. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 42. Ulusal Kurultayı',
      'Öztürk P, Kendir MS, Zuhal E, İnce B. İntramusküler Yerleşimli Ganglion Kisti. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 42. Ulusal Kurultayı',
      'Altuntaş Z, Nurşen HAB, Kendir MS, İsmayılzade M. Alt Ekstremitenin Avülziyon Tipi Yaralanmalarında Subtotal Ampute Cilt Flebinin Tam Kalınlıkta Deri Grefti Olarak Kullanımı. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 42. Ulusal Kurultayı',
      'Altuntaş Z, Baycar Z, İsmayılzade M, Kendir MS. Alın ve Üst Göz Kapağında İzole Nörofibroma. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 42. Ulusal Kurultayı',
      'Soylu A, Dadaci M, Ismayılzade M, Kendir S, İnce B. Kriptotia Onarımında Farklı Bir Teknik: Kıkırdak Transpozisyonu. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 43. Ulusal Kurultayı',
      'Kendir MS, Dadacı M, Nurşen HAB, İnce B. Aurikula Yerleşimli, İğsi Hücreli Mezenkimal Tümör Patolojik Ön Tanısı Sebebiyle Geniş Sınırlarla Rezeksiyon Yapılan Benign Lezyon: Vaka Sunumu. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 43. Ulusal Kurultayı',
      'Gök O, Dadacı M, Kendir MS, İnce B. Trifalangeal Başparmak: Nadir Bir Olgu. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 43. Ulusal Kurultayı',
      'İnce B, Nurşen HAB, Kendir S, Soylu A, Zuhal E, Dadacı M. Defekt İçeren Sinir Hasarlarında Alternatif Bir Teknik; Ven Konduiti ile Sinir Onarımı. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 43. Ulusal Kurultayı',
      'Kendir MS, Kaya Y, Zuhour M, Tekecik M, İnce B. Elektrik Yanığı Sonrası Fonksiyonel Vastus Lateralis ile Onarım Yapılan Vaka. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 44. Ulusal Kurultayı',
      'Kendir MS. Onkoloji Dal Hastanesinde Gerçekleştirilmiş Olan Meme Rekonstrüksiyonu Vakalarında Erken Dönem Tecrübelerimiz. Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 45. Ulusal Kurultayı',
      'Ismayılzada M, Dadacı M, Kendir MS, Nurşen HAB. Flep Cerrahisinde Venöz Yetersizlikte Mekanik Negatif Basınçlı Drenaj Yönteminin Kullanımı. 45th National Congress of the Turkish Plastic, Reconstructive and Aesthetic Surgery Association'
    ],
    congresses: [
      'Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 40. Ulusal Kurultayı (17-21 Ekim 2018)',
      'Estetik Plastik Cerrahi Derneği 23. Ulusal Kongresi (12-13 Ocak 2019)',
      'Konya Mikrocerrahi Günleri (13-14 Nisan 2019)',
      'Uluslararası İş Kazaları, El Yaralanmaları ve Uzuv Kopmaları Kongresi (26-27 Nisan 2019)',
      'Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 41. Ulusal Kurultayı (26-30 Ekim 2019)',
      'Metüm Günleri (28-29 Kasım 2019)',
      'Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 42. Ulusal Kurultayı (22-25 Ekim 2020)',
      'Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği Kış Sempozyumu, Yüz Bölgesinin Medikal Estetik Uygulamaları (13-14 Mart 2021)',
      'Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 43. Ulusal Kurultayı (10-14 Kasım 2021)',
      'Rekonstrüktif Mikrocerrahi Derneği, 9’uncu Ulusal Rekonstrüktif Mikrocerrahi Kongresi ve 2’inci Ulusal Acil El Cerrahisi ve Mikrocerrahi Kongresi (18-21 Mayıs 2022)',
      'Uluslararası Konya Mikrocerrahi Günleri, Organizasyon Komitesi (23-24 Eylül 2022)',
      'Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 44. Ulusal Kurultayı (2-6 Kasım 2022)',
      '2. Uluslararası Konya Mikrocerrahi Günleri (29 Eylül – 1 Ekim 2023)',
      'Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 45. Ulusal Kurultayı (28 Ekim - 2 Kasım 2023)',
      '14th Eurasian International Aesthetic Plastic Live Surgery Congress (24-26 Mayıs 2024)',
      'Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 46. Ulusal Kurultayı (23-27 Ekim 2024)',
      'Türk Plastik, Rekonstrüktif ve Estetik Cerrahi Derneği 47. Ulusal Kurultayı (15-19 Ekim 2025)'
    ]
  }
};
module.exports = { site, cv, categories, posts, videos, gallery, journey, faqs };
