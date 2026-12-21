'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { ExternalLink, Github, X } from 'lucide-react';
import { categoryLabels, type Project } from '@/data/projects';

interface ProjectDialogProps {
  project: Project | null;
  onClose: () => void;
}

/**
 * Project details in a native modal <dialog>, which provides focus trapping,
 * Escape-to-close, and inert page content without extra code.
 */
export default function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      // A click whose target is the <dialog> itself landed on the backdrop.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      aria-labelledby="project-dialog-title"
      className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-lg border border-slate-200 bg-white text-slate-900 shadow-xl backdrop:bg-slate-950/60 backdrop:backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {project && (
        <div>
          <div className="relative aspect-[16/9] bg-slate-100 dark:bg-slate-800">
            <Image
              src={project.images[0]}
              alt={`${project.title} screenshot`}
              fill
              sizes="(min-width: 672px) 672px, 100vw"
              className="object-cover"
            />
            <button
              type="button"
              onClick={onClose}
              className="absolute right-3 top-3 rounded-md bg-white/90 p-2 text-slate-700 shadow-sm transition-colors hover:bg-white hover:text-slate-950 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:bg-slate-900"
              aria-label="Close project details"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-5 p-6 sm:p-8">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                {categoryLabels[project.category]}
              </p>
              <h3 id="project-dialog-title" className="text-2xl font-bold text-slate-900 dark:text-white">
                {project.title}
              </h3>
            </div>

            <p className="leading-7 text-slate-600 dark:text-slate-300">
              {project.longDescription ?? project.description}
            </p>

            <ul className="flex flex-wrap gap-2" aria-label="Technologies">
              {project.techStack.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>

            {(project.liveUrl || project.githubUrl) && (
              <div className="flex flex-wrap gap-3 pt-2">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Live demo
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                    <Github className="h-4 w-4" aria-hidden="true" />
                    Source code
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
