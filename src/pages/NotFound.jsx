import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Seo from '../seo/Seo.jsx';
import Icon from '../components/Icon.jsx';
import { StarTrails } from '../components/Brand.jsx';

export default function NotFound() {
  const { t } = useTranslation();
  return (
    <>
      <Seo title={t('notFound.title')} path="/404" noindex />
      <main className="notfound">
        <StarTrails />
        <span className="notfound__code" aria-hidden="true">404</span>
        <h1 className="title" style={{ fontSize: 'clamp(28px, 3vw, 40px)' }}>{t('notFound.heading')}</h1>
        <p className="lead" style={{ maxWidth: 460 }}>
          {t('notFound.text')}
        </p>
        <Link to="/" className="btn btn--lg btn--accent">
          {t('common.home')} <Icon name="arrowRight" size={18} strokeWidth={1.8} />
        </Link>
      </main>
    </>
  );
}
