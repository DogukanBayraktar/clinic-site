// Geçici içerik. Sonraki adımda veritabanına ve admin paneline taşınacak.
const site = {
  doctor: 'Dr. Ad Soyad', phone: '+90 000 000 00 00', whatsapp: '900000000000',
  email: 'info@ornek.com', address: 'Klinik adresi buraya eklenecek', hours: 'Pazartesi - Cumartesi, 09:00 - 18:00'
};
const categories = [
  { slug: 'yuz-estetigi', name: 'Yüz Estetiği', text: 'Yüz hatlarına uygun, kişiye özel planlanan uygulamalar.' },
  { slug: 'burun-estetigi', name: 'Burun Estetiği', text: 'Yüz oranlarını gözeten fonksiyon ve görünüm odaklı değerlendirme.' },
  { slug: 'meme-estetigi', name: 'Meme Estetiği', text: 'Beklentilerin ve seçeneklerin birlikte konuşulduğu bilgilendirme.' },
  { slug: 'vucut-sekillendirme', name: 'Vücut Şekillendirme', text: 'Vücut yapısına göre belirlenen uygulama seçenekleri.' },
  { slug: 'medikal-estetik', name: 'Medikal Estetik', text: 'Doktor kontrolünde yapılan medikal uygulamalar.' },
  { slug: 'cilt-uygulamalari', name: 'Cilt Uygulamaları', text: 'Cilt yapısına göre planlanan bakım ve tedavi yöntemleri.' },
  { slug: 'ameliyatsiz-estetik', name: 'Ameliyatsız Estetik', text: 'Cerrahi gerektirmeyen uygulamalar hakkında bilgi.' }
];
const posts = [
  { slug: 'muayeneye-hazirlik', title: 'Estetik muayeneye nasıl hazırlanılır?', category: 'Genel Bilgi', minutes: 4, date: '2026-11-10',
    excerpt: 'İlk muayenede neler konuşulur, yanınızda neler bulunmalı?',
    body: [
      'İlk estetik muayene, beklentilerinizi ve sağlık geçmişinizi netleştirmek için en önemli adımdır. Görüşmeye gelmeden önce rahatsızlık duyduğunuz noktaları ve aklınızdaki soruları kısaca not almanız görüşmeyi çok daha verimli kılar.',
      'Düzenli kullandığınız ilaçlar, kronik rahatsızlıklarınız, varsa alerjileriniz ve daha önce geçirdiğiniz operasyonlar hakkında doktorunuza eksiksiz bilgi vermeniz gerekir. Bu bilgiler, sizin için en güvenli yöntemin seçilmesinde belirleyicidir.',
      'Muayene sırasında hekiminiz yüz veya vücut oranlarınızı değerlendirir, uygulanabilecek seçenekleri, iyileşme süresini ve olası riskleri şeffaf biçimde paylaşır. Amaç, acele karar vermek değil; size en uygun ve doğal sonucu planlamaktır.'
    ] },
  { slug: 'iyilesme-sureci', title: 'İyileşme sürecinde dikkat edilecekler', category: 'Genel Bilgi', minutes: 5, date: '2026-11-03',
    excerpt: 'Süreç kişiden kişiye değişir; doktorunuzun önerilerine uyun.',
    body: [
      'Her cerrahi veya medikal estetik uygulamanın ardından vücudun iyileşme hızı kişiden kişiye değişiklik gösterir. İlk günlerde hafif ödem, hassasiyet veya gerginlik hissi görülmesi beklenen bir durumdur.',
      'Bu dönemde doktorunuzun reçete ettiği ilaçları düzenli kullanmak, önerilen yatış pozisyonuna dikkat etmek ve ağır fiziksel aktivitelerden kaçınmak iyileşme konforunu doğrudan artırır.',
      'Kontrol randevularını aksatmamak, sürecin sağlıklı ilerlediğinden emin olmak açısından kritik önem taşır. Beklenmeyen bir durum fark ettiğinizde vakit kaybetmeden kliniğinizle iletişime geçmelisiniz.'
    ] },
  { slug: 'cilt-bakimi', title: 'Günlük cilt bakımında temel adımlar', category: 'Cilt', minutes: 3, date: '2026-10-25',
    excerpt: 'Temizlik, nemlendirme ve güneş korunması.',
    body: [
      'Sağlıklı ve dengeli bir cilt görünümü için karmaşık rutinler yerine düzenli uygulanan temel adımlar çok daha etkilidir. Sabah ve akşam cilt tipinize uygun, cildi kurutmayan nazik bir temizleyici ile arındırma ilk basamaktır.',
      'Temizlik sonrasında cildin nem bariyerini destekleyen bir nemlendirici kullanmak, kuruluk kaynaklı ince çizgilerin ve hassasiyetin azalmasına yardımcı olur.',
      'Gündüz rutininde ise mevsim fark etmeksizin geniş spektrumlu güneş koruyucu kullanmak, leke oluşumunu ve erken yaşlanma belirtilerini önlemenin en güvenilir yoludur. Cilt tipinize özel ürün seçimi için uzman değerlendirmesi alabilirsiniz.'
    ] }
];
const videos = [
  { slug: 'estetik-muayene-nedir', title: 'Estetik muayene nedir?', category: 'Genel Bilgi', youtubeId: '', desc: 'Muayene sürecine kısa bir bakış.' },
  { slug: 'sik-sorulan-sorular', title: 'Sık sorulan sorular', category: 'Genel Bilgi', youtubeId: '', desc: 'Hastalarımızın en çok sorduğu sorular.' },
  { slug: 'cilt-bakimi-videosu', title: 'Cilt bakımı önerileri', category: 'Cilt', youtubeId: '', desc: 'Günlük bakım için genel öneriler.' }
];
const gallery = [
  { id: 1, category: 'Yüz Estetiği' }, { id: 2, category: 'Burun Estetiği' }, { id: 3, category: 'Cilt Uygulamaları' },
  { id: 4, category: 'Yüz Estetiği' }, { id: 5, category: 'Vücut Şekillendirme' }, { id: 6, category: 'Medikal Estetik' }
];
const journey = [
  { tag: 'Değerlendirme', title: 'Muayene ve değerlendirme', text: 'Beklentileriniz dinlenir; yapınız ve sağlık geçmişiniz birlikte değerlendirilir.' },
  { tag: 'Planlama', title: 'Kişiye özel plan', text: 'Uygun yöntemler, olası riskler ve iyileşme süreci açıkça anlatılır.' },
  { tag: 'Uygulama', title: 'Uygulama', text: 'Planlanan işlem, klinik ortamda ve belirlenen takvimde gerçekleştirilir.' },
  { tag: 'Takip', title: 'Kontrol ve takip', text: 'İyileşme süreci düzenli kontrollerle izlenir, sorularınız yanıtlanır.' }
];
const faqs = [
  { q: 'İlk muayenede neler konuşulur?', a: 'Şikayetleriniz, beklentileriniz ve geçmişte yaptırdığınız uygulamalar birlikte değerlendirilir. Uygun seçenekler ve olası riskler açıkça anlatılır.' },
  { q: 'Her uygulama herkes için uygun mudur?', a: 'Hayır. Uygunluk yaş, sağlık durumu, cilt yapısı ve beklentilere göre değişir. Bu değerlendirme yalnızca muayenede yapılabilir.' },
  { q: 'İyileşme süreci ne kadar sürer?', a: 'Uygulamaya ve kişiye göre değişir. Muayenede size özel bir süreç ve kontrol takvimi önerilir.' },
  { q: 'Fiyatlar nasıl belirlenir?', a: 'Uygulamanın kapsamına göre değişir. Muayene sonrası seçenekler ve maliyet detayları paylaşılır.' },
  { q: 'Randevu nasıl alabilirim?', a: 'İletişim sayfasındaki formu doldurabilir veya telefonla bize ulaşabilirsiniz. Talebiniz en kısa sürede yanıtlanır.' }
];
module.exports = { site, categories, posts, videos, gallery, journey, faqs };
