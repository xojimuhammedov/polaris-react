import axios from 'axios';

// Backend manzili: .env faylida VITE_API_URL (masalan https://api.polaris.uz/api/v1)
export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1').replace(/\/$/, '');

const isBrowser = typeof window !== 'undefined';

/** Tokenlar localStorage'da saqlanadi. SSR (prerender) vaqtida window yo‘q — shuning uchun tekshiruv. */
export const tokens = {
  get access() {
    return isBrowser ? localStorage.getItem('access_token') : null;
  },
  get refresh() {
    return isBrowser ? localStorage.getItem('refresh_token') : null;
  },
  save(t) {
    if (!isBrowser || !t) return;
    localStorage.setItem('access_token', t.access_token);
    localStorage.setItem('refresh_token', t.refresh_token);
  },
  clear() {
    if (!isBrowser) return;
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  }
};

export const hasSession = () => Boolean(tokens.access || tokens.refresh);

export const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use((config) => {
  if (tokens.access) config.headers.Authorization = `Bearer ${tokens.access}`;
  if (isBrowser) config.headers['Accept-Language'] = document.documentElement.lang || 'uz';
  return config;
});

/**
 * Sessiya tugadi (refresh token yaroqsiz): tokenlar o‘chiriladi.
 * Faqat kabinet ichida bo‘lsa kirish sahifasiga qaytariladi (?next bilan) — ochiq sahifalarda foydalanuvchi qoladi.
 */
function endSession() {
  tokens.clear();
  if (!isBrowser) return;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const path = window.location.pathname.slice(base.length) || '/';
  if (path.startsWith('/kabinet')) {
    const next = encodeURIComponent(path + window.location.search);
    window.location.href = `${base}/kirish?next=${next}`;
  }
}

// Bir vaqtda bir nechta so‘rov 401 olsa ham refresh faqat bir marta chaqiriladi.
let refreshing = null;

export function refreshTokens() {
  refreshing ??= axios
    .post(`${API_URL}/auth/refresh`, { refresh_token: tokens.refresh })
    .then(({ data }) => {
      // /auth/refresh tokenlarni to‘g‘ridan-to‘g‘ri qaytaradi (login'dagi kabi { tokens } ichida emas)
      tokens.save(data);
      return data.access_token;
    })
    .catch((e) => {
      // Internet uzilishi yoki 429 (rate limit) da sessiya saqlanadi — faqat token yaroqsiz bo‘lsa chiqaramiz
      const status = e?.response?.status;
      if (status === 400 || status === 401 || status === 403) endSession();
      throw e;
    })
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
}

// Sessiyasiz auth route'lar: bu yerda 401 — noto‘g‘ri parol va h.k., refresh qilinmaydi.
// /auth/phone/* va /auth/logout esa token bilan ishlaydi — ular uchun refresh kerak.
const isPublicAuthRoute = (url = '') =>
  /^\/auth\/(login|register|refresh)\b/.test(url) || url.startsWith('/auth/password/');

api.interceptors.response.use(undefined, async (error) => {
  const original = error.config;
  if (!original || error.response?.status !== 401 || original._retry || isPublicAuthRoute(original.url) || !tokens.refresh) {
    throw error;
  }

  original._retry = true;
  const access = await refreshTokens();
  original.headers.Authorization = `Bearer ${access}`;
  return api(original);
});

/** Mahalliy 9 ta raqam: "+998 90 123-45-67" yoki "90 123 45 67" → "901234567" */
export function phoneDigits(value) {
  const d = String(value || '').replace(/\D/g, '');
  return d.length > 9 && d.startsWith('998') ? d.slice(3) : d;
}

/** Telefonni server formatiga keltirish: "90 123-45-67" → "+998901234567" */
export const toE164 = (local) => '+998' + phoneDigits(local);

/** Raqamlarni "90 123 45 67" ko‘rinishiga keltirish (yozish jarayonida ham) */
export function formatPhone(value) {
  const d = phoneDigits(value).slice(0, 9);
  return [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean).join(' ');
}
