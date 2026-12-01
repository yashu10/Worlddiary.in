import { SITE } from './site';

export const EMPTY = {
  vName: '', vEmail: '', vMobile: '', biz: '', brand: '', gst: '', type: '',
  shopMobile: '', whatsapp: '', other: '', shopEmail: '', insta: '', web: '',
  country: 'India', state: '', city: '', area: '', pin: '', address: '',
};

export const STATES = ['Andhra Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi', 'Goa', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Odisha', 'Punjab',
  'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'];

export const TYPES = ['Grocery', 'Food', 'Fashion', 'Mobiles', 'Electronics', 'Hardware', 'Salon', 'Pharmacy', 'Services', 'Other'];

export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const defaultDays = () => Object.fromEntries(DAYS.map((d) => [d, { on: d !== 'Sun', open: '9:00 AM', close: '7:00 PM' }]));
export const TIMES = Array.from({ length: 48 }, (_, i) => {
  const h = Math.floor(i / 2);
  return `${((h + 11) % 12) + 1}:${i % 2 ? '30' : '00'} ${h < 12 ? 'AM' : 'PM'}`;
});

export const STEP_NAMES = ['Login details', 'Basic information', 'Contact details', 'Business address', 'Review'];
export const STEP_NOTES = [
  'Your login is created from these details. We send login details to this email.',
  'Tell customers who you are and what you sell.',
  'How customers and our team can reach your shop.',
  'Customers get directions to this address.',
];

// Price lib/site.js se: saal ka plan + 18% GST.
export const PLAN = {
  base: SITE.price,
  gst: Math.round(SITE.price * 0.18),
  total: Math.round(SITE.price * 1.18),
};

export const digits = (v) => v.replace(/\D/g, '');
export const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(e.trim());
export const phone = (v) => (v ? `+91 ${digits(v).replace(/(\d{5})(\d+)/, '$1 $2')}` : '');

const DOMAIN_FIX = {
  'gmial.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gamil.com': 'gmail.com', 'gmail.co': 'gmail.com',
  'gmail.con': 'gmail.com', 'gmai.com': 'gmail.com', 'yaho.com': 'yahoo.com', 'yahoo.co': 'yahoo.com',
  'hotmial.com': 'hotmail.com', 'outlok.com': 'outlook.com', 'rediffmail.co': 'rediffmail.com',
};
export const suggestEmail = (email) => {
  const [user, domain] = email.trim().toLowerCase().split('@');
  return domain && DOMAIN_FIX[domain] ? `${user}@${DOMAIN_FIX[domain]}` : null;
};

const mobile = (x) => (digits(x).length === 10 ? '' : 'Enter a 10-digit mobile number');
const optionalMobile = (x) => (!x || digits(x).length === 10 ? '' : 'Enter a 10-digit mobile number');
const optionalEmail = (x) => (!x || emailOk(x) ? '' : 'Enter a valid email address');

export const FIELDS = {
  1: [
    { k: 'vName', label: 'Vendor full name', req: true, ph: 'As on your ID', full: true, auto: 'name' },
    { k: 'vEmail', label: 'Vendor email', req: true, ph: 'you@example.com', type: 'email', auto: 'email', help: 'We send an OTP here. It becomes your vendor app login.', check: (x) => (emailOk(x) ? '' : 'Enter a valid email address') },
    { k: 'vMobile', label: 'Vendor mobile', req: true, ph: '10-digit mobile', mode: 'numeric', max: 10, num: true, auto: 'tel-national', check: mobile },
  ],
  2: [
    { k: 'biz', label: 'Company / business name', req: true, ph: 'Registered or shop name', full: true, auto: 'organization' },
    { k: 'brand', label: 'Brand name', ph: 'If different from business name' },
    { k: 'gst', label: 'GST number', ph: '24ABCDE1234F1Z5', max: 15, upper: true, check: (x) => (!x || /^[0-9]{2}[A-Z0-9]{13}$/.test(x) ? '' : 'GST number has 15 characters') },
    { k: 'type', label: 'Business type (category)', req: true, kind: 'chips', full: true },
    { k: 'hours', kind: 'hours', full: true },
  ],
  3: [
    { k: 'shopMobile', label: 'Shop mobile number', req: true, ph: '10-digit mobile', mode: 'numeric', max: 10, num: true, check: mobile },
    { k: 'whatsapp', label: 'WhatsApp number', ph: '10-digit mobile', mode: 'numeric', max: 10, num: true, check: optionalMobile },
    { k: 'other', label: 'Other / booking number', ph: 'Landline or booking line', mode: 'numeric', max: 12, num: true },
    { k: 'shopEmail', label: 'Shop email', ph: 'shop@example.com', type: 'email', check: optionalEmail },
    { k: 'insta', label: 'Instagram ID', ph: '@yourshop' },
    { k: 'web', label: 'Website URL', ph: 'https://', type: 'url' },
  ],
  4: [
    { k: 'country', label: 'Country', kind: 'select', options: ['India'] },
    { k: 'state', label: 'State', req: true, kind: 'select', options: STATES, ph: 'Select state' },
    { k: 'city', label: 'City', req: true, ph: 'Ahmedabad', auto: 'address-level2' },
    { k: 'area', label: 'Area', req: true, ph: 'e.g. Navrangpura' },
    { k: 'pin', label: 'Pincode', req: true, ph: '380009', mode: 'numeric', max: 6, num: true, auto: 'postal-code', check: (x) => (x.length === 6 ? '' : 'Pincode has 6 digits') },
    { k: 'address', label: 'Business address', req: true, ph: 'Shop no., building, street, landmark', kind: 'textarea', full: true, auto: 'street-address' },
  ],
};

export const fieldError = (field, form) => {
  if (field.kind === 'hours') return '';
  const value = (form[field.k] || '').trim();
  if (field.req && !value) return 'Required';
  return field.check ? field.check(value) : '';
};

export const hoursSummary = (on, days) => {
  if (!on) return '';
  const groups = [];
  DAYS.forEach((d) => {
    const x = days[d];
    const text = x.on ? `${x.open} – ${x.close}` : 'Closed';
    const last = groups[groups.length - 1];
    if (last && last.text === text) last.to = d;
    else groups.push({ from: d, to: d, text });
  });
  return groups.map((g) => `${g.from === g.to ? g.from : `${g.from}–${g.to}`}: ${g.text}`).join(' · ');
};
