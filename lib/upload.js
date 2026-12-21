const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { UPLOADS_DIR, slugify } = require('./store');

const MAX_TOTAL_BYTES = 32 * 1024 * 1024; // 32 MB
const MAX_IMAGE_BYTES = 6 * 1024 * 1024;  // 6 MB
const MAX_VIDEO_BYTES = 30 * 1024 * 1024; // 30 MB

const ALLOWED_EXT = new Map([
  ['.jpg', 'image'],
  ['.jpeg', 'image'],
  ['.png', 'image'],
  ['.webp', 'image'],
  ['.gif', 'image'],
  ['.mp4', 'video'],
  ['.webm', 'video']
]);

function checkMagicBytes(buf, ext) {
  if (buf.length < 12) return false;
  if (ext === '.jpg' || ext === '.jpeg') {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (ext === '.png') {
    return buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  }
  if (ext === '.gif') {
    return buf.slice(0, 4).toString('ascii') === 'GIF8';
  }
  if (ext === '.webp') {
    return buf.slice(0, 4).toString('ascii') === 'RIFF' && buf.slice(8, 12).toString('ascii') === 'WEBP';
  }
  if (ext === '.mp4') {
    return buf.slice(4, 8).toString('ascii') === 'ftyp';
  }
  if (ext === '.webm') {
    return buf[0] === 0x1a && buf[1] === 0x45 && buf[2] === 0xdf && buf[3] === 0xa3;
  }
  return false;
}

function readRawBody(req, maxBytes = MAX_TOTAL_BYTES) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let failed = false;
    req.on('data', chunk => {
      if (failed) return;
      size += chunk.length;
      if (size > maxBytes) {
        failed = true;
        reject(new Error('Dosya boyutu izin verilen sınırı aşıyor (en fazla 32 MB).'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (!failed) resolve(Buffer.concat(chunks));
    });
    req.on('error', err => {
      if (!failed) {
        failed = true;
        reject(err);
      }
    });
  });
}

function parseMultipart(buffer, contentType) {
  const match = String(contentType || '').match(/boundary=(?:"([^"]+)"|([^;]+))/i);
  if (!match) throw new Error('Geçersiz yükleme başlığı (boundary bulunamadı).');
  const boundary = `--${(match[1] || match[2]).trim()}`;
  const boundaryBuf = Buffer.from(boundary);

  const fields = {};
  const files = [];

  let start = buffer.indexOf(boundaryBuf);
  while (start !== -1) {
    start += boundaryBuf.length;
    if (buffer[start] === 0x2d && buffer[start + 1] === 0x2d) break; // --
    if (buffer[start] === 0x0d && buffer[start + 1] === 0x0a) start += 2;
    const next = buffer.indexOf(boundaryBuf, start);
    if (next === -1) break;
    let partEnd = next;
    if (buffer[partEnd - 2] === 0x0d && buffer[partEnd - 1] === 0x0a) partEnd -= 2;
    const part = buffer.slice(start, partEnd);

    const headerEnd = part.indexOf('\r\n\r\n');
    if (headerEnd !== -1) {
      const headerStr = part.slice(0, headerEnd).toString('utf8');
      const bodyBuf = part.slice(headerEnd + 4);
      const nameMatch = headerStr.match(/name="([^"]+)"/i);
      const filenameMatch = headerStr.match(/filename="([^"]*)"/i);
      const fieldName = nameMatch ? nameMatch[1] : '';
      if (filenameMatch) {
        if (filenameMatch[1]) {
          files.push({
            fieldName,
            originalName: filenameMatch[1],
            data: bodyBuf
          });
        }
      } else if (fieldName) {
        fields[fieldName] = bodyBuf.toString('utf8');
      }
    }
    start = next;
  }

  return { fields, files };
}

function saveUploadedFile(file) {
  if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  const ext = path.extname(String(file.originalName || '')).toLowerCase();
  const kind = ALLOWED_EXT.get(ext);
  if (!kind) {
    return { ok: false, error: `Desteklenmeyen dosya türü: ${ext || 'bilinmiyor'}. İzin verilenler: JPG, PNG, WebP, GIF, MP4, WebM.` };
  }
  const maxAllowed = kind === 'video' ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
  if (!file.data || file.data.length === 0) {
    return { ok: false, error: 'Boş dosya yüklenemez.' };
  }
  if (file.data.length > maxAllowed) {
    return { ok: false, error: `${kind === 'video' ? 'Video' : 'Görsel'} dosyası çok büyük (en fazla ${kind === 'video' ? '30 MB' : '6 MB'}).` };
  }
  if (!checkMagicBytes(file.data, ext)) {
    return { ok: false, error: 'Dosya içeriği uzantısıyla uyuşmuyor veya geçersiz.' };
  }
  const baseName = slugify(path.basename(file.originalName, ext)).slice(0, 40) || 'dosya';
  const unique = `${Date.now().toString(36)}-${crypto.randomBytes(3).toString('hex')}`;
  const finalName = `${baseName}-${unique}${ext}`;
  const target = path.join(UPLOADS_DIR, finalName);
  fs.writeFileSync(target, file.data);
  return {
    ok: true,
    file: {
      name: finalName,
      url: `/uploads/${finalName}`,
      type: kind,
      size: file.data.length
    }
  };
}

async function handleMultipartUpload(req) {
  const raw = await readRawBody(req);
  return parseMultipart(raw, req.headers['content-type']);
}

module.exports = {
  handleMultipartUpload,
  saveUploadedFile
};
