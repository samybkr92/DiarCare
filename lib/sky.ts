// lib/sky.ts — the hero sky follows the real sun over Algiers.
// We compute the sun's height above the horizon for a given moment, then blend
// colour keyframes (night, dawn, sunrise, morning, midday, sunset, dusk) for it.

const ALGIERS = { lat: 36.7538, lon: 3.0588 };
const RAD = Math.PI / 180;

/** sun elevation in degrees and whether it is still climbing (morning) */
export function sunPosition(date: Date, lat = ALGIERS.lat, lon = ALGIERS.lon) {
  const n = date.getTime() / 86400000 + 2440587.5 - 2451545.0; // days since J2000
  const L = (280.46 + 0.9856474 * n) % 360;
  const g = ((357.528 + 0.9856003 * n) % 360) * RAD;
  const lambda = (L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD;
  const eps = (23.439 - 0.0000004 * n) * RAD;
  const ra = Math.atan2(Math.cos(eps) * Math.sin(lambda), Math.cos(lambda));
  const dec = Math.asin(Math.sin(eps) * Math.sin(lambda));
  const gmstHours = (18.697374558 + 24.06570982441908 * n) % 24;
  let ha = (gmstHours * 15 + lon) * RAD - ra; // hour angle
  ha = Math.atan2(Math.sin(ha), Math.cos(ha)); // -π..π, negative before solar noon
  const elevation = Math.asin(Math.sin(lat * RAD) * Math.sin(dec) + Math.cos(lat * RAD) * Math.cos(dec) * Math.cos(ha)) / RAD;
  return { elevation, morning: ha < 0, hourAngle: ha / RAD };
}

type Key = {
  e: number; // sun elevation, degrees
  sky: [string, string, string, string, string]; // top → horizon
  bright: number; // daylight on hills and house
  sat: number;
  warm: number; // golden cast
  lit: number; // windows, lamps and village lights
  stars: number;
  clouds: number;
  cloud: string;
};

const NIGHT: Key = { e: -18, sky: ['#000000', '#020203', '#050608', '#0a0b0e', '#121418'], bright: 0.3, sat: 0.6, warm: 0, lit: 1, stars: 1, clouds: 0.08, cloud: '#1c1d22' };
const NAUTICAL = (e: number): Key => ({ e, sky: ['#010103', '#04060d', '#0a0f1e', '#141b2e', '#20283d'], bright: 0.34, sat: 0.65, warm: 0, lit: 1, stars: 0.8, clouds: 0.1, cloud: '#25272e' });
const MIDDAY: Key = { e: 55, sky: ['#1c6bd4', '#3a88e5', '#67a7ee', '#9cc8f4', '#d0e6f8'], bright: 1.03, sat: 1.06, warm: 0, lit: 0, stars: 0, clouds: 0.9, cloud: '#ffffff' };
const MORNING_BLUE: Key = { e: 20, sky: ['#2c79d6', '#4c94e5', '#7ab3ef', '#acd1f5', '#dbebf8'], bright: 1, sat: 1.02, warm: 0, lit: 0, stars: 0, clouds: 0.9, cloud: '#ffffff' };

const MORNING: Key[] = [
  { ...NIGHT, e: -90 },
  NIGHT,
  NAUTICAL(-12),
  { e: -6, sky: ['#0d1849', '#20337a', '#3e5592', '#877e8d', '#d9968a'], bright: 0.44, sat: 0.75, warm: 0.05, lit: 0.95, stars: 0.35, clouds: 0.35, cloud: '#726e7d' },
  { e: -2, sky: ['#1e3a80', '#3f5fa9', '#8c9cbf', '#f0a07a', '#ffb46e'], bright: 0.55, sat: 0.85, warm: 0.15, lit: 0.8, stars: 0.08, clouds: 0.6, cloud: '#f2a98e' },
  { e: 2, sky: ['#3b6cb8', '#6f97cf', '#e6b49a', '#ff9e5e', '#ffc777'], bright: 0.76, sat: 0.95, warm: 0.28, lit: 0.35, stars: 0, clouds: 0.75, cloud: '#ffd3b8' },
  { e: 8, sky: ['#3f85d4', '#68a3e0', '#a9c7e6', '#f2cfae', '#ffe0b3'], bright: 0.92, sat: 1, warm: 0.12, lit: 0.05, stars: 0, clouds: 0.85, cloud: '#fff1e6' },
  MORNING_BLUE,
  MIDDAY,
  { ...MIDDAY, e: 90 },
];

const EVENING: Key[] = [
  { ...NIGHT, e: -90 },
  NIGHT,
  NAUTICAL(-12),
  { e: -6, sky: ['#0b1340', '#1d2366', '#25306b', '#605364', '#a3566e'], bright: 0.44, sat: 0.75, warm: 0.08, lit: 1, stars: 0.4, clouds: 0.35, cloud: '#584f5e' },
  { e: -2, sky: ['#1c2a6b', '#2d3d80', '#786577', '#e3735a', '#f29a5a'], bright: 0.56, sat: 0.85, warm: 0.25, lit: 0.85, stars: 0.1, clouds: 0.6, cloud: '#e98a78' },
  { e: 2, sky: ['#2f4f9e', '#5d73a8', '#d77a85', '#ff7f4a', '#ffaa55'], bright: 0.72, sat: 0.95, warm: 0.38, lit: 0.4, stars: 0, clouds: 0.75, cloud: '#ffb59a' },
  { e: 8, sky: ['#3a7bcc', '#6a96d6', '#cdbcb8', '#f7b48a', '#ffcf94'], bright: 0.9, sat: 1, warm: 0.18, lit: 0.06, stars: 0, clouds: 0.85, cloud: '#ffe6d2' },
  { ...MORNING_BLUE, e: 20 },
  MIDDAY,
  { ...MIDDAY, e: 90 },
];

function hexToRgb(hex: string) {
  const v = parseInt(hex.slice(1), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
}
function mixHex(a: string, b: string, t: number) {
  const x = hexToRgb(a);
  const y = hexToRgb(b);
  const c = x.map((v, i) => Math.round(v + (y[i] - v) * t));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

/** CSS custom properties for the hero scene at a given moment */
export function skyAt(date: Date) {
  const { elevation: e, morning, hourAngle } = sunPosition(date);
  const keys = morning ? MORNING : EVENING;
  let i = keys.findIndex((k) => k.e >= e);
  if (i <= 0) i = 1;
  const a = keys[i - 1];
  const b = keys[i];
  const t = clamp((e - a.e) / (b.e - a.e || 1));

  const vars: Record<string, string> = {};
  a.sky.forEach((c, k) => (vars[`--sky-${k}`] = mixHex(c, b.sky[k], t)));
  vars['--hs-bright'] = mix(a.bright, b.bright, t).toFixed(3);
  vars['--hs-sat'] = mix(a.sat, b.sat, t).toFixed(3);
  vars['--hs-warm'] = mix(a.warm, b.warm, t).toFixed(3);
  vars['--hs-lit'] = mix(a.lit, b.lit, t).toFixed(3);
  vars['--hs-stars'] = mix(a.stars, b.stars, t).toFixed(3);
  vars['--hs-clouds'] = mix(a.clouds, b.clouds, t).toFixed(3);
  vars['--hs-cloud'] = mixHex(a.cloud, b.cloud, t);

  // sun: rises on the left, sets on the right, hides behind the hills at the horizon
  const low = clamp(e / 25);
  vars['--sun-x'] = `${Math.round(800 + clamp(hourAngle / 105, -1, 1) * 640)}px`;
  vars['--sun-y'] = `${Math.round(585 - (clamp(e, -10, 75) / 75) * 500)}px`;
  vars['--sun-o'] = clamp((e + 3) / 4).toFixed(3);
  vars['--sun-glow'] = mixHex('#ff8a3d', '#fff2c2', low);
  vars['--sun-core'] = mixHex('#ffc777', '#fffbea', low);
  vars['--moon-o'] = clamp((-e - 4) / 6).toFixed(3);

  // text over the sky: dark by day, light by night; the black wordmark gets a moonlit edge at night
  const day = clamp((e + 1) / 2);
  vars['--hero-ink'] = mixHex('#f3f1ec', '#0b0b0b', day);
  vars['--hero-ink-soft'] = mixHex('#cfcfcf', '#2a2a2a', day);
  vars['--word-edge'] = `rgba(243,241,236,${(0.32 * (1 - day)).toFixed(3)})`;

  // street band under the house on phones: the street colour under the same light
  const street = hexToRgb('#47474a').map((v) => Math.round(v * mix(a.bright, b.bright, t)));
  vars['--band'] = `rgb(${street.join(',')})`;

  const phase = e < -6 ? 'night' : e < 4 ? (morning ? 'dawn' : 'dusk') : 'day';
  return { vars, phase, elevation: e } as const;
}

/** "HH:MM" in Algiers (UTC+1 all year) */
export function algiersClock(date: Date) {
  return new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Algiers' }).format(date);
}

/** a preview moment from "?heure=06:30", taken as Algiers time today; otherwise now */
export function momentFor(heure?: string | null) {
  const now = new Date();
  const m = heure?.match(/^(\d{1,2})[:h](\d{2})$/);
  if (!m) return now;
  const h = Math.min(23, Number(m[1]));
  const min = Math.min(59, Number(m[2]));
  const d = new Date(now);
  d.setUTCHours(h - 1, min, 0, 0); // Algiers is UTC+1
  return d;
}
