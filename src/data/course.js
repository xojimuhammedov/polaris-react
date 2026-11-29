// Polaris gidlik kursi: modullar va darslar (keyinchalik API'dan keladi)
const L = (code, title, dur, s, pct = 0) => ({ code, title, dur, s, pct });

export const COURSE = {
  title: 'Polaris gidlik kursi',
  lessonsDone: 10,
  lessonsTotal: 34,
  modulesDone: 2,
  modulesTotal: 8,
  avgScore: 86,
  progress: 29
};

export const MODULES = [
  { n: 1, title: 'Gidlik kasbiga kirish', s: 'done', test: ['done', 'Topshirildi · 92 ball'], task: ['done', 'Ustoz baholadi'], lessons: [
    L('1.1', 'Gid kim va u nima qiladi?', '14 daq', 'done'),
    L('1.2', 'Turizm sohasining tuzilishi', '18 daq', 'done'),
    L('1.3', 'Gidning kasbiy talablari', '16 daq', 'done'),
    L('1.4', 'Birinchi turga tayyorgarlik', '21 daq', 'done')
  ] },
  { n: 2, title: 'Tarix va madaniyat', s: 'done', test: ['done', 'Topshirildi · 80 ball'], task: ['review', 'Ustozda tekshirilmoqda'], lessons: [
    L('2.1', 'Qadimgi davrlar va sivilizatsiyalar', '22 daq', 'done'),
    L('2.2', 'Temuriylar davri', '25 daq', 'done'),
    L('2.3', 'Xonliklar davri', '19 daq', 'done'),
    L('2.4', 'Urf-odatlar va bayramlar', '17 daq', 'done'),
    L('2.5', 'Milliy taomlar va hunarmandchilik', '15 daq', 'done')
  ] },
  { n: 3, title: 'Shaharlar va obidalar', s: 'progress', test: ['locked', 'Barcha darslar tugagach ochiladi'], task: ['locked', 'Test topshirilgach ochiladi'], lessons: [
    L('3.1', 'Samarqand: shahar bilan tanishuv', '20 daq', 'done'),
    L('3.2', 'Registon ansambli: uch madrasa tarixi', '24 daq', 'progress', 52),
    L('3.3', 'Shohi Zinda va Bibixonim', '22 daq', 'todo'),
    L('3.4', 'Buxoro: Ark va Poi Kalon', '23 daq', 'todo'),
    L('3.5', 'Xiva: Ichan qal’a', '21 daq', 'todo')
  ] },
  { n: 4, title: 'Din va me’morchilik', s: 'locked', lessons: [
    L('4.1', 'Asosiy atamalar', '16 daq', 'locked'),
    L('4.2', 'Masjid, madrasa va maqbara vazifalari', '20 daq', 'locked'),
    L('4.3', 'Naqsh va ramzlar', '18 daq', 'locked'),
    L('4.4', 'Turistlarning savollariga javob', '15 daq', 'locked')
  ] },
  { n: 5, title: 'Hikoya qilish va nutq', s: 'locked', lessons: [
    L('5.1', 'Ekskursiya matni tuzilmasi', '18 daq', 'locked'),
    L('5.2', 'Hikoya qilish usullari', '20 daq', 'locked'),
    L('5.3', 'Ovoz va nutq texnikasi', '17 daq', 'locked'),
    L('5.4', 'Guruh e’tiborini boshqarish', '16 daq', 'locked')
  ] },
  { n: 6, title: 'Guruh bilan ishlash', s: 'locked', lessons: [
    L('6.1', 'Aeroportda kutib olish va kuzatish', '15 daq', 'locked'),
    L('6.2', 'Marshrut va vaqtni boshqarish', '19 daq', 'locked'),
    L('6.3', 'Turli guruhlar bilan ishlash', '17 daq', 'locked'),
    L('6.4', 'Turistlar ko‘p beradigan savollar', '16 daq', 'locked')
  ] },
  { n: 7, title: 'Murakkab vaziyatlar va etika', s: 'locked', lessons: [
    L('7.1', 'Kechikish va jadval o‘zgarishi', '14 daq', 'locked'),
    L('7.2', 'Shikoyatlar bilan ishlash', '16 daq', 'locked'),
    L('7.3', 'Yo‘qolgan buyum va guruhdan ajralish', '15 daq', 'locked'),
    L('7.4', 'Kasbiy etika va muloqot', '18 daq', 'locked')
  ] },
  { n: 8, title: 'Xorijiy tilda ekskursiya', s: 'locked', lessons: [
    L('8.1', 'Gidlik lug‘ati', '17 daq', 'locked'),
    L('8.2', 'Namunaviy hikoyalar', '22 daq', 'locked'),
    L('8.3', 'AI bilan til mashqi', '20 daq', 'locked'),
    L('8.4', 'Yakuniy amaliyot', '24 daq', 'locked')
  ] }
].map((m) => ({
  test: ['locked', 'Darslardan keyin ochiladi'],
  task: ['locked', 'Testdan keyin ochiladi'],
  ...m
}));

export const USER = { name: 'Aziza Karimova', first: 'Aziza', initials: 'AK', role: 'Kurs o‘quvchisi' };

/* ---------- Kabinet bo‘limlari uchun demo ma'lumotlar (keyinchalik API'dan keladi) ---------- */

export const STATS = [
  { label: 'O‘zlashtirish', value: '29%', bar: 29, note: '10 / 34 dars' },
  { label: 'Modullar', value: '2', of: '/ 8', note: 'tugallangan' },
  { label: 'Test bali', value: '86', note: '2 ta modul testi o‘rtachasi' },
  { label: 'Video vazifalar', value: '2', of: '/ 8', note: '1 tasi ustozda tekshirilmoqda' }
];

export const DEADLINES = [
  { d: '30', m: 'Okt', title: 'Jonli dars: savol-javob', sub: '19:00 · onlayn', dark: true },
  { d: '3', m: 'Noy', title: 'Amaliyot: Registon', sub: '10:00 · Samarqand' },
  { d: '5', m: 'Noy', title: 'Bo‘lib to‘lash: 3-oy', sub: '[summa] · Click yoki Payme', pay: true }
];

// Ustoz izohlari — Natijalarim va Topshiriqlar sahifalarida
export const FEEDBACK = [
  { module: '1-modul · video vazifa', date: '18 Okt', score: 90, text: 'Hikoya tuzilmasi yaxshi. Sanalarni sekinroq ayting va turist bilan ko‘z aloqasini ushlang.' },
  { module: '1-modul · ekskursiya matni', date: '12 Okt', score: 88, text: 'Kirish qismi qiziqarli. Oxirida guruhga savol berib, xulosa qilishni unutmang.' }
];

// status: todo — bajarish kerak, review — ustozda, graded — baholangan, locked — hali ochilmagan
export const TASKS = [
  { id: 't1', kind: 'Matn', module: '3-modul · 3.2-dars', title: 'Registon ansambli: 5 daqiqalik ekskursiya matni', status: 'todo', due: '3 Noy', isNew: true },
  { id: 't2', kind: 'Video', module: '2-modul', title: 'Temuriylar davri: gid sifatida 3 daqiqalik video', status: 'review', sent: '24 Okt' },
  { id: 't3', kind: 'Test', module: '2-modul', title: '2-modul testi: Tarix va madaniyat', status: 'graded', score: '80 ball' },
  { id: 't4', kind: 'Video', module: '1-modul', title: 'O‘zingizni gid sifatida tanishtiring', status: 'graded', score: 'Ustoz bahosi: 90', feedback: FEEDBACK[0].text },
  { id: 't5', kind: 'Test', module: '1-modul', title: '1-modul testi: Gidlik kasbiga kirish', status: 'graded', score: '92 ball' },
  { id: 't6', kind: 'Test', module: '3-modul', title: '3-modul testi: Shaharlar va obidalar', status: 'locked', note: 'Barcha darslar tugagach ochiladi' }
];

// type: live — jonli dars, practice — amaliyot, test — test/vazifa muddati, pay — to‘lov
export const SCHEDULE = [
  { day: '30 Okt', weekday: 'Payshanba', items: [
    { time: '19:00', type: 'live', title: 'Jonli dars: savol-javob', place: 'Onlayn · Zoom havolasi darsdan 1 soat oldin' }
  ] },
  { day: '3 Noy', weekday: 'Dushanba', items: [
    { time: '10:00', type: 'practice', title: 'Amaliyot: Registon ansambli', place: 'Samarqand · Registon maydoni' },
    { time: '23:59', type: 'test', title: 'Topshiriq muddati: Registon ekskursiya matni', place: 'Kabinet orqali yuklash' }
  ] },
  { day: '5 Noy', weekday: 'Chorshanba', items: [
    { time: '—', type: 'pay', title: 'Bo‘lib to‘lash: 3-oy', place: '[summa] · Click yoki Payme' }
  ] },
  { day: '6 Noy', weekday: 'Payshanba', items: [
    { time: '19:00', type: 'live', title: 'Jonli dars: Shohi Zinda va Bibixonim', place: 'Onlayn' }
  ] }
];

export const SCHEDULE_TYPES = {
  live: { label: 'Jonli dars', icon: 'video' },
  practice: { label: 'Amaliyot', icon: 'mapPin' },
  test: { label: 'Muddat', icon: 'clipboard' },
  pay: { label: 'To‘lov', icon: 'card' }
};

export const PAYMENTS = {
  plan: 'Bo‘lib to‘lash · 4 oy',
  total: '[summa]',
  paidMonths: 2,
  months: 4,
  next: { date: '5 Noy', amount: '[summa]' },
  history: [
    { n: 1, date: '5 Sen', amount: '[summa]', method: 'Payme', status: 'paid' },
    { n: 2, date: '5 Okt', amount: '[summa]', method: 'Click', status: 'paid' },
    { n: 3, date: '5 Noy', amount: '[summa]', method: '—', status: 'due' },
    { n: 4, date: '5 Dek', amount: '[summa]', method: '—', status: 'later' }
  ]
};

export const AI_SUGGESTIONS = [
  'Registon nima uchun uch madrasadan iborat?',
  'Ulug‘bek madrasasini 1 daqiqada tushuntirib bering',
  'Turist rolida menga savol bering',
  'Shohi Zinda haqida qisqa konspekt'
];

export const AI_CHAT = [
  { from: 'me', text: 'Sherdor madrasasi peshtoqidagi sher tasviri nimani anglatadi?' },
  { from: 'ai', text: 'Peshtoqda kiyikni quvayotgan sher-yo‘lbars va quyosh tasvirlangan. Bu ramz hukmdor qudrati va Samarqandning mavqeini ifodalaydi deb talqin qilinadi.', source: '3.2-dars konspekti' }
];
