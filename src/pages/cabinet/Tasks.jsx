import { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../../seo/Seo.jsx';
import Icon from '../../components/Icon.jsx';
import CabinetLayout, { PageTop } from '../../components/CabinetLayout.jsx';
import { TASKS } from '../../data/course.js';

const FILTERS = [
  { id: 'all', label: 'Hammasi' },
  { id: 'todo', label: 'Bajarish kerak' },
  { id: 'review', label: 'Tekshirilmoqda' },
  { id: 'graded', label: 'Baholangan' }
];
const STATUS = {
  todo: { label: 'Bajarish kerak', cls: 'state--progress' },
  review: { label: 'Ustozda', cls: 'state--review' },
  graded: { label: 'Baholangan', cls: 'state--done' },
  locked: { label: 'Yopiq', cls: 'state--locked' }
};
const KIND_ICON = { Matn: 'doc', Video: 'video', Test: 'checklist' };

export default function Tasks() {
  const [filter, setFilter] = useState('all');
  const list = filter === 'all' ? TASKS : TASKS.filter((t) => t.status === filter);
  const count = (id) => (id === 'all' ? TASKS.length : TASKS.filter((t) => t.status === id).length);

  return (
    <>
      <Seo title="Topshiriqlar" path="/kabinet/topshiriqlar" noindex />
      <CabinetLayout>
        <PageTop title="Topshiriqlar" text="Testlar, ekskursiya matnlari va video vazifalar. Yakuniy bahoni ustoz qo‘yadi." />

        <div className="acc-chips" role="group" aria-label="Topshiriqlarni saralash">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" className="acc-chip" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label} <span className="acc-chip__count">{count(f.id)}</span>
            </button>
          ))}
        </div>

        <ul className="task-list">
          {list.map((t) => (
            <li key={t.id} className={`task ${t.status === 'todo' ? 'task--todo' : ''} ${t.status === 'locked' ? 'task--locked' : ''}`}>
              <span className={`circle ${t.status === 'locked' ? 'circle--lock' : 'circle--ink'}`} aria-hidden="true">
                <Icon name={t.status === 'locked' ? 'lock' : KIND_ICON[t.kind]} size={19} strokeWidth={1.6} />
              </span>
              <div className="task__body">
                <span className="task__meta">
                  {t.module} · {t.kind}
                  {t.isNew && <span className="new-badge" style={{ marginLeft: 8 }}>Yangi</span>}
                </span>
                <h2 className="task__title">{t.title}</h2>
                {t.feedback && <p className="task__fb">“{t.feedback}”</p>}
                <span className="task__sub">
                  {t.due && <>Muddat: <strong>{t.due}</strong></>}
                  {t.sent && <>Yuborildi: {t.sent}</>}
                  {t.score && <strong>{t.score}</strong>}
                  {t.note}
                </span>
              </div>
              <div className="task__side">
                <span className={`state ${STATUS[t.status].cls}`}>{STATUS[t.status].label}</span>
                {t.status === 'todo' && (
                  <Link to="/kabinet/dars" className="btn btn--sm btn--ink">
                    <Icon name="upload" size={15} strokeWidth={1.8} />Bajarish
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
        {list.length === 0 && <p className="muted">Bu bo‘limda hozircha topshiriq yo‘q.</p>}
      </CabinetLayout>
    </>
  );
}
