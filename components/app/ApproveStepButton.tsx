'use client';
// components/app/ApproveStepButton.tsx — the client validates a finished stage, which releases its payment
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Loader2, ShieldCheck } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export function ApproveStepButton({ renovationId }: { renovationId: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function approve() {
    if (!window.confirm('Vous confirmez que cette étape est bien terminée ? Le paiement de l’étape sera versé à l’artisan.')) return;
    setBusy(true);
    setError('');
    const { error } = await createClient().rpc('approve_milestone', { p_renovation_id: renovationId });
    setBusy(false);
    if (error) setError('La validation a échoué. Réessayez dans un instant.');
    else router.refresh();
  }

  return (
    <div className="flex shrink-0 flex-col gap-2">
      <button type="button" onClick={approve} disabled={busy} className="btn-primary btn-lg self-start whitespace-nowrap disabled:opacity-60">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-5 w-5" />}
        Valider l’étape et payer
      </button>
      {error && <p className="text-sm text-red-200">{error}</p>}
    </div>
  );
}
