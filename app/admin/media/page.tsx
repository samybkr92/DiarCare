// app/admin/media/page.tsx — Travaux & photos: open sites, move them forward, post photos
import { Hammer } from 'lucide-react';
import { getSession } from '@/lib/session';
import { wilayaLabel } from '@/lib/labels';
import { EmptyState, PageHeader } from '@/components/app/ui';
import { NewRenovationButton } from '@/components/admin/NewRenovationButton';
import { RenovationEditor, type AdminRenovation } from '@/components/admin/RenovationEditor';

export default async function AdminWorksPage() {
  const { supabase } = await getSession();
  const [{ data: renos }, { data: props }] = await Promise.all([
    supabase
      .from('renovations')
      .select(
        'id, title, current_phase, total_budget_eur, spent_eur, escrow_status, progress_percent, properties(title, wilaya, owner:users!properties_owner_id_fkey(full_name)), renovation_updates(id, media_url, media_type, created_at)'
      )
      .order('created_at', { ascending: false }),
    supabase.from('properties').select('id, title, wilaya, owner:users!properties_owner_id_fkey(full_name)').order('created_at', { ascending: false }),
  ]);
  const list = (renos ?? []) as unknown as AdminRenovation[];
  const options = ((props ?? []) as unknown as { id: string; title: string; wilaya: string; owner: { full_name: string } | null }[]).map((p) => ({
    id: p.id,
    label: `${p.title} · ${wilayaLabel(p.wilaya)} · ${p.owner?.full_name ?? 'Client'}`,
  }));

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader
        title="Travaux & photos"
        subtitle="Créez un chantier quand le devis est accepté, mettez à jour l’étape et publiez les photos : le client suit tout en direct."
        actions={<NewRenovationButton properties={options} />}
      />
      {list.length > 0 ? (
        <div className="flex flex-col gap-6">
          {list.map((r) => (
            <RenovationEditor key={r.id} r={r} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Hammer}
          title="Aucun chantier"
          text={options.length ? 'Créez le premier chantier dès qu’un client accepte un devis travaux.' : 'Il faut d’abord qu’un client ajoute un bien depuis son espace.'}
          className="bg-zinc-900 py-16"
        />
      )}
    </div>
  );
}
