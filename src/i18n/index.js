import { useEffect } from 'react';
import i18n from 'i18next';
import { initReactI18next, useTranslation } from 'react-i18next';
import uz from './locales/uz.js';
import ru from './locales/ru.js';
import en from './locales/en.js';
import pagesUz from './locales/pages.uz.js';
import pagesRu from './locales/pages.ru.js';
import pagesEn from './locales/pages.en.js';

export const LANGS = ['uz', 'ru', 'en'];
export const DEFAULT_LANG = 'uz';
export const OG_LOCALES = { uz: 'uz_UZ', ru: 'ru_RU', en: 'en_US' };
const STORAGE_KEY = 'lang';

// Tarjimalar bundle ichida — sinxron init, prerender (SSR) uchun ham ishlaydi.
// Prerender qilingan HTML doim o‘zbekcha; foydalanuvchi tanlagan til hydration'dan keyin qo‘llanadi.
i18n.use(initReactI18next).init({
  resources: {
    uz: { translation: { ...uz, ...pagesUz } },
    ru: { translation: { ...ru, ...pagesRu } },
    en: { translation: { ...en, ...pagesEn } }
  },
  lng: DEFAULT_LANG,
  fallbackLng: DEFAULT_LANG,
  supportedLngs: LANGS,
  interpolation: { escapeValue: false },
  returnNull: false,
  initAsync: false,
  react: { useSuspense: false }
});

export function setLanguage(lng) {
  if (!LANGS.includes(lng)) return;
  i18n.changeLanguage(lng);
  if (typeof window !== 'undefined') localStorage.setItem(STORAGE_KEY, lng);
}

/** Saqlangan tilni hydration'dan keyin qo‘llash va <html lang> ni sinxronlash */
export function useLanguageSync() {
  const { i18n: inst } = useTranslation();
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!LANGS.includes(saved) || saved === inst.language) return undefined;
    // Bir kadr kechiktiramiz: react-helmet-async hydration'dan keyingi birinchi yangilanishni
    // o‘tkazib yuboradi, natijada <title> eski tilda qolardi.
    const id = requestAnimationFrame(() => inst.changeLanguage(saved));
    return () => cancelAnimationFrame(id);
  }, [inst]);

  useEffect(() => {
    const apply = (lng) => {
      document.documentElement.lang = lng;
    };
    apply(inst.language);
    inst.on('languageChanged', apply);
    return () => inst.off('languageChanged', apply);
  }, [inst]);
}

/** Sana: "2026-12-01T..." → "dekabr 2026" (joriy tilda) */
const UZ_MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];

// Ko‘p brauzerlarda o‘zbekcha oy nomlari yo‘q ("2026 M09"), shuning uchun qo‘lda
function formatUz(d, opts) {
  const month = UZ_MONTHS[d.getMonth()];
  const pad = (n) => String(n).padStart(2, '0');
  let out = opts.day ? `${d.getDate()}-${month}` : month;
  if (opts.year) out += ` ${d.getFullYear()}`;
  if (opts.hour) out += `, ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  return out;
}

export function formatDate(iso, lng, opts = { month: 'long', year: 'numeric' }) {
  if (!iso) return '';
  if (!lng || lng === 'uz') return formatUz(new Date(iso), opts);
  const locale = { ru: 'ru-RU', en: 'en-GB' }[lng] || 'en-GB';
  try {
    return new Intl.DateTimeFormat(locale, opts).format(new Date(iso));
  } catch {
    return new Date(iso).toLocaleDateString();
  }
}

export default i18n;
