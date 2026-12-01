'use client';
import { SITE } from '@/lib/site';
import { Reveal, CountUp } from './Motion';
import FeatureList from './FeatureList';
import Phone from './Phone';

export default function Owners() {
  return (
    <section className="section" id="owners">
      <div className="wrap">
        <div className="panel owners">
          <Reveal className="owners-copy">
            <p className="eyebrow">FOR SHOP OWNERS</p>
            <h2>Let nearby customers find your shop.</h2>
            <FeatureList />
            <div className="price-box">
              <p className="eyebrow">PLAN PRICE</p>
              <p className="price-sm"><CountUp to={SITE.price} prefix="₹" /> / year</p>
              <p className="gst">{SITE.gstNote}</p>
            </div>
            <a className="btn btn-gold btn-lg" href={SITE.links.listShop}>List your shop</a>
          </Reveal>
          <Reveal className="owners-visual" delay={0.2} y={90}>
            <Phone screen="dashboard" alt="Shop owner dashboard" className="phone-dash" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
