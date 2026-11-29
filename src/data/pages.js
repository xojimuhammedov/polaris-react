// Navbar sahifalari uchun matnlar — «Biz haqimizda» hujjatlaridan faqat kerakli qismlar.
// 02 → Biz haqimizda (asoschi), 12 + 04 → Gidlik kursi, 12 (hududiy) + 10 («Ildiz») → Gidlar uchun.

/* ---------- Biz haqimizda: asoschi va uning tajribasi ---------- */
export const ABOUT = {
  intro:
    'Polaris Guides School — professional gidlarni tayyorlaydigan ta’lim maktabi. Maktab ko‘p yillik pedagogik faoliyat va 15 yildan ortiq amaliy turizm tajribasi asosida 2023-yilda tashkil etilgan.',
  founder: {
    photo: 'images/founder.jpg',
    name: 'Jasurbek Jo‘rayevich',
    role: 'Polaris Guides School va Polaris Magic Travel asoschisi',
    tagline: 'Pedagog · Professional gid-tarjimon · Turoperator',
    bio: [
      'Faoliyati oliy ta’lim, xalqaro akademik hamkorlik, tarjimonlik va 15 yillik xalqaro turizm tajribasini birlashtiradi.',
      '1 000 dan ziyod xorijiy sayyohga gidlik qilgan, 100 dan ortiq xorijiy guruh uchun O‘zbekiston bo‘ylab turlar tashkil etgan. Shu tajriba Polaris ta’lim dasturlarining amaliy asosidir.'
    ],
    stats: [
      { value: '15 yil', label: 'turizm tajribasi' },
      { value: '1 000+', label: 'xorijiy sayyoh' },
      { value: '100+', label: 'xorijiy guruh' },
      { value: '~200', label: 'o‘quvchi' }
    ]
  },
  timeline: [
    { year: '2005', text: 'Grant yutib, 19 yoshida Italiyada tahsil olgan' },
    { year: '2008–2010', text: 'O‘zbekiston Milliy universiteti — fransuz tili o‘qituvchisi' },
    { year: '2011–2017', text: 'JIDU — marketing bo‘limi boshlig‘i, italyan tili o‘qituvchisi' },
    { year: '2015–2016', text: '«Toshkent» telekanali — film va seriallar tarjimoni' },
    { year: '2020–2025', text: 'O‘zDJTU — italyan tili o‘qituvchisi, Erasmus loyihalari' },
    { year: '2022', text: 'Università per Stranieri di Perugia magistraturasi' },
    { year: '2023', text: 'Perudja universitetining hurmat medali. Polaris tashkil etildi', image: 'images/founder-award.jpg', imageAlt: 'Perudja chet elliklar universitetining hurmat medalini topshirish marosimi' },
    { year: '2026', text: '«Samarcanda e Uzbekistan. Cuore del mondo» kitobi — Antiga Edizioni, Italiya' }
  ],
  appeal:
    'Men ko‘p yillar universitetlarda dars berdim, xorijda tahsil oldim, sayyohlar bilan ishladim va turizm biznesi bilan shug‘ullandim. Polaris Guides School’ni tashkil etishdan maqsadim — shu bilim va tajribamni siz bilan bo‘lishish. Biz bilim, tajriba va yo‘l-yo‘riq beramiz. Imkoniyatlardan foydalanish o‘zingizga bog‘liq.',
  links: [
    { label: 'Instagram', href: 'https://www.instagram.com/polaris_guide_school/' },
    { label: 'Polaris Magic Travel', href: 'https://polaristravel.uz/' }
  ]
};

/* ---------- Gidlik kursi: asosiy dastur ---------- */
export const COURSE = {
  title: 'Professional gidlarni qayta tayyorlash',
  meta: ['576 akademik soat', '8 modul', '58 mavzu'],
  facts: [
    { value: 576, label: 'akademik soat' },
    { value: 8, label: 'modul' },
    { value: 58, label: 'mavzu' }
  ],
  text: 'Dastur professional gidlik faoliyati uchun zarur nazariy bilimlar, ekskursiya o‘tkazish texnikasi va shaharlardagi amaliy mashg‘ulotlarni o‘z ichiga oladi.',
  cities: ['Toshkent', 'Samarqand', 'Buxoro', 'Xiva'],
  modules: [
    { title: 'Professional gidlikka kirish va shaxsiy brend', hours: 6 },
    { title: 'Davlat tuzilishi, huquqiy asoslar va turizm industriyasi', hours: 44 },
    { title: 'Amaliy o‘lkashunoslik: gid uchun fundamental bilimlar', hours: 78 },
    { title: 'Ekskursiyashunoslik mahorati va professional gidlik texnikasi', hours: 122 },
    { title: 'Toshkent', city: true, hours: 110 },
    { title: 'Samarqand', city: true, hours: 72 },
    { title: 'Buxoro', city: true, hours: 74 },
    { title: 'Xiva', city: true, hours: 70 }
  ],
  method: [
    { icon: 'book', title: 'Bilim', text: 'Fundamental bilim va tanqidiy fikrlash' },
    { icon: 'globe', title: 'Turizm konteksti', text: 'Bilimning turistik ahamiyatini anglash' },
    { icon: 'mic', title: 'Gid nutqi', text: 'Bilimni professional nutqqa aylantirish' },
    { icon: 'mapPin', title: 'Amaliyot', text: 'Real kasbiy faoliyatda qo‘llash' }
  ]
};

/* ---------- Gidlar uchun: hududiy kurslar va «Ildiz» ---------- */
export const GUIDES = {
  regionalIntro:
    'Hudud tarixi, geografiyasi, madaniyati, turistik obyektlari va ekskursiya marshrutlarini o‘rganishga qaratilgan alohida dasturlar.',
  regionalMeta: 'Har biri: 1 oy · 90 akademik soat · 5 modul',
  regional: [
    { title: 'Qoraqalpog‘iston Respublikasi', text: 'Qadimgi Xorazm, Nukus, Savitskiy muzeyi, Ellikqal’a, Mo‘ynoq, Ustyurt.' },
    { title: 'Surxondaryo viloyati va Termiz', text: 'Baqtriya, Kushon davri, buddaviylik merosi, Termiz yodgorliklari, Boysun.' },
    { title: 'Qashqadaryo viloyati va Shahrisabz', text: 'Kesh, Naxshab, Amir Temur merosi, Shahrisabz, Qarshi.' },
    { title: 'Farg‘ona vodiysi', text: 'Qo‘qon xonligi, Marg‘ilon ipakchiligi, Rishton kulolchiligi, Andijon, Namangan.' }
  ],
  community: {
    text: '«Ildiz» — Polaris bitiruvchilarining professional hamjamiyati: kurs tugaganidan keyin ham kasbiy aloqalar, tajriba almashish va hamkorlik.',
    items: ['Ish imkoniyatlari va buyurtmalar', 'Kasbiy savollar muhokamasi', 'Master-klasslar', 'Yangi marshrutlar']
  }
};
