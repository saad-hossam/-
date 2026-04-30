/* ============================================================
   aacmi — news.js
   News section + News Detail page functionality
   ============================================================ */

/* ── NEWS DATA ────────────────────────────────────────────── */
const NEWS_DATA = [
  {
    id: 1,
    category: 'Product Launch',
    categoryAr: 'إطلاق منتج',
    title: 'aacmi Introduces Next-Generation 3T MRI Scanner with AI Diagnostics',
    titleAr: 'ميدكور تقدم جهاز الرنين المغناطيسي 3T من الجيل التالي مع التشخيص بالذكاء الاصطناعي',
    desc:  'Our latest MRI platform combines ultra-high-field imaging with real-time AI-assisted diagnostics, cutting scan times by 40%.',
    descAr: 'منصتنا الأحدث للرنين المغناطيسي تجمع بين التصوير عالي الحقل والتشخيص المساعد بالذكاء الاصطناعي في الوقت الفعلي، مما يقلل من أوقات الفحص بنسبة 40%.',
    date:  'December 12, 2024',
    views: '4.2K',
    readTime: '5 min read',
    thumb: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=900&q=80',
    hasVideo: true,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    body: `
      <p class="lead-text">The medical imaging landscape is undergoing a profound transformation, and aacmi is at the forefront of this revolution with the introduction of our most advanced MRI scanner to date.</p>
      <p>Our engineering teams have spent three years developing this platform, integrating machine learning algorithms directly into the scanner's firmware. The result is a system that not only captures images of unprecedented clarity but interprets them in real time.</p>
      <h3>AI-Powered Workflow Integration</h3>
      <p>At the core of the new scanner is our proprietary NeuraScan™ AI engine, trained on over 2 million anonymized clinical scans. The system can flag anomalies, prioritize urgent findings, and even suggest differential diagnoses — all within seconds of scan completion.</p>
      <blockquote>"This is not just an incremental improvement. The combination of field strength and AI integration represents a generational leap in what hospitals can achieve." — Dr. Youssef Ibrahim, Head of Radiology</blockquote>
      <p>The system's whisper-quiet bore design reduces patient anxiety significantly, while the adaptive gradient system has cut average scan times by 40% without compromising image resolution. For pediatric and claustrophobic patients, this is a game-changing improvement.</p>
      <h3>Technical Specifications at a Glance</h3>
      <p>The scanner boasts a 70cm bore diameter, a peak gradient strength of 80 mT/m, and a slew rate of 200 T/m/s. Its helium-free magnet design eliminates the single largest maintenance concern for most radiology departments.</p>
      <p>aacmi will be rolling out installations across partner hospitals in Egypt, Saudi Arabia, and the UAE starting Q1 2025, with full regional availability by mid-year.</p>
    `,
    bodyAr: `
      <p class="lead-text">يشهد مجال التصوير الطبي تحولاً عميقاً، وميدكور في طليعة هذه الثورة مع تقديم أكثر أجهزة الرنين المغناطيسي تقدماً حتى الآن.</p>
      <p>قضت فرق الهندسة لدينا ثلاث سنوات في تطوير هذه المنصة، مع دمج خوارزميات التعلم الآلي مباشرة في البرمجيات الثابتة للجهاز. النتيجة هي نظام لا يلتقط صوراً بجودة غير مسبوقة فحسب، بل يفسرها في الوقت الفعلي.</p>
      <h3>دمج سير العمل مدعوم بالذكاء الاصطناعي</h3>
      <p>في قلب الجهاز الجديد محرك NeuraScan™ الذكي الخاص بنا، المدرب على أكثر من مليوني فحص سريري مجهول الهوية. يمكن للنظام تحديد الشذوذ، تحديد الأولويات للنتائج العاجلة، وحتى اقتراح التشخيصات التفريقية — كل ذلك خلال ثوانٍ من اكتمال الفحص.</p>
      <blockquote>"هذا ليس تحسيناً تدريجياً فحسب. يمثل مزيج قوة الحقل ودمج الذكاء الاصطناعي قفزة جيلية في ما يمكن للمستشفيات تحقيقه." — د. يوسف إبراهيم، رئيس قسم الأشعة</blockquote>
      <p>يقلل تصميم الفتحة الهادئة للجهاز من قلق المرضى بشكل كبير، بينما قطع النظام التدرجي التكيفي متوسط أوقات الفحص بنسبة 40% دون المساس بدقة الصورة. بالنسبة للمرضى الأطفال والمصابين بالرهاب من الأماكن المغلقة، هذا تحسين يغير قواعد اللعبة.</p>
      <h3>المواصفات التقنية على نظرة واحدة</h3>
      <p>يتميز الجهاز بقطر فتحة 70 سم، وقوة تدرج ذروة 80 ميغا تيسلا/م، ومعدل دوران 200 تي/م/ث. يلغي تصميم المغناطيس الخالي من الهيليوم أكبر مخاوف الصيانة لمعظم أقسام الأشعة.</p>
      <p>ستقوم ميدكور بطرح عمليات التثبيت عبر مستشفيات الشركاء في مصر والسعودية والإمارات اعتباراً من الربع الأول من عام 2025، مع توفر إقليمي كامل بحلول منتصف العام.</p>
    `,
    gallery: [
      { src: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=900&q=80',  caption: 'MRI Scanner — Wide View' },
      { src: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80',      caption: 'Control Room Interface' },
      { src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80',   caption: 'AI Diagnostic Display' },
      { src: 'https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?w=600&q=80',      caption: 'Scanner Bore — Patient View' },
      { src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80',   caption: 'Technical Team Installation' },
    ],
    videos: [
      {
        title: 'Product Walkthrough: 3T MRI',
        thumb: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=500&q=80',
        duration: '6:24',
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      },
      {
        title: 'AI Diagnostics Live Demo',
        thumb: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=500&q=80',
        duration: '4:10',
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      },
    ],
    tags: ['MRI', 'AI', 'Imaging', 'Product Launch']
  },
  {
    id: 2,
    category: 'Partnership',
    categoryAr: 'شراكة',
    title: 'aacmi Signs Exclusive Distribution Agreement with Siemens Healthineers',
    titleAr: 'ميدكور توقع اتفاقية توزيع حصرية مع سيمنز هيلثينيرز',
    desc:  'A landmark deal covering 14 countries across North Africa and the Levant, expanding our portfolio with Siemens\' full diagnostic imaging range.',
    descAr: 'صفقة تاريخية تغطي 14 دولة عبر شمال أفريقيا والشام، توسع محفظتنا بمجموعة التصوير التشخيصي الكاملة من سيمنز.',
    date:  'November 28, 2024',
    views: '3.1K',
    readTime: '4 min read',
    thumb: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=900&q=80',
    hasVideo: false,
    videoUrl: null,
    body: `
      <p class="lead-text">In the most significant business development in aacmi's 25-year history, we have signed a comprehensive distribution agreement that redefines our market position across the region.</p>
      <p>The agreement grants aacmi exclusive distribution rights for Siemens Healthineers' complete diagnostic imaging portfolio across 14 countries, spanning North Africa, the Levant, and parts of the Gulf region.</p>
      <h3>What the Partnership Covers</h3>
      <p>The deal encompasses CT scanners, MRI systems, X-ray equipment, ultrasound devices, and the full range of Siemens' laboratory diagnostics equipment. It also includes access to Siemens' AI-Rad Companion platform and their Teamplay digital health services.</p>
      <blockquote>"This partnership is the culmination of years of shared vision between our teams. aacmi's deep regional expertise and Siemens' world-class technology create a combination that will genuinely improve patient outcomes." — Regional Director, Siemens Healthineers MENA</blockquote>
      <p>Beyond distribution, the agreement includes joint training programmes, co-investment in regional service centres, and a shared commitment to building local biomedical engineering capacity.</p>
      <p>aacmi will establish five new Siemens-certified service hubs across the covered region, creating over 200 specialized technical roles over the next three years.</p>
    `,
    bodyAr: `
      <p class="lead-text">في أكبر تطور تجاري في تاريخ ميدكور البالغ 25 عاماً، وقعنا اتفاقية توزيع شاملة تعيد تعريف موقعنا في السوق عبر المنطقة.</p>
      <p>تمنح الاتفاقية ميدكور حقوق التوزيع الحصرية لمحفظة التصوير التشخيصي الكاملة من سيمنز هيلثينيرز عبر 14 دولة، تشمل شمال أفريقيا والشام وأجزاء من منطقة الخليج.</p>
      <h3>ما تغطيه الشراكة</h3>
      <p>تشمل الصفقة أجهزة التصوير المقطعي، أنظمة الرنين المغناطيسي، معدات الأشعة السينية، أجهزة الموجات فوق الصوتية، ومجموعة معدات التشخيص المخبري الكاملة من سيمنز. كما تشمل الوصول إلى منصة AI-Rad Companion من سيمنز وخدمات الصحة الرقمية Teamplay.</p>
      <blockquote>"هذه الشراكة هي ذروة سنوات من الرؤية المشتركة بين فرقنا. الخبرة الإقليمية العميقة لميدكور وتكنولوجيا سيمنز العالمية تخلق مزيجاً سيحسن حقاً نتائج المرضى." — المدير الإقليمي، سيمنز هيلثينيرز الشرق الأوسط وشمال أفريقيا</blockquote>
      <p>خارج التوزيع، تشمل الاتفاقية برامج تدريب مشتركة، استثماراً مشتركاً في مراكز الخدمة الإقليمية، والالتزام المشترك ببناء القدرة الهندسية الحيوية المحلية.</p>
      <p>ستنشئ ميدكور خمسة مراكز خدمة معتمدة من سيمنز عبر المنطقة المغطاة، مما يخلق أكثر من 200 وظيفة فنية متخصصة خلال السنوات الثلاث القادمة.</p>
    `,
    gallery: [
      { src: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=900&q=80', caption: 'Signing Ceremony' },
      { src: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&q=80', caption: 'Partner Meeting' },
      { src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80', caption: 'Regional Expansion Map' },
    ],
    videos: [],
    tags: ['Partnership', 'Siemens', 'Distribution', 'Growth']
  },
  {
    id: 3,
    category: 'Training',
    title: 'Annual Biomedical Engineering Summit 2024 Draws 800 Attendees',
    desc:  'aacmi\'s flagship training event brought together clinical engineers, radiologists, and technologists for three days of workshops and certifications.',
    date:  'November 5, 2024',
    views: '2.7K',
    readTime: '3 min read',
    thumb: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80',
    hasVideo: true,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    body: `
      <p class="lead-text">The aacmi Biomedical Engineering Summit has grown from a modest regional gathering to the Arab world's premier medical technology education event — and 2024 was its most successful edition yet.</p>
      <p>Held over three days at the Cairo International Convention Centre, the summit attracted 800 registered attendees from 22 countries, including biomedical engineers, clinical specialists, hospital directors, and healthcare IT professionals.</p>
      <h3>Workshops and Certification Tracks</h3>
      <p>This year's programme featured 36 distinct workshops spanning six tracks: Diagnostic Imaging, Critical Care Technology, Laboratory Automation, Healthcare Cybersecurity, Clinical AI, and Equipment Lifecycle Management.</p>
      <p>A highlight of the summit was the live hands-on certification lab, where attendees could work directly with equipment and earn manufacturer-recognized maintenance certifications. Over 340 certifications were issued over the three days.</p>
    `,
    gallery: [
      { src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80', caption: 'Main Auditorium' },
      { src: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80', caption: 'Hands-On Workshop' },
      { src: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=600&q=80', caption: 'Equipment Demonstration' },
      { src: 'https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?w=600&q=80', caption: 'Certification Ceremony' },
    ],
    videos: [
      {
        title: 'Summit Highlights Reel',
        thumb: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500&q=80',
        duration: '3:45',
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      }
    ],
    tags: ['Training', 'Summit', 'Education', 'Certification']
  },
  {
    id: 4,
    category: 'Clinical',
    title: 'Cairo University Hospital Reports 35% Faster ICU Response Using aacmi Monitoring',
    desc:  'A 12-month clinical study demonstrates dramatic improvements in early warning detection and clinical response times.',
    date:  'October 18, 2024',
    views: '1.9K',
    readTime: '6 min read',
    thumb: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=900&q=80',
    hasVideo: false,
    videoUrl: null,
    body: `
      <p class="lead-text">Data from a comprehensive 12-month clinical evaluation at Cairo University Hospital's 64-bed ICU delivers compelling evidence of the life-saving impact of advanced patient monitoring systems.</p>
      <p>The study, conducted by an independent team of intensivists and clinical informatics specialists, compared patient outcomes before and after deployment of aacmi's integrated monitoring ecosystem.</p>
      <h3>Key Clinical Findings</h3>
      <p>The most striking result was a 35% reduction in average clinical response time to deteriorating patients. The monitoring system's predictive early-warning algorithm flagged patient deterioration an average of 18 minutes before conventional vital sign thresholds would have been crossed.</p>
      <blockquote>"In intensive care, 18 minutes is the difference between a routine intervention and a crisis. The aacmi system has fundamentally changed how our nurses and physicians engage with patient data." — Dr. Maha Abdel-Rahman, ICU Director</blockquote>
    `,
    gallery: [
      { src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=900&q=80', caption: 'ICU Monitoring Station' },
      { src: 'https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?w=600&q=80', caption: 'Patient Monitor Close-Up' },
    ],
    videos: [],
    tags: ['Clinical Study', 'ICU', 'Monitoring', 'Patient Safety']
  },
  {
    id: 5,
    category: 'Innovation',
    title: 'aacmi R&D Lab Develops Portable Ultrasound with 5G Remote Diagnostics',
    desc:  'A handheld ultrasound device that streams live imaging to remote specialists via 5G, enabling real-time consultation anywhere in the country.',
    date:  'October 2, 2024',
    views: '5.6K',
    readTime: '5 min read',
    thumb: 'https://images.unsplash.com/photo-1583912267550-d974498f9edd?w=900&q=80',
    hasVideo: true,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    body: `
      <p class="lead-text">From the aacmi Innovation Lab comes a device that could fundamentally change how diagnostic imaging reaches underserved communities: a pocket-sized ultrasound probe with built-in 5G connectivity and AI guidance.</p>
      <p>The device, weighing just 340 grams, connects to any smartphone or tablet and transmits live, high-definition ultrasound imaging to remote specialists with sub-100ms latency over 5G networks.</p>
      <h3>Bridging the Diagnostic Gap</h3>
      <p>In rural areas of Egypt and across much of Africa, access to ultrasound diagnosis has historically meant a journey of hours to the nearest equipped hospital. This device changes that equation entirely — a trained nurse or even a community health worker can perform a scan and have it reviewed in real time by a specialist hundreds of kilometres away.</p>
    `,
    gallery: [
      { src: 'https://images.unsplash.com/photo-1583912267550-d974498f9edd?w=900&q=80', caption: 'Portable Ultrasound Device' },
      { src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80', caption: '5G Streaming Interface' },
      { src: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80', caption: 'Remote Specialist Console' },
    ],
    videos: [
      {
        title: 'Device Demo — 5G Ultrasound',
        thumb: 'https://images.unsplash.com/photo-1583912267550-d974498f9edd?w=500&q=80',
        duration: '7:15',
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      }
    ],
    tags: ['Innovation', 'Ultrasound', '5G', 'Telemedicine']
  },
  {
    id: 6,
    category: 'Industry',
    title: 'Healthcare Technology Investment in MENA Region Reaches $8.4B in 2024',
    desc:  'A new report forecasts accelerating growth in medical technology adoption across the region, with Egypt among the fastest-growing markets.',
    date:  'September 15, 2024',
    views: '2.3K',
    readTime: '4 min read',
    thumb: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=900&q=80',
    hasVideo: false,
    videoUrl: null,
    body: `
      <p class="lead-text">A comprehensive market analysis published this month reveals that the MENA healthcare technology sector has reached an inflection point, with investment figures that signal a decade of sustained growth ahead.</p>
      <p>Total healthcare technology investment across the MENA region reached $8.4 billion in 2024, representing a 22% increase year-on-year and the highest single-year figure ever recorded for the region.</p>
      <h3>Egypt as a Growth Engine</h3>
      <p>Egypt stands out as one of the three fastest-growing markets in the region, driven by the government's ambitious Universal Health Insurance programme and significant public hospital infrastructure investment. The country saw $1.2 billion in healthcare technology procurement in 2024, up from $840 million the previous year.</p>
    `,
    gallery: [
      { src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=900&q=80', caption: 'Market Research Data' },
    ],
    videos: [],
    tags: ['Market Research', 'MENA', 'Investment', 'Growth']
  },
];

/* ── NEWS SECTION (homepage) ──────────────────────────────── */
(function initNewsSection() {
  const section = document.getElementById('newsSectionWrapper');
  if (!section) return;

  const t = window.translations ? window.translations[window.currentLang] : {};
  let activeId = NEWS_DATA[0].id;

  function renderFeatured(news) {
    const t = window.translations ? window.translations[window.currentLang] : {};
    const isAr = window.currentLang === 'ar';
    const title = isAr ? (news.titleAr || news.title) : news.title;
    const desc = isAr ? (news.descAr || news.desc) : news.desc;
    const category = isAr ? (news.categoryAr || news.category) : news.category;
    return `
      <div class="news-featured" onclick="goToDetail(${news.id})">
        <div class="news-featured-thumb">
          <img src="${news.thumb}" alt="${title}" loading="lazy"/>
          <div class="news-play-overlay">
            <div class="news-play-btn ${!news.hasVideo ? 'hidden' : ''}">
              <i class="bi ${news.hasVideo ? 'bi-play-fill' : 'bi-newspaper'}" style="margin-left:${news.hasVideo?'3px':'0'}"></i>
            </div>
          </div>
          <span class="news-cat-pill">${category}</span>
          ${news.hasVideo ? `<span class="news-duration"><i class="bi bi-play-circle me-1"></i>${t['news.video'] || 'Video'}</span>` : ''}
        </div>
        <div class="news-featured-body">
          <div class="news-meta">
            <span class="news-meta-date"><i class="bi bi-calendar3 me-1"></i>${news.date}</span>
            <span class="news-meta-views"><i class="bi bi-eye"></i>${news.views} ${t['news.views'] || 'views'}</span>
            <span class="news-meta-views"><i class="bi bi-clock"></i>${news.readTime}</span>
          </div>
          <h3 class="news-featured-title">${title}</h3>
          <p class="news-featured-desc">${desc}</p>
          <a href="news-detail.html?id=${news.id}" class="news-read-more" onclick="event.stopPropagation()">
            ${t['news.readmore'] || 'Read Full Story'} <i class="bi bi-arrow-right"></i>
          </a>
        </div>
      </div>`;
  }

  function renderSidebar() {
    const isAr = window.currentLang === 'ar';
    return NEWS_DATA.map(n => {
      const title = isAr ? (n.titleAr || n.title) : n.title;
      const category = isAr ? (n.categoryAr || n.category) : n.category;
      return `
      <div class="news-sidebar-item ${n.id === activeId ? 'active' : ''}"
           onclick="selectNews(${n.id})"
           data-news-id="${n.id}">
        <div class="si-thumb">
          <img src="${n.thumb}" alt="${title}" loading="lazy"/>
          <div class="si-play"><i class="bi bi-play-circle-fill"></i></div>
        </div>
        <div class="si-body">
          <div class="si-cat">${category}</div>
          <div class="si-title">${title}</div>
          <div class="si-date"><i class="bi bi-calendar3"></i>${n.date}</div>
        </div>
      </div>`;
    }).join('');
  }

  function renderAll(id) {
    const news = NEWS_DATA.find(n => n.id === id) || NEWS_DATA[0];
    activeId = id;

    const featuredEl = section.querySelector('#newsFeatured');
    const sidebarEl  = section.querySelector('#newsSidebar');

    // Animate out
    featuredEl.style.opacity = '0';
    featuredEl.style.transform = 'translateY(10px)';

    setTimeout(() => {
      featuredEl.innerHTML = renderFeatured(news);
      featuredEl.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      featuredEl.style.opacity = '1';
      featuredEl.style.transform = 'translateY(0)';
    }, 200);

    // Update active state in sidebar
    sidebarEl.querySelectorAll('.news-sidebar-item').forEach(el => {
      el.classList.toggle('active', +el.dataset.newsId === id);
    });
  }

  // Build HTML
  const activeNews = NEWS_DATA[0];
  section.innerHTML = `
    <div class="row g-4">
      <div class="col-lg-8">
        <div id="newsFeatured" style="transition: opacity 0.4s ease, transform 0.4s ease;">
          ${renderFeatured(activeNews)}
        </div>
      </div>
      <div class="col-lg-4">
        <div class="news-sidebar">
          <div class="sidebar-header">
            <span><i class="bi bi-collection-play me-2"></i>${t['news.latest'] || 'Latest News'}</span>
            <small>${NEWS_DATA.length} ${t['news.articles'] || 'articles'}</small>
          </div>
          <div id="newsSidebar">${renderSidebar()}</div>
        </div>
      </div>
    </div>
    <div class="news-view-all">
      <a href="news-detail.html?id=1" class="btn-med">View All News</a>
    </div>`;

  // Expose globally for onclick
  window.selectNews = function(id) { renderAll(id); };
  window.goToDetail = function(id) {
    window.location.href = `news-detail.html?id=${id}`;
  };
  window.newsRender = () => renderAll(activeId);
})();

/* ── NEWS DETAIL PAGE ─────────────────────────────────────── */
(function initNewsDetail() {
  const detailRoot = document.getElementById('newsDetailRoot');
  if (!detailRoot) return;

  // Get ID from URL
  const params = new URLSearchParams(window.location.search);
  const id     = parseInt(params.get('id')) || 1;
  const news   = NEWS_DATA.find(n => n.id === id) || NEWS_DATA[0];
  const others = NEWS_DATA.filter(n => n.id !== id);
  const isAr   = window.currentLang === 'ar';

  /* Update page title */
  const pageTitle = isAr ? (news.titleAr || news.title) : news.title;
  document.title = `${pageTitle} — AACMI`;

  /* Hero */
  const category = isAr ? (news.categoryAr || news.category) : news.category;
  const title = isAr ? (news.titleAr || news.title) : news.title;
  document.getElementById('detailCat').textContent   = category;
  document.getElementById('detailTitle').textContent = title;
  document.getElementById('detailDate').textContent  = news.date;
  document.getElementById('detailViews').textContent = `${news.views} ${window.translations ? window.translations[window.currentLang]['news.views'] || 'views' : 'views'}`;
  document.getElementById('detailRead').textContent  = news.readTime;

  /* Hero bg image */
  const heroBg = document.getElementById('detailHeroBg');
  if (heroBg) heroBg.style.backgroundImage = `url('${news.thumb}')`;

  /* Video */
  const videoArea = document.getElementById('detailVideo');
  if (videoArea) {
    if (news.hasVideo && news.videoUrl) {
      videoArea.innerHTML = `
        <div class="detail-video">
          <div class="detail-video-placeholder" id="videoPlaceholder" onclick="loadVideo(this,'${news.videoUrl}')">
            <div class="dvp-play"><i class="bi bi-play-fill"></i></div>
            <div class="dvp-title">Click to play video</div>
          </div>
        </div>`;
    } else {
      videoArea.style.display = 'none';
    }
  }

  /* Article body */
  const bodyEl = document.getElementById('detailBody');
  if (bodyEl) bodyEl.innerHTML = isAr ? (news.bodyAr || news.body) : news.body;

  /* Gallery */
  const galleryEl = document.getElementById('detailGallery');
  if (galleryEl && news.gallery.length > 0) {
    const items = news.gallery.map((g, i) => `
      <div class="gallery-item" onclick="openLightbox(${i})">
        <img src="${g.src}" alt="${g.caption}" loading="lazy"/>
        <div class="gallery-item-overlay"><i class="bi bi-arrows-fullscreen"></i></div>
      </div>`).join('');
    galleryEl.innerHTML = `
      <div class="detail-gallery">
        <div class="gallery-label"><span>Photo Gallery</span></div>
        <div class="gallery-grid">${items}</div>
      </div>`;
  }

  /* Videos */
  const videosEl = document.getElementById('detailVideos');
  if (videosEl && news.videos.length > 0) {
    const cards = news.videos.map(v => `
      <div class="video-card" onclick="openVideoModal('${v.url}')">
        <div class="video-card-thumb">
          <img src="${v.thumb}" alt="${v.title}" loading="lazy"/>
          <div class="video-card-play"><i class="bi bi-play-fill"></i></div>
          <span class="video-dur">${v.duration}</span>
        </div>
        <div class="video-card-info">
          <h6>${v.title}</h6>
          <small><i class="bi bi-play-circle me-1"></i>${v.duration}</small>
        </div>
      </div>`).join('');
    videosEl.innerHTML = `
      <div class="detail-videos">
        <div class="videos-label"><span>Related Videos</span></div>
        <div class="video-grid">${cards}</div>
      </div>`;
  }

  /* Tags */
  const tagsEl = document.getElementById('detailTags');
  if (tagsEl) {
    tagsEl.innerHTML = news.tags.map(t => `<a href="#" class="tag-pill">${t}</a>`).join('');
  }

  /* Related sidebar */
  const relatedEl = document.getElementById('relatedList');
  if (relatedEl) {
    relatedEl.innerHTML = others.slice(0, 5).map(n => `
      <a href="news-detail.html?id=${n.id}" class="related-item">
        <div class="ri-thumb"><img src="${n.thumb}" alt="${n.title}" loading="lazy"/></div>
        <div class="ri-body">
          <div class="ri-cat">${n.category}</div>
          <div class="ri-title">${n.title}</div>
          <div class="ri-date"><i class="bi bi-calendar3 me-1"></i>${n.date}</div>
        </div>
      </a>`).join('');
  }

  /* ── LIGHTBOX ──────────────────────────────────────── */
  const overlay  = document.getElementById('lightbox');
  const lbImg    = document.getElementById('lbImg');
  const lbCap    = document.getElementById('lbCaption');
  let   lbIndex  = 0;
  const gallery  = news.gallery;

  window.openLightbox = function(idx) {
    lbIndex = idx;
    showLb();
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  function showLb() {
    lbImg.style.opacity = '0';
    setTimeout(() => {
      lbImg.src           = gallery[lbIndex].src;
      lbCap.textContent   = `${gallery[lbIndex].caption} — ${lbIndex + 1} / ${gallery.length}`;
      lbImg.style.opacity = '1';
    }, 150);
  }

  window.lbClose = function() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  };
  window.lbPrev = function(e) { e.stopPropagation(); lbIndex = (lbIndex - 1 + gallery.length) % gallery.length; showLb(); };
  window.lbNext = function(e) { e.stopPropagation(); lbIndex = (lbIndex + 1) % gallery.length; showLb(); };

  // Keyboard nav
  document.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('open')) return;
    if (e.key === 'Escape')     window.lbClose();
    if (e.key === 'ArrowLeft')  { lbIndex = (lbIndex - 1 + gallery.length) % gallery.length; showLb(); }
    if (e.key === 'ArrowRight') { lbIndex = (lbIndex + 1) % gallery.length; showLb(); }
  });

  /* ── VIDEO MODAL ───────────────────────────────────── */
  const videoModal  = document.getElementById('videoModal');
  const videoFrame  = document.getElementById('videoFrame');

  window.loadVideo = function(placeholder, url) {
    const parent = placeholder.closest('.detail-video');
    parent.innerHTML = `<iframe src="${url}?autoplay=1" allow="autoplay; fullscreen" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:none;"></iframe>`;
  };

  window.openVideoModal = function(url) {
    videoFrame.src = url + '?autoplay=1';
    videoModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  };

  window.closeVideoModal = function() {
    videoFrame.src = '';
    videoModal.style.display = 'none';
    document.body.style.overflow = '';
  };

  /* ── SHARE BUTTONS ─────────────────────────────────── */
  window.shareNews = function(platform) {
    const url   = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(news.title);
    const urls  = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      twitter:  `https://twitter.com/intent/tweet?url=${url}&text=${title}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      copy:     null
    };
    if (platform === 'copy') {
      navigator.clipboard.writeText(window.location.href).then(() => {
        const btn = document.querySelector('[onclick="shareNews(\'copy\')"]');
        if (btn) { btn.innerHTML = '<i class="bi bi-check"></i>'; setTimeout(() => btn.innerHTML = '<i class="bi bi-link-45deg"></i>', 1500); }
      });
    } else {
      window.open(urls[platform], '_blank', 'width=600,height=400');
    }
  };
})();
