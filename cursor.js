/* =========================================================
   GLOWVÉ BEAUTY – cursor.js
   Cursor personalizado: flecha blanca + corazones colgantes
   ========================================================= */

(function () {
  // No aplicar en móvil/touch
  if (window.matchMedia('(pointer: coarse)').matches) return;

  /* ── 1. CSS del cursor ───────────────────────────────── */
  const style = document.createElement('style');
  style.textContent = `
    /* Ocultar cursor nativo en todo el sitio */
    *, *::before, *::after { cursor: none !important; }

    /* Contenedor del cursor personalizado */
    #glowve-cursor {
      position: fixed;
      top: 0; left: 0;
      pointer-events: none;
      z-index: 99999;
      /* El punto de origen es la punta de la flecha (arriba-izquierda) */
      transform: translate(-2px, -2px);
      will-change: transform;
    }

    /* Flecha SVG */
    #glowve-cursor .cur-arrow {
      display: block;
      filter: drop-shadow(1px 2px 3px rgba(100,0,120,.35));
    }

    /* Cadena de corazones */
    #glowve-cursor .cur-charms {
      position: absolute;
      top: 28px;   /* justo debajo de la punta */
      left: 14px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1px;
      transform-origin: top center;
    }

    /* Cada corazón */
    #glowve-cursor .charm {
      font-size: 13px;
      line-height: 1;
      filter: drop-shadow(0 1px 2px rgba(0,0,0,.25));
      animation: charm-swing 2.4s ease-in-out infinite;
      transform-origin: top center;
    }
    #glowve-cursor .charm:nth-child(1) { animation-delay: 0s;    font-size: 10px; }
    #glowve-cursor .charm:nth-child(2) { animation-delay: .15s;  font-size: 13px; }
    #glowve-cursor .charm:nth-child(3) { animation-delay: .08s;  font-size: 11px; }

    /* Cadena vertical (línea delgada) */
    #glowve-cursor .chain-line {
      width: 1.5px;
      height: 6px;
      background: linear-gradient(to bottom, #9333ea, #c084fc);
      border-radius: 2px;
    }

    @keyframes charm-swing {
      0%, 100% { transform: rotate(-8deg); }
      50%       { transform: rotate(8deg);  }
    }

    /* Efecto al hacer click */
    #glowve-cursor.clicking .cur-arrow {
      transform: scale(.88);
      transition: transform .1s ease;
    }
    #glowve-cursor.clicking .charm {
      animation-duration: .6s;
    }

    /* Efecto hover sobre links/botones */
    #glowve-cursor.hovering .cur-arrow {
      filter: drop-shadow(1px 2px 6px rgba(168,85,247,.7));
    }
    #glowve-cursor.hovering .charm {
      animation-duration: 1s;
    }
  `;
  document.head.appendChild(style);

  /* ── 2. HTML del cursor ──────────────────────────────── */
  const cursor = document.createElement('div');
  cursor.id = 'glowve-cursor';
  cursor.innerHTML = `
    <!-- Flecha blanca SVG con borde púrpura suave -->
    <svg class="cur-arrow" width="28" height="34" viewBox="0 0 28 34" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 2L3 26L9.5 20L14 30L17.5 28.5L13 18.5L21 18.5L3 2Z"
            fill="white"
            stroke="#9333ea"
            stroke-width="1.5"
            stroke-linejoin="round"/>
    </svg>

    <!-- Cadena con corazones -->
    <div class="cur-charms">
      <div class="chain-line"></div>
      <span class="charm" style="color:#ffffff">🤍</span>
      <div class="chain-line"></div>
      <span class="charm" style="color:#a855f7">💜</span>
      <div class="chain-line"></div>
      <span class="charm" style="color:#ec4899">🩷</span>
    </div>
  `;
  document.body.appendChild(cursor);

  /* ── 3. Seguir el mouse con suavidad ─────────────────── */
  let mouseX = -100, mouseY = -100;
  let curX   = -100, curY   = -100;
  const EASE = 0.18; // 0 = más suave, 1 = instantáneo

  function lerp(a, b, t) { return a + (b - a) * t; }

  function animateCursor() {
    curX = lerp(curX, mouseX, EASE);
    curY = lerp(curY, mouseY, EASE);
    cursor.style.transform = `translate(${curX}px, ${curY}px)`;
    requestAnimationFrame(animateCursor);
  }

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX - 2;
    mouseY = e.clientY - 2;
  });

  // Ocultar cuando sale de la ventana
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
  });

  /* ── 4. Clase al hacer click ─────────────────────────── */
  document.addEventListener('mousedown', () => cursor.classList.add('clicking'));
  document.addEventListener('mouseup',   () => cursor.classList.remove('clicking'));

  /* ── 5. Clase al hacer hover sobre interactivos ──────── */
  const HOVER_SELECTORS = 'a, button, [role="button"], input, select, label, .pcard, .coll-item, .search-item';

  document.addEventListener('mouseover', e => {
    if (e.target.closest(HOVER_SELECTORS)) {
      cursor.classList.add('hovering');
    }
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(HOVER_SELECTORS)) {
      cursor.classList.remove('hovering');
    }
  });

  /* ── 6. Arrancar animación ───────────────────────────── */
  requestAnimationFrame(animateCursor);

})();
