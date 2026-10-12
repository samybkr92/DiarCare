// app/page.tsx — Landing page (Server Component)
import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { ShowcaseSection } from '@/components/landing/ShowcaseSection';
import { Services } from '@/components/landing/Services';
import { RegionMap } from '@/components/landing/RegionMap';
import { Pricing } from '@/components/landing/Pricing';
import { Footer } from '@/components/landing/Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 selection:bg-white selection:text-black">
      <Navbar />
      <main className="flex flex-col gap-8 sm:gap-16">
        <Hero />
        <ShowcaseSection />
        <Services />
        <RegionMap />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
