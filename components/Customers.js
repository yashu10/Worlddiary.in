'use client';
import { Heading, Reveal } from './Motion';
import Phone from './Phone';

const STEPS = [
  { screen: 'home', nav: 'nav-home', title: 'Choose a category', text: 'Pick what you need and your area.', autoScroll: true },
  { screen: 'offers', nav: 'nav-offers', title: 'See offers and details', text: 'Check offers and shop information before you go.' },
  { screen: 'saved', nav: 'nav-saved', title: 'Save and connect', text: 'Save the shop, then call or WhatsApp.' },
];

export default function Customers() {
  return (
    <section className="section" id="customers">
      <div className="wrap">
        <Heading eyebrow="FOR CUSTOMERS" title="Three taps from need to shop."
          sub="Free to use. Log in with Google or Apple and your saved shops follow you." />
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li key={s.screen}>
              <Reveal delay={i * 0.18} y={70} className="step">
                <Phone screen={s.screen} nav={s.nav} autoScroll={s.autoScroll} alt={`World Diary app screen: ${s.title.toLowerCase()}`} />
                <span className="chip chip-line step-chip">STEP {i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="note">App screens shown with sample data.</p>
      </div>
    </section>
  );
}
