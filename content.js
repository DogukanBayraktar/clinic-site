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
  street: 'Atakent Mah. 219. Sk. No: 18 E1 Blok, Daire: 14',
  address: 'Atakent Mah. 219. Sk. No: 18 E1 Blok, Daire: 14 Küçükçekmece, İstanbul',
  hours: 'Pazartesi - Cumartesi, 09:00 - 18:00',
  // Tek kaynak: hem görünen metin hem schema buradan üretilir.
  openingHours: {
    label: 'Pazartesi - Cumartesi',
    opens: '09:00',
    closes: '18:00',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  },
  legalUpdatedAt: '2026-12-01'
};
const categories = [
  {
    slug: 'burun-estetigi-rinoplasti',
    image: '/images/burun.jpeg',
    name: 'Burun Estetiği (Rinoplasti)',
    text: 'Yüz oranlarıyla uyumlu, nefes alma fonksiyonunu koruyan fonksiyonel ve estetik burun cerrahisi.',
    seoTitle: 'Burun Estetiği (Rinoplasti) — İstanbul Küçükçekmece',
    seoDescription: 'Op. Dr. Münür Selçuk Kendir ile İstanbul Acıbadem Atakent Hastanesi’nde fonksiyonel ve estetik burun ameliyatı (rinoplasti / septorinoplasti) hakkında bilgi alın.',
    procedures: [
      'Estetik ve Fonksiyonel Rinoplasti (Septorinoplasti)',
      'Burun Ucu Estetiği (Tip Plasti)',
      'Septum Deviasyonu ve Nefes Alma Problemleri Onarımı',
      'Revizyon Burun Cerrahisi'
    ],
    overview: [
      'Burun estetiği (rinoplasti), burnun yüzün diğer yapılarıyla olan oranını dengelerken aynı zamanda sağlıklı nefes alma fonksiyonunu korumayı veya iyileştirmeyi hedefleyen cerrahi bir işlemdir. Op. Dr. Münür Selçuk Kendir, İstanbul Küçükçekmece’de Acıbadem Atakent Hastanesi bünyesinde burun estetiği değerlendirmelerini; yüz oranları, cilt yapısı, kıkırdak desteği ve hava yolu fonksiyonu birlikte ele alarak planlar.',
      'Septorinoplasti planlamasında yalnızca burun sırtı veya burun ucu şekli değil, septum deviasyonu, burun içi daralmalar ve nefes alma şikayetleri de ayrıntılı olarak incelenir. Böylece estetik hedefler ile fonksiyonel ihtiyaçlar aynı cerrahi planda dengelenir. Gerekli görülen olgularda septal greft ve destek teknikleriyle burun yapısının uzun dönemde dengeli kalması amaçlanır.',
      'Muayenede hastanın beklentileri, önceki ameliyat veya travma öyküsü, cilt kalınlığı ve yüz bütünü değerlendirilir; mümkün olan seçenekler, iyileşme süreci ve olası riskler açık şekilde konuşulur. Revizyon burun cerrahisi gereken olgularda da mevcut doku ve destek yapısı ayrıca analiz edilerek kişiye özel bir yol haritası oluşturulur.'
    ],
    faqs: [
      { q: 'Rinoplasti sonrası nefes alma problemleri de düzeltilebilir mi?', a: 'Evet. Septorinoplasti yaklaşımıyla dış görünüm planlanırken septum deviasyonu veya burun içi hava yolu darlıklarına yönelik fonksiyonel onarım aynı seansta değerlendirilebilir.' },
      { q: 'Burun estetiği ameliyatı sonrası iyileşme süreci nasıl ilerler?', a: 'İlk hafta burun ateli ve bantlar kullanılır; şişlik ve morlukların büyük kısmı ilk 2–3 haftada azalır. Burnun nihai şeklinin oturması cilt yapısına bağlı olarak 6–12 ayı bulabilir.' },
      { q: 'Rinoplasti muayenesinde nelere dikkat edilir?', a: 'Cilt kalınlığı, kıkırdak yapısı, yüz oranları, varsa önceki burun travmaları veya ameliyatları ile solunum şikayetleri muayenede ayrıntılı olarak değerlendirilir.' }
    ]
  },
  {
    slug: 'meme-estetigi-ve-rekonstruksiyon',
    image: '/images/meme.jpeg',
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
      'Meme cerrahisi hem estetik oranları iyileştirmeye yönelik işlemleri (büyütme, küçültme, dikleştirme) hem de meme kanseri cerrahisi sonrası meme dokusunun yeniden oluşturulmasını (meme rekonstrüksiyonu) kapsar. Her iki alanda da göğüs kafesi yapısı, mevcut meme dokusunun hacmi, cilt elastikiyeti ve hastanın beklentileri kişiye özel planlamayı belirler.',
      'İstanbul Küçükçekmece’de Acıbadem Atakent Hastanesi’nde yapılan muayenede meme asimetrisi, doku kalınlığı, meme başı konumu ve omuz-sırt ağrıları gibi fonksiyonel yakınmalar birlikte değerlendirilir. Meme büyütmede implant veya yağ enjeksiyonu seçenekleri; meme küçültmede ise alınacak doku miktarı ve iz planlaması hastayla birlikte belirlenir.',
      'Onkolojik meme rekonstrüksiyonunda hastanın kendi dokusuyla yapılan serbest DIEP flep uygulamaları veya radyoterapi öyküsüne göre planlanan prepektoral implant ve yağ grefti destekli onarım yaklaşımları güncel literatür ışığında değerlendirilir. Amaç, vücut bütünlüğünü ve yaşam konforunu destekleyen doğal bir form elde etmektir. Tüm kararlar onkoloji ve genel cerrahi ekibiyle gerektiğinde birlikte alınır.'
    ],
    faqs: [
      { q: 'Meme rekonstrüksiyonu meme kanseri ameliyatıyla eş zamanlı yapılabilir mi?', a: 'Onkoloji ve genel cerrahi ekibinin değerlendirmesine göre uygun hastalarda eş zamanlı (anında) veya tedaviler tamamlandıktan sonra geç dönem meme onarımı planlanabilir.' },
      { q: 'Meme küçültme ameliyatı hangi durumlarda önerilir?', a: 'Büyük meme hacmine bağlı sırt, boyun ve omuz ağrısı, omuzda sütyen askısı izi, cilt tahrişi ve duruş bozukluğu yaşayan hastalarda hem fonksiyonel rahatlama hem estetik orantı amacıyla değerlendirilir.' },
      { q: 'İmplant ile büyütmede boyut nasıl seçilir?', a: 'Göğüs kafesi genişliği, mevcut meme dokusu kalınlığı ve vücut proporsiyonu ölçülerek muayene sırasında hastayla birlikte karar verilir.' }
    ]
  },
  {
    slug: 'yuz-estetigi',
    image: '/images/yuz.jpeg',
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
      'Yüz estetiği uygulamaları; zamanla oluşan doku sarkmalarını, göz kapağı fazlalıklarını veya doğumsal şekil farklılıklarını kişinin doğal mimik ve ifadesini bozmadan dengelemeyi amaçlar. Op. Dr. Münür Selçuk Kendir, İstanbul Küçükçekmece’de Acıbadem Atakent Hastanesi’nde yüz estetiği planlamasını hastanın yaşı, cilt kalitesi, kemik yapısı ve yumuşak doku özelliklerine göre yapar.',
      'Üst ve alt göz kapağı estetiği (blefaroplasti), yorgun ifadeyi azaltmanın yanında görme alanını daraltan kapak fazlalıklarında fonksiyonel fayda da sağlar. Yüz ve boyun germe cerrahisinde amaç, aşırı gerginlikten kaçınarak kişinin kendi yüz hatlarıyla uyumlu, doğal bir görünüm elde etmektir. Kepçe kulak estetiği (otoplasti) ise kulak kıkırdağının yeniden şekillendirilmesiyle dengeli bir kulak açısı hedefler.',
      'Bişektomi ve çene konturu gibi yüz kontur işlemleri, yüzün alt üçte birlik bölümündeki oranları değerlendirerek planlanır. Muayenede cilt elastikiyeti, mimik hareketleri ve yara iyileşme eğilimi göz önünde bulundurulur; işlem seçenekleri, beklenen sonuç ve iyileşme takvimi hastayla şeffaf biçimde paylaşılır.'
    ],
    faqs: [
      { q: 'Göz kapağı estetiği (blefaroplasti) lokal anesteziyle yapılabilir mi?', a: 'Üst göz kapağı estetiği çoğu hastada lokal anestezi altında konforlu biçimde gerçekleştirilebilir; alt kapak veya kombine yüz işlemlerinde genel anestezi ya da sedasyon tercih edilebilir.' },
      { q: 'Kepçe kulak estetiği (otoplasti) kalıcı mıdır?', a: 'Kulak kıkırdağının yeniden şekillendirilmesine dayanan otoplasti kalıcı sonuç hedefler; ameliyat sonrası ilk haftalarda koruyucu bandaj kullanımı önerilir.' },
      { q: 'Yüz estetiğinde doğal görünüm nasıl korunur?', a: 'Aşırı gerginlikten kaçınarak anatomik katmanlara saygılı, kişinin kendi yüz oranlarıyla uyumlu ve ölçülü bir planlama yapılması temel ilkedir.' }
    ]
  },
  {
    slug: 'vucut-sekillendirme',
    image: '/images/vucud.jpeg',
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
      'Vücut şekillendirme cerrahisi; doğum, belirgin kilo değişimleri veya yapısal bölgesel yağ birikimleri sonrasında ortaya çıkan form bozukluklarını ve deri fazlalıklarını gidermeye odaklanır. Bu işlemler kilo verme yöntemi değil, vücut konturunu dengelemeye yönelik cerrahi uygulamalardır. İstanbul Küçükçekmece’de Acıbadem Atakent Hastanesi’nde planlama, kişinin genel sağlık durumu ve cilt elastikiyeti gözetilerek yapılır.',
      'Karın duvarı kas gevşekliğinin onarıldığı karın germe (abdominoplasti), bölgesel dirençli yağlara yönelik liposuction ve lipödem olgularında doku koruyucu yöntemler muayene bulgularına göre tek başına veya kombine biçimde planlanabilir. Kol germe (brakioplasti) ve uyluk germe uygulamalarında iz yerleşimi ve deri fazlalığının dağılımı önceden değerlendirilir.',
      'Liposuction; ultrason yardımlı yağ alma gibi seçeneklerle cilt kalitesi uygun bölgelerde kontur düzeltmeyi hedefler. Lipödemde ise ağrı, hassasiyet ve bölgesel yağ birikimi birlikte değerlendirilerek uygun hastalarda doku koruyucu cerrahi seçenekler konuşulur. Ameliyat sonrası korse kullanımı, lenfatik bakım ve kontroller iyileşme sürecinin parçası olarak hastaya anlatılır.'
    ],
    faqs: [
      { q: 'Liposuction ile karın germe arasındaki fark nedir?', a: 'Liposuction cilt elastikiyeti iyi olan bölgelerdeki yağ fazlalığını azaltır; karın germe ise hem fazla deriyi çıkarır hem de gevşemiş karın duvarı kaslarını onarır.' },
      { q: 'Lipödem için cerrahi seçenekler ne zaman düşünülür?', a: 'Diyet ve egzersize dirençli, ağrı ve hassasiyetin eşlik ettiği alt ekstremite lipödem olgularında, uygun hasta grubunda doku koruyucu liposuction seçenekleri değerlendirilebilir.' },
      { q: 'Vücut şekillendirme sonrası korse ne kadar süre kullanılır?', a: 'İşlemin kapsamına göre değişmekle birlikte genellikle 4–6 hafta arası medikal korse kullanımı önerilir.' }
    ]
  },
  {
    slug: 'rekonstruktif-cerrahi-ve-mikrocerrahi',
    image: '/images/mikrocerrahi.jpeg',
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
      'Rekonstrüktif cerrahi ve mikrocerrahi; travma, tümör cerrahisi, yanık, diyabet veya doğumsal nedenlerle oluşan doku kayıplarının hem şekil hem de işlev açısından onarılmasını kapsar. Bu alanda mikroskop altında ince damar ve sinir onarımları ile vücudun farklı bölgelerinden doku aktarımları (flep cerrahisi) kritik rol oynar. İstanbul Küçükçekmece’de Acıbadem Atakent Hastanesi bünyesinde bu süreçler multidisipliner yaklaşımla yürütülür.',
      'Belçika Gent Üniversitesi’ndeki uluslararası fellowship deneyimi ve onkoloji eğitim hastanesi geçmişiyle Op. Dr. Münür Selçuk Kendir; el yaralanmaları, Dupuytren kontraktürü, yumuşak doku defektleri, deri tümörleri ve zor iyileşen kronik yaraların yönetiminde kapsamlı rekonstrüktif çözümler sunmaktadır.',
      'Serbest flep onarımlarında damar ve sinir devamlılığının sağlanması, yara iyileşmesi ve fonksiyonel geri dönüş açısından belirleyicidir. El cerrahisinde tendon, sinir ve eklem yaralanmalarının erken dönemde değerlendirilmesi; gerektiğinde kontrollü rehabilitasyonla desteklenmesi fonksiyonel kazanımı artırır. Deri tümörlerinde ise onkolojik güvenlik önceliği korunarak estetik açıdan kabul edilebilir onarım planlanır.'
    ],
    faqs: [
      { q: 'Rekonstrüktif cerrahi ile estetik cerrahi arasındaki fark nedir?', a: 'Estetik cerrahi normal anatomik yapıların görünümünü iyileştirmeyi hedeflerken; rekonstrüktif cerrahi hastalık, tümör, kaza veya doğumsal nedenlerle bozulan doku ve organ fonksiyonlarını onarmaya odaklanır.' },
      { q: 'Deri tümörü çıkarıldıktan sonra iz veya doku boşluğu nasıl kapatılır?', a: 'Lezyonun boyutuna ve yerine göre doğrudan onarım, komşu dokulardan lokal flepler veya deri greftleri kullanılarak hem onkolojik güvenlik hem estetik iyileşme gözetilir.' },
      { q: 'El cerrahisinde ameliyat sonrası fizik tedavi gerekir mi?', a: 'Tendon, sinir veya eklem içeren el cerrahisi işlemlerinde fonksiyonel kazanım için kontrollü el rehabilitasyonu büyük önem taşır.' }
    ]
  },
  {
    slug: 'medikal-estetik',
    image: '/images/medikal.jpeg',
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
      'Medikal estetik uygulamalar, cerrahi müdahale gerektirmeyen durumlarda yüz ifadesini koruyarak dinlenmiş bir görünüm sağlamayı veya cilt kalitesini desteklemeyi hedefler. Botulinum toksin ve dermal dolgu uygulamalarında yüz anatomisine ve kas dinamiklerine hakimiyet, doğal sonuçların anahtarıdır. İstanbul Küçükçekmece’de Acıbadem Atakent Hastanesi’nde uygulamalar plastik cerrahi uzmanı değerlendirmesiyle planlanır.',
      'Tüm enjeksiyon ve cilt uygulamaları muayene sonrası kişinin ihtiyacına göre planlanır; gereksiz veya abartılı müdahalelerden kaçınılarak güvenli ürün ve doğru anatomik katman prensibiyle uygulanır. Mimik kırışıklıkları için botulinum toksin, hacim kaybı ve kontur düzeltme için hiyalüronik asit dolgu, cilt ve saç kalitesi desteği için PRP seçenekleri kişiye göre değerlendirilir.',
      'Uygulama öncesinde alerji öyküsü, kullanılan ilaçlar ve cilt durumu gözden geçirilir; beklenen etki süresi, olası yan etkiler ve kontrol aralıkları hastaya açıklanır. Amaç, kişinin kendi ifadesini koruyan ölçülü ve güvenli bir görünüm elde etmektir.'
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
    slug: 'burun-estetigi-iyilesme-sureci',
    image: '/images/blog/burun-estetigi.jpeg',
    title: 'Burun Estetiği Sonrası İyileşme: Hafta Hafta Ne Beklenir?',
    category: 'Burun Estetiği',
    minutes: 6,
    date: '2026-12-05',
    updated: '2026-12-05',
    relatedCategory: 'burun-estetigi-rinoplasti',
    excerpt: 'Rinoplasti sonrası ilk 24 saatten 12. aya kadar şişlik, morluk, atel, nefes alma ve günlük yaşama dönüş sürecinin hafta hafta özeti.',
    body: [
      'Burun estetiği (rinoplasti) sonrası iyileşme, kişinin cilt yapısına, kıkırdak özelliklerine ve uygulanan cerrahi tekniğe göre değişmekle birlikte belirli bir takvim izler. Bu yazıda İstanbul Küçükçekmece’deki Acıbadem Atakent Hastanesi’nde planlanan rinoplasti süreçlerinde hastalara sıkça anlatılan hafta hafta iyileşme beklentilerini özetliyoruz.',
      { h: 'İlk 24–72 saat: en yoğun şişlik ve dinlenme dönemi' },
      { p: 'Ameliyat sonrası ilk günlerde burun çevresinde şişlik, göz kapaklarında morluk ve hafif kanama olabilir. Bu dönemde baş yüksekte tutulur, soğuk uygulama önerilir ve ağır fiziksel aktiviteden kaçınılır.' },
      { ul: [
        'Başınızı iki yastıkla yüksekte tutun; mümkün olduğunca sırt üstü uyuyun.',
        'Doktorunuzun önerdiği ağrı kesicileri kullanın; aspirin ve kan sulandırıcılardan kaçının.',
        'Burun içi tampon varsa çıkarılma zamanını mutlaka hekiminize sorun.',
        'Sıcak duş, sauna ve ağır egzersizleri ilk hafta erteleyin.'
      ] },
      { h: 'İlk hafta: atel ve kontroller' },
      { p: 'Genellikle burun sırtında atel ve bantlar bulunur. İlk kontrol muayenesinde atel çıkarılır, dikişler ve burun içi iyileşme değerlendirilir. Bu dönemde burun tıkanıklığı hissi normaldir; burun içi ödem ve kabuklanma nefes almayı geçici olarak etkileyebilir.' },
      { h: '2–3. haftalar: morlukların gerilemesi' },
      { p: 'Göz çevresindeki morlukların büyük kısmı 2–3 hafta içinde solar. Şişlik ise daha yavaş geriler. Bu dönemde hafif yürüyüşlere başlanabilir; ancak darbe riski taşıyan sporlar ve yüzme için hekiminizin onayını almalısınız.' },
      { h: '1–3. ay: şeklin belirginleşmesi' },
      { p: 'Burun ucu ve sırtındaki ödem azaldıkça şekil daha net görünür hale gelir. Cilt kalınlığı fazla olan hastalarda bu süreç daha uzun olabilir. Bu dönemde sabırlı olmak ve sık sık ayna karşısında değerlendirme yapmamak önerilir.' },
      { h: '6–12. ay: nihai sonuca yaklaşma' },
      { p: 'Rinoplastide burnun nihai şekli çoğu hastada 6–12 ay içinde oturur. İnce ciltli hastalarda bu süre daha kısa, kalın ciltli ve revizyon cerrahisi geçiren hastalarda daha uzun olabilir.' },
      { h: 'İyileşmeyi destekleyen günlük alışkanlıklar' },
      { ul: [
        'Sigara kullanımından uzak durun; sigara doku iyileşmesini ve damar dolaşımını olumsuz etkiler.',
        'Bol su için, tuz tüketimini sınırlayarak ödemi azaltın.',
        'Güneşten korunun; ilk aylarda yüksek faktörlü güneş koruyucu kullanın.',
        'Gözlük kullanıyorsanız burun sırtına baskı yapmayan askı veya kontakt lens tercih edin.',
        'Kontrol randevularınızı aksatmayın.'
      ] },
      { p: 'İyileşme süreci kişiye özeldir; burada verilen süreler genel bilgilendirme amaçlıdır. Burun estetiği planlaması ve kişisel iyileşme takviminiz için İstanbul Küçükçekmece’deki Acıbadem Atakent Hastanesi’nde muayene olabilirsiniz.' }
    ],
    faqs: [
      { q: 'Rinoplasti sonrası ne zaman işe dönebilirim?', a: 'Masa başı işlerde genellikle 7–10 gün sonra, fiziksel efor gerektiren işlerde ise 3–4 hafta sonra dönüş planlanabilir. Kesin süre iyileşmenize ve hekiminizin değerlendirmesine bağlıdır.' },
      { q: 'Burun estetiği sonrası gözlük takabilir miyim?', a: 'İlk 4–6 hafta gözlüğün burun sırtına baskı yapmaması önerilir. Bu dönemde kontakt lens veya özel askı kullanılabilir.' },
      { q: 'Şişlik tamamen ne zaman geçer?', a: 'Belirgin şişlik 2–3 haftada azalır; burun ucundaki ince ödem ise cilt yapısına göre 6–12 aya kadar sürebilir.' }
    ]
  },
  {
    slug: 'blefaroplasti-goz-kapagi-estetigi',
    image: '/images/blog/goz-kapagi.jpeg',
    title: 'Göz Kapağı Estetiği (Blefaroplasti) Kimler İçin Uygundur?',
    category: 'Yüz Estetiği',
    minutes: 5,
    date: '2026-12-01',
    updated: '2026-12-01',
    relatedCategory: 'yuz-estetigi',
    excerpt: 'Üst ve alt göz kapağı estetiğinin kimlere uygun olduğu, yaş aralığı, fonksiyonel faydaları, iz durumu ve iyileşme süreci.',
    body: [
      'Blefaroplasti, göz kapağındaki fazla deri ve yağ dokusunun alınarak daha dinlenmiş ve açık bir bakış elde edilmesini amaçlayan cerrahi bir işlemdir. Yalnızca estetik değil, görme alanını daraltan kapak sarkmalarında fonksiyonel bir düzeltme olarak da değerlendirilir.',
      { h: 'Kimler için uygundur?' },
      { ul: [
        'Üst göz kapağında sarkma nedeniyle görme alanı daralan kişiler',
        'Göz çevresinde torbalanma ve yorgun ifade şikayeti olanlar',
        'Mimik çizgileri ve kapak fazlalığı nedeniyle makyaj uygulamakta zorlananlar',
        'Genel sağlık durumu ameliyata uygun olan yetişkinler'
      ] },
      { p: 'Blefaroplasti çoğunlukla 35 yaş sonrası daha sık tercih edilse de, doğumsal veya ailesel kapak fazlalığı olan genç hastalarda da uygun endikasyon varsa değerlendirilebilir. Karar, göz hastalıkları ve plastik cerrahi açısından yapılan muayene ile verilir.' },
      { h: 'Üst ve alt kapak arasındaki fark' },
      { p: 'Üst kapak blefaroplastisi genellikle kapak sarkmasını ve fazla deriyi düzeltir. Alt kapak blefaroplastisi ise göz altı torbalarının ve deri gevşekliğinin giderilmesine odaklanır. İhtiyaca göre yalnızca üst, yalnızca alt veya kombine işlem planlanabilir.' },
      { h: 'Fonksiyonel faydaları' },
      { p: 'Ağır kapak sarkması görme alanını kısıtlayabilir, kaşları sürekli kaldırma ihtiyacı yaratabilir ve baş ağrısına yol açabilir. Uygun hastalarda blefaroplasti görme konforunu artırabilir ve göz çevresindeki yorgun görünümü azaltabilir.' },
      { h: 'İz kalır mı?' },
      { p: 'Üst kapak insizyonu doğal kapak kıvrımına yerleştirildiği için iz genellikle belirgin değildir ve zamanla solar. Alt kapakta ise insizyon göz kenarına yakın planlanır. İz iyileşmesi kişinin cilt yapısına ve bakımına göre değişir.' },
      { h: 'İyileşme süreci' },
      { ul: [
        'İlk 24–48 saatte soğuk uygulama ve baş yüksekte dinlenme önerilir.',
        'Dikişler genellikle 5–7 gün içinde alınır.',
        'Morluk ve şişlik 1–2 haftada belirgin şekilde azalır.',
        'Makyaj ve lens kullanımı için hekiminizin onayını bekleyin.',
        'Güneşten korunma iz iyileşmesi için önemlidir.'
      ] },
      { p: 'Göz kapağı estetiği planlaması için İstanbul Küçükçekmece’deki Acıbadem Atakent Hastanesi’nde muayene olabilir; size uygun tekniği ve beklentilerinizi birlikte değerlendirebiliriz.' }
    ],
    faqs: [
      { q: 'Blefaroplasti lokal anestezi ile yapılabilir mi?', a: 'Üst göz kapağı estetiği çoğu hastada lokal anestezi ve hafif sedasyon altında konforlu biçimde gerçekleştirilebilir. Alt kapak veya kombine işlemlerde genel anestezi tercih edilebilir.' },
      { q: 'Göz kapağı estetiği kalıcı mıdır?', a: 'İşlemle alınan fazla deri ve yağ dokusu geri gelmez; ancak yaşlanma süreci devam ettiği için yıllar içinde yeni bir gevşeme olabilir. Sonuç genellikle uzun süre kalıcıdır.' },
      { q: 'Ameliyat sonrası ne zaman makyaj yapabilirim?', a: 'İnsizyon bölgesi tam iyileşene kadar genellikle 1–2 hafta makyaj önerilmez. Hekiminiz iyileşmenizi değerlendirerek kesin zamanı belirler.' }
    ]
  },
  {
    slug: 'karin-germe-mi-liposuction-mi',
    image: '/images/blog/karin-germe.jpeg',
    title: 'Karın Germe mi Liposuction mı? Hangi Durumda Hangisi?',
    category: 'Vücut Şekillendirme',
    minutes: 6,
    date: '2026-11-28',
    updated: '2026-11-28',
    relatedCategory: 'vucut-sekillendirme',
    excerpt: 'Karın germe ve liposuction arasındaki farklar, hangi hastada hangi yöntemin değerlendirildiği, iyileşme ve kalıcılık beklentileri.',
    body: [
      'Karın bölgesindeki şikayetler her hastada aynı nedenden kaynaklanmaz. Kimi hastada sorun bölgesel yağ birikimi, kiminde ise doğum veya kilo değişimi sonrası gevşeyen karın duvarı ve fazla deridir. Bu nedenle karın germe (abdominoplasti) ile liposuction birbirinin alternatifi değil, farklı sorunlara yönelen işlemlerdir.',
      { h: 'Liposuction neyi düzeltir?' },
      { p: 'Liposuction, cilt elastikiyeti iyi olan kişilerde bölgesel dirençli yağ dokusunu azaltmaya yönelir. Karın, bel, basen ve uyluk gibi alanlarda vücut konturunu dengelemeye yardımcı olur. Kilo verme yöntemi değildir; mevcut vücut ağırlığını koruyan hastalarda kontur iyileştirmesi amaçlanır.' },
      { h: 'Karın germe neyi düzeltir?' },
      { p: 'Karın germe, fazla derinin çıkarılması ve gevşemiş karın duvarı kaslarının onarılması işlemidir. Özellikle gebelik sonrası karın kaslarında ayrışma (diastazis rekti) ve deri fazlalığı olan hastalarda tercih edilir. Göbek çevresinin yeniden şekillendirilmesi de planlamaya dahil edilebilir.' },
      { h: 'Hangi durumda hangisi değerlendirilir?' },
      { ul: [
        'Cilt elastikiyeti iyi ve yalnızca bölgesel yağ fazlalığı varsa liposuction öne çıkabilir.',
        'Karın derisinde sarkma ve kas gevşekliği belirginse karın germe değerlendirilir.',
        'Yağ fazlalığı ile deri sarkması bir aradaysa kombine planlama yapılabilir.',
        'Belirgin kilo kaybı sonrası yaygın deri fazlalığında vücut germe işlemleri gündeme gelebilir.'
      ] },
      { h: 'İyileşme ve kalıcılık' },
      { p: 'Liposuction sonrası ödem ve morluk birkaç haftada azalır; korse kullanımı önerilir. Karın germe ise daha kapsamlı bir ameliyat olduğu için dren, korse ve dikiş takibi gerektirir; iyileşme süresi genellikle daha uzundur. Her iki işlemde de sonucun korunması için dengeli beslenme ve düzenli hareket önemlidir.' },
      { p: 'Karın bölgesi için hangi yöntemin uygun olduğu, muayenede cilt kalitesi, kas yapısı ve yağ dağılımı değerlendirilerek belirlenir. İstanbul Küçükçekmece’deki Acıbadem Atakent Hastanesi’nde kişiye özel planlama yapılabilir.' }
    ],
    faqs: [
      { q: 'Liposuction kilo vermek için yapılır mı?', a: 'Hayır. Liposuction bir kilo verme yöntemi değildir; mevcut kiloya yakın hastalarda bölgesel yağ birikimini azaltarak vücut konturunu iyileştirmeyi amaçlar.' },
      { q: 'Karın germe sonrası korse ne kadar kullanılır?', a: 'Genellikle 4–6 hafta medikal korse kullanımı önerilir. Süre işlemin kapsamına ve iyileşmenize göre hekiminiz tarafından belirlenir.' },
      { q: 'İki işlem aynı ameliyatta yapılabilir mi?', a: 'Uygun hastalarda liposuction ve karın germe kombine edilebilir. Ancak ameliyat süresi ve iyileşme yükü arttığı için hasta sağlığı ve beklentileri dikkatle değerlendirilmelidir.' }
    ]
  },
  {
    slug: 'diep-flep-meme-rekonstruksiyonu',
    image: '/images/blog/diep.jpeg',
    title: 'DIEP Flep ile Meme Rekonstrüksiyonu: Kimler İçin Uygundur?',
    category: 'Meme Cerrahisi',
    minutes: 6,
    date: '2026-11-24',
    updated: '2026-11-24',
    relatedCategory: 'meme-estetigi-ve-rekonstruksiyon',
    excerpt: 'Meme kanseri sonrası kendi dokusuyla onarımda DIEP flep yöntemi, uygun hasta adayları, avantajları ve iyileşme süreci.',
    body: [
      'DIEP flep (Derin İnferior Epigastrik Perforatör flep), meme kanseri cerrahisi sonrası memenin hastanın kendi karın dokusuyla yeniden oluşturulduğu bir rekonstrüksiyon yöntemidir. Karın bölgesinden alınan deri ve yağ dokusu, mikrocerrahi ile bağlanan damarlar aracılığıyla göğüs bölgesine taşınır; karın kası korunmaya çalışılır.',
      { h: 'DIEP flep kimler için uygundur?' },
      { ul: [
        'Meme kanseri nedeniyle mastektomi geçiren ve kendi dokusuyla onarım isteyen hastalar',
        'Yeterli karın dokusu bulunan ve genel sağlık durumu uygun olan kişiler',
        'İmplant kullanmak istemeyen veya implant için uygun olmayan hastalar',
        'Radyoterapi sonrası doku iyileşmesi açısından değerlendirilmesi gereken olgular'
      ] },
      { p: 'DIEP flep, onkoloji ve plastik cerrahi ekiplerinin birlikte değerlendirmesiyle planlanır. Ameliyatın zamanlaması, hastalığın evresine ve tedavi takvimine göre belirlenir.' },
      { h: 'Avantajları' },
      { ul: [
        'Doğal doku ile onarım sağlar; implant kullanımı gerekmez.',
        'Zamanla yer çekimine uyum sağlayan, sıcak ve doğal his veren bir meme elde edilebilir.',
        'Karın bölgesinde kontur iyileşmesi sağlayabilir.',
        'Uzun vadede implant ile ilgili revizyon ihtiyacını azaltabilir.'
      ] },
      { h: 'Dikkat edilmesi gerekenler' },
      { p: 'DIEP flep, mikrocerrahi deneyim gerektiren uzun süreli bir ameliyattır. Damar bağlantılarının yakın takibi için ameliyat sonrası hastane gözlemi önemlidir. Sigara kullanımı damar dolaşımını olumsuz etkilediği için iyileşme sürecinde bırakılması gerekir.' },
      { h: 'İyileşme süreci' },
      { p: 'Hastanede kalış süresi genellikle birkaç günü bulur; flep dolaşımı düzenli olarak izlenir. Karın ve göğüs bölgesinde iyileşme birkaç hafta sürer. Ağır kaldırma ve yoğun egzersizler için hekiminizin belirlediği süreye uyulmalıdır.' },
      { p: 'Meme rekonstrüksiyonu kararı kişiye özeldir. İstanbul Küçükçekmece’deki Acıbadem Atakent Hastanesi’nde onkoloji ekibiyle birlikte değerlendirme yapılabilir.' }
    ],
    faqs: [
      { q: 'DIEP flep ile meme onarımı meme kanseri ameliyatıyla aynı seansta yapılabilir mi?', a: 'Uygun hastalarda onkoloji ve plastik cerrahi ekibinin ortak değerlendirmesiyle eş zamanlı veya tedaviler tamamlandıktan sonra geç dönemde planlanabilir.' },
      { q: 'DIEP flep sonrası karın kasları etkilenir mi?', a: 'DIEP flep, karın kasını korumaya çalışan bir tekniktir. Yine de her ameliyatta olduğu gibi karın bölgesinde geçici hassasiyet ve hareket kısıtlılığı olabilir.' },
      { q: 'Meme başı ve areola yeniden yapılabilir mi?', a: 'Evet. Rekonstrüksiyonun tamamlayıcı aşamasında, uygun hastalarda meme başı ve areola yeniden oluşturulabilir.' }
    ]
  },
  {
    slug: 'botoks-dolgu-ilk-kez',
    image: '/images/blog/botoks.jpeg',
    title: 'Botoks ve Dolgu: İlk Kez Yaptıracaklar İçin 8 Soru',
    category: 'Medikal Estetik',
    minutes: 5,
    date: '2026-11-21',
    updated: '2026-11-21',
    relatedCategory: 'medikal-estetik',
    excerpt: 'Botulinum toksin ve dermal dolgu arasındaki fark, etki süresi, güvenlik, doğal görünüm ve ilk uygulamada merak edilen 8 soru.',
    body: [
      'Botoks ve dolgu, cerrahi gerektirmeyen medikal estetik uygulamalar arasında en sık merak edilen iki işlemdir. Her ikisi de yüz estetiğinde kullanılsa da etki mekanizmaları, uygulama alanları ve süreleri farklıdır. İlk kez yaptıracaklar için en sık sorulan soruları derledik.',
      { h: '1. Botoks ile dolgu arasındaki fark nedir?' },
      { p: 'Botulinum toksin, mimik kaslarının geçici olarak gevşetilmesiyle kırışıklıkların görünümünü azaltır. Dermal dolgu ise hyalüronik asit gibi maddelerle hacim kaybını telafi eder veya dudak, çene gibi bölgelerde kontur oluşturur.' },
      { h: '2. Etkisi ne kadar sürer?' },
      { p: 'Botulinum toksin etkisi genellikle 4–6 ay, hyalüronik asit dolgular ise uygulama bölgesine göre 6–18 ay sürer. Kişinin metabolizması ve kullanılan ürün bu süreyi etkileyebilir.' },
      { h: '3. İşlem ağrılı mıdır?' },
      { p: 'Uygulamalar ince iğnelerle yapılır; çoğu hasta hafif bir batma hissi tarif eder. Gerektiğinde lokal anestezik krem kullanılabilir.' },
      { h: '4. Ne kadar sürer ve günlük hayata dönüş?' },
      { p: 'İşlem genellikle 15–30 dakika sürer. Çoğu kişi aynı gün günlük rutinine dönebilir; ilk 24 saat yoğun egzersiz, sauna ve yüz masajından kaçınılması önerilir.' },
      { h: '5. Doğal görünüm korunabilir mi?' },
      { p: 'Aşırı doz ve abartılı uygulamalardan kaçınmak, kişinin yüz anatomisini ve mimiklerini koruyarak planlama yapmak doğal sonucun temelidir. Amaç ifadeyi silmek değil, dengelemektir.' },
      { h: '6. Kimler için uygun değildir?' },
      { p: 'Gebelik ve emzirme dönemi, aktif cilt enfeksiyonu, bazı nöromüsküler hastalıklar ve içerik maddelerine alerji durumunda uygulama önerilmez. Sağlık öykünüz mutlaka muayenede paylaşılmalıdır.' },
      { h: '7. Komplikasyon riski var mı?' },
      { p: 'Geçici kızarıklık, şişlik, morluk ve nadiren asimetri görülebilir. Yüz damar ve sinir anatomisine hakim bir hekim tarafından yapılması riskleri azaltır.' },
      { h: '8. Hangi sıklıkla tekrarlanmalıdır?' },
      { p: 'Etki azaldıkça kişiye özel aralıklarla tekrar planlanır. Sık ve gereksiz uygulamalardan kaçınmak, cilt ve kas sağlığı açısından önemlidir.' },
      { p: 'Medikal estetik uygulamalar İstanbul Küçükçekmece’deki Acıbadem Atakent Hastanesi’nde plastik cerrahi uzmanı değerlendirmesiyle planlanabilir.' }
    ],
    faqs: [
      { q: 'Botoks ve dolgu aynı gün yapılabilir mi?', a: 'Uygun hastalarda ve doğru planlamayla aynı seansta uygulanabilir. Ancak bölge ve ürün seçimi hekimin muayenesine göre belirlenmelidir.' },
      { q: 'Dolgu maddesi zamanla erir mi?', a: 'Hyalüronik asit dolgular zamanla vücut tarafından parçalanır. Kalıcılık ürüne, uygulama bölgesine ve kişiye göre değişir.' },
      { q: 'İlk uygulamada hangi soruları sormalıyım?', a: 'Kullanılan ürünün içeriğini, onay durumunu, uygulayıcının deneyimini, olası yan etkileri ve kontrol planını sormalısınız.' }
    ]
  },
  {
    slug: 'rinoplasti-fonksiyon-ve-estetik-denge',
    image: '/images/blog/burun-dogal-gorunum.jpeg',
    title: 'Burun Estetiğinde (Rinoplasti) Fonksiyon ve Doğal Görünüm',
    category: 'Burun Estetiği',
    minutes: 4,
    date: '2026-11-18',
    updated: '2026-11-18',
    relatedCategory: 'burun-estetigi-rinoplasti',
    excerpt: 'Septorinoplastide nefes alma sağlığı ve yüz oranları birlikte nasıl planlanır?',
    body: [
      'Burun estetiği (rinoplasti) yalnızca burnun dış şeklini küçültmek veya değiştirmek anlamına gelmez; yüzün orta hattında yer alan bu organın solunum görevini sağlıklı biçimde sürdürmesi en az görünümü kadar önemlidir. Bu nedenle günümüzde burun ameliyatları çoğunlukla septorinoplasti yaklaşımıyla, yani hem estetik hem fonksiyonel açıdan ele alınır.',
      'Muayene aşamasında burun derisinin kalınlığı, kıkırdak ve kemik çatının gücü, burun içi septum eğrilikleri ve konka (burun eti) boyutları birlikte incelenir. Ameliyat sırasında yapısal kıkırdak desteğinin korunması veya greftlerle güçlendirilmesi, uzun vadede burun ucu düşmesi ya da hava yolu daralması gibi sorunların önlenmesine yardımcı olur.',
      'Her hastanın yüz genişliği, alın-çene ilişkisi ve beklentisi farklıdır. Doğal sonuç, tek bir kalıp burun şekli uygulamak yerine kişinin kendi yüz hatlarıyla uyumlu, nefes alabilen ve abartıdan uzak bir oran yakalamaktır.'
    ],
    faqs: [
      { q: 'Rinoplasti ile nefes alma sorunları aynı ameliyatta düzeltilebilir mi?', a: 'Evet. Septorinoplasti yaklaşımında estetik planlama ile septum deviasyonu ve hava yolu darlıklarına yönelik fonksiyonel onarım aynı seansta değerlendirilebilir.' },
      { q: 'Doğal görünümlü burun için hangi teknikler kullanılır?', a: 'Kişinin kıkırdak yapısına göre destek greftleri, burun ucu şekillendirme ve ölçülü sırt değişiklikleri planlanır. Amaç yüz hatlarıyla uyumlu, aşırıya kaçmayan bir sonuçtur.' }
    ]
  },
  {
    slug: 'meme-estetigi-ve-rekonstruksiyon-secenekleri',
    image: '/images/blog/meme-estetigi.jpeg',
    title: 'Meme Estetiği ve Onarım Cerrahisinde Yöntem Seçimi',
    category: 'Meme Cerrahisi',
    minutes: 5,
    date: '2026-11-08',
    updated: '2026-11-08',
    relatedCategory: 'meme-estetigi-ve-rekonstruksiyon',
    excerpt: 'Meme büyütme, küçültme ve DIEP flep ile onarımda kişiye uygun karar süreci.',
    body: [
      'Meme cerrahisi estetik amaçlı büyütme, küçültme ve dikleştirme işlemlerinin yanı sıra meme kanseri tedavisi sonrasında kaybedilen dokunun yeniden yapılandırıldığı rekonstrüktif ameliyatları da içerir. Hangi tekniğin uygun olduğu göğüs duvarı ölçümlerine, cilt kalitesine ve hastanın sağlık öyküsüne göre belirlenir.',
      'Estetik meme büyütmede silikon implant seçimi kadar implantın yerleştirileceği anatomik plan da önemlidir. Küçültme ve dikleştirme ameliyatlarında ise hastanın sırt-boyun ağrılarını hafifletmek ve meme başı duyusu ile dolaşımını koruyarak orantılı bir form oluşturmak hedeflenir.',
      'Onkolojik meme onarımında ise hastanın kendi karın dokusundan aktarılan serbest DIEP flep yöntemi veya radyoterapi planına göre şekillendirilen implant ve yağ grefti kombinasyonları değerlendirilir. Ayrıntılı muayene ile her seçeneğin avantajları ve iyileşme takvimi hastayla paylaşılır.'
    ],
    faqs: [
      { q: 'Meme büyütmede implant mı yağ transferi mi tercih edilir?', a: 'Meme dokusu ve cilt elastikiyeti yeterliyse yağ transferi sınırlı hacim artışı sağlayabilir. Daha belirgin hacim için implant değerlendirilir. Seçim muayene bulgularına göre yapılır.' },
      { q: 'DIEP flep kimler için uygundur?', a: 'Yeterli karın dokusu olan, genel sağlık durumu uygun ve kendi dokusuyla onarım isteyen hastalarda değerlendirilir. Onkoloji ve plastik cerrahi ekibinin ortak kararı gerekir.' }
    ]
  },
  {
    slug: 'rekonstruktif-mikrocerrahi-ve-iyilesme',
    image: '/images/blog/mikrocerrahi.jpeg',
    title: 'Rekonstrüktif Mikrocerrahi ve İyileşme Süreci',
    category: 'Mikrocerrahi',
    minutes: 4,
    date: '2026-10-28',
    updated: '2026-10-28',
    relatedCategory: 'rekonstruktif-cerrahi-ve-mikrocerrahi',
    excerpt: 'Flep cerrahisi, el yaralanmaları ve onarımlarda ameliyat sonrası takip süreci.',
    body: [
      'Rekonstrüktif plastik cerrahi; travmalar, tümör çıkarılması sonrası oluşan doku açıklıkları, el ve sinir yaralanmaları ya da kronik yaralar gibi hem sağlığı hem günlük işlevi etkileyen durumların onarımıyla ilgilenir. Mikrocerrahi teknikleri sayesinde milimetrik damar ve sinirlerin onarımı mümkün hale gelir.',
      'Bu tür ameliyatların başarısı kadar ameliyat sonrası bakım ve takip süreci de belirleyicidir. Aktarılan dokunun (flebin) dolaşımının yakından izlenmesi, sigara kullanımından kesinlikle uzak durulması ve enfeksiyon kontrolü iyileşmeyi doğrudan etkiler.',
      'El ve üst ekstremite cerrahisi sonrasında ise erken dönemde başlatılan kontrollü fizik tedavi ve rehabilitasyon programı, eklem hareket açıklığının ve tutma fonksiyonunun geri kazanılmasında temel rol oynar.'
    ],
    faqs: [
      { q: 'Mikrocerrahi sonrası iyileşme neden yakın takip gerektirir?', a: 'Aktarılan dokunun damar dolaşımı ilk günlerde kritik önemdedir. Renk değişikliği veya ısı farkı gibi bulgular erken müdahale gerektirebilir.' },
      { q: 'El cerrahisi sonrası fizik tedavi ne zaman başlar?', a: 'Ameliyatın türüne göre değişmekle birlikte, genellikle erken dönemde kontrollü hareket programı planlanır. Kesin zamanlama hekiminizin değerlendirmesine bağlıdır.' }
    ]
  }
];

// Blog listelemede en güncel yazı başta olacak şekilde sırala.
posts.sort((a, b) => String(b.date).localeCompare(String(a.date)));
const videos = [
  { slug: 'bilgilendirme-videosu-1', title: 'Klinikten Bilgilendirme 1', category: 'Genel Bilgi', youtubeId: '', videoUrl: '/images/videos/video-1.mp4', desc: 'Op. Dr. Münür Selçuk Kendir ile estetik ve rekonstruktif cerrahi hakkında kısa bilgilendirme.' },
  { slug: 'bilgilendirme-videosu-2', title: 'Klinikten Bilgilendirme 2', category: 'Genel Bilgi', youtubeId: '', videoUrl: '/images/videos/video-2.mp4', desc: 'Op. Dr. Münür Selçuk Kendir ile estetik ve rekonstruktif cerrahi hakkında kısa bilgilendirme.' },
  { slug: 'bilgilendirme-videosu-3', title: 'Klinikten Bilgilendirme 3', category: 'Genel Bilgi', youtubeId: '', videoUrl: '/images/videos/video-3.mp4', desc: 'Op. Dr. Münür Selçuk Kendir ile estetik ve rekonstruktif cerrahi hakkında kısa bilgilendirme.' },
  { slug: 'bilgilendirme-videosu-4', title: 'Klinikten Bilgilendirme 4', category: 'Genel Bilgi', youtubeId: '', videoUrl: '/images/videos/video-4.mp4', desc: 'Op. Dr. Münür Selçuk Kendir ile estetik ve rekonstruktif cerrahi hakkında kısa bilgilendirme.' }
];
const gallery = [
  { id: 1, category: 'Öncesi / Sonrası', title: 'Örnek 1', image: '/images/foto1.jpg' },
  { id: 2, category: 'Öncesi / Sonrası', title: 'Örnek 2', image: '/images/foto2.jpg' },
  { id: 3, category: 'Öncesi / Sonrası', title: 'Örnek 3', image: '/images/foto3.jpg' },
  { id: 4, category: 'Öncesi / Sonrası', title: 'Örnek 4', image: '/images/foto4.jpg' },
  { id: 5, category: 'Öncesi / Sonrası', title: 'Örnek 5', image: '/images/foto5.jpg' },
  { id: 6, category: 'Öncesi / Sonrası', title: 'Örnek 6', image: '/images/foto6.jpg' },
  { id: 7, category: 'Öncesi / Sonrası', title: 'Örnek 7', image: '/images/foto7.jpg' },
  { id: 8, category: 'Öncesi / Sonrası', title: 'Örnek 8', image: '/images/foto8.jpg' }
];
const journey = [
  { tag: 'Muayene', title: 'Klinik değerlendirme', text: 'Acıbadem Atakent Hastanesi’ndeki görüşmede beklentileriniz, anatomik yapınız ve sağlık öykünüz ayrıntılı incelenir.' },
  { tag: 'Planlama', title: 'Bilimsel ve kişiye özel plan', text: 'Size uygun cerrahi veya medikal seçenekler, alternatifler ve olası riskler şeffaf biçimde paylaşılır.' },
  { tag: 'Uygulama', title: 'Güvenli ameliyathane & klinik', text: 'Planlanan işlem, tam donanımlı hastane koşullarında ve güncel cerrahi standartlarla gerçekleştirilir.' },
  { tag: 'Takip', title: 'Düzenli kontrol ve iyileşme', text: 'Ameliyat veya işlem sonrası tüm kontrol randevuları planlanır, iyileşme süreciniz yakından izlenir.' }
];
const faqs = [
  { q: 'Op. Dr. Münür Selçuk Kendir hangi hastanede hasta kabul etmektedir?', a: 'Op. Dr. Münür Selçuk Kendir, 2024 yılından itibaren İstanbul Küçükçekmece’deki Acıbadem Atakent Hastanesi Plastik, Rekonstrüktif ve Estetik Cerrahi Kliniği’nde hizmet vermektedir.' },
  { q: 'Yurt dışı eğitim ve klinik deneyimi var mı?', a: 'Uzmanlık eğitimi sırasında Belçika’daki Gent Üniversitesi Plastik ve Rekonstrüktif Cerrahi Bölümü’nde uluslararası fellowship programını tamamlamıştır. Bu deneyim, mikrocerrahi ve meme rekonstrüksiyonu alanındaki güncel tekniklerin klinik uygulamaya aktarılmasına katkı sağlar.' },
  { q: 'Hangi estetik ve rekonstrüktif cerrahi işlemleri yapılmaktadır?', a: 'Burun estetiği (rinoplasti), meme estetiği ve kanser sonrası meme rekonstrüksiyonu (DIEP flep/implant), yüz ve göz kapağı estetiği, karın germe ve liposuction gibi vücut şekillendirme işlemleri, el cerrahisi, mikrocerrahi ve medikal estetik uygulamaları yapılmaktadır.' },
  { q: 'İlk muayenede neler değerlendirilir ve fiyat nasıl belirlenir?', a: 'Muayenede anatomik özellikleriniz, tıbbi geçmişiniz ve beklentileriniz değerlendirilir. Uygulanacak işlem kapsamı, anestezi türü ve hastane süreci kişiye göre değiştiğinden maliyet bilgisi muayene sonrasında netleştirilir.' },
  { q: 'İstanbul dışından veya yurt dışından gelen hastalar için süreç nasıl planlanır?', a: 'İlk değerlendirme ve randevu planlaması için iletişim sayfasındaki form veya telefon üzerinden ön görüşme yapılabilir; kontrol takvimi hastanın seyahat planına göre düzenlenir.' }
];
const cv = {
  fullTitle: 'Op. Dr. Münür Selçuk Kendir',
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
    'Avrupa’da plastik, rekonstrüktif ve estetik cerrahi alanında uluslararası eğitim ve klinik deneyim kazanan Dr. Kendir’in; mikrocerrahi, flep cerrahisi, meme rekonstrüksiyonu ve estetik cerrahi alanlarında ulusal ve uluslararası hakemli dergilerde yayımlanmış çok sayıda makalesi, kitap bölümü ve kongre bildirisi bulunmaktadır.'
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
      'Kendir MS, Özaslan C, Dinçer B, Sagdic MF. Breast Reconstruction with Free DIEP Flap: Analysis of the First 14 Cases at an Oncology Branch Hospital. Acıbadem Üniversitesi Sağlık Bilimleri Dergisi 2026;17(2).'
    ],
    chapters: [
      'İnce B, Kendir MS. Üst ve alt ekstremitede sarkom rezeksiyonu sonrası yumuşak doku rekonstrüksiyonu. Aytekin K, Balta O, Eren MB, Kurnaz R, Zengin EÇ, editörler. Kemik Tümörleri. 1. Baskı. Ankara: Akademisyen; 2022. p.409-18.',
      'İnce B, Kendir MS. Yara bakımında vakum uygulamaları. Özbek S, editör. Plastik Cerrahide Genel Prensipler. 1. Baskı. Ankara: Türkiye Klinikleri; 2023. p.70-4.',
      'Kendir MS. Fasiyokütanöz Flepler. Yıldız K, Selimoglu MN, Evin N, editörler. Temel Flep Cerrahisi. 1. Baskı. Ankara: Akademisyen; 2023. p.53-60.',
      'Dadaci, M., Kendir, M.S. (2025). Finger Replantation. In: Ince, B. (eds) Upper Extremity Reconstruction: From Simple to Complex. Springer, Cham. https://doi.org/10.1007/978-3-031-89288-2_24',
      'Kendir, M.S. (2026). Examination of the Lower Extremities. In: Ince, B. (eds) Lower Extremity Reconstruction: From Simple to Complex. Springer, Cham. https://doi.org/10.1007/978-3-032-12753-2_1',
      'Ercocen, A.R., Kendir, M.S. (2026). Approach to Lower Extremity Osteomyelitis. In: Ince, B. (eds) Lower Extremity Reconstruction: From Simple to Complex. Springer, Cham. https://doi.org/10.1007/978-3-032-12753-2_18'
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
