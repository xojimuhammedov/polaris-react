import Seo from '../seo/Seo.jsx';
import { organizationSchema, aboutPageSchema } from '../seo/schema.js';
import Icon from '../components/Icon.jsx';
import PageShell from '../components/PageShell.jsx';
import { ABOUT } from '../data/pages.js';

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
        <section className="section" aria-labelledby="founder-title">
          <div className="container stack" style={{ gap: 48 }}>
            <article className="founder">
              <div className="founder__photo ph-dark" role="img" aria-label="Asoschining portreti — fotosurat joyi">
                <Icon name="camera" size={20} strokeWidth={1.5} />
                <span>Portret</span>
              </div>
              <div className="founder__info">
                <div className="stack" style={{ gap: 8 }}>
                  <span className="kicker">Asoschi</span>
                  <h2 id="founder-title" className="founder__name">{founder.name}</h2>
                  <p className="founder__role">{founder.role}</p>
                  <p className="founder__tag">{founder.tagline}</p>
                </div>
                {founder.bio.map((p) => <p key={p.slice(0, 20)} className="founder__bio">{p}</p>)}
                <dl className="stats">
                  {founder.stats.map((s) => (
                    <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
                  ))}
                </dl>
                <div className="founder__links">
                  {links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link-underline">
                      {l.label} <Icon name="arrowUpRight" size={15} strokeWidth={1.8} />
                    </a>
                  ))}
                </div>
              </div>
            </article>

            <div className="split split--top">
              <div className="stack" style={{ gap: 20 }}>
                <span className="kicker">Tajriba</span>
                <ol className="timeline">
                  {timeline.map((t) => (
                    <li key={t.year}>
                      <span className="timeline__year">{t.year}</span>
                      <span className="timeline__text">{t.text}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <figure className="appeal">
                <Icon name="quote" size={30} className="appeal__mark" />
                <blockquote>{appeal}</blockquote>
                <figcaption>— {founder.name}</figcaption>
              </figure>
            </div>
          </div>
        </section>
      </PageShell>
    </>
  );
}
