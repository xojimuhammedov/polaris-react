import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Trans, useTranslation } from 'react-i18next';
import Seo from '../seo/Seo.jsx';
import Icon from '../components/Icon.jsx';
import AuthLayout, { FieldError, FormAlert, PhoneField, PasswordField, TextField, rules } from '../components/AuthLayout.jsx';
import { useRegister } from '../lib/auth.js';
import { toE164 } from '../lib/api.js';
import { applyApiError } from '../lib/apiError.js';

// Server maydonlari → forma maydonlari
const FIELDS = { full_name: 'firstName', phone: 'phone', email: 'email', password: 'password' };

export default function Register() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const signUp = useRegister();
  const [formError, setFormError] = useState(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors }
  } = useForm({
    mode: 'onTouched',
    defaultValues: { firstName: '', lastName: '', phone: '', email: '', password: '', terms: false }
  });

  const onSubmit = handleSubmit((v) => {
    setFormError(null);
    const body = {
      full_name: `${v.firstName.trim()} ${v.lastName.trim()}`.trim(),
      phone: toE164(v.phone),
      password: v.password
    };
    if (v.email.trim()) body.email = v.email.trim();

    signUp.mutate(body, {
      onSuccess: () => navigate('/kabinet', { replace: true }),
      onError: (err) => setFormError(applyApiError(err, setError, { fields: FIELDS }))
    });
  });

  const notBlank = (msg) => ({ validate: (s) => s.trim().length > 0 || msg });
  // Server: full_name 2..100 belgi — ism va familiya birga, shuning uchun har biriga 49 tadan
  const nameMax = { maxLength: { value: 49, message: 'errors.max_length?count=49' } };

  return (
    <>
      <Seo title={t('auth.register.seoTitle')} path="/royxat" description={t('auth.register.seoDescription')} />
      <AuthLayout
        eyebrow={t('auth.register.eyebrow')}
        title={t('auth.register.title')}
        emphasis={t('auth.register.emphasis')}
        text={t('auth.register.text')}
        perks={t('auth.register.perks', { returnObjects: true })}
        note={t('auth.register.note')}
      >
        <form className="auth-form" aria-labelledby="royxat-title" onSubmit={onSubmit} noValidate style={{ gap: 20 }}>
          <div className="auth-form__head">
            <h1 id="royxat-title" className="auth-form__title">{t('auth.register.heading')}</h1>
            <p className="auth-form__sub">{t('auth.register.sub')}</p>
          </div>

          <FormAlert message={formError} />

          <div className="two-cols">
            <TextField
              id="ism"
              label={t('auth.register.firstName')}
              placeholder={t('auth.register.firstNamePlaceholder')}
              autoComplete="given-name"
              error={errors.firstName}
              {...register('firstName', { required: 'validation.firstName', ...notBlank('validation.firstName'), ...nameMax })}
            />
            <TextField
              id="familiya"
              label={t('auth.register.lastName')}
              placeholder={t('auth.register.lastNamePlaceholder')}
              autoComplete="family-name"
              error={errors.lastName}
              {...register('lastName', { required: 'validation.lastName', ...notBlank('validation.lastName'), ...nameMax })}
            />
          </div>

          <PhoneField error={errors.phone} {...register('phone', rules.phone)} />

          <TextField
            id="email"
            label={t('common.email')}
            optional
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={t('auth.register.emailPlaceholder')}
            error={errors.email}
            {...register('email', rules.email)}
          />

          <PasswordField
            placeholder={t('auth.register.passwordPlaceholder')}
            autoComplete="new-password"
            hint={t('auth.register.passwordHint')}
            error={errors.password}
            {...register('password', rules.password)}
          />

          <div className="form-group" style={{ gap: 4 }}>
            <label className={`check check--top ${errors.terms ? 'check--error' : ''}`}>
              <input
                type="checkbox"
                aria-invalid={errors.terms ? 'true' : 'false'}
                aria-describedby={errors.terms ? 'terms-error' : undefined}
                {...register('terms', { required: 'validation.terms' })}
              />
              <span>
                <Trans
                  i18nKey="auth.register.terms"
                  components={{ terms: <a href="#" className="link" />, privacy: <a href="#" className="link" /> }}
                />
              </span>
            </label>
            <FieldError id="terms-error" error={errors.terms} />
          </div>

          <button type="submit" className="btn btn--lg btn--accent btn--block" disabled={signUp.isPending} aria-busy={signUp.isPending}>
            {signUp.isPending ? t('auth.register.submitting') : t('auth.register.submit')}
            {!signUp.isPending && <Icon name="arrowRight" size={18} strokeWidth={1.8} />}
          </button>

          <p className="fs-15 muted" style={{ margin: 0, textAlign: 'center' }}>
            {t('auth.register.haveAccount')}{' '}
            <Link to="/kirish" className="link" style={{ fontWeight: 700 }}>{t('auth.register.toLogin')}</Link>
          </p>
        </form>
      </AuthLayout>
    </>
  );
}
