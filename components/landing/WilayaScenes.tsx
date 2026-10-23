// components/landing/WilayaScenes.tsx — one illustrated place per wilaya:
// the Casbah of Alger, a Kabyle village under the Djurdjura, Cap Carbon at Béjaïa.
// Same flat style as HouseScene; each drawn in a 640×800 frame, under the same live
// sky as the hero (lib/sky.ts): scenery in daylight colours that darkens at night,
// with windows, the Maqam flame, the lighthouse and the boat lamp lit at dusk.
import type { CSSProperties } from 'react';
import { skyAt } from '@/lib/sky';
import { cn } from '@/lib/utils';

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function stars(seed: number, count: number, maxY: number) {
  const r = rng(seed);
  return Array.from({ length: count }, () => ({ x: r() * 640, y: r() * maxY, r: 0.6 + r() * 1.4, o: 0.2 + r() * 0.6 }));
}

const lightStyle: CSSProperties = { filter: 'brightness(var(--hs-bright)) saturate(var(--hs-sat)) sepia(var(--hs-warm))' };
const litStyle: CSSProperties = { opacity: 'var(--hs-lit)' };
// the hero's sun lives in a 1600×1000 frame; these frames are 640×800
const sunStyle: CSSProperties = {
  transform: 'translate(calc(var(--sun-x) * 0.4), calc(var(--sun-y) * 0.8))',
  opacity: 'var(--sun-o)',
};
const LAMP = '#ffc35a';

interface FrameProps {
  uid: string;
  stops: number[];
  starSeed: number;
  starMaxY: number;
  label: string;
  className?: string;
  /** scenery, drawn in daylight colours */
  children: React.ReactNode;
  /** what glows at night */
  lights: React.ReactNode;
}

function Frame({ uid, stops, starSeed, starMaxY, label, className, children, lights }: FrameProps) {
  // whole minutes, so server and browser draw the same sky
  const sky = skyAt(new Date(Math.floor(Date.now() / 60000) * 60000));
  const svg = 'absolute inset-0 block h-full w-full';
  return (
    <div
      data-sky-scene
      role="img"
      aria-label={label}
      className={cn('relative h-full w-full overflow-hidden bg-[var(--sky-0)]', className)}
      style={sky.vars as CSSProperties}
    >
      <svg viewBox="0 0 640 800" preserveAspectRatio="xMidYMid slice" className={svg} aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
            {stops.map((o, i) => (
              <stop key={i} offset={o} style={{ stopColor: `var(--sky-${i})` }} />
            ))}
          </linearGradient>
          <radialGradient id={`${uid}-sun`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" style={{ stopColor: 'var(--sun-glow)', stopOpacity: 0.6 }} />
            <stop offset="1" style={{ stopColor: 'var(--sun-glow)', stopOpacity: 0 }} />
          </radialGradient>
          <radialGradient id={`${uid}-moonglow`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#f4f1e6" stopOpacity="0.16" />
            <stop offset="1" stopColor="#f4f1e6" stopOpacity="0" />
          </radialGradient>
          <mask id={`${uid}-crescent`}>
            <circle cx="500" cy="130" r="30" fill="#fff" />
            <circle cx="514" cy="122" r="27" fill="#000" />
          </mask>
        </defs>
        <rect width="640" height="800" fill={`url(#${uid}-sky)`} />
        <g style={{ opacity: 'var(--hs-stars)' }}>
          {stars(starSeed, 70, starMaxY).map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} />
          ))}
        </g>
        <g style={{ opacity: 'var(--moon-o)' }}>
          <circle cx="500" cy="130" r="90" fill={`url(#${uid}-moonglow)`} />
          <circle cx="500" cy="130" r="30" fill="#f4f1e6" mask={`url(#${uid}-crescent)`} />
        </g>
        <g style={sunStyle}>
          <circle r="150" fill={`url(#${uid}-sun)`} />
          <g style={{ opacity: 'var(--sun-rays)' }} fill="#ffd43b">
            {Array.from({ length: 12 }, (_, i) => (
              <path key={i} d="M-4 -38 L0 -62 L4 -38 Z" opacity="0.8" transform={`rotate(${i * 30})`} />
            ))}
          </g>
          <circle r="22" style={{ fill: 'var(--sun-core)' }} />
        </g>
      </svg>
      <div className="absolute inset-0" style={lightStyle}>
        <svg viewBox="0 0 640 800" preserveAspectRatio="xMidYMid slice" className={svg} aria-hidden="true">
          <defs>
            <pattern id={`${uid}-dots`} width="8" height="8" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.2" fill="#fff" opacity="0.25" />
              <circle cx="6" cy="6" r="1" fill="#000" opacity="0.18" />
            </pattern>
          </defs>
          {children}
        </svg>
      </div>
      <div className="absolute inset-0" style={litStyle}>
        <svg viewBox="0 0 640 800" preserveAspectRatio="xMidYMid slice" className={svg} aria-hidden="true">
          {lights}
        </svg>
      </div>
    </div>
  );
}

/** distant relief takes on the colour of the horizon, as it does outdoors */
const hazy = (color: string): CSSProperties => ({ fill: `color-mix(in srgb, ${color} 60%, var(--sky-4))` });

/* ------------------------------------------------------------------ */
/* Alger: white Casbah houses down the hill, Maqam Echahid on the top  */
/* ------------------------------------------------------------------ */

const hillY = (x: number) => 600 - (x / 640) * 290 + Math.sin(x / 70) * 8;

const CASBAH = (() => {
  const r = rng(16);
  const houses: { x: number; y: number; w: number; h: number; lit: number[] }[] = [];
  for (let i = 0; i < 95; i++) {
    const x = r() * 660 - 20;
    const top = hillY(Math.max(0, Math.min(640, x)));
    const y = top + 6 + r() * Math.max(10, 640 - top);
    const w = 26 + r() * 30;
    const h = 20 + r() * 22;
    const lit = [r() < 0.4 ? 1 : 0, r() < 0.3 ? 1 : 0];
    houses.push({ x, y, w, h, lit });
  }
  return houses.sort((a, b) => a.y - b.y);
})();

export function AlgerScene({ uid, className }: { uid: string; className?: string }) {
  return (
    <Frame
      uid={uid}
      className={className}
      label="Illustration de la Casbah d’Alger et du Maqam Echahid"
      stops={[0, 0.22, 0.4, 0.56, 0.7]}
      starSeed={3}
      starMaxY={380}
      lights={
        <>
          <ellipse cx="520" cy="374" rx="70" ry="16" fill="#ffd27a" opacity="0.25" />
          <circle cx="520" cy="362" r="5" fill="#ffd27a" />
          {CASBAH.map((h, i) => (
            <g key={i} fill={LAMP}>
              {h.lit[0] ? <rect x={h.x + 5} y={h.y + 6} width="5" height="7" /> : null}
              {h.lit[1] ? <rect x={h.x + h.w * 0.45} y={h.y + 8} width="5" height="7" /> : null}
            </g>
          ))}
        </>
      }
    >
      {/* the bay under the hill */}
      <rect x="0" y="560" width="640" height="240" fill="#2f78ad" />
      <rect x="0" y="560" width="640" height="3" fill="#d6ecf7" opacity="0.5" />
      <g fill="#d6ecf7" opacity="0.35">
        <rect x="40" y="590" width="120" height="3" rx="1.5" />
        <rect x="70" y="612" width="80" height="3" rx="1.5" />
        <rect x="20" y="636" width="100" height="3" rx="1.5" />
      </g>

      {/* the hill */}
      <path
        d={`M0 800 L0 ${hillY(0)} ${Array.from({ length: 33 }, (_, i) => `L${i * 20} ${hillY(i * 20)}`).join(' ')} L640 800 Z`}
        fill="#8e9a6c"
      />

      {/* Maqam Echahid: three concrete palm leaves around a flame */}
      <g transform="translate(520 374)">
        <path d="M-34 0 C-40 -70 -26 -150 -2 -205 C-14 -140 -16 -70 -12 0 Z" fill="#e6e0d6" />
        <path d="M34 0 C40 -70 26 -150 2 -205 C14 -140 16 -70 12 0 Z" fill="#cfc7ba" />
        <path d="M-10 0 C-14 -80 -6 -160 0 -212 C6 -160 14 -80 10 0 Z" fill="#f2ede4" />
        <rect x="-44" y="-2" width="88" height="10" fill="#cfc7ba" />
      </g>

      {/* Casbah houses, back to front */}
      {CASBAH.map((h, i) => (
        <g key={i}>
          <rect x={h.x} y={h.y} width={h.w} height={h.h} fill="#f3eee4" />
          <rect x={h.x + h.w * 0.65} y={h.y} width={h.w * 0.35} height={h.h} fill="#000" opacity="0.13" />
          <rect x={h.x} y={h.y - 3} width={h.w} height="3" fill="#d8d0c2" />
          <rect x={h.x + 5} y={h.y + 6} width="5" height="7" fill="#3f4a55" />
          <rect x={h.x + h.w * 0.45} y={h.y + 8} width="5" height="7" fill="#3f4a55" />
        </g>
      ))}
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* Tizi Ouzou: Kabyle village on a ridge under the snowy Djurdjura     */
/* ------------------------------------------------------------------ */

const VILLAGE = (() => {
  const r = rng(15);
  const out: { x: number; y: number; w: number; h: number; lit: boolean }[] = [];
  for (let i = 0; i < 26; i++) {
    const x = 70 + r() * 470;
    const ridge = 520 - Math.sin(((x - 70) / 470) * Math.PI) * 70;
    out.push({ x, y: ridge - 4 + r() * 46, w: 34 + r() * 22, h: 22 + r() * 10, lit: r() < 0.45 });
  }
  return out.sort((a, b) => a.y - b.y);
})();

const OLIVES = [
  { x: 70, y: 690, r: 62 },
  { x: 560, y: 700, r: 70 },
  { x: 230, y: 760, r: 54 },
];

export function KabylieScene({ uid, className }: { uid: string; className?: string }) {
  return (
    <Frame
      uid={uid}
      className={className}
      label="Illustration d’un village kabyle sous le Djurdjura"
      stops={[0, 0.16, 0.3, 0.42, 0.55]}
      starSeed={9}
      starMaxY={180}
      lights={
        <g fill={LAMP}>
          <rect x="322" y="404" width="6" height="10" />
          {VILLAGE.filter((h) => h.lit).map((h, i) => (
            <rect key={i} x={h.x + 8} y={h.y + 8} width="6" height="8" />
          ))}
        </g>
      }
    >
      {/* Djurdjura */}
      <path d="M0 420 L90 300 L160 350 L260 210 L350 320 L430 250 L520 340 L590 290 L640 320 L640 520 L0 520 Z" fill="#7d8da6" style={hazy('#7d8da6')} />
      <g fill="#f4f4f2" opacity="0.9">
        <path d="M260 210 L228 256 L246 250 L262 266 L278 248 L296 256 Z" />
        <path d="M430 250 L404 286 L420 282 L432 294 L446 280 L458 286 Z" />
        <path d="M90 300 L68 330 L82 326 L92 336 L104 324 L114 330 Z" />
      </g>
      <path d="M0 470 C120 430 220 470 330 440 C430 414 530 450 640 430 L640 560 L0 560 Z" fill="#5f7d68" />

      {/* the ridge the village sits on */}
      <path d="M0 800 L0 560 C80 540 70 470 160 456 C260 440 300 450 400 448 C480 446 520 490 640 520 L640 800 Z" fill="#3f7a4f" />

      {/* stone houses with red tiled roofs, and a small minaret */}
      <g>
        <rect x="318" y="392" width="16" height="66" fill="#efe9df" />
        <path d="M314 392 L338 392 L326 376 Z" fill="#cfc6b8" />
        <rect x="322" y="404" width="6" height="10" fill="#4a4036" />
      </g>
      {VILLAGE.map((h, i) => (
        <g key={i}>
          <rect x={h.x} y={h.y} width={h.w} height={h.h} fill="#d6c3a0" />
          <rect x={h.x + h.w * 0.62} y={h.y} width={h.w * 0.38} height={h.h} fill="#000" opacity="0.14" />
          <path d={`M${h.x - 4} ${h.y} L${h.x + h.w / 2} ${h.y - 14} L${h.x + h.w + 4} ${h.y} Z`} fill="#b84a3a" />
          <rect x={h.x + 8} y={h.y + 8} width="6" height="8" fill="#4a4036" />
        </g>
      ))}

      {/* terraced fields */}
      <g stroke="#2f5e40" strokeWidth="3" fill="none" opacity="0.8">
        <path d="M0 640 C160 610 320 640 640 600" />
        <path d="M0 700 C200 670 380 700 640 666" />
      </g>
      <path d="M300 800 C280 740 360 700 330 640 L350 640 C390 700 310 740 340 800 Z" fill="#d9bd8f" />

      {/* olive trees */}
      {OLIVES.map((o) => (
        <g key={o.x}>
          <path d={`M${o.x} ${o.y + o.r} C${o.x - 6} ${o.y + o.r * 0.6} ${o.x + 8} ${o.y + o.r * 0.4} ${o.x} ${o.y}`} stroke="#5a4532" strokeWidth="9" fill="none" />
          <circle cx={o.x - o.r * 0.45} cy={o.y} r={o.r * 0.6} fill="#6a8a62" />
          <circle cx={o.x + o.r * 0.45} cy={o.y + 6} r={o.r * 0.55} fill="#6a8a62" />
          <circle cx={o.x} cy={o.y - o.r * 0.3} r={o.r * 0.62} fill="#7fa074" />
          <circle cx={o.x} cy={o.y - o.r * 0.1} r={o.r} fill={`url(#${uid}-dots)`} opacity="0.7" />
        </g>
      ))}
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* Béjaïa: Cap Carbon lighthouse over the sea                          */
/* ------------------------------------------------------------------ */

export function BejaiaScene({ uid, className }: { uid: string; className?: string }) {
  return (
    <Frame
      uid={uid}
      className={className}
      label="Illustration du phare du Cap Carbon à Béjaïa"
      stops={[0, 0.2, 0.36, 0.5, 0.62]}
      starSeed={6}
      starMaxY={420}
      lights={
        <>
          {/* lighthouse beams and lamp */}
          <path d="M118 318 L640 230 L640 300 Z" fill="#ffd27a" opacity="0.16" />
          <path d="M118 318 L0 270 L0 300 Z" fill="#ffd27a" opacity="0.12" />
          <rect x="108" y="244" width="20" height="18" fill="#ffd27a" />
          <circle cx="118" cy="253" r="26" fill="#ffd27a" opacity="0.25" />
          <rect x="74" y="342" width="8" height="10" fill={LAMP} />
          {/* boat lamp */}
          <circle cx="451" cy="570" r="4" fill="#ffd27a" />
          <rect x="436" y="620" width="40" height="2" fill="#ffd27a" opacity="0.4" />
          {/* moonlight on the water */}
          <g fill="#f6efe3" style={{ opacity: 'var(--moon-o)' }}>
            {[512, 530, 552, 578, 610, 648, 692].map((y, i) => (
              <rect key={y} x={500 - (14 + i * 9)} y={y} width={(14 + i * 9) * 2} height="3" rx="1.5" opacity={0.6 - i * 0.06} />
            ))}
          </g>
        </>
      }
    >
      {/* Gouraya in the distance */}
      <path d="M260 500 C340 400 420 380 500 420 C560 450 600 430 640 410 L640 500 Z" fill="#6f8099" style={hazy('#6f8099')} />

      {/* sea */}
      <rect x="0" y="500" width="640" height="300" fill="#2a6f9e" />
      <g fill="#d6ecf7" opacity="0.3">
        <rect x="380" y="540" width="120" height="3" rx="1.5" />
        <rect x="200" y="580" width="90" height="3" rx="1.5" />
        <rect x="430" y="660" width="140" height="3" rx="1.5" />
      </g>

      {/* the cape */}
      <path d="M0 800 L0 380 L50 352 L150 360 L210 410 L250 470 L300 520 L330 600 L320 700 L360 800 Z" fill="#7a6a55" />
      <path d="M150 360 L210 410 L250 470 L300 520 L330 600 L320 700 L360 800 L300 800 L290 690 L280 590 L230 520 L190 450 Z" fill="#000" opacity="0.2" />
      <path d="M0 380 L50 352 L150 360 L160 372 L60 372 L0 400 Z" fill="#4f7a52" />

      {/* Cap Carbon lighthouse: keeper's house and square tower */}
      <rect x="62" y="330" width="80" height="34" fill="#efe9df" />
      <rect x="112" y="330" width="30" height="34" fill="#000" opacity="0.12" />
      <rect x="74" y="342" width="8" height="10" fill="#4a4f58" />
      <rect x="104" y="270" width="28" height="64" fill="#f6efe3" />
      <rect x="120" y="270" width="12" height="64" fill="#000" opacity="0.1" />
      <rect x="100" y="262" width="36" height="8" fill="#232427" />
      <rect x="108" y="244" width="20" height="18" fill="#cfd6de" />
      <path d="M104 244 L132 244 L118 232 Z" fill="#232427" />

      {/* fishing boat */}
      <g transform="translate(420 600)">
        <path d="M0 0 L70 0 L60 14 L8 14 Z" fill="#3a3f48" />
        <rect x="30" y="-28" width="3" height="28" fill="#3a3f48" />
      </g>
    </Frame>
  );
}
