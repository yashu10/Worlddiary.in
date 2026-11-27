import { SITE, CATEGORIES } from '@/lib/site';

/** Seedha sawaal, seedha jawab: search snippets aur AI answers isi tarah ke text se uthate hain. */
export default function About() {
  const facts = [
    ['City', `${SITE.city}, Gujarat`],
    ['For customers', 'Free to find shops, see offers, write reviews and save shops'],
    ['For shop owners', `Shop Plan ₹${SITE.price} per month ${SITE.gstNote}`],
    ['App', 'Available on Google Play for Android'],
    ['Company', SITE.contact.company],
  ];

  return (
    <section className="section" id="about">
      <div className="wrap about">
        <div>
          <p className="eyebrow">ABOUT</p>
          <h2>What is World Diary?</h2>
          <p className="about-answer">
            World Diary is a local shop directory app for {SITE.city}. Customers search by area and category,
            see offers, and call or WhatsApp shops directly. Shop owners list their business, publish offers
            and see how many people view and contact them.
          </p>
          <dl className="facts">
            {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
        <div className="cats">
          <h3>Which categories can you search?</h3>
          <ul>{CATEGORIES.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
