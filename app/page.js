import Providers from '@/components/Providers';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Why from '@/components/Why';
import Customers from '@/components/Customers';
import Journey from '@/components/Journey';
import Owners from '@/components/Owners';
import QrFloat from '@/components/QrFloat';
import Pricing from '@/components/Pricing';
import Verify from '@/components/Verify';
import Agent from '@/components/Agent';
import About from '@/components/About';
import Faq from '@/components/Faq';
import Download from '@/components/Download';
import Brochures from '@/components/Brochures';
import Footer from '@/components/Footer';

export default function Page() {
  return (
    <Providers>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Why />
        <Customers />
        <Journey />
        <Owners />
        <Pricing />
        <Verify />
        <Agent />
        <About />
        <Faq />
        <Download />
        <Brochures />
      </main>
      <Footer />
      <QrFloat />
    </Providers>
  );
}
