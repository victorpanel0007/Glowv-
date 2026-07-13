/* =========================================================
   GLOWVÉ BEAUTY – app.js
   Works on index.html (own header) AND category pages
   (header injected by components.js)
   ========================================================= */

// ── Cart counter – persisted in sessionStorage ────────────
let cartCount = parseInt(sessionStorage.getItem('glowve_cart') || '0');

function syncCartBadges() {
  document.querySelectorAll('#cart-badge').forEach(b => {
    b.textContent = cartCount;
  });
}

function addCart(btn, name, price) {
  cartCount++;
  sessionStorage.setItem('glowve_cart', cartCount);
  syncCartBadges();

  // Badge pop animation
  document.querySelectorAll('#cart-badge').forEach(b => {
    b.style.transform = 'scale(1.6)';
    setTimeout(() => { b.style.transform = 'scale(1)'; }, 250);
  });

  showToast(`✅ ${name} (${price}) agregado al carrito`);
}

// ── Toast ─────────────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  // toast might be in the DOM directly (index) or injected by components.js
  const t = document.getElementById('toast');
  const m = document.getElementById('toast-msg');
  if (!t || !m) return;
  m.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
}

// ── Newsletter ────────────────────────────────────────────
function handleNews(e) {
  e.preventDefault();
  const input = e.target.querySelector('input[type="email"]');
  if (input) input.value = '';
  showToast('🎉 ¡Bienvenida a Glowvé Beauty!');
}

// ── Init – runs after full DOM is ready ───────────────────
function initApp() {

  // Sync cart badge count on page load
  syncCartBadges();

  // ── Init search overlay ──
  if (typeof window.initSearch === 'function') {
    window.initSearch();
  }

  // ── Init filters (category pages only) ──
  if (typeof window.initFilters === 'function') {
    window.initFilters();
  }

  // ── Sticky header shadow ──
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });
  }

  // ── Mobile nav toggle ──
  const burger = document.getElementById('burger');
  const nav    = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', e => {
      if (!header?.contains(e.target)) nav.classList.remove('open');
    });
  }

  // ── Smooth scroll (index anchor links only) ──
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        nav?.classList.remove('open');
      }
    });
  });

  // ── Hero Slider (only on index) ──
  const slides = document.querySelectorAll('.slide');
  const dots   = document.querySelectorAll('.dot');
  if (slides.length > 0) {
    let current = 0;
    let autoPlay;

    function goTo(n) {
      slides[current].classList.remove('active');
      dots[current]?.classList.remove('active');
      current = (n + slides.length) % slides.length;
      slides[current].classList.add('active');
      dots[current]?.classList.add('active');
    }

    function resetAuto() { clearInterval(autoPlay); autoPlay = setInterval(() => goTo(current + 1), 5000); }

    document.getElementById('slide-next')?.addEventListener('click', () => { goTo(current + 1); resetAuto(); });
    document.getElementById('slide-prev')?.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
    dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); resetAuto(); }));

    resetAuto();
  }

  // ── Fade-in on scroll ──
  const fadeStyle = document.createElement('style');
  fadeStyle.textContent = `
    .fi { opacity:0; transform:translateY(24px); transition:opacity .5s ease, transform .5s ease; }
    .fi.vis { opacity:1; transform:translateY(0); }
    #cart-badge { transition: transform .2s cubic-bezier(.34,1.56,.64,1); }
  `;
  document.head.appendChild(fadeStyle);

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('vis');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.pcard, .bdg, .coll-item, .look-item, .cat-filters, .cat-count').forEach((el, i) => {
    el.classList.add('fi');
    el.style.transitionDelay = `${(i % 6) * 0.06}s`;
    obs.observe(el);
  });
}

// ── Wait for DOM + any dynamic injection (components.js) ──
// components.js uses DOMContentLoaded itself, so we wait a tick after
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => setTimeout(initApp, 0));
} else {
  setTimeout(initApp, 0);
}
