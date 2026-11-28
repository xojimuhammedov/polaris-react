import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import { StarTrails } from './Brand.jsx';
import SiteHeader from './SiteHeader.jsx';
import SiteFooter from './SiteFooter.jsx';

/** Ichki sahifalar uchun umumiy karkas: header + qisqa hero + kontent + ariza CTA + footer */
export default function PageShell({ eyebrow, title, lead, children, cta = true }) {
  return (
    <>
      <a href="#asosiy" className="skip-link">Asosiy kontentga o‘tish</a>
      <header className="page-hero">
        <StarTrails className="hero__trails" />
        <SiteHeader />
        <div className="page-hero__body container">
          <span className="eyebrow"><Icon name="star" />{eyebrow}</span>
          <h1 className="page-hero__title">{title}</h1>
          {lead && <p className="hero__lead">{lead}</p>}
        </div>
      </header>
      <main id="asosiy" className="page">
        {children}
        {cta && (
          <section className="section page-cta">
            <div className="container page-cta__inner">
              <p className="title t-26">Keyingi guruhga yozilmoqchimisiz?</p>
              <Link to="/#ariza" className="btn btn--lg btn--accent btn-hero">
                <span className="btn-hero__label">Ariza qoldirish</span>
                <span className="btn-hero__icon" aria-hidden="true"><Icon name="arrowRight" size={18} strokeWidth={1.8} /></span>
              </Link>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
