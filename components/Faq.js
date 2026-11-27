'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS, SITE } from '@/lib/site';
import { Heading, Reveal } from './Motion';

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section" id="faq">
      <div className="wrap faq">
        <div className="faq-head"><Heading eyebrow="FAQ" title="Common questions." left /></div>
        <Reveal className="faq-list">
          {FAQS.map(([q, a], i) => (
            <div className="faq-item" key={q}>
              <h3>
                <button type="button" aria-expanded={open === i} aria-controls={`faq-${i}`}
                  onClick={() => setOpen(open === i ? -1 : i)}>
                  {q}<span className={`plus ${open === i ? 'is-open' : ''}`} />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div id={`faq-${i}`} className="faq-answer" initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }}>
                    <p>{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </Reveal>
        <Reveal className="faq-help">
          <div className="help">
            <h3>Still have a question?</h3>
            <p>Write to our support team and tell us your shop or area.</p>
            <a className="btn btn-gold" href={`mailto:${SITE.contact.email}`}>Email support →</a>
            <small>{SITE.contact.email}</small>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
