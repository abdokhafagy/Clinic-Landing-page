/* ═══════════════════════════════════════════════════════════
   NovaCare Clinic  ·  script.js
   Premium SaaS-style Medical Clinic — All Interactions
   ═══════════════════════════════════════════════════════════ */

'use strict';

/* ─────────────────────────────────────────────────────────
   1.  TRANSLATION SYSTEM
   ───────────────────────────────────────────────────────── */
const translations = {
  en: {
    /* Navbar */
    nav_home:           'Home',
    nav_about:          'About',
    nav_services:       'Services',
    nav_doctors:        'Doctors',
    nav_testimonials:   'Testimonials',
    nav_contact:        'Contact',
    nav_cta:            'Book Appointment',
    /* Hero */
    hero_badge:         'Trusted by 10,000+ Patients',
    hero_title_1:       'Advanced Healthcare',
    hero_title_2:       'for a Healthier Tomorrow',
    hero_subtitle:      'World-class medical care delivered with compassion and cutting-edge technology. Your health is our highest priority.',
    hero_cta_primary:   'Book Appointment',
    hero_cta_secondary: 'Explore Services',
    stat_years:         'Years Experience',
    stat_doctors:       'Expert Doctors',
    stat_patients:      'Happy Patients',
    hcf_vitals:         'Vitals Monitoring',
    hcf_realtime:       'Real-time tracking',
    hcf_available:      'Available 24/7',
    /* Features */
    features_tag:       'Why Choose Us',
    features_title:     'Healthcare Excellence, Redefined',
    features_subtitle:  'We combine medical expertise with modern technology to deliver care that makes a real difference.',
    feat1_title:        'Expert Doctors',
    feat1_desc:         'Our team of board-certified specialists brings decades of combined experience across every medical discipline.',
    feat2_title:        'Advanced Equipment',
    feat2_desc:         'Equipped with the latest diagnostic and therapeutic technology for precise, fast, and accurate results.',
    feat3_title:        '24/7 Support',
    feat3_desc:         'Round-the-clock medical support and emergency care so you\'re never alone when you need us most.',
    feat_learn_more:    'Learn More →',
    /* Services */
    services_tag:       'What We Offer',
    services_title:     'Our Medical Services',
    services_subtitle:  'Comprehensive healthcare solutions covering a wide range of medical specialties.',
    svc1_title:         'General Medicine',
    svc1_desc:          'Comprehensive primary care for all ages, from routine check-ups to complex chronic disease management.',
    svc2_title:         'Cardiology',
    svc2_desc:          'Advanced heart health services including ECG, echocardiography, stress testing, and preventive cardiology.',
    svc3_title:         'Dermatology',
    svc3_desc:          'Expert skin care for conditions including acne, eczema, psoriasis, and advanced cosmetic dermatology.',
    svc4_title:         'Orthopedics',
    svc4_desc:          'Bone, joint, and muscle care with minimally invasive surgical options and comprehensive rehabilitation.',
    svc5_title:         'Pediatrics',
    svc5_desc:          'Dedicated child health services from newborn care to adolescent medicine, delivered with warmth.',
    svc6_title:         'Neurology',
    svc6_desc:          'Comprehensive neurological care for headaches, epilepsy, stroke, and complex neurological disorders.',
    /* Doctors */
    doctors_tag:        'Our Team',
    doctors_title:      'Meet Our Specialists',
    doctors_subtitle:   'Dedicated professionals committed to delivering the highest standard of patient care.',
    doc1_name:          'Dr. Sarah Mitchell',
    doc1_spec:          'Cardiologist',
    doc1_desc:          '15 years of experience in interventional cardiology and heart failure management.',
    doc2_name:          'Dr. James Chen',
    doc2_spec:          'Neurologist',
    doc2_desc:          'Specialist in epilepsy and movement disorders with over 12 years of clinical expertise.',
    doc3_name:          'Dr. Leila Hassan',
    doc3_spec:          'Pediatrician',
    doc3_desc:          'Compassionate pediatric care specialist with expertise in developmental medicine.',
    doc4_name:          'Dr. Omar Farouq',
    doc4_spec:          'Orthopedic Surgeon',
    doc4_desc:          'Pioneer in minimally invasive joint replacement surgery with an outstanding surgical record.',
    /* Testimonials */
    testimonials_tag:      'Patient Stories',
    testimonials_title:    'What Our Patients Say',
    testimonials_subtitle: 'Real experiences from real patients who trusted NovaCare with their health.',
    test1_text:  '"The level of care at NovaCare is absolutely outstanding. Dr. Mitchell diagnosed my condition quickly and the entire staff was warm and professional throughout my treatment."',
    test1_name:  'Emily Thompson',
    test1_role:  'Cardiology Patient',
    test2_text:  '"After years of undiagnosed headaches, Dr. Chen finally identified the root cause and created a treatment plan that changed my life. The advanced diagnostic equipment here is unlike anything I\'ve seen."',
    test2_name:  'Michael Reeves',
    test2_role:  'Neurology Patient',
    test3_text:  '"Bringing my children to NovaCare Pediatrics is always a pleasure. Dr. Hassan has an incredible way with kids and the 24/7 support line has been a lifesaver on multiple occasions."',
    test3_name:  'Priya Nair',
    test3_role:  'Pediatrics Parent',
    /* Appointment */
    appt_tag:          'Get Started',
    appt_title:        'Book Your Appointment',
    appt_subtitle:     'Schedule a visit with one of our specialists. We\'ll confirm within 24 hours.',
    form_name:         'Full Name',
    form_email:        'Email Address',
    form_phone:        'Phone Number',
    form_date:         'Preferred Date',
    form_dept:         'Department',
    form_dept_default: 'Select Department',
    form_dept_1:       'General Medicine',
    form_dept_2:       'Cardiology',
    form_dept_3:       'Dermatology',
    form_dept_4:       'Orthopedics',
    form_dept_5:       'Pediatrics',
    form_dept_6:       'Neurology',
    form_msg:          'Message (optional)',
    form_submit:       'Book Appointment',
    success_title:     'Appointment Requested!',
    success_msg:       'We have received your request and will confirm your appointment within 24 hours. Thank you!',
    /* Contact */
    contact_tag:       'Reach Us',
    contact_title:     'Get In Touch',
    contact_subtitle:  'We\'re here to help. Reach out through any of the channels below.',
    ct_addr_label:     'Address',
    ct_addr:           '123 Health Avenue, Medical District, New York, NY 10001',
    ct_addr_short:     '123 Health Ave, NY 10001',
    ct_phone_label:    'Phone',
    ct_email_label:    'Email',
    /* Footer */
    footer_tagline:    'Advanced healthcare delivered with compassion and technology. Your health is our highest priority.',
    footer_quick_links:'Quick Links',
    footer_services:   'Services',
    footer_contact:    'Contact',
    footer_hours:      'Mon–Sat: 8AM – 8PM',
    footer_copy:       '© 2026 NovaCare Clinic. All rights reserved.',
    footer_privacy:    'Privacy Policy',
    footer_terms:      'Terms of Service',
  },

  ar: {
    /* Navbar */
    nav_home:           'الرئيسية',
    nav_about:          'من نحن',
    nav_services:       'خدماتنا',
    nav_doctors:        'الأطباء',
    nav_testimonials:   'آراء المرضى',
    nav_contact:        'تواصل معنا',
    nav_cta:            'احجز موعدًا',
    /* Hero */
    hero_badge:         'موثوق به من قِبل أكثر من 10,000 مريض',
    hero_title_1:       'رعاية صحية متقدمة',
    hero_title_2:       'من أجل غدٍ أكثر صحة',
    hero_subtitle:      'رعاية طبية عالمية المستوى تُقدَّم بتعاطف وأحدث التقنيات. صحتك هي أولويتنا القصوى.',
    hero_cta_primary:   'احجز موعدًا',
    hero_cta_secondary: 'استكشف خدماتنا',
    stat_years:         'سنوات خبرة',
    stat_doctors:       'طبيب متخصص',
    stat_patients:      'مريض سعيد',
    hcf_vitals:         'مراقبة العلامات الحيوية',
    hcf_realtime:       'متابعة فورية',
    hcf_available:      'متاح على مدار الساعة',
    /* Features */
    features_tag:       'لماذا تختارنا',
    features_title:     'التميز في الرعاية الصحية',
    features_subtitle:  'نجمع بين الخبرة الطبية والتكنولوجيا الحديثة لتقديم رعاية تُحدث فرقًا حقيقيًا.',
    feat1_title:        'أطباء متخصصون',
    feat1_desc:         'فريقنا من المتخصصين المعتمدين يجمع عقودًا من الخبرة المشتركة في كل تخصص طبي.',
    feat2_title:        'أجهزة متطورة',
    feat2_desc:         'مجهزون بأحدث التقنيات التشخيصية والعلاجية للحصول على نتائج دقيقة وسريعة.',
    feat3_title:        'دعم على مدار الساعة',
    feat3_desc:         'دعم طبي ورعاية طارئة على مدار الساعة لأنك لن تكون وحيدًا عند الحاجة.',
    feat_learn_more:    'اعرف المزيد ←',
    /* Services */
    services_tag:       'ما نقدمه',
    services_title:     'خدماتنا الطبية',
    services_subtitle:  'حلول رعاية صحية شاملة تغطي مجموعة واسعة من التخصصات الطبية.',
    svc1_title:         'الطب العام',
    svc1_desc:          'رعاية أولية شاملة لجميع الأعمار، من الفحوصات الدورية إلى إدارة الأمراض المزمنة.',
    svc2_title:         'أمراض القلب',
    svc2_desc:          'خدمات صحة القلب المتقدمة بما فيها رسم القلب والصدى وتقييم الإجهاد.',
    svc3_title:         'الأمراض الجلدية',
    svc3_desc:          'رعاية متخصصة للبشرة لحالات حب الشباب والإكزيما والصدفية والتجميل.',
    svc4_title:         'جراحة العظام',
    svc4_desc:          'رعاية العظام والمفاصل والعضلات مع خيارات جراحية طفيفة التوغل وإعادة تأهيل شاملة.',
    svc5_title:         'طب الأطفال',
    svc5_desc:          'خدمات صحة الطفل من حديثي الولادة إلى المراهقين بدفء ومهارة عالية.',
    svc6_title:         'طب الأعصاب',
    svc6_desc:          'رعاية عصبية شاملة للصداع والصرع والسكتة الدماغية والاضطرابات العصبية.',
    /* Doctors */
    doctors_tag:        'فريقنا',
    doctors_title:      'تعرف على متخصصينا',
    doctors_subtitle:   'محترفون متفانون ملتزمون بتقديم أعلى معايير رعاية المرضى.',
    doc1_name:          'د. سارة ميتشيل',
    doc1_spec:          'طبيبة قلبية',
    doc1_desc:          'خبرة 15 عامًا في قسطرة القلب وإدارة فشل القلب.',
    doc2_name:          'د. جيمس تشن',
    doc2_spec:          'طبيب أعصاب',
    doc2_desc:          'متخصص في الصرع واضطرابات الحركة بخبرة سريرية تزيد عن 12 عامًا.',
    doc3_name:          'د. ليلى حسن',
    doc3_spec:          'طبيبة أطفال',
    doc3_desc:          'متخصصة في رعاية الأطفال مع خبرة في طب النمو وصحة الطفل.',
    doc4_name:          'د. عمر فاروق',
    doc4_spec:          'جراح عظام',
    doc4_desc:          'رائد في جراحة استبدال المفاصل طفيفة التوغل بسجل جراحي متميز.',
    /* Testimonials */
    testimonials_tag:      'قصص المرضى',
    testimonials_title:    'ماذا يقول مرضانا',
    testimonials_subtitle: 'تجارب حقيقية من مرضى حقيقيين وثقوا بنوفا كير بصحتهم.',
    test1_text:  '"مستوى الرعاية في نوفا كير رائع للغاية. قامت د. ميتشيل بتشخيص حالتي بسرعة وكان الفريق بأكمله دافئًا ومحترفًا طوال فترة علاجي."',
    test1_name:  'إيميلي تومبسون',
    test1_role:  'مريضة أمراض قلبية',
    test2_text:  '"بعد سنوات من الصداع غير المشخص، تمكن د. تشن أخيرًا من تحديد السبب الجذري ووضع خطة علاجية غيرت حياتي."',
    test2_name:  'مايكل ريفز',
    test2_role:  'مريض أمراض عصبية',
    test3_text:  '"زيارة أطفالي لعيادة الأطفال في نوفا كير دائمًا ممتعة. تتمتع د. حسن بأسلوب رائع مع الأطفال وخط الدعم على مدار الساعة كان منقذًا."',
    test3_name:  'بريا ناير',
    test3_role:  'أم في قسم الأطفال',
    /* Appointment */
    appt_tag:          'ابدأ الآن',
    appt_title:        'احجز موعدك',
    appt_subtitle:     'جدول زيارة مع أحد متخصصينا. سنؤكد خلال 24 ساعة.',
    form_name:         'الاسم الكامل',
    form_email:        'البريد الإلكتروني',
    form_phone:        'رقم الهاتف',
    form_date:         'التاريخ المفضل',
    form_dept:         'التخصص',
    form_dept_default: 'اختر التخصص',
    form_dept_1:       'الطب العام',
    form_dept_2:       'أمراض القلب',
    form_dept_3:       'الأمراض الجلدية',
    form_dept_4:       'جراحة العظام',
    form_dept_5:       'طب الأطفال',
    form_dept_6:       'طب الأعصاب',
    form_msg:          'رسالة (اختياري)',
    form_submit:       'احجز الموعد',
    success_title:     'تم طلب الموعد!',
    success_msg:       'استلمنا طلبك وسنؤكد موعدك خلال 24 ساعة. شكرًا لك!',
    /* Contact */
    contact_tag:       'تواصل معنا',
    contact_title:     'ابقَ على تواصل',
    contact_subtitle:  'نحن هنا للمساعدة. تواصل معنا عبر أي من القنوات أدناه.',
    ct_addr_label:     'العنوان',
    ct_addr:           '123 شارع الصحة، الحي الطبي، نيويورك 10001',
    ct_addr_short:     '123 شارع الصحة، نيويورك 10001',
    ct_phone_label:    'الهاتف',
    ct_email_label:    'البريد الإلكتروني',
    /* Footer */
    footer_tagline:    'رعاية صحية متقدمة تُقدَّم بتعاطف وتكنولوجيا. صحتك هي أولويتنا القصوى.',
    footer_quick_links:'روابط سريعة',
    footer_services:   'الخدمات',
    footer_contact:    'تواصل معنا',
    footer_hours:      'الاثنين – السبت: ٨ص – ٨م',
    footer_copy:       '© 2026 عيادة نوفا كير. جميع الحقوق محفوظة.',
    footer_privacy:    'سياسة الخصوصية',
    footer_terms:      'شروط الخدمة',
  }
};

/* Validation messages */
const validationMessages = {
  en: {
    name_required:  'Please enter your full name.',
    email_required: 'Please enter your email address.',
    email_invalid:  'Please enter a valid email address.',
    phone_required: 'Please enter your phone number.',
    phone_invalid:  'Please enter a valid phone number.',
    date_required:  'Please select a preferred date.',
    date_past:      'Please select a future date.',
    dept_required:  'Please select a department.',
  },
  ar: {
    name_required:  'يرجى إدخال اسمك الكامل.',
    email_required: 'يرجى إدخال بريدك الإلكتروني.',
    email_invalid:  'يرجى إدخال بريد إلكتروني صحيح.',
    phone_required: 'يرجى إدخال رقم هاتفك.',
    phone_invalid:  'يرجى إدخال رقم هاتف صحيح.',
    date_required:  'يرجى اختيار تاريخ مفضل.',
    date_past:      'يرجى اختيار تاريخ مستقبلي.',
    dept_required:  'يرجى اختيار التخصص.',
  }
};

/* ─ setLanguage() ──────────────────────────────────────── */
function setLanguage(lang) {
  const t = translations[lang];
  if (!t) return;

  // Apply text / placeholder translations
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (!t[key]) return;
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.setAttribute('placeholder', t[key]);
    } else if (el.tagName === 'OPTION') {
      el.textContent = t[key];
    } else {
      el.textContent = t[key];
    }
  });

  // RTL / LTR direction
  document.documentElement.setAttribute('dir',      lang === 'ar' ? 'rtl' : 'ltr');
  document.documentElement.setAttribute('lang',     lang);
  document.documentElement.setAttribute('data-lang',lang);

  // Language button label shows the opposite language
  const langLabel = document.getElementById('lang-label');
  if (langLabel) langLabel.textContent = lang === 'ar' ? 'EN' : 'AR';

  // Persist
  localStorage.setItem('nc-lang', lang);
}

/* ─────────────────────────────────────────────────────────
   2.  THEME SYSTEM
   ───────────────────────────────────────────────────────── */
function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('nc-theme', theme);
}

/* ─────────────────────────────────────────────────────────
   3.  PAGE LOAD INIT
   ───────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  /* ── 3a. Restore preferences ── */
  const savedTheme = localStorage.getItem('nc-theme')
    || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  setTheme(savedTheme);

  const savedLang = localStorage.getItem('nc-lang') || 'en';
  setLanguage(savedLang);

  /* ── 3b. Remove loading class (triggers fade-in) ── */
  requestAnimationFrame(() => {
    document.body.classList.remove('loading');
  });

  /* ─────────────────────────────────────────────────────────
     4.  NAVBAR — THEME TOGGLE
     ───────────────────────────────────────────────────────── */
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  /* ─────────────────────────────────────────────────────────
     5.  LANGUAGE TOGGLE
     ───────────────────────────────────────────────────────── */
  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-lang') || 'en';
      setLanguage(current === 'en' ? 'ar' : 'en');
    });
  }

  /* ─────────────────────────────────────────────────────────
     6.  NAVBAR — SCROLL EFFECT
     ───────────────────────────────────────────────────────── */
  const navbar = document.getElementById('navbar');
  function handleNavbarScroll() {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  /* ─────────────────────────────────────────────────────────
     7.  SCROLL PROGRESS BAR
     ───────────────────────────────────────────────────────── */
  const progressBar = document.getElementById('scroll-progress');
  function updateProgressBar() {
    if (!progressBar) return;
    const scrollTop    = window.scrollY || document.documentElement.scrollTop;
    const docHeight    = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = scrollPercent + '%';
  }
  window.addEventListener('scroll', updateProgressBar, { passive: true });

  /* ─────────────────────────────────────────────────────────
     8.  BACK TO TOP BUTTON
     ───────────────────────────────────────────────────────── */
  const backToTop = document.getElementById('back-to-top');
  function handleBackToTop() {
    if (!backToTop) return;
    backToTop.classList.toggle('visible', window.scrollY > 500);
  }
  window.addEventListener('scroll', handleBackToTop, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ─────────────────────────────────────────────────────────
     9.  SCROLL REVEAL — INTERSECTION OBSERVER
     ───────────────────────────────────────────────────────── */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el    = entry.target;
          const delay = el.getAttribute('data-delay') || '0';
          el.style.transitionDelay = delay + 'ms';
          el.classList.add('active');
          revealObserver.unobserve(el); // Once revealed, stop observing
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ─────────────────────────────────────────────────────────
     10.  TESTIMONIAL SLIDER
     ───────────────────────────────────────────────────────── */
  const slides       = document.querySelectorAll('.testimonial-slide');
  const dots         = document.querySelectorAll('.dot');
  const sliderWrap   = document.querySelector('.testimonials-wrapper');
  let   currentSlide = 0;
  let   autoplayTimer;

  function showSlide(index) {
    slides.forEach((s, i) => {
      s.classList.toggle('active', i === index);
    });
    dots.forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });
    currentSlide = index;
  }

  function nextSlide() {
    showSlide((currentSlide + 1) % slides.length);
  }
  function prevSlide() {
    showSlide((currentSlide - 1 + slides.length) % slides.length);
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(nextSlide, 5000);
  }
  function stopAutoplay() {
    clearInterval(autoplayTimer);
  }

  // Dot click
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-idx'), 10);
      showSlide(idx);
      startAutoplay();
    });
  });

  // Arrow buttons
  const prevBtn = document.querySelector('.slider-prev');
  const nextBtn = document.querySelector('.slider-next');
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startAutoplay(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startAutoplay(); });

  // Pause on hover
  if (sliderWrap) {
    sliderWrap.addEventListener('mouseenter', stopAutoplay);
    sliderWrap.addEventListener('mouseleave', startAutoplay);
  }

  // Touch support for slider
  let touchStartX = 0;
  const sliderEl = document.getElementById('testimonials-slider');
  if (sliderEl) {
    sliderEl.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    sliderEl.addEventListener('touchend',   e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        diff > 0 ? nextSlide() : prevSlide();
        startAutoplay();
      }
    });
  }

  // Init slider
  showSlide(0);
  startAutoplay();

  /* ─────────────────────────────────────────────────────────
     11.  APPOINTMENT FORM — VALIDATION & SUBMIT
     ───────────────────────────────────────────────────────── */
  const form       = document.getElementById('appointment-form');
  const submitBtn  = document.getElementById('submit-btn');
  const successMsg = document.getElementById('form-success');

  /* Select "has-value" class helper for floating label on select */
  const deptSelect = document.getElementById('f-dept');
  if (deptSelect) {
    deptSelect.addEventListener('change', () => {
      deptSelect.classList.toggle('has-value', deptSelect.value !== '');
    });
  }

  function getValidationMsg(key) {
    const lang = document.documentElement.getAttribute('data-lang') || 'en';
    return (validationMessages[lang] || validationMessages.en)[key];
  }

  function showError(inputId, errId, message) {
    const input = document.getElementById(inputId);
    const err   = document.getElementById(errId);
    if (input) input.classList.add('error');
    if (err)   err.textContent = message;
  }
  function clearError(inputId, errId) {
    const input = document.getElementById(inputId);
    const err   = document.getElementById(errId);
    if (input) input.classList.remove('error');
    if (err)   err.textContent = '';
  }

  function validateForm() {
    let valid = true;

    // Name
    const name = document.getElementById('f-name');
    clearError('f-name', 'err-name');
    if (!name || name.value.trim().length < 2) {
      showError('f-name', 'err-name', getValidationMsg('name_required'));
      valid = false;
    }

    // Email
    const email    = document.getElementById('f-email');
    const emailRgx = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    clearError('f-email', 'err-email');
    if (!email || !email.value.trim()) {
      showError('f-email', 'err-email', getValidationMsg('email_required'));
      valid = false;
    } else if (!emailRgx.test(email.value.trim())) {
      showError('f-email', 'err-email', getValidationMsg('email_invalid'));
      valid = false;
    }

    // Phone
    const phone    = document.getElementById('f-phone');
    const phoneRgx = /^[+\d\s\-().]{7,20}$/;
    clearError('f-phone', 'err-phone');
    if (!phone || !phone.value.trim()) {
      showError('f-phone', 'err-phone', getValidationMsg('phone_required'));
      valid = false;
    } else if (!phoneRgx.test(phone.value.trim())) {
      showError('f-phone', 'err-phone', getValidationMsg('phone_invalid'));
      valid = false;
    }

    // Date
    const dateInput = document.getElementById('f-date');
    clearError('f-date', 'err-date');
    if (!dateInput || !dateInput.value) {
      showError('f-date', 'err-date', getValidationMsg('date_required'));
      valid = false;
    } else {
      const chosen = new Date(dateInput.value);
      const today  = new Date();
      today.setHours(0, 0, 0, 0);
      if (chosen < today) {
        showError('f-date', 'err-date', getValidationMsg('date_past'));
        valid = false;
      }
    }

    // Department
    clearError('f-dept', 'err-dept');
    if (!deptSelect || !deptSelect.value) {
      showError('f-dept', 'err-dept', getValidationMsg('dept_required'));
      valid = false;
    }

    return valid;
  }

  if (form) {
    // Clear errors on input
    form.querySelectorAll('input, select, textarea').forEach(el => {
      el.addEventListener('input',  () => { el.classList.remove('error'); const errEl = document.getElementById('err-' + el.id.replace('f-','')); if (errEl) errEl.textContent = ''; });
      el.addEventListener('change', () => { el.classList.remove('error'); const errEl = document.getElementById('err-' + el.id.replace('f-','')); if (errEl) errEl.textContent = ''; });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateForm()) return;

      // Loading state
      if (submitBtn) {
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
      }

      // Simulate API call
      setTimeout(() => {
        if (submitBtn) {
          submitBtn.classList.remove('loading');
          submitBtn.disabled = false;
        }
        // Show success
        form.style.display = 'none';
        if (successMsg) {
          successMsg.style.display = 'flex';
          // Re-trigger layout for animation
          requestAnimationFrame(() => successMsg.classList.add('visible'));
        }
        // Reset after 5 seconds
        setTimeout(() => {
          form.reset();
          if (deptSelect) deptSelect.classList.remove('has-value');
          form.style.display = '';
          if (successMsg) {
            successMsg.classList.remove('visible');
            successMsg.style.display = 'none';
          }
        }, 5000);
      }, 1600);
    });
  }

  /* ─────────────────────────────────────────────────────────
     12.  BUTTON RIPPLE EFFECT
     ───────────────────────────────────────────────────────── */
  document.querySelectorAll('.btn-ripple').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect   = this.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height) * 2;
      const x      = e.clientX - rect.left - size / 2;
      const y      = e.clientY - rect.top  - size / 2;
      const ripple = document.createElement('span');
      ripple.classList.add('ripple-span');
      ripple.style.cssText = `
        width: ${size}px; height: ${size}px;
        left: ${x}px; top: ${y}px;
      `;
      this.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });

  /* ─────────────────────────────────────────────────────────
     13.  PARALLAX — HERO FLOATING SHAPES
     ───────────────────────────────────────────────────────── */
  const shapes = [
    { el: document.querySelector('.shape-1'), speed: 0.08  },
    { el: document.querySelector('.shape-2'), speed: -0.06 },
    { el: document.querySelector('.shape-3'), speed: 0.12  },
    { el: document.querySelector('.shape-4'), speed: -0.10 },
  ];

  function updateParallax() {
    const sy = window.scrollY;
    shapes.forEach(({ el, speed }) => {
      if (el) el.style.transform = `translateY(${sy * speed}px)`;
    });
  }
  window.addEventListener('scroll', updateParallax, { passive: true });

  /* ─────────────────────────────────────────────────────────
     14.  MOBILE HAMBURGER MENU
     ───────────────────────────────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen.toString());
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ─────────────────────────────────────────────────────────
     15.  SMOOTH SCROLL — NAV LINKS
     ───────────────────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ─────────────────────────────────────────────────────────
     16.  NAVBAR ACTIVE LINK HIGHLIGHT
     ───────────────────────────────────────────────────────── */
  const sections    = document.querySelectorAll('section[id]');
  const navAnchors  = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navAnchors.forEach(a => {
            a.style.color = '';
            a.style.background = '';
          });
          const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
          if (active) {
            active.style.color      = 'var(--primary)';
            active.style.background = 'rgba(59,130,246,0.08)';
          }
        }
      });
    },
    { rootMargin: '-50% 0px -40% 0px' }
  );
  sections.forEach(s => sectionObserver.observe(s));

  /* ─────────────────────────────────────────────────────────
     17.  INIT: SET TODAY AS MIN DATE
     ───────────────────────────────────────────────────────── */
  const dateInput = document.getElementById('f-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  /* ─────────────────────────────────────────────────────────
     18.  FOOTER — DYNAMIC YEAR
     ───────────────────────────────────────────────────────── */
  const copyEl = document.querySelector('[data-i18n="footer_copy"]');
  if (copyEl) {
    const year = new Date().getFullYear();
    copyEl.textContent = copyEl.textContent.replace(/\d{4}/, year);
    // Also update translation object so language switch stays correct
    translations.en.footer_copy = `© ${year} NovaCare Clinic. All rights reserved.`;
    translations.ar.footer_copy = `© ${year} عيادة نوفا كير. جميع الحقوق محفوظة.`;
  }

}); /* end DOMContentLoaded */
