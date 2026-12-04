// Prerender va sitemap uchun yagona marshrutlar ro‘yxati.
// sitemap: true — qidiruv tizimlari indekslashi kerak bo‘lgan ochiq sahifalar.
export const ROUTES = [
  { path: '/', sitemap: true, priority: '1.0', changefreq: 'weekly' },
  { path: '/biz-haqimizda', sitemap: true, priority: '0.8', changefreq: 'monthly' },
  { path: '/gidlik-kursi', sitemap: true, priority: '0.9', changefreq: 'monthly' },
  { path: '/gidlar-uchun', sitemap: true, priority: '0.7', changefreq: 'monthly' },
  { path: '/kirish', sitemap: true, priority: '0.4', changefreq: 'yearly' },
  { path: '/royxat', sitemap: true, priority: '0.6', changefreq: 'yearly' },
  { path: '/parolni-tiklash', sitemap: false },
  { path: '/kabinet', sitemap: false },
  { path: '/kabinet/kurs', sitemap: false },
  { path: '/kabinet/dars', sitemap: false },
  { path: '/kabinet/natijalar', sitemap: false },
  { path: '/kabinet/topshiriqlar', sitemap: false },
  { path: '/kabinet/jadval', sitemap: false },
  { path: '/kabinet/ai-yordamchi', sitemap: false },
  { path: '/kabinet/tolovlar', sitemap: false },
  { path: '/kabinet/profil', sitemap: false },
  { path: '/404', sitemap: false }
];

// robots.txt da yopiladigan bo‘limlar
export const DISALLOW = ['/kabinet'];
