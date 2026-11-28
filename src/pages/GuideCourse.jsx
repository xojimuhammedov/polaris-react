import Seo from '../seo/Seo.jsx';
import { courseSchema } from '../seo/schema.js';
import Icon from '../components/Icon.jsx';
import PageShell from '../components/PageShell.jsx';
import { COURSE } from '../data/pages.js';

export default function GuideCourse() {
  const total = COURSE.modules.reduce((s, m) => s + m.hours, 0);
  return (
    <>
      <Seo
        path="/gidlik-kursi"
        title="Gidlik kursi"
        description="Professional gidlarni qayta tayyorlash dasturi: 576 akademik soat, 8 modul, 58 mavzu. Toshkent, Samarqand, Buxoro va Xivada amaliy mashg‘ulotlar."
        jsonLd={courseSchema()}
      />
      <PageShell eyebrow="Gidlik kursi" title={COURSE.title} lead={COURSE.text}>
        <section className="section" aria-labelledby="modules-title">
          <div className="container stack" style={{ gap: 48 }}>
            <ul className="facts" aria-label="Dastur ko‘rsatkichlari">
              {COURSE.meta.map((m) => {
                const [value, ...rest] = m.split(' ');
                return <li key={m}><strong>{value}</strong><span>{rest.join(' ')}</span></li>;
              })}
            </ul>

            <div className="split split--top">
              <div className="stack" style={{ gap: 16 }}>
                <h2 id="modules-title" className="title t-26">Modullar</h2>
                <table className="table">
                  <thead><tr><th scope="col">Modul</th><th scope="col" className="num">Soat</th></tr></thead>
                  <tbody>
                    {COURSE.modules.map((m, i) => (
                      <tr key={m.title}><td>{i + 1}. {m.title}</td><td className="num">{m.hours}</td></tr>
                    ))}
                  </tbody>
                  <tfoot><tr><th scope="row">Jami</th><td className="num">{total}</td></tr></tfoot>
                </table>
              </div>
              <div className="stack" style={{ gap: 16 }}>
                <h2 className="title t-26">Ta’lim formulasi</h2>
                <ol className="method-list">
                  {COURSE.method.map((s, i) => (
                    <li key={s.title}>
                      <span className="circle circle--ink" aria-hidden="true"><Icon name={s.icon} size={18} strokeWidth={1.6} /></span>
                      <span className="stack" style={{ gap: 2 }}>
                        <strong>0{i + 1}. {s.title}</strong>
                        <span>{s.text}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                <p className="fs-15 muted" style={{ margin: 0 }}>
                  Amaliy mashg‘ulotlar: <strong style={{ color: 'var(--ink)' }}>{COURSE.cities.join(' · ')}</strong>
                </p>
              </div>
            </div>
          </div>
        </section>
      </PageShell>
    </>
  );
}
