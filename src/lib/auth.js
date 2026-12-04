import { useEffect, useState } from 'react';
import { QueryClient, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api, tokens, hasSession } from './api.js';

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60_000,
        refetchOnWindowFocus: false,
        // 4xx xatolarda qayta urinish foydasiz
        retry: (count, error) => !(error?.response?.status >= 400 && error?.response?.status < 500) && count < 2
      },
      mutations: { retry: false }
    }
  });
}

export const ME_KEY = ['me'];

/** Hydration'dan keyin true bo‘ladi: SSR va birinchi render bir xil bo‘lishi uchun */
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

/** Joriy foydalanuvchi — GET /users/me */
export function useMe() {
  const mounted = useMounted();
  return useQuery({
    queryKey: ME_KEY,
    queryFn: () => api.get('/users/me').then((r) => r.data),
    enabled: mounted && hasSession()
  });
}

function useSessionSuccess() {
  const qc = useQueryClient();
  return (data) => {
    tokens.save(data.tokens);
    qc.setQueryData(ME_KEY, data.user);
  };
}

/** POST /auth/login { phone, password } */
export function useLogin() {
  const onSession = useSessionSuccess();
  return useMutation({
    mutationFn: (body) => api.post('/auth/login', body).then((r) => r.data),
    onSuccess: onSession
  });
}

/** POST /auth/register { full_name, phone, email?, password } */
export function useRegister() {
  const onSession = useSessionSuccess();
  return useMutation({
    mutationFn: (body) => api.post('/auth/register', body).then((r) => r.data),
    onSuccess: onSession
  });
}

/** POST /auth/logout — server xato bersa ham lokal sessiya tozalanadi */
export function useLogout() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => api.post('/auth/logout').catch(() => null),
    onSettled: () => {
      tokens.clear();
      qc.clear();
    }
  });
}

/** POST /auth/password/forgot { phone } → { expires_in, resend_in, debug_code? } */
export function useForgotPassword() {
  return useMutation({
    mutationFn: (body) => api.post('/auth/password/forgot', body).then((r) => r.data)
  });
}

/** POST /auth/password/reset { phone, code, new_password } → 204 */
export function useResetPassword() {
  return useMutation({
    mutationFn: (body) => api.post('/auth/password/reset', body).then((r) => r.data)
  });
}

/** POST /auth/phone/send-code → { expires_in, resend_in } */
export function useSendPhoneCode() {
  return useMutation({
    mutationFn: () => api.post('/auth/phone/send-code').then((r) => r.data)
  });
}

/** POST /auth/phone/verify { code } → User */
export function useVerifyPhone() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body) => api.post('/auth/phone/verify', body).then((r) => r.data),
    onSuccess: (user) => qc.setQueryData(ME_KEY, user)
  });
}

/** "Qayta yuborish" tugmasi uchun teskari sanoq (soniya) */
export function useCountdown() {
  const [left, setLeft] = useState(0);
  useEffect(() => {
    if (left <= 0) return undefined;
    const id = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [left]);
  return [left, setLeft];
}

/** Ism-familiyadan bosh harflar: "Aziz Karimov" → "AK" */
export const initialsOf = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0] || '')
    .join('')
    .toUpperCase();
