/* Dr Ibrahim El Dabah — dental clinic site data
   Every value here comes from the clinic's own public Facebook page (or the
   logo the doctor sent). Nothing is invented: if a value is unknown it stays
   empty and the page marks it as missing. */

var SITE = {
  build: 'v1',

  clinic: {
    nameAr: 'د. إبراهيم الدباح',
    nameEn: 'Dr Ibrahim Abdel Hamid El Dabah',
    subAr: 'طب وتجميل الأسنان',
    subEn: 'Dental Clinic',
    areaAr: 'الإسكندرية · ميامي الجديدة',
    areaEn: 'Alexandria · Miami El Gedida',

    /* +20 12 24847000 on the clinic page; his own posts say "احجز موعدك واتس 012 24847000" */
    phone: '01224847000',
    whatsapp: '01224847000',
    email: 'dr.ibrahim003@gmail.com',

    addressAr: 'ش مدرسة القدس، ميامي الجديدة، الإسكندرية',
    addressEn: 'School El Quds St, Miami El Gedida, Alexandria',
    addressNoteAr: 'أعلى ميامي ماركت وبجوار عثمان ماركت',
    addressNoteEn: 'Above Miami Market, next to Othman Market',
    mapQuery: 'ش مدرسة القدس ميامي الجديدة الاسكندرية',

    /* The clinic has not published working hours, so the page makes no hours
       claim: it says the time is confirmed with the clinic on WhatsApp. */
    hoursAr: 'بتتأكد مع العيادة على واتساب وقت الحجز',
    hoursEn: 'Confirmed with the clinic on WhatsApp when you book',
    hoursNoteAr: 'اختار اليوم والوقت اللي يناسبك، والعيادة هتأكدلك الميعاد.',
    hoursNoteEn: 'Pick the day and time that suit you, and the clinic confirms the appointment.',

    facebook: 'https://www.facebook.com/profile.php?id=100082579188647'
  },

  credentials: [
    { ar: 'رئيس قسم الأسنان', en: 'Head of the dental department' },
    { ar: 'مدير وحدة ومكتب صحة الحمام', en: 'Manager of El Hammam health unit and office' },
    { ar: 'حاصل على الزمالة البريطانية', en: 'Holder of the British fellowship' }
  ],

  /* Only treatments named in the clinic's own posts. */
  services: [
    {
      id: 'laser', icon: 'laser',
      ar: { t: 'حشو ليزر تجميلي', d: 'حشو تجميلي بالليزر، مع إزالة الحشوات القديمة والتسوس.' },
      en: { t: 'Cosmetic laser fillings', d: 'Cosmetic laser fillings, including removal of old fillings and decay.' }
    },
    {
      id: 'root', icon: 'root',
      ar: { t: 'علاج العصب وتيجان الزيركون', d: 'علاج وحشو العصب، وتركيب تاج زيركون لحماية السن.' },
      en: { t: 'Root canal and zirconia crowns', d: 'Root canal treatment, finished with a zirconia crown to protect the tooth.' }
    },
    {
      id: 'scaling', icon: 'scaling',
      ar: { t: 'إزالة الجير والتلميع', d: 'إزالة الجير وتلميع الأسنان، شامل الكشف.' },
      en: { t: 'Scaling and polishing', d: 'Tartar removal and tooth polishing, examination included.' }
    },
    {
      id: 'airflow', icon: 'airflow',
      ar: { t: 'التنظيف بالهواء (Air flow)', d: 'إزالة تصبغات الشاي والقهوة والتدخين بالتنظيف والتلميع بالهواء.' },
      en: { t: 'Air flow polishing', d: 'Clears tea, coffee and smoking stains with air polishing.' }
    },
    {
      id: 'rehab', icon: 'rehab',
      ar: { t: 'تأهيل الفم الكامل', d: 'تأهيل كامل للفك: حشوات وعصب وليزر ودعامات، مع ضبط العضة واللثة.' },
      en: { t: 'Full mouth rehabilitation', d: 'Full jaw rehabilitation: fillings, root canals, laser work and posts, with bite and gum adjustment.' }
    },
    {
      id: 'save', icon: 'save',
      ar: { t: 'إنقاذ السن من الخلع', d: 'علاج التسوس العميق تحت مستوى اللثة لإنقاذ السن بدل خلعه.' },
      en: { t: 'Saving a tooth from extraction', d: 'Treating deep decay below the gum line to save the tooth instead of removing it.' }
    }
  ],

  /* first entry of the booking dropdown */
  exam: { id: 'exam', ar: 'كشف واستشارة', en: 'Examination and consultation' },

  i18n: {
    ar: {
      page_title: 'د. إبراهيم الدباح — عيادة أسنان في ميامي الجديدة، الإسكندرية',
      page_desc: 'احجز موعدك مع د. إبراهيم الدباح، عيادة أسنان في ميامي الجديدة بالإسكندرية. اختار الخدمة واليوم والوقت، والطلب يوصل على واتساب العيادة.',
      strip_book: 'حجز المواعيد على واتساب',
      brand: 'د. إبراهيم الدباح',
      brand_sub: 'طب وتجميل الأسنان',
      nav_services: 'الخدمات',
      nav_doctor: 'عن الطبيب',
      nav_contact: 'بيانات العيادة',
      nav_book: 'احجز موعد',
      call: 'اتصل بالعيادة',
      lang_switch: 'English',

      hero_eyebrow: 'الإسكندرية · ميامي الجديدة',
      hero_h1: 'ابتسامتك تبدأ بموعد',
      hero_p: 'احجز مع د. إبراهيم الدباح في خطوتين: اختار الخدمة واليوم والوقت، وهنبعتلك رسالة حجز جاهزة على واتساب العيادة.',
      hero_cta: 'احجز موعدك',
      hero_call: 'اتصل بالعيادة',
      hero_note: 'الحجز على واتساب — من غير تحويل ولا تسجيل حساب.',
      hero_card_cap: 'عيادة أسنان',

      cred_h: 'نبذة سريعة',

      svc_eyebrow: 'الخدمات',
      svc_h: 'الخدمات المتاحة',
      svc_p: 'العلاجات اللي بيقدمها د. إبراهيم في العيادة.',

      doc_eyebrow: 'عن الطبيب',
      doc_h: 'د. إبراهيم الدباح',
      doc_p: 'طبيب أسنان في ميامي الجديدة بالإسكندرية، رئيس قسم الأسنان، ومدير وحدة ومكتب صحة الحمام، وحاصل على الزمالة البريطانية.',
      doc_p2: 'الحجز بيتم على واتساب العيادة، والموعد بيتأكد من العيادة قبل الحضور.',
      doc_link: 'صفحة العيادة على فيسبوك',

      how_eyebrow: 'طريقة الحجز',
      how_h: '٣ خطوات بس',
      how_1_t: 'اختار الخدمة',
      how_1_d: 'من قائمة الخدمات المتاحة في العيادة.',
      how_2_t: 'حدد اليوم والوقت',
      how_2_d: 'اليوم المفضل والوقت اللي يناسبك.',
      how_3_t: 'ابعت على واتساب',
      how_3_d: 'الرسالة جاهزة — تفتح واتساب وتبعتها للعيادة.',

      bk_eyebrow: 'الحجز',
      bk_h: 'احجز موعدك',
      bk_p: 'املأ البيانات وهنجهزلك رسالة الحجز على واتساب العيادة.',
      f_name: 'الاسم بالكامل',
      f_name_ph: 'اكتب اسمك',
      f_phone: 'رقم الموبايل',
      f_phone_ph: '01xxxxxxxxx',
      f_service: 'الخدمة',
      f_day: 'اليوم المفضل',
      f_time: 'الوقت المفضل',
      f_today: 'النهاردة',
      f_tomorrow: 'بكرة',
      bk_submit: 'تجهيز طلب الحجز',
      bk_secure: 'بياناتك بتتبعت للعيادة على واتساب بس.',

      err_name: 'اكتب الاسم (٣ حروف على الأقل).',
      err_phone: 'رقم مصري لازم يكون ١١ رقم ويبدأ بـ 010 أو 011 أو 012 أو 015.',
      err_service: 'اختار الخدمة.',
      err_day: 'اختار اليوم المفضل.',
      err_day_past: 'اختار يوم من النهاردة أو بعده.',
      f_service_pick: 'اختار الخدمة',
      err_time: 'اختار الوقت المفضل.',

      sheet_h: 'طلب الحجز جاهز',
      sheet_p: 'افتح واتساب وابعت الرسالة للعيادة، وهي هتأكدلك الموعد.',
      sheet_send: 'إرسال على واتساب',
      sheet_copy: 'نسخ الرسالة',
      sheet_copied: 'تم النسخ',
      sheet_close: 'إغلاق',
      no_wa: 'رقم واتساب العيادة لسه مش متسجل على الموقع.',

      ct_eyebrow: 'بيانات العيادة',
      ct_h: 'مكان العيادة والتواصل',
      ct_phone: 'الموبايل وواتساب',
      ct_addr: 'العنوان',
      ct_hours: 'المواعيد',
      ct_mail: 'الإيميل',
      ct_map: 'افتح على خرائط جوجل',
      ct_wa: 'افتح واتساب',

      ft_tag: 'عيادة أسنان — ميامي الجديدة، الإسكندرية',
      ft_rights: 'كل الحقوق محفوظة',
      toast_call: 'رقم العيادة لسه مش متسجل على الموقع.',
      toast_copy_fail: 'مقدرتش أنسخ — اختار الرسالة وانسخها بنفسك.'
    },

    en: {
      page_title: 'Dr Ibrahim El Dabah — Dental clinic in Miami El Gedida, Alexandria',
      page_desc: 'Book an appointment with Dr Ibrahim El Dabah, a dental clinic in Miami El Gedida, Alexandria. Pick the service, day and time, and the request goes to the clinic on WhatsApp.',
      strip_book: 'Book on WhatsApp',
      brand: 'Dr Ibrahim El Dabah',
      brand_sub: 'Dental Clinic',
      nav_services: 'Services',
      nav_doctor: 'About',
      nav_contact: 'Clinic details',
      nav_book: 'Book',
      call: 'Call the clinic',
      lang_switch: 'العربية',

      hero_eyebrow: 'Alexandria · Miami El Gedida',
      hero_h1: 'Your smile starts with a visit',
      hero_p: 'Book with Dr Ibrahim El Dabah in two steps: choose the service, day and time, and get a ready-made booking message for the clinic on WhatsApp.',
      hero_cta: 'Book an appointment',
      hero_call: 'Call the clinic',
      hero_note: 'Booking happens on WhatsApp — no account, no card.',
      hero_card_cap: 'Dental clinic',

      cred_h: 'At a glance',

      svc_eyebrow: 'Services',
      svc_h: 'Treatments at the clinic',
      svc_p: 'The treatments Dr Ibrahim provides at the clinic.',

      doc_eyebrow: 'About',
      doc_h: 'Dr Ibrahim El Dabah',
      doc_p: 'Dentist in Miami El Gedida, Alexandria. Head of the dental department, manager of El Hammam health unit and office, and holder of the British fellowship.',
      doc_p2: 'Booking runs through the clinic on WhatsApp, and the clinic confirms the appointment before you come in.',
      doc_link: 'The clinic page on Facebook',

      how_eyebrow: 'How booking works',
      how_h: 'Three steps',
      how_1_t: 'Pick the service',
      how_1_d: 'From the treatments offered at the clinic.',
      how_2_t: 'Choose day and time',
      how_2_d: 'The day and time that suit you.',
      how_3_t: 'Send on WhatsApp',
      how_3_d: 'The message is ready — open WhatsApp and send it.',

      bk_eyebrow: 'Booking',
      bk_h: 'Book an appointment',
      bk_p: 'Fill in the details and we will prepare your booking message for the clinic on WhatsApp.',
      f_name: 'Full name',
      f_name_ph: 'Your name',
      f_phone: 'Mobile number',
      f_phone_ph: '01xxxxxxxxx',
      f_service: 'Service',
      f_day: 'Preferred day',
      f_time: 'Preferred time',
      f_today: 'Today',
      f_tomorrow: 'Tomorrow',
      bk_submit: 'Prepare booking request',
      bk_secure: 'Your details go to the clinic on WhatsApp only.',

      err_name: 'Please write your name (at least 3 letters).',
      err_phone: 'An Egyptian mobile number is 11 digits starting 010, 011, 012 or 015.',
      err_service: 'Please choose the service.',
      err_day: 'Please choose the preferred day.',
      err_day_past: 'Please choose today or a later day.',
      f_service_pick: 'Choose a service',
      err_time: 'Please choose the preferred time.',

      sheet_h: 'Your request is ready',
      sheet_p: 'Open WhatsApp and send the message to the clinic; they will confirm the appointment.',
      sheet_send: 'Send on WhatsApp',
      sheet_copy: 'Copy message',
      sheet_copied: 'Copied',
      sheet_close: 'Close',
      no_wa: 'The clinic WhatsApp number is not set on the site yet.',

      ct_eyebrow: 'Clinic details',
      ct_h: 'Where to find the clinic',
      ct_phone: 'Mobile and WhatsApp',
      ct_addr: 'Address',
      ct_hours: 'Hours',
      ct_mail: 'Email',
      ct_map: 'Open in Google Maps',
      ct_wa: 'Open WhatsApp',

      ft_tag: 'Dental clinic — Miami El Gedida, Alexandria',
      ft_rights: 'All rights reserved',
      toast_call: 'The clinic phone number is not set on the site yet.',
      toast_copy_fail: 'Copy failed — select the message and copy it yourself.'
    }
  }
};
