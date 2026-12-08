import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Seo from '../seo/Seo.jsx';
import { organizationSchema, aboutPageSchema } from '../seo/schema.js';
import Icon from '../components/Icon.jsx';
import PageShell from '../components/PageShell.jsx';
import Timeline from '../components/Timeline.jsx';
import CountUp from '../components/CountUp.jsx';

const BASE = import.meta.env.BASE_URL;
const PHOTO = 'images/founder.jpg';
const SECTION_IDS = ['biz-kimmiz', 'asoschi', 'missiya', 'talim-tizimi', 'oquvchilar', 'hamkorlar'];
const LINKS = [
  { label: 'Instagram', href: 'https://www.instagram.com/polaris_guide_school/' },
  { label: 'Polaris Magic Travel', href: 'https://polaristravel.uz/' }
];
const pad = (n) => String(n).padStart(2, '0');

function SectionHead({ id, kicker, title, lead, center }) {
  return (
    <div className={center ? 'tl-head' : 'section-head__main'} style={center ? undefined : { gap: 12 }}>
      <span className="kicker">{kicker}</span>
      <h2 id={id} className="title t-32">{title}</h2>
      {lead && <p className="lead" style={{ margin: 0 }}>{lead}</p>}
    </div>
  );
}

function Planned({ label }) {
  return <span className="status status--soon">{label}</span>;
}

export default function About() {
  const { t } = useTranslation();
  const o = (k) => t(k, { returnObjects: true });
  const nav = o('about.nav');
  const who = o('about.who');
  const founder = o('about.founder');
  const timeline = o('about.timeline');
  const rec = o('about.recognition');
  const founding = o('about.founding');
  const m = o('about.mission');
  const sys = o('about.system');
  const st = o('about.students');
  const pt = o('about.partners');
  const planned = t('about.planned');

  return (
    <>
      <Seo
        path="/biz-haqimizda"
        title={t('about.seoTitle')}
        description={t('about.seoDescription')}
        jsonLd={[organizationSchema(), aboutPageSchema()]}
      />
      <PageShell eyebrow={t('about.eyebrow')} title={t('about.title')} lead={t('about.intro')}>
        {/* Bo‘limlar bo‘yicha navigatsiya */}
        <nav className="about-nav" aria-label={t('about.navLabel')}>
          <ol className="about-nav__list container">
            {nav.map((label, i) => (
              <li key={SECTION_IDS[i]}>
                <a href={`#${SECTION_IDS[i]}`} className="about-nav__link"><span>{pad(i + 1)}</span>{label}</a>
              </li>
            ))}
          </ol>
        </nav>

        {/* 01. Biz kimmiz */}
        <section id={SECTION_IDS[0]} className="section section--tight about-anchor" aria-labelledby="who-title">
          <div className="container stack" style={{ gap: 32 }}>
            <div className="split split--top">
              <div className="stack" style={{ gap: 16 }}>
                <span className="kicker">{who.kicker}</span>
                <h2 id="who-title" className="title t-32">{who.text}</h2>
                <p className="about-motto">{t('about.motto')}</p>
              </div>
              <ul className="pillars">
                {who.pillars.map((p) => (
                  <li key={p.title} className="pillar">
                    <span className="pillar__icon" aria-hidden="true"><Icon name={p.icon} size={22} strokeWidth={1.6} /></span>
                    <span className="stack" style={{ gap: 4 }}>
                      <strong className="pillar__title">{p.title}</strong>
                      <span className="pillar__text">{p.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <ul className="photo-strip" aria-label={who.photosLabel}>
              {who.photos.map((city) => (
                <li key={city} className="photo-strip__item ph-light">
                  <Icon name="camera" size={20} strokeWidth={1.5} />
                  <span><b>{city}</b> · {who.photoCaption}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 02. Asoschi haqida */}
        <section id={SECTION_IDS[1]} className="section section--tight about-anchor" aria-labelledby="founder-title">
          <div className="container stack" style={{ gap: 28 }}>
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

        <section className="section section--sand" aria-labelledby="career-title">
          <div className="container stack" style={{ gap: 48 }}>
            <SectionHead id="career-title" kicker={t('about.timelineKicker')} title={t('about.timelineTitle')} center />
            <Timeline items={timeline} />
          </div>
        </section>

        <section className="section section--tight" aria-labelledby="recognition-title">
          <div className="container stack" style={{ gap: 28 }}>
            <div className="section-head">
              <SectionHead id="recognition-title" kicker={t('about.founderKicker')} title={rec.title} />
            </div>
            <div className="grid-4">
              {rec.items.map((r) => (
                <article key={r.title} className="card">
                  <span className="circle circle--sage" aria-hidden="true"><Icon name={r.icon} size={20} strokeWidth={1.6} /></span>
                  <h3 className="title t-22">{r.title}</h3>
                  <p>{r.text}</p>
                </article>
              ))}
            </div>
            <div className="split">
              <article className="book-card">
                <span className="kicker">{rec.bookKicker}</span>
                <h3 className="book-card__title"><i>{rec.bookTitle}</i></h3>
                <span className="book-card__meta">{rec.bookMeta}</span>
                <p>{rec.bookText}</p>
              </article>
              <article className="founding">
                <h3 className="title t-24">{founding.title}</h3>
                <p className="founding__text">{founding.text}</p>
                <div className="founding__tree" aria-hidden="false">
                  <div className="founding__branches">
                    {founding.branches.map((b) => (
                      <div key={b.name} className="founding__branch">
                        <strong>{b.name}</strong>
                        <span>{b.text}</span>
                      </div>
                    ))}
                  </div>
                  <span className="founding__arrows" aria-hidden="true"><Icon name="arrowRight" size={18} /></span>
                  <div className="founding__result">{founding.result}</div>
                </div>
                <p className="about-motto about-motto--sm">{t('about.motto')}</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section section--tight" aria-label={t('about.appealLabel')} style={{ paddingTop: 0 }}>
          <div className="container">
            <figure className="appeal">
              <Icon name="quote" size={36} className="appeal__mark" />
              <blockquote>{t('about.appeal')}</blockquote>
              <figcaption>
                <img src={`${BASE}${PHOTO}`} alt="" width="48" height="48" className="appeal__avatar" />
                <span>
                  <strong>{founder.name}</strong>
                  <span>{t('about.appealLabel')}</span>
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 03. Missiya va qadriyatlar */}
        <section id={SECTION_IDS[2]} className="section section--sand about-anchor" aria-labelledby="mission-title">
          <div className="container stack" style={{ gap: 56 }}>
            <div className="split split--top">
              <div className="stack" style={{ gap: 16 }}>
                <span className="kicker">{m.kicker}</span>
                <h2 id="mission-title" className="title t-32">{m.title}</h2>
                <h3 className="title t-22" style={{ marginTop: 8 }}>{m.missionTitle}</h3>
                {m.mission.map((p) => <p key={p.slice(0, 20)} className="lead" style={{ margin: 0 }}>{p}</p>)}
              </div>
              <div className="mission-formula">
                <div className="mission-formula__row">
                  <span className="mission-formula__chip">{m.formula[0]}</span>
                  <span className="mission-formula__plus" aria-hidden="true">+</span>
                  <span className="mission-formula__chip">{m.formula[1]}</span>
                </div>
                <p>{m.purpose}</p>
              </div>
            </div>

            <div className="stack" style={{ gap: 24 }}>
              <h3 className="title t-26">{m.valuesTitle}</h3>
              <ol className="values">
                {m.values.map((v, i) => (
                  <li key={v.title} className="value">
                    <span className="value__n">{pad(i + 1)}</span>
                    <h4 className="value__title">{v.title}</h4>
                    <p className="value__text">{v.text}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="model-wrap">
              <div className="stack" style={{ gap: 14 }}>
                <h3 className="title t-26">{m.modelTitle}</h3>
                <p className="about-motto">{m.modelMotto}</p>
              </div>
              <div className="model" role="img" aria-label={`${m.modelCenter}: ${m.model.join(', ')}`}>
                <div className="model__center">{m.modelCenter}</div>
                {m.model.map((q, i) => (
                  <div key={q} className={`model__node model__node--${i}`}>{q}</div>
                ))}
              </div>
            </div>

            <div className="stack" style={{ gap: 24 }}>
              <h3 className="title t-26">{m.goalsTitle}</h3>
              <ol className="goals-flow">
                {m.goals.map((g, i) => (
                  <li key={g.title} className="goals-flow__item">
                    <span className="goals-flow__n">{pad(i + 1)}</span>
                    <strong>{g.title}</strong>
                    <span>{g.text}</span>
                  </li>
                ))}
              </ol>
            </div>

            <article className="vision">
              <span className="kicker kicker--gold">{m.visionKicker}</span>
              <h3 className="title t-26">{m.visionTitle}</h3>
              <p className="vision__text">{m.vision}</p>
              <p className="vision__tag">{m.visionTagline}</p>
              <p className="vision__motto">{t('about.motto')}</p>
            </article>
          </div>
        </section>

        {/* 04. Ta’lim tizimi */}
        <section id={SECTION_IDS[3]} className="section about-anchor" aria-labelledby="system-title">
          <div className="container stack" style={{ gap: 40 }}>
            <div className="section-head">
              <SectionHead id="system-title" kicker={sys.kicker} title={sys.title} />
            </div>
            <div className="stack" style={{ gap: 20 }}>
              <h3 className="title t-26">{sys.whyTitle}</h3>
              <ul className="grid-4">
                {sys.why.map((w) => (
                  <li key={w.title} className="card card--compact">
                    <div className="row-between" style={{ alignItems: 'center' }}>
                      <span className="circle circle--sage" aria-hidden="true"><Icon name={w.icon} size={19} strokeWidth={1.6} /></span>
                      {w.planned && <Planned label={planned} />}
                    </div>
                    <h4 className="title t-22 card__title">{w.title}</h4>
                    <p>{w.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section section--sand" aria-labelledby="method-title">
          <div className="container stack" style={{ gap: 36 }}>
            <div className="section-head">
              <SectionHead id="method-title" kicker={sys.kicker} title={sys.methodTitle} lead={sys.methodLead} />
            </div>
            <ol className="steps">
              {sys.method.map((s, i) => (
                <li key={s.title} className="steps__item">
                  <span className="steps__icon" aria-hidden="true"><Icon name={s.icon} size={22} strokeWidth={1.6} /></span>
                  <span className="steps__n">{pad(i + 1)}</span>
                  <h4 className="steps__title">{s.title}</h4>
                  <p className="steps__text">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="example">
              <div className="stack" style={{ gap: 6 }}>
                <h3 className="title t-24">{sys.exampleTitle}</h3>
                <p className="muted" style={{ margin: 0 }}>{sys.exampleLead}</p>
              </div>
              <ol className="example__list">
                {sys.example.map((e, i) => (
                  <li key={e.title}>
                    <span className="example__n">{pad(i + 1)}</span>
                    <strong>{e.title}</strong>
                    <span>{e.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="team-title">
          <div className="container stack" style={{ gap: 32 }}>
            <div className="section-head">
              <SectionHead id="team-title" kicker={sys.kicker} title={sys.teamTitle} lead={sys.teamLead} />
            </div>
            <ul className="grid-4">
              {sys.team.map((p) => (
                <li key={p.title} className="card card--compact">
                  <span className="circle circle--ink" aria-hidden="true"><Icon name={p.icon} size={19} strokeWidth={1.6} /></span>
                  <h3 className="title t-22 card__title">{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ul>
            <div className="harmony">
              <h3 className="title t-22">{sys.harmonyTitle}</h3>
              <table className="harmony__table">
                <thead>
                  <tr><th scope="col">{sys.harmonyStage}</th><th scope="col">{sys.harmonyWho}</th></tr>
                </thead>
                <tbody>
                  {sys.harmony.map((h, i) => (
                    <tr key={h.stage}>
                      <th scope="row"><span className="harmony__n">{pad(i + 1)}</span>{h.stage}</th>
                      <td>{h.who}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="section section--sand" aria-labelledby="programs-title">
          <div className="container stack" style={{ gap: 28 }}>
            <div className="section-head">
              <SectionHead id="programs-title" kicker={sys.kicker} title={sys.programsTitle} lead={sys.programsLead} />
            </div>
            <ul className="course-facts">
              {sys.programFacts.map((f) => (
                <li key={f.label}>
                  <CountUp value={f.value} className="course-facts__value" />
                  <span>{f.label}</span>
                </li>
              ))}
            </ul>
            <article className="program-main">
              <div className="stack" style={{ gap: 10 }}>
                <span className="kicker kicker--gold">{sys.mainTag}</span>
                <h3 className="program-main__title">{sys.mainTitle}</h3>
                <span className="program-main__meta">{sys.mainMeta}</span>
                <p className="program-main__text">{sys.mainText}</p>
              </div>
              <Link to="/gidlik-kursi" className="btn btn--accent">
                {sys.mainCta} <Icon name="arrowRight" size={16} strokeWidth={1.8} />
              </Link>
            </article>
            <div className="stack" style={{ gap: 14 }}>
              <div className="row-between" style={{ flexWrap: 'wrap', alignItems: 'baseline' }}>
                <h3 className="title t-24">{sys.regionalTitle}</h3>
                <span className="kicker">{sys.regionalMeta}</span>
              </div>
              <ul className="grid-2">
                {sys.regional.map((r) => (
                  <li key={r.title} className="card">
                    <div className="row-between" style={{ alignItems: 'center' }}>
                      <span className="circle circle--ink" aria-hidden="true"><Icon name="mapPin" size={18} strokeWidth={1.6} /></span>
                      <Planned label={planned} />
                    </div>
                    <h4 className="title t-22">{r.title}</h4>
                    <p>{r.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="platform-title">
          <div className="container stack" style={{ gap: 32 }}>
            <div className="section-head">
              <SectionHead id="platform-title" kicker={sys.kicker} title={sys.platformTitle} lead={sys.platformLead} />
            </div>
            <h3 className="title t-24">{sys.featuresTitle}</h3>
            <ul className="grid-4">
              {sys.features.map((f) => (
                <li key={f.title} className="card card--compact">
                  <div className="row-between" style={{ alignItems: 'center' }}>
                    <span className="circle circle--sage" aria-hidden="true"><Icon name={f.icon} size={19} strokeWidth={1.6} /></span>
                    {f.planned && <Planned label={planned} />}
                  </div>
                  <h4 className="title t-22 card__title">{f.title}</h4>
                  <p>{f.text}</p>
                </li>
              ))}
            </ul>

            <div className="platform-duo">
              <article className="ai-mentor">
                <div className="row-between" style={{ alignItems: 'center' }}>
                  <span className="kicker kicker--gold kicker-icon"><Icon name="sparkle" size={14} />{sys.aiTitle}</span>
                  <span className="status status--dark">{planned}</span>
                </div>
                <p className="ai-mentor__text">{sys.aiText}</p>
                <div className="ai-mentor__flow">
                  <span>{sys.aiFlow[0]}</span>
                  <Icon name="arrowRight" size={16} />
                  <span>{sys.aiFlow[1]}</span>
                </div>
                <ul className="ai-mentor__list">
                  {sys.aiItems.map((a) => (
                    <li key={a.title}><strong>{a.title}</strong><span>{a.text}</span></li>
                  ))}
                </ul>
              </article>

              <article className="cab-mock" aria-labelledby="cab-mock-title">
                <div className="stack" style={{ gap: 4 }}>
                  <h3 id="cab-mock-title" className="title t-22">{sys.cabinetTitle}</h3>
                  <p className="cab-mock__note">{sys.cabinetNote}</p>
                </div>
                <div className="cab-mock__stats">
                  {sys.cabinetStats.map((s) => (
                    <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>
                  ))}
                </div>
                <ul className="cab-mock__mods">
                  {sys.cabinetModules.map((c) => (
                    <li key={c.title}>
                      <span className="cab-mock__name">{c.title}</span>
                      <span className="bar bar--thin" aria-hidden="true"><span style={{ width: `${c.pct}%` }} /></span>
                      <span className="cab-mock__pct">{c.pct}%</span>
                    </li>
                  ))}
                </ul>
                <ul className="cab-mock__tabs">
                  {sys.cabinetTabs.map((tab) => <li key={tab}>{tab}</li>)}
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* 05. O‘quvchilarimiz */}
        <section id={SECTION_IDS[4]} className="section section--sand about-anchor" aria-labelledby="students-title">
          <div className="container stack" style={{ gap: 32 }}>
            <div className="section-head">
              <SectionHead id="students-title" kicker={st.kicker} title={st.title} lead={st.lead} />
            </div>
            <ul className="alumni-grid">
              {Array.from({ length: st.count }, (_, i) => (
                <li key={i} className="alumni-card">
                  <div className="alumni-card__cover ph-dark">
                    <span className="alumni-card__label">{t('about.students.video', { n: pad(i + 1) })}</span>
                    <button type="button" className="alumni-card__play" disabled aria-label={st.videoSoon} title={st.videoSoon}>
                      <Icon name="play" size={18} />
                    </button>
                  </div>
                  <div className="alumni-card__body">
                    <strong>{st.name}</strong>
                    <span>{st.meta}</span>
                    <span className="alumni-card__exp">{st.exp}</span>
                  </div>
                </li>
              ))}
            </ul>
            <p className="form-note" style={{ textAlign: 'left' }}>{st.note}</p>
          </div>
        </section>

        {/* 06. Hamkorlarimiz */}
        <section id={SECTION_IDS[5]} className="section about-anchor" aria-labelledby="partners-title">
          <div className="container stack" style={{ gap: 36 }}>
            <div className="section-head">
              <SectionHead id="partners-title" kicker={pt.kicker} title={pt.title} lead={pt.lead} />
            </div>
            <ul className="grid-4">
              {pt.areas.map((a) => (
                <li key={a.title} className="card card--compact">
                  <span className="circle circle--sage" aria-hidden="true"><Icon name={a.icon} size={19} strokeWidth={1.6} /></span>
                  <h3 className="title t-22 card__title">{a.title}</h3>
                  <p>{a.text}</p>
                </li>
              ))}
            </ul>

            <div className="stack" style={{ gap: 16 }}>
              <h3 className="title t-24">{pt.orgsTitle}</h3>
              <ul className="logo-grid">
                {Array.from({ length: pt.orgsCount }, (_, i) => (
                  <li key={i} className="logo-tile">
                    <span className="logo-tile__mark">{t('about.partners.orgLogo', { n: i + 1 })}</span>
                    <span className="logo-tile__name">{pt.orgName}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="stack" style={{ gap: 16 }}>
              <h3 className="title t-24">{pt.galleryTitle}</h3>
              <ul className="photo-strip">
                {pt.gallery.map((g) => (
                  <li key={g} className="photo-strip__item ph-light">
                    <Icon name="camera" size={20} strokeWidth={1.5} />
                    <span><b>{g}</b> · {t('about.photoPh')}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="community">
              <div className="stack" style={{ gap: 14 }}>
                <span className="kicker kicker--gold">{pt.communityKicker}</span>
                <h3 className="community__name">{pt.communityName}</h3>
                <p className="lead lead--dark">{pt.communityText}</p>
                <Link to="/gidlar-uchun#ildiz" className="link-underline" style={{ alignSelf: 'flex-start', color: 'var(--paper)' }}>
                  {pt.communityMore} <Icon name="arrowRight" size={15} strokeWidth={1.8} />
                </Link>
              </div>
              <ul className="community__list">
                {pt.communityItems.map((i) => <li key={i}><Icon name="star" size={12} />{i}</li>)}
              </ul>
            </div>
          </div>
        </section>
      </PageShell>
    </>
  );
}
