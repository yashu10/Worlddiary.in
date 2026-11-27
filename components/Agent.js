'use client';
import { SITE, AGENT_LEVELS } from '@/lib/site';
import { Reveal, spotlight } from './Motion';
import Icon from './Icons';
import DownloadButton from './DownloadButton';

export default function Agent() {
  const { email, phone } = SITE.contact;
  const mail = `mailto:${email}?subject=${encodeURIComponent('Application: World Diary agent')}`;

  return (
    <section className="section section-alt" id="agent">
      <div className="wrap">
        <div className="panel agent">
          <Reveal className="agent-copy">
            <p className="eyebrow">JOIN OUR FIELD TEAM</p>
            <h2>Become a World Diary agent.</h2>
            <p className="agent-lead">Help local shops get found. Add them to World Diary, check their details and support them in your area.</p>
            <p className="agent-note"><b>Earn commission</b> on qualifying payments from your shops. Ask our team for the rate and terms.</p>
            <p className="agent-apply">Apply now. Call or email us.</p>
            <div className="agent-actions">
              <a className="btn btn-gold btn-lg" href={`tel:${phone.replace(/\s/g, '')}`}><Icon name="call" size={18} />Call to apply</a>
              <a className="btn btn-ghost btn-lg" href={mail}><Icon name="mail" size={18} />Email to apply</a>
            </div>
            <p className="agent-contact">{phone} · {email}</p>
            {SITE.links.agentBrochure && (
              <DownloadButton file={SITE.links.agentBrochure} label="Download agent brochure" className="agent-brochure">
                Download agent brochure (PDF)
              </DownloadButton>
            )}
          </Reveal>
          <ol className="agent-levels">
            {AGENT_LEVELS.map(([icon, title, text], i) => (
              <li key={title}>
                <Reveal delay={0.15 + i * 0.15}>
                  <article className="level spot" onPointerMove={spotlight}>
                    <span className="tile tile-md"><Icon name={icon} /></span>
                    <div><h3>{title}</h3><p>{text}</p></div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
