// app/admin/clients/page.tsx — everyone with an account, their properties and requests
import { Building2, Inbox, Mail, MapPin, Phone, Users } from 'lucide-react';
import { getSession } from '@/lib/session';
import { wilayaLabel } from '@/lib/labels';
import { formatDate } from '@/lib/utils';
import { EmptyState, PageHeader, Panel, StatTile } from '@/components/app/ui';

type Person = {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  role: string;
  country_residence: string;
  created_at: string;
  properties: { id: string; title: string; wilaya: string }[];
  service_bookings: { id: string; status: string }[];
};

export default async function ClientsPage() {
  const { supabase } = await getSession();
  const { data } = await supabase
    .from('users')
    .select(
      'id, full_name, email, phone, role, country_residence, created_at, properties!properties_owner_id_fkey(id, title, wilaya), service_bookings!service_bookings_client_id_fkey(id, status)'
    )
    .order('created_at', { ascending: false });
  const people = (data ?? []) as unknown as Person[];
  const clients = people.filter((p) => p.role !== 'admin');
  const team = people.filter((p) => p.role === 'admin');
  const propCount = clients.reduce((n, c) => n + c.properties.length, 0);
  const openCount = clients.reduce((n, c) => n + c.service_bookings.filter((b) => ['pending', 'confirmed', 'in_progress'].includes(b.status)).length, 0);

  const card = (p: Person) => (
    <li key={p.id} className="flex flex-col gap-4 rounded-3xl bg-zinc-900 p-5 ring-1 ring-white/[0.06]">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-sm font-semibold text-paper ring-1 ring-white/10">
          {p.full_name.slice(0, 2).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-medium text-paper">{p.full_name}</p>
          <p className="text-[13px] text-white/50">
            {p.role === 'admin' ? 'Équipe' : `Client depuis le ${formatDate(p.created_at)}`} · {p.country_residence}
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-1.5 text-[13px] text-white/60">
        <a href={`mailto:${p.email}`} className="inline-flex items-center gap-2 truncate hover:text-white">
          <Mail className="h-3.5 w-3.5 shrink-0" /> {p.email}
        </a>
        {p.phone ? (
          <a href={`tel:${p.phone}`} className="inline-flex items-center gap-2 hover:text-white">
            <Phone className="h-3.5 w-3.5 shrink-0" /> {p.phone}
          </a>
        ) : (
          <span className="inline-flex items-center gap-2 text-white/35">
            <Phone className="h-3.5 w-3.5 shrink-0" /> Pas de téléphone
          </span>
        )}
      </div>
      {p.properties.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {p.properties.map((b) => (
            <li key={b.id} className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1.5 text-xs text-white/75">
              <MapPin className="h-3 w-3" /> {b.title} · {wilayaLabel(b.wilaya)}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-auto flex gap-4 border-t border-white/[0.06] pt-3 text-[13px] text-white/55">
        <span className="inline-flex items-center gap-1.5">
          <Building2 className="h-3.5 w-3.5" /> {p.properties.length} bien{p.properties.length > 1 ? 's' : ''}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Inbox className="h-3.5 w-3.5" /> {p.service_bookings.length} demande{p.service_bookings.length > 1 ? 's' : ''}
        </span>
      </div>
    </li>
  );

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader title="Clients" subtitle="Toutes les personnes inscrites, leurs biens et leurs demandes." />

      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatTile label="Clients inscrits" value={clients.length} icon={Users} />
        <StatTile label="Biens suivis" value={propCount} icon={Building2} />
        <StatTile label="Demandes ouvertes" value={openCount} icon={Inbox} href="/admin/dispatch" />
        <StatTile label="Membres de l’équipe" value={team.length} icon={Users} />
      </section>

      {clients.length > 0 ? (
        <ul className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">{clients.map(card)}</ul>
      ) : (
        <EmptyState icon={Users} title="Pas encore de client" text="Les personnes qui créent un compte depuis le site apparaissent ici." className="bg-zinc-900" />
      )}

      <Panel title="Équipe" action={<span className="text-sm text-white/50">{team.length}</span>}>
        <ul className="flex flex-col divide-y divide-white/[0.06]">
          {team.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3 first:pt-0 last:pb-0">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-800 text-xs font-semibold text-paper ring-1 ring-white/10">{p.full_name.slice(0, 2).toUpperCase()}</span>
              <span className="text-[15px] text-paper">{p.full_name}</span>
              <a href={`mailto:${p.email}`} className="text-sm text-white/55 hover:text-white">
                {p.email}
              </a>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
