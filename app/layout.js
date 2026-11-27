import { Inter } from 'next/font/google';
import { SITE, INDEXABLE } from '@/lib/site';
import { SEO, jsonLd } from '@/lib/seo';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: SEO.title,
  description: SEO.description,
  applicationName: 'World Diary',
  alternates: { canonical: '/' },
  robots: INDEXABLE
    ? { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } }
    : { index: false, follow: false },
  openGraph: {
    type: 'website', url: '/', siteName: 'World Diary', locale: 'en_IN',
    title: SEO.title, description: SEO.description,
  },
  twitter: { card: 'summary_large_image', title: SEO.title, description: SEO.description },
  authors: [{ name: SITE.contact.company }],
  publisher: SITE.contact.company,
  icons: { icon: '/logo.svg' },
};

export const viewport = { themeColor: '#070706' };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={inter.variable} data-scroll-behavior="smooth">
      <body>
        <script type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()).replace(/</g, '\\u003c') }} />
        <noscript><style>{'.reveal{opacity:1!important;transform:none!important}'}</style></noscript>
        {children}
      </body>
    </html>
  );
}
