import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Icon from './Icon.jsx';
import { Logo } from './Brand.jsx';
import { NAV_LINKS } from './SiteHeader.jsx';

export default function SiteFooter() {
  const { t } = useTranslation();
  return (
    <footer className="footer">
      <div className="container stack" style={{ gap: 48 }}>
        <div className="footer__cols">
          <div className="footer__brand">
            <Logo />
            <p>{t('footer.about')}</p>
            <div className="socials">
              {/* Haqiqiy havolalarni qo‘ying */}
              <a href="#" aria-label="Telegram" rel="noopener"><Icon name="telegram" size={18} strokeWidth={1.6} /></a>
              <a href="https://www.instagram.com/polaris_guide_school/" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><Icon name="instagram" size={18} strokeWidth={1.6} /></a>
              <a href="#" aria-label="YouTube" rel="noopener"><Icon name="youtube" size={18} strokeWidth={1.6} /></a>
            </div>
          </div>

          <nav className="footer__col" aria-label={t('footer.platform')}>
            <span className="kicker">{t('footer.platform')}</span>
            {NAV_LINKS.slice(1).map((l) => (
              <Link key={l.key} to={l.href}>{t(`nav.${l.key}`)}</Link>
            ))}
          </nav>

          <nav className="footer__col" aria-label={t('footer.students')}>
            <span className="kicker">{t('footer.students')}</span>
            <Link to="/kirish">{t('footer.cabinet')}</Link>
            <Link to="/kabinet/dars">{t('footer.assistant')}</Link>
            <Link to="/gidlar-uchun#ildiz">{t('footer.community')}</Link>
            <a href="#">{t('footer.faq')}</a>
          </nav>

          <address className="footer__col footer__col--wide" style={{ fontStyle: 'normal' }}>
            <span className="kicker">{t('footer.contact')}</span>
            <span>{t('footer.phone')}</span>
            <span>{t('footer.email')}</span>
            <span>{t('footer.address')}</span>
            <a href="https://polaristravel.uz/" target="_blank" rel="noopener noreferrer">Polaris Magic Travel</a>
          </address>
        </div>

        <div className="footer__word" aria-hidden="true">Polaris</div>

        <div className="footer__bottom">
          <span>{t('common.copyright', { year: new Date().getFullYear() })}</span>
          <span>{t('footer.payments')}</span>
        </div>
      </div>
    </footer>
  );
}
