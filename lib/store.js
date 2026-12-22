const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const seedContent = require('../content');

const STORAGE_DIR = path.join(__dirname, '..', 'storage');
const DATA_FILE = path.join(STORAGE_DIR, 'data.json');
const SUBMISSIONS_FILE = path.join(STORAGE_DIR, 'submissions.jsonl');
const AUDIT_FILE = path.join(STORAGE_DIR, 'audit.json');
const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const IMAGES_DIR = path.join(PUBLIC_DIR, 'images');
const UPLOADS_DIR = path.join(PUBLIC_DIR, 'uploads');

function ensureDirs() {
  for (const dir of [STORAGE_DIR, UPLOADS_DIR]) {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  }
}

function writeJsonAtomic(filePath, data) {
  ensureDirs();
  const tmp = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmp, filePath);
}

function slugify(str) {
  return String(str || '')
    .toLocaleLowerCase('tr-TR')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 90);
}

function extractYoutubeId(input) {
  const raw = String(input || '').trim();
  if (!raw) return '';
  if (/^[a-zA-Z0-9_-]{11}$/.test(raw)) return raw;
  const patterns = [
    /[?&]v=([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
    /youtube-nocookie\.com\/embed\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/
  ];
  for (const p of patterns) {
    const m = raw.match(p);
    if (m) return m[1];
  }
  return '';
}

function safeImageUrl(val, fallback = '') {
  const s = String(val || '').trim();
  if (!s) return fallback;
  if (s.startsWith('/') && !s.startsWith('//') && !s.includes('..')) return s;
  if (/^https?:\/\//i.test(s)) return s;
  return fallback;
}

function buildDefaultHome(site, cv) {
  return {
    heroTitle: 'Estetik ve rekonstrüktif cerrahide bilimsel yaklaşım.',
    heroSubtitle: `${site.specialty} ${cv.fullTitle} ile ${site.city} ${site.district}, ${site.hospital} bünyesinde kişiye özel muayene ve cerrahi planlama.`,
    heroPrimaryText: 'Randevu Al',
    heroPrimaryHref: '/iletisim#randevu',
    heroSecondaryText: 'Uygulamaları Keşfet',
    heroSecondaryHref: '#uygulamalar',
    whyTitle: `Neden ${site.doctor}?`,
    whySubtitle: 'Estetik beklentiyi sağlık, fonksiyon ve bilimsel kanıtla birleştiren cerrahi yaklaşım.',
    whyItems: [
      {
        title: 'Uluslararası Eğitim ve Deneyim',
        text: 'Hacettepe Tıp ve Necmettin Erbakan Üniversitesi uzmanlığının ardından Gent Üniversitesi (Belçika) fellowship programı ve uluslararası klinik deneyim.'
      },
      {
        title: 'Estetik ve Fonksiyon Dengesi',
        text: 'Rinoplastide nefes alma sağlığı, meme ve el cerrahisinde doku fonksiyonu her zaman estetik oranlarla birlikte planlanır.'
      },
      {
        title: 'Akademik ve Güncel Teknikler',
        text: 'SCI indeksli dergilerde yayımlanmış bilimsel çalışmalar, DIEP flep ve mikrocerrahi alanındaki güncel cerrahi yöntemler.'
      },
      {
        title: 'Tam Donanımlı Hastane Altyapısı',
        text: 'İstanbul Küçükçekmece’de Acıbadem Atakent Hastanesi ameliyathane ve klinik imkanlarıyla güvenli tedavi süreci.'
      },
      {
        title: 'Şeffaf ve Kişiye Özel Planlama',
        text: 'İlk muayenede uygulanabilecek seçenekler, alternatifler, iyileşme takvimi ve olası riskler açıkça paylaşılır.'
      }
    ],
    journeyTitle: 'Tedavi yolculuğu',
    journeySubtitle: 'İlk görüşmeden kontrole kadar her adımı birlikte planlarız.',
    journeyNote: 'Her adım muayenede birlikte belirlenir; süre kişiden kişiye değişir.',
    faqTitle: 'Sık sorulan sorular',
    faqSubtitle: `${site.hospital} muayene, ameliyat ve iyileşme süreçleri hakkında merak edilenler.`,
    ctaHeading: 'Muayene için randevu oluşturun.',
    ctaText: 'Beklentilerinizi birlikte değerlendirelim; size uygun seçenekleri ve süreci açıkça konuşalım.',
    kvkkRetention: '1 yıl'
  };
}

function buildSeedData() {
  const site = {
    ...JSON.parse(JSON.stringify(seedContent.site)),
    heroImage: '/images/selcuk-hero.jpg',
    doctorImage: '/images/selcuk-hoca.jpg',
    clinicImage: '/images/clinic.jpg',
    blogImage: '/images/blog.jpg',
    logoImage: '/images/logo.svg',
    logoOnly: true,
    faviconImage: '/favicon.svg'
  };
  const cv = JSON.parse(JSON.stringify(seedContent.cv));
  const categories = JSON.parse(JSON.stringify(seedContent.categories)).map(c => ({
    ...c,
    image: c.image || '/images/clinic.jpg'
  }));
  const posts = JSON.parse(JSON.stringify(seedContent.posts)).map(p => ({
    ...p,
    image: p.image || '/images/blog.jpg',
    published: p.published !== false
  }));
  const videos = JSON.parse(JSON.stringify(seedContent.videos)).map(v => ({
    ...v,
    videoUrl: v.videoUrl || ''
  }));
  const gallery = JSON.parse(JSON.stringify(seedContent.gallery)).map(g => ({
    ...g,
    title: g.title || g.category,
    image: g.image || '/images/clinic.jpg',
    active: g.active !== false
  }));
  const journey = JSON.parse(JSON.stringify(seedContent.journey));
  const faqs = JSON.parse(JSON.stringify(seedContent.faqs));
  const home = buildDefaultHome(site, cv);

  return {
    site,
    home,
    cv,
    categories,
    posts,
    videos,
    gallery,
    journey,
    faqs,
    updatedAt: new Date().toISOString()
  };
}

let cachedData = null;

function normalizeLoadedData(raw) {
  const defaults = buildSeedData();
  const merged = {
    site: { ...defaults.site, ...(raw.site || {}) },
    home: { ...defaults.home, ...(raw.home || {}) },
    cv: {
      ...defaults.cv,
      ...(raw.cv || {}),
      publications: {
        ...defaults.cv.publications,
        ...((raw.cv && raw.cv.publications) || {})
      }
    },
    categories: Array.isArray(raw.categories) ? raw.categories : defaults.categories,
    posts: Array.isArray(raw.posts) ? raw.posts : defaults.posts,
    videos: Array.isArray(raw.videos) ? raw.videos : defaults.videos,
    gallery: Array.isArray(raw.gallery) ? raw.gallery : defaults.gallery,
    journey: Array.isArray(raw.journey) ? raw.journey : defaults.journey,
    faqs: Array.isArray(raw.faqs) ? raw.faqs : defaults.faqs,
    updatedAt: raw.updatedAt || new Date().toISOString()
  };
  if (!merged.site.openingHours) merged.site.openingHours = defaults.site.openingHours;
  if (!merged.site.logoImage) merged.site.logoImage = defaults.site.logoImage;
  if (typeof merged.site.logoOnly !== 'boolean') merged.site.logoOnly = defaults.site.logoOnly;
  if (!Array.isArray(merged.home.whyItems)) merged.home.whyItems = defaults.home.whyItems;
  merged.posts = merged.posts.map(p => ({
    ...p,
    image: p.image || merged.site.blogImage || '/images/blog.jpg',
    published: p.published !== false,
    body: Array.isArray(p.body) ? p.body : [],
    faqs: Array.isArray(p.faqs) ? p.faqs : []
  }));
  merged.posts.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
  merged.categories = merged.categories.map(c => ({
    ...c,
    image: c.image || merged.site.clinicImage || '/images/clinic.jpg',
    procedures: Array.isArray(c.procedures) ? c.procedures : [],
    overview: Array.isArray(c.overview) ? c.overview : [],
    faqs: Array.isArray(c.faqs) ? c.faqs : []
  }));
  merged.gallery = merged.gallery.map((g, idx) => ({
    id: g.id || idx + 1,
    category: g.category || '',
    title: g.title || g.category || '',
    image: g.image || merged.site.clinicImage || '/images/clinic.jpg',
    active: g.active !== false
  }));
  return merged;
}

function getData() {
  ensureDirs();
  if (!cachedData) {
    if (fs.existsSync(DATA_FILE)) {
      try {
        const raw = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
        cachedData = normalizeLoadedData(raw);
      } catch (err) {
        console.error('data.json okunamadı, yedekten yükleniyor:', err);
        cachedData = buildSeedData();
      }
    } else {
      cachedData = buildSeedData();
      writeJsonAtomic(DATA_FILE, cachedData);
    }
  }
  return cachedData;
}

function saveData(nextData) {
  nextData.updatedAt = new Date().toISOString();
  cachedData = normalizeLoadedData(nextData);
  writeJsonAtomic(DATA_FILE, cachedData);
  return cachedData;
}

// ---------------- Randevu / İletişim Talepleri ----------------
const SUBMISSION_STATUSES = [
  { key: 'yeni', label: 'Yeni', color: 'info' },
  { key: 'arandi', label: 'Arandı', color: 'warn' },
  { key: 'randevu_verildi', label: 'Randevu Verildi', color: 'purple' },
  { key: 'tamamlandi', label: 'Tamamlandı', color: 'ok' },
  { key: 'iptal', label: 'İptal', color: 'muted' }
];

function statusInfo(key) {
  return SUBMISSION_STATUSES.find(s => s.key === key) || SUBMISSION_STATUSES[0];
}

function deterministicId(obj, idx) {
  const hash = crypto.createHash('sha1')
    .update(`${obj.kvkkApprovedAt || ''}|${obj.phone || ''}|${obj.name || ''}|${idx}`)
    .digest('hex')
    .slice(0, 10);
  return `req-${hash}`;
}

function readSubmissions() {
  ensureDirs();
  if (!fs.existsSync(SUBMISSIONS_FILE)) return [];
  const raw = fs.readFileSync(SUBMISSIONS_FILE, 'utf8');
  const lines = raw.split(/\r?\n/).filter(l => l.trim());
  const items = [];
  lines.forEach((line, idx) => {
    try {
      const obj = JSON.parse(line);
      items.push({
        id: obj.id || deterministicId(obj, idx),
        name: String(obj.name || ''),
        phone: String(obj.phone || ''),
        email: String(obj.email || ''),
        topic: String(obj.topic || ''),
        message: String(obj.message || ''),
        status: SUBMISSION_STATUSES.some(s => s.key === obj.status) ? obj.status : 'yeni',
        notes: String(obj.notes || ''),
        source: obj.source || 'web',
        kvkkApprovedAt: obj.kvkkApprovedAt || obj.createdAt || '',
        createdAt: obj.createdAt || obj.kvkkApprovedAt || '',
        updatedAt: obj.updatedAt || '',
        kvkkVersion: obj.kvkkVersion || ''
      });
    } catch {
      // bozuk satırı atla
    }
  });
  items.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
  return items;
}

function writeSubmissions(items) {
  ensureDirs();
  const sorted = [...items].sort((a, b) => String(a.createdAt || '').localeCompare(String(b.createdAt || '')));
  const content = sorted.map(it => JSON.stringify(it)).join('\n') + (sorted.length ? '\n' : '');
  const tmp = `${SUBMISSIONS_FILE}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, content, 'utf8');
  fs.renameSync(tmp, SUBMISSIONS_FILE);
}

async function appendSubmission(entry) {
  ensureDirs();
  const now = new Date().toISOString();
  const record = {
    id: entry.id || `req-${crypto.randomBytes(5).toString('hex')}`,
    name: String(entry.name || ''),
    phone: String(entry.phone || ''),
    email: String(entry.email || ''),
    topic: String(entry.topic || ''),
    message: String(entry.message || ''),
    status: SUBMISSION_STATUSES.some(s => s.key === entry.status) ? entry.status : 'yeni',
    notes: String(entry.notes || ''),
    source: entry.source || 'web',
    kvkkApprovedAt: entry.kvkkApprovedAt || now,
    createdAt: entry.createdAt || now,
    updatedAt: entry.updatedAt || '',
    kvkkVersion: entry.kvkkVersion || ''
  };
  await fs.promises.appendFile(SUBMISSIONS_FILE, JSON.stringify(record) + '\n', 'utf8');
  return record;
}

function updateSubmission(id, patch) {
  const items = readSubmissions();
  const idx = items.findIndex(x => x.id === id);
  if (idx === -1) return null;
  const cur = items[idx];
  const next = {
    ...cur,
    ...(patch.status !== undefined && SUBMISSION_STATUSES.some(s => s.key === patch.status) ? { status: patch.status } : {}),
    ...(patch.notes !== undefined ? { notes: String(patch.notes).slice(0, 2000) } : {}),
    ...(patch.name !== undefined ? { name: String(patch.name).trim().slice(0, 100) } : {}),
    ...(patch.phone !== undefined ? { phone: String(patch.phone).trim().slice(0, 30) } : {}),
    ...(patch.email !== undefined ? { email: String(patch.email).trim().slice(0, 120) } : {}),
    ...(patch.topic !== undefined ? { topic: String(patch.topic).trim().slice(0, 100) } : {}),
    ...(patch.message !== undefined ? { message: String(patch.message).trim().slice(0, 2000) } : {}),
    updatedAt: new Date().toISOString()
  };
  items[idx] = next;
  writeSubmissions(items);
  return next;
}

function deleteSubmission(id) {
  const items = readSubmissions();
  const next = items.filter(x => x.id !== id);
  if (next.length === items.length) return false;
  writeSubmissions(next);
  return true;
}

// ---------------- İşlem Kayıtları (Audit Log) ----------------
function readAudit() {
  ensureDirs();
  if (!fs.existsSync(AUDIT_FILE)) return [];
  try {
    const arr = JSON.parse(fs.readFileSync(AUDIT_FILE, 'utf8'));
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function logAudit(user, action, detail = '') {
  const list = readAudit();
  list.unshift({
    id: crypto.randomBytes(4).toString('hex'),
    at: new Date().toISOString(),
    user: user || 'sistem',
    action: String(action || ''),
    detail: String(detail || '').slice(0, 240)
  });
  writeJsonAtomic(AUDIT_FILE, list.slice(0, 120));
}

function clearAudit() {
  writeJsonAtomic(AUDIT_FILE, []);
}

// ---------------- Medya Dosyaları ----------------
const ALLOWED_MEDIA_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg', '.mp4', '.webm']);
const VIDEO_EXT = new Set(['.mp4', '.webm']);

function listMediaFiles() {
  ensureDirs();
  const data = getData();
  const usageMap = new Map();
  const markUse = (url, label) => {
    if (!url || typeof url !== 'string') return;
    if (!usageMap.has(url)) usageMap.set(url, []);
    const arr = usageMap.get(url);
    if (!arr.includes(label)) arr.push(label);
  };
  markUse(data.site.logoImage, 'Site Logosu');
  markUse(data.site.faviconImage, 'Tarayıcı İkonu (Favicon)');
  markUse(data.site.heroImage, 'Hero Görseli');
  markUse(data.site.doctorImage, 'Doktor Fotoğrafı');
  markUse(data.site.clinicImage, 'Varsayılan Klinik Görseli');
  markUse(data.site.blogImage, 'Varsayılan Blog Görseli');
  data.categories.forEach(c => markUse(c.image, `Uygulama: ${c.name}`));
  data.posts.forEach(p => markUse(p.image, `Blog: ${p.title}`));
  data.gallery.forEach(g => markUse(g.image, `Galeri: ${g.title || g.category}`));
  data.videos.forEach(v => markUse(v.videoUrl, `Video: ${v.title}`));

  const out = [];
  const scanDir = (dir, urlPrefix, group, deletable) => {
    if (!fs.existsSync(dir)) return;
    for (const name of fs.readdirSync(dir)) {
      const ext = path.extname(name).toLowerCase();
      if (!ALLOWED_MEDIA_EXT.has(ext)) continue;
      const full = path.join(dir, name);
      const stat = fs.statSync(full);
      if (!stat.isFile()) continue;
      const url = `${urlPrefix}/${name}`;
      out.push({
        name,
        url,
        group,
        type: VIDEO_EXT.has(ext) ? 'video' : 'image',
        size: stat.size,
        mtime: stat.mtime.toISOString(),
        deletable,
        usedBy: usageMap.get(url) || []
      });
    }
  };
  scanDir(UPLOADS_DIR, '/uploads', 'uploads', true);
  scanDir(IMAGES_DIR, '/images', 'images', true);
  out.sort((a, b) => (a.group === b.group ? b.mtime.localeCompare(a.mtime) : a.group === 'uploads' ? -1 : 1));
  return out;
}

function deleteMediaFile(filename, group = 'uploads') {
  const safe = path.basename(String(filename || ''));
  if (!safe || safe !== filename || safe.includes('..')) return { ok: false, error: 'Geçersiz dosya adı.' };
  const ext = path.extname(safe).toLowerCase();
  if (!ALLOWED_MEDIA_EXT.has(ext)) return { ok: false, error: 'Bu dosya türü silinemez.' };
  const targetDir = group === 'images' ? IMAGES_DIR : (group === 'uploads' ? UPLOADS_DIR : null);
  if (!targetDir) return { ok: false, error: 'Geçersiz klasör bilgisi.' };
  const target = path.join(targetDir, safe);
  if (!target.startsWith(targetDir + path.sep) || !fs.existsSync(target)) {
    return { ok: false, error: 'Dosya bulunamadı.' };
  }
  const stat = fs.statSync(target);
  if (!stat.isFile()) return { ok: false, error: 'Geçersiz dosya.' };
  fs.unlinkSync(target);
  return { ok: true, group, name: safe };
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

module.exports = {
  STORAGE_DIR,
  DATA_FILE,
  UPLOADS_DIR,
  SUBMISSION_STATUSES,
  statusInfo,
  slugify,
  extractYoutubeId,
  safeImageUrl,
  getData,
  saveData,
  buildSeedData,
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
};
