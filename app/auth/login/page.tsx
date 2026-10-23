'use client';
// app/auth/login/page.tsx
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { MEDIA } from '@/lib/media';

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { error: authError } = await supabase.auth.signInWithPassword({ email, password });

    if (authError) {
      setError('Email ou mot de passe incorrect.');
      setLoading(false);
      return;
    }

    router.push('/dashboard');
    router.refresh();
  }

  async function handleMagicLink() {
    if (!email) { setError('Entrez votre email d\'abord.'); return; }
    setLoading(true);
    const { error: mlError } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/dashboard` },
    });
    setLoading(false);
    if (mlError) setError(mlError.message);
    else setError('✓ Lien magique envoyé — vérifiez votre email.');
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-zinc-900">
        <Image src={MEDIA.roses.src} alt={MEDIA.roses.alt} fill priority sizes="50vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/50" />
        <div className="relative z-10 flex flex-col justify-between p-12">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-crimson-700 shadow-glow flex items-center justify-center">
              <span className="text-white text-sm font-display leading-none">D</span>
            </div>
            <span className="font-display text-bone text-2xl leading-none">DiarCare</span>
          </Link>
          <div>
            <blockquote className="text-2xl font-light text-zinc-300 leading-relaxed max-w-sm">
              "Votre patrimoine mérite le meilleur gestionnaire — même à 2 000 km."
            </blockquote>
            <div className="mt-6 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-zinc-700" />
              <div>
                <p className="text-sm text-white">Karim B.</p>
                <p className="text-xs text-zinc-500">Propriétaire, Paris · Bien à Alger</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <Link href="/" className="inline-flex items-center gap-2 text-xs text-zinc-500 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" /> Retour à l&apos;accueil
          </Link>

          <h1 className="font-display text-5xl leading-none text-bone mb-3">Connexion</h1>
          <p className="text-sm text-zinc-500 mb-8">
            Pas encore de compte ?{' '}
            <Link href="/auth/register" className="text-white hover:text-gold transition-colors">
              Créer un compte
            </Link>
          </p>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <Input
              label="Email"
              type="email"
              placeholder="votre@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="relative">
              <Input
                label="Mot de passe"
                type={showPass ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPass((s) => !s)}
                className="absolute right-3 top-8 text-zinc-500 hover:text-zinc-300"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {error && (
              <p className={`text-xs ${error.startsWith('✓') ? 'text-emerald-400' : 'text-red-400'}`}>
                {error}
              </p>
            )}

            <Button type="submit" variant="primary" loading={loading} className="w-full mt-2">
              Se connecter
            </Button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-crimson-900/30" />
            </div>
            <div className="relative flex justify-center text-xs text-zinc-600 bg-zinc-950 px-3">ou</div>
          </div>

          <Button
            variant="secondary"
            className="w-full"
            onClick={handleMagicLink}
            loading={loading}
          >
            Connexion par lien magique
          </Button>
        </div>
      </div>
    </div>
  );
}
