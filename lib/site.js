// Developer: links, contact details aur price yahin se badlein.
// Jahan "#" hai, wahan asli link lagana baaki hai.
export const SITE = {
  // Asli domain. Canonical link, sitemap aur schema isi se bante hain.
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://worlddiary.in').replace(/\/$/, ''),
  // Content badlo to ye tareekh bhi badlo.
  updated: '2026-12-02',
  city: 'Ahmedabad',
  price: 365,
  gstNote: '+ 18% GST · ₹431 per year', // plan saal ka hai
  links: {
    googlePlay: 'https://play.google.com/store/apps/details?id=com.world_diary.app',
    appStore: '#',
    shopLogin: '#owners', // asli login page ban jaaye to uska link yahan daalein
    listShop: '/register',
  },
  contact: {
    company: 'World Diary Pvt. Ltd.',
    email: 'support@worlddiary.in',
    phone: '+91 99249 99444',
    phone2: '+91 93286 62694',
    address: {
      streetAddress: '1202, 12th Floor, City Centre-2, Near Shukan Mall Cross Road, Science City Road',
      addressLocality: 'Ahmedabad', addressRegion: 'Gujarat', postalCode: '380060', addressCountry: 'IN',
    },
    office: '1202, 12th Floor, City Centre-2, Near Shukan Mall Cross Road, Science City Road, Ahmedabad – 380060',
  },
};

// Vercel par preview search engines mein nahi aayega. Wahi asli site banani ho to ALLOW_INDEXING=true set karein.
export const INDEXABLE = process.env.ALLOW_INDEXING
  ? process.env.ALLOW_INDEXING === 'true'
  : !process.env.VERCEL;

export const CATEGORIES = [
  'Food & Dining', 'Shopping', 'Health & Medical', 'Beauty & Wellness', 'Home Services', 'Automotive',
  'Real Estate', 'Construction', 'IT & Technology', 'Education', 'Finance', 'Travel', 'Events', 'Wedding',
  'Packers & Movers',
];

export const NAV = [
  ['For customers', 'customers'],
  ['For shop owners', 'owners'],
  ['Pricing', 'pricing'],
  ['FAQ', 'faq'],
];

// Publish se pehle agent ke kaam confirm karein.
export const AGENT_LEVELS = [
  ['pin', 'Area Agent', 'Adds shops on the ground and verifies details with the shop owner.'],
  ['city', 'City Agent', 'Reviews shop listings across the city and keeps quality consistent.'],
  ['map', 'State Agent', 'Oversees agents and standards across the state.'],
];

// Brochure badlein to public/downloads mein nayi PDF daalein aur size yahan update karein.
export const BROCHURES = [
  { id: 'customer', title: 'For Customers', text: 'How to find shops, see offers and contact them.', file: '/downloads/world-diary-customer-brochure.pdf', size: '2.3 MB' },
  { id: 'shop-owner', title: 'For Shop Owners', text: 'What your shop gets, verification and the Shop Plan.', file: '/downloads/world-diary-shop-owner-brochure.pdf', size: '1.3 MB' },
  { id: 'agent', title: 'For Agents', text: 'Agent roles, adding shops and how to apply.', file: '/downloads/world-diary-agent-brochure.pdf', size: '0.7 MB' },
];

export const SHOP_FEATURES = [
  'Your shop profile: photos, timings and category',
  'Publish offers to customers near you',
  'See profile views, call taps and WhatsApp taps',
  'Manage every branch from one account',
  'Earn trust with badges and reviews',
];

export const FAQS = [
  ['Is World Diary free for customers?', 'Yes. Finding shops, seeing offers, writing reviews and saving shops is free.'],
  // Neeche ke 4 jawab draft hain — publish se pehle confirm karein.
  ['How do I contact a shop?', 'Open the shop and tap Call or WhatsApp. You talk to the shop directly.'],
  ['What does the Verified badge mean?', 'A local agent has visited the shop and checked its documents.'],
  ['How do I list my shop?', 'Tap “List your shop” to see the 5-step registration. Shop details can be added by you or by an agent.'],
  ['Which areas are covered?', 'World Diary is launching from Ahmedabad.'],
  ['How much does World Diary cost for shop owners?', 'The Shop Plan is ₹365 per year plus 18% GST, which is ₹431 for 12 months.'],
  ['Is there a World Diary app for Android?', 'Yes. World Diary is available on Google Play for Android phones.'],
  ['How can I become a World Diary agent?', 'Call +91 99249 99444 or +91 93286 62694, or email support@worlddiary.in. The team will explain the role, your area and the commission.'],
];
