import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Trans, useTranslation } from 'react-i18next';
import Icon from './Icon.jsx';
import { FormAlert, PasswordField, PhoneField, TextField, rules } from './AuthLayout.jsx';
import { useCountdown, useForgotPassword, useLogin, useResetPassword } from '../lib/auth.js';
import { formatPhone, toE164 } from '../lib/api.js';
import { applyApiError } from '../lib/apiError.js';

/**
 * SMS kod orqali parolni yangilash:
 * POST /auth/password/forgot → POST /auth/password/reset → POST /auth/login (yangi tokenlar).
 *
 * fixedPhone — profil sahifasida foydalanuvchi raqami ("+998901234567"); bo‘lmasa raqam so‘raladi.
 * onSuccess — yangi parol bilan kirilgandan keyin chaqiriladi.
 */
export default function PasswordReset({ fixedPhone, onSuccess, idPrefix = 'pr', compact = false }) {
  const { t } = useTranslation();
  const forgot = useForgotPassword();
  const reset = useResetPassword();
  const login = useLogin();
  const [resendLeft, setResendLeft] = useCountdown();
  const [phone, setPhone] = useState(null); // E.164, kod yuborilgandan keyin
  const [debugCode, setDebugCode] = useState(null);
  const [formError, setFormError] = useState(null);
  const [needRelogin, setNeedRelogin] = useState(false);

  const phoneForm = useForm({ mode: 'onTouched', defaultValues: { phone: '' } });
  const codeForm = useForm({ mode: 'onTouched', defaultValues: { code: '', newPassword: '', confirmPassword: '' } });

  const requestCode = (target, setError) => {
    setFormError(null);
    forgot.mutate(
      { phone: target },
      {
        onSuccess: (data) => {
          setPhone(target);
          setDebugCode(data?.debug_code || null);
          setResendLeft(data?.resend_in ?? 60);
        },
        onError: (err) => setFormError(applyApiError(err, setError || (() => {}), { fields: { phone: 'phone' } }))
      }
    );
  };

  const onPhone = phoneForm.handleSubmit((v) => requestCode(toE164(v.phone), phoneForm.setError));

  const onReset = codeForm.handleSubmit((v) => {
    setFormError(null);
    reset.mutate(
      { phone, code: v.code.trim(), new_password: v.newPassword },
      {
        onSuccess: () => {
          codeForm.reset();
          // Reset barcha sessiyalarni bekor qiladi — yangi parol bilan darhol qayta kiramiz
          login.mutate(
            { phone, password: v.newPassword },
            { onSuccess: () => onSuccess?.(), onError: () => setNeedRelogin(true) }
          );
        },
        onError: (err) =>
          setFormError(
            applyApiError(err, codeForm.setError, { fields: { code: 'code', new_password: 'newPassword', phone: 'phone' } })
          )
      }
    );
  });

  if (needRelogin) return <FormAlert tone="success" message="auth.forgot.done" />;

  // 1-qadam: kod so‘rash
  if (!phone) {
    if (fixedPhone) {
      return (
        <div className="stack" style={{ gap: 14 }}>
          <FormAlert message={formError} />
          <div className="acc-actions" style={{ justifyContent: 'flex-start' }}>
            <button
              type="button"
              className="btn btn--ink"
              disabled={forgot.isPending}
              aria-busy={forgot.isPending}
              onClick={() => requestCode(fixedPhone)}
            >
              <Icon name="phone" size={16} strokeWidth={1.8} />
              {forgot.isPending ? t('auth.forgot.sending') : t('profile.password.send')}
            </button>
          </div>
        </div>
      );
    }
    const { errors } = phoneForm.formState;
    return (
      <form className="stack" style={{ gap: 20 }} onSubmit={onPhone} noValidate>
        <FormAlert message={formError} />
        <PhoneField id={`${idPrefix}-tel`} error={errors.phone} {...phoneForm.register('phone', rules.phone)} />
        <button type="submit" className="btn btn--lg btn--accent btn--block" disabled={forgot.isPending} aria-busy={forgot.isPending}>
          {forgot.isPending ? t('auth.forgot.sending') : t('auth.forgot.sendCode')}
          {!forgot.isPending && <Icon name="arrowRight" size={18} strokeWidth={1.8} />}
        </button>
      </form>
    );
  }

  // 2-qadam: kod + yangi parol
  const { errors } = codeForm.formState;
  const busy = reset.isPending || login.isPending;
  return (
    <form className="stack" style={{ gap: 18 }} onSubmit={onReset} noValidate>
      <p className="fs-15 muted" style={{ margin: 0 }}>
        <Trans i18nKey="auth.forgot.subCode" values={{ phone: formatPhone(phone) }} components={{ strong: <strong /> }} />
      </p>
      {debugCode && <FormAlert tone="info" message={`auth.forgot.debugCode?code=${debugCode}`} />}
      <FormAlert message={formError} />

      <TextField
        id={`${idPrefix}-code`}
        label={t('auth.forgot.code')}
        placeholder={t('auth.forgot.codePlaceholder')}
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={8}
        error={errors.code}
        aside={
          <button
            type="button"
            className="btn-link"
            disabled={resendLeft > 0 || forgot.isPending}
            onClick={() => requestCode(phone)}
          >
            {resendLeft > 0 ? t('auth.forgot.resendIn', { count: resendLeft }) : t('auth.forgot.resend')}
          </button>
        }
        {...codeForm.register('code', rules.code)}
      />
      <div className={compact ? 'two-cols' : 'stack'} style={compact ? undefined : { gap: 18 }}>
        <PasswordField
          id={`${idPrefix}-new`}
          label={t('auth.forgot.newPassword')}
          autoComplete="new-password"
          error={errors.newPassword}
          {...codeForm.register('newPassword', rules.password)}
        />
        <PasswordField
          id={`${idPrefix}-confirm`}
          label={t('auth.forgot.confirmPassword')}
          autoComplete="new-password"
          error={errors.confirmPassword}
          {...codeForm.register('confirmPassword', {
            required: 'validation.required',
            validate: (val, all) => val === all.newPassword || 'validation.passwordMatch'
          })}
        />
      </div>

      <div className="acc-actions">
        {!fixedPhone && (
          <button type="button" className="btn-link" style={{ marginRight: 'auto' }} onClick={() => { setPhone(null); setFormError(null); }}>
            {t('auth.forgot.changePhone')}
          </button>
        )}
        {fixedPhone && (
          <button type="button" className="btn btn--outline" onClick={() => { setPhone(null); setFormError(null); codeForm.reset(); }}>
            {t('common.cancel')}
          </button>
        )}
        <button type="submit" className={`btn ${fixedPhone ? 'btn--ink' : 'btn--lg btn--accent btn--block'}`} disabled={busy} aria-busy={busy}>
          {busy ? t('auth.forgot.submitting') : t('auth.forgot.submit')}
        </button>
      </div>
    </form>
  );
}
