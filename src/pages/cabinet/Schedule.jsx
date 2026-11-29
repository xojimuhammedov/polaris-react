import { useState } from 'react';
import Seo from '../../seo/Seo.jsx';
import Icon from '../../components/Icon.jsx';
import CabinetLayout, { PageTop } from '../../components/CabinetLayout.jsx';
import { SCHEDULE, SCHEDULE_TYPES } from '../../data/course.js';

export default function Schedule() {
  const [type, setType] = useState('all');
  const days = SCHEDULE
    .map((d) => ({ ...d, items: d.items.filter((it) => type === 'all' || it.type === type) }))
    .filter((d) => d.items.length);
  const total = SCHEDULE.reduce((n, d) => n + d.items.length, 0);
  const next = SCHEDULE[0].items[0];

  return (
    <>
      <Seo title="Jadval" path="/kabinet/jadval" noindex />
      <CabinetLayout>
        <PageTop title="Jadval" text="Jonli darslar, shahar amaliyotlari, topshiriq va to‘lov muddatlari bir joyda." />

        <section className="next-event" aria-labelledby="next-title">
          <span className="date-box date-box--dark" aria-hidden="true">
            <b>{SCHEDULE[0].day.split(' ')[0]}</b><small>{SCHEDULE[0].day.split(' ')[1]}</small>
          </span>
          <div className="stack" style={{ gap: 4, flex: 1, minWidth: 0 }}>
            <span className="kicker kicker--gold">Navbatdagi · {SCHEDULE[0].weekday}, {next.time}</span>
            <h2 id="next-title" className="next-event__title">{next.title}</h2>
            <span className="fs-14" style={{ color: 'var(--on-dark-2)' }}>{next.place}</span>
          </div>
          <span className="pill next-event__pill"><Icon name="bell" size={14} strokeWidth={1.7} />Eslatma yoqilgan</span>
        </section>

        <div className="acc-chips" role="group" aria-label="Tadbir turini tanlash">
          <button type="button" className="acc-chip" aria-pressed={type === 'all'} onClick={() => setType('all')}>
            Hammasi <span className="acc-chip__count">{total}</span>
          </button>
          {Object.entries(SCHEDULE_TYPES).map(([id, t]) => (
            <button key={id} type="button" className="acc-chip" aria-pressed={type === id} onClick={() => setType(id)}>
              <Icon name={t.icon} size={15} strokeWidth={1.7} />{t.label}
            </button>
          ))}
        </div>

        <ol className="agenda">
          {days.map((d) => (
            <li key={d.day} className="agenda__day">
              <div className="agenda__date">
                <b>{d.day}</b>
                <span>{d.weekday}</span>
              </div>
              <ul className="agenda__items">
                {d.items.map((it) => (
                  <li key={it.title} className={`agenda__item agenda__item--${it.type}`}>
                    <span className="agenda__time">{it.time}</span>
                    <span className="agenda__icon" aria-hidden="true"><Icon name={SCHEDULE_TYPES[it.type].icon} size={18} strokeWidth={1.6} /></span>
                    <span className="stack" style={{ gap: 3, minWidth: 0 }}>
                      <span className="agenda__type">{SCHEDULE_TYPES[it.type].label}</span>
                      <span className="agenda__title">{it.title}</span>
                      <span className="fs-14 muted">{it.place}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </CabinetLayout>
    </>
  );
}
