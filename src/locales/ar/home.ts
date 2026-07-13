export const home = {
  hero: {
    headline: 'كان من المفترض أن يتم اكتشافه',
    subhead: 'رحلات مخصصة عبر المدن القديمة، ممرات الأطلس وسكون الصحراء — يقودها من يعرف كل حرفي باسمه.',
    cta: 'ابدأ رحلتك',
    ctaSecondary: 'استكشف الوجهات',
    trustLine: 'وكالة مغربية مرخصة · ٢٠٠+ مسافر سعيد',
  },
  proofBar: {
    items: [
      { number: '7', label: 'رحلات منسقة' },
      { number: '٢٠٠+', label: 'مسافرون سعداء' },
      { number: '٩٨%', label: 'تقييمات 5 نجوم' },
      { number: '٢٤/٧', label: 'دعم واتساب' },
    ],
  },
  destinations: {
    title: 'رحلاتنا المميزة',
    items: [
      { id: 'morocco-grand-tour', name: 'المغرب الكبير', region: 'رحلة 9 أيام', tagline: 'رحلة شاملة عبر المدن الإمبراطورية والصحراء والجبال.', gradient: 'linear-gradient(165deg, #8C3E1E 0%, #5a2810 100%)', mark: 'Ⅰ', isBlue: false },
      { id: 'sahara-3-days', name: 'الصحراء', region: '3 أيام', tagline: 'كثبان إرگ الشبي، قوافل الجمال عند شروق الشمس وليلة تحت النجوم.', gradient: 'linear-gradient(155deg, #7a5e28 0%, #A8843D 100%)', mark: 'Ⅱ', isBlue: false },
      { id: 'imperial-cities', name: 'المدن الإمبراطورية', region: '4 أيام', tagline: 'فاس، مكناس، الرباط — مدن تاريخية وقصور خفية.', gradient: 'linear-gradient(165deg, #0d2d38 0%, #1F4D5C 100%)', mark: 'Ⅲ', isBlue: false },
      { id: 'chefchaouen-blue-pearl', name: 'شفشاون', region: '3 أيام', tagline: 'اللؤلؤة الزرقاء للريف — أزقة ملونة، شلالات وغروب شمس.', gradient: 'linear-gradient(155deg, #1a3a5c 0%, #2B6CB0 100%)', mark: 'Ⅳ', isBlue: true },
      { id: 'atlas-escape', name: 'الأطلس', region: '3 أيام', tagline: 'قمم ثلجية، وديان خضراء وقرى بربرية أصيلة.', gradient: 'linear-gradient(155deg, #1a1210 0%, #2B2622 100%)', mark: 'Ⅴ', isBlue: false },
      { id: 'akchour-waterfalls', name: 'أكشور', region: 'يومين', tagline: 'شلالات فيروزية، جسر الله وغابات أرز الريف.', gradient: 'linear-gradient(155deg, #0d4d3e 0%, #1a7a5a 100%)', mark: 'Ⅵ', isBlue: false },
      { id: 'marrakech-agafay', name: 'مراكش و أكافاي', region: '3 أيام', tagline: 'بالون عند شروق الشمس، عشاء في الصحراء وقصور مراكش.', gradient: 'linear-gradient(155deg, #7a3e28 0%, #C96A3D 100%)', mark: 'Ⅶ', isBlue: false },
    ],
  },
  itineraries: {
    title: 'كل رحلة هي قصة',
    items: [
      { id: 'morocco-grand-tour', title: 'المغرب الكبير', duration: '9 أيام', price_from: 2500, highlights: ['رحلة بالون عند شروق الشمس', 'شفشاون، اللؤلؤة الزرقاء', 'عشاء في صحراء أكافاي'] },
      { id: 'sahara-3-days', title: 'الصحراء', duration: '3 أيام', price_from: 450, highlights: ['رحلة جمال عند غروب الشمس', 'مخيم فاخر في الصحراء', 'عبور الأطلس'] },
      { id: 'imperial-cities', title: 'المدن الإمبراطورية', duration: '4 أيام', price_from: 600, highlights: ['مدينة فاس القديمة', 'آثار وليلي الرومانية', 'مسجد الحسن الثاني'] },
      { id: 'atlas-escape', title: 'الأطلس', duration: '3 أيام', price_from: 350, highlights: ['قرى بربرية', 'رحلات مشي موجهة', 'إطلالات على الجبال'] },
      { id: 'chefchaouen-blue-pearl', title: 'شفشاون', duration: '3 أيام', price_from: 260, highlights: ['المدينة الزرقاء', 'شلال رأس الماء', 'غروب الشمس في المسجد الإسباني'] },
      { id: 'akchour-waterfalls', title: 'أكشور', duration: 'يومين', price_from: 180, highlights: ['شلالات أكشور', 'جسر الله', 'غابة الأرز'] },
      { id: 'marrakech-agafay', title: 'مراكش و أكافاي', duration: '3 أيام', price_from: 390, highlights: ['بالون عند شروق الشمس', 'عشاء في أكافاي', 'قصر الباهية'] },
    ],
  },
  values: {
    title: 'لماذا تسافر معنا',
    subtitle: 'تجارب أصيلة يثق بها المسافرون حول العالم.',
    items: [
      { title: 'وكالة محلية مرخصة', description: 'مسجلة ومؤمنة ومعتمدة من قبل سلطات السياحة المغربية.' },
      { title: 'مسارات شخصية', description: 'كل رحلة مصممة حسب اهتماماتك وسرعتك وأسلوب سفرك.' },
      { title: 'خدمة 5 نجوم', description: 'أكثر من 200 مسافر قيمونا بـ5 نجوم على جوجل وتريب أدفايزر.' },
    ],
  },
  founder: {
    title: 'تعرف على يوسف — خبيرك المحلي في عالم شفشاون الخفي',
    description: 'ولد ونشأ في المدينة الزرقاء الأسطورية في المغرب، يوسف يرشد المسافرين عبر المدينة القديمة لشفشاون منذ 2016. مع ما يقارب عقدًا من الخبرة العملية، يقدم شيئًا لا يمكن لأي تطبيق أو دليل سياحي تقديمه: وصول حقيقي إلى الأزقة السرية، والحياة المحلية الأصيلة، والقصص خلف الجدران الزرقاء.',
    secondParagraph: 'سواء كنت هنا للتصوير الفوتوغرافي المذهل، أو الانغماس الثقافي، أو ببساطة لتضيع بشكل جميل — يوسف سيجعل تجربتك لا تُنسى.',
    badges: ['مرشد معتمد', 'تقييمات 5 نجوم', 'حجز آمن'],
  },
  gallery: {
    title: 'معرض المسافرين',
    subtitle: 'لحظات التقطها مسافرونا.',
    images: [
      '/images/gallery/1.jpg',
      '/images/gallery/2.jpg',
      '/images/gallery/3.jpg',
    ],
  },
  footer: {
    about: 'من نحن',
    privacy: 'سياسة الخصوصية',
    contact: 'اتصل بنا',
    copyright: '© Y&ZLand Tours. جميع الحقوق محفوظة.',
  },
};
