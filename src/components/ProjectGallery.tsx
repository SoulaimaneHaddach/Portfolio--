'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import DemoVideo from './DemoVideo';
import type { Project, ProjectDemo } from '@/data/projects';

const DEMO_INDEX = -1;

interface ProjectGalleryProps {
  title: string;
  images: string[];
  imageLabel?: Project['imageLabel'];
  demo?: ProjectDemo;
}

export default function ProjectGallery({ title, images, imageLabel = 'screenshot', demo }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(demo ? DEMO_INDEX : 0);
  const itemCount = images.length + (demo ? 1 : 0);
  const thumbnailClass = (index: number) =>
    `relative block aspect-[3/2] w-full overflow-hidden rounded-md border-2 bg-slate-100 transition dark:bg-slate-900 ${
      index === activeIndex
        ? 'border-slate-900 dark:border-slate-100'
        : 'border-transparent opacity-60 hover:opacity-100'
    }`;

  return (
    <div className="space-y-3">
      <div className="relative aspect-[3/2] overflow-hidden rounded-lg border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
        {demo && <DemoVideo demo={demo} isActive={activeIndex === DEMO_INDEX} />}
        {images.map((src, index) => (
          <Image
            key={src}
            src={src}
            alt={`${title} ${imageLabel} ${index + 1} of ${images.length}`}
            aria-hidden={index !== activeIndex}
            fill
            priority={index === 0 && !demo}
            sizes="(min-width: 1024px) 1024px, 100vw"
            className={`object-contain transition-opacity duration-300 ${
              index === activeIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>

      {itemCount > 1 && (
        <ul
          className={`grid grid-cols-3 gap-3 ${itemCount > 4 ? 'sm:grid-cols-5' : 'sm:grid-cols-4'}`}
          aria-label={demo ? `Demo and ${imageLabel}s` : `Project ${imageLabel}s`}
        >
          {demo && (
            <li>
              <button
                type="button"
                onClick={() => setActiveIndex(DEMO_INDEX)}
                aria-label="Show animated demo"
                aria-pressed={activeIndex === DEMO_INDEX}
                className={thumbnailClass(DEMO_INDEX)}
              >
                <Image src={demo.poster} alt="" fill sizes="240px" className="object-cover" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="rounded-full bg-black/60 p-2 text-white">
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  </span>
                </span>
              </button>
            </li>
          )}
          {images.map((src, index) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${imageLabel} ${index + 1}`}
                aria-pressed={index === activeIndex}
                className={thumbnailClass(index)}
              >
                <Image src={src} alt="" fill sizes="240px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {imageLabel === 'preview' && (
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Previews drawn from the app&apos;s design, not screenshots.
        </p>
      )}
    </div>
  );
}
