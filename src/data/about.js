// «Biz haqimizda» sahifasi matnlari.
// Manba: «Polaris. Biz haqimizda bo‘limi strukturasi» va 01–12 hujjatlar (saytga joylashtiriladigan matnlar).
// Rejalashtirilayotgan imkoniyatlar mavjud xizmat sifatida ko‘rsatilmaydi — `planned: true` bilan belgilanadi.

export const SLOGAN = 'Bilimdan — professional faoliyatga.';

export const ABOUT_NAV = [
  { id: 'biz-kimmiz', n: '01', label: 'Biz kimmiz' },
  { id: 'asoschi', n: '02', label: 'Asoschi' },
  { id: 'missiya', n: '03', label: 'Missiya va qadriyatlar' },
  { id: 'metodologiya', n: '04', label: 'Metodologiya' },
  { id: 'jamoa', n: '05', label: 'Jamoa' },
  { id: 'nima-uchun', n: '06', label: 'Nima uchun Polaris' },
  { id: 'platforma', n: '07', label: 'Raqamli platforma' },
  { id: 'raqamlar', n: '08', label: 'Raqamlarda' },
  { id: 'oquvchilar', n: '09', label: 'O‘quvchilarimiz' },
  { id: 'hamkorlar', n: '10', label: 'Hamkorlar' },
  { id: 'kelajak', n: '11', label: 'Kelajak' },
  { id: 'dasturlar', n: '12', label: 'Ta’lim dasturlari' }
];

/* ---------- 01. Biz kimmiz? ---------- */
export const WHO = {
  lead:
    'Polaris Guides School — professional gidlarni tayyorlash, ularning kasbiy mahoratini rivojlantirish va turizm sohasida o‘z o‘rnini topishiga ko‘maklashishga ixtisoslashgan ta’lim maktabi.',
  paragraphs: [
    'Maktabimiz ko‘p yillik pedagogik faoliyat va 15 yildan ortiq amaliy turizm tajribasi asosida shakllangan. Biz ta’lim jarayonida nazariy bilimlarni zamonaviy turizm bozorining real talablari bilan uyg‘unlashtirishga alohida e’tibor qaratamiz.',
    'Polaris Guides School faoliyati faqat tarixiy va madaniy bilimlarni o‘rgatish bilan cheklanmaydi. Biz o‘quvchilarimizda professional gidlik tafakkurini shakllantirish, mustaqil izlanish, notiqlik, turistlar bilan muloqot qilish, ekskursiyalarni tashkil etish va kasbiy faoliyat yuritish ko‘nikmalarini rivojlantirishga intilamiz.'
  ],
  audience: [
    'Gidlik faoliyatini endigina boshlayotgan insonlar',
    'Xorijiy tillarni biladigan talabalar',
    'Yangi kasb egallashni istagan mutaxassislar',
    'Bilim va mahoratini oshirishni maqsad qilgan amaliyotchi gidlar'
  ],
  directions: [
    { icon: 'graduation', pillar: 'Ta’lim', title: 'Ta’lim maktabi', short: 'Bilim va kasbiy ko‘nikmalar', text: 'Professional gidlarni tayyorlash va hududiy ixtisoslashuv dasturlari.' },
    { icon: 'monitor', pillar: 'Platforma', title: 'Raqamli ta’lim platformasi', short: 'Uzluksiz rivojlanish', text: 'Tizimlashtirilgan bilimlar, zamonaviy o‘quv resurslari va uzluksiz kasbiy rivojlanish imkoniyatlari.' },
    { icon: 'users', pillar: 'Hamjamiyat', title: 'Professional hamjamiyat', short: 'Kasbiy aloqalar va tajriba', text: 'Gidlar, turizm sohasi mutaxassislari va bitiruvchilar o‘rtasida tajriba almashish hamda kasbiy aloqalarni rivojlantirish muhiti.' }
  ],
  result:
    'Biz uchun ta’limning haqiqiy natijasi faqat diplom yoki malaka hujjatini olish bilan belgilanmaydi. Biz o‘quvchilarimizning egallagan bilimlarini amaliyotda qo‘llashi, turizm bozorida o‘z o‘rnini topishi, kasbiy va moliyaviy mustaqillikka erishishini muhim deb bilamiz.',
  closing:
    'Polaris Guides School — bilim olishdan professional faoliyatgacha, professional faoliyatdan esa uzluksiz kasbiy rivojlanishgacha bo‘lgan yo‘lda sizga hamroh bo‘ladigan ta’lim maktabi.'
};

/* ---------- 02. Asoschi haqida ---------- */
export const FOUNDER = {
  name: 'Jasurbek Jo‘rayevich',
  role: 'Asoschi · Founder',
  tagline: 'Pedagog. Professional gid-tarjimon. Turoperator. Tadbirkor.',
  orgs: 'Polaris Guides School & Polaris Magic Travel',
  stats: [
    { value: '15 yil', label: 'Turizm sohasidagi tajriba' },
    { value: '200 ga yaqin', label: 'Ta’lim olgan o‘quvchilar' },
    { value: '1 000+', label: 'Gidlik xizmati ko‘rsatilgan xorijiy sayyohlar' },
    { value: '100+', label: 'Xorijiy guruhlar uchun tashkil etilgan turlar' }
  ],
  pillars: [
    { icon: 'graduation', title: 'Pedagogika', text: 'Ta’lim va akademik tajriba' },
    { icon: 'globe', title: 'Turizm', text: 'Xalqaro amaliy tajriba' },
    { icon: 'briefcase', title: 'Tadbirkorlik', text: 'Biznes va ta’lim boshqaruvi' }
  ],
  bio: [
    'Jasurbek Jo‘rayevich — Polaris Guides School va Polaris Magic Travel asoschisi, pedagog, professional gid-tarjimon va turoperator. Uning faoliyati oliy ta’lim, xalqaro akademik hamkorlik, tarjimonlik va 15 yillik xalqaro turizm tajribasini birlashtiradi.',
    'O‘zbekiston Milliy universitetida tahsil olgan va fransuz tilidan dars bergan. 2005-yilda, 19 yoshida, grant yutib ilk bor Italiyada tahsil olgan. Keyinchalik Jahon iqtisodiyoti va diplomatiya universitetida marketing bo‘limi boshlig‘i va italyan tili o‘qituvchisi bo‘lib ishlagan. 2011-yilda Italiya Tashqi ishlar vazirligi grantini qo‘lga kiritgan.',
    '2015–2016-yillarda «Toshkent» telekanalida tarjimon bo‘lib ishlagan. «Uch atirgul» italyan melodramasi va italyan, ingliz hamda rus tillaridagi o‘nlab film va seriallarni tarjima qilgan.',
    'O‘zbekiston davlat jahon tillari universitetida italyan tilidan dars bergan. Erasmus grantlari doirasida o‘nlab talabalarning Italiyada tahsil olishiga ko‘maklashgan. Marko Polo asari va boshqa kitoblarni o‘zbek tiliga tarjima qilishda qatnashgan.',
    '2022-yilda Università per Stranieri di Perugia magistraturasini tamomlagan. Shu yili Italiyada O‘zbekiston haqidagi italyan tilidagi hammualliflik kitobi nashr etilgan. 2023-yilda Italiya va O‘zbekiston universitetlari o‘rtasidagi hamkorlikni rivojlantirishdagi xizmatlari uchun mazkur universitetning hurmat medali bilan taqdirlangan.',
    '2023-yilda Polaris Magic Travel va Polaris Guides School’ga asos solgan.'
  ],
  timeline: [
    { year: '2005', title: 'Italiyada ilk grant va ta’lim', text: '19 yoshida ta’lim grantini qo‘lga kiritib, Italiyada tahsil olgan.' },
    { year: '2008–2010', title: 'O‘zbekiston Milliy universiteti', text: 'Fransuz tili o‘qituvchisi.' },
    { year: '2011–2017', title: 'Jahon iqtisodiyoti va diplomatiya universiteti', text: 'Marketing bo‘limi boshlig‘i va italyan tili o‘qituvchisi. 2011-yilda Italiya Tashqi ishlar vazirligi granti.' },
    { year: '2015–2016', title: '«Toshkent» telekanali', text: 'Film va seriallar tarjimoni.' },
    { year: '2020–2025', title: 'O‘zbekiston davlat jahon tillari universiteti', text: 'Italyan tili o‘qituvchisi, Erasmus loyihalari va tarjima faoliyati.' },
    { year: '2022', title: 'Università per Stranieri di Perugia', text: 'Magistratura tamomlandi. O‘zbekiston haqidagi italyan tilidagi kitob Italiyada nashr etildi.' },
    { year: '2023', title: 'Xalqaro e’tirof va Polaris', text: 'Perudja Xorijliklar universitetining hurmat medali. Polaris Magic Travel va Polaris Guides School tashkil etildi.' },
    { year: '2026', title: 'Yangi kitob — Antiga Edizioni', text: 'Tiziana Agostini bilan hammualliflikda «Samarcanda e Uzbekistan. Cuore del mondo» nashr etildi.' }
  ],
  recognition:
    '2005 va 2011-yillardagi Italiya grantlari, Erasmus loyihalari, 2022-yilgi magistratura va 2023-yilgi hurmat medali xalqaro akademik faoliyatning asosiy bosqichlaridir. 2022-yilda O‘zbekiston haqida italyan tilidagi hammualliflik kitobi nashr etilgan.',
  book: {
    year: '2026',
    title: 'Samarcanda e Uzbekistan. Cuore del mondo',
    authors: 'Tiziana Agostini va Jasurbek Khudayberdiev',
    publisher: 'Antiga Edizioni — Crocetta del Montello, Treviso, Veneto, Italiya',
    support: 'O‘zbekiston Respublikasi Madaniyat vazirligi ko‘magida tayyorlangan.',
    text: 'Asar O‘zbekiston tarixi, Buyuk ipak yo‘li, me’morchilik, madaniyat va zamonaviy hayotini italyan kitobxonlariga tanishtiradi. Jasurbek Jo‘rayevich yozgan «Viaggiare nella realtà uzbeka» qismida tarixiy shaharlar, milliy an’analar, hunarmandchilik va kundalik turmush mahalliy mutaxassis nigohidan yoritiladi.'
  },
  tourism:
    '15 yillik faoliyati davomida 1 000 dan ziyod xorijiy sayyohga gidlik qilgan, 100 dan ortiq xorijiy guruh uchun O‘zbekiston bo‘ylab turlar tashkil etgan. Marshrutlar yaratish, sayohat dasturlarini shakllantirish, xalqaro hamkorlar bilan muzokaralar, xizmatlarni muvofiqlashtirish va turizm biznesini boshqarish tajribasi Polaris ta’lim dasturlarining amaliy asosidir.',
  founding:
    '2023-yilda pedagogik va amaliy turizm tajribasini birlashtirish maqsadida Polaris Magic Travel va Polaris Guides School tashkil etildi. Maqsad — ta’lim va real turizm bozori o‘rtasida ko‘prik yaratish. Bugungacha 200 ga yaqin o‘quvchiga ta’lim berilgan; ko‘pchiligi turizmda ishlamoqda.',
  ecosystem: [
    { title: 'Guides School', text: 'Professional ta’lim va kasbiy rivojlanish', href: 'https://www.instagram.com/polaris_guide_school/', linkLabel: 'Instagram' },
    { title: 'Magic Travel', text: 'Xalqaro turizm va amaliy faoliyat', href: 'https://polaristravel.uz/', linkLabel: 'polaristravel.uz' }
  ],
  philosophy:
    'Ta’lim faqat bilim yoki diplom emas: u insonning imkoniyatlarini anglashiga, mustaqil fikrlashiga, yangi kasb egallashiga va moliyaviy mustaqillikka intilishiga xizmat qilishi kerak. Professional gid tarix, madaniyat, qadriyatlar va zamonaviy hayotni tushunib, sayyohlarga qiziqarli va professional tarzda yetkazadi.',
  appeal:
    'Aziz o‘quvchilar! Men ko‘p yillar universitetlarda dars berdim, xorijda tahsil oldim, sayyohlar bilan ishladim va turizm biznesi bilan shug‘ullandim. Turizmning changini ham, oftobini ham yetarlicha ko‘rdim. Polaris Guides School’ni tashkil etishdan maqsadim — shu bilim va tajribamni siz bilan bo‘lishish. Men sizga yangi kasb egallash, mustaqil fikrlash va moliyaviy mustaqillikka intilishda ko‘maklashishni istayman. Sizdan ishtiyoq, intizom va shaxsiy tashabbus kutaman. Biz bilim, tajriba va yo‘l-yo‘riq beramiz. Imkoniyatlardan foydalanish o‘zingizga bog‘liq. Polaris Guides School’ga xush kelibsiz!'
};

/* ---------- 03. Missiya va qadriyatlar ---------- */
export const MISSION = {
  mission: [
    'Polaris Guides School’ning missiyasi — O‘zbekiston turizm sohasi uchun chuqur bilimga ega, mustaqil fikrlaydigan, kasbiy mas’uliyatni his qiladigan va xalqaro turizm bozorida munosib faoliyat yurita oladigan professional gidlarni tayyorlash.',
    'Biz ta’lim orqali insonlarga yangi kasb egallash, o‘z salohiyatini namoyon etish, iqtisodiy imkoniyatlarini kengaytirish va moliyaviy mustaqillikka erishish yo‘lida ko‘maklashishni maqsad qilganmiz.',
    'Bizning nazarimizda professional gid — shunchaki tarixiy ma’lumotlarni yetkazuvchi inson emas. U o‘z mamlakatining tarixi, madaniyati, qadriyatlari va zamonaviy hayotini chuqur anglaydigan, turli xalqlar o‘rtasida madaniy muloqotni shakllantiradigan mutaxassisdir.'
  ],
  missionAccent: 'Biz O‘zbekistonni dunyoga munosib tanishtira oladigan yangi avlod gidlarini tayyorlashni istaymiz.',
  why: [
    'Polaris Guides School ko‘p yillik pedagogik faoliyat va xalqaro turizm sohasidagi amaliy tajriba natijasida shakllangan. Maktabimizni tashkil etishdan asosiy maqsad — nazariy ta’lim bilan real turizm bozori o‘rtasidagi masofani qisqartirish.',
    'Biz yaxshi bilamizki, tarixiy bilimlarga ega bo‘lishning o‘zi professional gid bo‘lish uchun yetarli emas. Gid o‘z bilimlarini tahlil qila olishi, ularni turistik kontekstga moslashtirishi, auditoriya bilan ishlashi va turli kasbiy vaziyatlarda mustaqil qaror qabul qila olishi kerak.',
    'Shu sababli Polaris Guides School’da ta’lim jarayoni bilim olishdan boshlanib, real kasbiy faoliyatga tayyorgarlik ko‘rish bilan davom etadi. Bizning vazifamiz o‘quvchiga faqat kasb o‘rgatish emas, balki uning ushbu kasb orqali o‘z hayotida yangi imkoniyatlar yaratishiga ko‘maklashishdir.'
  ],
  values: [
    { icon: 'award', title: 'Kasbiy professionallik', short: 'Bilim, mahorat, sifat va mas’uliyat.', text: 'Biz uchun professionallik — bilim, amaliy mahorat, intizom va mas’uliyatning uyg‘unligidir. Professional gid o‘z faoliyatiga jiddiy yondashishi, sayyohlarga sifatli xizmat ko‘rsatishi, kasbiy etikaga rioya qilishi va O‘zbekistonning xalqaro turizm sohasidagi nufuziga munosib hissa qo‘shishi kerak.' },
    { icon: 'compass', title: 'Mustaqil fikrlash', short: 'Tahlil, izlanish va shaxsiy qarash.', text: 'Biz tayyor matnlarni yodlaydigan emas, balki mustaqil izlanadigan, ma’lumotlarni tahlil qiladigan, manbalarni taqqoslaydigan va o‘z fikrini asoslab bera oladigan mutaxassislarni tayyorlashga intilamiz. Gidning kuchi faqat uning qancha ma’lumot bilishida emas, balki ushbu ma’lumotlarni qanday anglashida va yetkazib berishidadir.' },
    { icon: 'trending', title: 'Moliyaviy mustaqillik', short: 'Kasbiy bilim orqali iqtisodiy erkinlik.', text: 'Biz ta’limni insonning iqtisodiy imkoniyatlarini kengaytiruvchi muhim vosita deb bilamiz. Gidlik kasbi insonning o‘z bilimi, xorijiy til ko‘nikmalari va shaxsiy mehnati orqali daromad topishiga imkon yaratadi. Ayniqsa, yoshlar va xotin-qizlarning kasb egallashi, iqtisodiy jihatdan mustaqil bo‘lishi hamda o‘z kelajagini mustaqil shakllantirishi biz uchun muhim qadriyatdir.' },
    { icon: 'refresh', title: 'Uzluksiz rivojlanish', short: 'Doimiy o‘rganish va malaka oshirish.', text: 'Professional gidning ta’limi diplom olish bilan yakunlanmaydi. Turizm bozori, sayyohlarning talablari, texnologiyalar va bilimlar muntazam ravishda o‘zgarib boradi. Shu sababli biz o‘quvchilarimizda doimiy o‘rganish, o‘z ustida ishlash va kasbiy mahoratini takomillashtirish madaniyatini shakllantirishga intilamiz.' },
    { icon: 'shield', title: 'Kasbiy halollik', short: 'Ishonch, etika va ishonchli axborot.', text: 'Gid sayyohlarga taqdim etayotgan ma’lumotlari uchun mas’uldir. Tarixiy faktlarni buzmaslik, ishonchli manbalardan foydalanish, turli xalqlar, dinlar va madaniyatlarga hurmat bilan munosabatda bo‘lish professional gid faoliyatining ajralmas tamoyillaridir.' },
    { icon: 'handshake', title: 'Hamkorlik va professional hamjamiyat', short: 'Tajriba almashish va birgalikda rivojlanish.', text: 'Biz raqobat bilan bir qatorda sog‘lom kasbiy hamkorlik madaniyatini rivojlantirish tarafdorimiz. Gidlar o‘rtasida bilim va tajriba almashish, bir-birini qo‘llab-quvvatlash hamda yangi kasbiy imkoniyatlar yaratish orqali O‘zbekiston turizm sohasining umumiy rivojlanishiga hissa qo‘shishni istaymiz.' }
  ],
  graduateWords: ['Bilimli.', 'Mustaqil.', 'Mas’uliyatli.', 'Tashabbuskor.'],
  graduate:
    'Bizning ideal bitiruvchimiz o‘z mamlakatining tarixi va madaniyatini chuqur biladigan, xorijiy sayyohlar bilan professional muloqot qila oladigan, murakkab vaziyatlarda mustaqil qaror qabul qiladigan, o‘z xizmatlarini turizm bozorida taklif eta oladigan va muntazam rivojlanishga intiladigan mutaxassisdir.',
  guideModel: ['Chuqur bilim', 'Mustaqil fikrlash', 'Nutq mahorati', 'Amaliy tajriba', 'Kasbiy etika', 'Shaxsiy tashabbus'],
  vision: [
    'Biz Polaris Guides School’ni O‘zbekistonda professional gidlarni tayyorlash, ularning kasbiy rivojlanishini qo‘llab-quvvatlash va turizm sohasi mutaxassislarini birlashtirishga xizmat qiladigan zamonaviy ta’lim ekotizimiga aylantirishni maqsad qilganmiz.',
    'Kelajakda Polaris nafaqat gidlik kasbini o‘rganish mumkin bo‘lgan ta’lim maktabi, balki professional bilimlar, amaliy tajriba, raqamli ta’lim resurslari va kasbiy hamkorlikni birlashtiruvchi muhit bo‘lishini istaymiz.',
    'Bizning uzoq muddatli maqsadimiz — O‘zbekistonda professional gidlik madaniyatini rivojlantirish va mamlakatimizning xalqaro turizm bozoridagi nufuzini oshirishga hissa qo‘shish.'
  ],
  ladder: [
    { title: 'Bilim', text: 'Dunyoni va o‘z mamlakatini anglash' },
    { title: 'Kasb', text: 'Professional ko‘nikmalarni egallash' },
    { title: 'Faoliyat', text: 'Real turizm bozorida o‘z o‘rnini topish' },
    { title: 'Mustaqillik', text: 'Shaxsiy va iqtisodiy imkoniyatlarni kengaytirish' },
    { title: 'Rivojlanish', text: 'Yangi kasbiy marralar sari intilish' }
  ],
  motto: 'Bilimli inson. Professional mutaxassis. Mustaqil shaxs.'
};

/* ---------- 04. Ta’lim metodologiyasi ---------- */
export const METHOD = {
  intro: [
    'Polaris Guides School ta’lim metodologiyasi 15 yildan ortiq professional gidlik va pedagogik tajribaga asoslanadi.',
    'Bizning yondashuvimizda bilim olish — ta’limning yakuniy maqsadi emas, balki professional faoliyatning boshlang‘ich nuqtasidir.',
    'Gid tarixiy voqealarni bilishi bilan birga, ularni turizm kontekstida anglay olishi, sayyohga qiziqarli va tushunarli tarzda yetkazishi hamda real ish jarayonida qo‘llay olishi kerak. Shu tamoyil asosida Polarisning to‘rt bosqichli ta’lim formulasi shakllantirilgan.'
  ],
  steps: [
    { n: '01', icon: 'book', title: 'Bilim', summary: 'Fundamental bilim va tanqidiy fikrlash', question: 'Nimani bilish kerak?', text: 'Tarix, geografiya, madaniyat, din, me’morchilik, iqtisodiyot va jamiyatga oid fundamental bilimlarni egallash. Ishonchli manbalar bilan ishlash, ma’lumotlarni tahlil qilish va tanqidiy fikrlash ko‘nikmalarini rivojlantirish.', example: 'Registon tarixi, madrasalarning qurilish davri, me’morchiligi va tarixiy shaxslarni o‘rganish.' },
    { n: '02', icon: 'globe', title: 'Turizm konteksti', summary: 'Bilimning turistik ahamiyatini anglash', question: 'Bu bilim sayyoh uchun nima sababdan muhim?', text: 'Olingan bilimlarni turizm nuqtayi nazaridan tahlil qilish, sayyohning qiziqishlari va madaniy xususiyatlarini hisobga olish, ekskursiya uchun zarur ma’lumotlarni tanlash va tizimlashtirish.', example: 'Registonning jahon madaniy merosidagi o‘rnini anglash va sayyoh uchun qiziqarli ma’lumotlarni tanlash.' },
    { n: '03', icon: 'mic', title: 'Gid nutqi', summary: 'Bilimni professional nutqqa aylantirish', question: 'Bilimni sayyohga qanday yetkazish kerak?', text: 'Ilmiy va tarixiy ma’lumotlarni tushunarli, qiziqarli va ta’sirchan professional nutqqa aylantirish. Storytelling, notiqlik, vizual namoyish va auditoriya bilan muloqot qilish texnikalarini egallash.', example: 'Registon bo‘yicha Master Script tayyorlash, storytelling va Visual Cue Cards yordamida professional nutq yaratish.' },
    { n: '04', icon: 'mapPin', title: 'Amaliyot', summary: 'Real kasbiy faoliyatda qo‘llash', question: 'Bilimni real faoliyatda qanday qo‘llash kerak?', text: 'Turistik obyektlarda ekskursiya o‘tkazish, marshrut yaratish, guruhni boshqarish, sayyohlar bilan muloqot qilish va real kasbiy vaziyatlarda mustaqil qaror qabul qilish ko‘nikmalarini shakllantirish.', example: 'Registon maydonida mustaqil ekskursiya o‘tkazish va ustoz tomonidan kasbiy baholanish.' }
  ],
  outro: [
    'Polarisda har bir o‘rganilgan bilim professional ko‘nikmaga, har bir professional ko‘nikma esa amaliy tajribaga aylanishi ko‘zda tutiladi.',
    'Bizning maqsadimiz — shunchaki bilimli inson emas, o‘z bilimidan professional faoliyatda foydalana oladigan mustaqil mutaxassisni tayyorlash.'
  ]
};

/* ---------- 05. Jamoa ---------- */
export const TEAM = {
  intro: [
    'Polaris Guides School ta’lim jarayoniga turli sohalardagi ekspertlar, mentorlar, instruktorlar va amaliyotchi gidlar jalb etiladi.',
    'Har bir mutaxassis o‘z yo‘nalishi bo‘yicha o‘quvchilarga nazariy bilim berish, kasbiy ko‘nikmalarni shakllantirish yoki amaliy mashg‘ulotlarni tashkil etishda ishtirok etadi. Bunday yondashuv o‘quvchilarga fundamental bilimlarni egallash, tajribali mutaxassislardan o‘rganish va olgan bilimlarini real gidlik faoliyatida qo‘llash imkonini beradi.'
  ],
  roles: [
    { icon: 'library', title: 'Ekspertlar', focus: 'Fundamental bilim', who: 'Tarixchilar, arxeologlar, san’atshunoslar, huquqshunoslar, etnograflar va boshqa soha mutaxassislari.', task: 'Ilmiy bilim berish, akademik materiallar tayyorlash va ma’lumotlarning ishonchliligini ta’minlash.' },
    { icon: 'compass', title: 'Mentorlar', focus: 'Kasbiy rivojlanish', who: 'Pedagogik va professional tajribaga ega mutaxassislar.', task: 'Yo‘l-yo‘riq ko‘rsatish, individual tavsiyalar berish, kasbiy fikrlash va mustaqillikni rivojlantirish.' },
    { icon: 'mic', title: 'Instruktorlar', focus: 'Professional ko‘nikmalar', who: 'Ekskursiya texnikasi, notiqlik, storytelling va guruh boshqaruvi bo‘yicha mutaxassislar.', task: 'Nazariy bilimlarni amaliy ko‘nikmalarga aylantirish, mashg‘ulotlar va baholash.' },
    { icon: 'mapPin', title: 'Amaliyotchi gidlar', focus: 'Real kasbiy tajriba', who: 'Turizm industriyasida faoliyat yuritayotgan professional gidlar.', task: 'Real ekskursiya jarayonlarini namoyish etish, tajriba almashish va amaliy mashg‘ulotlarda ishtirok etish.' }
  ],
  stages: [
    { stage: 'Bilim', who: 'Ekspertlar' },
    { stage: 'Turizm konteksti', who: 'Ekspertlar va mentorlar' },
    { stage: 'Gid nutqi', who: 'Mentorlar va instruktorlar' },
    { stage: 'Amaliyot', who: 'Instruktorlar va amaliyotchi gidlar' }
  ]
};

/* ---------- 06. Nima uchun aynan Polaris? ---------- */
export const WHY = {
  intro:
    'Polaris Guides School o‘quv dasturlari professional gidlik tajribasi va turizm industriyasining amaliy talablarini hisobga olgan holda ishlab chiqilgan. Ta’lim jarayoni nazariy bilimlarni egallash, ekskursiya o‘tkazish ko‘nikmalarini shakllantirish va mustaqil kasbiy faoliyatni boshlashga yo‘naltirilgan.',
  items: [
    { icon: 'globe', title: 'Real turizm tajribasi', text: 'O‘quv dasturlari turizm sohasida 15 yildan ortiq professional tajriba asosida shakllantirilgan. Darslarda real ekskursiyalar, sayyohlar bilan ishlash jarayonlari va kasbiy vaziyatlar tahlil qilinadi.' },
    { icon: 'video', title: 'Tizimlashtirilgan videodarslar', text: 'O‘quv materiallari akademik modullar va mavzular asosida tizimlashtirilgan. Videodarslar materiallarni mustaqil o‘rganish va takrorlash imkonini beradi.' },
    { icon: 'mapPin', title: 'Shaharlardagi amaliy mashg‘ulotlar', text: 'Toshkent, Samarqand, Buxoro va Xivada turistik obyektlarni o‘rganish, ekskursiya o‘tkazish, gid nutqi va guruh bilan ishlash bo‘yicha mashg‘ulotlar tashkil etiladi.' },
    { icon: 'doc', title: 'Kasbiy hujjatlar', text: 'Dasturni muvaffaqiyatli yakunlagan va malaka talablarini bajargan o‘quvchilarga tegishli kasbiy hujjatlarni olishda ko‘maklashiladi.' },
    { icon: 'briefcase', title: 'Ishga yo‘naltirish', text: 'Turistik kompaniyalar bilan bog‘lanish, gidlik xizmatlarini taklif qilish, ish izlash va mustaqil kasbiy faoliyatni boshlash bo‘yicha tavsiyalar beriladi.' },
    { icon: 'user', title: 'Shaxsiy brend va portfolio', text: 'O‘quvchilar CV, elektron portfolio va xizmatlar taqdimotini tayyorlash, ijtimoiy tarmoqlarda kasbiy faoliyatini yoritish va mijozlar bilan ishlashni o‘rganadilar.' },
    { icon: 'handshake', title: 'Professional aloqalar', text: 'Turizm yarmarkalari, amaliy mashg‘ulotlar va uchrashuvlar orqali gidlar, turistik kompaniyalar va soha vakillari bilan aloqalar o‘rnatish imkoniyati yaratiladi.' },
    { icon: 'folder', title: 'Metodik materiallar', text: 'Master Script, obyekt pasportlari, Visual Cue Cards va metodik qo‘llanmalardan foydalanish ko‘zda tutiladi.' }
  ],
  note: 'Ishga yo‘naltirish — tavsiya va ko‘mak, ish bilan ta’minlash kafolati emas.'
};

/* ---------- 07. Raqamli ta’lim platformasi ---------- */
export const PLATFORM = {
  intro: [
    'Polaris Guides School o‘quvchilarning ta’lim olishi, mustaqil shug‘ullanishi va kasbiy rivojlanishi uchun yagona raqamli ta’lim platformasini shakllantirmoqda.',
    'Platformada videodarslar, elektron o‘quv materiallari, metodik qo‘llanmalar, mustaqil topshiriqlar va bilimlarni baholash vositalari birlashtiriladi. Har bir o‘quvchi shaxsiy kabineti orqali o‘quv dasturidan foydalanishi, topshiriqlarni bajarishi va o‘zlashtirish natijalarini kuzatishi mumkin bo‘ladi.',
    'Raqamli ta’lim muhiti kurs o‘quvchilari va amaliyotchi gidlarning uzluksiz kasbiy rivojlanishi uchun mo‘ljallangan.'
  ],
  features: [
    { icon: 'video', title: 'Videodarslar', text: 'Modullar bo‘yicha videodarslar, mustaqil o‘rganish va takrorlash.' },
    { icon: 'library', title: 'Elektron kutubxona', text: 'Qo‘llanmalar, xaritalar, manbalar, Master Script va Visual Cue Cards.' },
    { icon: 'clipboard', title: 'Mustaqil topshiriqlar', text: 'Gid nutqi, obyektlar, ekskursiya ssenariylari va marshrutlar.' },
    { icon: 'checklist', title: 'Bilimlarni baholash', text: 'Testlar, yozma va og‘zaki topshiriqlar, amaliy kompetensiyalar.' },
    { icon: 'chart', title: 'Individual monitoring', text: 'O‘zlashtirish darajasi va bajarilgan topshiriqlarni kuzatish.', planned: true },
    { icon: 'sparkle', title: 'Polaris AI Mentor', text: 'Savol-javob, mustaqil mashq, nutq va ssenariy tahlili.', planned: true },
    { icon: 'folder', title: 'Professional portfolio', text: 'Ssenariylar, marshrutlar, videonutqlar va amaliy ishlar.', planned: true },
    { icon: 'refresh', title: 'Uzluksiz kasbiy rivojlanish', text: 'Yangi mavzular, hududiy dasturlar va yangilanadigan materiallar.' }
  ],
  cabinet: {
    modules: [
      'Professional gidlikka kirish',
      'Davlat tuzilishi va turizm industriyasi',
      'Amaliy o‘lkashunoslik',
      'Ekskursiyashunoslik mahorati',
      'Toshkent',
      'Samarqand',
      'Buxoro',
      'Xiva'
    ],
    nav: ['Videodarslar', 'Kutubxona', 'Testlar', 'Amaliy darslar', 'Portfolio', 'AI Mentor']
  },
  ai: {
    text: 'Polaris AI Mentor — mustaqil ta’lim va kasbiy ko‘nikmalarni rivojlantirish uchun rejalashtirilayotgan sun’iy intellekt yordamchisi. U Polaris akademik materiallari va metodik qo‘llanmalariga asoslanishi ko‘zda tutilgan.',
    flow: ['Polaris bilimlar bazasi', 'AI Mentor'],
    abilities: ['Savol-javob', 'Individual testlar', 'Gid nutqi va Master Script tahlili', 'Sayyoh bilan muloqot mashqi', 'Individual tavsiyalar']
  }
};

/* ---------- 08. Polaris raqamlarda ---------- */
export const NUMBERS = [
  { value: '15+', label: 'yillik asoschining turizm tajribasi' },
  { value: '576', label: 'soatlik asosiy gidlik dasturi' },
  { value: '4', label: 'asosiy turistik shahar: Toshkent, Samarqand, Buxoro, Xiva' },
  { value: '200 ga yaqin', label: 'o‘quvchiga ta’lim berilgan' },
  { value: '4', label: 'hududiy ixtisoslashuv kursi' },
  { value: '1 oy', label: 'har bir hududiy kurs davomiyligi' }
];

/* ---------- 09. O‘quvchilarimiz ---------- */
export const STUDENTS = {
  intro: [
    'Ushbu bo‘limda Polaris Guides School o‘quvchilarining kasbiy faoliyati va gidlik tajribasi bilan tanishishingiz mumkin.',
    'Video intervyularda o‘quvchilarimiz gidlik sohasiga qanday kirib kelgani, ta’lim jarayonida egallagan bilim va ko‘nikmalari, ilk ekskursiyalari va xorijiy sayyohlar bilan ishlash tajribasi haqida so‘zlab beradilar.'
  ],
  topics: ['Gidlikka qanday kirib kelgan', 'Egallangan bilim va ko‘nikmalar', 'Ilk ekskursiyalar', 'Xorijiy sayyohlar bilan ishlash']
};

/* ---------- 10. Hamkorlar va hamjamiyat ---------- */
export const PARTNERS = {
  intro: [
    'Polaris Guides School turistik kompaniyalar, ta’lim muassasalari, professional gidlar va turizm industriyasining boshqa vakillari bilan hamkorlikni rivojlantirib boradi.',
    'Hamkorlik doirasida amaliy mashg‘ulotlar, professional uchrashuvlar, tajriba almashish, turizm yarmarkalarida ishtirok etish va o‘quvchilarni kasbiy faoliyatga yo‘naltirishga alohida e’tibor qaratiladi.',
    'Polaris bitiruvchilari uchun kurs yakunlanganidan keyin ham professional aloqalarni saqlash, tajriba almashish va kasbiy bilimlarini rivojlantirish imkonini beruvchi hamjamiyat shakllantirilmoqda.'
  ],
  directions: [
    { icon: 'briefcase', title: 'Turistik kompaniyalar', text: 'Ish imkoniyatlari, amaliyot va turistik xizmatlar bo‘yicha hamkorlik.' },
    { icon: 'graduation', title: 'Ta’lim muassasalari', text: 'Ta’lim dasturlari, ekspertlar, akademik va metodik tajriba almashish.' },
    { icon: 'mic', title: 'Professional gidlar', text: 'Amaliy mashg‘ulotlar, master-klasslar, mentorlik va tajriba almashish.' },
    { icon: 'building', title: 'Turizm industriyasi vakillari', text: 'Muzeylar, mehmonxonalar, transport kompaniyalari va turistik obyektlar bilan aloqalar.' }
  ],
  community: {
    name: '«Ildiz»',
    text: '«Ildiz» — Polaris bitiruvchilarining professional hamjamiyati. Hamjamiyat kasbiy aloqalarni saqlash, tajriba almashish va hamkorlik imkoniyatlarini kengaytirishga yo‘naltirilgan.',
    items: [
      'Ish imkoniyatlari va buyurtmalar haqida axborot almashish',
      'Kasbiy savollarni muhokama qilish',
      'Master-klasslar',
      'Yangi marshrutlarni o‘rganish',
      'Metodik materiallar va soha yangiliklari',
      'Uzluksiz kasbiy rivojlanish'
    ]
  }
};

/* ---------- 11. Kelajakdagi maqsadlar ---------- */
export const FUTURE = {
  intro: [
    'Polaris Guides School’ning uzoq muddatli maqsadi — professional gidlarni tayyorlash, ularni kasbiy faoliyatga yo‘naltirish va uzluksiz rivojlanishiga xizmat qiladigan yagona ta’lim ekotizimini shakllantirish.',
    'Kelgusida ta’lim dasturlarini kengaytirish, hududiy ixtisoslashuv kurslarini yo‘lga qo‘yish, raqamli ta’lim platformasini rivojlantirish va sun’iy intellekt texnologiyalarini ta’lim jarayoniga integratsiya qilish rejalashtirilgan.',
    'Shuningdek, professional gidlikka oid metodik adabiyotlar yaratish, kasbiy baholash tizimini takomillashtirish, turizm industriyasi vakillari bilan hamkorlikni kengaytirish va Polaris bitiruvchilari hamjamiyatini rivojlantirish ustuvor vazifalarimiz hisoblanadi.'
  ],
  directions: [
    { icon: 'graduation', short: 'Akademik ta’lim', title: 'Akademik rivojlanish', text: 'Ta’lim dasturlarini takomillashtirish, hududiy ixtisoslashuv va malaka oshirish kurslarini tashkil etish.' },
    { icon: 'library', short: 'Metodik kutubxona', title: 'Metodik kutubxona', text: 'Qo‘llanmalar, turistik obyekt pasportlari, Master Script va Visual Cue Cards to‘plamlarini boyitib borish.' },
    { icon: 'monitor', short: 'Raqamli platforma', title: 'Raqamli ta’lim', text: 'Yagona raqamli platformani rivojlantirish va o‘quv materiallarini tizimlashtirish.' },
    { icon: 'sparkle', short: 'AI Mentor', title: 'Sun’iy intellekt integratsiyasi', text: 'Polaris AI Mentor va mustaqil ta’lim vositalarini kengaytirish.' },
    { icon: 'checklist', short: 'Kasbiy baholash', title: 'Kasbiy baholash', text: 'Bilim va amaliy kompetensiyalarni baholashning yagona metodikasini shakllantirish.' },
    { icon: 'briefcase', short: 'Kasbiy yo‘naltirish', title: 'Kasbiy faoliyatga yo‘naltirish', text: 'Turistik kompaniyalar bilan hamkorlik va kasbiy faoliyatni boshlashda ko‘mak.' },
    { icon: 'users', short: 'Hamjamiyat', title: 'Professional hamjamiyat', text: '«Ildiz» hamjamiyati, tajriba almashish va uzluksiz ta’lim imkoniyatlarini rivojlantirish.' }
  ]
};

/* ---------- 12. Ta’lim dasturlari ---------- */
export const PROGRAMS = {
  intro: [
    'Polaris Guides School ta’lim dasturlari professional gidlarni qayta tayyorlash, hududiy ixtisoslashuv va kasbiy ko‘nikmalarni rivojlantirishga qaratilgan.',
    'Akademik katalog 576 soatlik asosiy gidlik dasturi va har biri 90 akademik soatdan iborat to‘rtta hududiy ixtisoslashuv kursini o‘z ichiga oladi. Asosiy dastur fundamental bilimlar, ekskursiya metodikasi hamda Toshkent, Samarqand, Buxoro va Xiva bo‘yicha kasbiy tayyorgarlikni qamrab oladi. Hududiy kurslar hudud tarixi, geografiyasi, madaniyati, turistik obyektlari va marshrutlarini o‘rganishga mo‘ljallangan.'
  ],
  catalog: [
    { value: '5', label: 'ta’lim dasturi' },
    { value: '936', label: 'akademik soat' },
    { value: '28', label: 'modul' }
  ],
  main: {
    kicker: 'Asosiy ta’lim dasturi',
    title: 'Professional gidlarni qayta tayyorlash',
    hours: '576 akademik soat',
    modulesCount: '8 modul',
    topics: '58 mavzu',
    text: 'Dastur professional gidlik faoliyati uchun zarur nazariy bilimlar, ekskursiya o‘tkazish texnikasi va shaharlardagi amaliy mashg‘ulotlarni o‘z ichiga oladi.',
    cities: ['Toshkent', 'Samarqand', 'Buxoro', 'Xiva'],
    modules: [
      { title: 'Professional gidlikka kirish va shaxsiy brend', hours: 6 },
      { title: 'Davlat tuzilishi, huquqiy asoslar va turizm industriyasi', hours: 44 },
      { title: 'Amaliy o‘lkashunoslik: gid uchun fundamental bilimlar', hours: 78 },
      { title: 'Ekskursiyashunoslik mahorati va professional gidlik texnikasi', hours: 122 },
      { title: 'Toshkent', hours: 110 },
      { title: 'Samarqand', hours: 72 },
      { title: 'Buxoro', hours: 74 },
      { title: 'Xiva', hours: 70 }
    ]
  },
  regionalMeta: '1 oy · 90 akademik soat · 5 modul',
  regional: [
    { title: 'Qoraqalpog‘iston Respublikasi', place: 'Ayozqal’a', text: 'Qadimgi Xorazm, qoraqalpoq madaniyati, Nukus, Savitskiy muzeyi, Ellikqal’a, Mo‘ynoq, Orolbo‘yi va Ustyurt.' },
    { title: 'Surxondaryo viloyati va Termiz', place: 'Fayoztepa', text: 'Baqtriya, Kushon davri, buddaviylik merosi, Termiz yodgorliklari, Boysun.' },
    { title: 'Qashqadaryo viloyati va Shahrisabz', place: 'Oqsaroy', text: 'Kesh, Naxshab, Amir Temur merosi, Shahrisabz, Qarshi, ziyoratgohlar va tog‘li hududlar.' },
    { title: 'Farg‘ona vodiysi', place: 'Xudoyorxon saroyi', text: 'Qo‘qon xonligi, Marg‘ilon ipakchiligi, Rishton kulolchiligi, Andijon, Namangan va Farg‘ona.' }
  ],
  regionalModules: [
    { title: 'Hududiy tarix va fundamental o‘lkashunoslik', hours: 20 },
    { title: 'Zamonaviy hudud va turizm salohiyati', hours: 10 },
    { title: 'Turistik obyektlar va ekskursiya klasterlari', hours: 30 },
    { title: 'Ekskursiya mahsulotini yaratish', hours: 15 },
    { title: 'Amaliy mashg‘ulot va yakuniy baholash', hours: 15 }
  ]
};

/* ---------- Yakuniy pozitsiya ---------- */
export const POSITION = {
  text: 'Polaris — shunchaki gidlik kursi emas, balki uchta yo‘nalishni birlashtiruvchi professional gidlik ekotizimi. Polaris faqat o‘quvchilarni o‘qitish bilan cheklanmay, ularning keyingi kasbiy faoliyatida ham hamroh bo‘ladi.',
  items: [
    { icon: 'graduation', title: 'Ta’lim', text: 'Professional gidlarni tayyorlash' },
    { icon: 'monitor', title: 'Platforma', text: 'Uzluksiz bilim va kasbiy rivojlanish' },
    { icon: 'users', title: 'Hamjamiyat', text: 'Gidlar va turizm sohasi vakillari' }
  ]
};
