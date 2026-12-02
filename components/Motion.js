'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, animate, useInView, useReducedMotion } from 'motion/react';

export const EASE = [0.22, 1, 0.36, 1];

/** Scroll karne par neeche se upar aata hai. */
export function Reveal({ children, delay = 0, y = 32, className, ...rest }) {
  return (
    <motion.div
      className={`reveal ${className || ''}`}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function Heading({ eyebrow, title, sub, left }) {
  return (
    <Reveal className={`head ${left ? 'head-left' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {sub && <p className="sub">{sub}</p>}
    </Reveal>
  );
}

/** Apne aap chalne wali animations: "reduce motion" on ho to band (?motion=full se chalu). */
export function useAllowMotion() {
  const prefersReduce = useReducedMotion();
  const [allow, setAllow] = useState(false);

  useEffect(() => {
    // ?motion=full wala nishaan Providers lagata hai, isliye ek pal baad padhte hain
    const t = setTimeout(() => setAllow(!prefersReduce || document.documentElement.dataset.motion === 'full'), 0);
    return () => clearTimeout(t);
  }, [prefersReduce]);

  return allow;
}

/** Number 0 se value tak ginta hai. */
export function CountUp({ to, prefix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const prefersReduce = useReducedMotion();
  const reduce = prefersReduce && typeof document !== 'undefined' && document.documentElement.dataset.motion !== 'full';
  const [n, setN] = useState(to);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, { duration: 1.4, ease: EASE, onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return <span ref={ref}>{prefix}{n}</span>;
}

/** Cursor ke saath gold roshni (CSS variables --mx, --my). */
export function spotlight(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}
