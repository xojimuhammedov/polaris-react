import Seo from '../seo/Seo.jsx';
import Icon from '../components/Icon.jsx';
import PageShell from '../components/PageShell.jsx';
import { GUIDES } from '../data/pages.js';

export default function Guides() {
  const { community } = GUIDES;
  return (
    <>
      <Seo
        path="/gidlar-uchun"
        title="Gidlar uchun"
        description="Amaliyotchi gidlar uchun hududiy ixtisoslashuv kurslari (har biri 1 oy, 90 akademik soat) va Polaris bitiruvchilarining «Ildiz» professional hamjamiyati."
      />
      <PageShell eyebrow="Gidlar uchun" title="Hududiy ixtisoslashuv kurslari" lead={GUIDES.regionalIntro}>
        <section className="section" aria-label="Hududiy kurslar">
          <div className="container stack" style={{ gap: 20 }}>
            <p className="kicker" style={{ margin: 0 }}>{GUIDES.regionalMeta}</p>
            <div className="grid-2">
              {GUIDES.regional.map((r) => (
                <article key={r.title} className="card">
                  <div className="row-between" style={{ alignItems: 'center' }}>
                    <span className="circle circle--ink" aria-hidden="true"><Icon name="mapPin" size={18} strokeWidth={1.6} /></span>
                    <span className="status status--soon">Tez kunda</span>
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
                <span className="kicker kicker--gold">Professional hamjamiyat</span>
                <h2 id="ildiz-title" className="community__name">«Ildiz»</h2>
                <p className="lead lead--dark">{community.text}</p>
              </div>
              <ul className="community__list">
                {community.items.map((i) => <li key={i}><Icon name="star" size={12} />{i}</li>)}
              </ul>
            </div>
          </div>
        </section>
      </PageShell>
    </>
  );
}
