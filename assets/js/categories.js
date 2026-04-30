/* ============================================================
   ACMI — categories.js
   Single source of truth for all 6 categories
   Images: assets/images/44.png → 49.png (white icons on dark bg)
   ============================================================ */

const CATEGORIES_DATA = [
  {
    id: 1,
    slug: 'mri',
    name: 'MRI Systems',
    nameAr: 'أجهزة الرنين المغناطيسي',
    image: 'assets/images/48.png',
    bgColor: '#8b1e2d',
    icon: 'bi-disc',
    desc: 'Ultra-high-field magnetic resonance imaging systems with AI-assisted diagnostics and zero-helium technology.',
    descAr: 'أجهزة تصوير بالرنين المغناطيسي عالية الحقل مع تشخيص مدعوم بالذكاء الاصطناعي وتقنية الهيليوم الصفري.',
    equipFilter: 'MRI'
  },
  {
    id: 2,
    slug: 'ct',
    name: 'CT Scanners',
    nameAr: 'أجهزة التصوير المقطعي',
    image: 'assets/images/47.png',
    bgColor: '#8b1e2d',
    icon: 'bi-circle-square',
    desc: 'High-resolution computed tomography scanners with ultra-fast acquisition speeds and advanced dose reduction.',
    descAr: 'أجهزة تصوير مقطعي عالية الدقة بسرعات التقاط فائقة وتقليل متطور لجرعة الإشعاع.',
    equipFilter: 'CT'
  },
  {
    id: 3,
    slug: 'ultrasound',
    name: 'Ultrasound',
    nameAr: 'الموجات فوق الصوتية',
    image: 'assets/images/46.png',
    bgColor: '#8b1e2d',
    icon: 'bi-broadcast',
    desc: 'Premium real-time 4D ultrasound systems for obstetrics, cardiology, radiology, and point-of-care diagnostics.',
    descAr: 'أجهزة الموجات فوق الصوتية ثلاثية الأبعاد في الوقت الفعلي للتوليد وأمراض القلب والأشعة والتشخيص.',
    equipFilter: 'Ultrasound'
  },
  {
    id: 4,
    slug: 'critical-care',
    name: 'Critical Care',
    nameAr: 'العناية المركزة',
    image: 'assets/images/45.png',
    bgColor: '#8b1e2d',
    icon: 'bi-activity',
    desc: 'Advanced life support and critical care systems including ventilators, infusion pumps, and patient warming.',
    descAr: 'أنظمة متقدمة لدعم الحياة والعناية المركزة بما في ذلك أجهزة التنفس الاصطناعي ومضخات التسريب.',
    equipFilter: 'Critical Care'
  },
  {
    id: 5,
    slug: 'monitoring',
    name: 'Patient Monitoring',
    nameAr: 'مراقبة المريض',
    image: 'assets/images/44.png',
    bgColor: '#8b1e2d',
    icon: 'bi-heart-pulse',
    desc: 'Multi-parameter patient monitoring solutions for ICU, OR, and general ward — with real-time analytics and EHR integration.',
    descAr: 'حلول مراقبة المريض متعددة المعاملات للعناية المركزة وغرفة العمليات والأجنحة العامة.',
    equipFilter: 'Monitoring'
  },
  {
    id: 6,
    slug: 'surgical',
    name: 'Surgical Systems',
    nameAr: 'الأنظمة الجراحية',
    image: 'assets/images/49.png',
    bgColor: '#8b1e2d',
    icon: 'bi-scissors',
    desc: 'State-of-the-art surgical platforms including robotic surgery, endoscopy, and minimally invasive systems.',
    descAr: 'منصات جراحية متطورة تشمل الجراحة الروبوتية والمنظار والأنظمة طفيفة التوغل.',
    equipFilter: 'Surgical'
  }
];
