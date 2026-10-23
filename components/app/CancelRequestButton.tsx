'use client';
// components/app/CancelRequestButton.tsx — a client can cancel a request until the team confirms it
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export function CancelRequestButton({ id }: { id: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function cancel() {
    if (!window.confirm('Annuler cette demande ?')) return;
    setBusy(true);
    const { error } = await createClient().from('service_bookings').update({ status: 'cancelled' }).eq('id', id);
    setBusy(false);
    if (error) window.alert("L'annulation a échoué. Réessayez dans un instant.");
    else router.refresh();
  }

  return (
    <button type="button" onClick={cancel} disabled={busy} className="text-[13px] text-white/45 underline-offset-4 hover:text-red-200 hover:underline disabled:opacity-50">
      Annuler
    </button>
  );
}
