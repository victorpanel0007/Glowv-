/* =========================================================
   GLOWVÉ BEAUTY – filters.js
   Filtrado real por subcategoría, precio y ordenamiento
   ========================================================= */

// Cada tarjeta necesita data-attributes para filtrar.
// Este script los lee y aplica los filtros dinámicamente.

function initFilters() {
  const grid     = document.querySelector('.products-grid-cat');
  const countEl  = document.querySelector('.cat-count strong');
  if (!grid) return; // no estamos en una página de categoría

  // ── Leer todos los data-* de las tarjetas ──────────────
  const allCards = Array.from(grid.querySelectorAll('.pcard'));

  // ── Referencias a controles ───────────────────────────
  const catChecks   = document.querySelectorAll('.filter-group[data-filter="cat"] input[type="checkbox"]');
  const priceChecks = document.querySelectorAll('.filter-group[data-filter="price"] input[type="checkbox"]');
  const sortSelect  = document.querySelector('.filter-select');

  // ── Función principal de filtrado ─────────────────────
  function applyFilters() {
    // Categorías activas — solo las que tienen value no vacío
    const activeCats = Array.from(catChecks)
      .filter(c => c.checked && c.value && c.value.trim() !== '')
      .map(c => c.value.trim());

    // Rangos de precio activos
    const activePrices = Array.from(priceChecks)
      .filter(c => c.checked && c.value && c.value.trim() !== '')
      .map(c => c.value.trim());

    let visible = allCards.filter(card => {
      const cardCat   = (card.dataset.cat   || '').trim();
      const cardPrice = parseInt(card.dataset.price || '0', 10);

      // Si no hay ninguna categoría con value definido → mostrar todo
      const hasCatValues = Array.from(catChecks).some(c => c.value && c.value.trim() !== '');

      // Filtro subcategoría
      const catOk = !hasCatValues || activeCats.length === 0 || activeCats.includes(cardCat);

      // Filtro precio
      let priceOk = activePrices.length === 0;
      if (!priceOk) {
        activePrices.forEach(range => {
          if (range === 'low'  && cardPrice < 15000)                        priceOk = true;
          if (range === 'mid'  && cardPrice >= 15000 && cardPrice <= 30000) priceOk = true;
          if (range === 'high' && cardPrice > 30000)                        priceOk = true;
        });
      }

      return catOk && priceOk;
    });

    // Ordenar
    const sort = sortSelect ? sortSelect.value : '';
    if (sort === 'asc')     visible.sort((a,b) => parseInt(a.dataset.price) - parseInt(b.dataset.price));
    if (sort === 'desc')    visible.sort((a,b) => parseInt(b.dataset.price) - parseInt(a.dataset.price));
    if (sort === 'rating')  visible.sort((a,b) => parseFloat(b.dataset.rating||0) - parseFloat(a.dataset.rating||0));
    if (sort === 'new')     visible.reverse(); // los últimos añadidos primero

    // Ocultar todos, luego mostrar los que pasan el filtro
    allCards.forEach(card => {
      card.style.display = 'none';
      card.classList.remove('fi', 'vis');
    });

    visible.forEach((card, i) => {
      card.style.display = '';
      // re-animar entrada
      card.style.opacity = '0';
      card.style.transform = 'translateY(16px)';
      card.style.transition = 'opacity .35s ease, transform .35s ease';
      card.style.transitionDelay = `${i * 0.04}s`;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        });
      });
    });

    // Actualizar contador
    if (countEl) countEl.textContent = visible.length;

    // Mensaje si no hay resultados
    let noMsg = grid.parentElement.querySelector('.no-results-msg');
    if (visible.length === 0) {
      if (!noMsg) {
        noMsg = document.createElement('p');
        noMsg.className = 'no-results-msg';
        noMsg.style.cssText = 'text-align:center;padding:40px 0;color:#6b6b6b;font-size:.9rem;grid-column:1/-1;';
        noMsg.textContent = 'No hay productos con estos filtros. Prueba otra combinación.';
        grid.after(noMsg);
      }
    } else {
      noMsg?.remove();
    }
  }

  // ── Escuchar cambios ──────────────────────────────────
  catChecks.forEach(c   => c.addEventListener('change', applyFilters));
  priceChecks.forEach(c => c.addEventListener('change', applyFilters));
  sortSelect?.addEventListener('change', applyFilters);

  // Ejecutar una vez al cargar para respetar el estado inicial
  applyFilters();
}

window.initFilters = initFilters;
