// app/admin/dispatch/page.tsx — Regional Dispatch Desk
import { createClient } from '@/lib/supabase/server';
import { Topbar } from '@/components/dashboard/Topbar';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Badge, StatusBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';
import { formatEur } from '@/lib/currency';
import {
  MapPin, Clock, UserCheck, ShieldAlert,
  Send, PhoneCall, CheckCircle2
} from 'lucide-react';

interface PartnerCandidate {
  id: string;
  name: string;
  wilaya: string;
  specialty: string;
  phone: string;
  rating: number;
  completedJobs: number;
}

const MOCK_PARTNERS: PartnerCandidate[] = [
  { id: 'p1', name: 'Karim Mansouri (Entreprise Travaux Nord)', wilaya: 'Algiers', specialty: 'Gros Œuvre & Plomberie', phone: '+213 550 12 34 56', rating: 4.9, completedJobs: 42 },
  { id: 'p2', name: 'Mourad Ait-Salem (Artisan Peinture)', wilaya: 'Tizi Ouzou', specialty: 'Carrelage & Finitions', phone: '+213 661 22 33 44', rating: 4.8, completedJobs: 28 },
  { id: 'p3', name: 'Youcef Bouzid (Clim & Sanitaire)', wilaya: 'Bejaia', specialty: 'Climatisation & Citernes', phone: '+213 770 99 88 77', rating: 5.0, completedJobs: 35 },
  { id: 'p4', name: 'Yacine Belkacem (Nettoyage Pro)', wilaya: 'Algiers', specialty: 'Ménage & Gardiennage', phone: '+213 560 45 67 89', rating: 4.7, completedJobs: 61 },
];

export default async function DispatchPage() {
  const supabase = createClient();

  const { data: pendingBookings } = await supabase
    .from('service_bookings')
    .select('*, properties(title, wilaya, address), users!client_id(full_name, phone)')
    .order('scheduled_date', { ascending: true });

  const bookings = pendingBookings ?? [];

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Topbar
        title="Centre de Dispatch Régional"
        subtitle="Affectation des prestataires à Alger, Tizi Ouzou et Béjaïa"
      />

      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
        {/* Wilaya Filter / Coverage status */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { wilaya: 'Alger', activeTickets: 5, standbyPartners: 12, responseTime: '< 3h' },
            { wilaya: 'Tizi Ouzou', activeTickets: 3, standbyPartners: 7, responseTime: '< 5h' },
            { wilaya: 'Béjaïa', activeTickets: 4, standbyPartners: 6, responseTime: '< 6h' },
          ].map((w) => (
            <div key={w.wilaya} className="bg-zinc-900 border border-zinc-800 p-4 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-gold" /> {w.wilaya}
                </span>
                <Badge variant="outline">{w.responseTime}</Badge>
              </div>
              <div className="flex items-center justify-between text-xs text-zinc-500 pt-2 border-t border-zinc-800">
                <span>{w.activeTickets} missions en cours</span>
                <span className="text-zinc-300">{w.standbyPartners} artisans actifs</span>
              </div>
            </div>
          ))}
        </div>

        {/* Dispatch Table */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Incoming Missions */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h2 className="text-sm font-semibold text-white flex items-center justify-between">
              <span>Missions en attente d&apos;affectation</span>
              <span className="text-xs text-zinc-500 font-normal">
                {bookings.length} demande(s)
              </span>
            </h2>

            {bookings.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center text-zinc-500 text-sm">
                  Aucune mission en attente de dispatch pour l&apos;instant.
                </CardContent>
              </Card>
            ) : (
              bookings.map((booking: any) => (
                <Card key={booking.id} className="hover:border-zinc-700 transition-colors">
                  <CardContent className="p-5 flex flex-col gap-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                            #{booking.id.slice(0, 8)}
                          </span>
                          <Badge variant="gold">{booking.service_category}</Badge>
                          <StatusBadge status={booking.status} />
                        </div>
                        <h3 className="text-sm font-medium text-white">{booking.properties?.title}</h3>
                        <p className="text-xs text-zinc-500 flex items-center gap-1.5 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-zinc-600" />
                          {booking.properties?.address}, {booking.properties?.wilaya}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-xs text-zinc-500">Tarif alloué</p>
                        <p className="text-sm font-semibold text-white">{formatEur(booking.cost_eur || 65)}</p>
                      </div>
                    </div>

                    <div className="bg-zinc-950 border border-zinc-800/80 p-3 text-xs text-zinc-400 flex flex-col gap-1">
                      <div className="flex justify-between text-zinc-500">
                        <span>Client : <strong className="text-zinc-300">{booking.users?.full_name}</strong></span>
                        <span>Date prévue : <strong className="text-zinc-300">{formatDate(booking.scheduled_date)}</strong></span>
                      </div>
                      {booking.notes && (
                        <p className="text-zinc-400 mt-1 italic">&ldquo;{booking.notes}&rdquo;</p>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center gap-2">
                        <select className="bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 py-1.5 px-3 focus:outline-none focus:border-zinc-600">
                          <option value="">Sélectionner un artisan partenaire...</option>
                          {MOCK_PARTNERS.filter(p => p.wilaya === booking.properties?.wilaya).map(p => (
                            <option key={p.id} value={p.id}>
                              {p.name} ({p.rating}★ · {p.completedJobs} jobs)
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="secondary" size="sm">
                          <PhoneCall className="w-3.5 h-3.5" /> Contacter
                        </Button>
                        <Button variant="primary" size="sm">
                          <Send className="w-3.5 h-3.5" /> Assigner mission
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          {/* Vetted Partners Roster */}
          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-semibold text-white">Artisans & Prestataires Vérifiés</h2>

            <div className="flex flex-col gap-3">
              {MOCK_PARTNERS.map((partner) => (
                <div
                  key={partner.id}
                  className="bg-zinc-900 border border-zinc-800 p-4 flex flex-col gap-2 hover:border-zinc-700 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs font-semibold text-white">{partner.name}</p>
                      <p className="text-[11px] text-zinc-500">{partner.specialty}</p>
                    </div>
                    <span className="text-xs text-gold font-medium">{partner.rating} ★</span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-zinc-500 pt-2 border-t border-zinc-800">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-zinc-600" /> {partner.wilaya}
                    </span>
                    <span className="text-zinc-400 font-mono text-[11px]">{partner.phone}</span>
                  </div>
                </div>
              ))}
            </div>

            <Button variant="secondary" size="sm" className="w-full mt-2">
              + Ajouter un artisan certifié
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
