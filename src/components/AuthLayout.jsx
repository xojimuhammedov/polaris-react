import { forwardRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Icon from './Icon.jsx';
import LangSwitcher from './LangSwitcher.jsx';
import { Logo, StarMark, StarTrails } from './Brand.jsx';
import { formatPhone } from '../lib/api.js';
import { translateError } from '../lib/apiError.js';

/**
 * Kirish / Ro‘yxat / Parolni tiklash sahifalari uchun umumiy karkas:
 * chapda promo-panel, o‘ngda forma.
 */
export default function AuthLayout({ eyebrow, title, emphasis, text, perks, note, back, children }) {
  const { t } = useTranslation();
  const backLink = back || { to: '/', label: t('common.home') };
  return (
    <div className="auth">
      <aside className="auth__aside">
        <StarTrails variant="panel" className="auth__trails" />
        <svg className="auth__star twinkle" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 1.5c.7 5.6 4.9 9.8 10.5 10.5-5.6.7-9.8 4.9-10.5 10.5-.7-5.6-4.9-9.8-10.5-10.5C7.1 11.3 11.3 7.1 12 1.5z" />
        </svg>

        <Logo />

        <div className="auth__intro">
          <span className="eyebrow">{eyebrow}</span>
          <p className="auth__title">
            {title} <em>{emphasis}</em>
          </p>
          <p className="lead">{text}</p>
        </div>

        <div className="auth__perks-wrap">
          <ul className="perks">
            {perks.map((p) => (
              <li className="perk" key={p.title}>
                <span className="circle circle--ring" aria-hidden="true">
                  <Icon name={p.icon} size={p.icon === 'play' ? 16 : 18} strokeWidth={1.6} style={p.icon === 'play' ? { marginLeft: 2 } : undefined} />
                </span>
                <span className="perk__body">
                  <span className="perk__title">{p.title}</span>
                  <span className="perk__desc">{p.desc}</span>
                </span>
              </li>
            ))}
          </ul>
          {note && <p className="auth__note">{note}</p>}
        </div>
      </aside>

      <main className="auth__main">
        <div className="auth__top">
          <Link to="/" className="auth__logo-sm" aria-label={`Polaris Guides School — ${t('common.home')}`}>
            <StarMark size={26} double={false} />
            <span className="sc">Polaris</span>
          </Link>
          <LangSwitcher className="auth__lang" />
          <Link to={backLink.to} className="btn btn--outline auth__back">
            <Icon name="arrowLeft" size={16} strokeWidth={1.8} />
            {backLink.label}
          </Link>
        </div>

        <div className="auth__center">{children}</div>

        <p className="auth__copy">{t('common.copyright', { year: 2026 })}</p>
      </main>
    </div>
  );
}

/** Forma darajasidagi xato (server javobi) */
export function FormAlert({ message, tone = 'error' }) {
  const { t } = useTranslation();
  if (!message) return null;
  return (
    <div className={`form-alert form-alert--${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
      <Icon name={tone === 'error' ? 'close' : 'check'} size={16} strokeWidth={2.2} />
      <span>{translateError(t, message)}</span>
    </div>
  );
}

/** Maydon ostidagi xato matni. message — tarjima kaliti ("validation.phone", "errors.min_length?count=8") */
export function FieldError({ id, error }) {
  const { t } = useTranslation();
  if (!error?.message) return null;
  return (
    <span id={id} className="field-error" role="alert">
      {translateError(t, error.message)}
    </span>
  );
}

/**
 * Umumiy matn maydoni. react-hook-form `register()` natijasini to‘g‘ridan-to‘g‘ri qabul qiladi:
 * <TextField label="Ism" error={errors.firstName} {...register('firstName', rules)} />
 */
export const TextField = forwardRef(function TextField(
  { id, label, optional, hint, error, prefix, aside, after, className = '', ...input },
  ref
) {
  const { t } = useTranslation();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div className={`form-group ${className}`}>
      <div className="row-between">
        <label htmlFor={id} className="label">
          {label} {optional && <span className="hint">{t('common.optional')}</span>}
        </label>
        {aside}
      </div>
      <div className={`field ${error ? 'field--error' : ''}`}>
        {prefix && <span className="field__prefix">{prefix}</span>}
        <input
          ref={ref}
          id={id}
          className="field__input"
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={[errorId, hintId].filter(Boolean).join(' ') || undefined}
          {...input}
        />
        {after}
      </div>
      <FieldError id={errorId} error={error} />
      {hint && !error && <span id={hintId} className="hint">{hint}</span>}
    </div>
  );
});

/** +998 prefiksli telefon maydoni; yozish jarayonida "90 123 45 67" ko‘rinishiga keltiriladi */
export const PhoneField = forwardRef(function PhoneField({ id = 'tel', label, onChange, ...rest }, ref) {
  const { t } = useTranslation();
  const handleChange = (e) => {
    e.target.value = formatPhone(e.target.value);
    onChange?.(e);
  };
  return (
    <TextField
      ref={ref}
      id={id}
      label={label || t('common.phone')}
      prefix="+998"
      type="tel"
      inputMode="tel"
      autoComplete="tel-national"
      placeholder={t('auth.phonePlaceholder')}
      onChange={handleChange}
      {...rest}
    />
  );
});

export const PasswordField = forwardRef(function PasswordField({ id = 'parol', label, ...rest }, ref) {
  const { t } = useTranslation();
  const [shown, setShown] = useState(false);
  return (
    <TextField
      ref={ref}
      id={id}
      label={label || t('common.password')}
      type={shown ? 'text' : 'password'}
      after={
        <button
          type="button"
          className="icon-btn"
          aria-label={shown ? t('common.hidePassword') : t('common.showPassword')}
          aria-pressed={shown}
          onClick={() => setShown(!shown)}
        >
          <Icon name={shown ? 'eyeOff' : 'eye'} size={20} strokeWidth={1.6} />
        </button>
      }
      {...rest}
    />
  );
});

/** Umumiy validatsiya qoidalari (xabarlar — tarjima kalitlari) */
export const rules = {
  phone: {
    required: 'validation.phone',
    validate: (v) => String(v || '').replace(/\D/g, '').length === 9 || 'validation.phone'
  },
  password: {
    required: 'validation.required',
    minLength: { value: 8, message: 'validation.passwordMin' },
    maxLength: { value: 128, message: 'validation.passwordMax' }
  },
  code: {
    required: 'validation.code',
    pattern: { value: /^\d{4,8}$/, message: 'validation.code' }
  },
  email: {
    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'validation.email' }
  }
};
