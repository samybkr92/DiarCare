'use client';
// components/app/BookCallButton.tsx — book a video call with the team
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Video } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { cn } from '@/lib/utils';
import { Field, Notice, SelectInput, Sheet, TextArea, TextInput } from './ui';

const SUBJECTS = [
  'Faire le point sur mon bien',
  'Un projet de travaux',
  'Une question de papiers',
  'Louer ou vendre mon bien',
  'Autre sujet',
].map((s) => ({ value: s, label: s }));

const SLOTS = Array.from({ length: 19 }, (_, i) => {
  const h = 9 + Math.floor(i / 2);
  const m = i % 2 ? '30' : '00';
  const v = `${String(h).padStart(2, '0')}:${m}`;
  return { value: v, label: v.replace(':', ' h ') };
});

function inDays(n: number) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

export function BookCallButton({ className, variant = 'primary' }: { className?: string; variant?: 'primary' | 'ghost' }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [subject, setSubject] = useState(SUBJECTS[0].value);
  const [date, setDate] = useState(inDays(2));
  const [time, setTime] = useState('10:00');
  const [notes, setNotes] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (open) {
      setSent(false);
      setError('');
    }
  }, [open]);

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
    const { error } = await supabase.from('meetings').insert({
      client_id: user.id,
      title: subject,
      scheduled_at: new Date(`${date}T${time}:00`).toISOString(),
      duration_minutes: 30,
      status: 'scheduled',
      notes: notes.trim() || null,
    });
    setBusy(false);
    if (error) {
      setError("Le rendez-vous n'a pas pu être enregistré. Réessayez dans un instant.");
      return;
    }
    setNotes('');
    setSent(true);
    router.refresh();
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={cn(variant === 'primary' ? 'btn-primary' : 'btn-ghost', className)}>
        <Video className="h-5 w-5" />
        Réserver un appel
      </button>
      <Sheet open={open} onClose={() => setOpen(false)} title={sent ? 'Rendez-vous réservé' : 'Réserver un appel vidéo'}>
        {sent ? (
          <div className="flex flex-col items-center gap-5 py-4 text-center">
            <CheckCircle2 className="h-14 w-14 text-emerald-300" />
            <p className="max-w-sm text-[15px] text-white/70">
              C’est réservé. Le lien de l’appel apparaîtra dans « Rendez-vous » et vous sera envoyé par email.
            </p>
            <button type="button" onClick={() => setOpen(false)} className="btn-primary btn-lg w-full">
              Fermer
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Field label="Sujet de l’appel">
                <SelectInput value={subject} onChange={(e) => setSubject(e.target.value)} options={SUBJECTS} />
              </Field>
            </div>
            <Field label="Jour">
              <TextInput type="date" value={date} min={inDays(1)} onChange={(e) => setDate(e.target.value)} required />
            </Field>
            <Field label="Heure (la vôtre)">
              <SelectInput value={time} onChange={(e) => setTime(e.target.value)} options={SLOTS} />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Ce que vous voulez aborder (facultatif)">
                <TextArea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Quelques mots pour que l’on prépare l’appel." />
              </Field>
            </div>
            {error && (
              <div className="sm:col-span-2">
                <Notice tone="error">{error}</Notice>
              </div>
            )}
            <button type="submit" disabled={busy} className="btn-primary btn-lg w-full disabled:opacity-60 sm:col-span-2">
              {busy && <Loader2 className="h-4 w-4 animate-spin" />}
              Confirmer · 30 minutes, gratuit
            </button>
          </form>
        )}
      </Sheet>
    </>
  );
}
