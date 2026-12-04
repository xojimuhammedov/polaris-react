import { useTranslation } from 'react-i18next';
import Seo from '../seo/Seo.jsx';
import Icon from '../components/Icon.jsx';
import PageShell from '../components/PageShell.jsx';

export default function Guides() {
  const { t } = useTranslation();
  const regional = t('guides.regional', { returnObjects: true });
  const communityItems = t('guides.communityItems', { returnObjects: true });

  return (
    <>
      <Seo path="/gidlar-uchun" title={t('guides.seoTitle')} description={t('guides.seoDescription')} />
      <PageShell eyebrow={t('guides.eyebrow')} title={t('guides.title')} lead={t('guides.regionalIntro')}>
        <section className="section" aria-label={t('guides.regionalLabel')}>
          <div className="container stack" style={{ gap: 20 }}>
            <p className="kicker" style={{ margin: 0 }}>{t('guides.regionalMeta')}</p>
            <div className="grid-2">
              {regional.map((r) => (
                <article key={r.title} className="card">
                  <div className="row-between" style={{ alignItems: 'center' }}>
                    <span className="circle circle--ink" aria-hidden="true"><Icon name="mapPin" size={18} strokeWidth={1.6} /></span>
                    <span className="status status--soon">{t('guides.soon')}</span>
                  </div>
                  <h2 className="title t-22">{r.title}</h2>
                  <p>{r.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="ildiz" className="section section--sand" aria-labelledby="ildiz-title">
          <div className="container">
            <div className="community">
              <div className="stack" style={{ gap: 14 }}>
                <span className="kicker kicker--gold">{t('guides.communityKicker')}</span>
                <h2 id="ildiz-title" className="community__name">«Ildiz»</h2>
                <p className="lead lead--dark">{t('guides.communityText')}</p>
              </div>
              <ul className="community__list">
                {communityItems.map((i) => <li key={i}><Icon name="star" size={12} />{i}</li>)}
              </ul>
            </div>
          </div>
        </section>
      </PageShell>
    </>
  );
}
