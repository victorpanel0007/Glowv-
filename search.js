/* =========================================================
   GLOWVÉ BEAUTY – search.js
   Catálogo completo + lógica de búsqueda en tiempo real
   ========================================================= */

const CATALOG = [
  // ── MAQUILLAJE ──────────────────────────────────────────
  { name: 'Base Líquida Mate',        cat: 'Maquillaje', page: 'maquillaje.html', price: '$32.000', img: 'https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?w=600&h=600&fit=crop',       tags: 'base maquillaje cobertura mate liquida' },
  { name: 'Corrector Líquido',        cat: 'Maquillaje', page: 'maquillaje.html', price: '$17.000', img: 'https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?w=600&h=600&fit=crop',  tags: 'corrector ojeras imperfecciones liquido' },
  { name: 'Iluminador y Rubor Dúo',   cat: 'Maquillaje', page: 'maquillaje.html', price: '$20.000', img: 'https://images.pexels.com/photos/3373739/pexels-photo-3373739.jpeg?w=600&h=600&fit=crop', tags: 'iluminador rubor duo compacto' },
  { name: 'Lápiz Delineador Ojos',    cat: 'Maquillaje', page: 'maquillaje.html', price: '$11.600', img: 'https://images.pexels.com/photos/2697787/pexels-photo-2697787.jpeg?w=600&h=600&fit=crop', tags: 'delineador lapiz ojos kohl negro' },
  { name: 'Aceite Labial con Charm',  cat: 'Maquillaje', page: 'maquillaje.html', price: '$19.000', img: 'https://images.pexels.com/photos/3762876/pexels-photo-3762876.jpeg?w=600&h=600&fit=crop',     tags: 'aceite labial brillo charm hidratante lips' },
  { name: 'Rubor Satinado',           cat: 'Maquillaje', page: 'maquillaje.html', price: '$21.000', img: 'https://images.pexels.com/photos/3762876/pexels-photo-3762876.jpeg?w=600&h=600&fit=crop',      tags: 'rubor satinado mejillas blush' },
  { name: 'Esmalte Mood Tricolor',    cat: 'Maquillaje', page: 'maquillaje.html', price: '$8.800',  img: 'https://images.pexels.com/photos/939836/pexels-photo-939836.jpeg?w=600&h=600&fit=crop',    tags: 'esmalte uñas tricolor colombia nail' },
  { name: 'Iluminador Glaseado',      cat: 'Maquillaje', page: 'maquillaje.html', price: '$19.000', img: 'https://images.pexels.com/photos/3373739/pexels-photo-3373739.jpeg?w=600&h=600&fit=crop',       tags: 'iluminador glaseado highlight glow brillo' },
  { name: 'Polvo Suelto 4 en 1',      cat: 'Maquillaje', page: 'maquillaje.html', price: '$25.000', img: 'https://images.pexels.com/photos/5632396/pexels-photo-5632396.jpeg?w=600&h=600&fit=crop',      tags: 'polvo suelto fijador 4en1 translucido' },
  { name: 'Mystery Box',              cat: 'Maquillaje', page: 'mas-vendidos.html', price: '$49.900', img: 'https://images.pexels.com/photos/5632396/pexels-photo-5632396.jpeg?w=600&h=600&fit=crop',     tags: 'mystery box sorpresa regalo kit set' },
  { name: 'Contorno Compacto',        cat: 'Maquillaje', page: 'maquillaje.html', price: '$19.000', img: 'https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?w=600&h=600&fit=crop',  tags: 'contorno compacto contouring bronzer esculpir' },
  { name: 'Tinta Labios y Mejillas',  cat: 'Maquillaje', page: 'maquillaje.html', price: '$12.000', img: 'https://images.pexels.com/photos/3762876/pexels-photo-3762876.jpeg?w=600&h=600&fit=crop',     tags: 'tinta labios mejillas lip blush color' },
  { name: 'Brillo Labial',            cat: 'Maquillaje', page: 'maquillaje.html', price: '$15.000', img: 'https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?w=600&h=600&fit=crop',    tags: 'brillo labial gloss transparente' },
  { name: 'Bálsamo Labial Jelly pH',  cat: 'Maquillaje', page: 'maquillaje.html', price: '$15.000', img: 'https://images.pexels.com/photos/3762876/pexels-photo-3762876.jpeg?w=600&h=600&fit=crop',     tags: 'balsamo labial jelly pH color hidratante' },

  // ── SKINCARE ─────────────────────────────────────────────
  { name: 'Sérum Facial Aloe Vera',       cat: 'Skincare', page: 'skincare.html', price: '$19.800', img: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?w=600&h=600&fit=crop',  tags: 'serum aloe vera facial hidratante vitamina' },
  { name: 'Hidratante Facial con Perlas', cat: 'Skincare', page: 'skincare.html', price: '$21.800', img: 'https://images.pexels.com/photos/4465831/pexels-photo-4465831.jpeg?w=600&h=600&fit=crop',  tags: 'hidratante facial perlas crema humectante' },
  { name: 'Sérum Facial Ceramidas',       cat: 'Skincare', page: 'skincare.html', price: '$15.000', img: 'https://images.pexels.com/photos/5938291/pexels-photo-5938291.jpeg?w=600&h=600&fit=crop',   tags: 'serum ceramidas barrera cutanea facial' },
  { name: 'Hidratante Noche Ceramidas',   cat: 'Skincare', page: 'skincare.html', price: '$25.000', img: 'https://images.pexels.com/photos/2697787/pexels-photo-2697787.jpeg?w=600&h=600&fit=crop',       tags: 'hidratante noche ceramidas reparador dormir' },
  { name: 'Agua Micelar',                 cat: 'Skincare', page: 'skincare.html', price: '$21.000', img: 'https://images.pexels.com/photos/3762876/pexels-photo-3762876.jpeg?w=600&h=600&fit=crop',     tags: 'agua micelar desmaquillante limpieza facial' },
  { name: 'Bálsamo Desmaquillante',       cat: 'Skincare', page: 'skincare.html', price: '$19.000', img: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?w=600&h=600&fit=crop', tags: 'balsamo desmaquillante limpiador suave facial' },
  { name: 'Hidratante Facial Aloe Vera',  cat: 'Skincare', page: 'skincare.html', price: '$19.800', img: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?w=600&h=600&fit=crop', tags: 'hidratante aloe vera facial calma gel' },
  { name: 'Esencia Dual Facial',          cat: 'Skincare', page: 'skincare.html', price: '$21.800', img: 'https://images.pexels.com/photos/5938291/pexels-photo-5938291.jpeg?w=600&h=600&fit=crop',     tags: 'esencia dual facial brillo luminosidad tono' },
  { name: 'Sticks Faciales Hidratantes',  cat: 'Skincare', page: 'skincare.html', price: '$21.800', img: 'https://images.pexels.com/photos/4465831/pexels-photo-4465831.jpeg?w=600&h=600&fit=crop',      tags: 'sticks faciales hidratantes portatil rapido' },
  { name: 'Toallas Húmedas Desmaquillantes', cat: 'Skincare', page: 'skincare.html', price: '$11.800', img: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?w=600&h=600&fit=crop', tags: 'toallas humedas desmaquillante limpieza pepino' },
  { name: 'Parches Hidrogel Ojeras',      cat: 'Skincare', page: 'skincare.html', price: '$5.000',  img: 'https://images.pexels.com/photos/4465831/pexels-photo-4465831.jpeg?w=600&h=600&fit=crop',     tags: 'parches ojeras hidrogel ojos contorno iluminar' },
  { name: 'Cepillo de Limpieza Facial',   cat: 'Skincare', page: 'skincare.html', price: '$11.000', img: 'https://images.pexels.com/photos/5938291/pexels-photo-5938291.jpeg?w=600&h=600&fit=crop',     tags: 'cepillo limpieza facial exfoliante electrico' },

  // ── CORPORAL ─────────────────────────────────────────────
  { name: 'Splash Iluminador Corporal', cat: 'Corporal', page: 'corporal.html', price: '$24.000', img: 'https://images.pexels.com/photos/2697787/pexels-photo-2697787.jpeg?w=600&h=600&fit=crop', tags: 'splash iluminador corporal body glow fragancia' },
  { name: 'Splash Corporal',            cat: 'Corporal', page: 'corporal.html', price: '$22.000', img: 'https://images.pexels.com/photos/3762876/pexels-photo-3762876.jpeg?w=600&h=600&fit=crop', tags: 'splash corporal fragancia fresca body mist' },
  { name: 'Crema Corporal',             cat: 'Corporal', page: 'corporal.html', price: '$16.000', img: 'https://images.pexels.com/photos/3373739/pexels-photo-3373739.jpeg?w=600&h=600&fit=crop',  tags: 'crema corporal hidratante suave body locion' },
  { name: 'Exfoliante Corporal',        cat: 'Corporal', page: 'corporal.html', price: '$36.000', img: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?w=600&h=600&fit=crop',  tags: 'exfoliante corporal scrub suave celulas muertas' },
  { name: 'Crema de Manos',             cat: 'Corporal', page: 'corporal.html', price: '$5.400',  img: 'https://images.pexels.com/photos/5632396/pexels-photo-5632396.jpeg?w=600&h=600&fit=crop', tags: 'crema manos nutre suaviza hand cream' },
  { name: 'Hidratante Corporal',        cat: 'Corporal', page: 'corporal.html', price: '$19.000', img: 'https://images.pexels.com/photos/3762876/pexels-photo-3762876.jpeg?w=600&h=600&fit=crop',  tags: 'hidratante corporal locion suave absorcion rapida' },

  // ── CABELLO ──────────────────────────────────────────────
  { name: 'Shampoo Nutritivo',            cat: 'Cabello', page: 'cabello.html', price: '$28.000', img: 'https://images.pexels.com/photos/4465831/pexels-photo-4465831.jpeg?w=600&h=600&fit=crop',    tags: 'shampoo nutritivo cabello lavar pelo' },
  { name: 'Acondicionador Reparador',     cat: 'Cabello', page: 'cabello.html', price: '$26.000', img: 'https://images.pexels.com/photos/3762876/pexels-photo-3762876.jpeg?w=600&h=600&fit=crop',     tags: 'acondicionador reparador cabello suavizante' },
  { name: 'Mascarilla Capilar Intensiva', cat: 'Cabello', page: 'cabello.html', price: '$32.000', img: 'https://images.pexels.com/photos/2697787/pexels-photo-2697787.jpeg?w=600&h=600&fit=crop', tags: 'mascarilla capilar intensiva tratamiento pelo dañado' },
  { name: 'Aceite Capilar Brillo',        cat: 'Cabello', page: 'cabello.html', price: '$22.000', img: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?w=600&h=600&fit=crop', tags: 'aceite capilar brillo frizz serum pelo' },

  // ── BROCHAS ──────────────────────────────────────────────
  { name: 'Set de Brochas Sandía ×10',  cat: 'Brochas', page: 'brochas.html', price: '$104.000', img: 'https://images.pexels.com/photos/3762876/pexels-photo-3762876.jpeg?w=600&h=600&fit=crop',   tags: 'set brochas sandia 10 kit maquillaje aplicar' },
  { name: 'Kit Brochas Bubblegum ×10',  cat: 'Brochas', page: 'brochas.html', price: '$90.000',  img: 'https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?w=600&h=600&fit=crop', tags: 'kit brochas bubblegum 10 profesional set' },
  { name: 'Kit Brochas Candy ×30',      cat: 'Brochas', page: 'brochas.html', price: '$184.000', img: 'https://images.pexels.com/photos/3762876/pexels-photo-3762876.jpeg?w=600&h=600&fit=crop',     tags: 'kit brochas candy 30 set completo profesional' },
  { name: 'Kit Brochas Sunshine ×10',   cat: 'Brochas', page: 'brochas.html', price: '$60.000',  img: 'https://images.pexels.com/photos/2697787/pexels-photo-2697787.jpeg?w=600&h=600&fit=crop',  tags: 'kit brochas sunshine 10 versatiles precision' },
  { name: 'Kit Brochas Eclipse ×10',    cat: 'Brochas', page: 'brochas.html', price: '$64.000',  img: 'https://images.pexels.com/photos/939836/pexels-photo-939836.jpeg?w=600&h=600&fit=crop',   tags: 'kit brochas eclipse 10 ojos sombras difuminar' },

  // ── ACCESORIOS ───────────────────────────────────────────
  { name: 'Espejo Mini',              cat: 'Accesorios', page: 'accesorios.html', price: '$11.800', img: 'https://images.pexels.com/photos/2697787/pexels-photo-2697787.jpeg?w=600&h=600&fit=crop',   tags: 'espejo mini bolsillo retoques portatil compacto' },
  { name: 'Tijeras Mini',             cat: 'Accesorios', page: 'accesorios.html', price: '$8.400',  img: 'https://images.pexels.com/photos/3373739/pexels-photo-3373739.jpeg?w=600&h=600&fit=crop',  tags: 'tijeras mini precision cejas retoques detalle' },
  { name: 'Borla Circular ×4',        cat: 'Accesorios', page: 'accesorios.html', price: '$13.800', img: 'https://images.pexels.com/photos/3762876/pexels-photo-3762876.jpeg?w=600&h=600&fit=crop',   tags: 'borla circular 4 aplicar polvo esponja suave' },
  { name: 'Parches Hidrogel Ojeras',  cat: 'Accesorios', page: 'accesorios.html', price: '$5.000',  img: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?w=600&h=600&fit=crop',  tags: 'parches hidrogel ojeras ojos bajo ojo' },
  { name: 'Kit Roller Facial',        cat: 'Accesorios', page: 'accesorios.html', price: '$29.800', img: 'https://images.pexels.com/photos/3762876/pexels-photo-3762876.jpeg?w=600&h=600&fit=crop',   tags: 'kit roller facial masaje revitalizar jade cuarzo' },
  { name: 'Kit de Limpieza Facial',   cat: 'Accesorios', page: 'accesorios.html', price: '$19.800', img: 'https://images.pexels.com/photos/4465831/pexels-photo-4465831.jpeg?w=600&h=600&fit=crop', tags: 'kit limpieza facial accesorios ritual skincare' },
];

/* ── Normalise text for accent-insensitive search ── */
function norm(str) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/* ── Highlight matching text ── */
function highlight(text, query) {
  if (!query) return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const rx = new RegExp(`(${escaped})`, 'gi');
  return text.replace(rx, '<mark>$1</mark>');
}

/* ── Search function ── */
function searchProducts(query) {
  const q = norm(query.trim());
  if (!q) return [];
  const words = q.split(/\s+/);
  return CATALOG.filter(p => {
    const haystack = norm(p.name + ' ' + p.cat + ' ' + p.tags);
    return words.every(w => haystack.includes(w));
  });
}

/* ── Render results ── */
function renderResults(results, query) {
  const container = document.getElementById('search-results');
  if (!container) return;

  if (results.length === 0) {
    container.innerHTML = `
      <div class="search-no-results">
        <strong>Sin resultados para "${query}"</strong>
        Intenta con otro término o explora nuestras categorías.
      </div>`;
    return;
  }

  // Group by category
  const groups = {};
  results.forEach(p => {
    if (!groups[p.cat]) groups[p.cat] = [];
    groups[p.cat].push(p);
  });

  let html = '';
  Object.entries(groups).forEach(([cat, items]) => {
    html += `<div class="search-cat-label">${cat}</div>`;
    items.slice(0, 4).forEach(p => {
      html += `
        <a class="search-item" href="${p.page}">
          <img class="search-item-img" src="${p.img}" alt="${p.name}" loading="lazy" />
          <div class="search-item-body">
            <div class="search-item-name">${highlight(p.name, query)}</div>
            <div class="search-item-cat">${p.cat}</div>
          </div>
          <span class="search-item-price">${p.price}</span>
          <button class="search-item-add" onclick="event.preventDefault(); addCart(this,'${p.name.replace(/'/g,"\\'")}','${p.price}')">+ Agregar</button>
        </a>`;
    });
  });

  const total = results.length;
  if (total > 4) {
    html += `<a class="search-see-all" href="mas-vendidos.html">Ver todos los resultados (${total}) →</a>`;
  }

  container.innerHTML = html;
}

/* ── Open / close overlay ── */
function openSearch() {
  const overlay = document.getElementById('search-overlay');
  const input   = document.getElementById('search-input');
  if (!overlay) return;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => input?.focus(), 80);
}

function closeSearch() {
  const overlay = document.getElementById('search-overlay');
  const input   = document.getElementById('search-input');
  if (!overlay) return;
  overlay.classList.remove('open');
  document.body.style.overflow = '';
  if (input) {
    input.value = '';
    const container = document.getElementById('search-results');
    if (container) container.innerHTML = '<p class="search-hint">Escribe para buscar productos…</p>';
  }
}

/* ── Init search (called after DOM is ready) ── */
function initSearch() {
  const btn     = document.getElementById('search-btn');
  const closeBtn= document.getElementById('search-close');
  const overlay = document.getElementById('search-overlay');
  const input   = document.getElementById('search-input');

  if (!btn || !overlay || !input) return;

  btn.addEventListener('click', openSearch);
  closeBtn?.addEventListener('click', closeSearch);

  // Close on backdrop click
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeSearch();
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeSearch();
    // Open with Ctrl+K / Cmd+K
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      overlay.classList.contains('open') ? closeSearch() : openSearch();
    }
  });

  // Live search with debounce
  let debounceTimer;
  input.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const q = input.value.trim();
      if (!q) {
        document.getElementById('search-results').innerHTML =
          '<p class="search-hint">Escribe para buscar productos…</p>';
        return;
      }
      const results = searchProducts(q);
      renderResults(results, q);
    }, 180);
  });

  // Submit on Enter → go to first result
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const q = input.value.trim();
      if (!q) return;
      const results = searchProducts(q);
      if (results.length > 0) {
        window.location.href = results[0].page;
      }
    }
  });
}

// Export for app.js to call after DOM ready
window.initSearch = initSearch;
