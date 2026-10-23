'use client';
// components/app/SettingsView.tsx — Paramètres: profile, password, currency, account
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Loader2, LogOut } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import type { Profile } from '@/lib/session';
import { CurrencySwitch } from '@/components/landing/CurrencySwitch';
import { SKY_MODES } from '@/components/landing/SkySwitcher';
import { useSkyStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { Field, Notice, PageHeader, Panel, SelectInput, TextInput } from './ui';

const COUNTRIES = ['France', 'Belgique', 'Suisse', 'Allemagne', 'Royaume-Uni', 'Espagne', 'Italie', 'Canada', 'États-Unis', 'Algérie', 'Autre'].map(
  (c) => ({ value: c, label: c })
);

type Msg = { tone: 'success' | 'error'; text: string } | null;

export function SettingsView({ profile, area }: { profile: Profile; area: 'client' | 'admin' }) {
  const router = useRouter();
  const { mode: skyMode, setMode: setSkyMode } = useSkyStore();

  const [form, setForm] = useState({
    full_name: profile.full_name,
    phone: profile.phone ?? '',
    country_residence: COUNTRIES.some((c) => c.value === profile.country_residence) ? profile.country_residence : 'Autre',
  });
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState<Msg>(null);

  const [pwd, setPwd] = useState({ next: '', confirm: '' });
  const [savingPwd, setSavingPwd] = useState(false);
  const [pwdMsg, setPwdMsg] = useState<Msg>(null);

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMsg(null);
    const { error } = await createClient()
      .from('users')
      .update({ full_name: form.full_name.trim(), phone: form.phone.trim() || null, country_residence: form.country_residence })
      .eq('id', profile.id);
    setSavingProfile(false);
    if (error) setProfileMsg({ tone: 'error', text: "L'enregistrement a échoué. Réessayez dans un instant." });
    else {
      setProfileMsg({ tone: 'success', text: 'Vos informations sont enregistrées.' });
      router.refresh();
    }
  }

  async function savePassword(e: React.FormEvent) {
    e.preventDefault();
    setPwdMsg(null);
    if (pwd.next.length < 8) return setPwdMsg({ tone: 'error', text: 'Le mot de passe doit faire au moins 8 caractères.' });
    if (pwd.next !== pwd.confirm) return setPwdMsg({ tone: 'error', text: 'Les deux mots de passe ne sont pas identiques.' });
    setSavingPwd(true);
    const { error } = await createClient().auth.updateUser({ password: pwd.next });
    setSavingPwd(false);
    if (error) setPwdMsg({ tone: 'error', text: 'Le changement a échoué. Choisissez un autre mot de passe ou réessayez.' });
    else {
      setPwd({ next: '', confirm: '' });
      setPwdMsg({ tone: 'success', text: 'Mot de passe changé.' });
    }
  }

  async function signOut() {
    await createClient().auth.signOut();
    router.replace('/');
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader title="Paramètres" subtitle="Vos informations, votre mot de passe et vos préférences." />

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="flex flex-col gap-6 xl:col-span-2">
          <Panel title="Mon profil">
            <form onSubmit={saveProfile} className="grid gap-5 sm:grid-cols-2">
              <Field label="Nom complet">
                <TextInput value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} required autoComplete="name" />
              </Field>
              <Field label="Téléphone (WhatsApp de préférence)">
                <TextInput
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+33 6 12 34 56 78"
                  autoComplete="tel"
                />
              </Field>
              <Field label="Pays où vous vivez">
                <SelectInput value={form.country_residence} onChange={(e) => setForm({ ...form, country_residence: e.target.value })} options={COUNTRIES} />
              </Field>
              <Field label="Adresse email" hint="Pour la changer, écrivez-nous.">
                <TextInput value={profile.email} disabled className="cursor-not-allowed opacity-60" />
              </Field>
              {profileMsg && (
                <div className="sm:col-span-2">
                  <Notice tone={profileMsg.tone}>{profileMsg.text}</Notice>
                </div>
              )}
              <div className="sm:col-span-2">
                <button type="submit" disabled={savingProfile} className="btn-primary btn-lg disabled:opacity-60">
                  {savingProfile && <Loader2 className="h-4 w-4 animate-spin" />}
                  Enregistrer
                </button>
              </div>
            </form>
          </Panel>

          <Panel title="Mot de passe">
            <form onSubmit={savePassword} className="grid gap-5 sm:grid-cols-2">
              <Field label="Nouveau mot de passe" hint="8 caractères minimum.">
                <TextInput type="password" value={pwd.next} onChange={(e) => setPwd({ ...pwd, next: e.target.value })} autoComplete="new-password" required />
              </Field>
              <Field label="Confirmer le mot de passe">
                <TextInput type="password" value={pwd.confirm} onChange={(e) => setPwd({ ...pwd, confirm: e.target.value })} autoComplete="new-password" required />
              </Field>
              {pwdMsg && (
                <div className="sm:col-span-2">
                  <Notice tone={pwdMsg.tone}>{pwdMsg.text}</Notice>
                </div>
              )}
              <div className="sm:col-span-2">
                <button type="submit" disabled={savingPwd} className="btn-ghost btn-lg disabled:opacity-60">
                  {savingPwd && <Loader2 className="h-4 w-4 animate-spin" />}
                  Changer le mot de passe
                </button>
              </div>
            </form>
          </Panel>
        </div>

        <div className="flex flex-col gap-6">
          <Panel title="Préférences">
            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium text-white/80">Afficher les prix en</p>
              <p className="text-xs text-white/45">Euros ou dinars, sur tout le site.</p>
              <CurrencySwitch className="mt-2 self-start" />
            </div>
            <div className="mt-6 flex flex-col gap-2 border-t border-white/[0.06] pt-5">
              <p className="text-sm font-medium text-white/80">Ambiance du ciel</p>
              <p className="text-xs text-white/45">Le ciel des illustrations : l’heure réelle à Alger, ou celle que vous préférez.</p>
              <div className="mt-2 grid grid-cols-1 gap-1.5">
                {SKY_MODES.map((m) => (
                  <button
                    key={m.value}
                    type="button"
                    onClick={() => setSkyMode(m.value)}
                    aria-pressed={skyMode === m.value}
                    className={cn(
                      'flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors',
                      skyMode === m.value ? 'bg-paper text-ink' : 'bg-white/[0.04] text-white/75 hover:bg-white/[0.08]'
                    )}
                  >
                    <m.icon className="h-4 w-4" />
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          </Panel>

          <Panel title="Mon compte" className="flex-1">
            <dl className="flex flex-col gap-4 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-white/50">Type de compte</dt>
                <dd className="rounded-full bg-accent-500/15 px-3 py-1 text-accent-200">{profile.role === 'admin' ? 'Équipe DiarCare' : 'Client'}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-white/50">Email</dt>
                <dd className="truncate text-paper">{profile.email}</dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-col gap-2">
              {profile.role === 'admin' && (
                <Link href={area === 'admin' ? '/dashboard' : '/admin'} className="btn-ghost w-full !py-3">
                  {area === 'admin' ? 'Voir l’espace client' : 'Aller à l’espace admin'}
                </Link>
              )}
              <button type="button" onClick={signOut} className="btn-ghost w-full !py-3 text-red-200 hover:!bg-red-500/10">
                <LogOut className="h-4 w-4" /> Déconnexion
              </button>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
