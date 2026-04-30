/* ============================================================
   aacmi — equipment.js
   Equipment listing page: filter, search, view toggle, render
   + URL ?cat= parameter support from categories page
   ============================================================ */

(function () {
  const grid       = document.getElementById('equipGrid');
  const filterBar  = document.getElementById('equipFilterBar');
  const searchInp  = document.getElementById('equipSearch');
  const countEl    = document.getElementById('equipCount');
  const viewGrid   = document.getElementById('viewGrid');
  const viewList   = document.getElementById('viewList');
  const pager      = document.getElementById('equipPager');

  if (!grid) return;

  /* ── Read ?cat= URL param so category links work ────────── */
  const urlParams   = new URLSearchParams(window.location.search);
  const urlCat      = urlParams.get('cat') || 'All';

  let activeFilter = urlCat;
  let searchQuery  = '';
  let viewMode     = 'grid'; // 'grid' | 'list'
  let currentPage  = 1;
  const PER_PAGE   = 6;

  /* ── BUILD FILTER TABS ──────────────────────────────────── */
  function getCatDisplayName(cat) {
    if (cat === 'All') return window.translations[window.currentLang]['equip.all'] || 'All';
    const catData = CATEGORIES_DATA.find(c => c.equipFilter === cat);
    if (!catData) return cat;
    return window.currentLang === 'ar' ? catData.nameAr : catData.name;
  }
  filterBar.innerHTML = EQUIP_CATEGORIES.map(cat => {
    const count = cat === 'All' ? EQUIPMENT.length : EQUIPMENT.filter(e => e.category === cat).length;
    const isActive = cat === activeFilter;
    const displayName = getCatDisplayName(cat);
    return `<button class="ftab ${isActive ? 'active' : ''}"
      data-cat="${cat}">${displayName} <span class="ftab-count">${count}</span></button>`;
  }).join('');

  window.equipUpdateFilters = function() {
    filterBar.innerHTML = EQUIP_CATEGORIES.map(cat => {
      const count = cat === 'All' ? EQUIPMENT.length : EQUIPMENT.filter(e => e.category === cat).length;
      const isActive = cat === activeFilter;
      const displayName = getCatDisplayName(cat);
      return `<button class="ftab ${isActive ? 'active' : ''}"
        data-cat="${cat}">${displayName} <span class="ftab-count">${count}</span></button>`;
    }).join('');
    // Reattach events
    filterBar.querySelectorAll('.ftab').forEach(btn => {
      btn.addEventListener('click', () => {
        filterBar.querySelectorAll('.ftab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeFilter = btn.dataset.cat;
        currentPage = 1;
        render();
        const newUrl = activeFilter === 'All'
          ? window.location.pathname
          : window.location.pathname + '?cat=' + encodeURIComponent(activeFilter);
        history.replaceState(null, '', newUrl);
      });
    });
  };

  filterBar.querySelectorAll('.ftab').forEach(btn => {
    btn.addEventListener('click', () => {
      filterBar.querySelectorAll('.ftab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.cat;
      currentPage = 1;
      render();
      /* Update URL without reload so browser back works */
      const newUrl = activeFilter === 'All'
        ? window.location.pathname
        : window.location.pathname + '?cat=' + encodeURIComponent(activeFilter);
      history.replaceState(null, '', newUrl);
    });
  });

  /* ── Update page hero if a category is pre-selected ─────── */
  if (activeFilter !== 'All' && window.CATEGORIES_DATA) {
    const catData = CATEGORIES_DATA.find(c => c.equipFilter === activeFilter);
    if (catData) {
      const heroH1 = document.querySelector('.ph h1');
      if (heroH1) heroH1.innerHTML = catData.name + ' <em>Equipment</em>';
      const eyebrow = document.querySelector('.ph-eyebrow span');
      if (eyebrow) eyebrow.textContent = catData.name;
    }
  }

  /* ── SEARCH ─────────────────────────────────────────────── */
  if (searchInp) {
    searchInp.addEventListener('input', () => {
      searchQuery = searchInp.value.trim().toLowerCase();
      currentPage = 1;
      render();
    });
  }

  /* ── VIEW TOGGLE ────────────────────────────────────────── */
  if (viewGrid) {
    viewGrid.addEventListener('click', () => {
      viewMode = 'grid';
      viewGrid.classList.add('active');
      viewList.classList.remove('active');
      render();
    });
  }
  if (viewList) {
    viewList.addEventListener('click', () => {
      viewMode = 'list';
      viewList.classList.add('active');
      viewGrid.classList.remove('active');
      render();
    });
  }

  /* ── FILTER DATA ────────────────────────────────────────── */
  function getFiltered() {
    return EQUIPMENT.filter(e => {
      const catOk   = activeFilter === 'All' || e.category === activeFilter;
      const srchOk  = !searchQuery
        || e.name.toLowerCase().includes(searchQuery)
        || e.brand.toLowerCase().includes(searchQuery)
        || e.category.toLowerCase().includes(searchQuery)
        || e.tags.some(t => t.toLowerCase().includes(searchQuery));
      return catOk && srchOk;
    });
  }

  /* ── RENDER GRID CARD ───────────────────────────────────── */
  function gridCard(e, viewDetails, newText) {
    return `
    <div class="col-md-6 col-lg-4 card-appear">
      <a href="equipment-detail.html?id=${e.id}" class="ecard h-100">
        <div class="ecard-img">
          <img src="${e.thumb}" alt="${e.name}" loading="lazy"/>
          <span class="ecard-cat">${e.category}</span>
          ${e.isNew ? `<span class="ecard-new">${newText}</span>` : ''}
        </div>
        <div class="ecard-body">
          <div class="ecard-brand">${e.brand}</div>
          <h3 class="ecard-name">${e.name}</h3>
          <p class="ecard-desc">${e.shortDesc}</p>
          <div class="ecard-tags">${e.tags.slice(0,3).map(t=>`<span class="ecard-tag">${t}</span>`).join('')}</div>
          <span class="ecard-link">${viewDetails} <i class="bi bi-arrow-right"></i></span>
        </div>
      </a>
    </div>`;
  }

  /* ── RENDER LIST CARD ───────────────────────────────────── */
  function listCard(e, viewDetails, newText) {
    return `
    <div class="col-12 card-appear">
      <a href="equipment-detail.html?id=${e.id}" class="ecard-list">
        <div class="el-img">
          <img src="${e.thumb}" alt="${e.name}" loading="lazy"/>
          ${e.isNew ? `<span class="ecard-new" style="position:absolute;top:10px;left:10px;">${newText}</span>` : ''}
        </div>
        <div class="el-body">
          <div class="el-info">
            <div class="ecard-brand">${e.brand} · ${e.category}</div>
            <h3 class="ecard-name" style="font-size:1.35rem;">${e.name}</h3>
            <p class="ecard-desc" style="margin-bottom:12px;">${e.shortDesc}</p>
            <div class="ecard-tags">${e.tags.map(t=>`<span class="ecard-tag">${t}</span>`).join('')}</div>
          </div>
          <div class="el-action">
            <span class="btn-med" style="padding:.75rem 1.6rem;font-size:.85rem;">${viewDetails}</span>
          </div>
        </div>
      </a>
    </div>`;
  }

  /* ── PAGINATION ─────────────────────────────────────────── */
  function renderPager(total, page) {
    const pages = Math.ceil(total / PER_PAGE);
    if (pages <= 1) { pager.innerHTML = ''; return; }

    let html = `<button class="pg-btn arrow" onclick="equipPage(${Math.max(1,page-1)})"><i class="bi bi-chevron-left"></i></button>`;
    for (let i = 1; i <= pages; i++) {
      html += `<button class="pg-btn ${i===page?'active':''}" onclick="equipPage(${i})">${i}</button>`;
    }
    html += `<button class="pg-btn arrow" onclick="equipPage(${Math.min(pages,page+1)})"><i class="bi bi-chevron-right"></i></button>`;
    pager.innerHTML = html;
  }

  window.equipPage = function(p) { currentPage = p; render(); window.scrollTo({ top: 400, behavior: 'smooth' }); };

  /* ── MAIN RENDER ────────────────────────────────────────── */
  function render() {
    const filtered = getFiltered();
    const total    = filtered.length;
    const start    = (currentPage - 1) * PER_PAGE;
    const page     = filtered.slice(start, start + PER_PAGE);

    const productsText = window.translations[window.currentLang]['equip.products'] || 'products';
    if (countEl) countEl.innerHTML = `<strong>${total}</strong> ${productsText}`;

    if (!page.length) {
      const noEquip = window.translations[window.currentLang]['equip.noEquipment'] || 'No equipment found';
      const tryAdjust = window.translations[window.currentLang]['equip.tryAdjust'] || 'Try adjusting your search or filter.';
      grid.innerHTML = `<div class="col-12"><div class="empty-state"><div class="empty-icon"><i class="bi bi-search"></i></div><h5>${noEquip}</h5><p>${tryAdjust}</p></div></div>`;
      renderPager(0, 1);
      return;
    }

    const viewDetails = window.translations[window.currentLang]['equip.viewDetails'];
    const newText = window.translations[window.currentLang]['equip.new'];
    grid.innerHTML = (viewMode === 'grid')
      ? page.map(e => gridCard(e, viewDetails, newText)).join('')
      : page.map(e => listCard(e, viewDetails, newText)).join('');

    renderPager(total, currentPage);

    /* stagger appearance */
    requestAnimationFrame(() => {
      grid.querySelectorAll('.card-appear').forEach((el, i) => {
        setTimeout(() => el.classList.add('in'), i * 70);
      });
    });
  }

  render();
})();
