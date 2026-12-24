'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, Github, Star } from 'lucide-react';
import { categoryLabels, type Project } from '@/data/projects';
import { prefersReducedMotion } from '@/lib/motion';

const AUTO_ADVANCE_MS = 4000;
const VISIBLE_TECH_COUNT = 4;

interface ProjectCardProps {
  project: Project;
  imageHeight?: string;
}

export default function ProjectCard({ project, imageHeight = 'h-48' }: ProjectCardProps) {
  const { images, imageLabel = 'screenshot', techStack } = project;
  const [imageIndex, setImageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const hasCarousel = images.length > 1;

  useEffect(() => {
    if (!hasCarousel || isPaused || prefersReducedMotion()) return;

    const interval = window.setInterval(
      () => setImageIndex((index) => (index + 1) % images.length),
      AUTO_ADVANCE_MS,
    );
    return () => window.clearInterval(interval);
  }, [hasCarousel, images.length, isPaused]);

  const showImage = (index: number) => setImageIndex((index + images.length) % images.length);
  const hiddenTechCount = techStack.length - VISIBLE_TECH_COUNT;
  const projectHref = `/projects/${project.slug}`;

  return (
    <article
      className="card group relative isolate flex h-full flex-col overflow-hidden transition duration-200 hover:-translate-y-1 hover:border-slate-300 dark:hover:border-slate-700"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className={`relative ${imageHeight} overflow-hidden bg-slate-100 dark:bg-slate-800`}>
        {images.map((src, index) => (
          <Image
            key={src}
            src={src}
            alt={`${project.title} ${imageLabel} ${index + 1} of ${images.length}`}
            aria-hidden={index !== imageIndex}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className={`object-cover transition-opacity duration-500 ${
              index === imageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        <span className="absolute left-3 top-3 rounded bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-700 dark:bg-slate-900/90 dark:text-slate-200">
          {categoryLabels[project.category]}
        </span>

        {project.featured && (
          <span className="absolute right-3 top-3 flex items-center gap-1 rounded bg-amber-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-amber-900">
            <Star className="h-3 w-3 fill-current" aria-hidden="true" />
            Featured
          </span>
        )}

        {hasCarousel && (
          <>
            <button
              type="button"
              onClick={() => showImage(imageIndex - 1)}
              className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-md border border-white/60 bg-black/30 p-1.5 text-white transition-colors hover:bg-black/50"
              aria-label={`Previous ${project.title} ${imageLabel}`}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => showImage(imageIndex + 1)}
              className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-md border border-white/60 bg-black/30 p-1.5 text-white transition-colors hover:bg-black/50"
              aria-label={`Next ${project.title} ${imageLabel}`}
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
              {images.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => showImage(index)}
                  aria-label={`Show ${imageLabel} ${index + 1}`}
                  aria-current={index === imageIndex}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === imageIndex ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-2 text-xl font-semibold text-slate-900 dark:text-white">
          <Link
            href={projectHref}
            className="transition-colors after:absolute after:inset-0 hover:text-slate-600 dark:hover:text-slate-300"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mb-4 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {project.description}
        </p>

        <ul className="mb-6 flex flex-wrap gap-2" aria-label="Technologies">
          {techStack.slice(0, VISIBLE_TECH_COUNT).map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
          {hiddenTechCount > 0 && (
            <li className="chip bg-white text-slate-500 dark:bg-slate-900 dark:text-slate-400">
              +{hiddenTechCount} more
            </li>
          )}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200 pt-4 text-sm font-semibold dark:border-slate-700">
          <Link
            href={projectHref}
            aria-label={`View ${project.title} project`}
            className="group/link relative z-10 flex items-center gap-1.5 text-slate-900 transition-colors hover:text-slate-600 dark:text-white dark:hover:text-slate-300"
          >
            View project
            <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5" aria-hidden="true" />
          </Link>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link relative z-10 flex items-center gap-1.5 text-slate-700 transition-colors hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
            >
              <ExternalLink className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5" aria-hidden="true" />
              Live demo
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 flex items-center gap-1.5 text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
