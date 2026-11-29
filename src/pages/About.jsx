import Seo from '../seo/Seo.jsx';
import { organizationSchema, aboutPageSchema } from '../seo/schema.js';
import Icon from '../components/Icon.jsx';
import PageShell from '../components/PageShell.jsx';
import Timeline from '../components/Timeline.jsx';
import { ABOUT } from '../data/pages.js';

const BASE = import.meta.env.BASE_URL;

export default function About() {
  const { founder, timeline, appeal, links } = ABOUT;
  return (
    <>
      <Seo
        path="/biz-haqimizda"
        title="Biz haqimizda"
        description="Polaris Guides School asoschisi Jasurbek Jo‘rayevich — pedagog, professional gid-tarjimon va turoperator. 15 yillik turizm tajribasi, 1 000+ xorijiy sayyoh, 100+ xorijiy guruh."
        jsonLd={[organizationSchema(), aboutPageSchema()]}
      />
      <PageShell eyebrow="Biz haqimizda" title="Ustoz va uning tajribasi" lead={ABOUT.intro}>
        <section className="section section--tight" aria-labelledby="founder-title">
          <div className="container">
            <article className="founder">
              <figure className="founder__photo">
                <img
                  src={`${BASE}${founder.photo}`}
                  alt={`${founder.name} — Polaris Guides School asoschisi`}
                  width="530"
                  height="410"
                  decoding="async"
                />
              </figure>
              <div className="founder__info">
                <div className="stack" style={{ gap: 8 }}>
                  <span className="kicker">Asoschi</span>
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
                  {links.map((l) => (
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
              <span className="kicker">Tajriba yo‘li</span>
              <h2 id="tajriba-title" className="title t-32">2005-yildan bugungacha</h2>
              <p className="lead" style={{ margin: 0 }}>Universitet auditoriyasidan xalqaro turizmgacha — har bir bosqich Polaris dasturlarining asosiga aylandi.</p>
            </div>
            <Timeline items={timeline} />
          </div>
        </section>

        <section className="section section--tight" aria-label="Asoschi murojaati">
          <div className="container">
            <figure className="appeal">
              <Icon name="quote" size={36} className="appeal__mark" />
              <blockquote>{appeal}</blockquote>
              <figcaption>
                <img src={`${BASE}${founder.photo}`} alt="" width="48" height="48" className="appeal__avatar" />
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
