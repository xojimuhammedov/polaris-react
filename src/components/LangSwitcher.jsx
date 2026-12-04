import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Icon from './Icon.jsx';
import { LANGS, setLanguage } from '../i18n/index.js';

/**
 * Til tanlash.
 * variant="buttons" — UZ · RU · EN tugmalari (kirish sahifalari, kabinet menyusi)
 * variant="menu"    — ixcham ochiladigan ro‘yxat (sayt navbar'i, joy tejash uchun)
 */
export default function LangSwitcher({ className = '', variant = 'buttons' }) {
  const { t, i18n } = useTranslation();
  if (variant === 'menu') return <LangMenu className={className} />;
  return (
    <div className={`lang-switch ${className}`} role="group" aria-label={t('lang.label')}>
      {LANGS.map((lng) => (
        <button
          key={lng}
          type="button"
          lang={lng}
          className="lang-switch__btn"
          aria-pressed={i18n.language === lng}
          aria-label={t(`lang.${lng}`)}
          title={t(`lang.${lng}`)}
          onClick={() => setLanguage(lng)}
        >
          {t(`lang.short.${lng}`)}
        </button>
      ))}
    </div>
  );
}

function LangMenu({ className }) {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = LANGS.includes(i18n.language) ? i18n.language : LANGS[0];

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        ref.current?.querySelector('.lang-menu__btn')?.focus();
      }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const choose = (lng) => {
    setLanguage(lng);
    setOpen(false);
  };

  return (
    <div ref={ref} className={`lang-menu ${className}`}>
      <button
        type="button"
        className="lang-menu__btn"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="lang-menu-list"
        aria-label={`${t('lang.label')}: ${t(`lang.${current}`)}`}
        onClick={() => setOpen((v) => !v)}
      >
        <Icon name="globe" size={17} strokeWidth={1.6} />
        <span>{t(`lang.short.${current}`)}</span>
        <Icon name="chevronDown" size={14} strokeWidth={2} className="lang-menu__chev" />
      </button>
      {open && (
        <ul id="lang-menu-list" className="lang-menu__list" aria-label={t('lang.label')}>
          {LANGS.map((lng) => (
            <li key={lng}>
              <button
                type="button"
                lang={lng}
                className="lang-menu__item"
                aria-current={lng === current ? 'true' : undefined}
                onClick={() => choose(lng)}
              >
                <span className="lang-menu__code">{t(`lang.short.${lng}`)}</span>
                {t(`lang.${lng}`)}
                {lng === current && <Icon name="check" size={15} strokeWidth={2.2} />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
