'use client';
// components/landing/Footer.tsx — Modern luxury footer
import Link from 'next/link';
import { useState } from 'react';
import { Sparkles, ArrowUpRight, Send, MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <footer className="border-t border-white/10 bg-zinc-950 pt-20 pb-12 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-black shadow-lg">
                <Sparkles className="w-4 h-4 fill-black" />
              </div>
              <span className="font-extrabold text-white tracking-widest text-lg uppercase">
                DIARCARE
              </span>
            </div>

            <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed max-w-sm">
              La plateforme de référence pour la diaspora algérienne en France. Rénovation certifiée, conciergerie haut de gamme et sécurisation de titres fonciers sur Alger, Tizi Ouzou et Béjaïa.
            </p>

            <div className="flex flex-col gap-2 pt-2 text-xs text-zinc-400 font-mono">
              <span className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                Hubs : Alger (Hydra) • Tizi Ouzou (Taghzout) • Béjaïa (Cap Carbon)
              </span>
              <span className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                Ligne Directe Diaspora : +33 1 89 70 00 00
              </span>
              <span className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                contact@diarcare.dz
              </span>
            </div>
          </div>

          {/* Links 1 */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <p className="text-xs font-mono tracking-widest uppercase text-white font-bold mb-2">
              Services
            </p>
            {[
              'Rénovation & Chantiers',
              'DiarGuard™ Clés & Rondes',
              'Livret Foncier & Cadastre',
              'Préparation Arrivée Estivale',
              'Gestion Locative & Vente',
              'Visite Vidéo & 360°',
            ].map((item) => (
              <a
                key={item}
                href="#services"
                className="text-xs text-zinc-400 hover:text-white transition-colors py-0.5"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Links 2 */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <p className="text-xs font-mono tracking-widest uppercase text-white font-bold mb-2">
              Wilayas
            </p>
            {[
              'Alger (Wilaya 16)',
              'Tizi Ouzou (Wilaya 15)',
              'Béjaïa (Wilaya 06)',
              'Réseau d\'artisans agréés',
              'Garantie DiarEscrow™',
              'Espace Client Sécurisé',
            ].map((item) => (
              <a
                key={item}
                href="#regions"
                className="text-xs text-zinc-400 hover:text-white transition-colors py-0.5"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Contact / Newsletter Capsule */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <p className="text-xs font-mono tracking-widest uppercase text-white font-bold">
              Demande Rapide
            </p>
            <p className="text-xs text-zinc-400">
              Recevez une estimation gratuite pour la gestion ou rénovation de votre bien en Algérie.
            </p>

            {sent ? (
              <div className="p-4 rounded-2xl bg-zinc-900 border border-white/20 text-xs text-emerald-400">
                ✓ Demande transmise. Notre responsable de zone vous contactera sous 2h.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre.email@domaine.com"
                  required
                  className="w-full bg-zinc-900/90 border border-white/10 rounded-full px-4 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-white/30 transition-all"
                />
                <button
                  type="submit"
                  className="w-full bg-white text-black font-semibold text-xs py-2.5 rounded-full hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2 shadow"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Être rappelé par un expert</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom copyright & dual currency reminder */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-mono">
          <p>© 2026 DiarCare Technologies. Tous droits réservés.</p>
          <div className="flex items-center gap-4">
            <span>Devises : EUR (€) / DZD (د.ج)</span>
            <span>•</span>
            <Link href="/auth/login" className="hover:text-white transition-colors">
              Espace Partenaire
            </Link>
            <span>•</span>
            <Link href="/auth/login" className="hover:text-white transition-colors">
              Espace Administrateur
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
