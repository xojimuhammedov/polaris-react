export default {
  lang: { label: 'Language', uz: 'O‘zbekcha', ru: 'Русский', en: 'English', short: { uz: 'UZ', ru: 'RU', en: 'EN' } },

  common: {
    siteTagline: 'tour guide course and professional growth',
    skipToContent: 'Skip to main content',
    home: 'Home',
    cabinet: 'My account',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    mainMenu: 'Main menu',
    loading: 'Loading…',
    cancel: 'Cancel',
    save: 'Save',
    back: 'Back',
    optional: '(optional)',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    phone: 'Phone number',
    password: 'Password',
    email: 'Email',
    logout: 'Log out',
    logoutShort: 'Log out',
    applyCta: 'Want to join the next group?',
    apply: 'Apply now',
    copyright: '© {{year}} Polaris Guides School'
  },

  nav: {
    home: 'Home',
    about: 'About us',
    course: 'Guide course',
    guides: 'For guides',
    library: 'Knowledge library',
    alumni: 'Graduates'
  },

  footer: {
    about: 'A school that trains professional tour guides. From knowledge to professional practice.',
    platform: 'Platform',
    students: 'Students',
    cabinet: 'My account',
    assistant: 'AI assistant',
    community: '«Ildiz» community',
    faq: 'FAQ',
    contact: 'Contact',
    phone: '[Phone number]',
    email: '[Email]',
    address: '[Training centre address]',
    payments: 'Payments: Click · Payme'
  },

  notFound: {
    title: 'Page not found',
    heading: 'This road isn’t on the map',
    text: 'The page you are looking for may have been moved or deleted. Follow the North Star back to the home page.'
  },

  auth: {
    phonePlaceholder: '90 123 45 67',
    login: {
      seoTitle: 'Sign in',
      seoDescription:
        'Sign in to your Polaris Guides School account: continue video lessons, track test results and mentor feedback.',
      eyebrow: 'My account',
      title: 'Your lesson is',
      emphasis: 'waiting',
      text: 'Pick up where you left off, track your results and get feedback from your mentor.',
      perks: [
        { icon: 'play', title: 'Video lessons', desc: 'Resume right where you stopped' },
        { icon: 'chart', title: 'My results', desc: 'Completed lessons, grades and tasks' },
        { icon: 'chat', title: 'AI assistant', desc: 'For learning and practising with a tourist' }
      ],
      heading: 'Sign in',
      sub: 'Enter your phone number and password.',
      passwordPlaceholder: 'Your password',
      forgot: 'Forgot password?',
      submit: 'Sign in',
      submitting: 'Signing in…',
      noAccount: 'Don’t have an account?',
      toRegister: 'Create an account'
    },
    register: {
      seoTitle: 'Sign up',
      seoDescription:
        'Sign up for Polaris Guides School for free — the intro guide mini-course, useful materials and tests open right away.',
      eyebrow: 'Free sign-up',
      title: 'Start your journey',
      emphasis: 'as a guide',
      text: 'Sign up — the intro mini-course and useful materials open right away.',
      perks: [
        { icon: 'play', title: 'Intro mini-course', desc: 'Your first step into guiding' },
        { icon: 'bookmark', title: 'Save materials', desc: 'The guides you need in one place' },
        { icon: 'checklist', title: 'Sample tests', desc: 'Check your knowledge' }
      ],
      note: 'The full course, assignments, mentor feedback and AI practice are for enrolled students.',
      heading: 'Create an account',
      sub: 'It takes about a minute.',
      firstName: 'First name',
      firstNamePlaceholder: 'Your first name',
      lastName: 'Last name',
      lastNamePlaceholder: 'Your last name',
      emailPlaceholder: 'name@mail.com',
      passwordPlaceholder: 'New password',
      passwordHint: 'At least 8 characters',
      terms: 'I agree to the <terms>Terms of use</terms> and <privacy>Privacy policy</privacy>',
      submit: 'Create account',
      submitting: 'Sending…',
      haveAccount: 'Already have an account?',
      toLogin: 'Sign in'
    },
    forgot: {
      seoTitle: 'Reset password',
      eyebrow: 'Reset password',
      title: 'Get back into',
      emphasis: 'your account',
      text: 'We’ll text a code to your phone — use it to set a new password.',
      perks: [
        { icon: 'phone', title: 'SMS code', desc: 'Valid for 5 minutes' },
        { icon: 'check', title: 'New password', desc: 'At least 8 characters' },
        { icon: 'user', title: 'Secure', desc: 'Old sessions are signed out' }
      ],
      heading: 'Reset password',
      subPhone: 'Enter the phone number you signed up with.',
      subCode: 'Enter the code sent to <strong>+998 {{phone}}</strong> and your new password.',
      sendCode: 'Send code',
      sending: 'Sending…',
      code: 'SMS code',
      codePlaceholder: '6-digit code',
      newPassword: 'New password',
      confirmPassword: 'Repeat new password',
      submit: 'Update password',
      submitting: 'Saving…',
      resend: 'Resend code',
      resendIn: 'Resend in {{count}} s',
      changePhone: 'Change number',
      debugCode: 'Test mode: code {{code}}',
      done: 'Password updated. Sign in with your new password.',
      backToLogin: 'Back to sign in'
    }
  },

  cabinet: {
    greeting: 'Hello',
    greetingMorning: 'Good morning',
    greetingDay: 'Good afternoon',
    greetingEvening: 'Good evening',
    todayNote: 'Today you have 1 lesson and a live Q&A waiting.',
    searchLabel: 'Search lessons and materials',
    searchPlaceholder: 'Search lessons',
    bell: 'Notifications, {{count}} new',
    seoTitle: 'My courses',
    menu: 'Account menu',
    sections: 'Account sections',
    nav: {
      courses: 'My courses',
      results: 'My results',
      tasks: 'Assignments',
      schedule: 'Schedule',
      assistant: 'AI assistant',
      payments: 'Payments',
      profile: 'Profile'
    },
    newBadge: '{{count}} new',
    profileOf: '{{name}} — profile',
    roles: { USER: 'Course student', ADMIN: 'Administrator', SUPER_ADMIN: 'Super administrator' }
  },

  profile: {
    seoTitle: 'Profile',
    title: 'Profile',
    text: 'Your personal details, phone verification and password.',
    card: 'Profile card',
    since: 'Since {{date}}',
    verified: 'Verified',
    notVerified: 'Not verified',
    courseProgress: 'Course progress',
    lessonsLine: '{{done}} / {{total}} lessons · average score {{score}}',
    loadError: 'Couldn’t load your profile.',
    retry: 'Try again',
    info: {
      title: 'Personal details',
      text: 'We use these details for your certificate and to connect you with your mentor.',
      fullName: 'Full name',
      phone: 'Phone number',
      email: 'Email',
      role: 'Role',
      createdAt: 'Signed up',
      lastLogin: 'Last sign-in',
      empty: 'Not provided',
      readonlyNote: 'To change your details, contact the training centre.'
    },
    verify: {
      title: 'Verify phone',
      text: 'We’ll text a code to your number. A verified number is required to receive the certificate.',
      doneText: 'Your phone number was verified on {{date}}.',
      send: 'Send code',
      sending: 'Sending…',
      sent: 'Code sent to +998 {{phone}}.',
      code: 'SMS code',
      codePlaceholder: '6-digit code',
      submit: 'Verify',
      submitting: 'Checking…',
      success: 'Phone verified'
    },
    password: {
      title: 'Change password',
      text: 'For security, we’ll first text a code to your phone.',
      send: 'Get SMS code',
      success: 'Password updated',
      relogin: 'Password updated, but you need to sign in again.'
    },
    account: {
      title: 'Account',
      courses: 'My courses'
    }
  },

  validation: {
    required: 'Please fill in this field',
    firstName: 'Enter your first name',
    lastName: 'Enter your last name',
    phone: 'Enter the full number: 9 digits',
    email: 'Invalid email address',
    passwordMin: 'Password must be at least 8 characters',
    passwordMax: 'Password must be at most 128 characters',
    passwordMatch: 'Passwords don’t match',
    code: 'Enter the 6-digit code',
    terms: 'Please accept the terms to continue'
  },

  errors: {
    required: 'Please fill in this field',
    invalid: 'Invalid value',
    format_invalid: 'Invalid format',
    phone_invalid: 'Invalid phone number. Example: +998 90 123 45 67',
    email_invalid: 'Invalid email address',
    min_length: 'Must be at least {{count}} characters',
    max_length: 'Must be at most {{count}} characters',
    phone_taken: 'An account with this phone number already exists',
    email_taken: 'This email is already in use',
    conflict: 'This data already exists',
    code_invalid: 'The code is wrong or has expired',
    phone_already_verified: 'Phone number is already verified',
    invalid_credentials: 'Wrong phone number or password',
    unauthorized: 'Your session has expired. Please sign in again',
    account_blocked: 'Your account is blocked. Please contact the training centre',
    forbidden: 'You don’t have permission for this action',
    wait_seconds: 'Please wait {{count}} seconds before requesting a new code',
    too_many_requests: 'Too many attempts. Please try again shortly',
    not_found: 'Not found',
    file_too_large: 'The file is too large',
    file_type: 'This file type isn’t supported',
    watch_video_first: 'Watch the lesson video before taking the test',
    validation: 'Please check your details and try again',
    network: 'Can’t reach the server. Check your connection and try again',
    service_unavailable: 'The service is temporarily unavailable. Please try later',
    server: 'Something went wrong on the server. Please try later',
    unknown: 'Unexpected error. Please try again'
  }
};
