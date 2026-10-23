// components/landing/HouseScene.tsx — flat illustration of a modernist villa at dusk.
// Drawn as layered SVG so a wordmark can sit between the sky and the house,
// the way the MODUS layout tucks its title behind the building.
// The 'live' palette takes its sky from CSS variables (see lib/sky.ts) and is drawn
// in daylight colours; the hero darkens it and switches the lights on as night falls.
import { cn } from '@/lib/utils';

type Palette = 'dusk' | 'sunset' | 'night' | 'live';
type Setting = 'city' | 'mountain' | 'coast';
/** 'village' and 'lights' are only drawn on request: the lit dots on the hills and the lit house */
export type SceneLayer = 'sky' | 'hills' | 'village' | 'wordmark' | 'house' | 'lights';

type Colors = {
  sky: string[];
  stops: number[];
  hills: [string, string];
  lawn: [string, string];
  tower: string;
  glow: string;
  /** big windows: warm when lit, sky reflection by day */
  glass: [string, string];
  panel: string;
  upper: string;
  street: string;
  /** lit palettes draw lamps, window glow and village lights into the base layers */
  lit: boolean;
};

const WARM_GLASS: [string, string] = ['#ffd27a', '#f2943c'];

const PALETTES: Record<Palette, Colors> = {
  dusk: {
    sky: ['#3d3d46', '#555560', '#65626d', '#b9567f', '#f08f58'],
    stops: [0, 0.34, 0.56, 0.74, 0.86],
    hills: ['#51515a', '#404048'],
    lawn: ['#1e4b3b', '#13322a'],
    tower: '#605f68',
    glow: '#ffb24d',
    glass: WARM_GLASS,
    panel: '#f5b25c',
    upper: '#45464e',
    street: '#35353a',
    lit: true,
  },
  sunset: {
    sky: ['#53535c', '#655f69', '#c9566f', '#ee7f47', '#f9b45c'],
    stops: [0, 0.22, 0.4, 0.55, 0.68],
    hills: ['#4e4f57', '#3d3e45'],
    lawn: ['#21503e', '#16392c'],
    tower: '#686b75',
    glow: '#ffc164',
    glass: WARM_GLASS,
    panel: '#f5b25c',
    upper: '#45464e',
    street: '#35353a',
    lit: true,
  },
  night: {
    sky: ['#292a32', '#42444e', '#545661', '#666671', '#716d76'],
    stops: [0, 0.3, 0.52, 0.7, 0.84],
    hills: ['#3c3e46', '#2e2f35'],
    lawn: ['#163a2e', '#0f2a21'],
    tower: '#515059',
    glow: '#ffb547',
    glass: WARM_GLASS,
    panel: '#f5b25c',
    upper: '#45464e',
    street: '#35353a',
    lit: true,
  },
  // daylight colours; the sky itself comes from --sky-0…4
  live: {
    sky: ['var(--sky-0)', 'var(--sky-1)', 'var(--sky-2)', 'var(--sky-3)', 'var(--sky-4)'],
    // horizon colours sit just above the hills, where they can be seen
    stops: [0, 0.2, 0.36, 0.5, 0.62],
    hills: ['#8ea7d0', '#5a8c66'],
    lawn: ['#5ea862', '#3f8149'],
    tower: '#81818a',
    glow: '#ffb24d',
    glass: ['#c6ddf2', '#83a6cb'],
    panel: '#a9c4e0',
    upper: '#606168',
    street: '#47474a',
    lit: false,
  },
};

const CLOUDS = [
  { x: 260, y: 150, s: 1.15 },
  { x: 1180, y: 105, s: 0.9 },
  { x: 720, y: 400, s: 0.6 },
  { x: 1480, y: 260, s: 0.75 },
];

// small deterministic PRNG so stars and dots render identically on server and client
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = rng(7);
const STARS = Array.from({ length: 140 }, () => ({
  x: rand() * 1600,
  y: rand() * 470,
  r: 0.7 + rand() * 1.6,
  o: 0.15 + rand() * 0.55,
}));

const VILLAGE = Array.from({ length: 46 }, () => {
  const x = rand() * 1600;
  // follow the far ridge roughly, a little below its line
  const ridge = 640 - 90 * Math.sin((x / 1600) * Math.PI * 2.2) - (x / 1600) * 60;
  return { x, y: ridge + 20 + rand() * 60, r: 1.6 + rand() * 1.8, o: 0.45 + rand() * 0.5 };
});

const BUSHES: { x: number; y: number; r: number; c: string; hi: string }[] = [
  { x: 480, y: 740, r: 42, c: '#2c6f4b', hi: '#3f8a5f' },
  { x: 545, y: 752, r: 32, c: '#c9a63e', hi: '#e2c45c' },
  { x: 1505, y: 742, r: 44, c: '#2c6f4b', hi: '#3f8a5f' },
  { x: 1446, y: 762, r: 28, c: '#b8456a', hi: '#d45f83' },
  { x: 240, y: 806, r: 54, c: '#b8456a', hi: '#d45f83' },
  { x: 60, y: 812, r: 48, c: '#2c6f4b', hi: '#3f8a5f' },
  { x: 1575, y: 790, r: 46, c: '#c9a63e', hi: '#e2c45c' },
];

interface HouseSceneProps {
  palette?: Palette;
  /** what lies behind the house: rolling hills, Djurdjura peaks or the sea */
  setting?: Setting;
  /** text drawn between the sky and the house */
  wordmark?: string;
  /** crop of the 1600×1000 scene, e.g. "300 250 1100 750" */
  viewBox?: string;
  /** unique per instance on a page, keeps gradient ids apart */
  uid: string;
  className?: string;
  title?: string;
  /** draw only these layers (transparent elsewhere), so they can move independently */
  layers?: SceneLayer[];
  /** 'slice' fills the box and crops; 'bottom' shows the whole crop, sitting on the bottom edge */
  fit?: 'slice' | 'bottom';
}

export function HouseScene({ palette = 'dusk', setting = 'city', wordmark, viewBox = '0 0 1600 1000', uid, className, title, layers, fit = 'slice' }: HouseSceneProps) {
  const show = (layer: SceneLayer) => (layers ? layers.includes(layer) : layer !== 'village' && layer !== 'lights');
  const p = PALETTES[palette];
  const live = palette === 'live';
  const id = (name: string) => `${uid}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;

  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio={fit === 'slice' ? 'xMidYMid slice' : 'xMidYMax meet'}
      className={cn('block h-full w-full', className)}
      role={layers && !layers.includes('house') ? 'presentation' : 'img'}
      aria-label={layers && !layers.includes('house') ? undefined : title ?? 'Illustration d’une villa moderne au crépuscule'}
    >
      <defs>
        <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
          {p.sky.map((c, i) => (
            <stop key={i} offset={p.stops[i]} style={{ stopColor: c }} />
          ))}
        </linearGradient>
        <radialGradient id={id('sun')} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={p.glow} stopOpacity="0.55" />
          <stop offset="1" stopColor={p.glow} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id('lawn')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.lawn[0]} />
          <stop offset="1" stopColor={p.lawn[1]} />
        </linearGradient>
        <linearGradient id={id('glass')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.glass[0]} />
          <stop offset="1" stopColor={p.glass[1]} />
        </linearGradient>
        <linearGradient id={id('warm')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={WARM_GLASS[0]} />
          <stop offset="1" stopColor={WARM_GLASS[1]} />
        </linearGradient>
        {live && (
          <radialGradient id={id('moonglow')} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#f4f1e6" stopOpacity="0.16" />
            <stop offset="1" stopColor="#f4f1e6" stopOpacity="0" />
          </radialGradient>
        )}
        {live && (
          <mask id={id('crescent')}>
            <circle cx="1270" cy="170" r="46" fill="#fff" />
            <circle cx="1290" cy="160" r="42" fill="#000" />
          </mask>
        )}
        {live && (
          <radialGradient id={id('sunlive')} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" style={{ stopColor: 'var(--sun-glow)', stopOpacity: 0.65 }} />
            <stop offset="0.45" style={{ stopColor: 'var(--sun-glow)', stopOpacity: 0.22 }} />
            <stop offset="1" style={{ stopColor: 'var(--sun-glow)', stopOpacity: 0 }} />
          </radialGradient>
        )}
        <linearGradient id={id('pool')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6fdbe6" />
          <stop offset="1" stopColor="#2496b3" />
        </linearGradient>
        <radialGradient id={id('lamp')} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
        <pattern id={id('dots')} width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.4" fill="#fff" opacity="0.28" />
          <circle cx="6.5" cy="6.5" r="1.1" fill="#000" opacity="0.18" />
        </pattern>
      </defs>

      {/* ---------- backdrop ---------- */}
      {show('sky') && (
        <g>
      <rect width="1600" height="1000" fill={url('sky')} />
      <g style={live ? { opacity: 'var(--hs-stars)' } : undefined}>
        {STARS.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} />
        ))}
      </g>
      {live ? (
        <>
          {/* moon, high on the right at night */}
          <g className="sky-moon" style={{ opacity: 'var(--moon-o)' }}>
            <circle cx="1270" cy="170" r="150" fill={url('moonglow')} />
            <circle cx="1270" cy="170" r="46" fill="#f4f1e6" mask={url('crescent')} />
          </g>
          {/* sun: rises on the left, sets on the right */}
          <g className="sky-sun" style={{ opacity: 'var(--sun-o)' }}>
            <circle r="340" fill={url('sunlive')} />
            {/* rays, only when the sun is high */}
            <g style={{ opacity: 'var(--sun-rays)' }} fill="#ffd43b">
              {Array.from({ length: 12 }, (_, i) => (
                <path key={i} d="M-7 -78 L0 -128 L7 -78 Z" opacity="0.8" transform={`rotate(${i * 30})`} />
              ))}
              <circle r="66" fill="#ffe066" opacity="0.4" />
            </g>
            <circle r="46" style={{ fill: 'var(--sun-core)' }} />
          </g>
          {/* clouds: white by day, pink at sunrise and sunset, barely there at night */}
          <g style={{ opacity: 'var(--hs-clouds)', fill: 'var(--hs-cloud)' }}>
            {CLOUDS.map((c) => (
              <g key={c.x} transform={`translate(${c.x} ${c.y}) scale(${c.s})`}>
                <ellipse cx="0" cy="0" rx="120" ry="26" />
                <circle cx="-48" cy="-14" r="34" />
                <circle cx="6" cy="-30" r="44" />
                <circle cx="58" cy="-12" r="30" />
              </g>
            ))}
          </g>
        </>
      ) : (
        <circle cx="1240" cy="640" r="330" fill={url('sun')} />
      )}
        </g>
      )}

      {show('hills') && (
        <g>
      {setting === 'mountain' ? (
        <>
          <path d="M0 560 L170 410 L290 490 L450 300 L610 450 L760 360 L900 480 L1060 330 L1230 470 L1390 380 L1600 460 L1600 1000 L0 1000 Z" fill={p.hills[0]} />
          <g fill="#efedee" opacity="0.55">
            <path d="M450 300 L410 348 L432 342 L452 356 L470 336 L490 344 Z" />
            <path d="M1060 330 L1022 374 L1044 368 L1062 382 L1080 364 L1098 372 Z" />
            <path d="M170 410 L140 438 L160 434 L174 444 L188 432 L200 436 Z" />
          </g>
        </>
      ) : (
        <path
          d="M0 600 C200 520 380 560 520 500 C680 430 820 520 980 470 C1150 410 1300 500 1600 430 L1600 1000 L0 1000 Z"
          fill={p.hills[0]}
          style={live ? { fill: `color-mix(in srgb, ${p.hills[0]} 55%, var(--sky-4))` } : undefined}
        />
      )}
      {setting === 'coast' ? (
        <>
          <rect x="0" y="610" width="1600" height="390" fill={p.hills[1]} />
          <rect x="0" y="610" width="1600" height="3" fill={p.glow} opacity="0.35" />
          <circle cx="430" cy="290" r="36" fill="#f6efe3" opacity="0.9" />
          <g fill="#f6efe3" opacity="0.5">
            {[628, 646, 664, 684, 706].map((y, i) => (
              <rect key={y} x={430 - (60 - i * 8)} y={y} width={(60 - i * 8) * 2} height="3" rx="1.5" />
            ))}
          </g>
        </>
      ) : (
        <path
          d="M0 650 C220 600 420 640 640 595 C860 555 1040 630 1260 585 C1400 556 1500 595 1600 575 L1600 1000 L0 1000 Z"
          fill={p.hills[1]}
        />
      )}

      {p.lit && (
        <g fill={p.glow} opacity={setting === 'coast' ? 0 : 1}>
          {VILLAGE.map((v, i) => (
            <circle key={i} cx={v.x} cy={v.y} r={v.r} opacity={v.o} />
          ))}
        </g>
      )}
        </g>
      )}

      {/* village lights on their own, so the hero can switch them on at dusk */}
      {show('village') && (
        <g fill={p.glow}>
          {VILLAGE.map((v, i) => (
            <circle key={i} cx={v.x} cy={v.y} r={v.r} opacity={v.o} />
          ))}
        </g>
      )}

      {/* ---------- wordmark, behind the house ---------- */}
      {wordmark && show('wordmark') && (
        <text
          x="800"
          y="446"
          textAnchor="middle"
          textLength="1500"
          lengthAdjust="spacing"
          fill="#090909"
          strokeWidth="2.5"
          style={{ stroke: 'var(--word-edge, transparent)', fontFamily: 'var(--font-archivo), Archivo, sans-serif', fontWeight: 620, fontStretch: '125%', fontSize: 226 }}
        >
          {wordmark}
        </text>
      )}

      {show('house') && (
        <g>
      {/* ---------- foreground ---------- */}
      {/* hedge line and lawn */}
      <g fill="#1a4134">
        {[430, 520, 610, 700, 1380, 1460, 1540].map((x, i) => (
          <circle key={x} cx={x} cy={705} r={34 + (i % 3) * 8} />
        ))}
      </g>
      <path d="M0 735 L1600 712 L1600 1000 L0 1000 Z" fill={url('lawn')} />

      {/* cypresses behind */}
      <path d="M498 712 C470 640 476 520 500 430 C524 520 530 640 502 712 Z" fill="#163d2f" />
      <path d="M1492 712 C1462 630 1468 500 1494 380 C1520 500 1526 630 1496 712 Z" fill="#163d2f" />
      <path d="M1546 716 C1522 650 1527 560 1548 470 C1569 560 1574 650 1550 716 Z" fill="#1d4a39" />

      {/* terrace */}
      <path d="M470 700 L1580 700 L1600 738 L440 738 Z" fill="#c99d6e" />
      <path d="M440 738 L1600 738 L1600 752 L440 752 Z" fill="#9b7150" />

      {/* tower */}
      <rect x="640" y="372" width="88" height="330" fill={p.tower} />
      <rect x="690" y="372" width="38" height="330" fill="#000" opacity="0.18" />
      <rect x="660" y="398" width="12" height="104" fill={p.lit ? p.glow : p.glass[0]} />

      {/* main volume */}
      <rect x="560" y="540" width="860" height="162" fill="#ece0c6" />
      <rect x="1250" y="540" width="170" height="162" fill="#000" opacity="0.1" />
      <g fill="#3d3d43" opacity="0.85">
        {Array.from({ length: 5 }).flatMap((_, c) =>
          Array.from({ length: 4 }).map((__, r) => (
            <rect key={`${c}-${r}`} x={584 + c * 32} y={568 + r * 30} width="18" height="12" rx="2" />
          ))
        )}
      </g>
      <rect x="760" y="560" width="470" height="142" fill={url('glass')} />
      {p.lit && <Furniture />}
      <g stroke="#33343a" strokeWidth="6">
        {[838, 916, 994, 1072, 1150].map((x) => (
          <line key={x} x1={x} y1="560" x2={x} y2="702" />
        ))}
        <line x1="760" y1="592" x2="1230" y2="592" />
      </g>
      <rect x="1268" y="602" width="46" height="100" fill="#9a4b2a" />
      {p.lit && <circle cx="1306" cy="654" r="3" fill={p.glow} />}

      <rect x="560" y="545" width="860" height="14" fill="#000" opacity="0.12" />
      {/* main roof slab with lit underside */}
      <rect x="520" y="522" width="960" height="18" fill="#2e2f34" />
      {p.lit && <rect x="530" y="540" width="940" height="5" fill={p.glow} opacity="0.9" />}

      {/* upper volume */}
      <rect x="820" y="420" width="470" height="102" fill={p.upper} />
      <rect x="842" y="438" width="212" height="70" fill={url('glass')} />
      <rect x="1074" y="438" width="194" height="70" fill={p.panel} />
      <g stroke="#33343a" strokeWidth="5">
        <line x1="912" y1="438" x2="912" y2="508" />
        <line x1="982" y1="438" x2="982" y2="508" />
        <line x1="1170" y1="438" x2="1170" y2="508" />
      </g>
      <rect x="790" y="404" width="540" height="16" fill="#2e2f34" />
      {p.lit && <rect x="800" y="420" width="520" height="4" fill={p.glow} opacity="0.85" />}

      {/* pool */}
      <path d="M760 752 L1530 752 L1566 808 L724 808 Z" fill={url('pool')} />
      {p.lit && <PoolGlow fill={p.glow} />}
      <g stroke="#fff" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round">
        <line x1="1260" y1="772" x2="1330" y2="772" />
        <line x1="1360" y1="790" x2="1450" y2="790" />
        <line x1="900" y1="798" x2="960" y2="798" />
      </g>

      {/* path to the street */}
      <path d="M560 752 C520 820 640 850 600 900 L700 900 C740 850 620 820 660 752 Z" fill="#cfae84" />

      {/* palm */}
      <path d="M150 800 C150 690 160 590 182 470" stroke="#6b4a32" strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M150 800 C150 690 160 590 182 470" stroke="#8c6646" strokeWidth="14" fill="none" strokeDasharray="3 10" />
      <g fill="#1f5a43">
        <path d="M182 470 C130 440 76 448 30 484 C86 468 130 468 182 478 Z" />
        <path d="M182 470 C150 414 96 396 50 404 C104 420 142 440 180 476 Z" />
        <path d="M182 470 C196 414 240 388 290 388 C246 410 214 438 186 476 Z" />
        <path d="M182 470 C236 448 294 458 334 494 C284 476 236 474 184 478 Z" />
        <path d="M182 470 C212 496 240 540 244 584 C226 540 204 514 178 480 Z" fill="#2a6d50" />
        <path d="M182 470 C150 496 124 538 118 584 C138 540 158 514 184 482 Z" fill="#2a6d50" />
        <path d="M182 470 C178 424 188 390 214 364 C198 400 192 436 186 474 Z" fill="#2a6d50" />
      </g>

      {/* bushes with stippled texture */}
      {BUSHES.map((b) => (
        <g key={`${b.x}-${b.y}`}>
          <ellipse cx={b.x} cy={b.y + b.r * 0.85} rx={b.r * 1.2} ry={b.r * 0.22} fill="#000" opacity="0.2" />
          <circle cx={b.x - b.r * 0.55} cy={b.y + b.r * 0.2} r={b.r * 0.7} fill={b.c} />
          <circle cx={b.x + b.r * 0.55} cy={b.y + b.r * 0.25} r={b.r * 0.65} fill={b.c} />
          <circle cx={b.x} cy={b.y} r={b.r * 0.82} fill={b.c} />
          <circle cx={b.x - b.r * 0.15} cy={b.y - b.r * 0.25} r={b.r * 0.5} fill={b.hi} />
          <circle cx={b.x} cy={b.y + b.r * 0.05} r={b.r} fill={url('dots')} opacity="0.7" />
        </g>
      ))}

      {/* street lamp */}
      {p.lit && <circle cx="350" cy="560" r="110" fill={url('lamp')} opacity="0.8" />}
      <rect x="345" y="580" width="10" height="310" fill="#232327" />
      <path d="M330 540 L370 540 L364 582 L336 582 Z" fill={p.lit ? '#ffd27a' : '#dfe3ec'} />
      <path d="M326 532 L374 532 L366 540 L334 540 Z" fill="#232327" />

      {/* street */}
      <rect x="0" y="886" width="1600" height="16" fill="#d9a96a" opacity="0.65" />
      <rect x="0" y="902" width="1600" height="98" fill={p.street} />
      <g stroke="#f3e2c0" strokeOpacity="0.4" strokeWidth="5">
        {[80, 380, 680, 980, 1280].map((x) => (
          <line key={x} x1={x} y1="955" x2={x + 160} y2="955" />
        ))}
      </g>
        </g>
      )}

      {/* ---------- lights: lit windows, lamps and glows, drawn over the darkened house ---------- */}
      {show('lights') && (
        <g>
          <circle cx="350" cy="560" r="110" fill={url('lamp')} opacity="0.8" />
          <path d="M330 540 L370 540 L364 582 L336 582 Z" fill="#ffd27a" />
          <rect x="760" y="560" width="470" height="142" fill={url('warm')} />
          <Furniture />
          <g stroke="#33343a" strokeWidth="6">
            {[838, 916, 994, 1072, 1150].map((x) => (
              <line key={x} x1={x} y1="560" x2={x} y2="702" />
            ))}
            <line x1="760" y1="592" x2="1230" y2="592" />
          </g>
          <rect x="842" y="438" width="212" height="70" fill={url('warm')} />
          <rect x="1074" y="438" width="194" height="70" fill="#f5b25c" />
          <g stroke="#33343a" strokeWidth="5">
            <line x1="912" y1="438" x2="912" y2="508" />
            <line x1="982" y1="438" x2="982" y2="508" />
            <line x1="1170" y1="438" x2="1170" y2="508" />
          </g>
          <rect x="530" y="540" width="940" height="5" fill={p.glow} opacity="0.9" />
          <rect x="800" y="420" width="520" height="4" fill={p.glow} opacity="0.85" />
          <rect x="660" y="398" width="12" height="104" fill={p.glow} />
          <circle cx="1306" cy="654" r="3" fill={p.glow} />
          <g fill="#ffcf7a" opacity="0.9">
            {[0, 2, 3].flatMap((c) =>
              [1, 3].map((r) => <rect key={`${c}-${r}`} x={584 + c * 32} y={568 + r * 30} width="18" height="12" rx="2" />)
            )}
          </g>
          <PoolGlow fill={p.glow} />
        </g>
      )}
    </svg>
  );
}

function Furniture() {
  return (
    <g fill="#c4692b" opacity="0.55">
      <rect x="800" y="660" width="120" height="30" rx="6" />
      <rect x="1080" y="640" width="70" height="50" rx="4" />
    </g>
  );
}

function PoolGlow({ fill }: { fill: string }) {
  return (
    <g fill={fill} opacity="0.45">
      <path d="M800 760 L1200 760 L1206 770 L796 770 Z" />
      <path d="M840 782 L1150 782 L1154 788 L836 788 Z" />
    </g>
  );
}
