'use client';
// app/admin/media/page.tsx — Batch Media Manager for Field Teams
import { useState } from 'react';
import { Topbar } from '@/components/dashboard/Topbar';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input, Select } from '@/components/ui/Input';
import {
  UploadCloud, Image as ImageIcon, Video,
  RotateCcw, CheckCircle, Trash2, Camera, Layers
} from 'lucide-react';

interface UploadItem {
  id: string;
  name: string;
  size: string;
  type: 'image' | 'video' | '360_spin';
  preview: string;
  phase: string;
  status: 'ready' | 'uploading' | 'completed';
}

const PHASES = [
  { value: 'demolition', label: 'Démolition' },
  { value: 'structural', label: 'Gros Œuvre' },
  { value: 'plumbing_electric', label: 'Plomberie & Électricité' },
  { value: 'tile_paint', label: 'Carrelage & Peinture' },
  { value: 'final_delivery', label: 'Livraison Finale' },
];

export default function BatchMediaManager() {
  const [selectedProperty, setSelectedProperty] = useState('prop-alger-1');
  const [selectedPhase, setSelectedPhase] = useState('plumbing_electric');
  const [notes, setNotes] = useState('');
  const [items, setItems] = useState<UploadItem[]>([
    {
      id: 'm1',
      name: 'IMG_20251012_Salon_Vue1.jpg',
      size: '4.2 MB',
      type: 'image',
      preview: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&q=80',
      phase: 'plumbing_electric',
      status: 'completed',
    },
    {
      id: 'm2',
      name: 'PAN_360_Chambre_Principale.jpg',
      size: '12.8 MB',
      type: '360_spin',
      preview: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&q=80',
      phase: 'plumbing_electric',
      status: 'completed',
    },
    {
      id: 'm3',
      name: 'VID_Tuyauterie_SDB.mp4',
      size: '28.4 MB',
      type: 'video',
      preview: 'https://images.unsplash.com/photo-1555636222-cae831e670b3?w=400&q=80',
      phase: 'plumbing_electric',
      status: 'ready',
    },
  ]);

  const [isUploading, setIsUploading] = useState(false);

  function handleBatchUpload() {
    setIsUploading(true);
    setTimeout(() => {
      setItems((prev) => prev.map((item) => ({ ...item, status: 'completed' })));
      setIsUploading(false);
    }, 1500);
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Topbar
        title="Gestionnaire de Médias Terrain"
        subtitle="Téléversement haute vitesse des photos, vidéos et scans 360° de chantier"
      />

      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Upload Configuration Form */}
          <div className="flex flex-col gap-4">
            <Card>
              <CardHeader>
                <h2 className="text-sm font-semibold text-white">Paramètres du Lot</h2>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <Select
                  label="Chantier cible"
                  value={selectedProperty}
                  onChange={(e) => setSelectedProperty(e.target.value)}
                  options={[
                    { value: 'prop-alger-1', label: 'Villa Hydra — Alger' },
                    { value: 'prop-tizi-1', label: 'Appartement Centre — Tizi Ouzou' },
                    { value: 'prop-bejaia-1', label: 'Villa Mer — Béjaïa' },
                  ]}
                />

                <Select
                  label="Jalon / Phase de rénovation"
                  value={selectedPhase}
                  onChange={(e) => setSelectedPhase(e.target.value)}
                  options={PHASES}
                />

                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    Notes du chef de chantier
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Raccordement plomberie terminé. Contrôle pression réussi. Prêt pour pose carrelage."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 px-4 py-2.5 text-sm focus:border-zinc-600 focus:outline-none resize-none"
                  />
                </div>

                <div className="border border-dashed border-zinc-800 hover:border-zinc-600 bg-zinc-950 p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-colors">
                  <UploadCloud className="w-8 h-8 text-zinc-500 mb-2" />
                  <p className="text-xs font-medium text-white">Glisser des fichiers ici</p>
                  <p className="text-[11px] text-zinc-600 mt-1">
                    Images HD, Vidéos MP4, ou séries panoramiques 360°
                  </p>
                </div>

                <Button
                  variant="gold"
                  className="w-full"
                  disabled={isUploading || items.length === 0}
                  loading={isUploading}
                  onClick={handleBatchUpload}
                >
                  <UploadCloud className="w-4 h-4" /> Publier le lot ({items.length} médias)
                </Button>
              </CardContent>
            </Card>

            <div className="bg-zinc-900/60 border border-zinc-800 p-4 text-xs text-zinc-400 flex flex-col gap-1.5">
              <span className="font-medium text-white flex items-center gap-1.5">
                <Camera className="w-3.5 h-3.5 text-gold" /> Norme de prise de vue DiarCare
              </span>
              <p className="text-zinc-500">
                1. Prises en lumière naturelle.
              </p>
              <p className="text-zinc-500">
                2. Vue panoramique à 1,50m de hauteur pour alimenter le visualiseur cinématique.
              </p>
              <p className="text-zinc-500">
                3. Les mises à jour déclenchent automatiquement la notification client en France.
              </p>
            </div>
          </div>

          {/* Queue & Gallery */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-zinc-400" /> File de téléversement ({items.length})
              </h2>
              <span className="text-xs text-zinc-500 font-mono">
                {items.filter((i) => i.status === 'completed').length} publié(s)
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-zinc-900 border border-zinc-800 overflow-hidden flex flex-col group"
                >
                  <div className="relative aspect-video bg-zinc-950 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.preview}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute top-2 left-2 flex gap-1.5">
                      <span className="bg-black/70 text-white text-[10px] font-mono px-2 py-0.5 border border-zinc-700">
                        {item.type === '360_spin' ? '360° CINEMATIC' : item.type.toUpperCase()}
                      </span>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="absolute top-2 right-2 p-1.5 bg-black/70 text-zinc-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity border border-zinc-800"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="p-3 flex flex-col gap-1.5 flex-1">
                    <p className="text-xs font-medium text-white truncate" title={item.name}>
                      {item.name}
                    </p>
                    <div className="flex items-center justify-between text-[11px] text-zinc-500">
                      <span>{item.size}</span>
                      <span className="flex items-center gap-1">
                        {item.status === 'completed' ? (
                          <span className="text-emerald-400 flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" /> En ligne
                          </span>
                        ) : (
                          <span className="text-zinc-500">Prêt</span>
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
