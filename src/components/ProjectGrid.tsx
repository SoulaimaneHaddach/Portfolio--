'use client';

import { useMemo, useState } from 'react';
import ProjectCard from './ProjectCard';
import { categoryLabels, projects, type ProjectCategory } from '@/data/projects';

type Filter = 'all' | 'featured' | ProjectCategory;

// Only offer category filters that have at least one project.
const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'featured', label: 'Featured' },
  ...(Object.keys(categoryLabels) as ProjectCategory[])
    .filter((category) => projects.some((project) => project.category === category))
    .map((category) => ({ value: category, label: categoryLabels[category] })),
];

/** Every project, with category filters. */
export default function ProjectGrid() {
  const [filter, setFilter] = useState<Filter>('all');

  const visibleProjects = useMemo(() => {
    if (filter === 'all') return projects;
    if (filter === 'featured') return projects.filter((project) => project.featured);
    return projects.filter((project) => project.category === filter);
  }, [filter]);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-12 flex flex-wrap justify-center gap-3">
        {filters.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            onClick={() => setFilter(value)}
            aria-pressed={filter === value}
            className={`rounded-md px-4 py-2 text-sm font-medium transition-colors duration-200 ${
              filter === value
                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project, index) => (
          // Keyed by filter so the entrance animation replays when the filter changes.
          <li
            key={`${filter}-${project.slug}`}
            className="motion-safe:animate-enter-up"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </>
  );
}
