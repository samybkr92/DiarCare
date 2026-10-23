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
import { LandingAuth } from '@/components/landing/AuthLinks';
import { createClient } from '@/lib/supabase/server';
import { homeForUser } from '@/lib/auth';

export default async function LandingPage({ searchParams }: { searchParams: { heure?: string } }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const home = user ? await homeForUser(supabase, user.id) : null;

  return (
    <LandingAuth home={home}>
    <div className="min-h-screen bg-zinc-950 text-paper">
      <ScrollExperience />
      <StickyNav />
      <main>
        <Hero heure={searchParams.heure} />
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
    </LandingAuth>
  );
}
