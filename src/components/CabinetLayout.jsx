import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Icon from './Icon.jsx';
import LangSwitcher from './LangSwitcher.jsx';
import { Logo } from './Brand.jsx';
import { initialsOf, useLogout, useMe } from '../lib/auth.js';

const ITEMS = [
  { to: '/kabinet', icon: 'book', key: 'courses', match: true },
  { to: '/kabinet/natijalar', icon: 'chart', key: 'results' },
  { to: '/kabinet/topshiriqlar', icon: 'clipboard', key: 'tasks', badge: 1 },
  { to: '/kabinet/jadval', icon: 'calendar', key: 'schedule' },
  { to: '/kabinet/ai-yordamchi', icon: 'sparkle', key: 'assistant' },
  { to: '/kabinet/tolovlar', icon: 'card', key: 'payments' },
  { to: '/kabinet/profil', icon: 'user', key: 'profile' }
];

/** Chiqish: POST /auth/logout, tokenlar va kesh tozalanadi */
export function useSignOut() {
  const logout = useLogout();
  const navigate = useNavigate();
  return {
    pending: logout.isPending,
    signOut: () => logout.mutate(undefined, { onSettled: () => navigate('/kirish', { replace: true }) })
  };
}

export default function CabinetLayout({ children, gap = 28 }) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const { data: me } = useMe();
  const { signOut, pending } = useSignOut();
  // Kurs va dars sahifalarida ham "Mening kurslarim" faol turadi, profil sahifasida esa yo‘q
  const coursesActive = pathname === '/kabinet' || pathname.startsWith('/kabinet/kurs') || pathname.startsWith('/kabinet/dars');
  const name = me?.full_name || '';

  return (
    <div className="cab">
      <aside className="side" aria-label={t('cabinet.menu')}>
        <Logo size="sm" />

        <nav aria-label={t('cabinet.sections')}>
          <ul className="side__nav">
            {ITEMS.map((it) => (
              <li key={it.key}>
                {it.match ? (
                  <Link to={it.to} className={`side__link ${coursesActive ? 'active' : ''}`} aria-current={coursesActive ? 'page' : undefined}>
                    <Icon name={it.icon} size={20} strokeWidth={1.6} />
                    {t(`cabinet.nav.${it.key}`)}
                  </Link>
                ) : (
                  <NavLink to={it.to} className={({ isActive }) => `side__link ${isActive ? 'active' : ''}`}>
                    <Icon name={it.icon} size={20} strokeWidth={1.6} />
                    {t(`cabinet.nav.${it.key}`)}
                    {it.badge && <span className="side__badge" aria-label={t('cabinet.newBadge', { count: it.badge })}>{it.badge}</span>}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <LangSwitcher className="side__lang" />

        <div className="side__foot">
          <NavLink
            to="/kabinet/profil"
            className={({ isActive }) => `side__me ${isActive ? 'active' : ''}`}
            aria-label={t('cabinet.profileOf', { name: name || t('cabinet.nav.profile') })}
          >
            <span className="avatar" aria-hidden="true">{initialsOf(name) || <Icon name="user" size={18} />}</span>
            <span className="side__user">
              <span className="side__user-name">{name || <span className="skeleton" style={{ width: 120, height: 14 }} />}</span>
              <span className="side__user-role">{me ? t(`cabinet.roles.${me.role}`, { defaultValue: me.role }) : ' '}</span>
            </span>
          </NavLink>
          <button type="button" className="side__logout" aria-label={t('common.logoutShort')} title={t('common.logoutShort')} onClick={signOut} disabled={pending}>
            <Icon name="logout" size={20} strokeWidth={1.6} />
          </button>
        </div>
      </aside>

      <main className="cab__main" style={{ gap }}>{children}</main>
    </div>
  );
}

// Kabinet ichki sahifalari sarlavhasi
export function PageTop({ title, text, children }) {
  return (
    <div className="topbar">
      <div className="topbar__greet">
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
      {children && <div className="topbar__tools">{children}</div>}
    </div>
  );
}

export function Bar({ value, accent, dark, className = '', label }) {
  const aria = label
    ? { role: 'progressbar', 'aria-label': label, 'aria-valuenow': value, 'aria-valuemin': 0, 'aria-valuemax': 100 }
    : { 'aria-hidden': true };
  return (
    <div className={`bar ${accent ? 'bar--accent' : ''} ${dark ? 'bar--dark' : ''} ${className}`} {...aria}>
      <span style={{ width: `${value}%` }} />
    </div>
  );
}
