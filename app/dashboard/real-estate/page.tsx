// app/dashboard/real-estate/page.tsx — Real Estate Brokerage Hub
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { Topbar } from '@/components/dashboard/Topbar';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { StatusBadge, Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';
import { formatEur } from '@/lib/currency';
import { Home, TrendingUp, Users, Plus, MapPin, Calendar } from 'lucide-react';

export default async function RealEstatePage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/auth/login');

  const { data: listings } = await supabase
    .from('real_estate_listings')
    .select('*, properties(title, wilaya, address, thumbnail_url)')
    .order('created_at', { ascending: false });

  const allListings = listings ?? [];
  const forSale = allListings.filter(l => l.listing_type === 'sale');
  const forRent = allListings.filter(l => l.listing_type === 'rent');
  const totalRentIncome = forRent
    .filter(l => l.tenant_name)
    .reduce((sum, l) => sum + (l.monthly_rent_eur ?? 0), 0);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Topbar
        title="Immobilier & Brokerage"
        subtitle="Location, vente et gestion locative"
      />

      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
        {/* KPIs */}
        <div className="grid grid-cols-3 gap-px bg-zinc-800">
          <div className="bg-zinc-900 p-4 text-center">
            <Home className="w-5 h-5 text-zinc-500 mx-auto mb-2" />
            <p className="text-xl font-semibold text-white">{forSale.length}</p>
            <p className="text-xs text-zinc-500">En Vente</p>
          </div>
          <div className="bg-zinc-900 p-4 text-center">
            <Users className="w-5 h-5 text-zinc-500 mx-auto mb-2" />
            <p className="text-xl font-semibold text-white">{forRent.length}</p>
            <p className="text-xs text-zinc-500">En Location</p>
          </div>
          <div className="bg-zinc-900 p-4 text-center">
            <TrendingUp className="w-5 h-5 text-gold mx-auto mb-2" />
            <p className="text-xl font-semibold text-gold">
              {totalRentIncome > 0 ? formatEur(totalRentIncome) : '—'}
            </p>
            <p className="text-xs text-zinc-500">Revenus/mois</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">
            <Plus className="w-3.5 h-3.5" /> Mettre en vente
          </Button>
          <Button variant="secondary" size="sm">
            <Plus className="w-3.5 h-3.5" /> Mettre en location
          </Button>
        </div>

        {/* Listings */}
        {allListings.length === 0 ? (
          <div className="flex flex-col items-center justify-center flex-1 gap-4 text-center">
            <Home className="w-12 h-12 text-zinc-700" />
            <div>
              <p className="text-base font-medium text-zinc-300">Aucun bien en transaction</p>
              <p className="text-sm text-zinc-600 mt-1">
                Mettez un bien en location ou en vente pour démarrer.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {allListings.map((listing) => {
              const prop = (listing as any).properties;
              const isRent = listing.listing_type === 'rent';
              const hasActiveTenant = isRent && listing.tenant_name;

              return (
                <Card key={listing.id}>
                  <CardContent className="py-5">
                    <div className="flex items-start gap-4">
                      {/* Thumbnail */}
                      <div className="w-20 h-16 bg-zinc-800 border border-zinc-700 shrink-0 overflow-hidden">
                        {prop?.thumbnail_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={prop.thumbnail_url} alt={prop.title} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Home className="w-5 h-5 text-zinc-600" />
                          </div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div>
                            <p className="text-sm font-medium text-white">{prop?.title}</p>
                            <p className="text-xs text-zinc-600 flex items-center gap-1">
                              <MapPin className="w-3 h-3" /> {prop?.wilaya}
                            </p>
                          </div>
                          <div className="flex gap-2 shrink-0">
                            <Badge variant={isRent ? 'outline' : 'gold'}>
                              {isRent ? 'Location' : 'Vente'}
                            </Badge>
                            <Badge variant={listing.is_active ? 'default' : 'outline'}>
                              {listing.is_active ? 'Actif' : 'Inactif'}
                            </Badge>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs">
                          {!isRent && listing.asking_price_eur && (
                            <span className="text-zinc-400">
                              Prix demandé :{' '}
                              <span className="text-white font-medium">{formatEur(listing.asking_price_eur)}</span>
                            </span>
                          )}
                          {isRent && listing.monthly_rent_eur && (
                            <span className="text-zinc-400">
                              Loyer : <span className="text-gold font-medium">{formatEur(listing.monthly_rent_eur)}/mois</span>
                            </span>
                          )}
                          {hasActiveTenant && (
                            <span className="text-zinc-400">
                              Locataire : <span className="text-white">{listing.tenant_name}</span>
                            </span>
                          )}
                          {listing.lease_start && listing.lease_end && (
                            <span className="text-zinc-600 flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {formatDate(listing.lease_start)} → {formatDate(listing.lease_end)}
                            </span>
                          )}
                        </div>
                      </div>

                      <Button variant="ghost" size="sm" className="shrink-0">
                        Gérer
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
