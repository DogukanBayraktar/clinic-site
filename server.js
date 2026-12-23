const path = require('path');
const crypto = require('crypto');
const express = require('express');
const helmet = require('helmet');
const compression = require('compression');
const { getData, appendSubmission } = require('./lib/store');
const { readAdminStore } = require('./lib/auth');
const adminRouter = require('./routes/admin');

const app = express();
const prod = process.env.NODE_ENV === 'production';
const siteUrl = (process.env.SITE_URL || `http://localhost:${process.env.PORT || 3000}`).replace(/\/+$/, '');

// İlk çalıştırmada varsayılan veri ve yönetici hesabını hazırla
getData();
readAdminStore();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
// Ters proxy/CDN arkasındaysanız TRUST_PROXY=1 verin; aksi halde tüm istekler aynı IP görünür.
app.set('trust proxy', process.env.TRUST_PROXY === '1' ? 1 : false);

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      upgradeInsecureRequests: null,
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'"],
      fontSrc: ["'self'"],
      imgSrc: ["'self'", 'data:', 'blob:'],
      mediaSrc: ["'self'", 'blob:'],
      connectSrc: ["'self'"],
      frameSrc: ['https://www.youtube-nocookie.com', 'https://maps.google.com', 'https://www.google.com']
    }
  }
}));
app.use(compression());

app.locals.v = Date.now();
const publicDir = path.join(__dirname, 'public');
const versionedStatic = prod ? { maxAge: '365d', immutable: true } : { maxAge: 0 };
app.use('/css', express.static(path.join(publicDir, 'css'), versionedStatic));
app.use('/js', express.static(path.join(publicDir, 'js'), versionedStatic));
app.use('/fonts', express.static(path.join(publicDir, 'fonts'), versionedStatic));
app.use('/uploads', express.static(path.join(publicDir, 'uploads'), { maxAge: prod ? '30d' : 0 }));
app.use(express.static(publicDir, { maxAge: prod ? '7d' : 0 }));

// Admin panelini genel urlencoded limitinden (20kb) önce bağla
app.use('/admin', adminRouter);

app.use(express.urlencoded({ extended: false, limit: '20kb' }));

app.use((req, res, next) => {
  const data = getData();
  req.clinicData = data;
  res.locals.site = data.site;
  res.locals.home = data.home;
  res.locals.cv = data.cv;
  res.locals.categories = data.categories;
  res.locals.siteUrl = siteUrl;
  res.locals.canonical = siteUrl + req.path;
  res.set('Cache-Control', prod ? 'public, max-age=0, must-revalidate' : 'no-store');
  next();
});

const toJsonLd = data => JSON.stringify(data).replace(/</g, '\\u003c');
const absUrl = p => (String(p || '').startsWith('http') ? p : siteUrl + p);
const compact = list => list.filter(Boolean);

function titleWith(data, s) {
  return `${s} | ${data.site.doctor}`;
}

function buildPhysicianSchema(data) {
  const { site, cv } = data;
  return {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    '@id': absUrl('/#physician'),
    name: cv.fullTitle,
    url: absUrl('/hakkimda'),
    image: absUrl(site.doctorImage || '/images/selcuk-hoca.jpg'),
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
    alumniOf: (cv.education || []).slice(0, 3).map(e => ({
      '@type': 'CollegeOrUniversity',
      name: e.title
    }))
  };
}

function buildWebSiteSchema(data) {
  const { site, cv } = data;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': absUrl('/#website'),
    url: siteUrl,
    name: `${cv.fullTitle} — ${site.specialty}`,
    inLanguage: 'tr-TR',
    publisher: { '@id': absUrl('/#physician') }
  };
}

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

const publishedPostsOf = data => (data.posts || []).filter(p => p.published !== false);

// ---------------- Genel Sayfalar ----------------
app.get('/', (req, res) => {
  const data = req.clinicData;
  const { site, cv, faqs, journey, videos } = data;
  const posts = publishedPostsOf(data);
  const gallery = (data.gallery || []).filter(g => g.active !== false);
  res.render('pages/home', {
    title: titleWith(data, `${site.specialty} — ${site.hospital}`),
    description: `${cv.fullTitle} — ${site.city} ${site.district} ${site.hospital} bünyesinde burun estetiği (rinoplasti), meme estetiği ve rekonstrüksiyonu, yüz estetiği, vücut şekillendirme ve mikrocerrahi.`,
    schema: toJsonLd(compact([buildPhysicianSchema(data), buildWebSiteSchema(data), faqSchema(faqs)])),
    gallery,
    posts,
    videos,
    journey,
    faqs
  });
});

app.get('/hakkimda', (req, res) => {
  const data = req.clinicData;
  const { site, cv } = data;
  res.render('pages/hakkimda', {
    title: titleWith(data, 'Hakkımda ve Özgeçmiş'),
    description: `${cv.fullTitle} özgeçmişi: ${cv.highlights.join(', ')}.`,
    schema: toJsonLd([buildPhysicianSchema(data), breadcrumbSchema([['Anasayfa', '/'], ['Hakkımda', '/hakkimda']])])
  });
});

app.get('/uygulamalar', (req, res) => {
  const data = req.clinicData;
  const { site } = data;
  res.render('pages/uygulamalar', {
    title: titleWith(data, 'Uygulamalar ve Tedaviler'),
    description: `${site.city} ${site.hospital}’nde rinoplasti, meme estetiği ve rekonstrüksiyonu, yüz estetiği, vücut şekillendirme, mikrocerrahi ve medikal estetik uygulamaları.`,
    schema: toJsonLd(breadcrumbSchema([['Anasayfa', '/'], ['Uygulamalar', '/uygulamalar']]))
  });
});

app.get('/uygulamalar/:slug', (req, res, next) => {
  const data = req.clinicData;
  const c = data.categories.find(x => x.slug === req.params.slug);
  if (!c) return next();
  res.render('pages/uygulama-detay', {
    title: titleWith(data, c.seoTitle || c.name),
    description: c.seoDescription || c.text,
    schema: toJsonLd(compact([
      {
        '@context': 'https://schema.org',
        '@type': 'MedicalProcedure',
        name: c.name,
        description: c.seoDescription || c.text,
        url: absUrl('/uygulamalar/' + c.slug),
        image: absUrl(c.image || data.site.clinicImage || '/images/clinic.jpg'),
        performer: { '@type': 'Physician', '@id': absUrl('/#physician') }
      },
      faqSchema(c.faqs || []),
      breadcrumbSchema([['Anasayfa', '/'], ['Uygulamalar', '/uygulamalar'], [c.name, '/uygulamalar/' + c.slug]])
    ])),
    c
  });
});

// ---------------- Blog: kategori filtresi + sayfalama ----------------
const BLOG_PAGE_SIZE = 6;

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
  ...(p.body || []).map(blockText),
  ...(p.faqs || []).flatMap(f => [f.q, f.a])
].join(' ');

app.get('/blog', (req, res) => {
  const data = req.clinicData;
  const { site, cv } = data;
  const posts = publishedPostsOf(data);
  const blogCategories = [...new Set(posts.map(p => p.category))].map(name => ({
    name,
    count: posts.filter(p => p.category === name).length
  }));
  const isBlogCategory = name => blogCategories.some(c => c.name === name);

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
      image: absUrl(p.image || site.blogImage || '/images/blog.jpg'),
      author: { '@type': 'Person', name: cv.fullTitle }
    }))
  };

  const locals = {
    title: titleWith(data, searching ? `Blog arama: ${q}` : 'Bilgilendirme ve Blog'),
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

  res.set('Vary', 'X-Partial');
  if (req.get('X-Partial') === '1') {
    res.set('Cache-Control', 'no-store');
    return res.render('partials/blog-results', locals);
  }
  res.render('pages/blog', locals);
});

app.get('/blog/:slug', (req, res, next) => {
  const data = req.clinicData;
  const { site, cv, categories } = data;
  const posts = publishedPostsOf(data);
  const p = posts.find(x => x.slug === req.params.slug);
  if (!p) return next();

  const relatedCat = categories.find(c => c.slug === p.relatedCategory);
  const related = [
    ...posts.filter(x => x.slug !== p.slug && x.category === p.category),
    ...posts.filter(x => x.slug !== p.slug && x.category !== p.category)
  ].slice(0, 3);

  res.render('pages/blog-detay', {
    title: titleWith(data, p.title),
    description: p.excerpt,
    ogType: 'article',
    publishedTime: p.date,
    schema: toJsonLd(compact([
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: p.title,
        description: p.excerpt,
        image: absUrl(p.image || site.blogImage || '/images/blog.jpg'),
        datePublished: p.date,
        dateModified: p.updated || p.date,
        inLanguage: 'tr-TR',
        mainEntityOfPage: { '@type': 'WebPage', '@id': absUrl('/blog/' + p.slug) },
        author: { '@type': 'Person', name: cv.fullTitle, url: absUrl('/hakkimda') },
        publisher: {
          '@type': 'Organization',
          name: cv.fullTitle,
          logo: { '@type': 'ImageObject', url: absUrl(site.logoImage || site.faviconImage || '/favicon.svg') }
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

app.get('/arama', (req, res) => {
  const q = String(req.query.q || '').trim().slice(0, 80);
  res.redirect(301, '/blog' + (q ? '?q=' + encodeURIComponent(q) : ''));
});

app.get('/kvkk', (req, res) => {
  const data = req.clinicData;
  res.render('pages/kvkk', {
    title: titleWith(data, 'KVKK ve Gizlilik'),
    description: `${data.cv.fullTitle} tarafından iletişim formu aracılığıyla toplanan kişisel verilerin işlenmesine ilişkin KVKK aydınlatma metni.`,
    schema: toJsonLd(breadcrumbSchema([['Anasayfa', '/'], ['KVKK ve Gizlilik', '/kvkk']]))
  });
});

// ---------------- İletişim / randevu formu ----------------
const hits = new Map();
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

const iletisimPage = (req, res, status, extra) => {
  const data = req.clinicData;
  const { site, cv } = data;
  const mapQuery = encodeURIComponent(site.address);
  return res.status(status).render('pages/iletisim', {
    title: titleWith(data, `İletişim ve Randevu - ${site.district}, ${site.city}`),
    description: `${cv.fullTitle} randevu ve iletişim bilgileri: ${site.hospital}, ${site.address}, Telefon: ${site.phone}.`,
    schema: toJsonLd([buildPhysicianSchema(data), breadcrumbSchema([['Anasayfa', '/'], ['İletişim', '/iletisim']])]),
    errors: {},
    values: { dialCode: '+90' },
    ok: false,
    mapQuery,
    csrf: newCsrf(),
    ...extra
  });
};

app.get('/iletisim', (req, res) => iletisimPage(req, res, 200, { ok: req.query.ok === '1' }));

app.post('/iletisim', async (req, res) => {
  const data = req.clinicData;
  const b = req.body || {};
  const wantsJson = req.xhr || (req.headers.accept || '').includes('application/json') || req.headers['x-requested-with'] === 'fetch';
  const respond = (status, extra) => {
    if (wantsJson) {
      return res.status(status).json({
        ok: !!extra.ok,
        errors: extra.errors || {},
        values: extra.values || {},
        csrf: extra.csrf || newCsrf()
      });
    }
    return iletisimPage(req, res, status, extra);
  };

  if (b.website) {
    if (wantsJson) return res.json({ ok: true, errors: {}, values: {}, csrf: newCsrf() });
    return res.redirect('/iletisim?ok=1');
  }

  const now = Date.now();
  const list = (hits.get(req.ip) || []).filter(x => now - x < RATE_WINDOW);
  list.push(now);
  hits.set(req.ip, list);

  const allowedDials = new Set(['+90', '+1', '+44', '+49', '+31', '+33', '+32', '+41', '+43', '+994', '+966', '+971', '+974', '+965', '+7', '+380', '+964']);
  const dialCode = allowedDials.has(String(b.dialCode || '').trim()) ? String(b.dialCode || '').trim() : '+90';
  const rawPhone = String(b.phone || '').trim().slice(0, 30);

  const values = {
    name: String(b.name || '').trim().slice(0, 100),
    phone: rawPhone,
    dialCode,
    email: String(b.email || '').trim().slice(0, 120),
    topic: String(b.topic || '').slice(0, 60),
    message: String(b.message || '').trim().slice(0, 1500),
    kvkk: !!b.kvkk
  };
  const errors = {};

  if (list.length > RATE_LIMIT) {
    errors.form = 'Çok fazla deneme yaptınız. Lütfen bir saat sonra tekrar deneyin.';
    return respond(429, { values, errors, csrf: newCsrf() });
  }
  if (!validCsrf(b._csrf)) {
    errors.form = 'Form oturumu doğrulanamadı. Lütfen sayfayı yenileyip tekrar deneyin.';
    return respond(400, { values, errors, csrf: newCsrf() });
  }

  const namePattern = /^[A-Za-zÇĞİÖŞÜçğıöşüÂÎÛâîû' -]+$/;
  const nameLetters = (values.name.match(/[A-Za-zÇĞİÖŞÜçğıöşüÂÎÛâîû]/g) || []).length;
  if (values.name.length < 3 || values.name.length > 60 || !namePattern.test(values.name) || nameLetters < 2) {
    errors.name = 'Ad soyadı yalnızca harflerden oluşmalıdır (en az 2 harf).';
  }

  const phoneDigits = rawPhone.replace(/\D/g, '');
  if (dialCode === '+90') {
    const national = phoneDigits.length === 12 && phoneDigits.startsWith('90')
      ? phoneDigits.slice(2)
      : (phoneDigits.length === 11 && phoneDigits.startsWith('0') ? phoneDigits.slice(1) : phoneDigits);
    if (!/^5\d{9}$/.test(national)) {
      errors.phone = 'Telefon numarasını 555 555 55 55 biçiminde giriniz.';
    } else {
      values.phone = national.replace(/(\d{3})(\d{3})(\d{2})(\d{2})/, '$1 $2 $3 $4');
    }
  } else {
    const intl = phoneDigits.replace(/^0+/, '').slice(0, 15);
    if (intl.length < 7 || intl.length > 15) {
      errors.phone = 'Geçerli bir telefon numarası giriniz.';
    } else {
      values.phone = intl.replace(/(\d{3})(?=\d)/g, '$1 ').trim();
    }
  }

  if (values.email) {
    values.email = values.email.toLocaleLowerCase('tr-TR');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) {
      errors.email = 'Geçerli bir e-posta adresi giriniz (ör. ad@site.com).';
    }
  }

  const allowedTopics = new Set((data.categories || []).map(c => c.name));
  if (!values.topic || !allowedTopics.has(values.topic)) {
    errors.topic = 'Lütfen ilgilendiğiniz uygulamayı seçiniz.';
  }

  if (!b.kvkk) errors.kvkk = 'Aydınlatma metnini onaylamanız gerekir.';
  if (Object.keys(errors).length) return respond(400, { values, errors, csrf: newCsrf() });

  const storedPhone = dialCode === '+90' ? `+90 ${values.phone}` : `${dialCode} ${values.phone}`;
  try {
    await appendSubmission({
      ...values,
      phone: storedPhone,
      dialCode,
      status: 'yeni',
      source: 'web',
      kvkkApprovedAt: new Date().toISOString(),
      kvkkVersion: data.site.legalUpdatedAt
    });
  } catch (err) {
    console.error('Randevu talebi kaydedilemedi:', err);
    errors.form = 'Talebiniz kaydedilemedi. Lütfen telefon veya WhatsApp üzerinden bize ulaşın.';
    return respond(500, { values, errors, csrf: newCsrf() });
  }

  if (wantsJson) return res.json({ ok: true, errors: {}, values: { dialCode: '+90' }, csrf: newCsrf() });
  res.redirect('/iletisim?ok=1');
});

// ---------------- robots.txt & sitemap.xml ----------------
app.get('/robots.txt', (req, res) => {
  res.type('text/plain').set('Cache-Control', 'public, max-age=3600').send(
    `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${siteUrl}/sitemap.xml\n`
  );
});

app.get('/sitemap.xml', (req, res) => {
  const data = req.clinicData;
  const entries = [
    ['/', 1, 'monthly'],
    ['/hakkimda', 0.8, 'monthly'],
    ['/uygulamalar', 0.9, 'monthly'],
    ['/blog', 0.8, 'weekly'],
    ['/iletisim', 0.7, 'yearly'],
    ['/kvkk', 0.3, 'yearly'],
    ...data.categories.map(c => ['/uygulamalar/' + c.slug, 0.8, 'monthly']),
    ...publishedPostsOf(data).map(p => ['/blog/' + p.slug, 0.7, 'monthly', p.updated || p.date])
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

app.use((req, res) => {
  const data = req.clinicData || getData();
  res.status(404).render('pages/404', {
    title: titleWith(data, 'Sayfa bulunamadı (404)'),
    description: 'Aradığınız sayfa taşınmış, adresi değişmiş veya kaldırılmış olabilir.',
    noindex: true
  });
});

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  console.error(err);
  const data = req.clinicData || getData();
  res.status(500).render('pages/500', {
    title: titleWith(data, 'Beklenmeyen bir hata oluştu'),
    noindex: true
  });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Site hazır: http://localhost:${port}  |  Admin paneli: http://localhost:${port}/admin`));
