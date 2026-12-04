export default {
  lang: { label: 'Til', uz: 'O‘zbekcha', ru: 'Русский', en: 'English', short: { uz: 'UZ', ru: 'RU', en: 'EN' } },

  common: {
    siteTagline: 'gidlik kursi va kasbiy rivojlanish',
    skipToContent: 'Asosiy kontentga o‘tish',
    home: 'Bosh sahifa',
    cabinet: 'Shaxsiy kabinet',
    menuOpen: 'Menyuni ochish',
    menuClose: 'Menyuni yopish',
    mainMenu: 'Asosiy menyu',
    loading: 'Yuklanmoqda…',
    cancel: 'Bekor qilish',
    save: 'Saqlash',
    back: 'Orqaga',
    optional: '(ixtiyoriy)',
    showPassword: 'Parolni ko‘rsatish',
    hidePassword: 'Parolni yashirish',
    phone: 'Telefon raqam',
    password: 'Parol',
    email: 'Email',
    logout: 'Hisobdan chiqish',
    logoutShort: 'Chiqish',
    applyCta: 'Keyingi guruhga yozilmoqchimisiz?',
    apply: 'Ariza qoldirish',
    copyright: '© {{year}} Polaris Guides School'
  },

  nav: {
    home: 'Bosh sahifa',
    about: 'Biz haqimizda',
    course: 'Gidlik kursi',
    guides: 'Gidlar uchun',
    library: 'Bilimlar kutubxonasi',
    alumni: 'Bitiruvchilar'
  },

  footer: {
    about: 'Professional gidlarni tayyorlaydigan ta’lim maktabi. Bilimdan — professional faoliyatga.',
    platform: 'Platforma',
    students: 'O‘quvchilar',
    cabinet: 'Shaxsiy kabinet',
    assistant: 'AI yordamchi',
    community: 'Hamjamiyat «Ildiz»',
    faq: 'Ko‘p beriladigan savollar',
    contact: 'Aloqa',
    phone: '[Telefon raqam]',
    email: '[Email]',
    address: '[O‘quv markazi manzili]',
    payments: 'To‘lovlar: Click · Payme'
  },

  notFound: {
    title: 'Sahifa topilmadi',
    heading: 'Bu yo‘l xaritada yo‘q',
    text: 'Siz qidirgan sahifa ko‘chirilgan yoki o‘chirilgan bo‘lishi mumkin. Shimoliy yulduzga qarab — bosh sahifaga qayting.'
  },

  auth: {
    phonePlaceholder: '90 123 45 67',
    login: {
      seoTitle: 'Kabinetga kirish',
      seoDescription:
        'Polaris Guides School shaxsiy kabinetiga kiring: videodarslarni davom ettiring, test natijalari va ustoz fikrini kuzating.',
      eyebrow: 'Shaxsiy kabinet',
      title: 'Darsingiz sizni',
      emphasis: 'kutmoqda',
      text: 'Ko‘rilgan joyidan davom eting, natijalaringizni kuzating va ustoz fikrini oling.',
      perks: [
        { icon: 'play', title: 'Videodarslar', desc: 'Ko‘rilgan joyidan davom ettirasiz' },
        { icon: 'chart', title: 'Natijalarim', desc: 'O‘tilgan darslar, baholar va vazifalar' },
        { icon: 'chat', title: 'AI yordamchi', desc: 'O‘rganish va turist bilan mashq uchun' }
      ],
      heading: 'Kabinetga kirish',
      sub: 'Telefon raqamingiz va parolingizni kiriting.',
      passwordPlaceholder: 'Parolingiz',
      forgot: 'Parolni unutdingizmi?',
      submit: 'Kirish',
      submitting: 'Kirilmoqda…',
      noAccount: 'Hisobingiz yo‘qmi?',
      toRegister: 'Ro‘yxatdan o‘tish'
    },
    register: {
      seoTitle: 'Ro‘yxatdan o‘tish',
      seoDescription:
        'Polaris Guides School’da bepul ro‘yxatdan o‘ting — boshlang‘ich gidlik mini-kursi, foydali materiallar va testlar darhol ochiladi.',
      eyebrow: 'Bepul ro‘yxatdan o‘tish',
      title: 'Gidlik yo‘lingizni',
      emphasis: 'boshlang',
      text: 'Ro‘yxatdan o‘ting — boshlang‘ich mini-kurs va foydali materiallar darhol ochiladi.',
      perks: [
        { icon: 'play', title: 'Boshlang‘ich mini-kurs', desc: 'Gidlikka birinchi qadam' },
        { icon: 'bookmark', title: 'Materiallarni saqlash', desc: 'Kerakli qo‘llanmalar bir joyda' },
        { icon: 'checklist', title: 'Ayrim testlar', desc: 'Bilimingizni tekshirib ko‘ring' }
      ],
      note: 'To‘liq kurs, topshiriqlar, ustoz fikri va AI mashqlari — kurs o‘quvchilari uchun.',
      heading: 'Ro‘yxatdan o‘tish',
      sub: 'Bir daqiqa vaqt oladi.',
      firstName: 'Ism',
      firstNamePlaceholder: 'Ismingiz',
      lastName: 'Familiya',
      lastNamePlaceholder: 'Familiyangiz',
      emailPlaceholder: 'ism@pochta.uz',
      passwordPlaceholder: 'Yangi parol',
      passwordHint: 'Kamida 8 ta belgi',
      terms: '<terms>Foydalanish shartlari</terms> va <privacy>maxfiylik siyosati</privacy>ga roziman',
      submit: 'Ro‘yxatdan o‘tish',
      submitting: 'Yuborilmoqda…',
      haveAccount: 'Hisobingiz bormi?',
      toLogin: 'Kirish'
    },
    forgot: {
      seoTitle: 'Parolni tiklash',
      eyebrow: 'Parolni tiklash',
      title: 'Kirish yo‘lini',
      emphasis: 'qayta oching',
      text: 'Telefon raqamingizga SMS kod yuboramiz — u bilan yangi parol o‘rnatasiz.',
      perks: [
        { icon: 'phone', title: 'SMS kod', desc: '5 daqiqa amal qiladi' },
        { icon: 'check', title: 'Yangi parol', desc: 'Kamida 8 ta belgi' },
        { icon: 'user', title: 'Xavfsiz', desc: 'Eski sessiyalar bekor qilinadi' }
      ],
      heading: 'Parolni tiklash',
      subPhone: 'Ro‘yxatdan o‘tgan telefon raqamingizni kiriting.',
      subCode: '<strong>+998 {{phone}}</strong> raqamiga yuborilgan kodni va yangi parolni kiriting.',
      sendCode: 'Kod yuborish',
      sending: 'Yuborilmoqda…',
      code: 'SMS kod',
      codePlaceholder: '6 xonali kod',
      newPassword: 'Yangi parol',
      confirmPassword: 'Yangi parolni takrorlang',
      submit: 'Parolni yangilash',
      submitting: 'Saqlanmoqda…',
      resend: 'Kodni qayta yuborish',
      resendIn: 'Qayta yuborish: {{count}} s',
      changePhone: 'Raqamni o‘zgartirish',
      debugCode: 'Test rejimi: kod {{code}}',
      done: 'Parol yangilandi. Endi yangi parol bilan kiring.',
      backToLogin: 'Kirish sahifasiga qaytish'
    }
  },

  cabinet: {
    greeting: 'Assalomu alaykum',
    greetingMorning: 'Xayrli tong',
    greetingDay: 'Xayrli kun',
    greetingEvening: 'Xayrli kech',
    todayNote: 'Bugun sizni 1 ta dars va jonli savol-javob kutmoqda.',
    searchLabel: 'Darslar va materiallardan qidirish',
    searchPlaceholder: 'Darslardan qidirish',
    bell: 'Bildirishnomalar, {{count}} ta yangi',
    seoTitle: 'Mening kurslarim',
    menu: 'Kabinet menyusi',
    sections: 'Kabinet bo‘limlari',
    nav: {
      courses: 'Mening kurslarim',
      results: 'Natijalarim',
      tasks: 'Topshiriqlar',
      schedule: 'Jadval',
      assistant: 'AI yordamchi',
      payments: 'To‘lovlar',
      profile: 'Profil'
    },
    newBadge: '{{count}} ta yangi',
    profileOf: '{{name}} — profil',
    roles: { USER: 'Kurs o‘quvchisi', ADMIN: 'Administrator', SUPER_ADMIN: 'Bosh administrator' }
  },

  profile: {
    seoTitle: 'Profil',
    title: 'Profil',
    text: 'Shaxsiy ma’lumotlaringiz, telefonni tasdiqlash va parol.',
    card: 'Profil kartasi',
    since: '{{date}} dan beri',
    verified: 'Tasdiqlangan',
    notVerified: 'Tasdiqlanmagan',
    courseProgress: 'Kurs o‘zlashtirilishi',
    lessonsLine: '{{done}} / {{total}} dars · o‘rtacha ball {{score}}',
    loadError: 'Profilni yuklab bo‘lmadi.',
    retry: 'Qayta urinish',
    info: {
      title: 'Shaxsiy ma’lumotlar',
      text: 'Bu ma’lumotlar sertifikat va ustoz bilan aloqa uchun ishlatiladi.',
      fullName: 'Ism va familiya',
      phone: 'Telefon raqam',
      email: 'Email',
      role: 'Rol',
      createdAt: 'Ro‘yxatdan o‘tgan sana',
      lastLogin: 'Oxirgi kirish',
      empty: 'Ko‘rsatilmagan',
      readonlyNote: 'Ma’lumotlarni o‘zgartirish uchun o‘quv markaziga murojaat qiling.'
    },
    verify: {
      title: 'Telefonni tasdiqlash',
      text: 'Raqamingizga SMS kod yuboramiz. Tasdiqlangan raqam sertifikat olishda kerak bo‘ladi.',
      doneText: 'Telefon raqamingiz {{date}} da tasdiqlangan.',
      send: 'Kod yuborish',
      sending: 'Yuborilmoqda…',
      sent: 'Kod +998 {{phone}} raqamiga yuborildi.',
      code: 'SMS kod',
      codePlaceholder: '6 xonali kod',
      submit: 'Tasdiqlash',
      submitting: 'Tekshirilmoqda…',
      success: 'Telefon tasdiqlandi'
    },
    password: {
      title: 'Parolni almashtirish',
      text: 'Xavfsizlik uchun avval telefoningizga SMS kod yuboramiz.',
      send: 'SMS kod olish',
      success: 'Parol yangilandi',
      relogin: 'Parol yangilandi, lekin qayta kirish kerak.'
    },
    account: {
      title: 'Hisob',
      courses: 'Mening kurslarim'
    }
  },

  validation: {
    required: 'Bu maydonni to‘ldiring',
    firstName: 'Ismingizni kiriting',
    lastName: 'Familiyangizni kiriting',
    phone: 'Telefon raqamni to‘liq kiriting: 9 ta raqam',
    email: 'Email manzil noto‘g‘ri',
    passwordMin: 'Parol kamida 8 ta belgidan iborat bo‘lsin',
    passwordMax: 'Parol 128 ta belgidan oshmasin',
    passwordMatch: 'Parollar bir xil emas',
    code: '6 xonali kodni kiriting',
    terms: 'Davom etish uchun shartlarga rozilik bildiring'
  },

  errors: {
    required: 'Bu maydonni to‘ldiring',
    invalid: 'Qiymat noto‘g‘ri',
    format_invalid: 'Format noto‘g‘ri',
    phone_invalid: 'Telefon raqam noto‘g‘ri. Namuna: +998 90 123 45 67',
    email_invalid: 'Email manzil noto‘g‘ri',
    min_length: 'Kamida {{count}} ta belgi bo‘lishi kerak',
    max_length: '{{count}} ta belgidan oshmasligi kerak',
    phone_taken: 'Bu telefon raqam bilan allaqachon ro‘yxatdan o‘tilgan',
    email_taken: 'Bu email allaqachon band',
    conflict: 'Bunday ma’lumot allaqachon mavjud',
    code_invalid: 'Kod noto‘g‘ri yoki muddati o‘tgan',
    phone_already_verified: 'Telefon raqam allaqachon tasdiqlangan',
    invalid_credentials: 'Telefon raqam yoki parol noto‘g‘ri',
    unauthorized: 'Sessiya muddati tugadi. Qaytadan kiring',
    account_blocked: 'Hisobingiz bloklangan. O‘quv markaziga murojaat qiling',
    forbidden: 'Bu amal uchun ruxsat yo‘q',
    wait_seconds: 'Yangi kod so‘rashdan oldin {{count}} soniya kuting',
    too_many_requests: 'Juda ko‘p urinish. Birozdan keyin qayta urinib ko‘ring',
    not_found: 'Ma’lumot topilmadi',
    file_too_large: 'Fayl hajmi juda katta',
    file_type: 'Bu turdagi fayl qabul qilinmaydi',
    watch_video_first: 'Testdan oldin dars videosini ko‘ring',
    validation: 'Ma’lumotlarni tekshirib, qayta yuboring',
    network: 'Server bilan aloqa yo‘q. Internetni tekshirib, qayta urinib ko‘ring',
    service_unavailable: 'Xizmat vaqtincha ishlamayapti. Keyinroq urinib ko‘ring',
    server: 'Serverda xatolik yuz berdi. Keyinroq urinib ko‘ring',
    unknown: 'Kutilmagan xatolik. Qayta urinib ko‘ring'
  }
};
