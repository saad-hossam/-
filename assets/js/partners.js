/* ============================================================
   MedCore — partners.js
   Partner data, filter tabs, card rendering, detail modal
   ============================================================ */

/* ── PARTNER DATA ─────────────────────────────────────────── */
const PARTNERS = [
  {
    id: 1,
    name: 'Siemens Healthineers',
    category: 'Imaging',
    country: 'Germany',
    since: '2008',
    image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=800&q=80',
    desc: 'A global leader in medical imaging, laboratory diagnostics, and advanced therapies. Siemens Healthineers products are installed in leading hospitals across 70+ countries, setting the standard in diagnostic precision.',
    longDesc: 'Our partnership with Siemens Healthineers spans over 16 years and covers the full diagnostic imaging portfolio — MRI, CT, X-Ray, Ultrasound, and Molecular Imaging. As an exclusive regional distributor, MedCore provides installation, calibration, and 24/7 service support for every Siemens system in our territory.',
    products: ['3T MRI Systems', '64/128-Slice CT Scanners', 'Digital X-Ray', 'Ultrasound Platforms', 'PET/CT Systems', 'AI-Rad Companion'],
    tags: ['MRI', 'CT', 'X-Ray', 'Ultrasound'],
    authorized: true,
    featured: true
  },
  {
    id: 2,
    name: 'Philips Healthcare',
    category: 'Imaging',
    country: 'Netherlands',
    since: '2010',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80',
    desc: 'Philips is a world leader in health technology, focused on improving people\'s health and enabling better outcomes across the health continuum.',
    longDesc: 'MedCore is an authorized Philips partner for diagnostic imaging and patient monitoring systems. Our engineers are certified by Philips for installation and service of their flagship imaging systems, ensuring full performance and warranty compliance.',
    products: ['Ingenia MRI', 'IQon CT Scanner', 'EPIQ Ultrasound', 'IntelliVue Monitors', 'Azurion Interventional'],
    tags: ['MRI', 'CT', 'Monitoring', 'Ultrasound'],
    authorized: true,
    featured: true
  },
  {
    id: 3,
    name: 'GE HealthCare',
    category: 'Imaging',
    country: 'USA',
    since: '2005',
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80',
    desc: 'GE HealthCare is a leading global medical technology and digital solutions innovator, delivering integrated solutions across imaging, ultrasound, patient care, and digital health.',
    longDesc: 'One of our longest-standing partnerships, MedCore has distributed and serviced GE imaging systems since 2005. Our team includes GE-certified service engineers for MRI, CT, and ultrasound, with a dedicated spare-parts inventory for next-day response.',
    products: ['Signa MRI', 'Revolution CT', 'Voluson Ultrasound', 'CARESCAPE Monitors', 'Vscan Pocket Ultrasound'],
    tags: ['MRI', 'CT', 'Ultrasound', 'Critical Care'],
    authorized: true,
    featured: true
  },
  {
    id: 4,
    name: 'Medtronic',
    category: 'Critical Care',
    country: 'Ireland',
    since: '2012',
    image: 'https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?w=800&q=80',
    desc: 'Medtronic is one of the largest medical device companies in the world, specializing in therapies for cardiovascular, neurological, and critical care conditions.',
    longDesc: 'MedCore represents Medtronic for critical care and ventilation products. Our clinical specialists are trained by Medtronic to provide hands-on training and technical support for hospital ICU departments. We carry full inventory of Medtronic ventilators and monitoring systems.',
    products: ['Puritan Bennett Ventilators', 'NELLCOR Pulse Oximetry', 'BIS Brain Monitoring', 'Patient-Warming Systems'],
    tags: ['Ventilators', 'ICU', 'Monitoring', 'Neurology'],
    authorized: true,
    featured: true
  },
  {
    id: 5,
    name: 'Roche Diagnostics',
    category: 'Laboratory',
    country: 'Switzerland',
    since: '2014',
    image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=800&q=80',
    desc: 'Roche is the world\'s largest biotech company and a leader in in-vitro diagnostics. Their laboratory systems are the gold standard in clinical chemistry and hematology.',
    longDesc: 'The MedCore–Roche partnership focuses on laboratory automation and point-of-care diagnostics. We supply, install, and service Roche analyzers for hospital clinical laboratories and large diagnostic centers, including reagent supply chain management.',
    products: ['cobas Analyzers', 'ACCU-CHEK POC', 'Ventana Tissue Diagnostics', 'NAVIFY Digital Pathology', 'Elecsys Immunoassay'],
    tags: ['Lab', 'POC', 'Hematology', 'Chemistry'],
    authorized: true,
    featured: true
  },
  {
    id: 6,
    name: 'Stryker',
    category: 'Surgical',
    country: 'USA',
    since: '2016',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&q=80',
    desc: 'Stryker is a global leader in medical technologies including reconstructive, medical and surgical, and neurotechnology and spine products.',
    longDesc: 'MedCore distributes Stryker\'s surgical suite products across our region, including operating tables, surgical lights, and endoscopy systems. Our application specialists provide on-site training and technical support for operating theater staff.',
    products: ['Surgical Lights', 'Operating Tables', '1588 Endoscopy', 'PINPOINT Fluorescence', 'SurgiCount Safety'],
    tags: ['Surgical', 'OR Equipment', 'Endoscopy'],
    authorized: true,
    featured: false
  },
  {
    id: 7,
    name: 'Olympus Medical',
    category: 'Surgical',
    country: 'Japan',
    since: '2013',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
    desc: 'Olympus is a global leader in optical and digital technology, with a strong focus on medical endoscopy, surgical products, and medical imaging systems.',
    longDesc: 'MedCore is the authorized Olympus partner for medical endoscopy systems in our territory. Our endoscopy specialists are certified by Olympus and provide full installation, staff training, and repair services for all Olympus flexible and rigid endoscope systems.',
    products: ['EVIS LUCERA Endoscopes', 'VISERA Surgical Imaging', 'MAJ-2153 Processors', 'Flexible Endoscopes', 'Reprocessing Systems'],
    tags: ['Endoscopy', 'Surgical', 'Imaging'],
    authorized: true,
    featured: false
  },
  {
    id: 8,
    name: 'Mindray',
    category: 'Monitoring',
    country: 'China',
    since: '2011',
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&q=80',
    desc: 'Mindray is one of the world\'s leading providers of medical devices and solutions in patient monitoring, in-vitro diagnostics, and medical imaging.',
    longDesc: 'Our Mindray partnership covers patient monitoring and in-vitro diagnostics. Mindray systems offer premium performance at accessible price points, making them ideal for mid-tier hospital environments. MedCore maintains a dedicated Mindray service center with full spare-parts inventory.',
    products: ['mEC Series Monitors', 'BeneVision N Series', 'DC-X Ultrasound', 'BC Series Hematology', 'BS Biochemistry Analyzers'],
    tags: ['Monitoring', 'Ultrasound', 'Lab'],
    authorized: true,
    featured: false
  },
];

const CATEGORIES = ['All', 'Imaging', 'Critical Care', 'Laboratory', 'Surgical', 'Monitoring'];

/* ── RENDER ───────────────────────────────────────────────── */
function renderPartners(filter) {
  const grid = document.getElementById('partnersGrid');
  if (!grid) return;

  const list = filter === 'All' ? PARTNERS : PARTNERS.filter(p => p.category === filter);

  grid.innerHTML = list.map(p => `
    <div class="col-md-6 col-lg-4 partner-item fade-up" data-category="${p.category}">
      <div class="partner-card h-100">
        <div class="pc-accent-bar"></div>
        <div class="pc-image">
          <img src="${p.image}" alt="${p.name}" loading="lazy"/>
          <div class="pc-overlay"></div>
          <div class="pc-country"><i class="bi bi-geo-alt-fill"></i>${p.country}</div>
        </div>
        <div class="pc-body">
          <div class="pc-category">${p.category}</div>
          <h3 class="pc-name">${p.name}</h3>
          <p class="pc-desc">${p.desc}</p>
          <div class="pc-tags">
            ${p.tags.map(t => `<span class="pc-tag">${t}</span>`).join('')}
          </div>
          <div class="pc-footer">
            <span class="pc-since"><i class="bi bi-calendar3"></i>Partner since ${p.since}</span>
            <button class="pc-link" onclick="openPartnerModal(${p.id})">
              View Details <i class="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    </div>`).join('');

  // Trigger reveal
  requestAnimationFrame(() => {
    grid.querySelectorAll('.fade-up').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 80);
    });
  });

  // Update count
  const countEl = document.getElementById('partnerCount');
  if (countEl) countEl.textContent = list.length;
}

/* ── FILTER TABS ──────────────────────────────────────────── */
(function initFilters() {
  const bar = document.getElementById('filterBar');
  if (!bar) return;

  // Build tabs
  bar.innerHTML = CATEGORIES.map(cat => {
    const count = cat === 'All' ? PARTNERS.length : PARTNERS.filter(p => p.category === cat).length;
    return `
      <button class="f-tab ${cat === 'All' ? 'active' : ''}" data-cat="${cat}" onclick="filterPartners('${cat}', this)">
        ${cat} <span class="f-count">${count}</span>
      </button>`;
  }).join('');

  renderPartners('All');
})();

window.filterPartners = function(cat, btn) {
  document.querySelectorAll('.f-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  renderPartners(cat);
};

/* ── PARTNER MODAL ────────────────────────────────────────── */
window.openPartnerModal = function(id) {
  const p = PARTNERS.find(x => x.id === id);
  if (!p) return;

  const modal = document.getElementById('partnerModal');

  modal.innerHTML = `
    <div class="partner-modal" onclick="event.stopPropagation()">
      <div class="pm-header">
        <img src="${p.image}" alt="${p.name}"/>
        <div class="pm-header-overlay">
          <div>
            <div class="cat">${p.category} · ${p.country}</div>
            <h2>${p.name}</h2>
          </div>
        </div>
        <button class="pm-close" onclick="closePartnerModal()"><i class="bi bi-x"></i></button>
      </div>
      <div class="pm-body">
        <p class="pm-desc">${p.longDesc}</p>

        <div class="pm-meta-grid">
          <div class="pm-meta-item">
            <div class="label">Partner Since</div>
            <div class="value">${p.since}</div>
          </div>
          <div class="pm-meta-item">
            <div class="label">Category</div>
            <div class="value">${p.category}</div>
          </div>
          <div class="pm-meta-item">
            <div class="label">Authorized</div>
            <div class="value" style="color:var(--teal)">${p.authorized ? '✓ Yes' : 'No'}</div>
          </div>
        </div>

        <div class="pm-products">
          <h6>Products &amp; Solutions</h6>
          <div class="pm-product-list">
            ${p.products.map(pr => `<span class="pm-product-pill">${pr}</span>`).join('')}
          </div>
        </div>

        <div class="pm-actions">
          <a href="contact.html" class="btn-med">Request a Demo</a>
          <a href="equipment.html" class="btn-out" style="border-color:var(--teal);color:var(--teal);padding:13px 28px">View Equipment</a>
        </div>
      </div>
    </div>`;

  const backdrop = document.getElementById('partnerBackdrop');
  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
};

window.closePartnerModal = function() {
  document.getElementById('partnerBackdrop').classList.remove('open');
  document.body.style.overflow = '';
};

/* ── CLOSE ON BACKDROP CLICK ──────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const backdrop = document.getElementById('partnerBackdrop');
  if (backdrop) backdrop.addEventListener('click', closePartnerModal);

  // Marquee ticker — pause on hover
  const track = document.querySelector('.marquee-track');
  if (track) {
    track.addEventListener('mouseenter', () => track.style.animationPlayState = 'paused');
    track.addEventListener('mouseleave', () => track.style.animationPlayState = 'running');
  }

  // Scroll reveal
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-up, .reveal').forEach(el => obs.observe(el));
});
