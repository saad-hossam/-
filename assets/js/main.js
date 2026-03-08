/* ============================================================
   MedCore — main.js
   Shared across all pages
   ============================================================ */

/* ── NAVBAR SCROLL EFFECT ─────────────────────────────────── */
(function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
})();

/* ── SCROLL REVEAL (fade-up) ──────────────────────────────── */
(function initScrollReveal() {
  const els = document.querySelectorAll('.fade-up');
  if (!els.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  els.forEach((el) => observer.observe(el));
})();

/* ── COUNTER ANIMATION ────────────────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-count]');
  if (!counters.length) return;

  function animateCount(el) {
    const target = +el.dataset.count;
    const duration = 2000;
    const step = duration / 60;
    let current = 0;
    const increment = target / (duration / step);

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        el.textContent = target + (target === 99 ? '%' : '+');
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current) + '+';
      }
    }, step);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => observer.observe(el));
})();

/* ── RTL / LTR LANGUAGE TOGGLE ────────────────────────────── */
(function initLangToggle() {
  const btn = document.getElementById('langToggle');
  if (!btn) return;

  // Bilingual content map — keys match [data-i18n] attribute values
  const translations = {
    en: {
      // Navbar
      'nav.home':      'Home',
      'nav.about':     'About',
      'nav.equipment': 'Equipment',
      'nav.partners':  'Partners',
      'nav.contact':   'Contact Us',
      // Hero slides
      'slide1.tag':   'Advanced Healthcare Technology',
      'slide1.title': 'Precision Medicine for <em>Tomorrow\'s</em> World',
      'slide1.sub':   'Delivering cutting-edge medical equipment and solutions to hospitals and clinics across the region with unmatched clinical expertise.',
      'slide1.btn1':  'Explore Equipment',
      'slide1.btn2':  'Our Story',
      'slide2.tag':   'Diagnostic Excellence',
      'slide2.title': 'State-of-the-Art <em>Diagnostic</em> Imaging',
      'slide2.sub':   'Our imaging solutions provide unprecedented clarity, enabling faster and more accurate diagnoses for better patient outcomes.',
      'slide2.btn1':  'View Equipment',
      'slide2.btn2':  'Request Demo',
      'slide3.tag':   'Trusted Global Partners',
      'slide3.title': 'Partnering with the <em>World\'s Best</em> Medical Brands',
      'slide3.sub':   'Exclusive distribution agreements with leading global manufacturers ensure you receive only the highest quality medical technology.',
      'slide3.btn1':  'Our Partners',
      'slide3.btn2':  'Get In Touch',
      // Stats
      'stat.years':         'Years of Excellence',
      'stat.hospitals':     'Hospitals Served',
      'stat.partners':      'Global Partners',
      'stat.satisfaction':  '% Client Satisfaction',
      // About
      'about.label':    'About AACMI',
      'about.title':    'Advancing Healthcare Through <span>Innovation</span>',
      'about.desc':     'AACMI has been at the forefront of medical technology distribution and services since 1999. We bridge the gap between world-class medical innovation and healthcare providers who need it most.',
      'about.f1.title': 'ISO Certified Operations',
      'about.f1.desc':  'All our processes meet international quality standards for medical device distribution.',
      'about.f2.title': '24/7 Technical Support',
      'about.f2.desc':  'Dedicated engineers available around the clock for maintenance and critical support.',
      'about.f3.title': 'Global Reach, Local Expertise',
      'about.f3.desc':  'International partnerships combined with deep regional market knowledge.',
      'about.btn':      'Discover Our Story',
      'about.badge':    'Years of<br/>Medical Excellence',
      // Equipment
      'equip.label':    'Our Equipment',
      'equip.title':    'Advanced Medical <span>Technology</span>',
      'equip.desc':     'From diagnostic imaging to surgical systems, we provide the full spectrum of medical equipment your facility needs.',
      'equip.btn':      'View All Equipment',
      // Partners
      'partners.label': 'Our Partners',
      'partners.title': 'Trusted by <span>Industry Leaders</span>',
      'partners.desc':  'We collaborate with globally recognized medical technology companies to bring you the very best.',
      'partners.btn':   'Meet All Partners',
      // Testimonials
      'test1.quote':  '"MedCore transformed our radiology department. Their MRI installation and after-sales support have been exceptional."',
      'test1.name':   'Dr. Rania Hassan',
      'test1.role':   'Chief Radiologist, Cairo Medical Center',
      'test2.quote':  '"The team\'s clinical knowledge is unparalleled. They don\'t just sell equipment — they provide complete solutions."',
      'test2.name':   'Ahmed Mostafa',
      'test2.role':   'Hospital Director, Delta Health Group',
      'test3.quote':  '"Fast delivery, professional installation, and responsive support. MedCore is our only choice for medical technology."',
      'test3.name':   'Dr. Sara Al-Amin',
      'test3.role':   'ICU Director, National Hospital',
      // Contact
      'contact.label':    'Contact Us',
      'contact.title':    'Let\'s Start a <span>Conversation</span>',
      'contact.desc':     'Whether you need a product demo, technical consultation, or pricing information — we\'re here to help.',
      'contact.addr.lbl': 'Headquarters',
      'contact.addr.val': '42 Nile Corniche Tower, Floor 12<br/>Cairo, Egypt 11511',
      'contact.phone.lbl':'Phone',
      'contact.phone.val':'+20 2 3456 7890<br/>+20 100 234 5678',
      'contact.email.lbl':'Email',
      'contact.email.val':'info@medcore.com<br/>support@medcore.com',
      'form.title':        'Send Us a Message',
      'form.fname':        'First Name',
      'form.lname':        'Last Name',
      'form.email':        'Email Address',
      'form.phone':        'Phone Number',
      'form.subject':      'Subject',
      'form.subject.opt':  'Select a subject',
      'form.opt1':         'Equipment Inquiry',
      'form.opt2':         'Request a Demo',
      'form.opt3':         'Technical Support',
      'form.opt4':         'Partnership',
      'form.opt5':         'Other',
      'form.message':      'Message',
      'form.btn':          'Send Message',
      // Footer
      'footer.desc':       'Advanced medical solutions connecting healthcare providers with world-class technology since 1999.',
      'footer.company':    'Company',
      'footer.services':   'Services',
      'footer.equipment':  'Equipment',
      'footer.legal':      'Legal',
      'footer.install':    'Installation',
      'footer.maint':      'Maintenance',
      'footer.training':   'Training',
      'footer.consulting': 'Consulting',
      'footer.imaging':    'Imaging',
      'footer.surgical':   'Surgical',
      'footer.monitoring': 'Monitoring',
      'footer.critical':   'Critical Care',
      'footer.privacy':    'Privacy Policy',
      'footer.terms':      'Terms of Use',
      'footer.certs':      'Certifications',
      'footer.copy':       '© 2024 AACMI Medical Solutions. All rights reserved.',
      'footer.reg':        'Registered Medical Device Distributor · ISO 13485:2016',
    },

    ar: {
      'nav.home':      'الرئيسية',
      'nav.about':     'من نحن',
      'nav.equipment': 'المعدات',
      'nav.partners':  'الشركاء',
      'nav.contact':   'اتصل بنا',
      'slide1.tag':   'تقنية رعاية صحية متطورة',
      'slide1.title': 'الطب الدقيق من أجل <em>عالم الغد</em>',
      'slide1.sub':   'نوفر أحدث المعدات والحلول الطبية للمستشفيات والعيادات في جميع أنحاء المنطقة بخبرة سريرية لا مثيل لها.',
      'slide1.btn1':  'استكشف المعدات',
      'slide1.btn2':  'قصتنا',
      'slide2.tag':   'تميّز في التشخيص',
      'slide2.title': 'تصوير تشخيصي <em>بأحدث التقنيات</em>',
      'slide2.sub':   'توفر حلول التصوير لدينا وضوحًا لا مثيل له، مما يتيح تشخيصات أسرع وأكثر دقة لنتائج أفضل للمرضى.',
      'slide2.btn1':  'عرض المعدات',
      'slide2.btn2':  'طلب عرض توضيحي',
      'slide3.tag':   'شركاء عالميون موثوقون',
      'slide3.title': 'شراكة مع <em>أفضل العلامات</em> الطبية عالميًا',
      'slide3.sub':   'اتفاقيات توزيع حصرية مع كبار الشركات المصنّعة حول العالم تضمن حصولكم على أعلى جودة في التكنولوجيا الطبية.',
      'slide3.btn1':  'شركاؤنا',
      'slide3.btn2':  'تواصل معنا',
      'stat.years':         'سنوات من التميّز',
      'stat.hospitals':     'مستشفى نخدمها',
      'stat.partners':      'شريك عالمي',
      'stat.satisfaction':  '% رضا العملاء',
      'about.label':    'عن الشركة العربية الافريقية للصناعات الطبية',
      'about.title':    'نهوض بالرعاية الصحية عبر <span>الابتكار</span>',
      'about.desc':     'تقف الشركة العربية الافريقية للصناعات الطبية في طليعة توزيع وخدمات التكنولوجيا الطبية منذ عام 1999. نحن نجسر الفجوة بين الابتكار الطبي العالمي ومزودي الرعاية الصحية.',
      'about.f1.title': 'عمليات معتمدة بالأيزو',
      'about.f1.desc':  'تستوفي جميع عملياتنا معايير الجودة الدولية لتوزيع الأجهزة الطبية.',
      'about.f2.title': 'دعم فني على مدار الساعة',
      'about.f2.desc':  'مهندسون متخصصون متاحون طوال اليوم للصيانة والدعم الحرج.',
      'about.f3.title': 'انتشار عالمي وخبرة محلية',
      'about.f3.desc':  'شراكات دولية مع معرفة عميقة بالسوق الإقليمية.',
      'about.btn':      'اكتشف قصتنا',
      'about.badge':    'سنوات من<br/>التميّز الطبي',
      'equip.label':    'معداتنا',
      'equip.title':    'تكنولوجيا طبية <span>متقدمة</span>',
      'equip.desc':     'من التصوير التشخيصي إلى الأنظمة الجراحية، نوفر كامل طيف المعدات الطبية التي تحتاجها منشأتك.',
      'equip.btn':      'عرض جميع المعدات',
      'partners.label': 'شركاؤنا',
      'partners.title': 'موثوق به من قِبَل <span>قادة الصناعة</span>',
      'partners.desc':  'نتعاون مع شركات التكنولوجيا الطبية المعترف بها عالميًا لنقدم لك الأفضل.',
      'partners.btn':   'تعرف على جميع الشركاء',
      'test1.quote':  '"غيّرت ميدكور قسم الأشعة لدينا. كانت عملية تركيب جهاز الرنين المغناطيسي ودعم ما بعد البيع استثنائيين."',
      'test1.name':   'د. رانيا حسن',
      'test1.role':   'رئيسة قسم الأشعة، مركز القاهرة الطبي',
      'test2.quote':  '"المعرفة السريرية للفريق لا مثيل لها. هم لا يبيعون المعدات فحسب — بل يقدمون حلولًا متكاملة."',
      'test2.name':   'أحمد مصطفى',
      'test2.role':   'مدير المستشفى، مجموعة دلتا الصحية',
      'test3.quote':  '"توصيل سريع، تركيب احترافي، ودعم فعّال. ميدكور خيارنا الوحيد للتكنولوجيا الطبية."',
      'test3.name':   'د. سارة الأمين',
      'test3.role':   'مديرة العناية المركزة، المستشفى الوطني',
      'contact.label':    'اتصل بنا',
      'contact.title':    'لنبدأ <span>محادثة</span>',
      'contact.desc':     'سواء كنت تحتاج إلى عرض توضيحي للمنتج، أو استشارة فنية، أو معلومات عن الأسعار — نحن هنا للمساعدة.',
      'contact.addr.lbl': 'المقر الرئيسي',
      'contact.addr.val': 'برج كورنيش النيل 42، الطابق 12<br/>القاهرة، مصر 11511',
      'contact.phone.lbl':'الهاتف',
      'contact.phone.val':'+20 2 3456 7890<br/>+20 100 234 5678',
      'contact.email.lbl':'البريد الإلكتروني',
      'contact.email.val':'info@medcore.com<br/>support@medcore.com',
      'form.title':        'أرسل لنا رسالة',
      'form.fname':        'الاسم الأول',
      'form.lname':        'اسم العائلة',
      'form.email':        'البريد الإلكتروني',
      'form.phone':        'رقم الهاتف',
      'form.subject':      'الموضوع',
      'form.subject.opt':  'اختر موضوعًا',
      'form.opt1':         'استفسار عن معدات',
      'form.opt2':         'طلب عرض توضيحي',
      'form.opt3':         'الدعم الفني',
      'form.opt4':         'شراكة',
      'form.opt5':         'أخرى',
      'form.message':      'الرسالة',
      'form.btn':          'إرسال الرسالة',
      'footer.desc':       'حلول طبية متقدمة تربط مزودي الرعاية الصحية بالتكنولوجيا العالمية منذ 1999.',
      'footer.company':    'الشركة',
      'footer.services':   'الخدمات',
      'footer.equipment':  'المعدات',
      'footer.legal':      'قانوني',
      'footer.install':    'التركيب',
      'footer.maint':      'الصيانة',
      'footer.training':   'التدريب',
      'footer.consulting': 'الاستشارات',
      'footer.imaging':    'التصوير',
      'footer.surgical':   'الجراحة',
      'footer.monitoring': 'المراقبة',
      'footer.critical':   'الرعاية الحرجة',
      'footer.privacy':    'سياسة الخصوصية',
      'footer.terms':      'شروط الاستخدام',
      'footer.certs':      'الشهادات',
      'footer.copy':       '© 2024 الشركة العربية الافريقية للصناعات الطبية للحلول الطبية. جميع الحقوق محفوظة.',
      'footer.reg':        'موزع أجهزة طبية معتمد · ISO 13485:2016',
    }
  };

  // Persist language choice
  const STORAGE_KEY = 'medcore_lang';
  let currentLang = localStorage.getItem(STORAGE_KEY) || 'en';

  function applyLanguage(lang) {
    const isRTL  = lang === 'ar';
    const t      = translations[lang];
    const html   = document.documentElement;

    // Set dir and lang attributes
    html.setAttribute('dir',  isRTL ? 'rtl' : 'ltr');
    html.setAttribute('lang', lang);

    // Update button label
    btn.textContent = isRTL ? 'EN' : 'عربي';

    // Translate all [data-i18n] elements
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (t[key] !== undefined) {
        el.innerHTML = t[key];
      }
    });

    // Translate placeholders [data-i18n-placeholder]
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (t[key] !== undefined) {
        el.placeholder = t[key];
      }
    });

    // Save choice
    localStorage.setItem(STORAGE_KEY, lang);
    currentLang = lang;
  }

  // Toggle on click
  btn.addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'ar' : 'en');
  });

  // Apply on page load
  applyLanguage(currentLang);
})();
