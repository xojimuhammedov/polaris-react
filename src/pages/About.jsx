import { useTranslation } from 'react-i18next';
import Seo from '../seo/Seo.jsx';
import { organizationSchema, aboutPageSchema } from '../seo/schema.js';
import Icon from '../components/Icon.jsx';
import PageShell from '../components/PageShell.jsx';
import Timeline from '../components/Timeline.jsx';

const BASE = import.meta.env.BASE_URL;
const PHOTO = 'images/founder.jpg';
const LINKS = [
  { label: 'Instagram', href: 'https://www.instagram.com/polaris_guide_school/' },
  { label: 'Polaris Magic Travel', href: 'https://polaristravel.uz/' }
];

export default function About() {
  const { t } = useTranslation();
  const founder = t('about.founder', { returnObjects: true });
  const timeline = t('about.timeline', { returnObjects: true });

  return (
    <>
      <Seo
        path="/biz-haqimizda"
        title={t('about.seoTitle')}
        description={t('about.seoDescription')}
        jsonLd={[organizationSchema(), aboutPageSchema()]}
      />
      <PageShell eyebrow={t('about.eyebrow')} title={t('about.title')} lead={t('about.intro')}>
        <section className="section section--tight" aria-labelledby="founder-title">
          <div className="container">
            <article className="founder">
              <figure className="founder__photo">
                <img
                  src={`${BASE}${PHOTO}`}
                  alt={t('about.photoAlt', { name: founder.name })}
                  width="530"
                  height="410"
                  decoding="async"
                />
              </figure>
              <div className="founder__info">
                <div className="stack" style={{ gap: 8 }}>
                  <span className="kicker">{t('about.founderKicker')}</span>
                  <h2 id="founder-title" className="founder__name">{founder.name}</h2>
                  <p className="founder__role">{founder.role}</p>
                  <p className="founder__tag">{founder.tagline}</p>
                </div>
                {founder.bio.map((p) => <p key={p.slice(0, 20)} className="founder__bio">{p}</p>)}
                <ul className="founder-stats">
                  {founder.stats.map((s) => (
                    <li key={s.label}><strong>{s.value}</strong><span>{s.label}</span></li>
                  ))}
                </ul>
                <div className="founder__links">
                  {LINKS.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link-underline">
                      {l.label} <Icon name="arrowUpRight" size={15} strokeWidth={1.8} />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="section section--sand" aria-labelledby="tajriba-title">
          <div className="container stack" style={{ gap: 48 }}>
            <div className="tl-head">
              <span className="kicker">{t('about.timelineKicker')}</span>
              <h2 id="tajriba-title" className="title t-32">{t('about.timelineTitle')}</h2>
              <p className="lead" style={{ margin: 0 }}>{t('about.timelineLead')}</p>
            </div>
            <Timeline items={timeline} />
          </div>
        </section>

        <section className="section section--tight" aria-label={t('about.appealLabel')}>
          <div className="container">
            <figure className="appeal">
              <Icon name="quote" size={36} className="appeal__mark" />
              <blockquote>{t('about.appeal')}</blockquote>
              <figcaption>
                <img src={`${BASE}${PHOTO}`} alt="" width="48" height="48" className="appeal__avatar" />
                <span>
                  <strong>{founder.name}</strong>
                  <span>{founder.role}</span>
                </span>
              </figcaption>
            </figure>
          </div>
        </section>
      </PageShell>
    </>
  );
}
