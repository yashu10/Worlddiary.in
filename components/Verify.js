'use client';
import { motion } from 'motion/react';
import { Heading, Reveal, spotlight } from './Motion';
import Icon from './Icons';

const STEPS = [
  ['shop', 'Shop is registered', 'Shop details are added by the owner or an agent.'],
  ['agent', 'Agent visits', 'A local agent goes to the shop.'],
  ['doc', 'Documents checked', 'Shop documents are checked during the visit.'],
  ['shield', 'Badge goes live', 'Customers see the Verified badge on the shop.'],
];

export default function Verify() {
  return (
    <section className="section">
      <div className="wrap">
        <Heading eyebrow="TRUST" title="How a shop gets verified."
          sub="No claim without a check. This is what happens before a shop shows the Verified badge." />
        <div className="timeline" aria-hidden="true">
          <motion.span className="track" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }}
            viewport={{ once: true }} transition={{ duration: 1.8, ease: 'easeInOut' }} />
          {STEPS.map(([, title], i) => (
            <span className="node-cell" key={title}>
              <motion.span className="node-pop" initial={{ scale: 0 }} whileInView={{ scale: 1 }}
                viewport={{ once: true }} transition={{ delay: i * 0.55, type: 'spring', stiffness: 300, damping: 16 }}>
                <span className={`node ${i === 3 ? 'node-last' : ''}`} />
              </motion.span>
            </span>
          ))}
        </div>
        <ol className="grid-4">
          {STEPS.map(([icon, title, text], i) => (
            <li key={title}>
              <Reveal delay={i * 0.25} className="cell">
                <article className={`vcard spot ${i === 3 ? 'vcard-last' : ''}`} onPointerMove={spotlight}>
                  <span className="tile tile-md"><Icon name={icon} /></span>
                  <p className="step-no">STEP {i + 1}</p>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
