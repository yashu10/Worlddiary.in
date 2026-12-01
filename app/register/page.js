import { SITE } from '@/lib/site';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Registration from '@/components/register/Registration';
import './register.css';

const title = 'List your shop – World Diary';
const description = `Register your shop on World Diary yourself in 5 steps. Shop Plan ₹${SITE.price} per year plus 18% GST.`;

export const metadata = {
  title,
  description,
  alternates: { canonical: '/register' },
  openGraph: { type: 'website', url: '/register', siteName: 'World Diary', title, description },
};

export default function RegisterPage() {
  return (
    <div className="reg">
      <Header base="/" />
      <Registration />
      <Footer base="/" />
    </div>
  );
}
