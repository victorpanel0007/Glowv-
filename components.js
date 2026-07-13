/* =========================================================
   GLOWVÉ BEAUTY – Shared Components
   Injects header & footer into every page
   ========================================================= */

// ── Detect current page to highlight active nav link ─────
const PAGE = window.location.pathname.split('/').pop() || 'index.html';

const NAV_LINKS = [
  { href: 'maquillaje.html',   label: 'Maquillaje' },
  { href: 'skincare.html',     label: 'Cuidado Facial' },
  { href: 'corporal.html',     label: 'Corporal' },
  { href: 'cabello.html',      label: 'Cabello' },
  { href: 'brochas.html',      label: 'Brochas' },
  { href: 'mas-vendidos.html', label: 'Más Vendidos 🔥', cls: 'nav-hot' },
];

function buildNav() {
  return NAV_LINKS.map(l => {
    const active = PAGE === l.href ? 'active' : '';
    const cls = [l.cls || '', active].filter(Boolean).join(' ');
    return `<a href="${l.href}" class="${cls}">${l.label}</a>`;
  }).join('\n      ');
}

function injectHeader() {
  const el = document.getElementById('site-header');
  if (!el) return;
  el.innerHTML = `
    <div class="ann-bar">
      <div class="ann-track">
        <span>🔑 Envíos a todo Colombia 🇨🇴</span>
        <span>✨ 10% OFF primera compra con el código <b>GLOWVE10</b> 🎁</span>
        <span>🚚 ENVÍO GRATIS por compras superiores a $150.000 📦</span>
        <span>🔑 Envíos a todo Colombia 🇨🇴</span>
        <span>✨ 10% OFF primera compra con el código <b>GLOWVE10</b> 🎁</span>
        <span>🚚 ENVÍO GRATIS por compras superiores a $150.000 📦</span>
      </div>
    </div>
    <header class="header" id="header">
      <div class="hdr container">
        <button class="burger" id="burger" aria-label="Menú">
          <span></span><span></span><span></span>
        </button>
        <a href="index.html" class="logo">Glowvé<span>.</span></a>
        <nav class="nav" id="nav">
          ${buildNav()}
        </nav>
        <div class="hdr-icons">
          <button class="ico-btn" aria-label="Cuenta">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </button>
          <button class="ico-btn" id="search-btn" aria-label="Buscar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          </button>
          <button class="ico-btn cart-ico" id="cart-ico" aria-label="Carrito">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            <span class="cart-badge" id="cart-badge">0</span>
          </button>
        </div>
      </div>
    </header>
  `;
}

function injectFooter() {
  const el = document.getElementById('site-footer');
  if (!el) return;
  el.innerHTML = `
    <footer class="footer">
      <div class="container footer-grid">
        <div class="foot-brand">
          <a href="index.html" class="logo foot-logo">Glowvé<span>.</span></a>
          <p>Tu marca de belleza colombiana.<br>Formulada con amor, probada con cuidado.</p>
          <div class="socials">
            <a href="#" aria-label="Instagram" class="soc">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="#" aria-label="TikTok" class="soc">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V9.05a8.16 8.16 0 0 0 4.77 1.52V7.13a4.85 4.85 0 0 1-1-.44z"/></svg>
            </a>
            <a href="#" aria-label="Facebook" class="soc">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
          </div>
        </div>
        <div class="foot-col">
          <h4>Colecciones</h4>
          <ul>
            <li><a href="maquillaje.html">Maquillaje</a></li>
            <li><a href="skincare.html">Cuidado Facial</a></li>
            <li><a href="corporal.html">Corporal</a></li>
            <li><a href="cabello.html">Cabello</a></li>
            <li><a href="brochas.html">Brochas</a></li>
            <li><a href="accesorios.html">Accesorios</a></li>
          </ul>
        </div>
        <div class="foot-col">
          <h4>Legales</h4>
          <ul>
            <li><a href="#">Política de privacidad</a></li>
            <li><a href="#">Garantías y devoluciones</a></li>
            <li><a href="#">Términos y condiciones</a></li>
            <li><a href="#">Política de envío</a></li>
          </ul>
        </div>
        <div class="foot-col">
          <h4>Suscríbete</h4>
          <p class="foot-sub-txt">Sé la primera en enterarte de novedades y descuentos exclusivos.</p>
          <form class="news-form" onsubmit="handleNews(event)">
            <input type="email" placeholder="Tu correo electrónico" required aria-label="Email" />
            <button type="submit">ENVIAR</button>
          </form>
          <p class="foot-addr">📍 Colombia – Envíos nacionales</p>
        </div>
      </div>
      <div class="footer-bot">
        <p>© 2026 Glowvé Beauty. Todos los derechos reservados.</p>
      </div>
    </footer>
    <div class="toast" id="toast" role="alert" aria-live="polite">
      <span id="toast-msg">✅ Producto agregado</span>
    </div>
    <div class="search-overlay" id="search-overlay" role="dialog" aria-modal="true" aria-label="Buscador">
      <div class="search-box">
        <div class="search-input-row">
          <svg class="search-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input type="text" id="search-input" placeholder="Buscar productos…" autocomplete="off" aria-label="Buscar productos" />
          <button class="search-close" id="search-close" aria-label="Cerrar buscador">✕</button>
        </div>
        <div class="search-results" id="search-results">
          <p class="search-hint">Escribe para buscar productos…</p>
        </div>
      </div>
    </div>
  `;
}

// Run on DOM ready — inject shared header & footer
document.addEventListener('DOMContentLoaded', () => {
  injectHeader();
  injectFooter();
  // app.js initApp() runs after this via setTimeout(0), picking up injected DOM
});
