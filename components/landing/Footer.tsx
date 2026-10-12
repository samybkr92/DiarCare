'use client';
// components/landing/Footer.tsx
import Link from 'next/link';
import { useState } from 'react';
import { Send, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function Footer() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Would POST to /api/contact
    setSent(true);
  };

  return (
    <footer className="border-t border-zinc-800 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="col-span-full lg:col-span-1 flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-white flex items-center justify-center">
              <span className="text-black text-xs font-black">DC</span>
            </div>
            <span className="font-semibold text-white">DiarCare</span>
          </div>
          <p className="text-xs text-zinc-500 leading-relaxed max-w-xs">
            Plateforme premium de gestion patrimoniale pour la diaspora algérienne en France.
          </p>
          <div className="flex flex-col gap-1.5 text-xs text-zinc-600">
            <span className="flex items-center gap-2"><MapPin className="w-3 h-3" /> Alger — Tizi Ouzou — Béjaïa</span>
            <span className="flex items-center gap-2"><MapPin className="w-3 h-3" /> Paris, France (Bureau EU)</span>
          </div>
        </div>

        {/* Links */}
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-zinc-500 mb-4">Services</p>
          <ul className="flex flex-col gap-2.5 text-sm text-zinc-500">
            {['Rénovation & Chantiers', 'Ménage & Nettoyage', 'DiarGuard™', 'Juridique & Notarial', 'Gestion Locative', 'Consultations Vidéo'].map(s => (
              <li key={s}><Link href="#" className="hover:text-white transition-colors">{s}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-zinc-500 mb-4">Légal</p>
          <ul className="flex flex-col gap-2.5 text-sm text-zinc-500">
            {['Mentions Légales', 'Politique de Confidentialité', 'CGU', 'CGV', 'Politique Cookies'].map(s => (
              <li key={s}><Link href="#" className="hover:text-white transition-colors">{s}</Link></li>
            ))}
          </ul>
        </div>

        {/* Contact form */}
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-zinc-500 mb-4">Contact Rapide</p>
          {sent ? (
            <div className="p-4 border border-emerald-900/50 bg-emerald-950/20">
              <p className="text-sm text-emerald-400">Message envoyé. Réponse sous 2h.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <Input
                placeholder="votre@email.com"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
              <textarea
                placeholder="Votre message..."
                value={msg}
                onChange={e => setMsg(e.target.value)}
                rows={3}
                required
                className="w-full bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 px-4 py-2.5 text-sm focus:border-zinc-600 focus:outline-none transition-colors resize-none"
              />
              <Button type="submit" variant="secondary" size="sm" className="w-full">
                <Send className="w-3.5 h-3.5" /> Envoyer
              </Button>
            </form>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-zinc-800 max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-zinc-700">© 2025 DiarCare. Tous droits réservés.</p>
        <p className="text-xs text-zinc-700 font-mono">DZD · EUR · Alger · TZO · BJA</p>
      </div>
    </footer>
  );
}
