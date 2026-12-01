const fs = require('fs');
const path = require('path');
const express = require('express');
const helmet = require('helmet');
const { site, categories, posts, videos, gallery, journey, faqs } = require('./content');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      upgradeInsecureRequests: null,
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", 'https://fonts.googleapis.com'],
      fontSrc: ['https://fonts.gstatic.com'],
      imgSrc: ["'self'", 'data:'],
      frameSrc: ['https://www.youtube-nocookie.com', 'https://maps.google.com', 'https://www.google.com']
    }
  }
}));
const prod = process.env.NODE_ENV === 'production';
app.locals.v = Date.now();
app.use(express.static(path.join(__dirname, 'public'), { maxAge: prod ? '7d' : 0 }));
app.use(express.urlencoded({ extended: false, limit: '20kb' }));
app.use((req, res, next) => { res.locals.site = site; res.locals.categories = categories; next(); });

const t = s => `${s} | ${site.doctor}`;
const page = (view, title, extra = {}) => (req, res) => res.render('pages/' + view, { title: t(title), ...extra });

app.get('/', page('home', 'Estetik ve Plastik Cerrahi', { gallery, posts, videos, journey, faqs }));
app.get('/hakkimda', page('hakkimda', 'Hakkımda'));
app.get('/uygulamalar', page('uygulamalar', 'Uygulamalar'));
app.get('/uygulamalar/:slug', (req, res, next) => {
  const c = categories.find(x => x.slug === req.params.slug);
  if (!c) return next();
  const cases = gallery.filter(g => g.category === c.name).slice(0, 2);
  res.render('pages/uygulama-detay', { title: t(c.name), description: c.text, c, cases: cases.length ? cases : gallery.slice(0, 2) });
});
app.get('/blog', page('blog', 'Blog', { posts }));
app.get('/blog/:slug', (req, res, next) => {
  const p = posts.find(x => x.slug === req.params.slug);
  if (!p) return next();
  res.render('pages/blog-detay', { title: t(p.title), description: p.excerpt, p, posts });
});
app.get('/kvkk', page('kvkk', 'KVKK ve Gizlilik'));

// İletişim / randevu formu
const hits = new Map(); // IP başına saatlik sınır (yalnızca bellekte tutulur)
const mapQuery = encodeURIComponent(site.address);
app.get('/iletisim', (req, res) =>
  res.render('pages/iletisim', { title: t('İletişim ve Randevu'), errors: {}, values: {}, ok: req.query.ok === '1', mapQuery }));
app.post('/iletisim', (req, res) => {
  const b = req.body || {};
  if (b.website) return res.redirect('/iletisim?ok=1'); // honeypot: botlar doldurur
  const values = {
    name: String(b.name || '').trim().slice(0, 100), phone: String(b.phone || '').trim().slice(0, 30),
    email: String(b.email || '').trim().slice(0, 120), topic: String(b.topic || '').slice(0, 60),
    message: String(b.message || '').trim().slice(0, 1500)
  };
  const errors = {};
  if (values.name.length < 3) errors.name = 'Ad soyad giriniz.';
  if (!/^[0-9+()\s-]{10,20}$/.test(values.phone)) errors.phone = 'Geçerli bir telefon numarası giriniz.';
  if (values.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email)) errors.email = 'Geçerli bir e-posta giriniz.';
  if (!b.kvkk) errors.kvkk = 'Aydınlatma metnini onaylamanız gerekir.';
  const now = Date.now(), list = (hits.get(req.ip) || []).filter(x => now - x < 3600e3);
  if (list.length >= 5) errors.form = 'Çok fazla deneme yaptınız. Lütfen daha sonra tekrar deneyin.';
  if (Object.keys(errors).length) {
    return res.status(400).render('pages/iletisim', { title: t('İletişim ve Randevu'), errors, values, ok: false, mapQuery });
  }
  list.push(now); hits.set(req.ip, list);
  fs.mkdirSync(path.join(__dirname, 'storage'), { recursive: true });
  fs.appendFileSync(path.join(__dirname, 'storage', 'submissions.jsonl'),
    JSON.stringify({ ...values, status: 'yeni', kvkkApprovedAt: new Date().toISOString() }) + '\n');
  res.redirect('/iletisim?ok=1');
});

app.use((req, res) => res.status(404).render('pages/404', { title: t('Sayfa bulunamadı') }));
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Site hazır: http://localhost:${port}`));
