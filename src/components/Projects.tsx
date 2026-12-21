'use client';

import { useMemo, useState } from 'react';
import { ArrowRight, Folder, Github } from 'lucide-react';
import ProjectCard from './ProjectCard';
import ProjectDialog from './ProjectDialog';
import SectionHeading from './SectionHeading';
import { categoryLabels, projects, type Project, type ProjectCategory } from '@/data/projects';
import { site } from '@/data/site';

type Filter = 'all' | 'featured' | ProjectCategory;

// Only offer category filters that have at least one project.
const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'featured', label: 'Featured' },
  ...(Object.keys(categoryLabels) as ProjectCategory[])
    .filter((category) => projects.some((project) => project.category === category))
    .map((category) => ({ value: category, label: categoryLabels[category] })),
];

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const visibleProjects = useMemo(() => {
    if (filter === 'all') return projects;
    if (filter === 'featured') return projects.filter((project) => project.featured);
    return projects.filter((project) => project.category === filter);
  }, [filter]);

  return (
    <section id="projects" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          eyebrow="Work"
          icon={Folder}
          title="Selected Projects"
          description="A collection of web and mobile applications built with modern technologies."
        />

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
              <ProjectCard project={project} onOpenDetails={setSelectedProject} />
            </li>
          ))}
        </ul>

        <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />

        <div className="mt-16 text-center">
          <div className="inline-flex flex-col items-center gap-6 rounded-lg border border-slate-200 bg-slate-50 p-8 dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center gap-4">
              <div className="rounded-md bg-slate-900 p-3 dark:bg-slate-100">
                <Github className="h-6 w-6 text-white dark:text-slate-900" aria-hidden="true" />
              </div>
              <div className="text-left">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">More on GitHub</h3>
                <p className="text-slate-600 dark:text-slate-400">Check out my other projects</p>
              </div>
            </div>

            <a href={site.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-primary group">
              <Github className="h-5 w-5" aria-hidden="true" />
              View GitHub Profile
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
