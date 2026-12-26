(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('.header');
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');

  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    header.classList.toggle('scrolled', y > 8);
    if (nav.classList.contains('open')) {
      header.classList.remove('header--hidden');
    } else if (y > 120 && y > lastY + 4) {
      header.classList.add('header--hidden');
    } else if (y < lastY - 4) {
      header.classList.remove('header--hidden');
    }
    lastY = y;
  };
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  // Mobil menü: odak tuzağı, ilk öğeye odak, kapanınca odağı geri verme
  let navOpen = false;
  let lastFocused = null;
  const navFocusables = () => [...nav.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )].filter(el => el.offsetParent !== null);

  const openNav = () => {
    if (navOpen) return;
    navOpen = true;
    lastFocused = document.activeElement;
    nav.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Menüyü kapat');
    document.body.classList.add('nav-open');
    header.classList.remove('header--hidden');
    const first = navFocusables()[0];
    if (first) requestAnimationFrame(() => first.focus());
  };

  const closeNav = ({ returnFocus = true } = {}) => {
    if (!navOpen) return;
    navOpen = false;
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Menüyü aç');
    document.body.classList.remove('nav-open');
    if (returnFocus) {
      const target = lastFocused && document.contains(lastFocused) ? lastFocused : burger;
      target.focus();
    }
  };

  // Aktif sayfa vurgusu
  const path = location.pathname.replace(/\/+$/, '') || '/';
  nav.querySelectorAll('a:not(.btn)').forEach(a => {
    const href = (a.getAttribute('href') || '').replace(/\/+$/, '') || '/';
    if (href === path || (href !== '/' && path.startsWith(href))) {
      a.classList.add('is-active');
      a.setAttribute('aria-current', 'page');
    }
  });

  burger.addEventListener('click', () => {
    if (navOpen) closeNav(); else openNav();
  });
  nav.addEventListener('click', e => {
    if (e.target.closest('a')) closeNav({ returnFocus: false });
  });
  document.addEventListener('keydown', e => {
    if (!navOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeNav();
      return;
    }
    if (e.key !== 'Tab') return;
    const items = navFocusables();
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
  document.addEventListener('click', e => {
    if (navOpen && !e.target.closest('.header')) closeNav();
  });
  matchMedia('(min-width: 901px)').addEventListener('change', e => {
    if (e.matches && navOpen) closeNav({ returnFocus: false });
  });

  document.querySelectorAll('.stagger').forEach(g =>
    [...g.children].forEach((c, i) => { c.classList.add('reveal'); c.style.transitionDelay = `${i * 70}ms`; })
  );
  const items = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target, d = parseInt(el.style.transitionDelay) || 0;
        el.classList.add('in'); io.unobserve(el);
        // animasyon bitince normal hover davranışına dön
        setTimeout(() => { el.classList.remove('reveal', 'in'); el.style.transitionDelay = ''; }, d + 900);
      }
    }), { threshold: .12 });
    items.forEach(el => io.observe(el));
  }
})();

// Anasayfa uygulamalar vitrini: üzerine gelinen/odaklanılan kategori görseli açılır
(() => {
  const sc = document.querySelector('.showcase');
  if (!sc) return;
  const links = [...sc.querySelectorAll('.showcase__list a')], panels = [...sc.querySelectorAll('.showcase__panel')];
  const set = i => {
    links.forEach((l, k) => l.classList.toggle('is-active', k === i));
    panels.forEach((p, k) => p.classList.toggle('is-active', k === i));
  };
  links.forEach((l, i) => ['mouseenter', 'focus'].forEach(ev => l.addEventListener(ev, () => set(i))));
})();

// Yatay slider: ok butonları + klavye erişimi
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior = reduce ? 'auto' : 'smooth';

  document.querySelectorAll('[data-slider]').forEach(root => {
    const track = root.querySelector('.compare-slider, .video-slider');
    if (!track) return;
    const prev = root.querySelector('[data-slider-prev]');
    const next = root.querySelector('[data-slider-next]');
    const step = () => {
      const first = track.querySelector('.compare-slider__item, .video-slide');
      if (!first) return track.clientWidth;
      const styles = getComputedStyle(track);
      const gap = parseFloat(styles.columnGap || styles.gap) || 0;
      return first.getBoundingClientRect().width + gap;
    };
    const move = dir => track.scrollBy({ left: dir * step(), behavior });

    if (!track.hasAttribute('tabindex')) track.setAttribute('tabindex', '0');
    track.setAttribute('role', 'group');
    track.setAttribute('aria-roledescription', 'kaydırılabilir içerik');
    if (!track.getAttribute('aria-label')) {
      track.setAttribute('aria-label', root.dataset.label || 'Yatay kaydırılabilir içerik');
    }

    const nav = root.querySelector('.slider__nav');
    const updateButtons = () => {
      const max = track.scrollWidth - track.clientWidth;
      if (nav) nav.hidden = max <= 1;
      if (prev) prev.disabled = track.scrollLeft <= 1;
      if (next) next.disabled = track.scrollLeft >= max - 1;
    };

    track.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        move(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        move(-1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        track.scrollTo({ left: 0, behavior });
      } else if (e.key === 'End') {
        e.preventDefault();
        track.scrollTo({ left: track.scrollWidth, behavior });
      }
    });
    track.addEventListener('scroll', () => requestAnimationFrame(updateButtons), { passive: true });
    addEventListener('resize', updateButtons, { passive: true });

    if (prev) prev.addEventListener('click', () => move(-1));
    if (next) next.addEventListener('click', () => move(1));
    updateButtons();
  });
})();

// Footer yılı: yeni yılda otomatik güncellenir.
(() => {
  const y = document.getElementById('footer-year');
  if (y) y.textContent = new Date().getFullYear();
})();

// İletişim formu: ülke kodu + telefon formatı, sayfa yenilenmeden doğrulama/gönderim.
(() => {
  const form = document.getElementById('contact-form');
  const input = document.getElementById('f-phone');
  const dial = document.getElementById('f-dial');
  const dialFlag = document.getElementById('f-dial-flag');
  const dialCode = document.getElementById('f-dial-code');
  const dialTrigger = document.getElementById('f-dial-trigger');
  const dialMenu = document.getElementById('f-dial-menu');
  if (!input) return;

  const formatTR = raw => {
    let digits = raw.replace(/\D/g, '');
    if (digits.startsWith('90') && digits.length > 10) digits = digits.slice(2);
    else if (digits.startsWith('0')) digits = digits.slice(1);
    digits = digits.slice(0, 10);
    return digits.replace(/^(\d{3})(\d{0,3})(\d{0,2})(\d{0,2})$/, (m, a, b, c, d) =>
      [a, b, c, d].filter(Boolean).join(' ')).trim();
  };
  const formatIntl = raw => {
    const digits = raw.replace(/\D/g, '').slice(0, 15);
    return digits.replace(/(\d{3})(?=\d)/g, '$1 ').trim();
  };
  const isTR = () => (dial ? dial.value : '+90') === '+90';
  const syncFlag = () => {
    if (!dial) return;
    const opt = dial.options[dial.selectedIndex];
    const flag = (opt && opt.dataset.flag) || 'tr';
    if (dialFlag) { dialFlag.src = `/images/flags/${flag}.png`; dialFlag.alt = flag.toUpperCase(); }
    if (dialCode) dialCode.textContent = dial.value || '+90';
    if (dialMenu) {
      dialMenu.querySelectorAll('[data-code]').forEach(item => {
        item.setAttribute('aria-selected', item.dataset.code === dial.value ? 'true' : 'false');
      });
    }
  };
  const formatPhone = () => {
    const atEnd = input.selectionStart === input.value.length;
    input.value = isTR() ? formatTR(input.value) : formatIntl(input.value);
    if (atEnd) input.setSelectionRange(input.value.length, input.value.length);
  };
  const syncPhoneUi = () => {
    syncFlag();
    input.placeholder = isTR() ? (input.dataset.trPlaceholder || '555 555 55 55') : (input.dataset.intlPlaceholder || 'Telefon numarası');
    input.inputMode = 'numeric';
    input.maxLength = isTR() ? 13 : 20;
    formatPhone();
  };

  // Kapalıyken sadece bayrak + alan kodu, açıldığında ülke adı + alan kodu.
  if (dial && dialMenu && dialTrigger) {
    const closeMenu = () => {
      dialMenu.hidden = true;
      dialTrigger.setAttribute('aria-expanded', 'false');
    };
    const openMenu = () => {
      dialMenu.hidden = false;
      dialTrigger.setAttribute('aria-expanded', 'true');
      const selected = dialMenu.querySelector('[aria-selected="true"]');
      if (selected) selected.scrollIntoView({ block: 'nearest' });
    };
    const items = () => Array.from(dialMenu.querySelectorAll('.dial-menu__item'));
    const focusItem = (li) => {
      if (!li) return;
      items().forEach(x => x.classList.remove('is-active'));
      li.classList.add('is-active');
      li.focus();
    };

    Array.from(dial.options).forEach(opt => {
      const li = document.createElement('li');
      li.className = 'dial-menu__item';
      li.setAttribute('role', 'option');
      li.tabIndex = -1;
      li.dataset.code = opt.value;
      li.setAttribute('aria-selected', opt.selected ? 'true' : 'false');
      const flag = document.createElement('img');
      flag.className = 'phone-input__flag';
      flag.src = `/images/flags/${opt.dataset.flag || 'tr'}.png`;
      flag.alt = '';
      flag.width = 24;
      flag.height = 18;
      const name = document.createElement('span');
      name.className = 'dial-menu__name';
      name.textContent = opt.dataset.name || opt.textContent.trim();
      const code = document.createElement('span');
      code.className = 'dial-menu__code';
      code.textContent = opt.value;
      li.append(flag, name, code);
      li.addEventListener('click', () => {
        dial.value = opt.value;
        dial.dispatchEvent(new Event('change', { bubbles: true }));
        closeMenu();
      });
      dialMenu.appendChild(li);
    });

    dialTrigger.addEventListener('click', () => {
      if (!dialMenu.hidden) { closeMenu(); return; }
      openMenu();
      focusItem(dialMenu.querySelector('[aria-selected="true"]') || items()[0]);
    });
    dialTrigger.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        openMenu();
        const list = items();
        const cur = list.indexOf(dialMenu.querySelector('[aria-selected="true"]'));
        const next = cur + (e.key === 'ArrowDown' ? 1 : -1);
        focusItem(list[Math.max(0, Math.min(list.length - 1, next))]);
      }
    });
    dialMenu.addEventListener('keydown', (e) => {
      const list = items();
      const idx = list.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); focusItem(list[(idx + 1) % list.length]); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); focusItem(list[(idx - 1 + list.length) % list.length]); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (document.activeElement) document.activeElement.click(); }
      else if (e.key === 'Escape' || e.key === 'Tab') closeMenu();
    });
    document.addEventListener('pointerdown', (e) => {
      if (!dialMenu.hidden && !e.target.closest('.phone-input-wrap')) closeMenu();
    });
  }

  input.addEventListener('input', formatPhone);
  if (dial) dial.addEventListener('change', () => { input.value = ''; syncPhoneUi(); input.focus(); });
  syncPhoneUi();
  if (input.value) formatPhone();

  if (!form) return;
  const statusEl = document.getElementById('form-status');
  const fieldsEl = document.getElementById('form-fields');
  const submitBtn = document.getElementById('form-submit');
  const csrfInput = form.querySelector('input[name="_csrf"]');

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const fieldError = (name) => form.querySelector(`#err-${name}`) || null;
  const setFieldError = (name, msg) => {
    const control = form.querySelector(`[name="${name}"]`);
    let err = fieldError(name);
    if (!msg) {
      if (err) err.remove();
      if (control) { control.removeAttribute('aria-invalid'); control.removeAttribute('aria-describedby'); }
      const wrap = control && control.closest('.phone-input');
      if (wrap) wrap.classList.remove('phone-input--invalid');
      return;
    }
    if (!err) {
      err = document.createElement('em');
      err.id = `err-${name}`;
      err.setAttribute('role', 'alert');
      if (control) {
        const phoneWrap = control.closest('.phone-input');
        const selectWrap = control.closest('.select');
        const target = phoneWrap ? phoneWrap.parentElement : (selectWrap ? selectWrap.parentElement : control.parentElement);
        target.appendChild(err);
      }
    }
    err.textContent = msg;
    if (control) { control.setAttribute('aria-invalid', 'true'); control.setAttribute('aria-describedby', err.id); }
    const phoneWrap = control && control.closest('.phone-input');
    if (phoneWrap) phoneWrap.classList.toggle('phone-input--invalid', !!msg);
  };
  const clearErrors = () => {
    ['name', 'phone', 'email', 'topic', 'kvkk', 'form'].forEach(n => setFieldError(n, ''));
    if (statusEl) statusEl.innerHTML = '';
  };
  const showFormError = (msg) => {
    if (!statusEl) return;
    statusEl.innerHTML = msg ? `<div class="alert alert--err" role="alert">${esc(msg)}</div>` : '';
  };
  const showSuccess = (nextCsrf) => {
    if (!statusEl || !fieldsEl) return;
    statusEl.innerHTML = `
      <div class="form-success" role="status">
        <div class="form-success__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none"><circle cx="12" cy="12" r="11" stroke="currentColor" stroke-width="1.8"/><path d="M7 12.5l3.2 3.2L17.5 8.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
        <p class="eyebrow form-success__eyebrow">Talebiniz bize ulaştı</p>
        <h3 class="form-success__title">Teşekkür ederiz</h3>
        <p class="form-success__text">Randevu talebinizi aldık. En kısa sürede sizinle iletişime geçeceğiz.</p>
        <button type="button" class="btn btn-ghost btn-sm form__reset" data-form-reset>Yeni talep gönder</button>
      </div>`;
    fieldsEl.hidden = true;
    form.reset();
    if (dial) dial.value = '+90';
    syncPhoneUi();
    if (csrfInput && nextCsrf) csrfInput.value = nextCsrf;
    statusEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  const resetToForm = () => {
    if (!statusEl || !fieldsEl) return;
    statusEl.innerHTML = '';
    fieldsEl.hidden = false;
    clearErrors();
    form.reset();
    if (dial) dial.value = '+90';
    syncPhoneUi();
    if (window.location.search.includes('ok=1')) {
      const url = new URL(window.location.href);
      url.searchParams.delete('ok');
      history.replaceState({}, '', url.pathname + (url.search ? url.search : '') + url.hash);
    }
    const name = form.querySelector('[name="name"]');
    if (name) name.focus({ preventScroll: true });
  };

  statusEl && statusEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-form-reset]');
    if (btn) resetToForm();
  });
  // Sunucudan dönen ?ok=1 başarı durumunda da formu otomatik geri göster.
  if (statusEl && statusEl.querySelector('.form-success') && fieldsEl && fieldsEl.hidden) {
    setTimeout(() => { if (fieldsEl.hidden) resetToForm(); }, 7000);
  }

  const validate = () => {
    const errors = {};
    const name = form.querySelector('[name="name"]');
    const email = form.querySelector('[name="email"]');
    const topic = form.querySelector('[name="topic"]');
    const kvkk = form.querySelector('[name="kvkk"]');
    const nameVal = (name.value || '').trim();
    const nameLetters = (nameVal.match(/[A-Za-zÇĞİÖŞÜçğıöşüÂÎÛâîû]/g) || []).length;
    if (nameVal.length < 3 || nameLetters < 2 || !/^[A-Za-zÇĞİÖŞÜçğıöşüÂÎÛâîû' -]+$/.test(nameVal)) {
      errors.name = 'Ad soyadı yalnızca harflerden oluşmalıdır (en az 2 harf).';
    }
    const digits = (input.value || '').replace(/\D/g, '');
    if (isTR()) {
      const national = digits.length === 11 && digits.startsWith('0') ? digits.slice(1) : (digits.length === 12 && digits.startsWith('90') ? digits.slice(2) : digits);
      if (!/^5\d{9}$/.test(national)) errors.phone = 'Telefon numarasını 555 555 55 55 biçiminde giriniz.';
    } else {
      const intl = digits.replace(/^0+/, '');
      if (intl.length < 7 || intl.length > 15) errors.phone = 'Geçerli bir telefon numarası giriniz.';
    }
    const emailVal = (email.value || '').trim();
    if (emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailVal)) {
      errors.email = 'Geçerli bir e-posta adresi giriniz (ör. ad@site.com).';
    }
    if (!topic.value) errors.topic = 'Lütfen ilgilendiğiniz uygulamayı seçiniz.';
    if (!kvkk.checked) errors.kvkk = 'Aydınlatma metnini onaylamanız gerekir.';
    return errors;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();
    const errors = validate();
    const keys = Object.keys(errors);
    if (keys.length) {
      keys.forEach(k => setFieldError(k, errors[k]));
      const first = ['name', 'phone', 'email', 'topic', 'kvkk'].map(n => form.querySelector(`[name="${n}"]`)).find(el => el && el.getAttribute('aria-invalid') === 'true');
      if (first) { first.focus({ preventScroll: false }); first.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      return;
    }

    if (submitBtn) { submitBtn.disabled = true; submitBtn.dataset.label = submitBtn.textContent; submitBtn.textContent = 'Gönderiliyor...'; }
    try {
      const fd = new FormData(form);
      const res = await fetch(form.action, {
        method: 'POST',
        body: new URLSearchParams(fd),
        headers: { 'Accept': 'application/json', 'X-Requested-With': 'fetch' }
      });
      const data = await res.json().catch(() => null);
      if (!data) throw new Error('Geçersiz yanıt');
      if (data.csrf && csrfInput) csrfInput.value = data.csrf;
      if (data.ok) {
        showSuccess(data.csrf || '');
        return;
      }
      const srv = data.errors || {};
      ['name', 'phone', 'email', 'topic', 'kvkk'].forEach(n => { if (srv[n]) setFieldError(n, srv[n]); });
      if (srv.form) showFormError(srv.form);
      if (data.values) {
        if (data.values.dialCode && dial) { dial.value = data.values.dialCode; syncPhoneUi(); }
        if (typeof data.values.phone === 'string') input.value = data.values.phone;
      }
      const first = ['name', 'phone', 'email', 'topic', 'kvkk'].map(n => form.querySelector(`[name="${n}"]`)).find(el => el && el.getAttribute('aria-invalid') === 'true');
      if (first) first.focus({ preventScroll: false });
    } catch (err) {
      showFormError('Bağlantı hatası oluştu. Lütfen tekrar deneyin.');
    } finally {
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = submitBtn.dataset.label || 'Randevu Talebi Gönder'; }
    }
  });
})();

(() => {
  const details = [...document.querySelectorAll('.faq details')];
  if (!details.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  details.forEach(d => {
    const summary = d.querySelector(':scope > summary');
    if (!summary || [...d.children].some(el => el.classList.contains('faq__panel'))) return;
    const panel = document.createElement('div');
    const inner = document.createElement('div');
    panel.className = 'faq__panel';
    [...d.children].filter(el => el !== summary).forEach(el => inner.appendChild(el));
    panel.appendChild(inner);
    d.appendChild(panel);
    d.classList.add('js-faq');
    d.classList.toggle('is-open', d.open);
  });

  details.forEach(d => {
    const summary = d.querySelector(':scope > summary');
    const panel = d.querySelector(':scope > .faq__panel');
    if (!summary || !panel) return;
    let timer;
    summary.addEventListener('click', e => {
      e.preventDefault();
      clearTimeout(timer);
      if (d.classList.contains('is-open')) {
        d.classList.remove('is-open');
        timer = setTimeout(() => { if (!d.classList.contains('is-open')) d.open = false; }, 400);
      } else {
        d.open = true;
        requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('is-open')));
      }
    });
  });
})();
