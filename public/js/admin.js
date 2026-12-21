(function () {
  'use strict';

  const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';

  // ---------- Yardımcılar ----------
  function slugifyTR(str) {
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

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (k === 'class') node.className = v;
        else if (k === 'text') node.textContent = v;
        else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
        else if (v !== undefined && v !== null && v !== false) node.setAttribute(k, v === true ? '' : v);
      }
    }
    if (Array.isArray(children)) {
      children.forEach(c => {
        if (c) node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
      });
    }
    return node;
  }

  function showToast(text, type) {
    const container = document.getElementById('adm-toast-area');
    if (!container) return;
    const box = el('div', { class: `alert alert--${type === 'err' ? 'err' : 'ok'}`, role: 'status' }, [
      el('span', { text }),
      el('button', { type: 'button', class: 'alert__close', text: '×', 'aria-label': 'Kapat', onclick: () => box.remove() })
    ]);
    container.prepend(box);
    if (type !== 'err') {
      setTimeout(() => box.remove(), 4500);
    }
  }

  // ---------- Mobil Sidebar ----------
  const sidebar = document.getElementById('adm-sidebar');
  const backdrop = document.getElementById('adm-backdrop');
  const menuBtn = document.getElementById('adm-menu-btn');
  function closeMenu() {
    sidebar?.classList.remove('is-open');
    backdrop?.classList.remove('is-open');
  }
  menuBtn?.addEventListener('click', () => {
    sidebar?.classList.toggle('is-open');
    backdrop?.classList.toggle('is-open');
  });
  backdrop?.addEventListener('click', closeMenu);

  // ---------- Alert kapatma ----------
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-close-alert]');
    if (btn) btn.closest('.alert')?.remove();
  });

  // ---------- Şifre göster / gizle ----------
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-pass-toggle]');
    if (!btn) return;
    const input = btn.parentElement?.querySelector('input');
    if (!input) return;
    const isPass = input.type === 'password';
    input.type = isPass ? 'text' : 'password';
    btn.textContent = isPass ? 'Gizle' : 'Göster';
  });

  // ---------- Silme onayı ----------
  document.addEventListener('submit', e => {
    const form = e.target;
    const msg = form.getAttribute('data-confirm');
    if (msg && !window.confirm(msg)) {
      e.preventDefault();
    }
  });

  // ---------- Modal Aç/Kapat ----------
  document.addEventListener('click', e => {
    const openBtn = e.target.closest('[data-modal-open]');
    if (openBtn) {
      const target = document.getElementById(openBtn.getAttribute('data-modal-open'));
      if (target) target.hidden = false;
      return;
    }
    const closeBtn = e.target.closest('[data-modal-close]');
    if (closeBtn) {
      closeBtn.closest('.modal')?.setAttribute('hidden', '');
      return;
    }
    if (e.target.classList && e.target.classList.contains('modal')) {
      e.target.hidden = true;
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal:not([hidden])').forEach(m => { m.hidden = true; });
    }
  });

  // ---------- Otomatik Slug ----------
  document.querySelectorAll('[data-slug-source]').forEach(src => {
    const targetId = src.getAttribute('data-slug-source');
    const dst = document.getElementById(targetId);
    if (!dst) return;
    let manual = Boolean(dst.value.trim());
    dst.addEventListener('input', () => { manual = true; });
    src.addEventListener('input', () => {
      if (!manual) dst.value = slugifyTR(src.value);
    });
  });

  // ---------- Kategori Seçimi + Özel Kategori ----------
  const catSelect = document.getElementById('blog-cat-select');
  const catCustom = document.getElementById('blog-cat-custom');
  if (catSelect && catCustom) {
    catCustom.addEventListener('input', () => {
      if (catCustom.value.trim()) catSelect.value = '';
    });
    catSelect.addEventListener('change', () => {
      if (catSelect.value) catCustom.value = '';
    });
  }

  // ---------- YouTube ID Canlı Çıkarma ----------
  document.querySelectorAll('[data-yt-input]').forEach(inp => {
    const outId = inp.getAttribute('data-yt-input');
    const hint = document.getElementById(outId);
    function update() {
      if (!hint) return;
      const val = inp.value.trim();
      if (!val) { hint.textContent = 'Boş bırakılırsa video yer tutucu veya doğrudan dosya gösterilir.'; return; }
      const id = extractYoutubeId(val);
      hint.textContent = id ? `Algılanan YouTube ID: ${id}` : 'Geçerli bir YouTube linki veya 11 haneli video ID girin.';
    }
    inp.addEventListener('input', update);
    update();
  });

  // ---------- Kopyalama Butonu ----------
  document.addEventListener('click', async e => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const text = btn.getAttribute('data-copy');
    try {
      await navigator.clipboard.writeText(text);
      const orig = btn.textContent;
      btn.textContent = 'Kopyalandı';
      setTimeout(() => { btn.textContent = orig; }, 1600);
    } catch {
      window.prompt('Bağlantıyı kopyalayın:', text);
    }
  });

  // ---------- Medya Seçici Modal + Direkt Yükleme ----------
  const pickerModal = document.getElementById('media-picker-modal');
  const pickerGrid = document.getElementById('media-picker-grid');
  let activePickerInput = null;
  let activePickerPreview = null;

  function updatePreview(container, url, kind) {
    if (!container) return;
    container.innerHTML = '';
    if (!url) {
      container.appendChild(el('span', { text: 'Önizleme yok' }));
      return;
    }
    if (kind === 'video') {
      const v = el('video', { src: url, controls: true, preload: 'metadata' });
      container.appendChild(v);
    } else {
      const img = el('img', { src: url, alt: '' });
      container.appendChild(img);
    }
  }

  async function openMediaPicker(input, previewEl, kind) {
    if (!pickerModal || !pickerGrid) return;
    activePickerInput = input;
    activePickerPreview = previewEl;
    pickerGrid.innerHTML = '<p class="muted">Yükleniyor...</p>';
    pickerModal.hidden = false;
    try {
      const res = await fetch(`/admin/api/media?type=${encodeURIComponent(kind || 'image')}`);
      const json = await res.json();
      pickerGrid.innerHTML = '';
      if (!json.ok || !json.files.length) {
        pickerGrid.appendChild(el('p', { class: 'muted', text: 'Uygun medya dosyası bulunamadı. Yeni dosya yükleyebilirsiniz.' }));
        return;
      }
      json.files.forEach(file => {
        const item = el('button', {
          type: 'button',
          class: 'modal-picker-item',
          onclick: () => {
            activePickerInput.value = file.url;
            updatePreview(activePickerPreview, file.url, kind);
            pickerModal.hidden = true;
          }
        }, [
          kind === 'video'
            ? el('video', { src: file.url, preload: 'metadata' })
            : el('img', { src: file.url, alt: file.name }),
          el('span', { text: file.name })
        ]);
        pickerGrid.appendChild(item);
      });
    } catch {
      pickerGrid.innerHTML = '<p class="muted">Medya listesi alınamadı.</p>';
    }
  }

  document.querySelectorAll('[data-picker]').forEach(wrap => {
    const kind = wrap.getAttribute('data-picker') || 'image';
    const input = wrap.querySelector('[data-picker-input]');
    const preview = wrap.querySelector('[data-picker-preview]');
    const openBtn = wrap.querySelector('[data-picker-open]');
    const uploadInput = wrap.querySelector('[data-picker-file]');
    const uploadBtn = wrap.querySelector('[data-picker-upload]');
    const clearBtn = wrap.querySelector('[data-picker-clear]');

    if (!input) return;
    input.addEventListener('input', () => updatePreview(preview, input.value.trim(), kind));
    openBtn?.addEventListener('click', () => openMediaPicker(input, preview, kind));
    uploadBtn?.addEventListener('click', () => uploadInput?.click());
    clearBtn?.addEventListener('click', () => {
      input.value = '';
      updatePreview(preview, '', kind);
    });
    uploadInput?.addEventListener('change', async () => {
      const file = uploadInput.files?.[0];
      if (!file) return;
      const fd = new FormData();
      fd.append('_csrf', csrfToken);
      fd.append('file', file);
      uploadBtn.disabled = true;
      const oldText = uploadBtn.textContent;
      uploadBtn.textContent = 'Yükleniyor...';
      try {
        const res = await fetch('/admin/api/upload', {
          method: 'POST',
          headers: { 'X-CSRF-Token': csrfToken },
          body: fd
        });
        const json = await res.json();
        if (json.ok && json.files?.[0]) {
          input.value = json.files[0].url;
          updatePreview(preview, json.files[0].url, kind);
          showToast(`"${json.files[0].name}" başarıyla yüklendi.`, 'ok');
        } else {
          showToast(json.error || 'Yükleme başarısız oldu.', 'err');
        }
      } catch {
        showToast('Sunucu ile bağlantı kurulamadı.', 'err');
      } finally {
        uploadBtn.disabled = false;
        uploadBtn.textContent = oldText;
        uploadInput.value = '';
      }
    });
  });

  // ---------- Blog Blok Editörü ----------
  function initBlockEditor(root) {
    const hiddenId = root.getAttribute('data-target');
    const hidden = document.getElementById(hiddenId);
    const listEl = root.querySelector('[data-editor-list]');
    if (!hidden || !listEl) return;

    let blocks = [];
    try {
      const parsed = JSON.parse(hidden.value || '[]');
      blocks = Array.isArray(parsed) ? parsed.map(b => {
        if (typeof b === 'string') return { type: 'p', text: b };
        if (b && b.h !== undefined) return { type: 'h', text: String(b.h || '') };
        if (b && b.ul !== undefined) return { type: 'ul', items: Array.isArray(b.ul) ? b.ul.map(String) : [] };
        return { type: 'p', text: String((b && b.p) || b?.text || '') };
      }) : [];
    } catch {
      blocks = [];
    }

    function sync() {
      hidden.value = JSON.stringify(blocks);
    }

    function render() {
      listEl.innerHTML = '';
      if (!blocks.length) {
        listEl.appendChild(el('p', { class: 'muted', text: 'Henüz içerik bloğu yok. Aşağıdaki butonlardan paragraf, alt başlık veya liste ekleyin.' }));
      }
      blocks.forEach((blk, idx) => {
        const label = blk.type === 'h' ? 'Alt Başlık (H2)' : (blk.type === 'ul' ? 'Madde Listesi (UL)' : 'Paragraf');
        const head = el('div', { class: 'editor-item__head' }, [
          el('span', { class: 'editor-item__kind', text: `${idx + 1}. ${label}` }),
          el('div', { class: 'editor-item__controls' }, [
            el('button', {
              type: 'button', class: 'btn btn-ghost btn-xs', text: '↑', title: 'Yukarı taşı', disabled: idx === 0,
              onclick: () => { if (idx > 0) { [blocks[idx - 1], blocks[idx]] = [blocks[idx], blocks[idx - 1]]; render(); sync(); } }
            }),
            el('button', {
              type: 'button', class: 'btn btn-ghost btn-xs', text: '↓', title: 'Aşağı taşı', disabled: idx === blocks.length - 1,
              onclick: () => { if (idx < blocks.length - 1) { [blocks[idx + 1], blocks[idx]] = [blocks[idx], blocks[idx + 1]]; render(); sync(); } }
            }),
            el('button', {
              type: 'button', class: 'btn btn-danger btn-xs', text: 'Sil',
              onclick: () => { blocks.splice(idx, 1); render(); sync(); }
            })
          ])
        ]);

        let control;
        if (blk.type === 'h') {
          control = el('input', {
            type: 'text', class: 'input', placeholder: 'Alt başlık metni...', value: blk.text || ''
          });
          control.addEventListener('input', () => { blk.text = control.value; sync(); });
        } else if (blk.type === 'ul') {
          control = el('textarea', {
            class: 'textarea', rows: '4', placeholder: 'Her satıra bir madde yazın...'
          });
          control.value = (blk.items || []).join('\n');
          control.addEventListener('input', () => {
            blk.items = control.value.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
            sync();
          });
        } else {
          control = el('textarea', {
            class: 'textarea', rows: '3', placeholder: 'Paragraf metni...'
          });
          control.value = blk.text || '';
          control.addEventListener('input', () => { blk.text = control.value; sync(); });
        }
        listEl.appendChild(el('div', { class: 'editor-item' }, [head, control]));
      });
    }

    root.querySelectorAll('[data-add-block]').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.getAttribute('data-add-block');
        if (type === 'ul') blocks.push({ type: 'ul', items: [] });
        else blocks.push({ type, text: '' });
        render();
        sync();
      });
    });

    const form = root.closest('form');
    form?.addEventListener('submit', sync);
    render();
    sync();
  }
  document.querySelectorAll('[data-block-editor]').forEach(initBlockEditor);

  // ---------- Genel Dinamik Liste Editörleri ----------
  function initRepeater(root, config) {
    const hiddenId = root.getAttribute('data-target');
    const hidden = document.getElementById(hiddenId);
    const listEl = root.querySelector('[data-editor-list]');
    const addBtn = root.querySelector('[data-add-item]');
    if (!hidden || !listEl) return;

    let items = [];
    try {
      const parsed = JSON.parse(hidden.value || '[]');
      items = Array.isArray(parsed) ? parsed : [];
    } catch {
      items = [];
    }

    function sync() {
      hidden.value = JSON.stringify(items);
    }

    function render() {
      listEl.innerHTML = '';
      if (!items.length) {
        listEl.appendChild(el('p', { class: 'muted', text: config.emptyText }));
      }
      items.forEach((item, idx) => {
        const head = el('div', { class: 'editor-item__head' }, [
          el('span', { class: 'editor-item__kind', text: `${config.itemLabel} #${idx + 1}` }),
          el('div', { class: 'editor-item__controls' }, [
            el('button', {
              type: 'button', class: 'btn btn-ghost btn-xs', text: '↑', disabled: idx === 0,
              onclick: () => { if (idx > 0) { [items[idx - 1], items[idx]] = [items[idx], items[idx - 1]]; render(); sync(); } }
            }),
            el('button', {
              type: 'button', class: 'btn btn-ghost btn-xs', text: '↓', disabled: idx === items.length - 1,
              onclick: () => { if (idx < items.length - 1) { [items[idx + 1], items[idx]] = [items[idx], items[idx + 1]]; render(); sync(); } }
            }),
            el('button', {
              type: 'button', class: 'btn btn-danger btn-xs', text: 'Sil',
              onclick: () => { items.splice(idx, 1); render(); sync(); }
            })
          ])
        ]);

        const body = config.buildFields(item, idx, v => { items[idx] = v; sync(); }, sync);
        listEl.appendChild(el('div', { class: 'editor-item' }, [head, ...body]));
      });
    }

    addBtn?.addEventListener('click', () => {
      items.push(config.createEmpty());
      render();
      sync();
    });

    root.closest('form')?.addEventListener('submit', sync);
    render();
    sync();
  }

  // SSS (FAQ)
  document.querySelectorAll('[data-faq-editor]').forEach(root => {
    initRepeater(root, {
      itemLabel: 'Soru',
      emptyText: 'Henüz sık sorulan soru eklenmedi.',
      createEmpty: () => ({ q: '', a: '' }),
      buildFields: (item, _idx, _set, sync) => {
        const q = el('input', { type: 'text', class: 'input', placeholder: 'Soru...', value: item.q || '' });
        const a = el('textarea', { class: 'textarea', rows: '2', placeholder: 'Cevap...' });
        a.value = item.a || '';
        q.addEventListener('input', () => { item.q = q.value; sync(); });
        a.addEventListener('input', () => { item.a = a.value; sync(); });
        return [q, a];
      }
    });
  });

  // Başlık + Açıklama (Why Items)
  document.querySelectorAll('[data-pair-editor]').forEach(root => {
    initRepeater(root, {
      itemLabel: 'Madde',
      emptyText: 'Henüz madde eklenmedi.',
      createEmpty: () => ({ title: '', text: '' }),
      buildFields: (item, _idx, _set, sync) => {
        const t = el('input', { type: 'text', class: 'input', placeholder: 'Başlık...', value: item.title || '' });
        const d = el('textarea', { class: 'textarea', rows: '2', placeholder: 'Açıklama...' });
        d.value = item.text || '';
        t.addEventListener('input', () => { item.title = t.value; sync(); });
        d.addEventListener('input', () => { item.text = d.value; sync(); });
        return [t, d];
      }
    });
  });

  // Tedavi Yolculuğu (tag, title, text)
  document.querySelectorAll('[data-journey-editor]').forEach(root => {
    initRepeater(root, {
      itemLabel: 'Adım',
      emptyText: 'Henüz adım eklenmedi.',
      createEmpty: () => ({ tag: '', title: '', text: '' }),
      buildFields: (item, _idx, _set, sync) => {
        const tag = el('input', { type: 'text', class: 'input', placeholder: 'Etiket (ör. Muayene)', value: item.tag || '' });
        const title = el('input', { type: 'text', class: 'input', placeholder: 'Başlık', value: item.title || '' });
        const text = el('textarea', { class: 'textarea', rows: '2', placeholder: 'Açıklama...' });
        text.value = item.text || '';
        tag.addEventListener('input', () => { item.tag = tag.value; sync(); });
        title.addEventListener('input', () => { item.title = title.value; sync(); });
        text.addEventListener('input', () => { item.text = text.value; sync(); });
        const row = el('div', { class: 'form-row-2' }, [tag, title]);
        return [row, text];
      }
    });
  });

  // Paragraf Listesi (overview / bio)
  document.querySelectorAll('[data-textlist-editor]').forEach(root => {
    initRepeater(root, {
      itemLabel: 'Paragraf',
      emptyText: 'Henüz paragraf eklenmedi.',
      createEmpty: () => '',
      buildFields: (item, idx, set) => {
        const ta = el('textarea', { class: 'textarea', rows: '3', placeholder: 'Paragraf metni...' });
        ta.value = typeof item === 'string' ? item : '';
        ta.addEventListener('input', () => set(ta.value));
        return [ta];
      }
    });
  });

  // Eğitim (period, title, detail)
  document.querySelectorAll('[data-edu-editor]').forEach(root => {
    initRepeater(root, {
      itemLabel: 'Eğitim',
      emptyText: 'Henüz eğitim kaydı yok.',
      createEmpty: () => ({ period: '', title: '', detail: '' }),
      buildFields: (item, _idx, _set, sync) => {
        const period = el('input', { type: 'text', class: 'input', placeholder: 'Dönem (ör. 2017 – 2022)', value: item.period || '' });
        const title = el('input', { type: 'text', class: 'input', placeholder: 'Kurum / Üniversite', value: item.title || '' });
        const detail = el('input', { type: 'text', class: 'input', placeholder: 'Bölüm / Derece detayı', value: item.detail || '' });
        period.addEventListener('input', () => { item.period = period.value; sync(); });
        title.addEventListener('input', () => { item.title = title.value; sync(); });
        detail.addEventListener('input', () => { item.detail = detail.value; sync(); });
        return [el('div', { class: 'form-row-2' }, [period, title]), detail];
      }
    });
  });

  // Kariyer (period, place)
  document.querySelectorAll('[data-career-editor]').forEach(root => {
    initRepeater(root, {
      itemLabel: 'Kurum',
      emptyText: 'Henüz kurum kaydı yok.',
      createEmpty: () => ({ period: '', place: '' }),
      buildFields: (item, _idx, _set, sync) => {
        const period = el('input', { type: 'text', class: 'input', placeholder: 'Dönem (ör. 2024 – günümüz)', value: item.period || '' });
        const place = el('input', { type: 'text', class: 'input', placeholder: 'Kurum / Hastane adı', value: item.place || '' });
        period.addEventListener('input', () => { item.period = period.value; sync(); });
        place.addEventListener('input', () => { item.place = place.value; sync(); });
        return [el('div', { class: 'form-row-2' }, [period, place])];
      }
    });
  });

  // ---------- Sürükle-Bırak Medya Yükleme Alanı ----------
  document.querySelectorAll('[data-dropzone]').forEach(zone => {
    const input = zone.querySelector('input[type="file"]');
    const label = zone.querySelector('[data-dropzone-label]');
    if (!input) return;
    zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('is-drag'); });
    zone.addEventListener('dragleave', () => zone.classList.remove('is-drag'));
    zone.addEventListener('drop', e => {
      e.preventDefault();
      zone.classList.remove('is-drag');
      if (e.dataTransfer?.files?.length) {
        input.files = e.dataTransfer.files;
        if (label) label.textContent = `${input.files.length} dosya seçildi — Yüklemek için butona basın.`;
      }
    });
    input.addEventListener('change', () => {
      if (label && input.files?.length) {
        label.textContent = `${input.files.length} dosya seçildi: ${Array.from(input.files).map(f => f.name).join(', ')}`;
      }
    });
  });
})();
