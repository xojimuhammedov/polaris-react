import { Link, NavLink, useLocation } from 'react-router-dom';
import Icon from './Icon.jsx';
import { Logo } from './Brand.jsx';
import { USER } from '../data/course.js';

const ITEMS = [
  { to: '/kabinet', icon: 'book', label: 'Mening kurslarim', match: true },
  { to: '/kabinet/natijalar', icon: 'chart', label: 'Natijalarim' },
  { to: '/kabinet/topshiriqlar', icon: 'clipboard', label: 'Topshiriqlar', badge: 1 },
  { to: '/kabinet/jadval', icon: 'calendar', label: 'Jadval' },
  { to: '/kabinet/ai-yordamchi', icon: 'sparkle', label: 'AI yordamchi' },
  { to: '/kabinet/tolovlar', icon: 'card', label: 'To‘lovlar' },
  { to: '/kabinet/profil', icon: 'user', label: 'Profil' }
];

export default function CabinetLayout({ children, gap = 28 }) {
  const { pathname } = useLocation();
  // Kurs va dars sahifalarida ham "Mening kurslarim" faol turadi, profil sahifasida esa yo‘q
  const coursesActive = pathname === '/kabinet' || pathname.startsWith('/kabinet/kurs') || pathname.startsWith('/kabinet/dars');
  return (
    <div className="cab">
      <aside className="side" aria-label="Kabinet menyusi">
        <Logo size="sm" />

        <nav aria-label="Kabinet bo‘limlari">
          <ul className="side__nav">
            {ITEMS.map((it) => (
              <li key={it.label}>
                {it.match ? (
                  <Link to={it.to} className={`side__link ${coursesActive ? 'active' : ''}`} aria-current={coursesActive ? 'page' : undefined}>
                    <Icon name={it.icon} size={20} strokeWidth={1.6} />
                    {it.label}
                  </Link>
                ) : (
                  <NavLink to={it.to} className={({ isActive }) => `side__link ${isActive ? 'active' : ''}`}>
                    <Icon name={it.icon} size={20} strokeWidth={1.6} />
                    {it.label}
                    {it.badge && <span className="side__badge" aria-label={`${it.badge} ta yangi`}>{it.badge}</span>}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="side__foot">
          <NavLink to="/kabinet/profil" className={({ isActive }) => `side__me ${isActive ? 'active' : ''}`} aria-label={`${USER.name} — profil`}>
            <span className="avatar" aria-hidden="true">{USER.initials}</span>
            <span className="side__user">
              <span className="side__user-name">{USER.name}</span>
              <span className="side__user-role">{USER.role}</span>
            </span>
          </NavLink>
          <Link to="/kirish" className="side__logout" aria-label="Chiqish">
            <Icon name="logout" size={20} strokeWidth={1.6} />
          </Link>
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
