/* ============================================================
   aacmi — main.js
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
      'nav.products': 'products',
      'nav.products': 'Products',
      'nav.categories':'View All Categories',
      'nav.partners':  'Partners',
      'nav.news':      'News',
      'nav.videos':    'Videos',
      'nav.contact':   'Contact Us',
      // Hero slides
      'slide1.tag':   'Advanced Healthcare Technology',
      'slide1.title': 'Precision Medicine for <em>Tomorrow\'s</em> World',
      'slide1.sub':   'Delivering cutting-edge medical products and solutions to hospitals and clinics across the region with unmatched clinical expertise.',
      'slide1.btn1':  'Explore products',
      'slide1.btn2':  'Our Story',
      'slide2.tag':   'Diagnostic Excellence',
      'slide2.title': 'State-of-the-Art <em>Diagnostic</em> Imaging',
      'slide2.sub':   'Our imaging solutions provide unprecedented clarity, enabling faster and more accurate diagnoses for better patient outcomes.',
      'slide2.btn1':  'View products',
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
      // products
      'equip.label':    'Our products',
      'equip.title':    'Advanced Medical <span>Technology</span>',
      'equip.desc':     'From diagnostic imaging to surgical systems, we provide the full spectrum of medical products your facility needs.',
      'equip.btn':      'View All products',
      // Categories
      'cats.label':    'Our Specialties',
      'cats.title':    'Browse by <span>Category</span>',
      'cats.desc':     'Six specialized medical categories — from diagnostic imaging to surgical systems. Click any category to explore the full product range.',
      // News
      'news.label':    'Latest News',
      'news.title':    'Medical <span>Industry</span> Updates',
      'news.desc':     'Stay informed with the latest product launches, clinical studies, and industry insights from AACMI and our global partners.',
      // products
      'equip.viewDetails': 'View Details',
      'equip.new': 'NEW',
      'equip.all': 'All',
      'equip.products': 'products',
      'equip.noproducts': 'No products found',
      'equip.tryAdjust': 'Try adjusting your search or filter.',
      'cats.product': 'product',
      'cats.products': 'products',
      'cats.item': 'item',
      'cats.items': 'items',
      // Partners
      'partners.label': 'Our Partners',
      'partners.title': 'Trusted by <span>Industry Leaders</span>',
      'partners.desc':  'We collaborate with globally recognized medical technology companies to bring you the very best.',
      'partners.btn':   'Meet All Partners',
      // Testimonials
      'test1.quote':  '"aacmi transformed our radiology department. Their MRI installation and after-sales support have been exceptional."',
      'test1.name':   'Dr. Rania Hassan',
      'test1.role':   'Chief Radiologist, Cairo Medical Center',
      'test2.quote':  '"The team\'s clinical knowledge is unparalleled. They don\'t just sell products — they provide complete solutions."',
      'test2.name':   'Ahmed Mostafa',
      'test2.role':   'Hospital Director, Delta Health Group',
      'test3.quote':  '"Fast delivery, professional installation, and responsive support. aacmi is our only choice for medical technology."',
      'test3.name':   'Dr. Sara Al-Amin',
      'test3.role':   'ICU Director, National Hospital',
      // Contact
      'contact.label':    'Contact Us',
      'contact.title':    'Let\'s Start a <span>Conversation</span>',
      'contact.desc':     'Whether you need a product demo, technical consultation, or pricing information — we\'re here to help.',
      'contact.info':     'Contact Info',
      'contact.addr.lbl': 'Headquarters',
      'contact.addr.val': '42 Nile Corniche Tower, Floor 12<br/>Cairo, Egypt 11511',
      'contact.phone.lbl':'Phone Numbers',
      'contact.phone.val':'+20 2 1234 5678<br/>+20 100 123 4567',
      'contact.email.lbl':'Email',
      'contact.email.val':'info@AACMI.com<br/>support@AACMI.com',
      'contact.whatsapp.lbl':'WhatsApp',
      'contact.whatsapp.val':'+20 100 123 4567',
      'contact.form.title': 'Send Us a Message',
      'contact.form.desc': 'Fill in the form below and one of our specialists will respond within one business day.',
      'contact.form.fullname': 'Full Name',
      'contact.form.fullname.placeholder': 'Your first name',
      'contact.form.email': 'Email',
      'contact.form.email.placeholder': 'your@email.com',
      'contact.form.phone': 'Phone',
      'contact.form.phone.placeholder': '+20 ...',
      'contact.form.subject': 'Subject',
      'contact.form.subject.default': 'Select a subject…',
      'contact.form.subject.products': 'products Inquiry',
      'contact.form.subject.demo': 'Product Demo Request',
      'contact.form.subject.partnership': 'Partnership Opportunity',
      'contact.form.subject.other': 'Other',
      'contact.form.message': 'Message',
      'contact.form.message.placeholder': 'Tell us about your requirements…',
      'contact.form.send': 'Send Message',
      'contact.form.success.title': 'Message Sent!',
      'contact.form.success.msg': 'Thank you for reaching out. A member of our team will contact you within one business day.',
      // News
      'news.title': 'Medical Industry <em>Updates</em>',
      'news.desc': 'Product launches, clinical studies, partnership announcements, and industry analysis from AACMI and our global network.',
      'news.search.placeholder': 'Search articles…',
      'news.newsletter.label': 'Newsletter',
      'news.newsletter.title': 'Stay Ahead of the Curve',
      'news.newsletter.desc': 'Get the latest medical technology news, product launches, and clinical insights delivered to your inbox every two weeks.',
      // News dynamic
      'news.readmore': 'Read Full Story',
      'news.video': 'Video',
      'news.views': 'views',
      'news.latest': 'Latest News',
      'news.articles': 'articles',
      'partners.viewdetails': 'View Details',
      // About
      'about.eyebrow': 'Who We Are',
      'about.title': 'Advancing Healthcare <br/><em>Since 1999</em>',
      'about.desc': 'The Arab African Company for Medical Industries (AACMI) is a leading medical products provider supplying hospitals, clinics, and diagnostic centers across Egypt and Africa with world-class technology.',
      'about.story.label': 'Our Story',
      'about.story.title': 'Built on Trust, <span>Driven by Innovation</span>',
      'about.story.lead': 'What began as a small import office in Cairo has grown into the region\'s most trusted medical products company — a transformation driven by an uncompromising commitment to clinical excellence.',
      'about.story.p1': 'Founded in 1999, AACMI was established with a singular purpose: to bridge the gap between world-class medical innovation and the healthcare providers who need it most. Our founders, a team of biomedical engineers and clinical specialists, understood that access to the right products could quite literally save lives.',
      'about.story.p2': 'Over twenty-five years, we have built relationships with the world\'s leading manufacturers, expanded across 18 countries, and developed a service infrastructure that ensures every system we supply performs at its peak throughout its lifetime.',
      'about.pillar.quality.title': 'Quality First',
      'about.pillar.quality.desc': 'Every product we supply meets or exceeds international medical device standards.',
      'about.pillar.patient.title': 'Patient-Centered',
      'about.pillar.patient.desc': 'All decisions flow from one question: does this improve patient outcomes?',
      'about.pillar.global.title': 'Global Reach',
      'about.pillar.global.desc': 'International partnerships with 40+ leading manufacturers across 6 continents.',
      'about.pillar.support.title': 'Always On Support',
      'about.pillar.support.desc': '24/7 technical support with certified engineers available round the clock.',
      'about.mvv.label': 'What We Stand For',
      'about.mvv.title': 'Mission, Vision,Values & <span>Strategic Objectives</span>',
      'about.mission.title': 'Mission',
      'about.mission.desc': 'To make world-class medical technology accessible to every healthcare provider in our region — ensuring clinicians have the tools they need to deliver the best possible patient care.',
      'about.mission.list1': 'Distribute best-in-class products',
      'about.mission.list2': 'Provide complete lifecycle support',
      'about.mission.list3': 'Build clinical knowledge locally',
      'about.vision.title': 'Vision',
      'about.vision.desc': 'To be the most trusted medical technology partner in the Arab and African world — recognized not just for the products we supply, but for the clinical outcomes we help achieve.',
      'about.vision.list1': 'Lead in regional healthcare innovation',
      'about.vision.list2': 'Expand to 30+ countries by 2030',
      'about.vision.list3': 'Develop local manufacturing capacity',
      'about.values.title': 'Values',
      'about.values.desc': 'Our culture is built on six core principles that guide every decision we make — from product selection to how we treat our clients and each other.',
      'about.values.list1': 'Integrity in every interaction',
      'about.values.list2': 'Excellence without compromise',
      'about.values.list3': 'Innovation and continuous learning',
      'about.values.list4': 'Accountability to our clients',
      'about.objectives.title': 'Strategic Objectives',
      'about.objectives.desc': 'Our strategic objectives for the next five years focus on expanding our footprint, enhancing our capabilities, and strengthening our position as a leading medical technology partner.',
      'about.objectives.list1': 'Expand to 30+ countries by 2030',
      'about.objectives.list2': 'Develop local manufacturing capacity',
      'about.objectives.list3': 'Lead in regional healthcare innovation',
      'about.timeline.label': 'Our Journey',
      'about.timeline.title': '25 Years of <span>Milestones</span>',
      // Footer
      'footer.desc':       'Advanced medical solutions connecting healthcare providers with world-class technology since 1999.',
      'footer.company':    'Company',
      'footer.services':   'Services',
      'footer.products':  'products',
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
      'nav.equipment': 'المنتجات',
      'nav.products': 'المنتجات',
      'nav.categories':'عرض جميع الفئات',
      'nav.partners':  'الشركاء',
      'nav.news':      'الأخبار',
      'nav.videos':    'الفيديوهات',
      'nav.contact':   'اتصل بنا',
      'slide1.tag':   'تقنية رعاية صحية متطورة',
      'slide1.title': 'الطب الدقيق من أجل <em>عالم الغد</em>',
      'slide1.sub':   'نوفر أحدث المنتجات والحلول الطبية للمستشفيات والعيادات في جميع أنحاء المنطقة بخبرة سريرية لا مثيل لها.',
      'slide1.btn1':  'استكشف المنتجات',
      'slide1.btn2':  'قصتنا',
      'slide2.tag':   'تميّز في التشخيص',
      'slide2.title': 'تصوير تشخيصي <em>بأحدث التقنيات</em>',
      'slide2.sub':   'توفر حلول التصوير لدينا وضوحًا لا مثيل له، مما يتيح تشخيصات أسرع وأكثر دقة لنتائج أفضل للمرضى.',
      'slide2.btn1':  'عرض المنتجات',
      'slide2.btn2':  'قصتنا',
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
      'equip.label':    'منتجاتنا',
      'equip.title':    'تكنولوجيا طبية <span>متقدمة</span>',
      'equip.desc':     'من التصوير التشخيصي إلى الأنظمة الجراحية، نوفر كامل طيف المنتجات الطبية التي تحتاجها منشأتك.',
      'equip.btn':      'عرض جميع المنتجات',
      'cats.label':    'تخصصاتنا',
      'cats.title':    'تصفح حسب <span>الفئة</span>',
      'cats.desc':     'ست فئات طبية متخصصة — من التصوير التشخيصي إلى الأنظمة الجراحية. انقر على أي فئة لاستكشاف مجموعة المنتجات الكاملة.',
      'news.label':    'آخر الأخبار',
      'news.title':    'تحديثات <span>الصناعة</span> الطبية',
      'news.desc':     'ابق على اطلاع بأحدث إطلاقات المنتجات والدراسات السريرية ورؤى الصناعة من الشركة العربية الافريقية للصناعات الطبية وشركائنا العالميين.',
      'equip.viewDetails': 'عرض التفاصيل',
      'equip.new': 'جديد',
      'equip.all': 'الكل',
      'equip.products': 'منتجات',
      'equip.noEquipment': 'لم يتم العثور على معدات',
      'equip.tryAdjust': 'جرب تعديل البحث أو الفلتر.',
      'cats.product': 'منتج',
      'cats.products': 'منتجات',
      'cats.item': 'عنصر',
      'cats.items': 'عناصر',
      'partners.label': 'شركاؤنا',
      'partners.title': 'موثوق به من قِبَل <span>قادة الصناعة</span>',
      'partners.desc':  'نتعاون مع شركات التكنولوجيا الطبية المعترف بها عالميًا لنقدم لك الأفضل.',
      'partners.btn':   'تعرف على جميع الشركاء',
      'test1.quote':  '"غيّرت ميدكور قسم الأشعة لدينا. كانت عملية تركيب جهاز الرنين المغناطيسي ودعم ما بعد البيع استثنائيين."',
      'test1.name':   'د. رانيا حسن',
      'test1.role':   'رئيسة قسم الأشعة، مركز القاهرة الطبي',
      'test2.quote':  '"المعرفة السريرية للفريق لا مثيل لها. هم لا يبيعون المنتجات فحسب — بل يقدمون حلولًا متكاملة."',
      'test2.name':   'أحمد مصطفى',
      'test2.role':   'مدير المستشفى، مجموعة دلتا الصحية',
      'test3.quote':  '"توصيل سريع، تركيب احترافي، ودعم فعّال. ميدكور خيارنا الوحيد للتكنولوجيا الطبية."',
      'test3.name':   'د. سارة الأمين',
      'test3.role':   'مديرة العناية المركزة، المستشفى الوطني',
      'contact.label':    'اتصل بنا',
      'contact.title':    'لنبدأ <span>محادثة</span>',
      'contact.desc':     'سواء كنت تحتاج إلى عرض توضيحي للمنتج، أو استشارة فنية، أو معلومات عن الأسعار — نحن هنا للمساعدة.',
      'contact.info':     'معلومات الاتصال',
      'contact.addr.lbl': 'المقر الرئيسي',
      'contact.addr.val': 'برج كورنيش النيل 42، الطابق 12<br/>القاهرة، مصر 11511',
      'contact.phone.lbl':'أرقام الهاتف',
      'contact.phone.val':'+20 2 1234 5678<br/>+20 100 123 4567',
      'contact.email.lbl':'البريد الإلكتروني',
      'contact.email.val':'info@AACMI.com<br/>support@AACMI.com',
      'contact.whatsapp.lbl':'واتساب',
      'contact.whatsapp.val':'+20 100 123 4567',
      'contact.form.title': 'أرسل لنا رسالة',
      'contact.form.desc': 'املأ النموذج أدناه وسترد أحد متخصصينا خلال يوم عمل واحد.',
      'contact.form.fullname': 'الاسم الكامل',
      'contact.form.fullname.placeholder': 'اسمك الأول',
      'contact.form.email': 'البريد الإلكتروني',
      'contact.form.email.placeholder': 'بريدك@الإلكتروني.مصر',
      'contact.form.phone': 'الهاتف',
      'contact.form.phone.placeholder': '+20 ...',
      'contact.form.subject': 'الموضوع',
      'contact.form.subject.default': 'اختر موضوعًا…',
      'contact.form.subject.equipment': 'استفسار عن معدات',
      'contact.form.subject.demo': 'طلب عرض توضيحي للمنتج',
      'contact.form.subject.partnership': 'فرصة شراكة',
      'contact.form.subject.other': 'أخرى',
      'contact.form.message': 'الرسالة',
      'contact.form.message.placeholder': 'أخبرنا عن متطلباتك…',
      'contact.form.send': 'إرسال الرسالة',
      'contact.form.success.title': 'تم إرسال الرسالة!',
      'contact.form.success.msg': 'شكرًا لتواصلك معنا. سيتصل بك أحد أعضاء فريقنا خلال يوم عمل واحد.',
      // News
      'news.title': 'تحديثات <em>الصناعة الطبية</em>',
      'news.desc': 'إطلاق المنتجات، الدراسات السريرية، إعلانات الشراكات، وتحليل الصناعة من AACMI وشبكتنا العالمية.',
      'news.search.placeholder': 'البحث في المقالات…',
      'news.newsletter.label': 'النشرة الإخبارية',
      'news.newsletter.title': 'ابقَ في المقدمة',
      'news.newsletter.desc': 'احصل على أحدث أخبار التكنولوجيا الطبية، إطلاق المنتجات، والرؤى السريرية في بريدك الإلكتروني كل أسبوعين.',
      // News dynamic
      'news.readmore': 'اقرأ القصة الكاملة',
      'news.video': 'فيديو',
      'news.views': 'مشاهدات',
      'news.latest': 'آخر الأخبار',
      'news.articles': 'مقالات',
      'partners.viewdetails': 'عرض التفاصيل',
      // About
      'about.eyebrow': 'من نحن',
      'about.title': 'تطوير الرعاية الصحية <br/><em>منذ 1999</em>',
      'about.desc': 'الشركة العربية الأفريقية للصناعات الطبية (AACMI) هي مزود رائد للمعدات الطبية يزود المستشفيات والعيادات ومراكز التشخيص في مصر وأفريقيا بتكنولوجيا عالمية المستوى.',
      'about.story.label': 'قصتنا',
      'about.story.title': 'مبنية على الثقة، <span>مدفوعة بالابتكار</span>',
      'about.story.lead': 'ما بدأ كمكتب استيراد صغير في القاهرة نمى ليصبح أكثر شركات المنتجات الطبية ثقة في المنطقة — تحويل مدفوع بالالتزام غير المشروط بالتميز السريري.',
      'about.story.p1': 'تأسست AACMI في عام 1999 بغرض واحد: سد الفجوة بين الابتكار الطبي العالمي ومقدمي الرعاية الصحية الذين يحتاجون إليه أكثر. أدرك مؤسسونا، فريق من المهندسين الحيويين والمتخصصين السريريين، أن الوصول إلى المنتجات المناسبة يمكن أن ينقذ الأرواح حرفيًا.',
      'about.story.p2': 'على مدى خمسة وعشرين عامًا، بنينا علاقات مع أبرز الشركات المصنعة في العالم، وتوسعنا عبر 18 دولة، وطورنا بنية تحتية للخدمات تضمن أن كل نظام نزوده يعمل على أعلى مستوى طوال عمره.',
      'about.pillar.quality.title': 'الجودة أولاً',
      'about.pillar.quality.desc': 'كل منتج نزوده يلبي أو يتجاوز معايير الأجهزة الطبية الدولية.',
      'about.pillar.patient.title': 'مركز على المريض',
      'about.pillar.patient.desc': 'جميع القرارات تنبع من سؤال واحد: هل هذا يحسن نتائج المرضى؟',
      'about.pillar.global.title': 'الوصول العالمي',
      'about.pillar.global.desc': 'شراكات دولية مع أكثر من 40 مصنعًا رائدًا عبر 6 قارات.',
      'about.pillar.support.title': 'دعم دائم',
      'about.pillar.support.desc': 'دعم فني على مدار 24/7 مع مهندسين معتمدين متاحين على مدار الساعة.',
      'about.mvv.label': 'ما نؤمن به',
      'about.mvv.title': 'الرسالة، الرؤية، القيم & <span>الأهداف الاستراتيجية</span>',
      'about.mission.title': 'الرسالة',
      'about.mission.desc': 'جعل التكنولوجيا الطبية العالمية المستوى متاحة لكل مقدم رعاية صحية في منطقتنا — ضمان حصول الأطباء على الأدوات التي يحتاجونها لتقديم أفضل رعاية ممكنة للمرضى.',
      'about.mission.list1': 'توزيع معدات من أفضل الفئات',
      'about.mission.list2': 'تقديم دعم كامل لدورة الحياة',
      'about.mission.list3': 'بناء المعرفة السريرية محليًا',
      'about.vision.title': 'الرؤية',
      'about.vision.desc': 'أن نكون أكثر شريك تكنولوجيا طبية ثقة في العالم العربي والأفريقي — معروفين ليس فقط بالمنتجات التي نزودها، بل بالنتائج السريرية التي نساعد في تحقيقها.',
      'about.vision.list1': 'الريادة في الابتكار الصحي الإقليمي',
      'about.vision.list2': 'التوسع إلى أكثر من 30 دولة بحلول 2030',
      'about.vision.list3': 'تطوير القدرة التصنيعية المحلية',
      'about.values.title': 'القيم',
      'about.values.desc': 'ثقافتنا مبنية على ست مبادئ أساسية توجه كل قرار نتخذه — من اختيار المنتج إلى كيفية معاملتنا لعملائنا ولبعضنا البعض.',
      'about.values.list1': 'النزاهة في كل تفاعل',
      'about.values.list2': 'التميز بدون تنازلات',
      'about.values.list3': 'الابتكار والتعلم المستمر',
      'about.values.list4': 'المساءلة تجاه عملائنا',
      'about.objectives.title': 'الأهداف الاستراتيجية',
      'about.objectives.desc': 'تركز أهدافنا الاستراتيجية للسنوات الخمس القادمة على توسيع نطاقنا، تعزيز قدراتنا، وتعزيز موقعنا كشريك رائد في التكنولوجيا الطبية.',
      'about.objectives.list1': 'التوسع إلى أكثر من 30 دولة بحلول 2030',
      'about.objectives.list2': 'تطوير القدرة التصنيعية المحلية',
      'about.objectives.list3': 'الريادة في الابتكار الصحي الإقليمي',
      'about.timeline.label': 'رحلتنا',
      'about.timeline.title': '25 عامًا من <span>الإنجازات</span>',
      // Videos
      'videos.eyebrow': 'مكتبة الفيديو',
      'videos.title': 'شاهد، تعلم، <em>استكشف</em>',
      'videos.desc': 'عروض المنتجات، جلسات التدريب السريري، مقابلات الخبراء، أبرز الأحداث، ومراجعات الإجراءات الجراحية — كلها في مكان واحد.',
      // Categories
      'categories.eyebrow': 'فئات منتجاتنا',
      'categories.title': 'استكشف <em>منتجاتنا</em> الطبية',
      'categories.desc': 'ست فئات متخصصة تشمل التصوير التشخيصي، الأنظمة الجراحية، الرعاية الحرجة وأكثر — كلها مستمدة من أبرز الشركات المصنعة الطبية في العالم.',
      'categories.label': '6 فئات',
      // Videos
      'videos.eyebrow': 'Video Library',
      'videos.title': 'Watch, Learn, <em>Explore</em>',
      'videos.desc': 'Product demonstrations, clinical training sessions, expert interviews, event highlights, and surgical procedure walkthroughs — all in one place.',
      // Categories
      'categories.eyebrow': 'Our Product Categories',
      'categories.title': 'Explore Our Medical <em>Equipment</em>',
      'categories.desc': 'Six specialized categories spanning diagnostic imaging, surgical systems, critical care and more — all sourced from the world\'s leading medical manufacturers.',
      'categories.label': '6 Categories',
      'footer.desc':       'حلول طبية متقدمة تربط مزودي الرعاية الصحية بالتكنولوجيا العالمية منذ 1999.',
      'footer.company':    'الشركة',
      'footer.services':   'الخدمات',
      'footer.equipment':  'المنتجات',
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
  const STORAGE_KEY = 'aacmi_lang';
  let currentLang = localStorage.getItem(STORAGE_KEY) || 'en';

  // Make available globally
  window.translations = translations;
  window.currentLang = currentLang;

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

    // Translate select options [data-i18n]
    document.querySelectorAll('option[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (t[key] !== undefined) {
        el.textContent = t[key];
      }
    });

    // Save choice
    localStorage.setItem(STORAGE_KEY, lang);
    currentLang = lang;
    window.currentLang = lang;

    // Update dynamic content
    if (window.equipUpdateFilters) window.equipUpdateFilters();
    if (window.equipRender) window.equipRender();
    if (window.newsRender) window.newsRender();
    if (window.partnersRender) window.partnersRender();
  }

  // Toggle on click
  btn.addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'ar' : 'en');
  });

  // Apply on page load
  applyLanguage(currentLang);
})();
