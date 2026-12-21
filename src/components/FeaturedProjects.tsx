import Link from 'next/link';
import { ArrowRight, Folder } from 'lucide-react';
import ProjectCard from './ProjectCard';
import SectionHeading from './SectionHeading';
import { projects } from '@/data/projects';

const featuredProjects = projects.filter((project) => project.featured);

/** Home page preview of the featured projects, linking to the full list. */
export default function FeaturedProjects() {
  return (
    <section id="projects" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="reveal">
          <SectionHeading
            eyebrow="Work"
            icon={Folder}
            title="Selected Projects"
            description="A few of the web, mobile, and systems projects I've built."
          />
        </div>

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <li key={project.slug} className="reveal">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>

        <div className="mt-12 text-center">
          <Link href="/projects" className="btn-secondary group">
            View all {projects.length} projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
