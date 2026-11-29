import Seo from '../../seo/Seo.jsx';
import Icon from '../../components/Icon.jsx';
import CabinetLayout, { Bar, PageTop } from '../../components/CabinetLayout.jsx';
import { COURSE, PAYMENTS } from '../../data/course.js';

const STATUS = {
  paid: { label: 'To‘langan', cls: 'state--done' },
  due: { label: 'Kutilmoqda', cls: 'state--progress' },
  later: { label: 'Rejada', cls: 'state--locked' }
};

export default function Payments() {
  const p = PAYMENTS;
  const pct = Math.round((p.paidMonths / p.months) * 100);
  return (
    <>
      <Seo title="To‘lovlar" path="/kabinet/tolovlar" noindex />
      <CabinetLayout>
        <PageTop title="To‘lovlar" text="Kurs to‘lovi, bo‘lib to‘lash jadvali va kvitansiyalar." />

        <div className="pay-top">
          <section className="pay-next" aria-labelledby="pay-next-title">
            <span className="kicker kicker--gold">Navbatdagi to‘lov</span>
            <h2 id="pay-next-title" className="pay-next__amount">{p.next.amount}</h2>
            <span className="fs-15" style={{ color: 'var(--on-dark-2)' }}>Muddat: <strong style={{ color: 'var(--paper)' }}>{p.next.date}</strong> · {p.paidMonths + 1}-oy</span>
            <div className="btn-row" style={{ gap: 10, marginTop: 8 }}>
              <button type="button" className="btn btn--accent">Click orqali</button>
              <button type="button" className="btn btn--ghost">Payme orqali</button>
            </div>
          </section>

          <section className="panel" aria-labelledby="plan-title" style={{ gap: 12 }}>
            <span className="kicker">Tarif</span>
            <h2 id="plan-title" className="title t-22">{COURSE.title}</h2>
            <span className="fs-15 muted">{p.plan} · umumiy {p.total}</span>
            <div className="progress-row" style={{ marginTop: 6 }}>
              <Bar value={pct} accent label="To‘lov holati" />
              <span className="fs-14 fw-6">{p.paidMonths} / {p.months}</span>
            </div>
            <span className="fs-14 muted">{p.months - p.paidMonths} ta to‘lov qoldi</span>
          </section>
        </div>

        <section className="panel" aria-labelledby="hist-title" style={{ gap: 6 }}>
          <h2 id="hist-title" className="title t-24" style={{ marginBottom: 8 }}>To‘lovlar jadvali</h2>
          <div className="table-wrap">
            <table className="pay-table">
              <thead>
                <tr><th scope="col">Oy</th><th scope="col">Sana</th><th scope="col">Summa</th><th scope="col">Usul</th><th scope="col">Holat</th><th scope="col"><span className="sr-only">Kvitansiya</span></th></tr>
              </thead>
              <tbody>
                {p.history.map((h) => (
                  <tr key={h.n}>
                    <td className="fw-6">{h.n}-oy</td>
                    <td>{h.date}</td>
                    <td>{h.amount}</td>
                    <td>{h.method}</td>
                    <td><span className={`state ${STATUS[h.status].cls}`}>{STATUS[h.status].label}</span></td>
                    <td className="pay-table__dl">
                      {h.status === 'paid' && (
                        <button type="button" className="icon-btn" aria-label={`${h.n}-oy kvitansiyasini yuklab olish`}>
                          <Icon name="download" size={18} strokeWidth={1.7} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </CabinetLayout>
    </>
  );
}
