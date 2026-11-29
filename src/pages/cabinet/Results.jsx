import { Link } from 'react-router-dom';
import Seo from '../../seo/Seo.jsx';
import Icon from '../../components/Icon.jsx';
import CabinetLayout, { Bar, PageTop } from '../../components/CabinetLayout.jsx';
import { COURSE, MODULES, STATS, FEEDBACK } from '../../data/course.js';

const STATE = { done: 'Tugallangan', progress: 'Jarayonda', locked: 'Yopiq' };

// "Topshirildi · 92 ball" → 92
const scoreOf = (m) => {
  const hit = /(\d+)\s*ball/.exec(m.test?.[1] || '');
  return hit ? Number(hit[1]) : null;
};

export default function Results() {
  const rows = MODULES.map((m) => {
    const done = m.lessons.filter((l) => l.s === 'done').length;
    return { ...m, done, pct: Math.round((done / m.lessons.length) * 100), score: scoreOf(m) };
  });

  return (
    <>
      <Seo title="Natijalarim" path="/kabinet/natijalar" noindex />
      <CabinetLayout>
        <PageTop title="Natijalarim" text={`${COURSE.title} bo‘yicha o‘zlashtirish, test ballari va ustoz izohlari.`} />

        <div className="stats">
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <span className="stat__label">{s.label}</span>
              <span className="stat__value">{s.value}{s.of && <small> {s.of}</small>}</span>
              {s.bar !== undefined && <Bar value={s.bar} />}
              <span className="stat__note" style={s.bar !== undefined ? { marginTop: 0 } : undefined}>{s.note}</span>
            </div>
          ))}
        </div>

        <div className="cols">
          <section className="cols__main panel" aria-labelledby="mod-title" style={{ gap: 4 }}>
            <div className="row-between" style={{ marginBottom: 8 }}>
              <h2 id="mod-title" className="title t-24">Modullar bo‘yicha</h2>
              <Link to="/kabinet/kurs" className="link fs-14">Kurs dasturi</Link>
            </div>
            <ul className="mod-progress">
              {rows.map((m) => (
                <li key={m.n} className={`mod-progress__row is-${m.s}`}>
                  <span className="mod-progress__n">{m.n}</span>
                  <span className="mod-progress__body">
                    <span className="row-between" style={{ alignItems: 'center', gap: 12 }}>
                      <span className="mod-progress__title">{m.title}</span>
                      <span className={`state state--${m.s}`}>{STATE[m.s]}</span>
                    </span>
                    <span className="progress-row">
                      <Bar value={m.pct} accent={m.s === 'progress'} label={`${m.n}-modul o‘zlashtirilishi`} />
                      <span className="fs-13 muted" style={{ minWidth: 70, textAlign: 'right' }}>{m.done} / {m.lessons.length} dars</span>
                    </span>
                  </span>
                  <span className="mod-progress__score" aria-label="Test bali">{m.score ?? '—'}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="cols__side">
            <section className="panel panel--dark" aria-labelledby="score-title" style={{ gap: 18 }}>
              <h2 id="score-title" className="kicker kicker--gold" style={{ margin: 0 }}>Test ballari</h2>
              <div className="score-bars" role="list">
                {rows.slice(0, 4).map((m) => (
                  <div key={m.n} className="score-bars__col" role="listitem" aria-label={`${m.n}-modul: ${m.score ?? 'hali topshirilmagan'}`}>
                    <span className="score-bars__val">{m.score ?? '—'}</span>
                    <span className="score-bars__bar"><span style={{ height: `${m.score ?? 0}%` }} /></span>
                    <span className="score-bars__label">{m.n}-m</span>
                  </div>
                ))}
              </div>
              <p className="fs-14" style={{ margin: 0, color: 'var(--on-dark-2)' }}>Sertifikat barcha modullar tugagach, to‘plangan ballar asosida beriladi.</p>
            </section>

            <section id="izohlar" className="panel" aria-labelledby="fb-title" style={{ gap: 14 }}>
              <h2 id="fb-title" className="title t-22">Ustoz izohlari</h2>
              <ul className="feedback">
                {FEEDBACK.map((f) => (
                  <li key={f.module}>
                    <span className="row-between" style={{ alignItems: 'center' }}>
                      <span className="fs-13 fw-6">{f.module}</span>
                      <span className="feedback__score">{f.score}</span>
                    </span>
                    <blockquote className="quote" style={{ fontSize: 16 }}>“{f.text}”</blockquote>
                    <span className="fs-13 muted">{f.date}</span>
                  </li>
                ))}
              </ul>
              <Link to="/kabinet/topshiriqlar" className="link fs-14" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                Topshiriqlarga o‘tish <Icon name="arrowRight" size={14} strokeWidth={1.8} />
              </Link>
            </section>
          </div>
        </div>
      </CabinetLayout>
    </>
  );
}
