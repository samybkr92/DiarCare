// app/page.tsx — DiarCare landing page
import { StickyNav } from '@/components/landing/StickyNav';
import { Hero } from '@/components/landing/Hero';
import { Intro } from '@/components/landing/Intro';
import { Services } from '@/components/landing/Services';
import { Wilayas } from '@/components/landing/Wilayas';
import { Process } from '@/components/landing/Process';
import { Pricing } from '@/components/landing/Pricing';
import { Contact } from '@/components/landing/Contact';
import { Footer } from '@/components/landing/Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-paper">
      <StickyNav />
      <main>
        <Hero />
        <Intro />
        <Services />
        <Wilayas />
        <Process />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
