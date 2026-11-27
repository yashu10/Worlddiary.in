'use client';
import { useState } from 'react';
import { BROCHURES } from '@/lib/site';
import { Reveal } from './Motion';
import DownloadButton from './DownloadButton';

/** Ek badi cover saamne, baaki do peeche. Naam ya peeche wali cover par click karne se brochure badalta hai. */
export default function Brochures() {
  const [active, setActive] = useState(0);
  const total = BROCHURES.length;
  const current = BROCHURES[active];

  return (
    <section className="section section-alt brochure-section" id="brochures">
      <div className="wrap showcase">
        <Reveal className="show-head">
          <p className="eyebrow">BROCHURES</p>
          <h2>Read or share our brochures.</h2>
          <p className="show-sub">Two pages each. Pick one, then download or view it.</p>
        </Reveal>

        <div className="show-tabs">
          {BROCHURES.map((b, i) => (
            <button type="button" key={b.id} className={`show-tab ${i === active ? 'is-active' : ''}`}
              aria-pressed={i === active} onClick={() => setActive(i)}>
              <b>{b.title}</b>
              <span>{b.text}</span>
            </button>
          ))}
        </div>

        <div className="show-stage">
          {BROCHURES.map((b, i) => {
            const place = ['front', 'right', 'left'][(i - active + total) % total];
            const isFront = place === 'front';
            // Har cover link hi rehti hai (taaki badalte waqt animation chale); peeche wali sirf saamne aati hai.
            const pick = (e) => {
              if (isFront) return;
              e.preventDefault();
              setActive(i);
            };
            return (
              <a key={b.id} className={`show-cover is-${place}`} href={b.file} target="_blank" rel="noopener" onClick={pick}
                aria-label={isFront ? `View ${b.title} brochure (PDF, opens in a new tab)` : `Show ${b.title} brochure`}>
                <img src={`/brochures/${b.id}.webp`} alt={`Cover of the World Diary brochure ${b.title.toLowerCase()}`}
                  width="900" height="1273" loading="lazy" decoding="async" />
              </a>
            );
          })}
        </div>

        <div className="show-actions">
          <DownloadButton file={current.file} label={`Download ${current.title} brochure`}>Download PDF</DownloadButton>
          <a className="btn btn-ghost" href={current.file} target="_blank" rel="noopener"
            aria-label={`View ${current.title} brochure (PDF, opens in a new tab)`}>View</a>
          <small>{current.title} · PDF · {current.size}</small>
        </div>
      </div>
    </section>
  );
}
