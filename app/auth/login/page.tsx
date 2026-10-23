'use client';
// app/auth/login/page.tsx — Connexion
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { homeForUser } from '@/lib/auth';
import { AuthFrame } from '@/components/app/AuthFrame';
import { Field, Notice, TextInput } from '@/components/app/ui';
import { PasswordInput } from '@/components/app/PasswordInput';

type Msg = { tone: 'success' | 'error'; text: string } | null;

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<Msg>(null);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('error') === 'lien') {
      setMsg({ tone: 'error', text: 'Ce lien a expiré ou a déjà servi. Connectez-vous ou demandez un nouveau lien.' });
    }
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMsg(null);
    const supabase = createClient();
    const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });

    if (error || !data.user) {
      setMsg({
        tone: 'error',
        text: error?.message.toLowerCase().includes('not confirmed')
          ? 'Confirmez d’abord votre email : ouvrez le lien que nous vous avons envoyé.'
          : 'Email ou mot de passe incorrect.',
      });
      setLoading(false);
      return;
    }

    router.replace(await homeForUser(supabase, data.user.id));
    router.refresh();
  }

  async function sendLink(kind: 'magic' | 'reset') {
    if (!email.trim()) {
      setMsg({ tone: 'error', text: 'Entrez d’abord votre adresse email.' });
      return;
    }
    setLoading(true);
    setMsg(null);
    const supabase = createClient();
    const callback = `${window.location.origin}/auth/callback`;
    const { error } =
      kind === 'magic'
        ? await supabase.auth.signInWithOtp({ email: email.trim(), options: { emailRedirectTo: callback, shouldCreateUser: false } })
        : await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${callback}?next=/dashboard/settings` });
    setLoading(false);
    setMsg(
      error
        ? { tone: 'error', text: 'L’envoi a échoué. Vérifiez l’adresse et réessayez dans une minute.' }
        : {
            tone: 'success',
            text:
              kind === 'magic'
                ? 'Lien envoyé : ouvrez votre boîte mail et cliquez dessus pour entrer.'
                : 'Email envoyé : cliquez sur le lien, puis choisissez un nouveau mot de passe dans Paramètres.',
          }
    );
  }

  return (
    <AuthFrame>
      <h1 className="font-wide text-3xl leading-tight text-paper sm:text-4xl">Connexion</h1>
      <p className="mt-2 text-[15px] text-white/55">
        Pas encore de compte ?{' '}
        <Link href="/auth/register" className="font-medium text-accent-300 hover:text-accent-200">
          Créer mon espace
        </Link>
      </p>

      <form onSubmit={handleLogin} className="mt-8 flex flex-col gap-5">
        <Field label="Adresse email">
          <TextInput type="email" placeholder="vous@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
        </Field>
        <Field label="Mot de passe">
          <PasswordInput value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
        </Field>
        <button type="button" onClick={() => sendLink('reset')} className="-mt-2 self-end text-sm text-white/55 hover:text-white">
          Mot de passe oublié ?
        </button>

        {msg && <Notice tone={msg.tone}>{msg.text}</Notice>}

        <button type="submit" disabled={loading} className="btn-primary btn-lg w-full disabled:opacity-60">
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          Se connecter
        </button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-white/35">
        <span className="h-px flex-1 bg-white/10" /> ou <span className="h-px flex-1 bg-white/10" />
      </div>

      <button type="button" onClick={() => sendLink('magic')} disabled={loading} className="btn-ghost btn-lg w-full disabled:opacity-60">
        Recevoir un lien de connexion par email
      </button>
      <p className="mt-6 text-center text-xs text-white/40">Vous restez connecté sur cet appareil jusqu’à la déconnexion.</p>
    </AuthFrame>
  );
}
