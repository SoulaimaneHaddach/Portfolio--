'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ProjectGalleryProps {
  title: string;
  images: string[];
}

/** Large screenshot with clickable thumbnails underneath. */
export default function ProjectGallery({ title, images }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="space-y-3">
      <div className="relative aspect-[3/2] overflow-hidden rounded-lg border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
        {images.map((src, index) => (
          <Image
            key={src}
            src={src}
            alt={`${title} screenshot ${index + 1} of ${images.length}`}
            aria-hidden={index !== activeIndex}
            fill
            priority={index === 0}
            sizes="(min-width: 1024px) 1024px, 100vw"
            className={`object-contain transition-opacity duration-300 ${
              index === activeIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>

      {images.length > 1 && (
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4" aria-label="Screenshots">
          {images.map((src, index) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show screenshot ${index + 1}`}
                aria-pressed={index === activeIndex}
                className={`relative block aspect-[3/2] w-full overflow-hidden rounded-md border-2 bg-slate-100 transition dark:bg-slate-900 ${
                  index === activeIndex
                    ? 'border-slate-900 dark:border-slate-100'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <Image src={src} alt="" fill sizes="240px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
