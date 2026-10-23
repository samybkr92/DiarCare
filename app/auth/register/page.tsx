'use client';
// app/auth/register/page.tsx — Créer mon espace
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Loader2, MailCheck } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { homeForUser } from '@/lib/auth';
import { AuthFrame } from '@/components/app/AuthFrame';
import { Field, Notice, TextInput } from '@/components/app/ui';
import { PasswordInput } from '@/components/app/PasswordInput';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ fullName: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sentTo, setSentTo] = useState('');

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (form.password.length < 8) {
      setError('Le mot de passe doit contenir au moins 8 caractères.');
      return;
    }
    setLoading(true);
    setError('');
    const supabase = createClient();
    const { data, error: authError } = await supabase.auth.signUp({
      email: form.email.trim(),
      password: form.password,
      options: {
        data: { full_name: form.fullName.trim() },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (authError) {
      setError(
        authError.message.toLowerCase().includes('already')
          ? 'Un compte existe déjà avec cet email. Connectez-vous.'
          : 'La création du compte a échoué. Vérifiez vos informations et réessayez.'
      );
      setLoading(false);
      return;
    }

    // email confirmation is on: no session until the link in the email is opened
    if (!data.session || !data.user) {
      setSentTo(form.email.trim());
      setLoading(false);
      return;
    }

    router.replace(await homeForUser(supabase, data.user.id));
    router.refresh();
  }

  if (sentTo) {
    return (
      <AuthFrame>
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-500/15 text-accent-300">
          <MailCheck className="h-7 w-7" />
        </span>
        <h1 className="font-wide mt-6 text-3xl leading-tight text-paper">Vérifiez vos emails</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-white/60">
          Nous avons envoyé un lien à <strong className="text-paper">{sentTo}</strong>. Cliquez dessus : votre espace s’ouvre directement, sans
          retaper votre mot de passe.
        </p>
        <p className="mt-3 text-sm text-white/45">Rien reçu ? Regardez dans les courriers indésirables.</p>
        <Link href="/auth/login" className="btn-ghost btn-lg mt-8 w-full">
          Aller à la connexion
        </Link>
      </AuthFrame>
    );
  }

  return (
    <AuthFrame>
      <h1 className="font-wide text-3xl leading-tight text-paper sm:text-4xl">Créer mon espace</h1>
      <p className="mt-2 text-[15px] text-white/55">
        Déjà inscrit ?{' '}
        <Link href="/auth/login" className="font-medium text-accent-300 hover:text-accent-200">
          Se connecter
        </Link>
      </p>

      <form onSubmit={handleRegister} className="mt-8 flex flex-col gap-5">
        <Field label="Nom complet">
          <TextInput value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="Ex. : Amine Benali" required autoComplete="name" />
        </Field>
        <Field label="Adresse email">
          <TextInput type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="vous@email.com" required autoComplete="email" />
        </Field>
        <Field label="Mot de passe" hint="8 caractères minimum.">
          <PasswordInput value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required autoComplete="new-password" />
        </Field>

        {error && <Notice tone="error">{error}</Notice>}

        <button type="submit" disabled={loading} className="btn-primary btn-lg w-full disabled:opacity-60">
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          Créer mon espace gratuitement
        </button>
        <p className="text-center text-xs text-white/40">Gratuit, sans engagement. Vous ne payez que les services demandés.</p>
      </form>
    </AuthFrame>
  );
}
