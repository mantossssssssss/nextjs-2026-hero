import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Features from '@/components/sections/Features';
import Product from '@/components/sections/Product';
import Footer from '@/components/sections/Footer';

export const metadata = {
  title: 'APEX Athletics | Peak Performance Scents',
  description: 'Fragranze ad alte prestazioni per atleti moderni. 12h+ di persistenza con tecnologia SweatShield™.',
};

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Hero />
      <About />
      <Features />
      <Product />
      <Footer />
    </main>
  );
}
