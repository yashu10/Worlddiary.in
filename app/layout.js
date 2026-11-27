import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata = {
  title: 'World Diary – Find a trusted shop near you',
  description: 'Search local shops by area and category, see today’s offers, and call or WhatsApp the shop directly. Ahmedabad.',
  icons: { icon: '/logo.svg' },
};

export const viewport = { themeColor: '#070706' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <body>
        <noscript><style>{'.reveal{opacity:1!important;transform:none!important}'}</style></noscript>
        {children}
      </body>
    </html>
  );
}
