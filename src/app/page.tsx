import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Experience from '@/components/sections/Experience';
import Menu from '@/components/sections/Menu';
import WhyUs from '@/components/sections/WhyUs';
import Services from '@/components/sections/Services';
import Gallery from '@/components/sections/Gallery';
import Reviews from '@/components/sections/Reviews';
import Reservation from '@/components/sections/Reservation';
import Location from '@/components/sections/Location';
import CTA from '@/components/sections/CTA';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-dark overflow-x-hidden selection:bg-brand-indigo selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Menu />
      <WhyUs />
      <Services />
      <Gallery />
      <Reviews />
      <Reservation />
      <Location />
      <CTA />
      <Footer />
    </main>
  );
}
