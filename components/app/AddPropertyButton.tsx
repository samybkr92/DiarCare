'use client';
// components/app/AddPropertyButton.tsx — "Ajouter un bien": button + short form
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Loader2, Plus } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { PROPERTY_TYPES, WILAYAS } from '@/lib/labels';
import { cn } from '@/lib/utils';
import { Field, Notice, SelectInput, Sheet, TextInput } from './ui';

const EMPTY = { title: '', wilaya: 'Algiers', property_type: 'apartment', address: '', surface_m2: '' };

export function AddPropertyButton({
  className,
  variant = 'primary',
  autoOpen = false,
  label = 'Ajouter un bien',
}: {
  className?: string;
  variant?: 'primary' | 'ghost';
  autoOpen?: boolean;
  label?: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (autoOpen) setOpen(true);
  }, [autoOpen]);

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
    const { error } = await supabase.from('properties').insert({
      owner_id: user.id,
      title: form.title.trim(),
      wilaya: form.wilaya,
      property_type: form.property_type,
      address: form.address.trim(),
      surface_m2: form.surface_m2 ? Number(form.surface_m2) : null,
    });
    setBusy(false);
    if (error) {
      setError("Le bien n'a pas pu être ajouté. Réessayez dans un instant.");
      return;
    }
    setForm(EMPTY);
    setOpen(false);
    router.replace('/dashboard/properties');
    router.refresh();
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={cn(variant === 'primary' ? 'btn-primary' : 'btn-ghost', className)}>
        <Plus className="h-5 w-5" />
        {label}
      </button>
      <Sheet open={open} onClose={() => setOpen(false)} title="Ajouter un bien">
        <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field label="Nom du bien" hint="Comme vous l’appelez en famille.">
              <TextInput
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Ex. : Appartement de Hydra"
                required
                autoFocus
              />
            </Field>
          </div>
          <Field label="Wilaya">
            <SelectInput value={form.wilaya} onChange={(e) => setForm({ ...form, wilaya: e.target.value })} options={WILAYAS} />
          </Field>
          <Field label="Type de bien">
            <SelectInput value={form.property_type} onChange={(e) => setForm({ ...form, property_type: e.target.value })} options={PROPERTY_TYPES} />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Adresse ou quartier">
              <TextInput
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="Ex. : 12 rue des Pins, Hydra"
                required
              />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Surface en m² (facultatif)">
              <TextInput
                type="number"
                min={1}
                inputMode="numeric"
                value={form.surface_m2}
                onChange={(e) => setForm({ ...form, surface_m2: e.target.value })}
                placeholder="Ex. : 120"
              />
            </Field>
          </div>
          {error && (
            <div className="sm:col-span-2">
              <Notice tone="error">{error}</Notice>
            </div>
          )}
          <button type="submit" disabled={busy} className="btn-primary btn-lg w-full disabled:opacity-60 sm:col-span-2">
            {busy && <Loader2 className="h-4 w-4 animate-spin" />}
            Enregistrer mon bien
          </button>
        </form>
      </Sheet>
    </>
  );
}
