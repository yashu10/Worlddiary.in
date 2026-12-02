'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { EASE, Heading, Reveal, useAllowMotion } from './Motion';
import Icon from './Icons';

const STEPS = [
  ['Choose a category', 'The customer picks what they need.'],
  ['See shops nearby', 'Shops in the chosen area show up.'],
  ['Check the badge', 'A Verified badge shows the shop was checked.'],
  ['Call or WhatsApp', 'One tap reaches the shop directly.'],
  ['The shop owner sees it', 'Views and taps show up on the owner dashboard.'],
];

const CATS = ['Grocery', 'Salon', 'Pharmacy', 'Food', 'Hardware', 'Mobiles'];
const SHOPS = [['Sample Grocery', 'Navrangpura · 350 m'], ['Sample Daily Mart', 'Navrangpura · 600 m'], ['Sample Provision', 'Navrangpura · 1.1 km']];
const STEP_MS = 3000;

function Screen({ step }) {
  if (step === 0) {
    return (
      <>
        <p className="jm-title">What do you need?</p>
        <div className="jm-cats">{CATS.map((c, i) => <span key={c} className={i === 0 ? 'is-picked' : ''}>{c}</span>)}</div>
      </>
    );
  }
  if (step === 1) {
    return (
      <>
        <p className="jm-title">Grocery near you</p>
        {SHOPS.map(([name, where], i) => (
          <motion.div className="jm-shop" key={name} initial={{ opacity: 0, x: 26 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.18, ease: EASE }}>
            <span className="tile"><Icon name="shop" size={20} /></span>
            <span><b>{name}</b><small>{where}</small></span>
          </motion.div>
        ))}
      </>
    );
  }
  return (
    <>
      <div className="jm-hero"><span className="tile tile-lg"><Icon name="shop" size={26} /></span></div>
      <p className="jm-title">Sample Grocery</p>
      <p className="jm-sub">Navrangpura · 350 m · Open now</p>
      <motion.span className="chip chip-line jm-badge" initial={{ scale: step === 2 ? 0 : 1 }} animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.25 }}>✓ Verified</motion.span>
      <div className="jm-actions">
        <span className={`chip chip-gold ${step === 3 ? 'jm-tap' : ''}`}>Call</span>
        <span className="chip chip-dark">WhatsApp</span>
      </div>
      {step >= 3 && <motion.p className="jm-toast" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>Calling the shop…</motion.p>}
    </>
  );
}

function Stat({ label, value, hot }) {
  return (
    <div className={`jm-stat ${hot ? 'is-hot' : ''}`}>
      <small>{label}</small>
      <motion.b key={value} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{value}</motion.b>
      {hot && <motion.em initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>+1</motion.em>}
    </div>
  );
}

/** Customer ki search se dukaandaar ke dashboard tak, ek chalti kahani. */
export default function Journey() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [paused, setPaused] = useState(false); // mouse upar ho to ruk jaye
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.35 });
  const allow = useAllowMotion();
  const running = allow && playing && inView && !paused;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % STEPS.length), STEP_MS);
    return () => clearTimeout(t);
  }, [running, step]);

  const choose = (i) => { setStep(i); setPlaying(false); };
  const views = 24 + (step >= 2 ? 1 : 0);
  const calls = 6 + (step >= 3 ? 1 : 0);

  return (
    <section className="section section-alt" id="how">
      <div className="wrap">
        <Heading eyebrow="SEE IT WORK" title="From a search to a call."
          sub="Follow one customer, and see what the shop owner sees." />
        <div className="journey" ref={ref}>
          <Reveal className="jm-steps">
            <ol>
              {STEPS.map(([title, text], i) => (
                <li key={title}>
                  <button type="button" aria-pressed={i === step} className={i === step ? 'is-on' : i < step ? 'is-done' : ''} onClick={() => choose(i)}>
                    <i>{i < step ? '✓' : i + 1}</i>
                    <span><b>{title}</b><small>{text}</small></span>
                    {i === step && running && <em className="jm-bar" style={{ animationDuration: `${STEP_MS}ms` }} />}
                  </button>
                </li>
              ))}
            </ol>
            {allow && (
              <button type="button" className="jm-play" onClick={() => setPlaying(!playing)}>
                {playing ? '❚❚ Pause' : '▶ Play'}
              </button>
            )}
          </Reveal>

          <Reveal className="jm-stage" delay={0.15}>
            <div className="jm-device" onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)} onPointerLeave={() => setPaused(false)}>
              <p className="jm-label">CUSTOMER’S PHONE</p>
              <div className="jm-phone">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div className="jm-screen" key={Math.min(step, 4) >= 2 ? 'shop' : step}
                    initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
                    <Screen step={step} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            <span className={`jm-link ${step >= 2 ? 'is-live' : ''}`} aria-hidden="true"><i /></span>
            <div className={`jm-owner ${step === 4 ? 'is-focus' : ''}`}>
              <p className="jm-label">SHOP OWNER’S DASHBOARD</p>
              <b className="jm-owner-name">Sample Grocery</b>
              <Stat label="Profile views" value={views} hot={step >= 2} />
              <Stat label="Call taps" value={calls} hot={step >= 3} />
              <Stat label="WhatsApp taps" value={3} />
            </div>
          </Reveal>
        </div>
        <p className="note">Sample shops and numbers, shown to explain how it works.</p>
      </div>
    </section>
  );
}
