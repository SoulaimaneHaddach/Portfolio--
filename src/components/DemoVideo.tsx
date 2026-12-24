'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { ProjectDemo } from '@/data/projects';
import { prefersReducedMotion } from '@/lib/motion';

interface DemoVideoProps {
  demo: ProjectDemo;
  isActive: boolean;
}

export default function DemoVideo({ demo, isActive }: DemoVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => setIsPlaying(!prefersReducedMotion()), []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!isPlaying || !isActive) {
      video.pause();
      return;
    }

    video.muted = true;
    video.play().catch((error: DOMException) => {
      if (error.name === 'NotAllowedError') setIsPlaying(false);
    });
  }, [isPlaying, isActive]);

  return (
    <div
      aria-hidden={!isActive}
      className={`absolute inset-0 z-10 transition-opacity duration-300 ${
        isActive ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <video
        ref={videoRef}
        src={demo.video}
        poster={demo.poster}
        aria-label={demo.description}
        muted
        loop
        playsInline
        preload="metadata"
        className="h-full w-full object-contain"
      />

      {isActive && (
        <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3">
          <span className="rounded bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase text-slate-700 sm:tracking-[0.12em] dark:bg-slate-900/90 dark:text-slate-200">
            Animated demo, not a screen recording
          </span>
          <button
            type="button"
            onClick={() => setIsPlaying((playing) => !playing)}
            aria-label={isPlaying ? 'Pause demo' : 'Play demo'}
            className="rounded-md border border-white/60 bg-black/50 p-1.5 text-white transition-colors hover:bg-black/70"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      )}
    </div>
  );
}
