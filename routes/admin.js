const express = require('express');
const fs = require('fs');
const path = require('path');
const {
  SUBMISSION_STATUSES,
  statusInfo,
  slugify,
  extractYoutubeId,
  safeImageUrl,
  getData,
  saveData,
  normalizeLoadedData,
  readSubmissions,
  appendSubmission,
  updateSubmission,
  deleteSubmission,
  readAudit,
  logAudit,
  clearAudit,
  listMediaFiles,
  deleteMediaFile,
  formatBytes
} = require('../lib/store');
const {
  listUsersPublic,
  findUser,
  findUserById,
  verifyPassword,
  markUserLogin,
  addUser,
  updateUserPassword,
  deleteUser,
  createSession,
  getSessionFromReq,
  destroySession,
  destroyAllOtherSessions,
  countActiveSessions,
  setSessionCookie,
  clearSessionCookie,
  validSessionCsrf,
  checkLoginLimit,
  recordLoginFailure,
  clearLoginFailures,
  isUsingDefaultPassword
} = require('../lib/auth');
const { handleMultipartUpload, saveUploadedFile } = require('../lib/upload');

const router = express.Router();
const prod = process.env.NODE_ENV === 'production';

// Admin rotaları hiçbir zaman arama motorlarına ve önbelleğe girmesin
router.use((req, res, next) => {
  res.set('X-Robots-Tag', 'noindex, nofollow');
  res.set('Cache-Control', 'no-store');
  next();
});

// Flash mesaj yardımcıları (query param üzerinden güvenli, kısa mesaj)
const FLASH_MAP = {
  saved: ['ok', 'Değişiklikler başarıyla kaydedildi.'],
  created: ['ok', 'Yeni kayıt başarıyla oluşturuldu.'],
  deleted: ['ok', 'Kayıt başarıyla silindi.'],
  uploaded: ['ok', 'Medya dosyası başarıyla yüklendi.'],
  restored: ['ok', 'Yedek başarıyla geri yüklendi.'],
  cleared: ['ok', 'İşlem kayıtları temizlendi.'],
  sessions_cleared: ['ok', 'Diğer tüm aktif oturumlar sonlandırıldı.'],
  password_updated: ['ok', 'Hesap ve şifre bilgileri güncellendi.'],
  user_added: ['ok', 'Yeni kullanıcı başarıyla eklendi.'],
  user_deleted: ['ok', 'Kullanıcı hesabı silindi.'],
  moved: ['ok', 'Sıralama güncellendi.'],
  notfound: ['err', 'İstenen kayıt bulunamadı.'],
  csrf: ['err', 'Güvenlik doğrulaması (CSRF) başarısız oldu. Lütfen tekrar deneyin.'],
  forbidden: ['err', 'Bu işlem için yönetici (admin) yetkisi gereklidir.']
};

function redirectWithFlash(res, url, code, customMsg) {
  const sep = url.includes('?') ? '&' : '?';
  if (customMsg) {
    return res.redirect(`${url}${sep}msg=${encodeURIComponent(customMsg)}&t=${code === 'err' ? 'err' : 'ok'}`);
  }
  return res.redirect(`${url}${sep}flash=${encodeURIComponent(code)}`);
}

function getFlash(req) {
  if (req.query.msg) {
    return { type: req.query.t === 'err' ? 'err' : 'ok', text: String(req.query.msg).slice(0, 240) };
  }
  const f = req.query.flash;
  if (f && FLASH_MAP[f]) {
    return { type: FLASH_MAP[f][0], text: FLASH_MAP[f][1] };
  }
  return null;
}

// Array taşıma yardımcısı
function moveItem(arr, index, dir) {
  const target = dir === 'up' ? index - 1 : index + 1;
  if (index < 0 || index >= arr.length || target < 0 || target >= arr.length) return false;
  const tmp = arr[index];
  arr[index] = arr[target];
  arr[target] = tmp;
  return true;
}

function parseJsonField(val, fallback) {
  if (typeof val !== 'string' || !val.trim()) return fallback;
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
}

function parseLines(val) {
  return String(val || '')
    .split(/\r?\n/)
    .map(s => s.trim())
    .filter(Boolean);
}

function csvCell(v) {
  const s = String(v == null ? '' : v).replace(/\r?\n/g, ' ');
  return `"${s.replace(/"/g, '""')}"`;
}

// ---------------- Auth Middleware ----------------
const urlencodedAdmin = express.urlencoded({ extended: true, limit: '2mb' });
const jsonAdmin = express.json({ limit: '5mb' });

function requireAuth(req, res, next) {
  const session = getSessionFromReq(req);
  if (!session) {
    if (req.accepts(['html', 'json']) === 'json' && !req.accepts('html')) {
      return res.status(401).json({ ok: false, error: 'Oturum süresi dolmuş. Lütfen tekrar giriş yapın.' });
    }
    return res.redirect('/admin/login');
  }
  req.session = session;
  const data = getData();
  const submissions = readSubmissions();
  const newCount = submissions.filter(s => s.status === 'yeni').length;
  res.locals.adminUser = session;
  res.locals.csrf = session.csrf;
  res.locals.site = data.site;
  res.locals.newLeadCount = newCount;
  res.locals.activeNav = '';
  res.locals.flash = getFlash(req);
  res.locals.formatBytes = formatBytes;
  res.locals.statusInfo = statusInfo;
  res.locals.SUBMISSION_STATUSES = SUBMISSION_STATUSES;
  res.locals.defaultPassWarning = isUsingDefaultPassword();
  res.locals.v = req.app.locals.v || 1;
  next();
}

function requireAdminRole(req, res, next) {
  if (!req.session || req.session.role !== 'admin') {
    return redirectWithFlash(res, '/admin', 'forbidden');
  }
  next();
}

function checkCsrf(req, res, next) {
  const token = (req.body && req.body._csrf) || req.get('X-CSRF-Token');
  if (!validSessionCsrf(req.session, token)) {
    if (req.path.startsWith('/api/')) {
      return res.status(403).json({ ok: false, error: 'Güvenlik doğrulaması (CSRF) başarısız.' });
    }
    const back = req.get('Referer') ? new URL(req.get('Referer'), 'http://localhost').pathname : '/admin';
    return redirectWithFlash(res, back.startsWith('/admin') ? back : '/admin', 'csrf');
  }
  next();
}

// ---------------- Giriş / Çıkış ----------------
router.get('/login', (req, res) => {
  if (getSessionFromReq(req)) return res.redirect('/admin');
  const data = getData();
  res.render('admin/login', {
    title: `Yönetici Girişi | ${data.site.doctor}`,
    site: data.site,
    error: null,
    username: '',
    v: req.app.locals.v || 1
  });
});

router.post('/login', urlencodedAdmin, (req, res) => {
  const data = getData();
  const username = String(req.body.username || '').trim().slice(0, 60);
  const password = String(req.body.password || '');

  if (!checkLoginLimit(req.ip)) {
    return res.status(429).render('admin/login', {
      title: `Yönetici Girişi | ${data.site.doctor}`,
      site: data.site,
      error: 'Çok fazla başarısız giriş denemesi yaptınız. Lütfen 15 dakika sonra tekrar deneyin.',
      username,
      v: req.app.locals.v || 1
    });
  }

  const user = findUser(username);
  if (!user || !verifyPassword(password, user)) {
    recordLoginFailure(req.ip);
    return res.status(401).render('admin/login', {
      title: `Yönetici Girişi | ${data.site.doctor}`,
      site: data.site,
      error: 'Kullanıcı adı veya şifre hatalı.',
      username,
      v: req.app.locals.v || 1
    });
  }

  clearLoginFailures(req.ip);
  markUserLogin(user.id);
  const { token } = createSession(user);
  setSessionCookie(res, token, prod);
  logAudit(user.username, 'Giriş yapıldı', `IP: ${req.ip}`);
  res.redirect('/admin');
});

router.post('/logout', requireAuth, urlencodedAdmin, checkCsrf, (req, res) => {
  logAudit(req.session.username, 'Çıkış yapıldı');
  destroySession(req);
  clearSessionCookie(res);
  res.redirect('/admin/login');
});

// ---------------- Bundan sonrası oturum gerektirir ----------------
router.use(requireAuth);

// ---------------- Dashboard ----------------
router.get('/', (req, res) => {
  const data = getData();
  const submissions = readSubmissions();
  const media = listMediaFiles();
  const audit = readAudit().slice(0, 8);

  const statusCounts = {};
  SUBMISSION_STATUSES.forEach(s => { statusCounts[s.key] = 0; });
  submissions.forEach(s => {
    statusCounts[s.status] = (statusCounts[s.status] || 0) + 1;
  });

  const publishedPosts = data.posts.filter(p => p.published !== false).length;
  const draftPosts = data.posts.length - publishedPosts;
  const totalPublications = Object.values(data.cv.publications || {})
    .reduce((sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0), 0);

  res.render('admin/dashboard', {
    title: 'Genel Bakış | Admin Paneli',
    activeNav: 'dashboard',
    stats: {
      totalLeads: submissions.length,
      newLeads: statusCounts.yeni || 0,
      posts: data.posts.length,
      publishedPosts,
      draftPosts,
      categories: data.categories.length,
      videos: data.videos.length,
      gallery: data.gallery.length,
      media: media.length,
      publications: totalPublications,
      faqs: data.faqs.length
    },
    statusCounts,
    recentLeads: submissions.slice(0, 6),
    recentPosts: data.posts.slice(0, 5),
    audit,
    dataUpdatedAt: data.updatedAt
  });
});

// ---------------- API: Medya Listesi & Yükleme ----------------
router.get('/api/media', (req, res) => {
  const type = req.query.type;
  let files = listMediaFiles();
  if (type === 'image' || type === 'video') {
    files = files.filter(f => f.type === type);
  }
  res.json({ ok: true, files });
});

router.post('/api/upload', async (req, res) => {
  try {
    const { fields, files } = await handleMultipartUpload(req);
    const csrfToken = fields._csrf || req.get('X-CSRF-Token');
    if (!validSessionCsrf(req.session, csrfToken)) {
      return res.status(403).json({ ok: false, error: 'CSRF doğrulaması başarısız.' });
    }
    if (!files.length) {
      return res.status(400).json({ ok: false, error: 'Yüklenecek dosya seçilmedi.' });
    }
    const saved = [];
    const errors = [];
    for (const f of files) {
      const result = saveUploadedFile(f);
      if (result.ok) {
        saved.push(result.file);
        logAudit(req.session.username, 'Medya yüklendi', `${result.file.name} (${formatBytes(result.file.size)})`);
      } else {
        errors.push(`${f.originalName}: ${result.error}`);
      }
    }
    if (!saved.length) {
      return res.status(400).json({ ok: false, error: errors.join(' ') });
    }
    res.json({ ok: true, files: saved, warnings: errors });
  } catch (err) {
    res.status(400).json({ ok: false, error: err.message || 'Dosya yüklenemedi.' });
  }
});

// ---------------- Randevu Talepleri ----------------
router.get('/talepler', (req, res) => {
  const q = String(req.query.q || '').trim().toLocaleLowerCase('tr-TR');
  const status = String(req.query.durum || '');
  const data = getData();
  let items = readSubmissions();

  const statusCounts = { all: items.length };
  SUBMISSION_STATUSES.forEach(s => { statusCounts[s.key] = 0; });
  items.forEach(it => { statusCounts[it.status] = (statusCounts[it.status] || 0) + 1; });

  if (status && SUBMISSION_STATUSES.some(s => s.key === status)) {
    items = items.filter(it => it.status === status);
  }
  if (q) {
    items = items.filter(it =>
      [it.name, it.phone, it.email, it.topic, it.message, it.notes]
        .some(v => String(v || '').toLocaleLowerCase('tr-TR').includes(q))
    );
  }

  res.render('admin/talepler', {
    title: 'Randevu Talepleri | Admin Paneli',
    activeNav: 'talepler',
    items,
    statusCounts,
    activeStatus: status,
    searchQuery: String(req.query.q || ''),
    categories: data.categories
  });
});

router.get('/talepler/export.csv', (req, res) => {
  const items = readSubmissions();
  const header = ['ID', 'Tarih', 'Ad Soyad', 'Telefon', 'E-posta', 'Uygulama', 'Mesaj', 'Durum', 'Kaynak', 'İç Not', 'KVKK Onay'];
  const rows = items.map(it => [
    it.id,
    it.createdAt ? new Date(it.createdAt).toLocaleString('tr-TR') : '',
    it.name,
    it.phone,
    it.email,
    it.topic,
    it.message,
    statusInfo(it.status).label,
    it.source === 'admin' ? 'Manuel (Panel)' : 'Web Formu',
    it.notes,
    it.kvkkVersion || ''
  ].map(csvCell).join(';'));
  const csv = '\uFEFF' + [header.map(csvCell).join(';'), ...rows].join('\r\n');
  logAudit(req.session.username, 'CSV dışa aktarıldı', `${items.length} randevu talebi`);
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="randevu-talepleri-${new Date().toISOString().slice(0, 10)}.csv"`);
  res.send(csv);
});

router.post('/talepler/ekle', urlencodedAdmin, checkCsrf, async (req, res) => {
  const b = req.body || {};
  const name = String(b.name || '').trim().slice(0, 100);
  const phone = String(b.phone || '').trim().slice(0, 30);
  if (!name || !phone) {
    return redirectWithFlash(res, '/admin/talepler', 'err', 'Ad soyad ve telefon zorunludur.');
  }
  await appendSubmission({
    name,
    phone,
    email: String(b.email || '').trim().slice(0, 120),
    topic: String(b.topic || '').trim().slice(0, 100),
    message: String(b.message || '').trim().slice(0, 2000),
    status: SUBMISSION_STATUSES.some(s => s.key === b.status) ? b.status : 'yeni',
    notes: String(b.notes || '').trim().slice(0, 2000),
    source: 'admin',
    kvkkVersion: getData().site.legalUpdatedAt
  });
  logAudit(req.session.username, 'Manuel randevu talebi eklendi', `${name} (${phone})`);
  redirectWithFlash(res, '/admin/talepler', 'created');
});

router.get('/talepler/:id', (req, res) => {
  const item = readSubmissions().find(x => x.id === req.params.id);
  if (!item) return redirectWithFlash(res, '/admin/talepler', 'notfound');
  const data = getData();
  res.render('admin/talep-detay', {
    title: `${item.name} | Randevu Talebi`,
    activeNav: 'talepler',
    item,
    categories: data.categories
  });
});

router.post('/talepler/:id', urlencodedAdmin, checkCsrf, (req, res) => {
  const b = req.body || {};
  const updated = updateSubmission(req.params.id, {
    status: b.status,
    notes: b.notes,
    topic: b.topic !== undefined ? b.topic : undefined
  });
  if (!updated) return redirectWithFlash(res, '/admin/talepler', 'notfound');
  logAudit(req.session.username, 'Talep güncellendi', `${updated.name} -> ${statusInfo(updated.status).label}`);
  const returnTo = b.returnTo === 'list' ? '/admin/talepler' : `/admin/talepler/${encodeURIComponent(updated.id)}`;
  redirectWithFlash(res, returnTo, 'saved');
});

router.post('/talepler/:id/sil', urlencodedAdmin, checkCsrf, (req, res) => {
  const items = readSubmissions();
  const target = items.find(x => x.id === req.params.id);
  if (!deleteSubmission(req.params.id)) {
    return redirectWithFlash(res, '/admin/talepler', 'notfound');
  }
  logAudit(req.session.username, 'Talep silindi', target ? `${target.name} (${target.phone})` : req.params.id);
  redirectWithFlash(res, '/admin/talepler', 'deleted');
});

// ---------------- Blog Yazıları ----------------
router.get('/blog', (req, res) => {
  const data = getData();
  const q = String(req.query.q || '').trim().toLocaleLowerCase('tr-TR');
  const cat = String(req.query.kategori || '').trim();
  const state = String(req.query.durum || '').trim();
  const allCategories = [...new Set(data.posts.map(p => p.category).filter(Boolean))];

  let items = [...data.posts];
  if (cat) items = items.filter(p => p.category === cat);
  if (state === 'yayinda') items = items.filter(p => p.published !== false);
  if (state === 'taslak') items = items.filter(p => p.published === false);
  if (q) {
    items = items.filter(p =>
      [p.title, p.excerpt, p.category, p.slug].some(v => String(v || '').toLocaleLowerCase('tr-TR').includes(q))
    );
  }

  res.render('admin/blog-list', {
    title: 'Blog Yazıları | Admin Paneli',
    activeNav: 'blog',
    posts: items,
    totalCount: data.posts.length,
    publishedCount: data.posts.filter(p => p.published !== false).length,
    draftCount: data.posts.filter(p => p.published === false).length,
    allCategories,
    activeCategory: cat,
    activeState: state,
    searchQuery: String(req.query.q || '')
  });
});

router.get('/blog/yeni', (req, res) => {
  const data = getData();
  const existingCategories = [...new Set(data.posts.map(p => p.category).filter(Boolean))];
  const today = new Date().toISOString().slice(0, 10);
  res.render('admin/blog-form', {
    title: 'Yeni Blog Yazısı | Admin Paneli',
    activeNav: 'blog',
    isNew: true,
    post: {
      slug: '',
      title: '',
      category: existingCategories[0] || '',
      minutes: 5,
      date: today,
      updated: today,
      relatedCategory: '',
      excerpt: '',
      image: data.site.blogImage || '/images/blog.jpg',
      published: true,
      body: [{ p: '' }],
      faqs: []
    },
    existingCategories,
    categories: data.categories,
    mediaFiles: listMediaFiles().filter(f => f.type === 'image')
  });
});

router.get('/blog/:slug', (req, res) => {
  const data = getData();
  const post = data.posts.find(p => p.slug === req.params.slug);
  if (!post) return redirectWithFlash(res, '/admin/blog', 'notfound');
  const existingCategories = [...new Set(data.posts.map(p => p.category).filter(Boolean))];
  res.render('admin/blog-form', {
    title: `Düzenle: ${post.title} | Admin Paneli`,
    activeNav: 'blog',
    isNew: false,
    post,
    existingCategories,
    categories: data.categories,
    mediaFiles: listMediaFiles().filter(f => f.type === 'image')
  });
});

function buildPostFromBody(b, data, existingSlug = null) {
  const title = String(b.title || '').trim().slice(0, 180);
  let slug = slugify(b.slug || title);
  if (!slug) slug = `yazi-${Date.now().toString(36)}`;
  const duplicate = data.posts.some(p => p.slug === slug && p.slug !== existingSlug);
  if (duplicate) slug = `${slug}-${Date.now().toString(36).slice(-4)}`;

  const category = String(b.categoryCustom || b.category || 'Genel').trim().slice(0, 60) || 'Genel';
  const rawBody = parseJsonField(b.bodyJson, []);
  const body = [];
  if (Array.isArray(rawBody)) {
    for (const blk of rawBody) {
      if (!blk) continue;
      if (blk.type === 'h' && String(blk.text || '').trim()) {
        body.push({ h: String(blk.text).trim() });
      } else if (blk.type === 'p' && String(blk.text || '').trim()) {
        body.push({ p: String(blk.text).trim() });
      } else if (blk.type === 'ul') {
        const items = Array.isArray(blk.items) ? blk.items.map(x => String(x || '').trim()).filter(Boolean) : [];
        if (items.length) body.push({ ul: items });
      }
    }
  }

  const rawFaqs = parseJsonField(b.faqsJson, []);
  const faqs = Array.isArray(rawFaqs)
    ? rawFaqs
      .map(f => ({ q: String(f.q || '').trim(), a: String(f.a || '').trim() }))
      .filter(f => f.q && f.a)
    : [];

  const today = new Date().toISOString().slice(0, 10);
  const minutes = Math.max(1, Math.min(60, parseInt(b.minutes, 10) || 4));
  return {
    slug,
    title,
    category,
    minutes,
    date: /^\d{4}-\d{2}-\d{2}$/.test(String(b.date || '')) ? b.date : today,
    updated: /^\d{4}-\d{2}-\d{2}$/.test(String(b.updated || '')) ? b.updated : today,
    relatedCategory: String(b.relatedCategory || '').trim(),
    excerpt: String(b.excerpt || '').trim().slice(0, 400),
    image: safeImageUrl(b.image, data.site.blogImage || '/images/blog.jpg'),
    published: b.published === '1' || b.published === 'on',
    body,
    faqs
  };
}

router.post('/blog/yeni', urlencodedAdmin, checkCsrf, (req, res) => {
  const data = getData();
  if (!String(req.body.title || '').trim()) {
    return redirectWithFlash(res, '/admin/blog/yeni', 'err', 'Yazı başlığı boş bırakılamaz.');
  }
  const post = buildPostFromBody(req.body, data, null);
  data.posts.push(post);
  saveData(data);
  logAudit(req.session.username, 'Blog yazısı oluşturuldu', post.title);
  redirectWithFlash(res, `/admin/blog/${encodeURIComponent(post.slug)}`, 'created');
});

router.post('/blog/:slug', urlencodedAdmin, checkCsrf, (req, res) => {
  const data = getData();
  const idx = data.posts.findIndex(p => p.slug === req.params.slug);
  if (idx === -1) return redirectWithFlash(res, '/admin/blog', 'notfound');
  if (!String(req.body.title || '').trim()) {
    return redirectWithFlash(res, `/admin/blog/${encodeURIComponent(req.params.slug)}`, 'err', 'Yazı başlığı boş bırakılamaz.');
  }
  const next = buildPostFromBody(req.body, data, req.params.slug);
  data.posts[idx] = next;
  saveData(data);
  logAudit(req.session.username, 'Blog yazısı güncellendi', next.title);
  redirectWithFlash(res, `/admin/blog/${encodeURIComponent(next.slug)}`, 'saved');
});

router.post('/blog/:slug/durum', urlencodedAdmin, checkCsrf, (req, res) => {
  const data = getData();
  const post = data.posts.find(p => p.slug === req.params.slug);
  if (!post) return redirectWithFlash(res, '/admin/blog', 'notfound');
  post.published = post.published === false;
  saveData(data);
  logAudit(req.session.username, `Blog durumu değişti (${post.published ? 'Yayında' : 'Taslak'})`, post.title);
  redirectWithFlash(res, '/admin/blog', 'saved');
});

router.post('/blog/:slug/sil', urlencodedAdmin, checkCsrf, (req, res) => {
  const data = getData();
  const post = data.posts.find(p => p.slug === req.params.slug);
  if (!post) return redirectWithFlash(res, '/admin/blog', 'notfound');
  data.posts = data.posts.filter(p => p.slug !== req.params.slug);
  saveData(data);
  logAudit(req.session.username, 'Blog yazısı silindi', post.title);
  redirectWithFlash(res, '/admin/blog', 'deleted');
});

// ---------------- Uygulamalar (Kategoriler) ----------------
router.get('/uygulamalar', (req, res) => {
  const data = getData();
  res.render('admin/uygulamalar-list', {
    title: 'Uygulamalar ve Tedaviler | Admin Paneli',
    activeNav: 'uygulamalar',
    categories: data.categories
  });
});

router.get('/uygulamalar/yeni', (req, res) => {
  const data = getData();
  res.render('admin/uygulama-form', {
    title: 'Yeni Uygulama Kategorisi | Admin Paneli',
    activeNav: 'uygulamalar',
    isNew: true,
    category: {
      slug: '',
      name: '',
      text: '',
      seoTitle: '',
      seoDescription: '',
      image: data.site.clinicImage || '/images/clinic.jpg',
      procedures: [''],
      overview: [''],
      faqs: []
    },
    mediaFiles: listMediaFiles().filter(f => f.type === 'image')
  });
});

router.post('/uygulamalar/sirala', urlencodedAdmin, checkCsrf, (req, res) => {
  const data = getData();
  const idx = data.categories.findIndex(c => c.slug === req.body.slug);
  if (idx !== -1 && moveItem(data.categories, idx, req.body.dir)) {
    saveData(data);
    logAudit(req.session.username, 'Uygulama sırası değiştirildi', req.body.slug);
  }
  redirectWithFlash(res, '/admin/uygulamalar', 'moved');
});

router.get('/uygulamalar/:slug', (req, res) => {
  const data = getData();
  const category = data.categories.find(c => c.slug === req.params.slug);
  if (!category) return redirectWithFlash(res, '/admin/uygulamalar', 'notfound');
  res.render('admin/uygulama-form', {
    title: `Düzenle: ${category.name} | Admin Paneli`,
    activeNav: 'uygulamalar',
    isNew: false,
    category,
    mediaFiles: listMediaFiles().filter(f => f.type === 'image')
  });
});

function buildCategoryFromBody(b, data, existingSlug = null) {
  const name = String(b.name || '').trim().slice(0, 120);
  let slug = slugify(b.slug || name);
  if (!slug) slug = `uygulama-${Date.now().toString(36)}`;
  if (data.categories.some(c => c.slug === slug && c.slug !== existingSlug)) {
    slug = `${slug}-${Date.now().toString(36).slice(-4)}`;
  }
  const procedures = parseLines(b.proceduresText);
  const rawOverview = parseJsonField(b.overviewJson, null);
  const overview = Array.isArray(rawOverview)
    ? rawOverview.map(x => String(x || '').trim()).filter(Boolean)
    : parseLines(b.overviewText);
  const rawFaqs = parseJsonField(b.faqsJson, []);
  const faqs = Array.isArray(rawFaqs)
    ? rawFaqs.map(f => ({ q: String(f.q || '').trim(), a: String(f.a || '').trim() })).filter(f => f.q && f.a)
    : [];
  return {
    slug,
    name,
    text: String(b.text || '').trim().slice(0, 400),
    seoTitle: String(b.seoTitle || '').trim().slice(0, 160),
    seoDescription: String(b.seoDescription || '').trim().slice(0, 320),
    image: safeImageUrl(b.image, data.site.clinicImage || '/images/clinic.jpg'),
    procedures,
    overview,
    faqs
  };
}

router.post('/uygulamalar/yeni', urlencodedAdmin, checkCsrf, (req, res) => {
  const data = getData();
  if (!String(req.body.name || '').trim()) {
    return redirectWithFlash(res, '/admin/uygulamalar/yeni', 'err', 'Uygulama adı zorunludur.');
  }
  const cat = buildCategoryFromBody(req.body, data, null);
  data.categories.push(cat);
  saveData(data);
  logAudit(req.session.username, 'Uygulama eklendi', cat.name);
  redirectWithFlash(res, `/admin/uygulamalar/${encodeURIComponent(cat.slug)}`, 'created');
});

router.post('/uygulamalar/:slug', urlencodedAdmin, checkCsrf, (req, res) => {
  const data = getData();
  const idx = data.categories.findIndex(c => c.slug === req.params.slug);
  if (idx === -1) return redirectWithFlash(res, '/admin/uygulamalar', 'notfound');
  if (!String(req.body.name || '').trim()) {
    return redirectWithFlash(res, `/admin/uygulamalar/${encodeURIComponent(req.params.slug)}`, 'err', 'Uygulama adı zorunludur.');
  }
  const next = buildCategoryFromBody(req.body, data, req.params.slug);
  const oldSlug = data.categories[idx].slug;
  data.categories[idx] = next;
  // Bağlı blog yazılarındaki relatedCategory referansını koru
  if (oldSlug !== next.slug) {
    data.posts.forEach(p => {
      if (p.relatedCategory === oldSlug) p.relatedCategory = next.slug;
    });
  }
  saveData(data);
  logAudit(req.session.username, 'Uygulama güncellendi', next.name);
  redirectWithFlash(res, `/admin/uygulamalar/${encodeURIComponent(next.slug)}`, 'saved');
});

router.post('/uygulamalar/:slug/sil', urlencodedAdmin, checkCsrf, (req, res) => {
  const data = getData();
  const target = data.categories.find(c => c.slug === req.params.slug);
  if (!target) return redirectWithFlash(res, '/admin/uygulamalar', 'notfound');
  data.categories = data.categories.filter(c => c.slug !== req.params.slug);
  saveData(data);
  logAudit(req.session.username, 'Uygulama silindi', target.name);
  redirectWithFlash(res, '/admin/uygulamalar', 'deleted');
});

// ---------------- Anasayfa İçeriği (Hero, Neden, Yolculuk, SSS, CTA) ----------------
router.get('/anasayfa', (req, res) => {
  const data = getData();
  res.render('admin/anasayfa', {
    title: 'Anasayfa Yönetimi | Admin Paneli',
    activeNav: 'anasayfa',
    home: data.home,
    journey: data.journey,
    faqs: data.faqs,
    site: data.site,
    mediaFiles: listMediaFiles().filter(f => f.type === 'image')
  });
});

router.post('/anasayfa', urlencodedAdmin, checkCsrf, (req, res) => {
  const data = getData();
  const b = req.body || {};

  const whyItems = parseJsonField(b.whyItemsJson, data.home.whyItems);
  const journey = parseJsonField(b.journeyJson, data.journey);
  const faqs = parseJsonField(b.faqsJson, data.faqs);

  data.home = {
    ...data.home,
    heroTitle: String(b.heroTitle || '').trim().slice(0, 180) || data.home.heroTitle,
    heroSubtitle: String(b.heroSubtitle || '').trim().slice(0, 400),
    heroPrimaryText: String(b.heroPrimaryText || 'Randevu Al').trim().slice(0, 60),
    heroPrimaryHref: String(b.heroPrimaryHref || '/iletisim#randevu').trim().slice(0, 120),
    heroSecondaryText: String(b.heroSecondaryText || 'Uygulamaları Keşfet').trim().slice(0, 60),
    heroSecondaryHref: String(b.heroSecondaryHref || '#uygulamalar').trim().slice(0, 120),
    whyTitle: String(b.whyTitle || '').trim().slice(0, 160),
    whySubtitle: String(b.whySubtitle || '').trim().slice(0, 320),
    whyItems: Array.isArray(whyItems)
      ? whyItems.map(x => ({ title: String(x.title || '').trim(), text: String(x.text || '').trim() })).filter(x => x.title)
      : [],
    journeyTitle: String(b.journeyTitle || '').trim().slice(0, 120),
    journeySubtitle: String(b.journeySubtitle || '').trim().slice(0, 300),
    journeyNote: String(b.journeyNote || '').trim().slice(0, 300),
    faqTitle: String(b.faqTitle || '').trim().slice(0, 120),
    faqSubtitle: String(b.faqSubtitle || '').trim().slice(0, 300),
    ctaHeading: String(b.ctaHeading || '').trim().slice(0, 160),
    ctaText: String(b.ctaText || '').trim().slice(0, 320)
  };
  if (b.heroImage) data.site.heroImage = safeImageUrl(b.heroImage, data.site.heroImage);
  if (Array.isArray(journey)) {
    data.journey = journey
      .map(s => ({ tag: String(s.tag || '').trim(), title: String(s.title || '').trim(), text: String(s.text || '').trim() }))
      .filter(s => s.title || s.text);
  }
  if (Array.isArray(faqs)) {
    data.faqs = faqs
      .map(f => ({ q: String(f.q || '').trim(), a: String(f.a || '').trim() }))
      .filter(f => f.q && f.a);
  }

  saveData(data);
  logAudit(req.session.username, 'Anasayfa içeriği güncellendi', `${data.journey.length} adım, ${data.faqs.length} SSS`);
  redirectWithFlash(res, '/admin/anasayfa', 'saved');
});

// ---------------- Galeri (Öncesi / Sonrası) ----------------
router.get('/galeri', (req, res) => {
  const data = getData();
  res.render('admin/galeri', {
    title: 'Öncesi / Sonrası Galerisi | Admin Paneli',
    activeNav: 'galeri',
    gallery: data.gallery,
    categories: data.categories,
    mediaFiles: listMediaFiles().filter(f => f.type === 'image')
  });
});

router.post('/galeri/ekle', urlencodedAdmin, checkCsrf, (req, res) => {
  const data = getData();
  const b = req.body || {};
  const maxId = data.gallery.reduce((m, g) => Math.max(m, Number(g.id) || 0), 0);
  const category = String(b.category || '').trim().slice(0, 120);
  if (!category) return redirectWithFlash(res, '/admin/galeri', 'err', 'Kategori alanı zorunludur.');
  data.gallery.push({
    id: maxId + 1,
    category,
    title: String(b.title || category).trim().slice(0, 160),
    image: safeImageUrl(b.image, data.site.clinicImage || '/images/clinic.jpg'),
    active: b.active !== '0'
  });
  saveData(data);
  logAudit(req.session.username, 'Galeri öğesi eklendi', category);
  redirectWithFlash(res, '/admin/galeri', 'created');
});

router.post('/galeri/:id/duzenle', urlencodedAdmin, checkCsrf, (req, res) => {
  const data = getData();
  const id = Number(req.params.id);
  const item = data.gallery.find(g => Number(g.id) === id);
  if (!item) return redirectWithFlash(res, '/admin/galeri', 'notfound');
  item.category = String(req.body.category || item.category).trim().slice(0, 120);
  item.title = String(req.body.title || item.category).trim().slice(0, 160);
  item.image = safeImageUrl(req.body.image, item.image);
  item.active = req.body.active === '1' || req.body.active === 'on';
  saveData(data);
  logAudit(req.session.username, 'Galeri öğesi güncellendi', item.title);
  redirectWithFlash(res, '/admin/galeri', 'saved');
});

router.post('/galeri/:id/sirala', urlencodedAdmin, checkCsrf, (req, res) => {
  const data = getData();
  const idx = data.gallery.findIndex(g => Number(g.id) === Number(req.params.id));
  if (idx !== -1 && moveItem(data.gallery, idx, req.body.dir)) {
    saveData(data);
    logAudit(req.session.username, 'Galeri sırası değiştirildi', `#${req.params.id}`);
  }
  redirectWithFlash(res, '/admin/galeri', 'moved');
});

router.post('/galeri/:id/sil', urlencodedAdmin, checkCsrf, (req, res) => {
  const data = getData();
  const id = Number(req.params.id);
  const target = data.gallery.find(g => Number(g.id) === id);
  if (!target) return redirectWithFlash(res, '/admin/galeri', 'notfound');
  data.gallery = data.gallery.filter(g => Number(g.id) !== id);
  saveData(data);
  logAudit(req.session.username, 'Galeri öğesi silindi', target.title || target.category);
  redirectWithFlash(res, '/admin/galeri', 'deleted');
});

// ---------------- Videolar ----------------
router.get('/videolar', (req, res) => {
  const data = getData();
  res.render('admin/videolar', {
    title: 'Bilgilendirme Videoları | Admin Paneli',
    activeNav: 'videolar',
    videos: data.videos,
    categories: data.categories,
    mediaFiles: listMediaFiles().filter(f => f.type === 'video')
  });
});

router.post('/videolar/ekle', urlencodedAdmin, checkCsrf, (req, res) => {
  const data = getData();
  const b = req.body || {};
  const title = String(b.title || '').trim().slice(0, 180);
  if (!title) return redirectWithFlash(res, '/admin/videolar', 'err', 'Video başlığı zorunludur.');
  let slug = slugify(b.slug || title) || `video-${Date.now().toString(36)}`;
  if (data.videos.some(v => v.slug === slug)) slug = `${slug}-${Date.now().toString(36).slice(-4)}`;
  data.videos.push({
    slug,
    title,
    category: String(b.category || 'Genel Bilgi').trim().slice(0, 120),
    youtubeId: extractYoutubeId(b.youtubeInput || b.youtubeId),
    videoUrl: safeImageUrl(b.videoUrl, ''),
    desc: String(b.desc || '').trim().slice(0, 320)
  });
  saveData(data);
  logAudit(req.session.username, 'Video eklendi', title);
  redirectWithFlash(res, '/admin/videolar', 'created');
});

router.post('/videolar/:slug/duzenle', urlencodedAdmin, checkCsrf, (req, res) => {
  const data = getData();
  const video = data.videos.find(v => v.slug === req.params.slug);
  if (!video) return redirectWithFlash(res, '/admin/videolar', 'notfound');
  video.title = String(req.body.title || video.title).trim().slice(0, 180);
  video.category = String(req.body.category || 'Genel Bilgi').trim().slice(0, 120);
  video.youtubeId = extractYoutubeId(req.body.youtubeInput || req.body.youtubeId);
  video.videoUrl = safeImageUrl(req.body.videoUrl, '');
  video.desc = String(req.body.desc || '').trim().slice(0, 320);
  saveData(data);
  logAudit(req.session.username, 'Video güncellendi', video.title);
  redirectWithFlash(res, '/admin/videolar', 'saved');
});

router.post('/videolar/:slug/sirala', urlencodedAdmin, checkCsrf, (req, res) => {
  const data = getData();
  const idx = data.videos.findIndex(v => v.slug === req.params.slug);
  if (idx !== -1 && moveItem(data.videos, idx, req.body.dir)) {
    saveData(data);
    logAudit(req.session.username, 'Video sırası değiştirildi', req.params.slug);
  }
  redirectWithFlash(res, '/admin/videolar', 'moved');
});

router.post('/videolar/:slug/sil', urlencodedAdmin, checkCsrf, (req, res) => {
  const data = getData();
  const target = data.videos.find(v => v.slug === req.params.slug);
  if (!target) return redirectWithFlash(res, '/admin/videolar', 'notfound');
  data.videos = data.videos.filter(v => v.slug !== req.params.slug);
  saveData(data);
  logAudit(req.session.username, 'Video silindi', target.title);
  redirectWithFlash(res, '/admin/videolar', 'deleted');
});

// ---------------- Hakkımda & Özgeçmiş (CV) ----------------
router.get('/hakkimda', (req, res) => {
  const data = getData();
  res.render('admin/hakkimda', {
    title: 'Hakkımda ve Özgeçmiş (CV) | Admin Paneli',
    activeNav: 'hakkimda',
    cv: data.cv,
    site: data.site,
    mediaFiles: listMediaFiles().filter(f => f.type === 'image')
  });
});

router.post('/hakkimda', urlencodedAdmin, checkCsrf, (req, res) => {
  const data = getData();
  const b = req.body || {};
  const education = parseJsonField(b.educationJson, data.cv.education);
  const career = parseJsonField(b.careerJson, data.cv.career);
  const bio = parseJsonField(b.bioJson, null);

  data.cv = {
    fullTitle: String(b.fullTitle || data.cv.fullTitle).trim().slice(0, 120),
    birth: String(b.birth || '').trim().slice(0, 80),
    languages: String(b.languages || '').trim().slice(0, 120),
    currentInstitution: String(b.currentInstitution || '').trim().slice(0, 160),
    highlights: parseLines(b.highlightsText),
    bio: Array.isArray(bio) ? bio.map(x => String(x || '').trim()).filter(Boolean) : parseLines(b.bioText),
    education: Array.isArray(education)
      ? education.map(e => ({ period: String(e.period || '').trim(), title: String(e.title || '').trim(), detail: String(e.detail || '').trim() })).filter(e => e.title)
      : data.cv.education,
    thesis: {
      title: String(b.thesisTitle || '').trim(),
      meta: String(b.thesisMeta || '').trim()
    },
    career: Array.isArray(career)
      ? career.map(c => ({ period: String(c.period || '').trim(), place: String(c.place || '').trim() })).filter(c => c.place)
      : data.cv.career,
    awards: parseLines(b.awardsText),
    panels: parseLines(b.panelsText),
    courses: parseLines(b.coursesText),
    publications: {
      sci: parseLines(b.pubSci),
      international: parseLines(b.pubInternational),
      national: parseLines(b.pubNational),
      chapters: parseLines(b.pubChapters),
      congresses: parseLines(b.pubCongresses),
      oral: parseLines(b.pubOral),
      posters: parseLines(b.pubPosters)
    }
  };
  if (b.doctorImage) data.site.doctorImage = safeImageUrl(b.doctorImage, data.site.doctorImage);

  saveData(data);
  logAudit(req.session.username, 'Hakkımda / CV güncellendi', data.cv.fullTitle);
  redirectWithFlash(res, '/admin/hakkimda', 'saved');
});

// ---------------- Medya Kütüphanesi ----------------
router.get('/medya', (req, res) => {
  const files = listMediaFiles();
  res.render('admin/medya', {
    title: 'Medya Kütüphanesi | Admin Paneli',
    activeNav: 'medya',
    files,
    uploadsCount: files.filter(f => f.group === 'uploads').length,
    themeCount: files.filter(f => f.group === 'images').length
  });
});

router.post('/medya/yukle', async (req, res) => {
  try {
    const { fields, files } = await handleMultipartUpload(req);
    if (!validSessionCsrf(req.session, fields._csrf)) {
      return redirectWithFlash(res, '/admin/medya', 'csrf');
    }
    if (!files.length) {
      return redirectWithFlash(res, '/admin/medya', 'err', 'Lütfen yüklenecek en az bir dosya seçin.');
    }
    let count = 0;
    const errors = [];
    for (const f of files) {
      const r = saveUploadedFile(f);
      if (r.ok) {
        count++;
        logAudit(req.session.username, 'Medya yüklendi', r.file.name);
      } else {
        errors.push(`${f.originalName}: ${r.error}`);
      }
    }
    if (!count) return redirectWithFlash(res, '/admin/medya', 'err', errors.join(' | '));
    if (errors.length) {
      return redirectWithFlash(res, '/admin/medya', 'ok', `${count} dosya yüklendi. Hata: ${errors.join(' | ')}`);
    }
    redirectWithFlash(res, '/admin/medya', 'uploaded');
  } catch (err) {
    redirectWithFlash(res, '/admin/medya', 'err', err.message || 'Yükleme başarısız.');
  }
});

router.post('/medya/sil', urlencodedAdmin, checkCsrf, (req, res) => {
  const group = req.body.group === 'images' ? 'images' : 'uploads';
  const r = deleteMediaFile(req.body.name, group);
  if (!r.ok) return redirectWithFlash(res, '/admin/medya', 'err', r.error);
  logAudit(req.session.username, 'Medya dosyası silindi', `${group}/${r.name}`);
  redirectWithFlash(res, '/admin/medya', 'deleted');
});

// ---------------- Ayarlar, KVKK, Güvenlik, Yedekleme ----------------
router.get('/ayarlar', (req, res) => {
  const data = getData();
  const tab = ['genel', 'seo', 'kvkk', 'guvenlik', 'yedek', 'kayitlar'].includes(req.query.tab)
    ? req.query.tab
    : 'genel';
  res.render('admin/ayarlar', {
    title: 'Site Ayarları ve Güvenlik | Admin Paneli',
    activeNav: 'ayarlar',
    tab,
    site: data.site,
    home: data.home,
    users: listUsersPublic(),
    activeSessions: countActiveSessions(),
    audit: readAudit(),
    mediaFiles: listMediaFiles().filter(f => f.type === 'image'),
    stats: {
      categories: data.categories.length,
      posts: data.posts.length,
      videos: data.videos.length,
      gallery: data.gallery.length,
      faqs: data.faqs.length,
      leads: readSubmissions().length
    },
    dataUpdatedAt: data.updatedAt
  });
});

router.post('/ayarlar/genel', urlencodedAdmin, checkCsrf, (req, res) => {
  const data = getData();
  const b = req.body || {};
  const allowedDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const rawDays = Array.isArray(b.days) ? b.days : (b.days ? [b.days] : []);
  const days = rawDays.filter(d => allowedDays.includes(d));
  const opens = /^\d{2}:\d{2}$/.test(String(b.opens || '')) ? b.opens : '09:00';
  const closes = /^\d{2}:\d{2}$/.test(String(b.closes || '')) ? b.closes : '18:00';
  const label = String(b.hoursLabel || 'Pazartesi - Cumartesi').trim().slice(0, 80);

  data.site = {
    ...data.site,
    doctor: String(b.doctor || data.site.doctor).trim().slice(0, 120),
    credential: String(b.credential || '').trim().slice(0, 80),
    specialty: String(b.specialty || data.site.specialty).trim().slice(0, 140),
    hospital: String(b.hospital || data.site.hospital).trim().slice(0, 120),
    city: String(b.city || data.site.city).trim().slice(0, 60),
    district: String(b.district || data.site.district).trim().slice(0, 60),
    phone: String(b.phone || data.site.phone).trim().slice(0, 40),
    whatsapp: String(b.whatsapp || '').replace(/\D/g, '').slice(0, 20) || data.site.whatsapp,
    email: String(b.email || data.site.email).trim().slice(0, 120),
    street: String(b.street || '').trim().slice(0, 200),
    address: String(b.address || '').trim().slice(0, 280),
    hours: String(b.hours || `${label}, ${opens} - ${closes}`).trim().slice(0, 120),
    openingHours: {
      label,
      opens,
      closes,
      days: days.length ? days : data.site.openingHours.days
    }
  };
  saveData(data);
  logAudit(req.session.username, 'Genel site ayarları güncellendi', data.site.doctor);
  redirectWithFlash(res, '/admin/ayarlar?tab=genel', 'saved');
});

router.post('/ayarlar/seo', urlencodedAdmin, checkCsrf, (req, res) => {
  const data = getData();
  const b = req.body || {};
  data.site.logoImage = String(b.logoImage || '').trim() ? safeImageUrl(b.logoImage, data.site.logoImage || '') : '';
  data.site.logoOnly = b.logoOnly === '1' || b.logoOnly === 'on';
  data.site.faviconImage = safeImageUrl(b.faviconImage, '/favicon.svg') || '/favicon.svg';
  data.site.heroImage = safeImageUrl(b.heroImage, data.site.heroImage);
  data.site.doctorImage = safeImageUrl(b.doctorImage, data.site.doctorImage);
  data.site.clinicImage = safeImageUrl(b.clinicImage, data.site.clinicImage);
  data.site.blogImage = safeImageUrl(b.blogImage, data.site.blogImage);
  saveData(data);
  logAudit(req.session.username, 'Logo ve görsel ayarları güncellendi', data.site.logoImage || 'Metin logo');
  redirectWithFlash(res, '/admin/ayarlar?tab=seo', 'saved');
});

router.post('/ayarlar/kvkk', urlencodedAdmin, checkCsrf, (req, res) => {
  const data = getData();
  const b = req.body || {};
  if (/^\d{4}-\d{2}-\d{2}$/.test(String(b.legalUpdatedAt || ''))) {
    data.site.legalUpdatedAt = b.legalUpdatedAt;
  }
  data.home.kvkkRetention = String(b.kvkkRetention || '1 yıl').trim().slice(0, 60);
  saveData(data);
  logAudit(req.session.username, 'KVKK ayarları güncellendi', `Sürüm: ${data.site.legalUpdatedAt}`);
  redirectWithFlash(res, '/admin/ayarlar?tab=kvkk', 'saved');
});

router.post('/ayarlar/hesap', urlencodedAdmin, checkCsrf, (req, res) => {
  const b = req.body || {};
  const user = findUserById(req.session.userId);
  if (!user) return redirectWithFlash(res, '/admin/ayarlar?tab=guvenlik', 'err', 'Kullanıcı bulunamadı.');
  if (!verifyPassword(String(b.currentPassword || ''), user)) {
    return redirectWithFlash(res, '/admin/ayarlar?tab=guvenlik', 'err', 'Mevcut şifrenizi yanlış girdiniz.');
  }
  const newPass = String(b.newPassword || '');
  const confirmPass = String(b.confirmPassword || '');
  if (newPass && newPass !== confirmPass) {
    return redirectWithFlash(res, '/admin/ayarlar?tab=guvenlik', 'err', 'Yeni şifreler birbiriyle eşleşmiyor.');
  }
  const result = updateUserPassword(user.id, newPass || null, b.username, b.name);
  if (!result.ok) {
    return redirectWithFlash(res, '/admin/ayarlar?tab=guvenlik', 'err', result.error);
  }
  logAudit(result.user.username, 'Hesap / şifre güncellendi');
  redirectWithFlash(res, '/admin/ayarlar?tab=guvenlik', 'password_updated');
});

router.post('/ayarlar/oturumlari-kapat', urlencodedAdmin, checkCsrf, (req, res) => {
  destroyAllOtherSessions(req.session.tokenHash);
  logAudit(req.session.username, 'Diğer oturumlar kapatıldı');
  redirectWithFlash(res, '/admin/ayarlar?tab=guvenlik', 'sessions_cleared');
});

router.post('/ayarlar/kullanici-ekle', requireAdminRole, urlencodedAdmin, checkCsrf, (req, res) => {
  const r = addUser({
    username: req.body.username,
    name: req.body.name,
    password: req.body.password,
    role: req.body.role
  });
  if (!r.ok) return redirectWithFlash(res, '/admin/ayarlar?tab=guvenlik', 'err', r.error);
  logAudit(req.session.username, 'Yeni kullanıcı eklendi', `${r.user.username} (${r.user.role})`);
  redirectWithFlash(res, '/admin/ayarlar?tab=guvenlik', 'user_added');
});

router.post('/ayarlar/kullanici-sil/:id', requireAdminRole, urlencodedAdmin, checkCsrf, (req, res) => {
  const r = deleteUser(req.params.id, req.session.userId);
  if (!r.ok) return redirectWithFlash(res, '/admin/ayarlar?tab=guvenlik', 'err', r.error);
  logAudit(req.session.username, 'Kullanıcı silindi', r.deletedUsername);
  redirectWithFlash(res, '/admin/ayarlar?tab=guvenlik', 'user_deleted');
});

// Yedekleme & Geri Yükleme
router.get('/backup/export.json', requireAdminRole, (req, res) => {
  const payload = {
    exportedAt: new Date().toISOString(),
    version: 1,
    data: getData(),
    submissions: readSubmissions()
  };
  logAudit(req.session.username, 'Tam JSON yedeği indirildi');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="klinik-yedek-${new Date().toISOString().slice(0, 10)}.json"`);
  res.send(JSON.stringify(payload, null, 2));
});

router.post('/backup/restore', requireAdminRole, async (req, res) => {
  try {
    const { fields, files } = await handleMultipartUpload(req);
    if (!validSessionCsrf(req.session, fields._csrf)) {
      return redirectWithFlash(res, '/admin/ayarlar?tab=yedek', 'csrf');
    }
    if (!files.length) {
      return redirectWithFlash(res, '/admin/ayarlar?tab=yedek', 'err', 'Lütfen bir JSON yedek dosyası seçin.');
    }
    const parsed = JSON.parse(files[0].data.toString('utf8'));
    const nextData = parsed.data && parsed.data.site ? parsed.data : (parsed.site ? parsed : null);
    if (!nextData) {
      return redirectWithFlash(res, '/admin/ayarlar?tab=yedek', 'err', 'Geçersiz yedek dosyası formatı.');
    }
    saveData(normalizeLoadedData(nextData));
    logAudit(req.session.username, 'JSON yedeğinden geri yüklendi', files[0].originalName);
    redirectWithFlash(res, '/admin/ayarlar?tab=yedek', 'restored');
  } catch (err) {
    redirectWithFlash(res, '/admin/ayarlar?tab=yedek', 'err', `Geri yükleme başarısız: ${err.message}`);
  }
});

router.post('/ayarlar/kayitlar-temizle', requireAdminRole, urlencodedAdmin, checkCsrf, (req, res) => {
  clearAudit();
  logAudit(req.session.username, 'Eski işlem kayıtları temizlendi');
  redirectWithFlash(res, '/admin/ayarlar?tab=kayitlar', 'cleared');
});

// Admin 404
router.use((req, res) => {
  res.status(404).render('admin/404', {
    title: 'Sayfa Bulunamadı | Admin Paneli',
    activeNav: ''
  });
});

module.exports = router;
