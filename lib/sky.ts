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

// The site is black, so the sky is too: the top stays black at every hour and the
// colour of the moment (blue by day, orange at sunrise and sunset) rises from the horizon.
const NIGHT: Key = { e: -18, sky: ['#000000', '#010102', '#030406', '#07080c', '#0e1016'], bright: 0.3, sat: 0.6, warm: 0, lit: 1, stars: 1, clouds: 0.06, cloud: '#1c1d22' };
const NAUTICAL = (e: number): Key => ({ e, sky: ['#000000', '#010204', '#04070f', '#0b1222', '#172238'], bright: 0.34, sat: 0.65, warm: 0, lit: 1, stars: 0.8, clouds: 0.08, cloud: '#22252d' });
const MORNING_BLUE: Key = { e: 20, sky: ['#030a16', '#0f3a72', '#2a70c4', '#5ea2e6', '#b3d7f5'], bright: 0.97, sat: 1.04, warm: 0, lit: 0, stars: 0, clouds: 0.85, cloud: '#ffffff' };
const MIDDAY: Key = { e: 55, sky: ['#03101f', '#0d478f', '#2a80db', '#63b0f2', '#c2e2fa'], bright: 1.04, sat: 1.08, warm: 0, lit: 0, stars: 0, clouds: 0.9, cloud: '#ffffff' };

const MORNING: Key[] = [
  { ...NIGHT, e: -90 },
  NIGHT,
  NAUTICAL(-12),
  { e: -6, sky: ['#000000', '#020409', '#0a1226', '#1f2c4c', '#55596a'], bright: 0.42, sat: 0.75, warm: 0.04, lit: 0.95, stars: 0.45, clouds: 0.25, cloud: '#3a3d48' },
  { e: -2, sky: ['#000000', '#05070d', '#131a2c', '#544238', '#c98a4a'], bright: 0.52, sat: 0.85, warm: 0.12, lit: 0.85, stars: 0.15, clouds: 0.3, cloud: '#8a7262' },
  { e: 2, sky: ['#010102', '#0a0d16', '#1f2636', '#8f6044', '#f6b85e'], bright: 0.66, sat: 0.95, warm: 0.26, lit: 0.4, stars: 0.03, clouds: 0.35, cloud: '#d9b48e' },
  { e: 8, sky: ['#020306', '#0b1424', '#23395a', '#7c6a62', '#e9a768'], bright: 0.76, sat: 0.95, warm: 0.15, lit: 0.08, stars: 0, clouds: 0.5, cloud: '#b8a79c' },
  MORNING_BLUE,
  MIDDAY,
  { ...MIDDAY, e: 90 },
];

const EVENING: Key[] = [
  { ...NIGHT, e: -90 },
  NIGHT,
  NAUTICAL(-12),
  { e: -6, sky: ['#000000', '#030409', '#0c1024', '#252a38', '#5e3a36'], bright: 0.42, sat: 0.75, warm: 0.06, lit: 1, stars: 0.45, clouds: 0.25, cloud: '#3d3536' },
  { e: -2, sky: ['#000000', '#07070b', '#1d1418', '#6b2e26', '#cf5a33'], bright: 0.52, sat: 0.85, warm: 0.22, lit: 0.9, stars: 0.12, clouds: 0.3, cloud: '#9a5a4a' },
  { e: 2, sky: ['#010101', '#0e0909', '#341310', '#b2361e', '#ee5f2e'], bright: 0.64, sat: 0.95, warm: 0.38, lit: 0.45, stars: 0.02, clouds: 0.35, cloud: '#e08a70' },
  { e: 8, sky: ['#020305', '#0c1220', '#2a3550', '#8a5e4a', '#eb9a5e'], bright: 0.74, sat: 0.95, warm: 0.2, lit: 0.1, stars: 0, clouds: 0.5, cloud: '#b49482' },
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

/** where the sun is: elevation in degrees, hour angle in degrees (negative in the morning) */
export type SunState = { elevation: number; hourAngle: number };
export type SkyPhase = 'night' | 'dawn' | 'day' | 'dusk';

/** the ambiances a visitor can pick; 'auto' follows the real time in Algiers */
export type SkyMode = 'auto' | 'sunrise' | 'day' | 'sunset' | 'night';
export const MODE_SUN: Record<Exclude<SkyMode, 'auto'>, SunState> = {
  sunrise: { elevation: 2, hourAngle: -80 },
  day: { elevation: 52, hourAngle: 20 },
  sunset: { elevation: 1.5, hourAngle: 80 },
  night: { elevation: -32, hourAngle: 150 },
};

export function sunState(date: Date): SunState {
  const { elevation, hourAngle } = sunPosition(date);
  return { elevation, hourAngle };
}

/** CSS custom properties for a scene lit by the sun at this position */
export function skyFor({ elevation: e, hourAngle }: SunState) {
  const morning = hourAngle < 0;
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
  vars['--sun-rays'] = clamp((e - 12) / 20).toFixed(3);
  // on narrow screens a high sun drops a little, below the text under the wordmark
  vars['--sun-drop'] = `${Math.round(clamp((e - 20) / 30) * 170)}px`;

  // the sky is dark at the top in every mode, so text over it stays light;
  // the black wordmark keeps a pale edge, a little stronger at night
  const day = clamp((e + 1) / 2);
  vars['--hero-ink'] = '#f3f1ec';
  vars['--hero-ink-soft'] = '#cfcfcf';
  vars['--word-edge'] = `rgba(243,241,236,${(0.34 + 0.1 * (1 - day)).toFixed(3)})`;

  // street band under the house on phones: the street colour under the same light
  const street = hexToRgb('#47474a').map((v) => Math.round(v * mix(a.bright, b.bright, t)));
  vars['--band'] = `rgb(${street.join(',')})`;

  const phase: SkyPhase = e < -6 ? 'night' : e < 4 ? (morning ? 'dawn' : 'dusk') : 'day';
  return { vars, phase, elevation: e } as const;
}

/** the scene at a given moment, from the real sun over Algiers */
export function skyAt(date: Date) {
  return skyFor(sunState(date));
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
