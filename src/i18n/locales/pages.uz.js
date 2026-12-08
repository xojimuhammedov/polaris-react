// Ochiq sahifalar matni (Bosh sahifa, Biz haqimizda, Gidlik kursi, Gidlar uchun) — o‘zbekcha.
// Raqamlar, rasm yo‘llari va ikonalar ham shu yerda: har bir til fayli to‘liq va mustaqil.
import about from './about.uz.js';

export default {
  home: {
    seoDescription:
      'Polaris Guides School — gidlik kursi: 8 modul videodarslar, AI bilan turist savollariga javob berish mashqi, ustoz fikri va sertifikat. Samarqand, Buxoro, Xiva bo‘yicha ekskursiya mahorati.',
    badge: 'Keyingi guruhga qabul ochiq — [sana]',
    badgeCta: 'Ariza',
    title: ['Gidlikni <em>o‘rganing.</em>', 'Ustoz bilan <em>tayyorlaning.</em>', 'Amaliyotda <em>tajriba</em> orttiring.'],
    lead: 'Polaris Guides School — gidlikni o‘rganish va kasbiy rivojlanish maktabi. Bilim, AI bilan mashq va ustoz nazoratidagi amaliyot — bitta platformada.',
    ctaCourse: 'Kurs bilan tanishish',
    ctaFree: 'Bepul materiallarni ko‘rish',
    marquee: ['Samarqand', 'Buxoro', 'Xiva', 'Toshkent', 'Tarix va madaniyat', 'Me’morchilik', 'English', 'Italiano', 'Français', 'Gidlik mahorati'],
    features: {
      eyebrow: 'Polaris kursi',
      mainProgram: 'Asosiy dastur',
      factsLabel: 'Dastur ko‘rsatkichlari',
      modules: 'Modullar',
      cityPractice: 'Shahar amaliyoti:',
      formula: 'Ta’lim formulasi',
      formulaSteps: 'Ta’lim formulasi bosqichlari',
      more: 'Batafsil',
      chat: {
        question: 'Bibixonim masjidi qachon qurilgan?',
        answer: '1399–1404-yillarda, Amir Temurning Hindiston yurishidan so‘ng qurilgan.',
        source: 'Manba: kurs materiali',
        inputLabel: 'AI yordamchiga savol',
        placeholder: 'Savolingizni yozing…',
        send: 'Savolni yuborish',
        kicker: 'AI chat',
        title: 'O‘qish davomida istalgan savolni bering',
        text: 'AI ustoz tasdiqlagan materiallarga tayanadi va manbani ko‘rsatadi. Materiallarda javob bo‘lmasa, buni ochiq aytadi.'
      },
      small: [
        { icon: 'layers', title: '8 modul, video darslar', text: 'Har modulda 3–6 ta video dars, qo‘llanma va materiallar. Ko‘rilgan joyidan davom ettirasiz.', segments: true },
        { icon: 'checklist', title: 'Modul testlari', text: 'Har moduldan keyin test. Natija va ball profilingizga saqlanadi, so‘ng keyingi modulga o‘tasiz.' },
        { icon: 'chatCheck', title: 'Ustoz fikri', text: 'AI mashq qildiradi, bajarilgan ishga izoh va yakuniy kasbiy bahoni esa ustoz beradi.' },
        { icon: 'medal', title: 'Sertifikat', text: 'Barcha modullar tugagach, to‘plangan ballar asosida beriladi. O‘quv markazidan offlayn olinadi.' }
      ]
    },
    free: {
      eyebrow: 'Bepul namunaviy dars',
      title: 'Bir darsni hoziroq, bepul ko‘ring',
      lead: 'Ro‘yxatdan o‘tmasdan namunaviy videodarsni ko‘ring va kurs qanday tuzilganini o‘zingiz his qiling.',
      outlineLabel: 'Dars sahifasi tuzilmasi',
      outline: ['Dars maqsadi', 'Video', 'Qisqa konspekt', 'Qo‘shimcha manbalar', 'Topshiriq va tekshiruv'],
      start: 'Darsni boshlash',
      all: 'Barcha bepul materiallar',
      chip: 'Bepul · [davomiyligi]',
      cover: 'Video muqovasi',
      play: 'Namunaviy darsni ijro etish',
      lessonName: '[Namunaviy dars nomi]',
      lessonMeta: '1-modul · Polaris gidlik kursi'
    },
    results: {
      eyebrow: 'Bitiruvchilar va natijalar',
      title: 'Haqiqiy natijalar — bitiruvchilarning o‘z so‘zlari bilan',
      all: 'Barcha bitiruvchilar',
      videoStory: 'Video hikoya',
      quote: '“[Bitiruvchining o‘z hikoyasi — roziligi bilan joylanadi]”',
      name: '[Ism Familiya]',
      cityLang: '[Shahar] · [Ish tili]',
      photoLabel: 'Amaliyotdan lavha',
      photoPh: 'Rasm · birinchi tur yoki amaliyotdan lavha',
      photoCaption: '[Joy nomi, guruh, sana]',
      profileKicker: 'Professional profil',
      city: 'Shahar',
      cityValue: '[Samarqand]',
      workLang: 'Ish tili',
      workLangValue: '[Ingliz, italyan]',
      direction: 'Yo‘nalish',
      directionValue: '[Tarixiy ekskursiyalar]',
      viewProfile: 'Profilni ko‘rish',
      consentNote: 'Faqat rozilik bildirgan bitiruvchilar profili ko‘rsatiladi'
    },
    apply: {
      eyebrow: 'Ariza',
      title: 'Keyingi guruhga yoki ochiq darsga yoziling',
      lead: 'Ariza qoldiring — kurs sharoitlari, narx va jadval bo‘yicha siz bilan bog‘lanamiz.',
      nextGroup: 'Keyingi guruh',
      nextGroupValue: '[sana]',
      openLesson: 'Ochiq dars',
      openLessonValue: '[sana, vaqt]',
      payment: 'To‘lov',
      paymentValue: 'Click · Payme — to‘liq yoki bo‘lib',
      formTitle: 'Ariza qoldirish',
      what: 'Nimaga yozilmoqchisiz?',
      course: 'Gidlik kursi',
      lesson: 'Ochiq dars',
      name: 'Ismingiz',
      namePlaceholder: 'Ism va familiya',
      phone: 'Telefon raqamingiz',
      submit: 'Ariza yuborish',
      success: 'Rahmat! {{what}} bo‘yicha arizangiz qabul qilindi — tez orada bog‘lanamiz.',
      note: 'Tugmani bosib, siz bilan bog‘lanish uchun ma’lumotlaringizdan foydalanishga rozilik bildirasiz.'
    }
  },

  about,

  program: {
    seoTitle: 'Gidlik kursi',
    seoDescription:
      'Professional gidlarni qayta tayyorlash dasturi: 576 akademik soat, 8 modul, 58 mavzu. Toshkent, Samarqand, Buxoro va Xivada amaliy mashg‘ulotlar.',
    eyebrow: 'Gidlik kursi',
    title: 'Professional gidlarni qayta tayyorlash',
    text: 'Dastur professional gidlik faoliyati uchun zarur nazariy bilimlar, ekskursiya o‘tkazish texnikasi va shaharlardagi amaliy mashg‘ulotlarni o‘z ichiga oladi.',
    factsLabel: 'Dastur ko‘rsatkichlari',
    facts: [
      { value: 576, label: 'akademik soat' },
      { value: 8, label: 'modul' },
      { value: 58, label: 'mavzu' }
    ],
    cities: ['Toshkent', 'Samarqand', 'Buxoro', 'Xiva'],
    modulesKicker: 'Dastur tarkibi',
    modulesTitle: '8 modul: bilimdan amaliyotgacha',
    theoryTag: 'Nazariy blok',
    cityTag: 'Shahar amaliyoti',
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
    methodKicker: 'Ta’lim formulasi',
    methodTitle: 'To‘rt bosqich — bitta professional gid',
    method: [
      { icon: 'book', title: 'Bilim', text: 'Ishonchli manbalardan ma’lumot to‘plash' },
      { icon: 'globe', title: 'Turizm konteksti', text: 'Ma’lumotni turistga moslab saralash' },
      { icon: 'mic', title: 'Gid nutqi', text: 'Saralangan ma’lumotni qiziqarli hikoyaga aylantirish' },
      { icon: 'mapPin', title: 'Amaliyot', text: 'Bilim va nutqni real kasbiy faoliyatda qo‘llash' }
    ]
  },

  guides: {
    seoTitle: 'Gidlar uchun',
    seoDescription:
      'Amaliyotchi gidlar uchun hududiy ixtisoslashuv kurslari (har biri 1 oy, 90 akademik soat) va Polaris bitiruvchilarining «Ildiz» professional hamjamiyati.',
    eyebrow: 'Gidlar uchun',
    title: 'Hududiy ixtisoslashuv kurslari',
    regionalIntro:
      'Hudud tarixi, geografiyasi, madaniyati, turistik obyektlari va ekskursiya marshrutlarini o‘rganishga qaratilgan alohida dasturlar.',
    regionalLabel: 'Hududiy kurslar',
    regionalMeta: 'Har biri: 1 oy · 90 akademik soat · 5 modul',
    soon: 'Tez kunda',
    regional: [
      { title: 'Qoraqalpog‘iston Respublikasi', text: 'Qadimgi Xorazm, Nukus, Savitskiy muzeyi, Ellikqal’a, Mo‘ynoq va Ustyurt.' },
      { title: 'Surxondaryo va Termiz', text: 'Baqtriya, Kushon davri, buddaviylik merosi, Termiz va Boysun.' },
      { title: 'Qashqadaryo va Shahrisabz', text: 'Kesh, Naxshab, Amir Temur merosi, Qarshi va ziyoratgohlar.' },
      { title: 'Farg‘ona vodiysi', text: 'Qo‘qon xonligi, Marg‘ilon ipakchiligi, Rishton kulolchiligi, Andijon va Namangan.' }
    ],
    communityKicker: 'Professional hamjamiyat',
    communityText:
      '«Ildiz» — Polaris bitiruvchilarining professional hamjamiyati: kasbiy aloqalar, tajriba almashish va uzluksiz ta’lim.',
    communityItems: ['Ish imkoniyatlari haqida axborot', 'Kasbiy savollar', 'Master-klasslar', 'Yangi marshrutlar', 'Metodik materiallar']
  }
};
