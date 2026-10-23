'use client';
// components/app/RequestSheet.tsx — "Demander un devis gratuit": one short form for any request.
// A client with no property yet describes it here, so a first request never hits a dead end.
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useShellStore } from '@/lib/store';
import { PROPERTY_TYPES, REQUEST_OPTIONS, WILAYAS } from '@/lib/labels';
import { Field, Notice, SelectInput, Sheet, TextArea, TextInput } from './ui';

type PropertyOption = { id: string; title: string; wilaya: string };

const NEW_PROPERTY = '__new__';

function inDays(n: number) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

export function RequestSheet() {
  const router = useRouter();
  const { requestOpen, requestPreset, closeRequest } = useShellStore();

  const [properties, setProperties] = useState<PropertyOption[] | null>(null);
  const [category, setCategory] = useState('security_inspection');
  const [propertyId, setPropertyId] = useState('');
  const [date, setDate] = useState(inDays(3));
  const [notes, setNotes] = useState('');
  const [newProp, setNewProp] = useState({ title: '', wilaya: 'Algiers', property_type: 'apartment', address: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!requestOpen) return;
    setSent(false);
    setError('');
    setNotes('');
    setDate(inDays(3));
    if (requestPreset) setCategory(requestPreset);

    const supabase = createClient();
    (async () => {
      let list: PropertyOption[] = [];
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) setError('Votre session a expiré. Reconnectez-vous.');
        else {
          const { data } = await supabase
            .from('properties')
            .select('id, title, wilaya')
            .eq('owner_id', user.id)
            .order('created_at', { ascending: true });
          list = data ?? [];
        }
      } catch {
        setError('Connexion impossible pour le moment. Réessayez dans un instant.');
      }
      setProperties(list);
      setPropertyId(list[0]?.id ?? NEW_PROPERTY);
    })();
  }, [requestOpen, requestPreset]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    const supabase = createClient();
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Votre session a expiré. Reconnectez-vous.');

      let pid = propertyId;
      if (pid === NEW_PROPERTY) {
        if (!newProp.title.trim() || !newProp.address.trim()) throw new Error('Donnez un nom et une adresse à votre bien.');
        const { data, error } = await supabase
          .from('properties')
          .insert({ owner_id: user.id, ...newProp, title: newProp.title.trim(), address: newProp.address.trim() })
          .select('id')
          .single();
        if (error) throw error;
        pid = data.id;
      }

      const { error } = await supabase.from('service_bookings').insert({
        client_id: user.id,
        property_id: pid,
        service_category: category,
        scheduled_date: new Date(`${date}T09:00:00`).toISOString(),
        status: 'pending',
        cost_eur: 0,
        notes: notes.trim() || null,
      });
      if (error) throw error;

      setSent(true);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "L'envoi a échoué. Réessayez dans un instant.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Sheet open={requestOpen} onClose={closeRequest} title={sent ? 'Demande envoyée' : 'Demander un devis gratuit'}>
      {sent ? (
        <div className="flex flex-col items-center gap-5 py-4 text-center">
          <CheckCircle2 className="h-14 w-14 text-emerald-300" />
          <p className="max-w-sm text-[15px] text-white/70">
            C’est noté. Un membre de l’équipe vous répond <strong className="text-paper">sous 2 heures</strong> avec un prix clair, sans engagement.
          </p>
          <div className="flex w-full flex-col gap-2 sm:flex-row">
            <Link href="/dashboard/services#mes-demandes" onClick={closeRequest} className="btn-primary flex-1 !py-3.5">
              Suivre ma demande
            </Link>
            <button type="button" onClick={closeRequest} className="btn-ghost flex-1 !py-3.5">
              Fermer
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-5">
          <p className="-mt-2 text-sm text-white/55">Gratuit et sans engagement. Réponse en moins de 2 heures.</p>

          <Field label="De quoi avez-vous besoin ?">
            <SelectInput value={category} onChange={(e) => setCategory(e.target.value)} options={REQUEST_OPTIONS} />
          </Field>

          {properties === null ? (
            <div className="flex items-center gap-2 text-sm text-white/50">
              <Loader2 className="h-4 w-4 animate-spin" /> Chargement de vos biens…
            </div>
          ) : (
            <Field label="Pour quel bien ?">
              <SelectInput
                value={propertyId}
                onChange={(e) => setPropertyId(e.target.value)}
                options={[
                  ...properties.map((p) => ({ value: p.id, label: p.title })),
                  { value: NEW_PROPERTY, label: '+ Un nouveau bien' },
                ]}
              />
            </Field>
          )}

          {propertyId === NEW_PROPERTY && (
            <div className="grid gap-4 rounded-2xl bg-zinc-950/60 p-4 ring-1 ring-white/[0.06] sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field label="Nom du bien">
                  <TextInput
                    value={newProp.title}
                    onChange={(e) => setNewProp({ ...newProp, title: e.target.value })}
                    placeholder="Ex. : Maison familiale"
                    required
                  />
                </Field>
              </div>
              <Field label="Wilaya">
                <SelectInput value={newProp.wilaya} onChange={(e) => setNewProp({ ...newProp, wilaya: e.target.value })} options={WILAYAS} />
              </Field>
              <Field label="Type">
                <SelectInput
                  value={newProp.property_type}
                  onChange={(e) => setNewProp({ ...newProp, property_type: e.target.value })}
                  options={PROPERTY_TYPES}
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Adresse ou quartier">
                  <TextInput
                    value={newProp.address}
                    onChange={(e) => setNewProp({ ...newProp, address: e.target.value })}
                    placeholder="Ex. : Cité des Pins, Hydra"
                    required
                  />
                </Field>
              </div>
            </div>
          )}

          <Field label="Date souhaitée" hint="Nous confirmons l’heure avec vous.">
            <TextInput type="date" value={date} min={inDays(1)} onChange={(e) => setDate(e.target.value)} required />
          </Field>

          <Field label="Précisions (facultatif)">
            <TextArea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ex. : fuite sous l’évier de la cuisine, clés chez le voisin du 2e."
            />
          </Field>

          {error && <Notice tone="error">{error}</Notice>}

          <button type="submit" disabled={busy || properties === null} className="btn-primary btn-lg w-full disabled:opacity-60">
            {busy && <Loader2 className="h-4 w-4 animate-spin" />}
            Envoyer ma demande
          </button>
        </form>
      )}
    </Sheet>
  );
}
