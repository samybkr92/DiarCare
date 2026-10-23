'use client';
// app/auth/register/page.tsx
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { homeForUser } from '@/lib/auth';
import { Button } from '@/components/ui/Button';
import { Input, Select } from '@/components/ui/Input';

const WILAYAS = [
  { value: 'Algiers', label: 'Alger' },
  { value: 'Tizi Ouzou', label: 'Tizi Ouzou' },
  { value: 'Bejaia', label: 'Béjaïa' },
];

export default function RegisterPage() {
  const router = useRouter();
  const supabase = createClient();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    wilaya: 'Algiers',
  });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sentTo, setSentTo] = useState('');

  function set(field: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (form.password.length < 8) {
      setError('Le mot de passe doit contenir au moins 8 caractères.');
      return;
    }
    setLoading(true);
    setError('');

    const { data, error: authError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: {
          full_name: form.fullName,
          phone: form.phone,
        },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    // Email confirmation is on: no session until the link in the email is opened
    if (!data.session || !data.user) {
      setSentTo(form.email);
      setLoading(false);
      return;
    }

    router.push(await homeForUser(supabase, data.user.id));
    router.refresh();
  }

  if (sentTo) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-8">
        <div className="w-full max-w-md text-center">
          <h1 className="font-wide text-3xl text-bone">VÉRIFIEZ VOS EMAILS</h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            Nous avons envoyé un lien de confirmation à <span className="text-zinc-100">{sentTo}</span>.
            Ouvrez-le pour activer votre espace client.
          </p>
          <Link href="/auth/login" className="btn-primary mt-8">
            Aller à la connexion
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        <Link href="/" className="inline-flex items-center gap-2 text-xs text-zinc-500 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" /> Retour
        </Link>

        <div className="flex items-center gap-2.5 mb-8">
          <div className="w-8 h-8 rounded-full bg-accent-700 shadow-glow flex items-center justify-center">
            <span className="font-wide text-white text-sm leading-none">D</span>
          </div>
          <span className="font-wide text-bone text-xl leading-none">DIARCARE</span>
        </div>

        <h1 className="font-wide text-4xl leading-none text-bone mb-3">Créer votre espace</h1>
        <p className="text-sm text-zinc-500 mb-8">
          Déjà inscrit ?{' '}
          <Link href="/auth/login" className="text-white hover:text-gold transition-colors">Se connecter</Link>
        </p>

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <Input
            label="Nom complet"
            placeholder="Mohamed Amine Benali"
            value={form.fullName}
            onChange={(e) => set('fullName', e.target.value)}
            required
          />
          <Input
            label="Email"
            type="email"
            placeholder="votre@email.com"
            value={form.email}
            onChange={(e) => set('email', e.target.value)}
            required
          />
          <div className="relative">
            <Input
              label="Mot de passe"
              type={showPass ? 'text' : 'password'}
              placeholder="8 caractères minimum"
              value={form.password}
              onChange={(e) => set('password', e.target.value)}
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
          <Input
            label="Téléphone (optionnel)"
            type="tel"
            placeholder="+33 6 12 34 56 78"
            value={form.phone}
            onChange={(e) => set('phone', e.target.value)}
          />
          <Select
            label="Wilaya principale de vos biens"
            options={WILAYAS}
            value={form.wilaya}
            onChange={(e) => set('wilaya', e.target.value)}
          />

          {error && <p className="text-xs text-red-400">{error}</p>}

          <p className="text-xs text-zinc-600">
            En créant un compte, vous acceptez nos{' '}
            <Link href="#" className="text-zinc-400 hover:text-white">CGU</Link> et{' '}
            <Link href="#" className="text-zinc-400 hover:text-white">Politique de Confidentialité</Link>.
          </p>

          <Button type="submit" variant="primary" loading={loading} className="w-full">
            Créer mon espace DiarCare
          </Button>
        </form>
      </div>
    </div>
  );
}
