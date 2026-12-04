import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Icon from './Icon.jsx';
import LangSwitcher from './LangSwitcher.jsx';
import { hasSession } from '../lib/api.js';
import { useMounted } from '../lib/auth.js';
import { Logo } from './Brand.jsx';

export const NAV_LINKS = [
  { href: '/', key: 'home' },
  { href: '/biz-haqimizda', key: 'about' },
  { href: '/gidlik-kursi', key: 'course' },
  { href: '/gidlar-uchun', key: 'guides' },
  { href: '/#bepul-dars', key: 'library' },
  { href: '/#natijalar', key: 'alumni' }
];

export default function SiteHeader() {
  const { t } = useTranslation();
  const mounted = useMounted();
  const cabinetHref = mounted && hasSession() ? '/kabinet' : '/kirish';
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="nav-wrap">
      <nav className="nav" aria-label={t('common.mainMenu')}>
        <Logo />

        <ul className="nav__links">
          {NAV_LINKS.map((l) => (
            <li key={l.key}>
              <Link to={l.href} className="nav__link" aria-current={l.href === location.pathname ? 'page' : undefined}>
                {t(`nav.${l.key}`)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="nav__actions">
          <LangSwitcher variant="menu" />
          <Link to={cabinetHref} className="nav__cabinet" aria-label={t('common.cabinet')}>
            <Icon name="user" size={18} />
            <span className="nav__cabinet-label">{t('common.cabinet')}</span>
          </Link>
          <button
            type="button"
            className="nav__menu-btn"
            aria-label={open ? t('common.menuClose') : t('common.menuOpen')}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} size={20} />
          </button>
        </div>

        {open && (
          <div id="mobile-menu" className="mobile-menu">
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.key}>
                  <Link to={l.href}>{t(`nav.${l.key}`)}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </div>
  );
}
