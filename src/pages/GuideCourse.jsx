import Seo from '../seo/Seo.jsx';
import { courseSchema } from '../seo/schema.js';
import Icon from '../components/Icon.jsx';
import PageShell from '../components/PageShell.jsx';
import CountUp from '../components/CountUp.jsx';
import { COURSE } from '../data/pages.js';

export default function GuideCourse() {
  const theory = COURSE.modules.filter((m) => !m.city);
  const cities = COURSE.modules.filter((m) => m.city);
  return (
    <>
      <Seo
        path="/gidlik-kursi"
        title="Gidlik kursi"
        description="Professional gidlarni qayta tayyorlash dasturi: 576 akademik soat, 8 modul, 58 mavzu. Toshkent, Samarqand, Buxoro va Xivada amaliy mashg‘ulotlar."
        jsonLd={courseSchema()}
      />
      <PageShell eyebrow="Gidlik kursi" title={COURSE.title} lead={COURSE.text}>
        <section className="section section--tight" aria-label="Dastur ko‘rsatkichlari">
          <div className="container">
            <ul className="course-facts">
              {COURSE.facts.map((f) => (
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
                <span className="kicker">Dastur tarkibi</span>
                <h2 id="modules-title" className="title t-32">8 modul: bilimdan amaliyotgacha</h2>
              </div>
            </div>

            <ol className="module-grid">
              {theory.map((m, i) => (
                <li key={m.title} className="module-card">
                  <span className="module-card__n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="module-card__tag">Nazariy blok</span>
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
                  <span className="city-card__tag">Shahar amaliyoti</span>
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
                <span className="kicker">Ta’lim formulasi</span>
                <h2 id="method-title" className="title t-32">To‘rt bosqich — bitta professional gid</h2>
              </div>
            </div>
            <ol className="steps">
              {COURSE.method.map((s, i) => (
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
