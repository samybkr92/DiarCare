// app/admin/ledger/page.tsx — Escrow & Financial Ledger
import { createClient } from '@/lib/supabase/server';
import { Topbar } from '@/components/dashboard/Topbar';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { StatCard } from '@/components/ui/StatCard';
import { Badge, StatusBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';
import { formatEur, formatDzd, eurToDzd } from '@/lib/currency';
import { formatRipNumber } from '@/lib/payments';
import {
  DollarSign, ArrowUpRight, ArrowDownLeft, ShieldCheck,
  Building, CheckCircle2, Clock, FileCheck
} from 'lucide-react';

interface LedgerEntry {
  id: string;
  propertyTitle: string;
  clientName: string;
  artisanName: string;
  milestoneTitle: string;
  amountEur: number;
  paymentMethod: 'BaridiMob' | 'CCP' | 'Virement';
  ripOrCcp: string;
  status: 'held_in_escrow' | 'client_approved' | 'payout_settled';
  approvedAt?: string;
}

const MOCK_LEDGER: LedgerEntry[] = [
  {
    id: 'LED-001',
    propertyTitle: 'Villa Hydra — Alger',
    clientName: 'Karim Mansouri',
    artisanName: 'Entreprise Travaux Nord',
    milestoneTitle: 'Achèvement Gros Œuvre & Dalle',
    amountEur: 4200,
    paymentMethod: 'BaridiMob',
    ripOrCcp: '00799999001234567899',
    status: 'client_approved',
    approvedAt: '2025-10-10',
  },
  {
    id: 'LED-002',
    propertyTitle: 'Appartement Centre — Tizi Ouzou',
    clientName: 'Nadia Ammour',
    artisanName: 'Mourad Ait-Salem',
    milestoneTitle: 'Réseau Électrique Encastré',
    amountEur: 1850,
    paymentMethod: 'CCP',
    ripOrCcp: 'CCP 1482930 Clé 45',
    status: 'payout_settled',
    approvedAt: '2025-10-04',
  },
  {
    id: 'LED-003',
    propertyTitle: 'Villa Mer — Béjaïa',
    clientName: 'Samir Brahimi',
    artisanName: 'Youcef Bouzid Sanitaire',
    milestoneTitle: 'Installation Climatisation Gainable',
    amountEur: 3100,
    paymentMethod: 'BaridiMob',
    ripOrCcp: '00788888009876543211',
    status: 'held_in_escrow',
  },
  {
    id: 'LED-004',
    propertyTitle: 'Maison Traditionnelle — Tizi Ouzou',
    clientName: 'Lyes Cherifi',
    artisanName: 'Entreprise Travaux Nord',
    milestoneTitle: 'Démolition & Évacuation Gravats',
    amountEur: 950,
    paymentMethod: 'BaridiMob',
    ripOrCcp: '00799999001234567899',
    status: 'payout_settled',
    approvedAt: '2025-09-28',
  },
];

export default async function LedgerPage() {
  const totalHeld = MOCK_LEDGER.filter((l) => l.status === 'held_in_escrow').reduce(
    (acc, l) => acc + l.amountEur,
    0
  );
  const totalToSettle = MOCK_LEDGER.filter((l) => l.status === 'client_approved').reduce(
    (acc, l) => acc + l.amountEur,
    0
  );
  const totalSettled = MOCK_LEDGER.filter((l) => l.status === 'payout_settled').reduce(
    (acc, l) => acc + l.amountEur,
    0
  );

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Topbar
        title="Grand Livre & DiarEscrow™"
        subtitle="Gestion des fonds séquestres, déblocages et virements artisans (Dinar / Euro)"
      />

      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
        {/* KPI Balance Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-zinc-800">
          <StatCard
            label="Séquestre Bloqué (Escrow Actif)"
            value={formatEur(totalHeld)}
            subValue={`≈ ${formatDzd(eurToDzd(totalHeld))}`}
            icon={ShieldCheck}
          />
          <StatCard
            label="Validé par Client (À Décaisser)"
            value={formatEur(totalToSettle)}
            subValue={`≈ ${formatDzd(eurToDzd(totalToSettle))}`}
            icon={ArrowUpRight}
            accent
          />
          <StatCard
            label="Règlements Artisans Décaissés"
            value={formatEur(totalSettled)}
            subValue={`≈ ${formatDzd(eurToDzd(totalSettled))}`}
            icon={CheckCircle2}
          />
        </div>

        {/* Ledger Table */}
        <Card>
          <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold text-white">Registre des Déblocages de Chantier</h2>
              <p className="text-xs text-zinc-500">
                Paiements libérés dès que le client valide la preuve visuelle sur son tableau de bord.
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm">
                <FileCheck className="w-3.5 h-3.5" /> Exporter relevé comptable
              </Button>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-950 text-zinc-500 uppercase tracking-wider border-b border-zinc-800 font-mono">
                  <tr>
                    <th className="px-5 py-3.5">Réf & Propriété</th>
                    <th className="px-5 py-3.5">Client & Jalon</th>
                    <th className="px-5 py-3.5">Artisan Bénéficiaire</th>
                    <th className="px-5 py-3.5">Montant (€ / DZD)</th>
                    <th className="px-5 py-3.5">Statut Escrow</th>
                    <th className="px-5 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800">
                  {MOCK_LEDGER.map((entry) => (
                    <tr key={entry.id} className="hover:bg-zinc-800/30 transition-colors">
                      <td className="px-5 py-4">
                        <span className="font-mono text-zinc-500 text-[11px] block">{entry.id}</span>
                        <span className="font-medium text-white block mt-0.5">{entry.propertyTitle}</span>
                      </td>

                      <td className="px-5 py-4">
                        <span className="text-zinc-300 font-medium block">{entry.clientName}</span>
                        <span className="text-zinc-500 block text-[11px]">{entry.milestoneTitle}</span>
                      </td>

                      <td className="px-5 py-4">
                        <span className="text-white block font-medium">{entry.artisanName}</span>
                        <span className="text-zinc-500 font-mono text-[10px] block mt-0.5">
                          {entry.paymentMethod}: {entry.paymentMethod === 'BaridiMob' ? formatRipNumber(entry.ripOrCcp) : entry.ripOrCcp}
                        </span>
                      </td>

                      <td className="px-5 py-4 whitespace-nowrap">
                        <span className="text-sm font-semibold text-white block">{formatEur(entry.amountEur)}</span>
                        <span className="text-xs text-gold font-mono block">
                          {formatDzd(eurToDzd(entry.amountEur))}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        {entry.status === 'held_in_escrow' && (
                          <Badge variant="outline">Séquestré (En attente fin)</Badge>
                        )}
                        {entry.status === 'client_approved' && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gold border border-gold/40 px-2 py-0.5 bg-gold/5">
                            <Clock className="w-3 h-3" /> Validé Client
                          </span>
                        )}
                        {entry.status === 'payout_settled' && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 border border-emerald-800/60 px-2 py-0.5 bg-emerald-950/20">
                            <CheckCircle2 className="w-3 h-3" /> Virement Effectué
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-4 text-right">
                        {entry.status === 'client_approved' ? (
                          <Button variant="gold" size="sm">
                            Exécuter virement
                          </Button>
                        ) : (
                          <Button variant="ghost" size="sm" className="text-zinc-500">
                            Reçu
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
