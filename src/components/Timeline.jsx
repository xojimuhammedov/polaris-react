import { useEffect, useRef } from 'react';

const BASE = import.meta.env.BASE_URL;

/**
 * Tajriba yo‘li: scroll bo‘yicha chiziq to‘lib boradi, har bir yil ekranga kirganda chiziladi.
 * JS'siz va «kamroq harakat» sozlamasida hammasi darhol ko‘rinadi — animatsiya klassi faqat effektda qo‘shiladi.
 */
export default function Timeline({ items }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    el.classList.add('tl--anim');
    const rows = el.querySelectorAll('.tl__item');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }),
      { rootMargin: '0px 0px -18% 0px' }
    );
    rows.forEach((r) => io.observe(r));

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const anchor = window.innerHeight * 0.62;
      const p = Math.min(1, Math.max(0, (anchor - r.top) / r.height));
      el.style.setProperty('--tl-progress', p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="tl" ref={ref}>
      <span className="tl__track" aria-hidden="true"><span className="tl__fill" /></span>
      <ol className="tl__list">
      {items.map((t, i) => (
        <li key={t.year} className={`tl__item ${i % 2 ? 'tl__item--right' : ''}`}>
          <span className="tl__dot" aria-hidden="true" />
          <div className="tl__card">
            <span className="tl__year">{t.year}</span>
            <p className="tl__text">{t.text}</p>
            {t.image && (
              <img className="tl__img" src={`${BASE}${t.image}`} alt={t.imageAlt} width="465" height="350" loading="lazy" decoding="async" />
            )}
          </div>
        </li>
      ))}
      </ol>
    </div>
  );
}
