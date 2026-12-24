import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, Download, ExternalLink, Github, Star } from 'lucide-react';
import ContactCTA from '@/components/ContactCTA';
import ProjectGallery from '@/components/ProjectGallery';
import { categoryLabels, getProject, projects } from '@/data/projects';
import { pageMetadata } from '@/lib/metadata';

interface ProjectPageProps {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = getProject(params.slug);
  if (!project) return {};

  return pageMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${project.slug}`,
  });
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="min-h-screen overflow-x-hidden">
      <article className="px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1216px]">
          <Link
            href="/projects"
            className="group mb-10 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            All projects
          </Link>

          <div className="mb-16 grid items-center gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12">
            <header className="motion-safe:animate-enter-up">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="rounded bg-slate-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  {categoryLabels[project.category]}
                </span>
                {project.featured && (
                  <span className="flex items-center gap-1 rounded bg-amber-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-amber-900">
                    <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                    Featured
                  </span>
                )}
              </div>

              <h1 className="mb-4 text-4xl font-bold tracking-tight text-slate-900 dark:text-white md:text-5xl">
                {project.title}
              </h1>
              <p className="max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">{project.description}</p>

              {(project.liveUrl || project.download || project.githubUrl) && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      Live demo
                    </a>
                  )}
                  {project.download && (
                    <a href={project.download.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                      <Download className="h-4 w-4" aria-hidden="true" />
                      Download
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
              {project.download && (
                <p className="mt-4 max-w-lg text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {project.download.note}
                </p>
              )}
            </header>

            <div className="motion-safe:animate-enter-up" style={{ animationDelay: '120ms' }}>
              <ProjectGallery
                title={project.title}
                images={project.images}
                imageLabel={project.imageLabel}
                demo={project.demo}
              />
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-3">
            <div className="space-y-10 lg:col-span-2">
              {project.longDescription && (
                <section className="reveal">
                  <h2 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">Overview</h2>
                  <p className="leading-8 text-slate-600 dark:text-slate-300">{project.longDescription}</p>
                </section>
              )}

              {project.highlights && project.highlights.length > 0 && (
                <section className="reveal">
                  <h2 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">Key Features</h2>
                  <ul className="space-y-3">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3 text-slate-600 dark:text-slate-300">
                        <Check
                          className="mt-1 h-4 w-4 flex-shrink-0 text-slate-900 dark:text-white"
                          aria-hidden="true"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            <aside className="reveal">
              <div className="card p-6 lg:sticky lg:top-28">
                <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">Tech Stack</h2>
                <ul className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <li key={tech} className="chip">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          <nav
            aria-label="More projects"
            className="mt-20 grid gap-4 border-t border-slate-200 pt-10 dark:border-slate-800 sm:grid-cols-2"
          >
            <Link
              href={`/projects/${previous.slug}`}
              className="card group p-5 transition-colors hover:border-slate-400 dark:hover:border-slate-600"
            >
              <span className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                Previous
              </span>
              <span className="font-semibold text-slate-900 dark:text-white">{previous.title}</span>
            </Link>
            <Link
              href={`/projects/${next.slug}`}
              className="card group p-5 text-right transition-colors hover:border-slate-400 dark:hover:border-slate-600"
            >
              <span className="mb-1 flex items-center justify-end gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Next
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
              <span className="font-semibold text-slate-900 dark:text-white">{next.title}</span>
            </Link>
          </nav>
        </div>
      </article>

      <ContactCTA />
    </main>
  );
}
