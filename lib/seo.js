import { SITE, FAQS, SHOP_FEATURES, CATEGORIES } from './site';

export const SEO = {
  title: 'World Diary – Local Shops & Offers in Ahmedabad',
  description:
    'Find local shops in Ahmedabad by area and category, see offers, and call or WhatsApp them directly. Free for customers. Shop plan ₹365/year + 18% GST.',
};

/** Search engines aur AI search ke liye structured data (schema.org). Sirf wahi baatein jo page par likhi hain. */
export function jsonLd() {
  const url = SITE.url;
  const org = `${url}/#organization`;
  const app = `${url}/#app`;
  const { company, email, phone, phone2, address } = SITE.contact;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': org,
        name: 'World Diary',
        legalName: company,
        url,
        logo: `${url}/logo.svg`,
        slogan: 'All Businesses. One Diary.',
        email,
        telephone: [phone, phone2].map((n) => n.replace(/\s/g, '')),
        address: { '@type': 'PostalAddress', ...address },
        areaServed: { '@type': 'City', name: SITE.city },
      },
      {
        '@type': 'WebSite',
        '@id': `${url}/#website`,
        url,
        name: 'World Diary',
        publisher: { '@id': org },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'WebPage',
        '@id': `${url}/#webpage`,
        url,
        name: SEO.title,
        description: SEO.description,
        isPartOf: { '@id': `${url}/#website` },
        about: { '@id': org },
        dateModified: SITE.updated,
        inLanguage: 'en-IN',
      },
      {
        '@type': 'MobileApplication',
        '@id': app,
        name: 'World Diary',
        operatingSystem: 'Android',
        applicationCategory: 'BusinessApplication',
        installUrl: SITE.links.googlePlay,
        publisher: { '@id': org },
        description: `A local shop directory app. Categories: ${CATEGORIES.join(', ')}.`,
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'INR', description: 'Free for customers' },
      },
      {
        '@type': 'Service',
        name: 'World Diary Shop Plan',
        serviceType: 'Local business listing',
        provider: { '@id': org },
        areaServed: { '@type': 'City', name: SITE.city },
        description: SHOP_FEATURES.join('. '),
        offers: {
          '@type': 'Offer',
          price: SITE.price,
          priceCurrency: 'INR',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: SITE.price,
            priceCurrency: 'INR',
            unitCode: 'ANN',
            valueAddedTaxIncluded: false,
          },
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}/#faqpage`,
        mainEntity: FAQS.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ],
  };
}
