// components/app/PropertyCard.tsx — one property, with the illustration of its wilaya
import { MapPin, Ruler } from 'lucide-react';
import { propertyTypeLabel, wilayaLabel } from '@/lib/labels';
import { PropertyArt } from './PropertyArt';
import { StatusPill } from './ui';

export type PropertyRow = {
  id: string;
  title: string;
  wilaya: string;
  address: string;
  property_type: string;
  status: string;
  surface_m2: number | null;
};

export function PropertyCard({ p, children }: { p: PropertyRow; children?: React.ReactNode }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-zinc-900 ring-1 ring-white/[0.06]">
      <div className="relative h-44 overflow-hidden sm:h-48">
        <PropertyArt wilaya={p.wilaya} uid={`prop-${p.id}`} />
        <span className="absolute left-4 top-4 rounded-full bg-zinc-950/80 px-3 py-1 text-xs font-medium text-paper">
          {wilayaLabel(p.wilaya)}
        </span>
        <StatusPill status={p.status} className="absolute right-4 top-4 bg-zinc-950/80" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="font-wide text-lg text-paper">{p.title}</h3>
          <p className="mt-0.5 text-sm text-white/55">{propertyTypeLabel(p.property_type)}</p>
        </div>
        <div className="flex flex-col gap-1.5 text-[13px] text-white/50">
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{p.address}</span>
          </span>
          {p.surface_m2 ? (
            <span className="inline-flex items-center gap-2">
              <Ruler className="h-3.5 w-3.5 shrink-0" />
              {Number(p.surface_m2)} m²
            </span>
          ) : null}
        </div>
        {children && <div className="mt-auto flex flex-wrap gap-2 pt-2">{children}</div>}
      </div>
    </article>
  );
}
