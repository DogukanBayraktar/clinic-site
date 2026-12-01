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

  const closeNav = () => {
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');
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
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    document.body.classList.toggle('nav-open', open);
    if (open) header.classList.remove('header--hidden');
  });
  nav.addEventListener('click', e => {
    if (e.target.closest('a')) closeNav();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) closeNav();
  });
  document.addEventListener('click', e => {
    if (nav.classList.contains('open') && !e.target.closest('.header')) closeNav();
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
})();

// Blog: kategori filtresi
(() => {
  const chips = document.querySelectorAll('.chip[data-filter]');
  const items = document.querySelectorAll('[data-cat]');
  const grid = items[0]?.parentElement;
  if (!chips.length || !grid) return;
  const empty = document.createElement('p');
  empty.className = 'empty-state';
  empty.textContent = 'Bu kategoride henüz yazı bulunmuyor.';
  empty.hidden = true;
  grid.after(empty);

  chips.forEach(ch => ch.addEventListener('click', () => {
    chips.forEach(c => c.classList.toggle('is-on', c === ch));
    let visible = 0;
    items.forEach(it => {
      const hide = ch.dataset.filter !== 'all' && it.dataset.cat !== ch.dataset.filter;
      it.hidden = hide;
      if (!hide) visible++;
    });
    empty.hidden = visible > 0;
  }));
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

// Yatay slider okları (öncesi/sonrası ve videolar)
(() => {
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
    const move = dir => track.scrollBy({ left: dir * step(), behavior: 'smooth' });
    if (prev) prev.addEventListener('click', () => move(-1));
    if (next) next.addEventListener('click', () => move(1));
  });
})();
