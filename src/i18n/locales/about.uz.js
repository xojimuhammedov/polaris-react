// «Biz haqimizda» sahifasi — o‘zbekcha. Manba: «Sayt uchun. Biz haqimizda. Qisqargan» (01–06) hujjatlari.
// ru/en fayllar xuddi shu tuzilmaga ega bo‘lishi shart (massivlar uzunligi va kalitlar bir xil).
export default {
  seoTitle: 'Biz haqimizda',
  seoDescription:
    'Polaris Guides School — professional gidlarni tayyorlash va ularning kasbiy rivojlanishiga ko‘maklashishga ixtisoslashgan ta’lim maktabi. Asoschi, missiya, ta’lim tizimi, o‘quvchilar va hamkorlar.',
  eyebrow: 'Biz haqimizda',
  title: 'Biz kimmiz?',
  intro:
    'Polaris Guides School — professional gidlarni tayyorlash va ularning kasbiy rivojlanishiga ko‘maklashishga ixtisoslashgan ta’lim maktabi.',
  navLabel: 'Sahifa bo‘limlari',
  nav: ['Biz kimmiz', 'Asoschi haqida', 'Missiya va qadriyatlar', 'Ta’lim tizimi', 'O‘quvchilarimiz', 'Hamkorlarimiz'],
  planned: 'Rejalashtirilgan',
  motto: 'Bilimdan — professional faoliyatga.',
  photoPh: 'Haqiqiy foto uchun joy',

  // 01. Biz kimmiz?
  who: {
    kicker: '01 · Biz kimmiz',
    text: 'Ta’lim metodologiyamiz ko‘p yillik pedagogik faoliyat va 15 yildan ortiq amaliy turizm tajribasiga asoslangan.',
    pillars: [
      { icon: 'book', title: 'Ta’lim', text: 'Professional gidlarni tayyorlash' },
      { icon: 'layers', title: 'Platforma', text: 'Uzluksiz bilim va kasbiy rivojlanish' },
      { icon: 'users', title: 'Hamjamiyat', text: 'Kasbiy aloqalar va tajriba almashish' }
    ],
    photosLabel: 'Amaliy darslardan lavhalar',
    photos: ['Samarqand', 'Buxoro', 'Xiva', 'Toshkent'],
    photoCaption: 'amaliy dars'
  },

  // 02. Asoschi haqida
  founderKicker: '02 · Asoschi haqida',
  photoAlt: '{{name}} — Polaris Guides School asoschisi',
  founder: {
    name: 'Jasurbek Jo‘rayevich',
    role: 'Founder · Asoschi',
    tagline: 'Pedagog, professional gid-tarjimon va turoperator',
    bio: [
      'Polaris Guides School va Polaris Magic Travel asoschisi. Kasbiy faoliyati oliy ta’lim, xalqaro akademik hamkorlik va amaliy turizm tajribasini birlashtiradi.'
    ],
    stats: [
      { value: '15 yil', label: 'Turizm tajribasi' },
      { value: '~200', label: 'O‘quvchilar' },
      { value: '1 000+', label: 'Xorijiy sayyohlar' },
      { value: '200+', label: 'Xorijiy guruhlar uchun turlar' }
    ]
  },
  timelineKicker: 'Kasbiy faoliyat',
  timelineTitle: '2005-yildan bugungacha',
  timeline: [
    { year: '2005', text: 'Italiyada ilk grant va ta’lim' },
    { year: '2008–2010', text: 'O‘zMU — fransuz tili o‘qituvchisi' },
    { year: '2011–2017', text: 'JIDU — marketing va italyan tili; 2011-yilgi grant' },
    { year: '2015–2016', text: '«Toshkent» telekanali — tarjimon' },
    { year: '2020–2025', text: 'O‘zDJTU — italyan tili, Erasmus va tarjimalar' },
    { year: '2022', text: 'Università per Stranieri di Perugia magistraturasi va Italiyadagi kitob' },
    {
      year: '2023',
      text: 'Hurmat medali va Polaris loyihalari',
      image: 'images/founder-award.jpg',
      imageAlt: 'Perudja chet elliklar universitetining hurmat medalini topshirish marosimi'
    },
    { year: '2026', text: 'Tiziana Agostini bilan yangi kitob' }
  ],
  recognition: {
    title: 'Xalqaro ta’lim va e’tirof',
    items: [
      { icon: 'globe', title: 'Xalqaro ta’lim', text: '2005 va 2011-yillardagi Italiya grantlari, 2022-yilgi magistratura.' },
      { icon: 'users', title: 'Akademik hamkorlik', text: 'Erasmus loyihalari va talabalar mobilligi.' },
      { icon: 'medal', title: 'Xalqaro e’tirof', text: '2023-yilda Perudja universitetining hurmat medali.' },
      { icon: 'book', title: 'Mualliflik va tarjima', text: '2022-yilgi italyan tilidagi kitob, Marko Polo va boshqa tarjimalar.' }
    ],
    bookKicker: 'Yangi kitob',
    bookTitle: 'Samarcanda e Uzbekistan. Cuore del mondo',
    bookMeta: '2026 · Antiga Edizioni, Italiya',
    bookText:
      'Tiziana Agostini va Jasurbek Khudayberdiev hammuallifligida, O‘zbekiston Respublikasi Madaniyat vazirligi ko‘magida tayyorlangan kitob.'
  },
  founding: {
    title: 'Polarisning tashkil etilishi',
    text: '2023-yilda pedagogik va amaliy turizm tajribasini birlashtirish maqsadida Polaris tashkil etildi.',
    branches: [
      { name: 'Guides School', text: 'Professional ta’lim' },
      { name: 'Magic Travel', text: 'Xalqaro turizm' }
    ],
    result: 'Ta’lim + amaliyot'
  },
  appealLabel: 'Asoschining murojaati',
  appeal:
    'Men ko‘p yillar universitetlarda dars berdim, xorijda tahsil oldim va turizm sohasida ishladim. Turizmning changini ham, oftobini ham yetarlicha ko‘rdim. Polarisni tashkil etishdan maqsadim — shu bilim va tajribamni siz bilan bo‘lishish. Biz sizga bilim, tajriba va yo‘l-yo‘riq beramiz. Sizdan esa ishtiyoq, intizom va tashabbus kutamiz.',

  // 03. Missiya va qadriyatlar
  mission: {
    kicker: '03 · Missiya va qadriyatlar',
    title: 'Missiyamiz va qadriyatlarimiz',
    missionTitle: 'Bizning missiyamiz',
    mission: [
      'O‘zbekiston turizm sohasi uchun bilimli, mustaqil fikrlaydigan, mas’uliyatli va xalqaro turizm bozorida faoliyat yurita oladigan professional gidlarni tayyorlash.',
      'Ta’lim orqali insonlarga yangi kasb egallash, o‘z salohiyatini namoyon etish va moliyaviy mustaqillikka intilishda ko‘maklashamiz.'
    ],
    formula: ['Nazariy ta’lim', 'Real turizm bozori'],
    purpose: 'Polarisni tashkil etishdan maqsad — ta’lim va kasbiy faoliyat o‘rtasidagi masofani qisqartirish.',
    valuesTitle: 'Bizning oltita qadriyatimiz',
    values: [
      { title: 'Kasbiy professionallik', text: 'Bilim, mahorat, intizom va mas’uliyat.' },
      { title: 'Mustaqil fikrlash', text: 'Mustaqil izlanish, tahlil va asoslangan fikr.' },
      { title: 'Moliyaviy mustaqillik', text: 'Kasbiy bilim va mehnat orqali iqtisodiy imkoniyatlarni kengaytirish.' },
      { title: 'Uzluksiz rivojlanish', text: 'Doimiy o‘rganish va kasbiy mahoratni oshirish.' },
      { title: 'Kasbiy halollik', text: 'Ishonchli axborot, kasbiy etika va madaniy hurmat.' },
      { title: 'Hamkorlik va professional hamjamiyat', text: 'Tajriba almashish va birgalikda rivojlanish.' }
    ],
    modelTitle: 'Biz qanday mutaxassislarni tayyorlaymiz?',
    modelCenter: 'Polaris professional gidi',
    model: ['Chuqur bilim', 'Mustaqil fikrlash', 'Nutq mahorati', 'Amaliy tajriba', 'Kasbiy etika', 'Shaxsiy tashabbus'],
    modelMotto: 'Bilimli. Mustaqil. Mas’uliyatli. Tashabbuskor.',
    goalsTitle: 'Polaris ta’limining maqsadi',
    goals: [
      { title: 'Bilim', text: 'Dunyoni va o‘z mamlakatini anglash.' },
      { title: 'Kasb', text: 'Professional ko‘nikmalarni egallash.' },
      { title: 'Faoliyat', text: 'Turizm bozorida o‘z o‘rnini topish.' },
      { title: 'Mustaqillik', text: 'Shaxsiy va iqtisodiy imkoniyatlarni kengaytirish.' },
      { title: 'Rivojlanish', text: 'Yangi kasbiy marralar sari intilish.' }
    ],
    visionKicker: 'Vision',
    visionTitle: 'Kelajak haqidagi tasavvurimiz',
    vision:
      'Polarisni professional ta’lim, raqamli bilim resurslari, amaliy tajriba va kasbiy hamkorlikni birlashtiruvchi zamonaviy ekotizimga aylantirish. O‘zbekistonda professional gidlik madaniyatini rivojlantirishga hissa qo‘shish.',
    visionTagline: 'Bilimli inson. Professional mutaxassis. Mustaqil shaxs.'
  },

  // 04. Ta’lim tizimi
  system: {
    kicker: '04 · Ta’lim tizimi',
    title: 'Polaris ta’lim tizimi',
    whyTitle: 'Nima uchun aynan Polaris?',
    why: [
      { icon: 'globe', title: 'Real turizm tajribasi', text: '15 yildan ortiq professional tajribaga asoslangan ta’lim.' },
      { icon: 'video', title: 'Tizimli videodarslar', text: 'Modullar asosida mustaqil o‘rganish va takrorlash.' },
      { icon: 'mapPin', title: 'Shaharlarda amaliyot', text: 'Toshkent, Samarqand, Buxoro va Xivada amaliy darslar.' },
      { icon: 'doc', title: 'Kasbiy hujjatlar', text: 'Malaka talablariga muvofiq hujjatlarni olishda ko‘mak.' },
      { icon: 'briefcase', title: 'Ishga yo‘naltirish', text: 'Kasbiy faoliyatni boshlash va turfirmalar bilan ishlash.' },
      { icon: 'bookmark', title: 'Professional portfolio', text: 'CV, shaxsiy brend va kasbiy salohiyatni namoyish etish.' },
      { icon: 'users', title: 'Professional aloqalar', text: 'Gidlar, turfirmalar va soha vakillari bilan hamkorlik.' },
      { icon: 'book', title: 'Metodik materiallar', text: 'Master Script, obyekt pasportlari va Visual Cue Cards.', planned: true }
    ],
    methodTitle: 'Bizning ta’lim metodologiyamiz',
    methodLead:
      'Polaris ta’lim metodologiyasi 15 yildan ortiq professional gidlik va pedagogik tajribaga asoslangan. Ta’lim jarayoni bilimni kasbiy ko‘nikma va amaliy tajribaga aylantirishga yo‘naltirilgan.',
    method: [
      { icon: 'book', title: 'Bilim', text: 'Ishonchli manbalardan ma’lumot to‘plash.' },
      { icon: 'globe', title: 'Turizm konteksti', text: 'Ma’lumotni turistga moslab saralash.' },
      { icon: 'mic', title: 'Gid nutqi', text: 'Saralangan ma’lumotni qiziqarli hikoyaga aylantirish.' },
      { icon: 'mapPin', title: 'Amaliyot', text: 'Bilim va nutqni real kasbiy faoliyatda qo‘llash.' }
    ],
    exampleTitle: 'Metodologiyamiz amalda',
    exampleLead: 'Registon majmuasini o‘rganish misolida:',
    example: [
      { title: 'Bilim', text: 'Mamlakatimiz tarixi, ijtimoiy hayoti, madaniyati va o‘lkashunosligini o‘rganish.' },
      { title: 'Turizm konteksti', text: 'Sayyoh qiziqishlariga mos ma’lumotlarni tanlash.' },
      { title: 'Gid nutqi', text: 'Master Script va Visual Cue Cards yordamida hikoya tayyorlash.' },
      { title: 'Amaliyot', text: 'Sinov ekskursiyasi va ustoz tavsiyalari asosida nutqni takomillashtirish.' }
    ],
    teamTitle: 'Bizning jamoamiz',
    teamLead: 'Turli soha mutaxassislari yagona metodologiya asosida o‘quvchilarning nazariy va amaliy tayyorgarligiga ko‘maklashadi.',
    team: [
      { icon: 'book', title: 'Ekspertlar', text: 'Fundamental bilim va ishonchli ilmiy manbalar.' },
      { icon: 'chatCheck', title: 'Mentorlar', text: 'Individual yo‘l-yo‘riq va kasbiy rivojlanish.' },
      { icon: 'clipboard', title: 'Instruktorlar', text: 'Amaliy ko‘nikmalar, mashg‘ulotlar va baholash.' },
      { icon: 'mapPin', title: 'Amaliyotchi gidlar', text: 'Real ekskursiyalar va kasbiy tajriba.' }
    ],
    harmonyTitle: 'Jamoa va metodologiya uyg‘unligi',
    harmonyStage: 'Bosqich',
    harmonyWho: 'Mas’ul',
    harmony: [
      { stage: 'Bilim', who: 'Ekspertlar' },
      { stage: 'Turizm konteksti', who: 'Ekspertlar va mentorlar' },
      { stage: 'Gid nutqi', who: 'Mentorlar va instruktorlar' },
      { stage: 'Amaliyot', who: 'Instruktorlar va amaliyotchi gidlar' }
    ],
    programsTitle: 'Bizning ta’lim dasturlarimiz',
    programsLead: 'Professional gidlarni qayta tayyorlash va hududiy ixtisoslashuvga yo‘naltirilgan akademik dasturlar.',
    programFacts: [
      { value: 5, label: 'Ta’lim dasturi' },
      { value: 936, label: 'Akademik soat' },
      { value: 28, label: 'Modul' }
    ],
    mainTag: 'Asosiy gidlik dasturi',
    mainTitle: 'Professional gidlarni qayta tayyorlash',
    mainMeta: '576 akademik soat · 8 modul · 58 mavzu',
    mainText: 'Fundamental bilimlar, ekskursiya metodikasi va Toshkent, Samarqand, Buxoro, Xiva bo‘yicha kasbiy tayyorgarlik.',
    mainCta: 'Dastur bilan tanishish',
    regionalTitle: 'Hududiy ixtisoslashuv kurslari',
    regionalMeta: 'Har biri: 1 oy · 90 akademik soat · 5 modul.',
    regional: [
      { title: 'Qoraqalpog‘iston Respublikasi', text: 'Qadimgi Xorazm, Nukus, Savitskiy muzeyi, Ellikqal’a, Mo‘ynoq va Ustyurt.' },
      { title: 'Surxondaryo va Termiz', text: 'Baqtriya, Kushon davri, buddaviylik merosi, Termiz va Boysun.' },
      { title: 'Qashqadaryo va Shahrisabz', text: 'Kesh, Naxshab, Amir Temur merosi, Qarshi va ziyoratgohlar.' },
      { title: 'Farg‘ona vodiysi', text: 'Qo‘qon xonligi, Marg‘ilon ipakchiligi, Rishton kulolchiligi, Andijon va Namangan.' }
    ],
    platformTitle: 'Raqamli ta’lim platformamiz',
    platformLead:
      'Polaris Guides School — o‘quvchilar va amaliyotchi gidlarning mustaqil ta’limi hamda uzluksiz kasbiy rivojlanishi uchun yagona raqamli ta’lim muhitini shakllantirmoqda.',
    featuresTitle: 'Platformaning asosiy imkoniyatlari',
    features: [
      { icon: 'video', title: 'Videodarslar', text: 'Modullar bo‘yicha videodarslar, mustaqil o‘rganish va takrorlash.' },
      { icon: 'book', title: 'Elektron kutubxona', text: 'Qo‘llanmalar, xaritalar, manbalar, Master Script va Visual Cue Cards.' },
      { icon: 'clipboard', title: 'Mustaqil topshiriqlar', text: 'Gid nutqi, obyektlar, ekskursiya ssenariylari va marshrutlar.' },
      { icon: 'checklist', title: 'Bilimlarni baholash', text: 'Testlar, yozma va og‘zaki topshiriqlar, amaliy kompetensiyalar.' },
      { icon: 'chart', title: 'Individual monitoring', text: 'O‘zlashtirish darajasi va bajarilgan topshiriqlarni kuzatish.' },
      { icon: 'sparkle', title: 'Polaris AI Mentor', text: 'Savol-javob, mustaqil mashq, nutq va ssenariy tahlili.', planned: true },
      { icon: 'bookmark', title: 'Professional portfolio', text: 'Ssenariylar, marshrutlar, videonutqlar va amaliy ishlar.' },
      { icon: 'layers', title: 'Uzluksiz kasbiy rivojlanish', text: 'Yangi mavzular, hududiy dasturlar va yangilanadigan materiallar.' }
    ],
    aiTitle: 'Polaris AI Mentor',
    aiText: 'Polaris akademik materiallariga asoslanadigan, rejalashtirilayotgan sun’iy intellekt yordamchisi.',
    aiFlow: ['Polaris bilimlar bazasi', 'AI Mentor'],
    aiItems: [
      { title: 'Tahlil va testlar', text: 'Savol-javob, individual testlar, gid nutqi va Master Script tahlili.' },
      { title: 'Individual mashq', text: 'Sayyoh bilan muloqot mashqi va individual tavsiyalar.' }
    ],
    cabinetTitle: 'Shaxsiy kabinet — vizual konsepsiya',
    cabinetNote: 'Namunaviy maket. Natijalar shartli; haqiqiy o‘quvchi natijalari emas.',
    cabinetStats: [
      { value: '576 akademik soat', label: 'O‘quv dasturi' },
      { value: '4/8 modul · 86/100 ball', label: 'Yakunlangan modullar va o‘rtacha ball' }
    ],
    cabinetModules: [
      { title: 'Professional gidlikka kirish', pct: 100 },
      { title: 'Davlat tuzilishi va turizm industriyasi', pct: 100 },
      { title: 'Amaliy o‘lkashunoslik', pct: 100 },
      { title: 'Ekskursiyashunoslik mahorati', pct: 100 },
      { title: 'Toshkent', pct: 45 },
      { title: 'Samarqand', pct: 0 },
      { title: 'Buxoro', pct: 0 },
      { title: 'Xiva', pct: 0 }
    ],
    cabinetTabs: ['Videodarslar', 'Kutubxona', 'Testlar', 'Amaliy darslar', 'Portfolio', 'AI Mentor']
  },

  // 05. O‘quvchilarimiz
  students: {
    kicker: '05 · O‘quvchilarimiz',
    title: 'O‘quvchilarimiz — bizning natijamiz',
    lead: 'O‘quvchilarimizning gidlik faoliyati, ilk ekskursiyalari va kasbiy tajribalari bilan tanishing.',
    count: 12,
    video: 'Video {{n}}',
    videoSoon: 'Video tez orada joylanadi',
    name: '[Ism Familiya]',
    meta: '[Shahar] · [Gidlik tili]',
    exp: '[Kasbiy tajriba]',
    note: 'Namunaviy maket: haqiqiy video muqovalari va profil ma’lumotlari keyin joylashtiriladi.'
  },

  // 06. Hamkorlarimiz
  partners: {
    kicker: '06 · Hamkorlarimiz',
    title: 'Hamkorlarimiz va professional hamjamiyatimiz',
    lead:
      'Polaris Guides School ta’lim muassasalari, turistik kompaniyalar va soha mutaxassislari bilan hamkorlikni rivojlantiradi. Hamkorlik amaliy ta’lim, tajriba almashish va kasbiy faoliyatga yo‘naltirishga xizmat qiladi.',
    areas: [
      { icon: 'briefcase', title: 'Turistik kompaniyalar', text: 'Amaliyot va kasbiy faoliyatga yo‘naltirish.' },
      { icon: 'book', title: 'Ta’lim muassasalari', text: 'Akademik va metodik tajriba almashish.' },
      { icon: 'users', title: 'Professional gidlar', text: 'Mentorlik va master-klasslar.' },
      { icon: 'building', title: 'Turizm industriyasi', text: 'Muzeylar, mehmonxonalar va transport kompaniyalari.' }
    ],
    orgsTitle: 'Hamkor tashkilotlar',
    orgLogo: 'Logotip {{n}}',
    orgName: '[Tashkilot nomi]',
    orgsCount: 6,
    galleryTitle: 'Professional hamkorlik',
    gallery: ['Turizm yarmarkalari', 'Professional uchrashuvlar', 'Master-klasslar', 'Amaliy mashg‘ulotlar'],
    communityKicker: 'Professional hamjamiyat',
    communityName: '«Ildiz»',
    communityText: 'Polaris bitiruvchilarining professional hamjamiyati.',
    communityItems: ['Kasbiy aloqalar', 'Tajriba almashish', 'Uzluksiz ta’lim'],
    communityMore: 'Hamjamiyat haqida'
  }
};
