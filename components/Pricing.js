'use client';
import { SITE } from '@/lib/site';
import { Heading, Reveal, CountUp } from './Motion';
import FeatureList from './FeatureList';

export default function Pricing() {
  return (
    <section className="section section-alt" id="pricing">
      <div className="wrap">
        <Heading eyebrow="PRICING PLAN" title="Simple pricing for shop owners."
          sub="Customers use World Diary for free. One plan, priced per shop." />
        <Reveal>
          <div className="plan">
            <div className="plan-price">
              <h3>Shop Plan</h3>
              <p><strong><CountUp to={SITE.price} prefix="₹" /></strong> / month</p>
              <p className="gst">{SITE.gstNote}</p>
              <a className="btn btn-gold btn-lg" href={SITE.links.listShop}>List your shop</a>
            </div>
            <div>
              <p className="eyebrow">WHAT YOUR SHOP GETS</p>
              <FeatureList />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
