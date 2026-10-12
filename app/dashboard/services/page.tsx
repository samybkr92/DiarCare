'use client';
// app/dashboard/services/page.tsx — Service Marketplace
import { useState } from 'react';
import { Topbar } from '@/components/dashboard/Topbar';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StatusBadge, Badge } from '@/components/ui/Badge';
import { Input, Select } from '@/components/ui/Input';
import {
  Hammer, Leaf, Zap, Sun, Shield, Home,
  Plus, Calendar, CheckCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';

const SERVICE_CATALOG = [
  {
    id: 'cleaning',
    icon: Home,
    label: 'Ménage & Nettoyage Grand Confort',
    desc: 'Nettoyage profond, post-travaux, remise en état.',
    from: 45,
    duration: '3-6h',
    badge: null,
  },
  {
    id: 'gardening',
    icon: Leaf,
    label: 'Jardinage & Entretien Extérieur',
    desc: 'Taille, arrosage, désherbage, entretien piscine.',
    from: 35,
    duration: '2-4h',
    badge: null,
  },
  {
    id: 'plumbing',
    icon: Zap,
    label: 'Plomberie & Électricité',
    desc: 'Dépannage urgent, maintenance préventive.',
    from: 65,
    duration: '1-3h',
    badge: 'Urgence dispo',
  },
  {
    id: 'hvac',
    icon: Zap,
    label: 'Climatisation & Chauffage',
    desc: 'Révision, nettoyage filtres, installation.',
    from: 80,
    duration: '2-4h',
    badge: null,
  },
  {
    id: 'seasonal_prep',
    icon: Sun,
    label: 'Préparation Saison "Vacances Sans Soucis"',
    desc: 'Clim révisée, citerne remplie, frigo stocké, maison propre.',
    from: 120,
    duration: '1 journée',
    badge: 'Estival',
  },
  {
    id: 'security_inspection',
    icon: Shield,
    label: 'DiarGuard™ Inspection',
    desc: 'Visite physique, rapport photo signé, vérification sécurité.',
    from: 35,
    duration: '45min',
    badge: '24/7',
  },
];

export default function ServicesPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [step, setStep] = useState<'browse' | 'book'>('browse');
  const [form, setForm] = useState({ propertyId: '', date: '', notes: '' });
  const [booked, setBooked] = useState(false);

  const selectedService = SERVICE_CATALOG.find(s => s.id === selected);

  function handleBook() {
    // Would POST to /api/bookings
    setBooked(true);
  }

  if (booked) {
    return (
      <div className="flex flex-col h-full">
        <Topbar title="Services" subtitle="Marketplace à la demande" />
        <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center p-6">
          <div className="w-16 h-16 bg-emerald-950/50 border border-emerald-900/50 flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-emerald-400" />
          </div>
          <div>
            <p className="text-lg font-semibold text-white mb-1">Réservation confirmée !</p>
            <p className="text-sm text-zinc-500">Votre équipe interviendra à la date souhaitée.</p>
            <p className="text-xs text-zinc-600 mt-1">Confirmation par email et WhatsApp sous 30 min.</p>
          </div>
          <Button variant="secondary" onClick={() => { setBooked(false); setStep('browse'); setSelected(null); }}>
            Réserver un autre service
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Topbar title="Services" subtitle="Marketplace à la demande" />

      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
        {step === 'browse' ? (
          <>
            <p className="text-xs text-zinc-500">
              Sélectionnez un service et planifiez une intervention en quelques clics.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-800">
              {SERVICE_CATALOG.map((svc) => {
                const Icon = svc.icon;
                const isSelected = selected === svc.id;
                return (
                  <button
                    key={svc.id}
                    onClick={() => setSelected(isSelected ? null : svc.id)}
                    className={cn(
                      'bg-zinc-950 p-5 text-left flex flex-col gap-3 transition-all',
                      isSelected ? 'bg-zinc-900 ring-1 ring-inset ring-gold' : 'hover:bg-zinc-900'
                    )}
                  >
                    <div className="flex items-start justify-between">
                      <div className={cn('p-2.5 border transition-colors', isSelected ? 'border-gold/50 text-gold' : 'border-zinc-800 text-zinc-400')}>
                        <Icon className="w-5 h-5" />
                      </div>
                      {svc.badge && (
                        <Badge variant="gold">{svc.badge}</Badge>
                      )}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white mb-1">{svc.label}</h3>
                      <p className="text-xs text-zinc-500">{svc.desc}</p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-zinc-800">
                      <span className="text-xs text-zinc-600">À partir de <span className="text-white font-medium">{svc.from} €</span></span>
                      <span className="text-xs text-zinc-600">{svc.duration}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {selected && (
              <div className="sticky bottom-0 py-4 bg-zinc-950 border-t border-zinc-800 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-white font-medium">{selectedService?.label}</p>
                  <p className="text-xs text-zinc-500">À partir de {selectedService?.from} €</p>
                </div>
                <Button variant="gold" onClick={() => setStep('book')}>
                  <Calendar className="w-4 h-4" /> Planifier l&apos;intervention
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="max-w-lg">
            <button
              onClick={() => setStep('browse')}
              className="text-xs text-zinc-500 hover:text-white mb-6 transition-colors flex items-center gap-1.5"
            >
              ← Retour aux services
            </button>

            <Card>
              <CardHeader>
                <h2 className="text-sm font-semibold text-white">
                  Planifier : {selectedService?.label}
                </h2>
              </CardHeader>
              <CardContent className="flex flex-col gap-4 py-5">
                <Select
                  label="Propriété concernée"
                  options={[{ value: '', label: 'Sélectionner une propriété...' }]}
                  value={form.propertyId}
                  onChange={e => setForm(f => ({ ...f, propertyId: e.target.value }))}
                />
                <Input
                  label="Date souhaitée"
                  type="datetime-local"
                  value={form.date}
                  onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                />
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">Instructions spéciales</label>
                  <textarea
                    rows={3}
                    placeholder="Ex: Clés chez le voisin du 3e, accès par la porte de service..."
                    value={form.notes}
                    onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                    className="w-full bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 px-4 py-2.5 text-sm focus:border-zinc-600 focus:outline-none resize-none"
                  />
                </div>

                <div className="border border-zinc-800 bg-zinc-950 p-4 text-xs text-zinc-500 space-y-1">
                  <p className="text-white font-medium mb-2">Récapitulatif</p>
                  <p>Service : {selectedService?.label}</p>
                  <p>Durée estimée : {selectedService?.duration}</p>
                  <p>Prix indicatif : à partir de {selectedService?.from} €</p>
                  <p className="text-zinc-600 mt-2">Devis précis envoyé sous 2h après soumission.</p>
                </div>

                <Button variant="gold" className="w-full" onClick={handleBook}>
                  <Plus className="w-4 h-4" /> Soumettre la demande
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
