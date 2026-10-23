// components/landing/WilayaScenes.tsx — one illustrated place per wilaya:
// the Casbah of Alger, a Kabyle village under the Djurdjura, Cap Carbon at Béjaïa.
// Same flat, grainy style as HouseScene; each drawn in a 640×800 frame.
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

interface FrameProps {
  uid: string;
  sky: string[];
  stops: number[];
  starSeed: number;
  starMaxY: number;
  label: string;
  className?: string;
  children: React.ReactNode;
}

function Frame({ uid, sky, stops, starSeed, starMaxY, label, className, children }: FrameProps) {
  return (
    <svg viewBox="0 0 640 800" preserveAspectRatio="xMidYMid slice" className={cn('block h-full w-full', className)} role="img" aria-label={label}>
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          {sky.map((c, i) => (
            <stop key={c} offset={stops[i]} stopColor={c} />
          ))}
        </linearGradient>
        <pattern id={`${uid}-dots`} width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#fff" opacity="0.25" />
          <circle cx="6" cy="6" r="1" fill="#000" opacity="0.18" />
        </pattern>
        <filter id={`${uid}-grain`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>
      <rect width="640" height="800" fill={`url(#${uid}-sky)`} />
      {stars(starSeed, 70, starMaxY).map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} />
      ))}
      {children}
      <rect width="640" height="800" filter={`url(#${uid}-grain)`} opacity="0.13" style={{ mixBlendMode: 'overlay' }} />
    </svg>
  );
}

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
      label="Illustration de la Casbah d’Alger et du Maqam Echahid au crépuscule"
      sky={['#141c63', '#272d86', '#4b3793', '#a24f86', '#e98a6a']}
      stops={[0, 0.3, 0.5, 0.66, 0.78]}
      starSeed={3}
      starMaxY={380}
    >
      {/* sea on the left, under the hill */}
      <rect x="0" y="560" width="640" height="240" fill="#1d2a73" />
      <rect x="0" y="560" width="640" height="3" fill="#f2b08a" opacity="0.5" />
      <g fill="#f2b08a" opacity="0.35">
        <rect x="40" y="590" width="120" height="3" rx="1.5" />
        <rect x="70" y="612" width="80" height="3" rx="1.5" />
        <rect x="20" y="636" width="100" height="3" rx="1.5" />
      </g>

      {/* the hill */}
      <path
        d={`M0 800 L0 ${hillY(0)} ${Array.from({ length: 33 }, (_, i) => `L${i * 20} ${hillY(i * 20)}`).join(' ')} L640 800 Z`}
        fill="#22296b"
      />

      {/* Maqam Echahid: three concrete palm leaves around a flame */}
      <g transform="translate(520 374)">
        <ellipse cx="0" cy="0" rx="70" ry="16" fill="#ffd27a" opacity="0.25" />
        <path d="M-34 0 C-40 -70 -26 -150 -2 -205 C-14 -140 -16 -70 -12 0 Z" fill="#e6e0d6" />
        <path d="M34 0 C40 -70 26 -150 2 -205 C14 -140 16 -70 12 0 Z" fill="#cfc7ba" />
        <path d="M-10 0 C-14 -80 -6 -160 0 -212 C6 -160 14 -80 10 0 Z" fill="#f2ede4" />
        <rect x="-44" y="-2" width="88" height="10" fill="#cfc7ba" />
        <circle cx="0" cy="-12" r="5" fill="#ffd27a" />
      </g>

      {/* Casbah houses, back to front */}
      {CASBAH.map((h, i) => (
        <g key={i}>
          <rect x={h.x} y={h.y} width={h.w} height={h.h} fill="#efe9df" />
          <rect x={h.x + h.w * 0.65} y={h.y} width={h.w * 0.35} height={h.h} fill="#000" opacity="0.13" />
          <rect x={h.x} y={h.y - 3} width={h.w} height="3" fill="#d8d0c2" />
          <rect x={h.x + 5} y={h.y + 6} width="5" height="7" fill={h.lit[0] ? '#ffc35a' : '#2a3060'} />
          <rect x={h.x + h.w * 0.45} y={h.y + 8} width="5" height="7" fill={h.lit[1] ? '#ffc35a' : '#2a3060'} />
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
      label="Illustration d’un village kabyle sous le Djurdjura au coucher du soleil"
      sky={['#33307f', '#6e3d8b', '#c9566f', '#ee7f47', '#f9b45c']}
      stops={[0, 0.2, 0.36, 0.48, 0.58]}
      starSeed={9}
      starMaxY={180}
    >
      {/* Djurdjura */}
      <path d="M0 420 L90 300 L160 350 L260 210 L350 320 L430 250 L520 340 L590 290 L640 320 L640 520 L0 520 Z" fill="#3a3a86" />
      <g fill="#f3e9f2" opacity="0.8">
        <path d="M260 210 L228 256 L246 250 L262 266 L278 248 L296 256 Z" />
        <path d="M430 250 L404 286 L420 282 L432 294 L446 280 L458 286 Z" />
        <path d="M90 300 L68 330 L82 326 L92 336 L104 324 L114 330 Z" />
      </g>
      <path d="M0 470 C120 430 220 470 330 440 C430 414 530 450 640 430 L640 560 L0 560 Z" fill="#2c3172" />

      {/* the ridge the village sits on */}
      <path d="M0 800 L0 560 C80 540 70 470 160 456 C260 440 300 450 400 448 C480 446 520 490 640 520 L640 800 Z" fill="#26493b" />

      {/* stone houses with red tiled roofs, and a small minaret */}
      <g>
        <rect x="318" y="392" width="16" height="66" fill="#efe9df" />
        <path d="M314 392 L338 392 L326 376 Z" fill="#cfc6b8" />
        <rect x="322" y="404" width="6" height="10" fill="#ffc35a" />
      </g>
      {VILLAGE.map((h, i) => (
        <g key={i}>
          <rect x={h.x} y={h.y} width={h.w} height={h.h} fill="#cdb995" />
          <rect x={h.x + h.w * 0.62} y={h.y} width={h.w * 0.38} height={h.h} fill="#000" opacity="0.14" />
          <path d={`M${h.x - 4} ${h.y} L${h.x + h.w / 2} ${h.y - 14} L${h.x + h.w + 4} ${h.y} Z`} fill="#b4483a" />
          <rect x={h.x + 8} y={h.y + 8} width="6" height="8" fill={h.lit ? '#ffc35a' : '#3b3326'} />
        </g>
      ))}

      {/* terraced fields */}
      <g stroke="#1d3c30" strokeWidth="3" fill="none" opacity="0.8">
        <path d="M0 640 C160 610 320 640 640 600" />
        <path d="M0 700 C200 670 380 700 640 666" />
      </g>
      <path d="M300 800 C280 740 360 700 330 640 L350 640 C390 700 310 740 340 800 Z" fill="#d6b88a" />

      {/* olive trees */}
      {OLIVES.map((o) => (
        <g key={o.x}>
          <path d={`M${o.x} ${o.y + o.r} C${o.x - 6} ${o.y + o.r * 0.6} ${o.x + 8} ${o.y + o.r * 0.4} ${o.x} ${o.y}`} stroke="#4a3a2a" strokeWidth="9" fill="none" />
          <circle cx={o.x - o.r * 0.45} cy={o.y} r={o.r * 0.6} fill="#5d7a5c" />
          <circle cx={o.x + o.r * 0.45} cy={o.y + 6} r={o.r * 0.55} fill="#5d7a5c" />
          <circle cx={o.x} cy={o.y - o.r * 0.3} r={o.r * 0.62} fill="#6f8f6c" />
          <circle cx={o.x} cy={o.y - o.r * 0.1} r={o.r} fill={`url(#${uid}-dots)`} opacity="0.7" />
        </g>
      ))}
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* Béjaïa: Cap Carbon lighthouse over a moonlit sea                    */
/* ------------------------------------------------------------------ */

export function BejaiaScene({ uid, className }: { uid: string; className?: string }) {
  return (
    <Frame
      uid={uid}
      className={className}
      label="Illustration du phare du Cap Carbon à Béjaïa sous la lune"
      sky={['#0b1450', '#16237a', '#26318f', '#3f3d9a', '#6a4b98']}
      stops={[0, 0.25, 0.42, 0.54, 0.62]}
      starSeed={6}
      starMaxY={420}
    >
      {/* moon */}
      <circle cx="470" cy="150" r="70" fill="#f6efe3" opacity="0.12" />
      <circle cx="470" cy="150" r="38" fill="#f6efe3" />

      {/* Gouraya in the distance */}
      <path d="M260 500 C340 400 420 380 500 420 C560 450 600 430 640 410 L640 500 Z" fill="#1c2466" />

      {/* sea */}
      <rect x="0" y="500" width="640" height="300" fill="#16206a" />
      <g fill="#f6efe3">
        {[512, 530, 552, 578, 610, 648, 692].map((y, i) => (
          <rect key={y} x={470 - (14 + i * 9)} y={y} width={(14 + i * 9) * 2} height="3" rx="1.5" opacity={0.6 - i * 0.06} />
        ))}
      </g>

      {/* lighthouse beams */}
      <path d="M118 318 L640 230 L640 300 Z" fill="#ffd27a" opacity="0.16" />
      <path d="M118 318 L0 270 L0 300 Z" fill="#ffd27a" opacity="0.12" />

      {/* the cape */}
      <path d="M0 800 L0 380 L50 352 L150 360 L210 410 L250 470 L300 520 L330 600 L320 700 L360 800 Z" fill="#1f2d4a" />
      <path d="M150 360 L210 410 L250 470 L300 520 L330 600 L320 700 L360 800 L300 800 L290 690 L280 590 L230 520 L190 450 Z" fill="#000" opacity="0.2" />
      <path d="M0 380 L50 352 L150 360 L160 372 L60 372 L0 400 Z" fill="#2c4a3d" />

      {/* Cap Carbon lighthouse: keeper's house and square tower */}
      <rect x="62" y="330" width="80" height="34" fill="#efe9df" />
      <rect x="112" y="330" width="30" height="34" fill="#000" opacity="0.12" />
      <rect x="74" y="342" width="8" height="10" fill="#ffc35a" />
      <rect x="104" y="270" width="28" height="64" fill="#f6efe3" />
      <rect x="120" y="270" width="12" height="64" fill="#000" opacity="0.1" />
      <rect x="100" y="262" width="36" height="8" fill="#14183d" />
      <rect x="108" y="244" width="20" height="18" fill="#ffd27a" />
      <path d="M104 244 L132 244 L118 232 Z" fill="#14183d" />
      <circle cx="118" cy="253" r="26" fill="#ffd27a" opacity="0.25" />

      {/* fishing boat with its lamp */}
      <g transform="translate(420 600)">
        <path d="M0 0 L70 0 L60 14 L8 14 Z" fill="#0f1440" />
        <rect x="30" y="-28" width="3" height="28" fill="#0f1440" />
        <circle cx="31" cy="-30" r="4" fill="#ffd27a" />
        <rect x="16" y="20" width="40" height="2" fill="#ffd27a" opacity="0.4" />
      </g>
    </Frame>
  );
}
