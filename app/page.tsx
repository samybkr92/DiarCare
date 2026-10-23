// app/page.tsx — DiarCare landing page
import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { Statement } from '@/components/landing/Statement';
import { Chapters } from '@/components/landing/Chapters';
import { StairDivider } from '@/components/landing/StairDivider';
import { Houses } from '@/components/landing/Houses';
import { Services } from '@/components/landing/Services';
import { Regions } from '@/components/landing/Regions';
import { Pricing } from '@/components/landing/Pricing';
import { Closing } from '@/components/landing/Closing';
import { Footer } from '@/components/landing/Footer';
import { FloatingCTA } from '@/components/landing/FloatingCTA';

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-zinc-950 text-zinc-100">
      <Navbar />
      <main>
        <Hero />
        <Statement />
        <Chapters />
        <Houses />
        <StairDivider />
        <Services />
        <Regions />
        <StairDivider />
        <Pricing />
        <Closing />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
