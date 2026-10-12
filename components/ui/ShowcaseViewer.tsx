'use client';
// components/ui/ShowcaseViewer.tsx
// Higgsfield-inspired interactive 360°/cinematic property preview.
// Uses CSS perspective + JS pointer-drag to orbit the property image stack,
// combined with Ken Burns parallax for a cinematic "camera pan" effect —
// all from standard photos, no drone required.

import { useEffect, useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Expand, RotateCcw, Play, Pause } from 'lucide-react';

interface ShowcaseFrame {
  url: string;
  label?: string;
  alt?: string;
}

interface ShowcaseViewerProps {
  frames: ShowcaseFrame[];
  title?: string;
  className?: string;
  autoPlay?: boolean;
}

export function ShowcaseViewer({
  frames,
  title,
  className,
  autoPlay = true,
}: ShowcaseViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [rotationY, setRotationY] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const dragRotation = useRef(0);

  // Auto-advance frames
  useEffect(() => {
    if (!isPlaying || frames.length <= 1) return;
    intervalRef.current = setInterval(() => {
      setActiveIndex((i) => (i + 1) % frames.length);
    }, 3500);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isPlaying, frames.length]);

  // Pointer drag → rotate orbit angle
  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    setIsDragging(true);
    setStartX(e.clientX);
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsPlaying(false);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging) return;
      const delta = e.clientX - startX;
      dragRotation.current = delta;
      setRotationY(delta * 0.4);

      // Map drag position to frame index
      const frameStep = Math.floor(Math.abs(delta) / 40) % frames.length;
      const direction = delta > 0 ? 1 : -1;
      setActiveIndex((prev) => {
        const next = (prev + direction * frameStep + frames.length) % frames.length;
        return next;
      });
    },
    [isDragging, startX, frames.length]
  );

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
    setRotationY(0);
  }, []);

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      containerRef.current?.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
    setIsFullscreen(!isFullscreen);
  };

  const current = frames[activeIndex];
  const prev = frames[(activeIndex - 1 + frames.length) % frames.length];
  const next = frames[(activeIndex + 1) % frames.length];

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative overflow-hidden bg-zinc-950 select-none',
        isFullscreen ? 'fixed inset-0 z-50' : 'w-full aspect-video',
        className
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
    >
      {/* Ghost frames for depth illusion */}
      {frames.length > 1 && (
        <>
          <div
            className="absolute inset-0 opacity-10"
            style={{ transform: `translateX(-8%) scale(0.96)`, transition: 'transform 0.6s ease' }}
          >
            <Image src={prev.url} alt="" fill className="object-cover" priority={false} />
          </div>
          <div
            className="absolute inset-0 opacity-10"
            style={{ transform: `translateX(8%) scale(0.96)`, transition: 'transform 0.6s ease' }}
          >
            <Image src={next.url} alt="" fill className="object-cover" priority={false} />
          </div>
        </>
      )}

      {/* Main frame — Ken Burns cinematic animation */}
      <div
        className="absolute inset-0 transition-all duration-700 ease-in-out"
        style={{
          transform: isDragging
            ? `perspective(1200px) rotateY(${rotationY}deg) scale(1.04)`
            : 'perspective(1200px) rotateY(0deg) scale(1)',
          transition: isDragging ? 'none' : 'transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94)',
        }}
      >
        <Image
          key={current.url}
          src={current.url}
          alt={current.alt ?? title ?? 'Property view'}
          fill
          className={cn('object-cover', !isDragging && 'ken-burns')}
          priority
        />
      </div>

      {/* Cinematic vignette overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30 pointer-events-none" />

      {/* Top controls */}
      <div className="absolute top-4 right-4 flex gap-2 z-10">
        <button
          onClick={(e) => { e.stopPropagation(); setIsPlaying((p) => !p); }}
          className="p-2.5 rounded-full bg-black/60 border border-white/15 text-zinc-200 hover:text-white backdrop-blur-md transition-all hover:scale-105"
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); toggleFullscreen(); }}
          className="p-2.5 rounded-full bg-black/60 border border-white/15 text-zinc-200 hover:text-white backdrop-blur-md transition-all hover:scale-105"
        >
          <Expand className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Frame label */}
      {current.label && (
        <div className="absolute bottom-4 left-4 z-10">
          <span className="text-xs font-semibold text-white bg-black/70 px-4 py-2 rounded-full backdrop-blur-md border border-white/15 shadow-lg">
            {current.label}
          </span>
        </div>
      )}

      {/* Frame dots */}
      {frames.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
          {frames.map((_, i) => (
            <button
              key={i}
              onClick={(e) => { e.stopPropagation(); setActiveIndex(i); }}
              className={cn(
                'w-1.5 h-1.5 rounded-full transition-all',
                i === activeIndex ? 'bg-white w-4' : 'bg-zinc-600 hover:bg-zinc-400'
              )}
            />
          ))}
        </div>
      )}

      {/* Drag hint */}
      {frames.length > 1 && !isDragging && isPlaying && (
        <div className="absolute bottom-4 right-4 z-10 flex items-center gap-1.5 opacity-50">
          <RotateCcw className="w-3 h-3 text-zinc-400" />
          <span className="text-xs text-zinc-400">Glisser pour explorer</span>
        </div>
      )}
    </div>
  );
}
