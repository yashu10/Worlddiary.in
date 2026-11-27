import { SITE, INDEXABLE } from '@/lib/site';

export default function robots() {
  // Preview deployment ko search engines se door rakhte hain, taaki asli site ka duplicate na bane.
  if (!INDEXABLE) return { rules: { userAgent: '*', disallow: '/' } };
  // '*' mein Google, Bing aur AI search ke crawlers bhi aa jaate hain.
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE.url}/sitemap.xml`, host: SITE.url };
}
