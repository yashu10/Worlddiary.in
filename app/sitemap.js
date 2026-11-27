import { SITE } from '@/lib/site';

export default function sitemap() {
  return [{ url: `${SITE.url}/`, lastModified: SITE.updated, changeFrequency: 'weekly', priority: 1 }];
}
