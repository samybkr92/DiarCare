'use client';
// components/app/OpenCaseButton.tsx — "Ouvrir un dossier" for paperwork
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { LEGAL_TYPES } from '@/lib/labels';
import { cn } from '@/lib/utils';
import { Field, Notice, SelectInput, Sheet, TextArea } from './ui';

export function OpenCaseButton({
  preset,
  className,
  variant = 'primary',
  children = 'Ouvrir un dossier',
}: {
  preset?: string;
  className?: string;
  variant?: 'primary' | 'ghost';
  children?: React.ReactNode;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [props, setProps] = useState<{ id: string; title: string }[]>([]);
  const [caseType, setCaseType] = useState(preset ?? 'title_deed');
  const [propertyId, setPropertyId] = useState('');
  const [description, setDescription] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    setSent(false);
    setError('');
    setCaseType(preset ?? 'title_deed');
    const supabase = createClient();
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase.from('properties').select('id, title').eq('owner_id', user.id).order('created_at');
      setProps(data ?? []);
    })();
  }, [open, preset]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setBusy(false);
      setError('Votre session a expiré. Reconnectez-vous.');
      return;
    }
    const { error } = await supabase.from('legal_cases').insert({
      client_id: user.id,
      property_id: propertyId || null,
      case_type: caseType,
      description: description.trim(),
      status: 'open',
    });
    setBusy(false);
    if (error) {
      setError("Le dossier n'a pas pu être créé. Réessayez dans un instant.");
      return;
    }
    setDescription('');
    setSent(true);
    router.refresh();
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={cn(variant === 'primary' ? 'btn-primary' : 'btn-ghost', className)}>
        {children}
      </button>
      <Sheet open={open} onClose={() => setOpen(false)} title={sent ? 'Dossier ouvert' : 'Ouvrir un dossier'}>
        {sent ? (
          <div className="flex flex-col items-center gap-5 py-4 text-center">
            <CheckCircle2 className="h-14 w-14 text-emerald-300" />
            <p className="max-w-sm text-[15px] text-white/70">
              Votre dossier est ouvert. Un juriste vous contacte sous 48 heures pour vous dire quels documents réunir.
            </p>
            <button type="button" onClick={() => setOpen(false)} className="btn-primary btn-lg w-full">
              Fermer
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-5">
            <Field label="Quel type de démarche ?">
              <SelectInput value={caseType} onChange={(e) => setCaseType(e.target.value)} options={LEGAL_TYPES} />
            </Field>
            <Field label="Bien concerné">
              <SelectInput
                value={propertyId}
                onChange={(e) => setPropertyId(e.target.value)}
                options={[{ value: '', label: 'Aucun bien précis' }, ...props.map((p) => ({ value: p.id, label: p.title }))]}
              />
            </Field>
            <Field label="Expliquez votre situation" hint="Avec vos mots. Nous vous dirons ensuite quels papiers fournir.">
              <TextArea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                placeholder="Ex. : mon père est décédé, nous sommes 4 héritiers et la maison n’a pas de livret foncier."
              />
            </Field>
            {error && <Notice tone="error">{error}</Notice>}
            <button type="submit" disabled={busy} className="btn-primary btn-lg w-full disabled:opacity-60">
              {busy && <Loader2 className="h-4 w-4 animate-spin" />}
              Ouvrir mon dossier
            </button>
          </form>
        )}
      </Sheet>
    </>
  );
}
