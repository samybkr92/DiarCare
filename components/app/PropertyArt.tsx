// components/app/PropertyArt.tsx — the illustrated place matching a property's wilaya
import { AlgerScene, BejaiaScene, KabylieScene } from '@/components/landing/WilayaScenes';

export function PropertyArt({ wilaya, uid, className }: { wilaya: string; uid: string; className?: string }) {
  if (wilaya === 'Tizi Ouzou') return <KabylieScene uid={uid} className={className} />;
  if (wilaya === 'Bejaia') return <BejaiaScene uid={uid} className={className} />;
  return <AlgerScene uid={uid} className={className} />;
}
