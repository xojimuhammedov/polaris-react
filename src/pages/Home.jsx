import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';
import Seo from '../seo/Seo.jsx';
import { organizationSchema, websiteSchema, courseSchema } from '../seo/schema.js';
import Icon from '../components/Icon.jsx';
import { StarTrails } from '../components/Brand.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';

export default function Home() {
  const { t } = useTranslation();
  const marquee = t('home.marquee', { returnObjects: true });
  return (
    <>
      <Seo
        path="/"
        description={t('home.seoDescription')}
        jsonLd={[organizationSchema(), websiteSchema(), courseSchema()]}
      />
      <a href="#asosiy" className="skip-link">{t('common.skipToContent')}</a>

      <header className="hero">
        <StarTrails className="hero__trails" />
        <svg className="hero__star twinkle" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 1.5c.7 5.6 4.9 9.8 10.5 10.5-5.6.7-9.8 4.9-10.5 10.5-.7-5.6-4.9-9.8-10.5-10.5C7.1 11.3 11.3 7.1 12 1.5z" />
        </svg>

        <SiteHeader />

        <div className="hero__body">
          <a href="#ariza" className="hero__badge">
            <span className="hero__dot" aria-hidden="true" />
            <span className="hero__badge-text">{t('home.badge')}</span>
            <span className="hero__badge-cta">
              {t('home.badgeCta')} <Icon name="arrowRight" size={14} strokeWidth={1.8} />
            </span>
          </a>

          <h1 className="hero__title">
            {[0, 1, 2].map((i) => (
              <span key={i}><Trans i18nKey={`home.title.${i}`} components={{ em: <em /> }} /></span>
            ))}
          </h1>

          <p className="hero__lead">{t('home.lead')}</p>

          <div className="hero__ctas">
            <Link to="/gidlik-kursi" className="btn btn--lg btn--accent btn-hero">
              <span className="btn-hero__label">{t('home.ctaCourse')}</span>
              <span className="btn-hero__icon" aria-hidden="true"><Icon name="arrowRight" size={18} strokeWidth={1.8} /></span>
            </Link>
            <a href="#bepul-dars" className="btn btn--lg btn--outline">{t('home.ctaFree')}</a>
          </div>
        </div>
      </header>

      <main id="asosiy">
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {marquee.concat(marquee).map((w, i) => (
              <div className="marquee__item" key={i}>
                <span className="marquee__word">{w}</span>
                <Icon name="star" size={14} />
              </div>
            ))}
          </div>
        </div>

        <Features />
        <FreeLesson />
        <Results />
        <Apply />
      </main>

      <SiteFooter />
    </>
  );
}

function Features() {
  const { t } = useTranslation();
  const p = (k) => t(`program.${k}`, { returnObjects: true });
  const method = p('method');
  const modules = p('modules');
  const small = t('home.features.small', { returnObjects: true });
  return (
    <section id="imkoniyatlar" aria-labelledby="imk-title" className="section">
      <div className="container stack" style={{ gap: 56 }}>
        <div className="section-head">
          <div className="section-head__main">
            <span className="eyebrow"><Icon name="star" />{t('home.features.eyebrow')}</span>
            <h2 id="imk-title" className="display-2">{t('program.title')}</h2>
          </div>
          <p className="lead section-head__aside">{t('program.text')}</p>
        </div>

        <div className="features">
          <article className="feat-course">
            <div className="feat-course__head">
              <span className="kicker kicker--gold">{t('home.features.mainProgram')}</span>
              <ul className="feat-course__facts" aria-label={t('home.features.factsLabel')}>
                {p('facts').map((f) => <li key={f.label}><strong>{f.value}</strong><span>{f.label}</span></li>)}
              </ul>
            </div>

            <div className="feat-course__body">
              <div className="stack" style={{ gap: 12 }}>
                <span className="demo-label" style={{ padding: 0 }}>{t('home.features.modules')}</span>
                <ol className="feat-course__modules">
                  {modules.slice(0, 4).map((m, i) => (
                    <li key={m.title}><span className="feat-course__n">0{i + 1}</span>{m.title}</li>
                  ))}
                  <li className="feat-course__cities">
                    <span className="feat-course__n">05–08</span>
                    <span>{t('home.features.cityPractice')} <strong>{p('cities').join(' · ')}</strong></span>
                  </li>
                </ol>
              </div>
              <div className="stack" style={{ gap: 12 }}>
                <span className="demo-label" style={{ padding: 0 }}>{t('home.features.formula')}</span>
                <ol className="flow" aria-label={t('home.features.formulaSteps')}>
                  {method.map((s, i) => (
                    <li key={s.title} className="flow__item" style={{ display: 'contents' }}>
                      <span className={`flow__step ${i === method.length - 1 ? 'flow__step--final' : ''}`}>{s.title}</span>
                      {i < method.length - 1 && <span className="flow__arrow" aria-hidden="true">→</span>}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <Link to="/gidlik-kursi" className="btn btn--accent feat-course__cta">
              {t('home.features.more')} <Icon name="arrowRight" size={16} strokeWidth={1.8} />
            </Link>
          </article>

          <article className="feat-chat card-hover">
            <div className="chat">
              <div className="bubble bubble--me">{t('home.features.chat.question')}</div>
              <div className="bubble bubble--ai">
                <span>{t('home.features.chat.answer')}</span>
                <span className="source-chip"><Icon name="doc" size={13} strokeWidth={1.6} />{t('home.features.chat.source')}</span>
              </div>
              <form className="chat-input" onSubmit={(e) => e.preventDefault()}>
                <label htmlFor="ai-q" className="sr-only">{t('home.features.chat.inputLabel')}</label>
                <input id="ai-q" type="text" placeholder={t('home.features.chat.placeholder')} />
                <button type="submit" className="icon-btn icon-btn--ink" aria-label={t('home.features.chat.send')}>
                  <Icon name="arrowUp" size={18} strokeWidth={1.8} />
                </button>
              </form>
            </div>
            <div className="stack" style={{ gap: 12 }}>
              <span className="kicker kicker-icon"><Icon name="chat" size={15} strokeWidth={1.6} />{t('home.features.chat.kicker')}</span>
              <h3 className="title feat-chat__title">{t('home.features.chat.title')}</h3>
              <p>{t('home.features.chat.text')}</p>
            </div>
          </article>

          {small.map((f) => (
            <SmallFeature key={f.icon} icon={f.icon} title={f.title}>
              {f.text}
              {f.segments && (
                <span className="segments" aria-hidden="true">
                  {Array.from({ length: 8 }, (_, i) => <span key={i} className={i < 3 ? 'on' : ''} />)}
                </span>
              )}
            </SmallFeature>
          ))}
        </div>
      </div>
    </section>
  );
}

function SmallFeature({ icon, title, children }) {
  const [text, extra] = Array.isArray(children) ? children : [children];
  return (
    <article className="feat-small card-hover">
      <span className="circle circle--ink" aria-hidden="true"><Icon name={icon} size={20} strokeWidth={1.6} /></span>
      <h3 className="title">{title}</h3>
      <p>{text}</p>
      {extra}
    </article>
  );
}

function FreeLesson() {
  const { t } = useTranslation();
  const f = (k) => t(`home.free.${k}`);
  return (
    <section id="bepul-dars" aria-labelledby="dars-title" className="section">
      <div className="container free">
        <div className="free__copy">
          <span className="eyebrow"><Icon name="star" />{f('eyebrow')}</span>
          <h2 id="dars-title" className="display-2">{f('title')}</h2>
          <p className="lead">{f('lead')}</p>
          <ol className="outline-list" aria-label={f('outlineLabel')}>
            {t('home.free.outline', { returnObjects: true }).map((item, i) => (
              <li key={item}><span className="outline-list__n">0{i + 1}</span>{item}</li>
            ))}
          </ol>
          <div className="btn-row" style={{ marginTop: 8 }}>
            <Link to="/kabinet/dars" className="btn btn--ink" style={{ height: 54, fontSize: 16 }}>
              <Icon name="play" size={16} />{f('start')}
            </Link>
            <Link to="/royxat" className="btn btn--outline" style={{ height: 54, fontSize: 16, fontWeight: 500 }}>
              {f('all')}
            </Link>
          </div>
        </div>

        <div className="free__media">
          <div className="player-cover ph-dark">
            <div className="player-cover__top">
              <span className="chip-dark">{f('chip')}</span>
              <span className="ph-label"><Icon name="camera" size={16} strokeWidth={1.5} />{f('cover')}</span>
            </div>
            <div className="big-play">
              <span className="big-play__ring pulse" aria-hidden="true" />
              <button type="button" aria-label={f('play')}>
                <Icon name="play" size={30} />
              </button>
            </div>
            <div className="player-cover__info">
              <div className="player-cover__meta">
                <span className="serif" style={{ fontSize: 20, lineHeight: 1.2 }}>{f('lessonName')}</span>
                <span className="fs-13" style={{ color: 'var(--on-dark-2)' }}>{f('lessonMeta')}</span>
              </div>
              <div className="bar bar--thin bar--dark bar--accent" aria-hidden="true"><span style={{ width: '0%' }} /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Results() {
  const { t } = useTranslation();
  const f = (k) => t(`home.results.${k}`);
  return (
    <section id="natijalar" aria-labelledby="nat-title" className="section results">
      <div className="container stack" style={{ gap: 56 }}>
        <div className="section-head">
          <div className="section-head__main">
            <span className="eyebrow"><Icon name="star" />{f('eyebrow')}</span>
            <h2 id="nat-title" className="display-2">{f('title')}</h2>
          </div>
          <a href="#" className="link-underline">
            {f('all')} <Icon name="arrowUpRight" size={16} strokeWidth={1.8} />
          </a>
        </div>

        <div className="results__grid">
          <article className="story card-hover">
            <div className="story__media ph-light">
              <span className="circle" aria-hidden="true"><Icon name="play" size={20} style={{ marginLeft: 3 }} /></span>
              <span className="story__tag">{f('videoStory')}</span>
            </div>
            <div className="story__body">
              <blockquote className="story__quote">{f('quote')}</blockquote>
              <div className="person">
                <span className="person__avatar ph-light" aria-hidden="true" />
                <span className="stack" style={{ gap: 4 }}>
                  <span style={{ fontSize: 16, fontWeight: 600 }}>{f('name')}</span>
                  <span className="fs-14 muted">{f('cityLang')}</span>
                </span>
              </div>
            </div>
          </article>

          <article className="photo-card card-hover" aria-label={f('photoLabel')}>
            <div className="photo-card__ph ph-light">
              <Icon name="camera" size={22} strokeWidth={1.5} />
              <span>{f('photoPh')}</span>
            </div>
            <div className="photo-card__caption">
              <span className="kicker kicker--gold">{f('photoLabel')}</span>
              <span className="serif" style={{ fontSize: 20, lineHeight: 1.3 }}>{f('photoCaption')}</span>
            </div>
          </article>

          <article className="profile card-hover">
            <div className="profile__head">
              <span className="profile__photo ph-dark" aria-hidden="true" />
              <div className="stack" style={{ gap: 6, paddingBottom: 4 }}>
                <span className="kicker kicker--gold">{f('profileKicker')}</span>
                <span className="serif" style={{ fontSize: 24, lineHeight: 1.2 }}>{f('name')}</span>
              </div>
            </div>
            <dl className="dl">
              <div><dt>{f('city')}</dt><dd>{f('cityValue')}</dd></div>
              <div><dt>{f('workLang')}</dt><dd>{f('workLangValue')}</dd></div>
              <div><dt>{f('direction')}</dt><dd>{f('directionValue')}</dd></div>
            </dl>
            <a href="#" className="btn btn--ghost-gold" style={{ marginTop: 'auto' }}>
              {f('viewProfile')} <Icon name="arrowRight" size={16} strokeWidth={1.8} />
            </a>
            <span className="fs-13" style={{ color: 'var(--on-dark-2)', textAlign: 'center' }}>
              {f('consentNote')}
            </span>
          </article>
        </div>
      </div>
    </section>
  );
}

function Apply() {
  const { t } = useTranslation();
  const f = (k, o) => t(`home.apply.${k}`, o);
  const [choice, setChoice] = useState('kurs');
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    // TODO: arizani backend / Telegram botga yuborish
    setSent(true);
  };

  return (
    <section id="ariza" aria-labelledby="ariza-title" className="section apply">
      <StarTrails variant="cta" className="apply__trails" />
      <div className="container apply__inner">
        <div className="apply__copy">
          <span className="eyebrow"><Icon name="star" />{f('eyebrow')}</span>
          <h2 id="ariza-title" className="display-2">{f('title')}</h2>
          <p className="lead">{f('lead')}</p>
          <dl className="dl dl--lg dl--light" style={{ marginTop: 8 }}>
            <div><dt>{f('nextGroup')}</dt><dd className="serif">{f('nextGroupValue')}</dd></div>
            <div><dt>{f('openLesson')}</dt><dd className="serif">{f('openLessonValue')}</dd></div>
            <div><dt>{f('payment')}</dt><dd>{f('paymentValue')}</dd></div>
          </dl>
        </div>

        <form className="apply-form" aria-labelledby="forma-title" onSubmit={onSubmit}>
          <h3 id="forma-title" className="title" style={{ fontSize: 28 }}>{f('formTitle')}</h3>

          <div className="stack" style={{ gap: 10 }}>
            <span id="tur-label" className="label">{f('what')}</span>
            <div className="segmented" role="group" aria-labelledby="tur-label">
              <button type="button" aria-pressed={choice === 'kurs'} onClick={() => setChoice('kurs')}>{f('course')}</button>
              <button type="button" aria-pressed={choice === 'dars'} onClick={() => setChoice('dars')}>{f('lesson')}</button>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="ariza-ism" className="label">{f('name')}</label>
            <input id="ariza-ism" name="name" className="input" type="text" autoComplete="name" placeholder={f('namePlaceholder')} required />
          </div>
          <div className="form-group">
            <label htmlFor="ariza-tel" className="label">{f('phone')}</label>
            <input id="ariza-tel" name="phone" className="input" type="tel" autoComplete="tel" placeholder="+998 __ ___ __ __" required />
          </div>

          <button type="submit" className="btn btn--lg btn--accent" style={{ marginTop: 4 }}>
            {f('submit')} <Icon name="arrowRight" size={18} strokeWidth={1.8} />
          </button>

          <div aria-live="polite">
            {sent && (
              <p className="success" style={{ margin: 0 }}>
                <span className="circle" aria-hidden="true"><Icon name="check" size={16} strokeWidth={2} /></span>
                <span>{f('success', { what: choice === 'kurs' ? f('course') : f('lesson') })}</span>
              </p>
            )}
          </div>
          <p className="form-note">{f('note')}</p>
        </form>
      </div>
    </section>
  );
}
