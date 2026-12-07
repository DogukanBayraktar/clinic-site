const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const express = require('express');
const helmet = require('helmet');
const compression = require('compression');
const { site, cv, categories, posts, videos, gallery, journey, faqs } = require('./content');

const app = express();
const prod = process.env.NODE_ENV === 'production';
const siteUrl = (process.env.SITE_URL || `http://localhost:${process.env.PORT || 3000}`).replace(/\/+$/, '');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
// Ters proxy/CDN arkasındaysanız TRUST_PROXY=1 verin; aksi halde tüm istekler aynı IP görünür.
app.set('trust proxy', process.env.TRUST_PROXY === '1' ? 1 : false);

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      upgradeInsecureRequests: null,
      defaultSrc: ["'self'"],
      styleSrc: ["'self'"],
      fontSrc: ["'self'"],
      imgSrc: ["'self'", 'data:'],
      frameSrc: ['https://www.youtube-nocookie.com', 'https://maps.google.com', 'https://www.google.com']
    }
  }
}));
app.use(compression());
app.use(express.urlencoded({ extended: false, limit: '20kb' }));

app.locals.v = Date.now();
const publicDir = path.join(__dirname, 'public');
const versionedStatic = prod ? { maxAge: '365d', immutable: true } : { maxAge: 0 };
app.use('/css', express.static(path.join(publicDir, 'css'), versionedStatic));
app.use('/js', express.static(path.join(publicDir, 'js'), versionedStatic));
app.use('/fonts', express.static(path.join(publicDir, 'fonts'), versionedStatic));
app.use(express.static(publicDir, { maxAge: prod ? '7d' : 0 }));

app.use((req, res, next) => {
  res.locals.site = site;
  res.locals.cv = cv;
  res.locals.categories = categories;
  res.locals.siteUrl = siteUrl;
  res.locals.canonical = siteUrl + req.path;
  res.set('Cache-Control', prod ? 'public, max-age=0, must-revalidate' : 'no-store');
  next();
});

const t = s => `${s} | ${site.doctor}`;
const toJsonLd = data => JSON.stringify(data).replace(/</g, '\\u003c');
const absUrl = p => siteUrl + p;
const physicianSchema = {
  '@context': 'https://schema.org',
  '@type': 'Physician',
  '@id': absUrl('/#physician'),
  name: cv.fullTitle,
  url: absUrl('/hakkimda'),
  image: absUrl('/images/doctor.jpg'),
  medicalSpecialty: 'PlasticSurgery',
  description: `${site.specialty}. ${site.hospital}, ${site.district}, ${site.city}.`,
  telephone: site.phone,
  email: site.email,
  availableLanguage: ['Turkish', 'English'],
  worksFor: { '@type': 'Hospital', name: site.hospital },
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.street,
    addressLocality: site.district,
    addressRegion: site.city,
    addressCountry: 'TR'
  },
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: site.openingHours.days,
    opens: site.openingHours.opens,
    closes: site.openingHours.closes
  }],
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Hacettepe Üniversitesi Tıp Fakültesi' },
    { '@type': 'CollegeOrUniversity', name: 'Necmettin Erbakan Üniversitesi Meram Tıp Fakültesi' },
    { '@type': 'CollegeOrUniversity', name: 'Ghent University' }
  ]
};
const webSiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': absUrl('/#website'),
  url: siteUrl,
  name: `${cv.fullTitle} — ${site.specialty}`,
  inLanguage: 'tr-TR',
  publisher: { '@id': absUrl('/#physician') }
};
const faqSchema = items => (items && items.length ? {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(f => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a }
  }))
} : null);
const breadcrumbSchema = items => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, href], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: absUrl(href)
  }))
});
const compact = list => list.filter(Boolean);
const page = (view, title, extra = {}) => (req, res) => res.render('pages/' + view, { title: t(title), ...extra });

app.get('/', page('home', 'Plastik, Rekonstrüktif ve Estetik Cerrahi — Acıbadem Atakent', {
  description: `${cv.fullTitle} — ${site.city} ${site.district} ${site.hospital} bünyesinde burun estetiği (rinoplasti), meme estetiği ve rekonstrüksiyonu, yüz estetiği, vücut şekillendirme ve mikrocerrahi.`,
  schema: toJsonLd([physicianSchema, webSiteSchema, faqSchema(faqs)]),
  gallery, posts, videos, journey, faqs
}));
app.get('/hakkimda', page('hakkimda', 'Hakkımda ve Özgeçmiş', {
  description: `${cv.fullTitle} özgeçmişi: Hacettepe Üniversitesi Tıp Fakültesi, Necmettin Erbakan Üniversitesi, Gent Üniversitesi fellowship, ${site.hospital} ve bilimsel yayınları.`,
  schema: toJsonLd([physicianSchema, breadcrumbSchema([['Anasayfa', '/'], ['Hakkımda', '/hakkimda']])])
}));
app.get('/uygulamalar', page('uygulamalar', 'Uygulamalar ve Tedaviler', {
  description: `${site.city} ${site.hospital}’nde rinoplasti, meme estetiği ve rekonstrüksiyonu, yüz estetiği, vücut şekillendirme, mikrocerrahi ve medikal estetik uygulamaları.`,
  schema: toJsonLd(breadcrumbSchema([['Anasayfa', '/'], ['Uygulamalar', '/uygulamalar']]))
}));
app.get('/uygulamalar/:slug', (req, res, next) => {
  const c = categories.find(x => x.slug === req.params.slug);
  if (!c) return next();
  const cases = gallery.filter(g => g.category === c.name).slice(0, 2);
  res.render('pages/uygulama-detay', {
    title: t(c.seoTitle || c.name),
    description: c.seoDescription || c.text,
    schema: toJsonLd(compact([
      {
        '@context': 'https://schema.org',
        '@type': 'MedicalProcedure',
        name: c.name,
        description: c.seoDescription || c.text,
        url: absUrl('/uygulamalar/' + c.slug),
        image: absUrl('/images/clinic.jpg'),
        performer: { '@type': 'Physician', '@id': absUrl('/#physician') }
      },
      faqSchema(c.faqs || []),
      breadcrumbSchema([['Anasayfa', '/'], ['Uygulamalar', '/uygulamalar'], [c.name, '/uygulamalar/' + c.slug]])
    ])),
    c,
    cases: cases.length ? cases : gallery.slice(0, 2)
  });
});

// ---------------- Blog: kategori filtresi + sayfalama ----------------
const BLOG_PAGE_SIZE = 6;
const blogCategories = [...new Set(posts.map(p => p.category))].map(name => ({
  name,
  count: posts.filter(p => p.category === name).length
}));
const isBlogCategory = name => blogCategories.some(c => c.name === name);

// Arama için Türkçe karakter/aksan duyarsız normalizasyon
const normalize = value => String(value || '')
  .toLocaleLowerCase('tr-TR')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/ı/g, 'i')
  .replace(/[^a-z0-9\s]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const blockText = block => {
  if (typeof block === 'string') return block;
  return [block.h, block.p, ...(block.ul || [])].filter(Boolean).join(' ');
};

const postSearchText = p => [
  p.title,
  p.excerpt,
  p.category,
  ...p.body.map(blockText),
  ...(p.faqs || []).flatMap(f => [f.q, f.a])
].join(' ');

app.get('/blog', (req, res) => {
  const q = String(req.query.q || '').trim().slice(0, 80);
  const needle = normalize(q);
  const searching = needle.length >= 2;

  const requestedCategory = typeof req.query.kategori === 'string' ? req.query.kategori.trim() : '';
  const activeCategory = !searching && isBlogCategory(requestedCategory) ? requestedCategory : '';
  const base = activeCategory ? posts.filter(p => p.category === activeCategory) : posts;
  const list = searching
    ? base.filter(p => normalize(postSearchText(p)).includes(needle))
    : base;

  const totalPages = Math.max(1, Math.ceil(list.length / BLOG_PAGE_SIZE));
  const requestedPage = parseInt(req.query.sayfa, 10);
  const currentPage = Math.min(totalPages, Math.max(1, Number.isFinite(requestedPage) ? requestedPage : 1));
  const pagePosts = list.slice((currentPage - 1) * BLOG_PAGE_SIZE, currentPage * BLOG_PAGE_SIZE);

  let canonical = siteUrl + '/blog';
  if (searching) canonical += '?q=' + encodeURIComponent(q);
  else if (activeCategory) canonical += '?kategori=' + encodeURIComponent(activeCategory);
  if (currentPage > 1) canonical += (canonical.includes('?') ? '&' : '?') + 'sayfa=' + currentPage;

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${cv.fullTitle} — Bilgilendirme ve Blog`,
    url: absUrl('/blog'),
    inLanguage: 'tr-TR',
    publisher: { '@id': absUrl('/#physician') },
    blogPost: pagePosts.map(p => ({
      '@type': 'BlogPosting',
      headline: p.title,
      description: p.excerpt,
      url: absUrl('/blog/' + p.slug),
      datePublished: p.date,
      dateModified: p.updated || p.date,
      image: absUrl('/images/blog.jpg'),
      author: { '@type': 'Person', name: cv.fullTitle }
    }))
  };

  const locals = {
    title: t(searching ? `Blog arama: ${q}` : 'Bilgilendirme ve Blog'),
    description: `${site.doctor} tarafından hazırlanan rinoplasti, meme cerrahisi, yüz estetiği, vücut şekillendirme, rekonstrüktif mikrocerrahi ve medikal estetik hakkında bilgilendirme yazıları.`,
    noindex: Boolean(activeCategory || searching),
    canonical,
    schema: toJsonLd([breadcrumbSchema([['Anasayfa', '/'], ['Blog', '/blog']]), blogSchema]),
    posts: pagePosts,
    blogCategories,
    activeCategory,
    searching,
    searchQuery: q,
    currentPage,
    totalPages,
    totalPosts: list.length
  };

  // Aynı adres iki farklı gösterim döndürebildiği için önbellekleri ayır.
  res.set('Vary', 'X-Partial');

  // Canlı arama: yalnızca sonuç bölgesini döndür (progressive enhancement).
  if (req.get('X-Partial') === '1') {
    res.set('Cache-Control', 'no-store');
    return res.render('partials/blog-results', locals);
  }

  res.render('pages/blog', locals);
});

app.get('/blog/:slug', (req, res, next) => {
  const p = posts.find(x => x.slug === req.params.slug);
  if (!p) return next();

  const relatedCat = categories.find(c => c.slug === p.relatedCategory);
  const related = [
    ...posts.filter(x => x.slug !== p.slug && x.category === p.category),
    ...posts.filter(x => x.slug !== p.slug && x.category !== p.category)
  ].slice(0, 3);

  res.render('pages/blog-detay', {
    title: t(p.title),
    description: p.excerpt,
    ogType: 'article',
    publishedTime: p.date,
    schema: toJsonLd(compact([
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: p.title,
        description: p.excerpt,
        image: absUrl('/images/blog.jpg'),
        datePublished: p.date,
        dateModified: p.updated || p.date,
        inLanguage: 'tr-TR',
        mainEntityOfPage: { '@type': 'WebPage', '@id': absUrl('/blog/' + p.slug) },
        author: { '@type': 'Person', name: cv.fullTitle, url: absUrl('/hakkimda') },
        publisher: {
          '@type': 'Organization',
          name: cv.fullTitle,
          logo: { '@type': 'ImageObject', url: absUrl('/favicon.svg') }
        }
      },
      faqSchema(p.faqs || []),
      breadcrumbSchema([['Anasayfa', '/'], ['Blog', '/blog'], [p.title, '/blog/' + p.slug]])
    ])),
    p,
    related,
    relatedCat
  });
});

// Eski site içi arama adresi artık blog aramasına yönlendirilir.
app.get('/arama', (req, res) => {
  const q = String(req.query.q || '').trim().slice(0, 80);
  res.redirect(301, '/blog' + (q ? '?q=' + encodeURIComponent(q) : ''));
});

// ---------------- RSS ----------------
app.get('/rss.xml', (req, res) => {
  const items = posts.map(p => {
    const pubDate = new Date(p.date + 'T09:00:00+03:00').toUTCString();
    return `    <item>
      <title><![CDATA[${p.title}]]></title>
      <link>${absUrl('/blog/' + p.slug)}</link>
      <guid isPermaLink="true">${absUrl('/blog/' + p.slug)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category><![CDATA[${p.category}]]></category>
      <description><![CDATA[${p.excerpt}]]></description>
    </item>`;
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title><![CDATA[${cv.fullTitle} — Bilgilendirme ve Blog]]></title>
    <link>${siteUrl}/blog</link>
    <description><![CDATA[${site.doctor} tarafından hazırlanan bilgilendirme yazıları.]]></description>
    <language>tr-TR</language>
    <lastBuildDate>${new Date(posts[0] && posts[0].updated ? posts[0].updated : posts[0].date).toUTCString()}</lastBuildDate>
    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;
  res.type('application/rss+xml').set('Cache-Control', 'public, max-age=3600').send(xml);
});

app.get('/kvkk', page('kvkk', 'KVKK ve Gizlilik', {
  description: `${cv.fullTitle} tarafından iletişim formu aracılığıyla toplanan kişisel verilerin işlenmesine ilişkin KVKK aydınlatma metni.`,
  schema: toJsonLd(breadcrumbSchema([['Anasayfa', '/'], ['KVKK ve Gizlilik', '/kvkk']]))
}));

// İletişim / randevu formu
const hits = new Map(); // IP başına saatlik sınır (yalnızca bellekte tutulur)
const RATE_WINDOW = 3600e3;
const RATE_LIMIT = 10;
const pruneHits = () => {
  const now = Date.now();
  for (const [ip, list] of hits) {
    const kept = list.filter(x => now - x < RATE_WINDOW);
    if (kept.length) hits.set(ip, kept); else hits.delete(ip);
  }
};
setInterval(pruneHits, 10 * 60e3).unref();

const formSecret = process.env.FORM_SECRET || crypto.randomBytes(32).toString('hex');
const signToken = ts => crypto.createHmac('sha256', formSecret).update(ts).digest('base64url');
const newCsrf = () => {
  const ts = Date.now().toString(36);
  return `${ts}.${signToken(ts)}`;
};
const validCsrf = token => {
  if (typeof token !== 'string') return false;
  const [ts, sig] = token.split('.');
  if (!ts || !sig) return false;
  const issued = parseInt(ts, 36);
  if (!Number.isFinite(issued)) return false;
  const age = Date.now() - issued;
  if (age < 0 || age > 6 * 3600e3) return false;
  const expected = signToken(ts);
  return expected.length === sig.length && crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(sig));
};

const mapQuery = encodeURIComponent(site.address);
const iletisimPage = (res, status, data) => res.status(status).render('pages/iletisim', {
  title: t('İletişim ve Randevu — Küçükçekmece, İstanbul'),
  description: `${cv.fullTitle} randevu ve iletişim bilgileri: ${site.hospital}, ${site.address}, Telefon: ${site.phone}.`,
  schema: toJsonLd([physicianSchema, breadcrumbSchema([['Anasayfa', '/'], ['İletişim', '/iletisim']])]),
  errors: {}, values: {}, ok: false, mapQuery, csrf: newCsrf(),
  ...data
});

app.get('/iletisim', (req, res) => iletisimPage(res, 200, { ok: req.query.ok === '1' }));

app.post('/iletisim', async (req, res) => {
  const b = req.body || {};
  if (b.website) return res.redirect('/iletisim?ok=1'); // honeypot: botlar doldurur

  const now = Date.now();
  const list = (hits.get(req.ip) || []).filter(x => now - x < RATE_WINDOW);
  list.push(now);
  hits.set(req.ip, list);

  const values = {
    name: String(b.name || '').trim().slice(0, 100), phone: String(b.phone || '').trim().slice(0, 30),
    email: String(b.email || '').trim().slice(0, 120), topic: String(b.topic || '').slice(0, 60),
    message: String(b.message || '').trim().slice(0, 1500)
  };
  const errors = {};

  if (list.length > RATE_LIMIT) {
    errors.form = 'Çok fazla deneme yaptınız. Lütfen bir saat sonra tekrar deneyin.';
    return iletisimPage(res, 429, { values, errors });
  }
  if (!validCsrf(b._csrf)) {
    errors.form = 'Form oturumu doğrulanamadı. Lütfen sayfayı yenileyip tekrar deneyin.';
    return iletisimPage(res, 400, { values, errors });
  }
  if (values.name.length < 3) errors.name = 'Ad soyad giriniz.';
  if (!/^[0-9+()\s-]{10,20}$/.test(values.phone)) errors.phone = 'Geçerli bir telefon numarası giriniz.';
  if (values.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email)) errors.email = 'Geçerli bir e-posta giriniz.';
  if (!b.kvkk) errors.kvkk = 'Aydınlatma metnini onaylamanız gerekir.';
  if (Object.keys(errors).length) return iletisimPage(res, 400, { values, errors });

  try {
    await fs.promises.mkdir(path.join(__dirname, 'storage'), { recursive: true });
    await fs.promises.appendFile(path.join(__dirname, 'storage', 'submissions.jsonl'),
      JSON.stringify({ ...values, status: 'yeni', kvkkApprovedAt: new Date().toISOString(), kvkkVersion: site.legalUpdatedAt }) + '\n');
  } catch (err) {
    console.error('Randevu talebi kaydedilemedi:', err);
    errors.form = 'Talebiniz kaydedilemedi. Lütfen telefon veya WhatsApp üzerinden bize ulaşın.';
    return iletisimPage(res, 500, { values, errors });
  }
  res.redirect('/iletisim?ok=1');
});

// robots.txt ve sitemap.xml
app.get('/robots.txt', (req, res) => {
  res.type('text/plain').set('Cache-Control', 'public, max-age=3600').send(
    `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
  );
});
app.get('/sitemap.xml', (req, res) => {
  const entries = [
    ['/', 1, 'monthly'], ['/hakkimda', 0.8, 'monthly'], ['/uygulamalar', 0.9, 'monthly'],
    ['/blog', 0.8, 'weekly'], ['/iletisim', 0.7, 'yearly'], ['/kvkk', 0.3, 'yearly'],
    ...categories.map(c => ['/uygulamalar/' + c.slug, 0.8, 'monthly']),
    ...posts.map(p => ['/blog/' + p.slug, 0.7, 'monthly', p.updated || p.date])
  ];
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries.map(([url, priority, changefreq, lastmod]) =>
      `  <url><loc>${siteUrl}${url}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}` +
      `<changefreq>${changefreq}</changefreq><priority>${priority.toFixed(1)}</priority></url>`
    ).join('\n') + '\n</urlset>';
  res.type('application/xml').set('Cache-Control', 'public, max-age=3600').send(xml);
});
app.get('/favicon.ico', (req, res) => res.redirect(301, '/favicon.svg'));

app.use((req, res) => res.status(404).render('pages/404', {
  title: t('Sayfa bulunamadı'),
  description: 'Aradığınız sayfa taşınmış ya da silinmiş olabilir. Popüler uygulamalara ve son blog yazılarına göz atabilirsiniz.',
  noindex: true,
  popularCategories: categories,
  latestPosts: posts.slice(0, 3)
}));
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  console.error(err);
  res.status(500).render('pages/500', { title: t('Beklenmeyen bir hata oluştu'), noindex: true });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Site hazır: http://localhost:${port}`));
