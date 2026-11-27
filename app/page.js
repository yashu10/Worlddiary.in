import Providers from '@/components/Providers';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Why from '@/components/Why';
import Customers from '@/components/Customers';
import Owners from '@/components/Owners';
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
        <Why />
        <Customers />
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
    </Providers>
  );
}
