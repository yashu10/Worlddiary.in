import { SITE, FAQS, SHOP_FEATURES, CATEGORIES, AGENT_LEVELS } from '@/lib/site';

// AI assistants ke liye saaf, chhoti jaankari. Data lib/site.js se aata hai, isliye hamesha page se match karta hai.
export const dynamic = 'force-static';

export function GET() {
  const { company, email, phone, phone2, office } = SITE.contact;
  const list = (items) => items.map((x) => `- ${x}`).join('\n');

  const text = `# World Diary

> World Diary is a local shop directory app for ${SITE.city}, India. Customers find shops by area and category, see offers, and call or WhatsApp the shop directly.

Last updated: ${SITE.updated}

## For customers
- Free to use: finding shops, seeing offers, writing reviews and saving shops.
- Android app: ${SITE.links.googlePlay}

## Categories
${list(CATEGORIES)}

## For shop owners
- Shop Plan: ₹${SITE.price} per year ${SITE.gstNote}.
${list(SHOP_FEATURES)}
- Self-registration (preview): ${SITE.url}/register

## Agents
${AGENT_LEVELS.map(([, title, what]) => `- ${title}: ${what}`).join('\n')}

## Frequently asked questions
${FAQS.map(([q, a]) => `### ${q}\n${a}`).join('\n\n')}

## Company
- Name: ${company}
- Address: ${office}
- Phone: ${phone}, ${phone2}
- Email: ${email}
- Website: ${SITE.url}
`;

  return new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
