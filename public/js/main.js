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

// Telefon alanı: 555 555 55 55 biçiminde otomatik formatlama.
(() => {
  const input = document.getElementById('f-phone');
  if (!input) return;

  const format = raw => {
    let digits = raw.replace(/\D/g, '');
    if (digits.startsWith('90') && digits.length > 10) digits = digits.slice(2);
    else if (digits.startsWith('0')) digits = digits.slice(1);
    digits = digits.slice(0, 10);
    return digits
      .replace(/^(\d{3})(\d{0,3})(\d{0,2})(\d{0,2})$/, (m, a, b, c, d) =>
        [a, b, c, d].filter(Boolean).join(' '))
      .trim();
  };

  input.addEventListener('input', () => {
    const atEnd = input.selectionStart === input.value.length;
    input.value = format(input.value);
    if (atEnd) input.setSelectionRange(input.value.length, input.value.length);
  });

  // Form ilk yüklendiğinde sunucudan gelen değeri de normalize et.
  if (input.value) input.value = format(input.value);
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
