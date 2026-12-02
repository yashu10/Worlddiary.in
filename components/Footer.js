import { SITE } from '@/lib/site';
import Icon from './Icons';

const COLUMNS = [
  ['PRODUCT', [['Home', '#top'], ['For business', '#owners'], ['Pricing', '#pricing'], ['About & contact', '#faq']]],
  ['FOR BUSINESSES', [['List your shop', SITE.links.listShop], ['Promotion plans', '#'], ['Vendor login', SITE.links.shopLogin], ['Become an agent', '#agent'], ['Invoices & GST', '#']]],
  ['FOR CUSTOMERS', [['Search shops', '#customers'], ['Offers & News', '#customers'], ['Categories', '#customers'], ['Download the app', '#download'], ['Brochures', '#brochures']]],
  ['LEGAL', [['Terms of service', '#'], ['Privacy policy', '#'], ['Refund policy', '#'], ['Contact support', `mailto:${SITE.contact.email}`]]],
];

export default function Footer({ base = '' }) {
  const to = (href) => (href.startsWith('#') && href.length > 1 ? base + href : href);
  const { company, email, phone, phone2, office } = SITE.contact;
  const contacts = [
    ['mail', 'SUPPORT', <a href={`mailto:${email}`}>{email}</a>],
    ['call', 'PHONE', <span className="phones">{[phone, phone2].map((n) => <a key={n} href={`tel:${n.replace(/\s/g, '')}`}>{n}</a>)}</span>],
    ['pin', company.toUpperCase(), office],
  ];

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <a className="brand" href={base || '#top'}><img src="/logo.svg" alt="" /><span>World Diary</span></a>
            <p className="eyebrow">ALL BUSINESSES. ONE DIARY.</p>
            <p>A local discovery platform that connects customers with verified shops, offers and services around them.</p>
            <div className="social">
              {['f', 'in', 'X', 'ig'].map((s) => <a key={s} href="#" aria-label={`Social: ${s}`}>{s}</a>)}
            </div>
          </div>
          <div className="foot-cols">
            {COLUMNS.map(([title, links]) => (
              <nav key={title} aria-label={title}>
                <h4>{title}</h4>
                {links.map(([label, href]) => <a key={label} href={to(href)}>{label}</a>)}
              </nav>
            ))}
          </div>
        </div>
        <div className="foot-contact">
          {contacts.map(([icon, label, value]) => (
            <div key={label}>
              <span className="tile"><Icon name={icon} size={20} /></span>
              <span><small>{label}</small>{value}</span>
            </div>
          ))}
        </div>
        <div className="foot-bottom">
          <span>© 2026 World Diary. All rights reserved. {SITE.city}, India.</span>
          <span>Made in India</span>
        </div>
      </div>
    </footer>
  );
}
