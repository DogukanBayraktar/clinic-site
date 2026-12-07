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

  const px = document.querySelector('[data-parallax]');
  if (px && !reduce && matchMedia('(min-width: 901px)').matches) {
    addEventListener('scroll', () => { px.style.transform = `translateY(${Math.min(scrollY, 600) * .06}px)`; }, { passive: true });
  }

  // Form hata özetine odağı taşı (sunucudan hata ile dönüldüğünde)
  const formSummary = document.querySelector('#form-summary');
  if (formSummary) formSummary.focus();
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

    const updateButtons = () => {
      const max = track.scrollWidth - track.clientWidth;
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

// Blog canlı arama: yazarken sunucudan yalnızca sonuç bölgesini getirir.
// JS kapalıyken form normal şekilde gönderilir (progressive enhancement).
(() => {
  const form = document.querySelector('[data-blog-search]');
  if (!form) return;
  const input = form.querySelector('[data-blog-input]');
  const filter = document.querySelector('[data-blog-filter]');
  const live = document.getElementById('blog-live');
  if (!input) return;

  const MIN = 2;
  const initialSearching = input.value.trim().length >= MIN;
  const baseUrl = initialSearching ? '/blog' : location.pathname + location.search;
  const cache = new Map();
  let results = document.getElementById('blog-results');
  if (!results) return;
  if (!initialSearching) cache.set(baseUrl, results.outerHTML);

  let timer = null;
  let controller = null;
  let requestId = 0;

  const setChips = hidden => { if (filter) filter.hidden = hidden; };

  const announce = el => {
    if (!live) return;
    const total = el && el.dataset ? el.dataset.total : '';
    live.textContent = total === '' ? '' : `${total} yazı listeleniyor.`;
  };

  const paint = html => {
    const current = document.getElementById('blog-results');
    if (!current) return;
    current.outerHTML = html;
    results = document.getElementById('blog-results');
    announce(results);
  };

  // Sunucu kısmi yanıtı desteklemiyorsa (eski süreç) tam sayfa dönebilir.
  // Her durumda yalnızca sonuç bölgesini al; tüm sayfa asla sonuç alanına basılmaz.
  const extractResults = html => {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const region = doc.getElementById('blog-results');
    if (!region) throw new Error('Sonuç bölgesi bulunamadı');
    return region.outerHTML;
  };

  const fetchPartial = url => new Promise((resolve, reject) => {
    if (controller) controller.abort();
    controller = new AbortController();
    fetch(url, { headers: { 'X-Partial': '1' }, signal: controller.signal })
      .then(res => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.text();
      })
      .then(extractResults)
      .then(resolve, reject);
  });

  const run = async (value, { fallbackOnError = false } = {}) => {
    const query = value.trim();
    const searching = query.length >= MIN;
    const url = searching ? '/blog?q=' + encodeURIComponent(query) : baseUrl;

    if (!searching) {
      setChips(false);
      const cached = cache.get(url);
      if (cached) {
        paint(cached);
        history.replaceState(null, '', url);
        return;
      }
    } else {
      setChips(true);
    }

    const id = ++requestId;
    if (results) results.setAttribute('aria-busy', 'true');
    if (live) live.textContent = 'Aranıyor…';

    try {
      const html = await fetchPartial(url);
      if (id !== requestId) return;
      paint(html);
      cache.set(url, results.outerHTML);
      history.replaceState(null, '', url);
    } catch (err) {
      if (err.name === 'AbortError' || id !== requestId) return;
      // Canlı arama başarısızsa normal form gönderimine düş (JS'siz davranış).
      if (fallbackOnError) {
        HTMLFormElement.prototype.submit.call(form);
        return;
      }
      if (live) live.textContent = 'Arama şu anda yüklenemedi. Formu göndererek tekrar deneyebilirsiniz.';
      setChips(!searching);
    } finally {
      if (id === requestId && results) results.setAttribute('aria-busy', 'false');
    }
  };

  input.addEventListener('input', () => {
    clearTimeout(timer);
    const value = input.value;
    timer = setTimeout(() => run(value), 250);
  });

  // Tarayıcının yerleşik "temizle" düğmesi (Safari/Edge) için
  input.addEventListener('search', () => {
    clearTimeout(timer);
    run(input.value);
  });

  // "Ara" düğmesi / Enter: sayfa yenilenmeden anında filtrele.
  // Canlı arama desteklenmiyorsa form normal şekilde gönderilir.
  if (window.fetch && window.DOMParser) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      clearTimeout(timer);
      run(input.value, { fallbackOnError: true });
    });
  }
})();
