'use client';
// components/landing/SkyDirector.tsx — lights every sky scene on the page ([data-sky-scene]).
// In 'auto' it follows the real sun over Algiers minute by minute; when the visitor picks an
// ambiance, the sun glides there so the colours pass through the hours in between.
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useSkyStore } from '@/lib/store';
import { MODE_SUN, momentFor, skyFor, sunState, type SkyMode, type SunState } from '@/lib/sky';

const GLIDE_MS = 1600;

function targetFor(mode: SkyMode): SunState {
  if (mode !== 'auto') return MODE_SUN[mode];
  const heure = new URLSearchParams(window.location.search).get('heure');
  return sunState(momentFor(heure));
}

/** relight the scenes; during a glide only the ones on screen, the rest once it lands */
function paint(sun: SunState, onScreenOnly = false) {
  const { vars } = skyFor(sun);
  let scenes = Array.from(document.querySelectorAll<HTMLElement>('[data-sky-scene]'));
  if (onScreenOnly) {
    const h = window.innerHeight;
    scenes = scenes.filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.bottom > 0 && r.top < h;
    });
  }
  // only touch what changed, so unchanged scenes are not redrawn
  for (const el of scenes) {
    for (const k in vars) if (el.style.getPropertyValue(k) !== vars[k]) el.style.setProperty(k, vars[k]);
  }
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function SkyDirector() {
  const mode = useSkyStore((s) => s.mode);
  const pathname = usePathname();
  const current = useRef<SunState | null>(null);
  const frame = useRef(0);

  // glide to the chosen ambiance
  useEffect(() => {
    const to = targetFor(mode);
    const from = current.current ?? sunState(momentFor(new URLSearchParams(window.location.search).get('heure')));
    cancelAnimationFrame(frame.current);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || (from.elevation === to.elevation && from.hourAngle === to.hourAngle)) {
      current.current = to;
      paint(to);
      return;
    }
    const start = performance.now();
    const step = (now: number) => {
      const t = ease(Math.min(1, (now - start) / GLIDE_MS));
      const sun = {
        elevation: from.elevation + (to.elevation - from.elevation) * t,
        hourAngle: from.hourAngle + (to.hourAngle - from.hourAngle) * t,
      };
      current.current = sun;
      paint(sun, t < 1);
      if (t < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame.current);
  }, [mode]);

  // pages opened later start from the server's sky: bring them in line
  useEffect(() => {
    if (current.current) paint(current.current);
  }, [pathname]);

  // real time keeps moving
  useEffect(() => {
    if (mode !== 'auto') return;
    const timer = window.setInterval(() => {
      current.current = targetFor('auto');
      paint(current.current);
    }, 60_000);
    return () => window.clearInterval(timer);
  }, [mode]);

  return null;
}
