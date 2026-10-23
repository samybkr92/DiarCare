// components/app/RequestList.tsx — a client's requests, newest first
import { Building2, CalendarDays } from 'lucide-react';
import { categoryLabel } from '@/lib/labels';
import { formatDate } from '@/lib/utils';
import { Money } from './Money';
import { StatusPill } from './ui';
import { CancelRequestButton } from './CancelRequestButton';

export type RequestRow = {
  id: string;
  service_category: string;
  scheduled_date: string;
  status: string;
  cost_eur: number | null;
  notes: string | null;
  properties: { title: string } | null;
};

export function RequestList({ rows, cancellable = false }: { rows: RequestRow[]; cancellable?: boolean }) {
  return (
    <ul className="flex flex-col divide-y divide-white/[0.06]">
      {rows.map((r) => (
        <li key={r.id} className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-[15px] font-medium text-paper">{categoryLabel(r.service_category)}</p>
            <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-white/50">
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5" />
                {r.properties?.title ?? 'Bien'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5" />
                {formatDate(r.scheduled_date)}
              </span>
            </p>
            {r.notes && <p className="mt-1.5 line-clamp-1 text-[13px] text-white/40">« {r.notes} »</p>}
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <span className="text-sm text-white/60">
              {Number(r.cost_eur) > 0 ? (
                <Money eur={r.cost_eur} className="font-medium text-paper" />
              ) : r.status === 'pending' ? (
                'Prix en préparation'
              ) : null}
            </span>
            <StatusPill status={r.status} />
            {cancellable && r.status === 'pending' && <CancelRequestButton id={r.id} />}
          </div>
        </li>
      ))}
    </ul>
  );
}
