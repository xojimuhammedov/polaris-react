import { useTranslation } from 'react-i18next';
import Seo from '../seo/Seo.jsx';
import { courseSchema } from '../seo/schema.js';
import Icon from '../components/Icon.jsx';
import PageShell from '../components/PageShell.jsx';
import CountUp from '../components/CountUp.jsx';

export default function GuideCourse() {
  const { t } = useTranslation();
  const modules = t('program.modules', { returnObjects: true });
  const facts = t('program.facts', { returnObjects: true });
  const method = t('program.method', { returnObjects: true });
  const theory = modules.filter((m) => !m.city);
  const cities = modules.filter((m) => m.city);

  return (
    <>
      <Seo path="/gidlik-kursi" title={t('program.seoTitle')} description={t('program.seoDescription')} jsonLd={courseSchema()} />
      <PageShell eyebrow={t('program.eyebrow')} title={t('program.title')} lead={t('program.text')}>
        <section className="section section--tight" aria-label={t('program.factsLabel')}>
          <div className="container">
            <ul className="course-facts">
              {facts.map((f) => (
                <li key={f.label}>
                  <CountUp value={f.value} className="course-facts__value" />
                  <span>{f.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section section--tight" aria-labelledby="modules-title">
          <div className="container stack" style={{ gap: 28 }}>
            <div className="section-head">
              <div className="section-head__main" style={{ gap: 12 }}>
                <span className="kicker">{t('program.modulesKicker')}</span>
                <h2 id="modules-title" className="title t-32">{t('program.modulesTitle')}</h2>
              </div>
            </div>

            <ol className="module-grid">
              {theory.map((m, i) => (
                <li key={m.title} className="module-card">
                  <span className="module-card__n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="module-card__tag">{t('program.theoryTag')}</span>
                  <h3 className="module-card__title">{m.title}</h3>
                </li>
              ))}
            </ol>

            <ol className="city-grid" start={theory.length + 1}>
              {cities.map((m, i) => (
                <li key={m.title} className="city-card">
                  <span className="city-card__top">
                    <span className="city-card__n">{String(theory.length + i + 1).padStart(2, '0')}</span>
                    <Icon name="mapPin" size={20} strokeWidth={1.6} />
                  </span>
                  <span className="city-card__tag">{t('program.cityTag')}</span>
                  <h3 className="city-card__title">{m.title}</h3>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section section--sand" aria-labelledby="method-title">
          <div className="container stack" style={{ gap: 36 }}>
            <div className="section-head">
              <div className="section-head__main" style={{ gap: 12 }}>
                <span className="kicker">{t('program.methodKicker')}</span>
                <h2 id="method-title" className="title t-32">{t('program.methodTitle')}</h2>
              </div>
            </div>
            <ol className="steps">
              {method.map((s, i) => (
                <li key={s.title} className="steps__item">
                  <span className="steps__icon" aria-hidden="true"><Icon name={s.icon} size={22} strokeWidth={1.6} /></span>
                  <span className="steps__n">0{i + 1}</span>
                  <h3 className="steps__title">{s.title}</h3>
                  <p className="steps__text">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </PageShell>
    </>
  );
}
