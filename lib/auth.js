const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const STORAGE_DIR = path.join(__dirname, '..', 'storage');
const ADMIN_FILE = path.join(STORAGE_DIR, 'admin.json');
const SESSIONS_FILE = path.join(STORAGE_DIR, 'sessions.json');
const COOKIE_NAME = 'clinic_admin_sid';
const SESSION_TTL = 12 * 3600 * 1000; // 12 saat

function ensureDir() {
  if (!fs.existsSync(STORAGE_DIR)) fs.mkdirSync(STORAGE_DIR, { recursive: true });
}

function writeJsonAtomic(filePath, data) {
  ensureDir();
  const tmp = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmp, filePath);
}

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return { salt, hash };
}

function verifyPassword(password, user) {
  if (!user || !user.salt || !user.hash) return false;
  const derived = crypto.scryptSync(String(password), user.salt, 64);
  const stored = Buffer.from(user.hash, 'hex');
  return derived.length === stored.length && crypto.timingSafeEqual(derived, stored);
}

function readAdminStore() {
  ensureDir();
  if (!fs.existsSync(ADMIN_FILE)) {
    const defaultUser = process.env.ADMIN_USER || 'admin';
    const defaultPass = process.env.ADMIN_PASS || 'Klinik2026!';
    const { salt, hash } = hashPassword(defaultPass);
    const initial = {
      users: [{
        id: 'u-1',
        username: defaultUser,
        name: 'Klinik Yöneticisi',
        role: 'admin',
        salt,
        hash,
        createdAt: new Date().toISOString(),
        lastLoginAt: ''
      }],
      isDefaultPassword: !process.env.ADMIN_PASS
    };
    writeJsonAtomic(ADMIN_FILE, initial);
    console.log(`[Admin] İlk yönetici hesabı oluşturuldu -> kullanıcı: "${defaultUser}" / şifre: "${defaultPass}" (Lütfen panelden değiştirin)`);
    return initial;
  }
  try {
    return JSON.parse(fs.readFileSync(ADMIN_FILE, 'utf8'));
  } catch {
    return { users: [], isDefaultPassword: false };
  }
}

function saveAdminStore(store) {
  writeJsonAtomic(ADMIN_FILE, store);
}

function listUsersPublic() {
  const store = readAdminStore();
  return store.users.map(u => ({
    id: u.id,
    username: u.username,
    name: u.name || u.username,
    role: u.role || 'admin',
    createdAt: u.createdAt || '',
    lastLoginAt: u.lastLoginAt || ''
  }));
}

function findUser(username) {
  const store = readAdminStore();
  const norm = String(username || '').trim().toLowerCase();
  return store.users.find(u => u.username.toLowerCase() === norm) || null;
}

function findUserById(id) {
  const store = readAdminStore();
  return store.users.find(u => u.id === id) || null;
}

function markUserLogin(userId) {
  const store = readAdminStore();
  const u = store.users.find(x => x.id === userId);
  if (u) {
    u.lastLoginAt = new Date().toISOString();
    saveAdminStore(store);
  }
}

function addUser({ username, name, password, role }) {
  const store = readAdminStore();
  const cleanUser = String(username || '').trim().toLowerCase();
  if (!/^[a-z0-9._-]{3,32}$/.test(cleanUser)) {
    return { ok: false, error: 'Kullanıcı adı 3-32 karakter olmalı (küçük harf, rakam, nokta, tire, alt çizgi).' };
  }
  if (store.users.some(u => u.username.toLowerCase() === cleanUser)) {
    return { ok: false, error: 'Bu kullanıcı adı zaten kullanımda.' };
  }
  if (String(password || '').length < 8) {
    return { ok: false, error: 'Şifre en az 8 karakter olmalıdır.' };
  }
  const { salt, hash } = hashPassword(password);
  const newUser = {
    id: `u-${crypto.randomBytes(4).toString('hex')}`,
    username: cleanUser,
    name: String(name || cleanUser).trim().slice(0, 60),
    role: role === 'editor' ? 'editor' : 'admin',
    salt,
    hash,
    createdAt: new Date().toISOString(),
    lastLoginAt: ''
  };
  store.users.push(newUser);
  saveAdminStore(store);
  return { ok: true, user: { id: newUser.id, username: newUser.username, name: newUser.name, role: newUser.role } };
}

function updateUserPassword(userId, newPassword, newUsername, newName) {
  const store = readAdminStore();
  const u = store.users.find(x => x.id === userId);
  if (!u) return { ok: false, error: 'Kullanıcı bulunamadı.' };
  if (newUsername !== undefined && newUsername !== '') {
    const clean = String(newUsername).trim().toLowerCase();
    if (!/^[a-z0-9._-]{3,32}$/.test(clean)) {
      return { ok: false, error: 'Kullanıcı adı geçersiz (3-32 karakter: a-z, 0-9, ., _, -).' };
    }
    if (store.users.some(x => x.id !== userId && x.username.toLowerCase() === clean)) {
      return { ok: false, error: 'Bu kullanıcı adı zaten kullanılıyor.' };
    }
    u.username = clean;
  }
  if (newName !== undefined && newName !== '') {
    u.name = String(newName).trim().slice(0, 60);
  }
  if (newPassword) {
    if (String(newPassword).length < 8) {
      return { ok: false, error: 'Yeni şifre en az 8 karakter olmalıdır.' };
    }
    const { salt, hash } = hashPassword(newPassword);
    u.salt = salt;
    u.hash = hash;
    store.isDefaultPassword = false;
  }
  saveAdminStore(store);
  return { ok: true, user: u };
}

function deleteUser(userId, actingUserId) {
  if (userId === actingUserId) {
    return { ok: false, error: 'Kendi aktif hesabınızı silemezsiniz.' };
  }
  const store = readAdminStore();
  const target = store.users.find(u => u.id === userId);
  if (!target) return { ok: false, error: 'Kullanıcı bulunamadı.' };
  if (store.users.length <= 1) {
    return { ok: false, error: 'Sistemde en az bir yönetici hesabı kalmalıdır.' };
  }
  store.users = store.users.filter(u => u.id !== userId);
  saveAdminStore(store);
  destroySessionsForUser(userId);
  return { ok: true, deletedUsername: target.username };
}

// ---------------- Oturumlar (Persistent) ----------------
function hashToken(token) {
  return crypto.createHash('sha256').update(String(token)).digest('hex');
}

function readSessions() {
  ensureDir();
  if (!fs.existsSync(SESSIONS_FILE)) return {};
  try {
    const raw = JSON.parse(fs.readFileSync(SESSIONS_FILE, 'utf8'));
    return raw && typeof raw === 'object' ? raw : {};
  } catch {
    return {};
  }
}

function saveSessions(sessions) {
  const now = Date.now();
  const clean = {};
  for (const [k, v] of Object.entries(sessions)) {
    if (v && v.expiresAt > now) clean[k] = v;
  }
  writeJsonAtomic(SESSIONS_FILE, clean);
}

function createSession(user) {
  const token = crypto.randomBytes(32).toString('base64url');
  const csrf = crypto.randomBytes(24).toString('base64url');
  const sessions = readSessions();
  sessions[hashToken(token)] = {
    userId: user.id,
    username: user.username,
    name: user.name || user.username,
    role: user.role || 'admin',
    csrf,
    createdAt: Date.now(),
    expiresAt: Date.now() + SESSION_TTL
  };
  saveSessions(sessions);
  return { token, csrf };
}

function getSessionFromReq(req) {
  const cookies = parseCookies(req.headers.cookie || '');
  const token = cookies[COOKIE_NAME];
  if (!token) return null;
  const sessions = readSessions();
  const key = hashToken(token);
  const sess = sessions[key];
  if (!sess || sess.expiresAt < Date.now()) return null;
  const user = findUserById(sess.userId);
  if (!user) return null;
  return {
    tokenHash: key,
    userId: user.id,
    username: user.username,
    name: user.name || user.username,
    role: user.role || 'admin',
    csrf: sess.csrf,
    createdAt: sess.createdAt,
    expiresAt: sess.expiresAt
  };
}

function destroySession(req) {
  const cookies = parseCookies(req.headers.cookie || '');
  const token = cookies[COOKIE_NAME];
  if (!token) return;
  const sessions = readSessions();
  delete sessions[hashToken(token)];
  saveSessions(sessions);
}

function destroySessionsForUser(userId, exceptTokenHash = null) {
  const sessions = readSessions();
  for (const [k, v] of Object.entries(sessions)) {
    if (v.userId === userId && k !== exceptTokenHash) {
      delete sessions[k];
    }
  }
  saveSessions(sessions);
}

function destroyAllOtherSessions(exceptTokenHash) {
  const sessions = readSessions();
  for (const k of Object.keys(sessions)) {
    if (k !== exceptTokenHash) delete sessions[k];
  }
  saveSessions(sessions);
}

function countActiveSessions() {
  const sessions = readSessions();
  const now = Date.now();
  return Object.values(sessions).filter(v => v && v.expiresAt > now).length;
}

function parseCookies(header) {
  const out = {};
  String(header || '').split(';').forEach(pair => {
    const idx = pair.indexOf('=');
    if (idx === -1) return;
    const k = pair.slice(0, idx).trim();
    const v = pair.slice(idx + 1).trim();
    if (k) out[k] = decodeURIComponent(v);
  });
  return out;
}

function setSessionCookie(res, token, prod) {
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/admin',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${Math.floor(SESSION_TTL / 1000)}`
  ];
  if (prod) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

function clearSessionCookie(res) {
  res.setHeader('Set-Cookie', `${COOKIE_NAME}=; Path=/admin; HttpOnly; SameSite=Lax; Max-Age=0`);
}

function validSessionCsrf(session, token) {
  if (!session || typeof token !== 'string' || !token) return false;
  const a = Buffer.from(session.csrf);
  const b = Buffer.from(token);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// ---------------- Giriş Hız Sınırı (Brute-force koruması) ----------------
const loginAttempts = new Map();
const LOGIN_WINDOW = 15 * 60 * 1000;
const LOGIN_MAX = 10;

function checkLoginLimit(ip) {
  const now = Date.now();
  const list = (loginAttempts.get(ip) || []).filter(ts => now - ts < LOGIN_WINDOW);
  loginAttempts.set(ip, list);
  return list.length < LOGIN_MAX;
}

function recordLoginFailure(ip) {
  const now = Date.now();
  const list = (loginAttempts.get(ip) || []).filter(ts => now - ts < LOGIN_WINDOW);
  list.push(now);
  loginAttempts.set(ip, list);
}

function clearLoginFailures(ip) {
  loginAttempts.delete(ip);
}

function isUsingDefaultPassword() {
  const store = readAdminStore();
  return Boolean(store.isDefaultPassword);
}

module.exports = {
  readAdminStore,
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
};
