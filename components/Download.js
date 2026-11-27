'use client';
import { Reveal } from './Motion';
import Phone from './Phone';
import StoreButtons from './StoreButtons';

export default function Download() {
  return (
    <section className="section section-tight" id="download">
      <div className="wrap">
        <div className="panel download">
          <Reveal className="download-copy">
            <p className="eyebrow">GET THE APP</p>
            <h2>Download the World Diary app</h2>
            <p>Unlock location-based deals, save your favourites, post offers and track leads — all in one app.</p>
            <StoreButtons />
            <small>Free for customers</small>
          </Reveal>
          <div className="download-visual">
            <Reveal className="dl-phone dl-back" delay={0.15} y={110}>
              <Phone screen="home" alt="Customer app" />
            </Reveal>
            <Reveal className="dl-phone dl-front" delay={0.35} y={140}>
              <Phone screen="dashboard" alt="Shop owner app" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
