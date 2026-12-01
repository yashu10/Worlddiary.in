'use client';
import { useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useMotionValueEvent } from 'motion/react';
import { NAV, SITE } from '@/lib/site';

export default function Header({ base = '' }) {
  // Doosre page (jaise /register) se home ke sections par jaane ke liye base = '/'
  const to = (href) => (href.startsWith('#') ? base + href : href);
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  useMotionValueEvent(scrollY, 'change', (v) => setSolid(v > 12));

  return (
    <header className={`header ${solid || open ? 'header-solid' : ''}`}>
      <div className="wrap nav">
        <a className="brand" href={base || '#top'}>
          <img src="/logo.svg" alt="" /><span>World Diary</span>
        </a>
        <nav className="links" aria-label="Main">
          {NAV.map(([label, id]) => <a key={id} href={to(`#${id}`)}>{label}</a>)}
        </nav>
        <div className="nav-actions">
          <a className="btn btn-ghost" href={to(SITE.links.shopLogin)}>Shop login</a>
          <a className="btn btn-gold" href={to('#download')}>Download app</a>
        </div>
        <button type="button" className={`burger ${open ? 'is-open' : ''}`} aria-label="Menu"
          aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /><i /></button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav className="mobile-menu" aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
            <div className="wrap">
              {NAV.map(([label, id]) => <a key={id} href={to(`#${id}`)} onClick={() => setOpen(false)}>{label}</a>)}
              <a href={to('#agent')} onClick={() => setOpen(false)}>Become an agent</a>
              <a href={to('#brochures')} onClick={() => setOpen(false)}>Brochures</a>
              <a className="btn btn-gold" href={to('#download')} onClick={() => setOpen(false)}>Download app</a>
              <a className="btn btn-ghost" href={to(SITE.links.shopLogin)} onClick={() => setOpen(false)}>Shop login</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      <motion.span className="progress" style={{ scaleX: progress }} />
    </header>
  );
}
