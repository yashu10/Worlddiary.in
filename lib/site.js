// Developer: links, contact details aur price yahin se badlein.
// Jahan "#" hai, wahan asli link lagana baaki hai.
export const SITE = {
  city: 'Ahmedabad',
  price: 365,
  gstNote: '+ 18% GST · ₹431 per month',
  links: {
    googlePlay: 'https://play.google.com/store/apps/details?id=com.world_diary.app',
    appStore: '#',
    shopLogin: '#',
    listShop: '#download',
    // Khali ('') karne par download link chhup jayega.
    agentBrochure: '/downloads/world-diary-agent-brochure.pdf',
  },
  contact: {
    company: 'World Diary Pvt. Ltd.',
    email: 'worlddiaryltd@gmail.com',
    phone: '+91 99249 99444',
    office: '1202, 12th Floor, City Centre-2, Near Shukan Mall Cross Road, Science City Road, Ahmedabad – 380060',
  },
};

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
  ['How do I list my shop?', 'Tap “List your shop”. Shop details can be added by you or by an agent.'],
  ['Which areas are covered?', 'World Diary is launching from Ahmedabad.'],
];
