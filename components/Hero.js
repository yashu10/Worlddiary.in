'use client';
import { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { SITE } from '@/lib/site';
import { EASE } from './Motion';
import Icon from './Icons';
import Phone from './Phone';
import StoreButtons from './StoreButtons';

const rise = (delay) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

function Words({ text, from, className }) {
  return text.split(' ').map((w, i) => (
    <span className="word" key={w + i}>
      <motion.span className={className} initial={{ y: '110%' }} animate={{ y: 0 }}
        transition={{ duration: 0.9, delay: from + i * 0.08, ease: EASE }}>{w}</motion.span>{' '}
    </span>
  ));
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 18 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 18 });

  const tilt = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section className="hero" id="top" ref={ref} onPointerMove={tilt} onPointerLeave={() => { mx.set(0); my.set(0); }}>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <motion.p className="eyebrow reveal" {...rise(0.05)}>YOUR LOCAL SHOP DIARY · {SITE.city.toUpperCase()}</motion.p>
          <h1 aria-label="Find a trusted shop near you.">
            <span aria-hidden="true">
              <Words text="Find a trusted" from={0.15} /><br />
              <Words text="shop" from={0.4} /><Words text="near you." from={0.48} className="gold-text" />
            </span>
          </h1>
          <motion.p className="lead reveal" {...rise(0.65)}>
            Search by area and category, see today’s offers, and call or WhatsApp the shop directly.
          </motion.p>
          <motion.div className="reveal" {...rise(0.78)}><StoreButtons /></motion.div>
          <motion.a className="owner-link reveal" href="#owners" {...rise(0.9)}>
            Own a shop? List it on World Diary <span>→</span>
          </motion.a>
        </div>

        <motion.div className="hero-visual" style={{ y: phoneY }}>
          <div className="glow" />
          <span className="ring ring-1" /><span className="ring ring-2" />
          <motion.div className="hero-tilt" style={{ rotateX, rotateY }}
            initial={{ opacity: 0, y: 90 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.3, ease: EASE }}>
            <Phone screen="home" alt="World Diary app home screen" className="phone-hero" />
          </motion.div>
          <motion.div className="float float-1" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2, duration: 0.7, ease: EASE }}>
            <div className="float-card bob">
              <span className="tile"><Icon name="shield" size={20} /></span>
              <span><b>Verified shop</b><small>Checked by an agent</small></span>
            </div>
          </motion.div>
          <motion.div className="float float-2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.45, duration: 0.7, ease: EASE }}>
            <div className="float-card bob bob-late">
              <span className="tile"><Icon name="tag" size={20} /></span>
              <span><b>Offer near you</b><small>New offer published</small></span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
