import { useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { hasSession } from '../lib/api.js';

/** Faqat ichki yo‘l ("/kabinet") — tashqi saytga yo‘naltirishning oldini olish */
export const safeNext = (next) => (next && next.startsWith('/') && !next.startsWith('//') ? next : '/kabinet');

/**
 * /kabinet/* uchun himoya. Yo‘naltirish faqat effect ichida — prerender qilingan HTML'da
 * redirect bo‘lmaydi va hydration buzilmaydi.
 */
export function RequireAuth() {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  useEffect(() => {
    if (!hasSession()) navigate(`/kirish?next=${encodeURIComponent(pathname + search)}`, { replace: true });
  }, [navigate, pathname, search]);
  return <Outlet />;
}

/** Kirgan foydalanuvchini /kirish va /royxat dan kabinetga yuborish */
export function GuestOnly() {
  const navigate = useNavigate();
  const { search } = useLocation();
  useEffect(() => {
    if (hasSession()) navigate(safeNext(new URLSearchParams(search).get('next')), { replace: true });
  }, [navigate, search]);
  return <Outlet />;
}
