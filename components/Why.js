'use client';
import { Heading, Reveal, spotlight } from './Motion';
import Icon from './Icons';

const CARDS = [
  {
    icon: 'shield', title: 'Verified on the ground',
    text: 'An agent visits and checks shop documents. Checked shops carry a Verified badge.',
    visual: <><b>Your shop</b><span className="chip chip-line pop">✓ Verified</span></>,
  },
  {
    icon: 'tag', title: 'Offers near you',
    text: 'Shops publish offers, and customers nearby get a notification.',
    visual: <><span className="chip chip-gold shine">20% OFF</span><small>Sample offer · Today</small></>,
  },
  {
    icon: 'call', title: 'Talk to the shop',
    text: 'One tap to call or WhatsApp the shop you chose.',
    visual: <><span className="chip chip-gold grow">Call</span><span className="chip chip-dark grow">WhatsApp</span></>,
  },
];

export default function Why() {
  return (
    <section className="section section-alt">
      <div className="wrap">
        <Heading eyebrow="WHY WORLD DIARY" title="A local directory you can trust." />
        <div className="grid-3">
          {CARDS.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.12} className="cell">
              <article className="card spot" onPointerMove={spotlight}>
                <span className="tile tile-lg"><Icon name={c.icon} /></span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <div className="mini">{c.visual}</div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
