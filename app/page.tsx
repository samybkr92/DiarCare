// app/page.tsx — DiarCare landing page
import { StickyNav } from '@/components/landing/StickyNav';
import { Hero } from '@/components/landing/Hero';
import { Intro } from '@/components/landing/Intro';
import { Marquee } from '@/components/landing/Marquee';
import { Services } from '@/components/landing/Services';
import { Wilayas } from '@/components/landing/Wilayas';
import { Process } from '@/components/landing/Process';
import { Pricing } from '@/components/landing/Pricing';
import { Contact } from '@/components/landing/Contact';
import { Footer } from '@/components/landing/Footer';
import { FloatingCTA } from '@/components/landing/FloatingCTA';
import { ScrollExperience } from '@/components/motion/ScrollExperience';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-paper">
      <ScrollExperience />
      <StickyNav />
      <main>
        <Hero />
        <Intro />
        <Marquee />
        <Services />
        <Wilayas />
        <Process />
        <Pricing />
        <Contact />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
