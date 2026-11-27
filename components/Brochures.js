'use client';
import { BROCHURES } from '@/lib/site';
import { Heading, Reveal, spotlight } from './Motion';
import DownloadButton from './DownloadButton';

export default function Brochures() {
  return (
    <section className="section section-alt brochure-section" id="brochures">
      <div className="wrap">
        <Heading eyebrow="BROCHURES" title="Read or share our brochures."
          sub="Two pages each. Download the PDF or just view it." />
        <ul className="brochures">
          {BROCHURES.map((b, i) => (
            <li key={b.id}>
              <Reveal delay={i * 0.12} className="cell">
                <article className="brochure spot" onPointerMove={spotlight}>
                  <a className="brochure-cover" href={b.file} target="_blank" rel="noopener" aria-label={`View ${b.title} brochure`}>
                    <img src={`/brochures/${b.id}.webp`} alt={`Cover of the World Diary brochure ${b.title.toLowerCase()}`}
                      width="640" height="906" loading="lazy" decoding="async" />
                  </a>
                  <div className="brochure-body">
                    <h3>{b.title}</h3>
                    <p>{b.text}</p>
                    <div className="brochure-actions">
                      <DownloadButton file={b.file} label={`Download ${b.title} brochure`}>Download</DownloadButton>
                      <a className="btn btn-ghost" href={b.file} target="_blank" rel="noopener"
                        aria-label={`View ${b.title} brochure (PDF, opens in a new tab)`}>View</a>
                    </div>
                    <small>PDF · {b.size}</small>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
