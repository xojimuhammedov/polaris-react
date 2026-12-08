// Public page copy (Home, About, Guide course, For guides) — English.
import about from './about.en.js';

export default {
  home: {
    seoDescription:
      'Polaris Guides School — a tour guide course: 8 modules of video lessons, AI practice answering tourists’ questions, mentor feedback and a certificate. Excursion skills for Samarkand, Bukhara and Khiva.',
    badge: 'Enrolment for the next group is open — [date]',
    badgeCta: 'Apply',
    title: ['Learn <em>to guide.</em>', 'Prepare <em>with a mentor.</em>', 'Gain <em>experience</em> in practice.'],
    lead: 'Polaris Guides School is a school for learning to guide and growing professionally. Knowledge, AI practice and mentor-supervised fieldwork — on one platform.',
    ctaCourse: 'Explore the course',
    ctaFree: 'See free materials',
    marquee: ['Samarkand', 'Bukhara', 'Khiva', 'Tashkent', 'History and culture', 'Architecture', 'English', 'Italiano', 'Français', 'Guiding skills'],
    features: {
      eyebrow: 'Polaris course',
      mainProgram: 'Core programme',
      factsLabel: 'Programme facts',
      modules: 'Modules',
      cityPractice: 'City practice:',
      formula: 'Learning formula',
      formulaSteps: 'Learning formula steps',
      more: 'Learn more',
      chat: {
        question: 'When was the Bibi-Khanym Mosque built?',
        answer: 'In 1399–1404, after Amir Temur’s campaign in India.',
        source: 'Source: course material',
        inputLabel: 'Question for the AI assistant',
        placeholder: 'Type your question…',
        send: 'Send question',
        kicker: 'AI chat',
        title: 'Ask anything while you study',
        text: 'The AI relies on mentor-approved materials and cites its source. If the materials don’t have the answer, it says so openly.'
      },
      small: [
        { icon: 'layers', title: '8 modules, video lessons', text: 'Each module has 3–6 video lessons, guides and materials. Resume right where you stopped.', segments: true },
        { icon: 'checklist', title: 'Module tests', text: 'A test after every module. Your result and score are saved to your profile, then you move on to the next module.' },
        { icon: 'chatCheck', title: 'Mentor feedback', text: 'The AI helps you practise, while your mentor comments on your work and gives the final professional assessment.' },
        { icon: 'medal', title: 'Certificate', text: 'Awarded based on your total score once all modules are complete. Collected in person at the training centre.' }
      ]
    },
    free: {
      eyebrow: 'Free sample lesson',
      title: 'Watch a lesson right now, for free',
      lead: 'Watch a sample video lesson without signing up and see for yourself how the course is built.',
      outlineLabel: 'Lesson page structure',
      outline: ['Lesson goal', 'Video', 'Short summary', 'Extra resources', 'Assignment and review'],
      start: 'Start the lesson',
      all: 'All free materials',
      chip: 'Free · [duration]',
      cover: 'Video cover',
      play: 'Play the sample lesson',
      lessonName: '[Sample lesson title]',
      lessonMeta: 'Module 1 · Polaris guide course'
    },
    results: {
      eyebrow: 'Graduates and results',
      title: 'Real results — in our graduates’ own words',
      all: 'All graduates',
      videoStory: 'Video story',
      quote: '“[A graduate’s own story — published with their consent]”',
      name: '[First Last]',
      cityLang: '[City] · [Working language]',
      photoLabel: 'From the field',
      photoPh: 'Photo · a first tour or a moment from practice',
      photoCaption: '[Place, group, date]',
      profileKicker: 'Professional profile',
      city: 'City',
      cityValue: '[Samarkand]',
      workLang: 'Working language',
      workLangValue: '[English, Italian]',
      direction: 'Focus',
      directionValue: '[Historical tours]',
      viewProfile: 'View profile',
      consentNote: 'Only graduates who have given consent are shown'
    },
    apply: {
      eyebrow: 'Apply',
      title: 'Join the next group or an open lesson',
      lead: 'Leave a request — we’ll get in touch about course terms, price and schedule.',
      nextGroup: 'Next group',
      nextGroupValue: '[date]',
      openLesson: 'Open lesson',
      openLessonValue: '[date, time]',
      payment: 'Payment',
      paymentValue: 'Click · Payme — in full or in instalments',
      formTitle: 'Leave a request',
      what: 'What would you like to join?',
      course: 'Guide course',
      lesson: 'Open lesson',
      name: 'Your name',
      namePlaceholder: 'First and last name',
      phone: 'Your phone number',
      submit: 'Send request',
      success: 'Thank you! Your request for the {{what}} has been received — we’ll be in touch soon.',
      note: 'By pressing the button, you agree to the use of your details so we can contact you.'
    }
  },

  about,

  program: {
    seoTitle: 'Guide course',
    seoDescription:
      'Professional tour guide retraining programme: 576 academic hours, 8 modules, 58 topics. Practical sessions in Tashkent, Samarkand, Bukhara and Khiva.',
    eyebrow: 'Guide course',
    title: 'Professional tour guide retraining',
    text: 'The programme covers the theory a professional guide needs, the techniques of leading excursions and hands-on sessions in the cities.',
    factsLabel: 'Programme facts',
    facts: [
      { value: 576, label: 'academic hours' },
      { value: 8, label: 'modules' },
      { value: 58, label: 'topics' }
    ],
    cities: ['Tashkent', 'Samarkand', 'Bukhara', 'Khiva'],
    modulesKicker: 'Programme content',
    modulesTitle: '8 modules: from knowledge to practice',
    theoryTag: 'Theory block',
    cityTag: 'City practice',
    modules: [
      { title: 'Introduction to professional guiding and personal brand', hours: 6 },
      { title: 'State structure, legal foundations and the tourism industry', hours: 44 },
      { title: 'Applied regional studies: core knowledge for guides', hours: 78 },
      { title: 'Excursion craft and professional guiding techniques', hours: 122 },
      { title: 'Tashkent', city: true, hours: 110 },
      { title: 'Samarkand', city: true, hours: 72 },
      { title: 'Bukhara', city: true, hours: 74 },
      { title: 'Khiva', city: true, hours: 70 }
    ],
    methodKicker: 'Learning formula',
    methodTitle: 'Four stages — one professional guide',
    method: [
      { icon: 'book', title: 'Knowledge', text: 'Gathering information from reliable sources' },
      { icon: 'globe', title: 'Tourism context', text: 'Selecting information with the traveller in mind' },
      { icon: 'mic', title: 'Guide’s speech', text: 'Turning the selected information into an engaging story' },
      { icon: 'mapPin', title: 'Practice', text: 'Applying knowledge and narration in real professional work' }
    ]
  },

  guides: {
    seoTitle: 'For guides',
    seoDescription:
      'Regional specialisation courses for practising guides (each 1 month, 90 academic hours) and «Ildiz», the professional community of Polaris graduates.',
    eyebrow: 'For guides',
    title: 'Regional specialisation courses',
    regionalIntro:
      'Dedicated programmes on a region’s history, geography, culture, tourist sites and excursion routes.',
    regionalLabel: 'Regional courses',
    regionalMeta: 'Each: 1 month · 90 academic hours · 5 modules',
    soon: 'Coming soon',
    regional: [
      { title: 'Republic of Karakalpakstan', text: 'Ancient Khorezm, Nukus, the Savitsky Museum, Ellik-Kala, Moynaq and Ustyurt.' },
      { title: 'Surkhandarya and Termez', text: 'Bactria, the Kushan era, Buddhist heritage, Termez and Boysun.' },
      { title: 'Kashkadarya and Shakhrisabz', text: 'Kesh, Nakhshab, the legacy of Amir Temur, Karshi and pilgrimage sites.' },
      { title: 'Fergana Valley', text: 'The Kokand Khanate, Margilan silk, Rishtan ceramics, Andijan and Namangan.' }
    ],
    communityKicker: 'Professional community',
    communityText:
      '«Ildiz» is the professional community of Polaris graduates: professional connections, shared experience and continuous learning.',
    communityItems: ['News about job opportunities', 'Professional questions', 'Master classes', 'New routes', 'Teaching materials']
  }
};
