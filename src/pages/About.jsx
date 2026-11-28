import { Link } from 'react-router-dom';
import Seo from '../seo/Seo.jsx';
import { organizationSchema, aboutPageSchema } from '../seo/schema.js';
import Icon from '../components/Icon.jsx';
import { StarTrails, StarMark } from '../components/Brand.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import {
  SLOGAN, ABOUT_NAV, WHO, FOUNDER, MISSION, METHOD, TEAM, WHY, PLATFORM,
  NUMBERS, STUDENTS, PARTNERS, FUTURE, PROGRAMS, POSITION
} from '../data/about.js';

export default function About() {
  return (
    <>
      <Seo
        path="/biz-haqimizda"
        title="Biz haqimizda"
        description="Polaris Guides School — professional gidlarni tayyorlaydigan ta’lim maktabi. Asoschi, missiya, to‘rt bosqichli ta’lim metodologiyasi, jamoa, 576 soatlik asosiy dastur va hududiy ixtisoslashuv kurslari."
        jsonLd={[organizationSchema(), aboutPageSchema()]}
      />
      <a href="#asosiy" className="skip-link">Asosiy kontentga o‘tish</a>

      <header className="page-hero">
        <StarTrails className="hero__trails" />
        <SiteHeader />
        <div className="page-hero__body container">
          <span className="eyebrow"><Icon name="star" />Biz haqimizda · Polaris Guides School</span>
          <h1 className="page-hero__title">
            Biz shunchaki gidlikni o‘rgatmaymiz. <em>Biz professional gidlarni tayyorlaymiz.</em>
          </h1>
          <p className="hero__lead">{WHO.lead}</p>
          <ul className="pillars" aria-label="Polarisning uch yo‘nalishi">
            {WHO.directions.map((d) => (
              <li key={d.title} className="pillar">
                <span className="circle circle--ink" aria-hidden="true"><Icon name={d.icon} size={20} strokeWidth={1.6} /></span>
                <span className="stack" style={{ gap: 2 }}>
                  <span className="pillar__title">{d.pillar}</span>
                  <span className="pillar__text">{d.short}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <nav className="about-toc" aria-label="Bo‘lim mundarijasi">
        <div className="container about-toc__inner">
          {ABOUT_NAV.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="about-toc__link">
              <span className="about-toc__n">{s.n}</span>{s.label}
            </a>
          ))}
        </div>
      </nav>

      <main id="asosiy" className="about">
        <Who />
        <Founder />
        <Mission />
        <Methodology />
        <Team />
        <Why />
        <Platform />
        <Numbers />
        <Students />
        <Partners />
        <Future />
        <Programs />
        <Position />
      </main>

      <SiteFooter />
    </>
  );
}

function Head({ n, eyebrow, title, id, aside, children }) {
  return (
    <div className="section-head">
      <div className="section-head__main">
        <span className="eyebrow"><span className="eyebrow__n">{n}</span>{eyebrow}</span>
        <h2 id={id} className="display-2">{title}</h2>
      </div>
      {aside && <p className="lead section-head__aside">{aside}</p>}
      {children}
    </div>
  );
}

function PhotoSlot({ label, className = '', dark = false }) {
  return (
    <div className={`photo-slot ${dark ? 'ph-dark' : 'ph-light'} ${className}`} role="img" aria-label={`Fotosurat joyi: ${label}`}>
      <Icon name="camera" size={20} strokeWidth={1.5} />
      <span>{label}</span>
    </div>
  );
}

/* 01 */
function Who() {
  return (
    <section id="biz-kimmiz" aria-labelledby="who-title" className="section">
      <div className="container stack" style={{ gap: 56 }}>
        <Head n="01" eyebrow="Biz kimmiz?" id="who-title" title="Bilim olishdan professional faoliyatgacha hamroh bo‘ladigan ta’lim maktabi" />

        <div className="split">
          <div className="prose">
            {WHO.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            <div className="stack" style={{ gap: 14 }}>
              <span className="kicker">Kimlar uchun mo‘ljallangan</span>
              <ul className="ticks">
                {WHO.audience.map((a) => (
                  <li key={a}><Icon name="check" size={16} strokeWidth={2} />{a}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="collage">
            <PhotoSlot label="Samarqanddagi amaliy mashg‘ulot" className="collage__big" />
            <PhotoSlot label="Toshkentdagi dars" />
            <PhotoSlot label="Buxoro va Xivadagi amaliyot" />
          </div>
        </div>

        <div className="stack" style={{ gap: 20 }}>
          <span className="kicker">Faoliyatimizning uchta asosiy yo‘nalishi</span>
          <div className="grid-3">
            {WHO.directions.map((d, i) => (
              <article key={d.title} className="card">
                <div className="row-between">
                  <span className="circle circle--ink" aria-hidden="true"><Icon name={d.icon} size={20} strokeWidth={1.6} /></span>
                  <span className="card__n">0{i + 1}</span>
                </div>
                <h3 className="title t-22">{d.title}</h3>
                <p>{d.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="callout">
          <p>{WHO.result}</p>
          <p className="callout__strong">{WHO.closing}</p>
        </div>
      </div>
    </section>
  );
}

/* 02 */
function Founder() {
  return (
    <section id="asoschi" aria-labelledby="founder-title" className="section section--sand">
      <div className="container stack" style={{ gap: 56 }}>
        <Head n="02" eyebrow="Asoschi haqida" id="founder-title" title="Pedagogika, xalqaro turizm va tadbirkorlik — bir insonning tajribasida" />

        <article className="founder">
          <PhotoSlot label="Asoschining professional portreti" className="founder__photo" dark />
          <div className="founder__info">
            <div className="stack" style={{ gap: 8 }}>
              <span className="kicker">{FOUNDER.role}</span>
              <h3 className="founder__name">{FOUNDER.name}</h3>
              <p className="founder__tag">{FOUNDER.tagline}</p>
              <p className="fs-14 muted" style={{ margin: 0 }}>{FOUNDER.orgs} · Università per Stranieri di Perugia</p>
            </div>
            <dl className="stats">
              {FOUNDER.stats.map((s) => (
                <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
              ))}
            </dl>
            <ul className="founder__pillars">
              {FOUNDER.pillars.map((p) => (
                <li key={p.title}>
                  <Icon name={p.icon} size={20} strokeWidth={1.6} />
                  <span className="stack" style={{ gap: 2 }}>
                    <strong>{p.title}</strong>
                    <span>{p.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        <div className="split split--top">
          <div className="prose">
            <span className="kicker">Professional biografiya</span>
            {FOUNDER.bio.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
          <div className="stack" style={{ gap: 18 }}>
            <span className="kicker">Professional faoliyat xronologiyasi</span>
            <ol className="timeline">
              {FOUNDER.timeline.map((t) => (
                <li key={t.year}>
                  <span className="timeline__year">{t.year}</span>
                  <span className="timeline__title">{t.title}</span>
                  <span className="timeline__text">{t.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="grid-2">
          <article className="card">
            <span className="kicker">Xalqaro ta’lim, e’tirof va nashrlar</span>
            <p>{FOUNDER.recognition}</p>
            <div className="book">
              <div className="book__cover ph-dark" aria-hidden="true">
                <span>{FOUNDER.book.year}</span>
              </div>
              <div className="stack" style={{ gap: 6 }}>
                <span className="fs-13 muted">{FOUNDER.book.year} · Antiga Edizioni</span>
                <strong className="book__title" lang="it">{FOUNDER.book.title}</strong>
                <span className="fs-14 muted">{FOUNDER.book.authors}</span>
              </div>
            </div>
            <p className="fs-15">{FOUNDER.book.text}</p>
            <p className="fs-14 muted">Nashriyot: {FOUNDER.book.publisher}. {FOUNDER.book.support}</p>
          </article>
          <article className="card">
            <span className="kicker">Xalqaro turizm va amaliy gidlik</span>
            <p>{FOUNDER.tourism}</p>
            <span className="kicker" style={{ marginTop: 12 }}>Polaris qanday tashkil etilgan?</span>
            <p>{FOUNDER.founding}</p>
            <div className="eco">
              <div className="eco__root"><StarMark size={18} /> POLARIS <span>2023-yilda tashkil etilgan</span></div>
              <div className="eco__branches">
                {FOUNDER.ecosystem.map((e) => (
                  <a key={e.title} href={e.href} target="_blank" rel="noopener noreferrer" className="eco__branch">
                    <strong>{e.title}</strong>
                    <span>{e.text}</span>
                    <span className="eco__link">{e.linkLabel} <Icon name="arrowUpRight" size={14} strokeWidth={1.8} /></span>
                  </a>
                ))}
              </div>
              <div className="eco__result">Ta’lim + amaliyot · {SLOGAN}</div>
            </div>
          </article>
        </div>

        <div className="split split--top">
          <div className="stack" style={{ gap: 18 }}>
            <span className="kicker">Ta’lim falsafasi</span>
            <p className="lead">{FOUNDER.philosophy}</p>
            <ol className="chain" aria-label="Ta’lim zanjiri">
              {[['Bilim', 'Nazariya'], ['Kontekst', 'Turizm'], ['Gid nutqi', 'Muloqot'], ['Amaliyot', 'Tajriba']].map(([a, b]) => (
                <li key={a}><strong>{a}</strong><span>{b}</span></li>
              ))}
            </ol>
          </div>
          <figure className="appeal">
            <Icon name="quote" size={34} className="appeal__mark" />
            <blockquote>{FOUNDER.appeal}</blockquote>
            <figcaption>— {FOUNDER.name}, asoschi</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* 03 */
function Mission() {
  return (
    <section id="missiya" aria-labelledby="mission-title" className="section">
      <div className="container stack" style={{ gap: 56 }}>
        <Head n="03" eyebrow="Missiya va qadriyatlar" id="mission-title" title="Biz faqat kasb o‘rgatmaymiz. Biz yangi imkoniyatlar yaratamiz." />

        <div className="split split--top">
          <div className="prose">
            <span className="kicker">Bizning missiyamiz</span>
            {MISSION.mission.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            <p className="accent-line">{MISSION.missionAccent}</p>
          </div>
          <div className="prose">
            <span className="kicker">Nima uchun Polaris Guides School’ni tashkil etdik?</span>
            {MISSION.why.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
        </div>

        <div className="stack" style={{ gap: 20 }}>
          <span className="kicker">Asosiy qadriyatlarimiz</span>
          <div className="grid-3">
            {MISSION.values.map((v, i) => (
              <details key={v.title} className="card value">
                <summary>
                  <div className="row-between">
                    <span className="circle circle--ink" aria-hidden="true"><Icon name={v.icon} size={20} strokeWidth={1.6} /></span>
                    <span className="card__n">0{i + 1}</span>
                  </div>
                  <h3 className="title t-22">{v.title}</h3>
                  <p>{v.short}</p>
                  <span className="value__more">Batafsil <Icon name="chevronDown" size={16} /></span>
                </summary>
                <p className="value__text">{v.text}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="model">
          <div className="stack" style={{ gap: 18 }}>
            <span className="kicker kicker--gold">Biz qanday mutaxassislarni tayyorlashni istaymiz?</span>
            <p className="model__words">{MISSION.graduateWords.map((w) => <span key={w}>{w}</span>)}</p>
            <p className="lead lead--dark">{MISSION.graduate}</p>
          </div>
          <GuideModel />
        </div>

        <div className="split split--top">
          <div className="prose">
            <span className="kicker">Kelajak haqidagi tasavvurimiz — Vision</span>
            {MISSION.vision.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
          <div className="stack" style={{ gap: 18 }}>
            <span className="kicker">Polaris ta’limining maqsadi</span>
            <ol className="ladder">
              {MISSION.ladder.map((s, i) => (
                <li key={s.title}>
                  <span className="ladder__n">{i + 1}</span>
                  <span className="stack" style={{ gap: 2 }}>
                    <strong>{s.title}</strong>
                    <span>{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="accent-line">Bilimdan — kasbga. Kasbdan — mustaqillikka.</p>
          </div>
        </div>

        <p className="motto">{MISSION.motto}<span>{SLOGAN}</span></p>
      </div>
    </section>
  );
}

function GuideModel() {
  const items = MISSION.guideModel;
  const R = 150;
  const C = 200;
  return (
    <svg className="guide-model" viewBox="0 0 400 400" role="img" aria-label={`Polaris professional gidi: ${items.join(', ')}`}>
      {items.map((label, i) => {
        const a = (Math.PI * 2 * i) / items.length - Math.PI / 2;
        const x = C + R * Math.cos(a);
        const y = C + R * Math.sin(a);
        return <line key={`l${label}`} x1={C} y1={C} x2={x} y2={y} className="guide-model__line" />;
      })}
      <circle cx={C} cy={C} r="70" className="guide-model__core" />
      <text x={C} y={C - 10} className="guide-model__core-text">POLARIS</text>
      <text x={C} y={C + 10} className="guide-model__core-text guide-model__core-text--sm">professional</text>
      <text x={C} y={C + 27} className="guide-model__core-text guide-model__core-text--sm">gidi</text>
      {items.map((label, i) => {
        const a = (Math.PI * 2 * i) / items.length - Math.PI / 2;
        const x = C + R * Math.cos(a);
        const y = C + R * Math.sin(a);
        const [w1, ...rest] = label.split(' ');
        return (
          <g key={label}>
            <circle cx={x} cy={y} r="46" className="guide-model__node" />
            <text x={x} y={y - 3} className="guide-model__text">{w1}</text>
            <text x={x} y={y + 13} className="guide-model__text">{rest.join(' ')}</text>
          </g>
        );
      })}
    </svg>
  );
}

/* 04 */
function Methodology() {
  return (
    <section id="metodologiya" aria-labelledby="method-title" className="section section--sand">
      <div className="container stack" style={{ gap: 56 }}>
        <Head n="04" eyebrow="Ta’lim metodologiyamiz" id="method-title" title={SLOGAN.replace('.', '')} aside={METHOD.intro[0] + ' ' + METHOD.intro[1]} />

        <p className="lead" style={{ maxWidth: 820 }}>{METHOD.intro[2]}</p>

        <div className="method">
          <div className="method__band">
            <span className="kicker kicker--gold">Polaris Educational Methodology</span>
            <ol className="method__flow" aria-label="To‘rt bosqichli formula">
              {METHOD.steps.map((s) => (
                <li key={s.n}>
                  <span className="method__dot">{s.n}</span>
                  <span>{s.title}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid-4">
            {METHOD.steps.map((s) => (
              <article key={s.n} className="card step">
                <div className="row-between">
                  <span className="circle circle--ink" aria-hidden="true"><Icon name={s.icon} size={20} strokeWidth={1.6} /></span>
                  <span className="card__n">{s.n}</span>
                </div>
                <h3 className="title t-22">{s.title}</h3>
                <p className="step__q">{s.question}</p>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="example">
          <div className="stack" style={{ gap: 14 }}>
            <span className="kicker">Metodologiya real misolda</span>
            <h3 className="title t-26">Masalan: Registon majmuasini o‘rganish</h3>
            <PhotoSlot label="Registon · Polaris amaliy darsi" className="example__photo" />
          </div>
          <ol className="example__steps">
            {METHOD.steps.map((s) => (
              <li key={s.n}>
                <span className="example__n">{s.n}</span>
                <span className="stack" style={{ gap: 4 }}>
                  <strong>{s.title}</strong>
                  <span>{s.example}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="callout">
          {METHOD.outro.map((p, i) => <p key={i} className={i ? 'callout__strong' : undefined}>{p}</p>)}
        </div>
      </div>
    </section>
  );
}

/* 05 */
function Team() {
  return (
    <section id="jamoa" aria-labelledby="team-title" className="section">
      <div className="container stack" style={{ gap: 56 }}>
        <Head n="05" eyebrow="Bizning jamoamiz" id="team-title" title="Ekspertlar, mentorlar, instruktorlar va amaliyotchi gidlar" aside={TEAM.intro[0]} />
        <p className="lead" style={{ maxWidth: 820 }}>{TEAM.intro[1]}</p>

        <div className="grid-4">
          {TEAM.roles.map((r) => (
            <article key={r.title} className="card">
              <span className="circle circle--ink" aria-hidden="true"><Icon name={r.icon} size={20} strokeWidth={1.6} /></span>
              <div className="stack" style={{ gap: 4 }}>
                <h3 className="title t-22">{r.title}</h3>
                <span className="kicker">{r.focus}</span>
              </div>
              <p>{r.who}</p>
              <p className="card__task"><strong>Vazifasi:</strong> {r.task}</p>
            </article>
          ))}
        </div>

        <div className="split split--top">
          <div className="stack" style={{ gap: 14 }}>
            <span className="kicker">Jamoa va Polaris metodologiyasi</span>
            <table className="table">
              <thead><tr><th scope="col">Bosqich</th><th scope="col">Mas’ul mutaxassislar</th></tr></thead>
              <tbody>
                {TEAM.stages.map((s) => (
                  <tr key={s.stage}><th scope="row">{s.stage}</th><td>{s.who}</td></tr>
                ))}
              </tbody>
            </table>
            <p className="fs-14 muted" style={{ margin: 0 }}>Bir mutaxassis bir nechta vazifani bajarishi mumkin.</p>
          </div>
          <div className="soon">
            <span className="circle circle--line" aria-hidden="true"><Icon name="users" size={20} strokeWidth={1.6} /></span>
            <strong>Jamoa a’zolarining profillari tez orada</strong>
            <span>Har bir mutaxassisning fotosurati, mutaxassisligi, ish tajribasi va Polarisdagi vazifasi tasdiqlangandan so‘ng shu yerda joylashtiriladi.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 06 */
function Why() {
  return (
    <section id="nima-uchun" aria-labelledby="why-title" className="section section--sand">
      <div className="container stack" style={{ gap: 56 }}>
        <Head n="06" eyebrow="Nima uchun aynan Polaris?" id="why-title" title="Bizning ustunliklarimiz" aside={WHY.intro} />
        <div className="grid-4">
          {WHY.items.map((w, i) => (
            <article key={w.title} className="card">
              <div className="row-between">
                <span className="circle circle--ink" aria-hidden="true"><Icon name={w.icon} size={20} strokeWidth={1.6} /></span>
                <span className="card__n">0{i + 1}</span>
              </div>
              <h3 className="title t-22">{w.title}</h3>
              <p>{w.text}</p>
            </article>
          ))}
        </div>
        <p className="fs-14 muted" style={{ margin: 0 }}>* {WHY.note}</p>
      </div>
    </section>
  );
}

/* 07 */
function Platform() {
  return (
    <section id="platforma" aria-labelledby="platform-title" className="section">
      <div className="container stack" style={{ gap: 56 }}>
        <Head n="07" eyebrow="Polaris raqamli ta’lim platformasi" id="platform-title" title="Uzluksiz bilim va kasbiy rivojlanish muhiti" aside={PLATFORM.intro[0]} />

        <div className="split split--top">
          <div className="prose">
            {PLATFORM.intro.slice(1).map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            <div className="btn-row">
              <Link to="/kirish" className="btn btn--ink"><Icon name="user" size={16} />Shaxsiy kabinetga kirish</Link>
            </div>
          </div>
          <div className="cabinet-mock" aria-label="Shaxsiy kabinet — konseptual maket">
            <div className="cabinet-mock__top">
              <span className="kicker kicker--gold">Shaxsiy kabinet · konsepsiya</span>
              <span className="fs-13" style={{ color: 'var(--on-dark-2)' }}>576 akademik soat · 8 modul</span>
            </div>
            <ul className="cabinet-mock__list">
              {PLATFORM.cabinet.modules.map((m, i) => (
                <li key={m}><span className="cabinet-mock__i">{i + 1}</span>{m}</li>
              ))}
            </ul>
            <div className="cabinet-mock__nav">
              {PLATFORM.cabinet.nav.map((n) => <span key={n}>{n}</span>)}
            </div>
          </div>
        </div>

        <div className="grid-4">
          {PLATFORM.features.map((f) => (
            <article key={f.title} className={`card${f.planned ? ' card--planned' : ''}`}>
              <div className="row-between">
                <span className="circle circle--ink" aria-hidden="true"><Icon name={f.icon} size={20} strokeWidth={1.6} /></span>
                {f.planned && <span className="status status--soon">Rejalashtirilmoqda</span>}
              </div>
              <h3 className="title t-22">{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>

        <div className="ai">
          <div className="stack" style={{ gap: 16 }}>
            <div className="row-between" style={{ alignItems: 'center' }}>
              <span className="kicker kicker--gold">Polaris AI Mentor</span>
              <span className="status status--soon status--dark">Rejalashtirilmoqda</span>
            </div>
            <p className="lead lead--dark">{PLATFORM.ai.text}</p>
          </div>
          <div className="ai__flow">
            {PLATFORM.ai.flow.map((f) => (
              <span key={f} className="ai__node">{f}</span>
            ))}
            <ul className="ai__list">
              {PLATFORM.ai.abilities.map((a) => <li key={a}><Icon name="sparkle" size={14} />{a}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 08 */
function Numbers() {
  return (
    <section id="raqamlar" aria-labelledby="numbers-title" className="section numbers">
      <StarTrails variant="cta" className="numbers__trails" />
      <div className="container stack" style={{ gap: 48, position: 'relative' }}>
        <Head n="08" eyebrow="Polaris raqamlarda" id="numbers-title" title="Aniq va tekshirilgan ko‘rsatkichlar" />
        <dl className="numbers__grid">
          {NUMBERS.map((s) => (
            <div key={s.label}><dd>{s.value}</dd><dt>{s.label}</dt></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* 09 */
function Students() {
  return (
    <section id="oquvchilar" aria-labelledby="students-title" className="section">
      <div className="container stack" style={{ gap: 48 }}>
        <Head n="09" eyebrow="O‘quvchilarimiz — bizning natijamiz" id="students-title" title="O‘quvchilarimizning kasbiy yo‘li — o‘z so‘zlari bilan" aside={STUDENTS.intro[0]} />
        <div className="split">
          <div className="prose">
            <p>{STUDENTS.intro[1]}</p>
            <ul className="ticks">
              {STUDENTS.topics.map((t) => <li key={t}><Icon name="check" size={16} strokeWidth={2} />{t}</li>)}
            </ul>
          </div>
          <div className="video-soon ph-dark">
            <span className="circle" aria-hidden="true"><Icon name="play" size={22} style={{ marginLeft: 3 }} /></span>
            <strong>Video intervyular tez orada</strong>
            <span>O‘quvchilarning roziligi bilan joylashtiriladi</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 10 */
function Partners() {
  return (
    <section id="hamkorlar" aria-labelledby="partners-title" className="section section--sand">
      <div className="container stack" style={{ gap: 56 }}>
        <Head n="10" eyebrow="Hamkorlarimiz va professional hamjamiyat" id="partners-title" title="Turizm sohasi bilan birgalikda rivojlanamiz" aside={PARTNERS.intro[0]} />
        <p className="lead" style={{ maxWidth: 820 }}>{PARTNERS.intro[1]}</p>

        <div className="grid-4">
          {PARTNERS.directions.map((d) => (
            <article key={d.title} className="card">
              <span className="circle circle--ink" aria-hidden="true"><Icon name={d.icon} size={20} strokeWidth={1.6} /></span>
              <h3 className="title t-22">{d.title}</h3>
              <p>{d.text}</p>
            </article>
          ))}
        </div>

        <div className="community">
          <div className="stack" style={{ gap: 16 }}>
            <span className="kicker kicker--gold">Professional hamjamiyat</span>
            <h3 className="community__name">{PARTNERS.community.name}</h3>
            <p className="lead lead--dark">{PARTNERS.community.text}</p>
            <p className="fs-15" style={{ margin: 0, color: 'var(--on-dark)' }}>{PARTNERS.intro[2]}</p>
          </div>
          <div className="stack" style={{ gap: 14 }}>
            <span className="kicker kicker--gold">Taklif etilayotgan yo‘nalishlar</span>
            <ul className="community__list">
              {PARTNERS.community.items.map((i) => <li key={i}><Icon name="star" size={12} />{i}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 11 */
function Future() {
  return (
    <section id="kelajak" aria-labelledby="future-title" className="section">
      <div className="container stack" style={{ gap: 56 }}>
        <Head n="11" eyebrow="Kelajakdagi maqsadlarimiz" id="future-title" title="Gidlik kursidan — professional gidlik ekotizimiga" />
        <div className="split">
          <div className="prose">
            {FUTURE.intro.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
          <Ecosystem />
        </div>
        <ol className="directions">
          {FUTURE.directions.map((d, i) => (
            <li key={d.title}>
              <span className="circle circle--ink" aria-hidden="true"><Icon name={d.icon} size={18} strokeWidth={1.6} /></span>
              <span className="stack" style={{ gap: 4 }}>
                <strong>{i + 1}. {d.title}</strong>
                <span>{d.text}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="fs-14 muted" style={{ margin: 0 }}>Yo‘nalishlar kelajakdagi maqsadlar sifatida berilgan.</p>
      </div>
    </section>
  );
}

function Ecosystem() {
  const items = FUTURE.directions;
  const C = 220;
  const R = 160;
  return (
    <svg className="ecosystem" viewBox="0 0 440 440" role="img" aria-label={`Polaris ekotizimi: ${items.map((d) => d.short).join(', ')}`}>
      <circle cx={C} cy={C} r={R} className="ecosystem__orbit" />
      {items.map((d, i) => {
        const a = (Math.PI * 2 * i) / items.length - Math.PI / 2;
        return <line key={`l${d.short}`} x1={C} y1={C} x2={C + R * Math.cos(a)} y2={C + R * Math.sin(a)} className="ecosystem__line" />;
      })}
      <circle cx={C} cy={C} r="62" className="ecosystem__core" />
      <text x={C} y={C - 4} className="ecosystem__core-text">POLARIS</text>
      <text x={C} y={C + 14} className="ecosystem__core-text ecosystem__core-text--sm">Guides School</text>
      {items.map((d, i) => {
        const a = (Math.PI * 2 * i) / items.length - Math.PI / 2;
        const x = C + R * Math.cos(a);
        const y = C + R * Math.sin(a);
        const words = d.short.split(' ');
        return (
          <g key={d.short}>
            <circle cx={x} cy={y} r="44" className="ecosystem__node" />
            {words.length === 1
              ? <text x={x} y={y + 5} className="ecosystem__text">{words[0]}</text>
              : <>
                  <text x={x} y={y - 3} className="ecosystem__text">{words[0]}</text>
                  <text x={x} y={y + 13} className="ecosystem__text">{words.slice(1).join(' ')}</text>
                </>}
          </g>
        );
      })}
    </svg>
  );
}

/* 12 */
function Programs() {
  const { main } = PROGRAMS;
  return (
    <section id="dasturlar" aria-labelledby="programs-title" className="section section--sand">
      <div className="container stack" style={{ gap: 56 }}>
        <Head n="12" eyebrow="Bizning ta’lim dasturlarimiz" id="programs-title" title="Akademik katalog" aside={PROGRAMS.intro[0]}>
        </Head>
        <p className="lead" style={{ maxWidth: 860 }}>{PROGRAMS.intro[1]}</p>

        <dl className="catalog">
          {PROGRAMS.catalog.map((c) => (
            <div key={c.label}><dd>{c.value}</dd><dt>{c.label}</dt></div>
          ))}
        </dl>

        <article className="program">
          <div className="program__media">
            {main.cities.map((c) => <PhotoSlot key={c} label={c} />)}
          </div>
          <div className="program__body">
            <div className="row-between" style={{ alignItems: 'center' }}>
              <span className="kicker">{main.kicker}</span>
              <span className="status status--open">Asosiy dastur</span>
            </div>
            <h3 className="title program__title">{main.title}</h3>
            <ul className="program__meta">
              <li><Icon name="clock" size={16} />{main.hours}</li>
              <li><Icon name="layers" size={16} />{main.modulesCount}</li>
              <li><Icon name="book" size={16} />{main.topics}</li>
            </ul>
            <p>{main.text}</p>
            <p className="program__cities">{main.cities.join(' · ')}</p>
            <details className="modules">
              <summary>Akademik dastur — modullar va soatlar <Icon name="chevronDown" size={18} /></summary>
              <table className="table">
                <thead><tr><th scope="col">Modul</th><th scope="col" className="num">Soat</th></tr></thead>
                <tbody>
                  {main.modules.map((m, i) => (
                    <tr key={m.title}><td>{i + 1}. {m.title}</td><td className="num">{m.hours}</td></tr>
                  ))}
                </tbody>
                <tfoot><tr><th scope="row">Jami</th><td className="num">{main.modules.reduce((s, m) => s + m.hours, 0)}</td></tr></tfoot>
              </table>
            </details>
          </div>
        </article>

        <div className="stack" style={{ gap: 20 }}>
          <div className="row-between" style={{ flexWrap: 'wrap' }}>
            <span className="kicker">Hududiy ixtisoslashuv kurslari</span>
            <span className="fs-14 muted">Har biri: {PROGRAMS.regionalMeta}</span>
          </div>
          <div className="grid-2">
            {PROGRAMS.regional.map((r) => (
              <article key={r.title} className="card region">
                <PhotoSlot label={r.place} className="region__photo" />
                <div className="row-between" style={{ alignItems: 'center' }}>
                  <span className="fs-13 muted">1 oy · 90 soat</span>
                  <span className="status status--soon">Tez kunda</span>
                </div>
                <h3 className="title t-22">{r.title}</h3>
                <p>{r.text}</p>
              </article>
            ))}
          </div>
        </div>

        <details className="modules modules--card">
          <summary>Hududiy kurslarning umumiy strukturasi (taklif) <Icon name="chevronDown" size={18} /></summary>
          <table className="table">
            <thead><tr><th scope="col">Modul</th><th scope="col" className="num">Soat</th></tr></thead>
            <tbody>
              {PROGRAMS.regionalModules.map((m, i) => (
                <tr key={m.title}><td>{i + 1}. {m.title}</td><td className="num">{m.hours}</td></tr>
              ))}
            </tbody>
            <tfoot><tr><th scope="row">Jami</th><td className="num">{PROGRAMS.regionalModules.reduce((s, m) => s + m.hours, 0)}</td></tr></tfoot>
          </table>
          <p className="fs-14 muted" style={{ margin: '12px 0 0' }}>Modullar bo‘yicha soatlar taqsimoti yakuniy tasdiqlanadi.</p>
        </details>
      </div>
    </section>
  );
}

function Position() {
  return (
    <section aria-labelledby="position-title" className="section position">
      <StarTrails variant="cta" className="apply__trails" />
      <div className="container stack" style={{ gap: 40, position: 'relative', alignItems: 'center', textAlign: 'center' }}>
        <span className="eyebrow"><Icon name="star" />Polaris ekotizimi</span>
        <h2 id="position-title" className="display-2" style={{ maxWidth: 820 }}>{SLOGAN}</h2>
        <p className="lead" style={{ maxWidth: 720 }}>{POSITION.text}</p>
        <div className="grid-3" style={{ width: '100%' }}>
          {POSITION.items.map((p) => (
            <article key={p.title} className="card" style={{ alignItems: 'center' }}>
              <span className="circle circle--ink" aria-hidden="true"><Icon name={p.icon} size={20} strokeWidth={1.6} /></span>
              <h3 className="title t-22">{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
        <div className="hero__ctas">
          <Link to="/#ariza" className="btn btn--lg btn--accent btn-hero">
            <span className="btn-hero__label">Ariza qoldirish</span>
            <span className="btn-hero__icon" aria-hidden="true"><Icon name="arrowRight" size={18} strokeWidth={1.8} /></span>
          </Link>
          <a href="#dasturlar" className="btn btn--lg btn--outline">Ta’lim dasturlari</a>
        </div>
      </div>
    </section>
  );
}
