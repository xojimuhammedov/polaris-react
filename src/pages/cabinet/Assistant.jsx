import { useEffect, useRef, useState } from 'react';
import Seo from '../../seo/Seo.jsx';
import Icon from '../../components/Icon.jsx';
import CabinetLayout, { PageTop } from '../../components/CabinetLayout.jsx';
import { AI_CHAT, AI_SUGGESTIONS } from '../../data/course.js';

const MODES = [
  { id: 'qa', label: 'Savol-javob', hint: 'Dars materiallari bo‘yicha savol bering — javob manbasi bilan.' },
  { id: 'tourist', label: 'Turist roli', hint: 'AI turist bo‘lib savol beradi, siz gid sifatida javob berasiz.' }
];
const DEMO_REPLY = 'Bu demo ko‘rinish. Platforma ishga tushganda AI yordamchi ustoz tasdiqlagan kurs materiallariga tayanib javob beradi va manbani ko‘rsatadi.';

export default function Assistant() {
  const [mode, setMode] = useState('qa');
  const [msgs, setMsgs] = useState(AI_CHAT);
  const [text, setText] = useState('');
  const endRef = useRef(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [msgs]);

  const send = (value) => {
    const q = value.trim();
    if (!q) return;
    setMsgs((m) => [...m, { from: 'me', text: q }, { from: 'ai', text: DEMO_REPLY, demo: true }]);
    setText('');
  };

  return (
    <>
      <Seo title="AI yordamchi" path="/kabinet/ai-yordamchi" noindex />
      <CabinetLayout>
        <PageTop title="AI yordamchi" text="O‘qish davomida savol bering yoki turist bilan suhbatni mashq qiling." />

        <div className="cols">
          <section className="cols__main ai-box" aria-label="AI bilan suhbat">
            <div className="ai-box__head">
              <div className="segmented" role="group" aria-label="Rejim" style={{ flex: '0 1 360px' }}>
                {MODES.map((m) => (
                  <button key={m.id} type="button" aria-pressed={mode === m.id} onClick={() => setMode(m.id)}>{m.label}</button>
                ))}
              </div>
              <p className="fs-14 muted" style={{ margin: 0 }}>{MODES.find((m) => m.id === mode).hint}</p>
            </div>

            <div className="ai-box__log" aria-live="polite">
              {mode === 'tourist' && (
                <div className="bubble bubble--ai">
                  <span><strong>Turist:</strong> Excuse me, why are there three madrasahs on Registan square?</span>
                </div>
              )}
              {msgs.map((m, i) => (
                <div key={i} className={`bubble ${m.from === 'me' ? 'bubble--me' : 'bubble--ai'}`}>
                  <span>{m.text}</span>
                  {m.source && <span className="source-chip"><Icon name="doc" size={13} strokeWidth={1.6} />Manba: {m.source}</span>}
                  {m.demo && <span className="source-chip"><Icon name="sparkle" size={13} strokeWidth={1.6} />Demo</span>}
                </div>
              ))}
              <span ref={endRef} />
            </div>

            <form className="chat-input" onSubmit={(e) => { e.preventDefault(); send(text); }}>
              <label htmlFor="ai-ask" className="sr-only">AI yordamchiga xabar</label>
              <input id="ai-ask" type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder={mode === 'qa' ? 'Savolingizni yozing…' : 'Gid sifatida javob bering…'} />
              <button type="submit" className="icon-btn icon-btn--ink" aria-label="Yuborish">
                <Icon name="arrowUp" size={18} strokeWidth={1.8} />
              </button>
            </form>
          </section>

          <div className="cols__side">
            <section className="panel" aria-labelledby="sug-title" style={{ gap: 12 }}>
              <h2 id="sug-title" className="title t-22">Tez savollar</h2>
              <ul className="sug-list">
                {AI_SUGGESTIONS.map((s) => (
                  <li key={s}>
                    <button type="button" onClick={() => send(s)}>
                      <span>{s}</span><Icon name="arrowUpRight" size={15} strokeWidth={1.7} />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
            <section className="panel panel--sand" aria-labelledby="rule-title" style={{ gap: 10 }}>
              <span className="circle circle--ink" aria-hidden="true"><Icon name="check" size={20} strokeWidth={1.8} /></span>
              <h2 id="rule-title" className="title t-22">Qanday ishlaydi</h2>
              <p className="fs-15 muted" style={{ margin: 0, lineHeight: 1.6 }}>
                AI faqat ustoz tasdiqlagan materiallarga tayanadi. Materiallarda javob bo‘lmasa, buni ochiq aytadi. Yakuniy bahoni har doim ustoz qo‘yadi.
              </p>
            </section>
          </div>
        </div>
      </CabinetLayout>
    </>
  );
}
