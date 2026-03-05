/* ============================================================
   MedCore — equipment-detail.js
   Equipment detail page logic
   ============================================================ */

(function () {
  const params = new URLSearchParams(window.location.search);
  const id     = +params.get('id') || 1;
  const item   = getEquipmentById(id);

  if (!item) {
    document.getElementById('edName').textContent = 'Product Not Found';
    return;
  }

  /* ── SET BASIC INFO ──────────────────────────────────────── */
  document.title = `${item.name} — MedCore`;
  document.getElementById('edCategoryBc').textContent  = item.category;
  document.getElementById('edNameBc').textContent      = item.name;
  document.getElementById('edCategory').textContent    = item.category;
  document.getElementById('edName').textContent        = item.name;
  document.getElementById('edBrandName').textContent   = item.brand;
  document.getElementById('edDesc').textContent        = item.shortDesc;
  document.getElementById('edBodyText').innerHTML      = item.longDesc;

  /* ── TAGS ────────────────────────────────────────────────── */
  const tagsEl = document.getElementById('edTags');
  if (tagsEl) tagsEl.innerHTML = item.tags.map(t => `<span class="ed-tag">${t}</span>`).join('');

  /* ── SPEC STRIP ──────────────────────────────────────────── */
  const specsEl = document.getElementById('edSpecStrip');
  if (specsEl) {
    specsEl.innerHTML = item.specs.map(s => `
      <div class="spec-row">
        <span class="spec-key">${s.key}</span>
        <span class="spec-val">${s.val}</span>
      </div>`).join('');
  }

  /* ── FULL SPEC TABLE ─────────────────────────────────────── */
  const fullSpecEl = document.getElementById('edFullSpecs');
  if (fullSpecEl) {
    let html = '<table class="full-spec-table"><thead><tr><th>Parameter</th><th>Value</th></tr></thead><tbody>';
    item.fullSpecs.forEach(group => {
      html += `<tr class="spec-group-header"><td colspan="2">${group.group}</td></tr>`;
      group.rows.forEach(([k, v]) => {
        html += `<tr><td>${k}</td><td>${v}</td></tr>`;
      });
    });
    html += '</tbody></table>';
    fullSpecEl.innerHTML = html;
  }

  /* ── DOCUMENTS ───────────────────────────────────────────── */
  const docsEl = document.getElementById('edDocs');
  if (docsEl) {
    docsEl.innerHTML = item.documents.map(d => `
      <a href="#" class="doc-item" onclick="event.preventDefault()">
        <div class="doc-icon"><i class="bi bi-file-earmark-pdf"></i></div>
        <div class="doc-info">
          <h6>${d.name}</h6>
          <p>${d.type} · ${d.size}</p>
        </div>
        <div class="doc-dl"><i class="bi bi-download"></i></div>
      </a>`).join('');
  }

  /* ── GALLERY ─────────────────────────────────────────────── */
  const images = item.images;
  let activeImg = 0;

  const mainImg  = document.getElementById('edMainImg');
  const thumbsEl = document.getElementById('edThumbs');
  const zoomBtn  = document.getElementById('edZoom');

  function setImage(idx) {
    activeImg   = idx;
    mainImg.src = images[idx].src;
    mainImg.alt = images[idx].caption;
    thumbsEl.querySelectorAll('.ed-thumb').forEach((t, i) => t.classList.toggle('active', i === idx));
  }

  /* build thumbs */
  if (thumbsEl) {
    thumbsEl.innerHTML = images.map((img, i) => `
      <div class="ed-thumb ${i===0?'active':''}" onclick="edSetImg(${i})">
        <img src="${img.src}" alt="${img.caption}" loading="lazy"/>
      </div>`).join('');
  }

  window.edSetImg = function(idx) { setImage(idx); };

  setImage(0);

  /* ── LIGHTBOX ────────────────────────────────────────────── */
  const lb    = document.getElementById('edLightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCap');

  function lbShow(idx) {
    activeImg   = idx;
    lbImg.style.opacity = '0';
    setTimeout(() => {
      lbImg.src = images[idx].src;
      lbCap.textContent = `${images[idx].caption}  —  ${idx + 1} / ${images.length}`;
      lbImg.style.opacity = '1';
    }, 120);
  }

  if (zoomBtn)  zoomBtn.addEventListener('click',  () => { lb.classList.add('open'); lbShow(activeImg); document.body.style.overflow = 'hidden'; });
  if (mainImg)  mainImg.addEventListener('click',  () => { lb.classList.add('open'); lbShow(activeImg); document.body.style.overflow = 'hidden'; });

  window.lbClose = function () { lb.classList.remove('open'); document.body.style.overflow = ''; };
  window.lbPrev  = function (e) { e.stopPropagation(); lbShow((activeImg - 1 + images.length) % images.length); };
  window.lbNext  = function (e) { e.stopPropagation(); lbShow((activeImg + 1) % images.length); };

  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape')     lbClose();
    if (e.key === 'ArrowLeft')  lbShow((activeImg - 1 + images.length) % images.length);
    if (e.key === 'ArrowRight') lbShow((activeImg + 1) % images.length);
  });

  /* ── TABS ────────────────────────────────────────────────── */
  document.querySelectorAll('.ed-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.ed-tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.ed-tab-pane').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.add('active');
    });
  });

  /* ── RELATED EQUIPMENT ───────────────────────────────────── */
  const relGrid = document.getElementById('relatedGrid');
  if (relGrid) {
    const related = getRelated(id);
    if (related.length) {
      relGrid.innerHTML = related.map(e => `
        <div class="col-md-4">
          <a href="equipment-detail.html?id=${e.id}" class="ecard h-100">
            <div class="ecard-img">
              <img src="${e.thumb}" alt="${e.name}" loading="lazy"/>
              <span class="ecard-cat">${e.category}</span>
              ${e.isNew ? '<span class="ecard-new">New</span>' : ''}
            </div>
            <div class="ecard-body">
              <div class="ecard-brand">${e.brand}</div>
              <h3 class="ecard-name">${e.name}</h3>
              <p class="ecard-desc">${e.shortDesc}</p>
              <span class="ecard-link">View Details <i class="bi bi-arrow-right"></i></span>
            </div>
          </a>
        </div>`).join('');
    } else {
      document.getElementById('relatedSection').style.display = 'none';
    }
  }

  /* ── SCROLL REVEAL ───────────────────────────────────────── */
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.card-appear').forEach(el => obs.observe(el));
})();
