import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import Seo from '../seo/Seo.jsx';
import Icon from '../components/Icon.jsx';
import AuthLayout, { FormAlert, PhoneField, PasswordField, rules } from '../components/AuthLayout.jsx';
import { safeNext } from '../components/AuthGuard.jsx';
import { useLogin } from '../lib/auth.js';
import { toE164 } from '../lib/api.js';
import { applyApiError } from '../lib/apiError.js';

export default function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const login = useLogin();
  const [formError, setFormError] = useState(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors }
  } = useForm({ mode: 'onTouched', defaultValues: { phone: '', password: '' } });

  const onSubmit = handleSubmit((values) => {
    setFormError(null);
    login.mutate(
      { phone: toE164(values.phone), password: values.password },
      {
        onSuccess: () => navigate(safeNext(params.get('next')), { replace: true }),
        onError: (err) =>
          setFormError(applyApiError(err, setError, { context: 'login', fields: { phone: 'phone', password: 'password' } }))
      }
    );
  });

  return (
    <>
      <Seo title={t('auth.login.seoTitle')} path="/kirish" description={t('auth.login.seoDescription')} />
      <AuthLayout
        eyebrow={t('auth.login.eyebrow')}
        title={t('auth.login.title')}
        emphasis={t('auth.login.emphasis')}
        text={t('auth.login.text')}
        perks={t('auth.login.perks', { returnObjects: true })}
      >
        <form className="auth-form auth-form--narrow" aria-labelledby="kirish-title" onSubmit={onSubmit} noValidate>
          <div className="auth-form__head">
            <h1 id="kirish-title" className="auth-form__title">{t('auth.login.heading')}</h1>
            <p className="auth-form__sub">{t('auth.login.sub')}</p>
          </div>

          <FormAlert message={formError} />

          <PhoneField error={errors.phone} {...register('phone', rules.phone)} />
          <PasswordField
            placeholder={t('auth.login.passwordPlaceholder')}
            autoComplete="current-password"
            error={errors.password}
            aside={<Link to="/parolni-tiklash" className="link fs-14">{t('auth.login.forgot')}</Link>}
            {...register('password', { required: 'validation.required' })}
          />

          <button type="submit" className="btn btn--lg btn--accent btn--block" disabled={login.isPending} aria-busy={login.isPending}>
            {login.isPending ? t('auth.login.submitting') : t('auth.login.submit')}
            {!login.isPending && <Icon name="arrowRight" size={18} strokeWidth={1.8} />}
          </button>

          <div className="divider"><span>{t('auth.login.noAccount')}</span></div>

          <Link to="/royxat" className="btn btn--lg btn--outline-ink btn--block" style={{ height: 56 }}>
            {t('auth.login.toRegister')}
          </Link>
        </form>
      </AuthLayout>
    </>
  );
}
