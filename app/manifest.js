import { SEO } from '@/lib/seo';

export default function manifest() {
  return {
    name: 'World Diary',
    short_name: 'World Diary',
    description: SEO.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#070706',
    theme_color: '#070706',
    icons: [{ src: '/logo.svg', sizes: 'any', type: 'image/svg+xml' }],
  };
}
