// app/page.tsx — Landing page (Server Component)
import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { Services } from '@/components/landing/Services';
import { RegionMap } from '@/components/landing/RegionMap';
import { Pricing } from '@/components/landing/Pricing';
import { Footer } from '@/components/landing/Footer';

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />

        {/* Showcase section anchor */}
        <section id="showcase" className="py-24 border-t border-zinc-800/50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-xl mb-12">
              <p className="section-label mb-3">Showcase 360°</p>
              <h2 className="heading-lg text-white">
                Vos biens, <span className="text-gold">vus depuis Paris.</span>
              </h2>
              <p className="text-sm text-zinc-500 mt-3">
                Explorez vos propriétés avec nos vues cinématiques interactives. Glissez pour orbiter,
                cliquez pour agrandir.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-800">
              {[
                {
                  title: 'Villa Hydra — Alger',
                  url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
                  badge: 'En Rénovation',
                },
                {
                  title: 'Appartement Centre — Tizi Ouzou',
                  url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
                  badge: 'Sain',
                },
                {
                  title: 'Villa Balnéaire — Béjaïa',
                  url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
                  badge: 'En Location',
                },
              ].map((item) => (
                <div key={item.title} className="group relative bg-zinc-950 overflow-hidden">
                  <div className="relative aspect-video overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.url}
                      alt={item.title}
                      className="w-full h-full object-cover ken-burns group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <span className="text-xs font-medium text-gold border border-gold/30 px-2 py-0.5 mr-2">
                        {item.badge}
                      </span>
                      <p className="text-sm font-medium text-white mt-2">{item.title}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <RegionMap />
        <Pricing />
      </main>
      <Footer />
    </>
  );
}
