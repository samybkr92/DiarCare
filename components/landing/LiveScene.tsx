// components/landing/LiveScene.tsx — the villa illustration under the real sky over Algiers,
// as in the hero (lib/sky.ts): black at night, orange at sunrise, blue by day
import type { CSSProperties } from 'react';
import { HouseScene } from '@/components/landing/HouseScene';
import { skyAt } from '@/lib/sky';
import { cn } from '@/lib/utils';

const lightStyle: CSSProperties = { filter: 'brightness(var(--hs-bright)) saturate(var(--hs-sat)) sepia(var(--hs-warm))' };
const litStyle: CSSProperties = { opacity: 'var(--hs-lit)' };

export function LiveScene({ uid, viewBox, setting = 'city', className }: { uid: string; viewBox?: string; setting?: 'city' | 'mountain'; className?: string }) {
  // whole minutes, so server and browser draw the same sky
  const sky = skyAt(new Date(Math.floor(Date.now() / 60000) * 60000));
  const layer = (name: 'sky' | 'hills' | 'village' | 'house' | 'lights', style?: CSSProperties) => (
    <div className="absolute inset-0" style={style}>
      <HouseScene uid={`${uid}-${name}`} palette="live" setting={setting} viewBox={viewBox} layers={[name]} />
    </div>
  );
  return (
    <div data-sky-scene className={cn('absolute inset-0 overflow-hidden bg-[var(--sky-0)]', className)} style={sky.vars as CSSProperties}>
      {layer('sky')}
      {layer('hills', lightStyle)}
      {layer('village', litStyle)}
      {layer('house', lightStyle)}
      {layer('lights', litStyle)}
    </div>
  );
}
