import Link from 'next/link';
import { ArrowRight, Download, User } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { experiences } from '@/data/experience';
import { coreSkills } from '@/data/skills';
import { site } from '@/data/site';

/** Home page summary of the About page. */
export default function AboutTeaser() {
  return (
    <section id="about" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="reveal">
          <SectionHeading
            eyebrow="About"
            icon={User}
            title="A Quick Look"
            description="Where I'm learning, where I've worked, and what I work with."
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <div className="reveal lg:col-span-3">
            <article className="card h-full p-6 sm:p-8">
              <h3 className="mb-6 text-lg font-semibold text-slate-900 dark:text-white">Experience & Education</h3>
              <ol className="space-y-6 border-l border-slate-200 dark:border-slate-700">
                {experiences.map(({ title, company, period }) => (
                  <li key={title} className="relative pl-6">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-slate-50 bg-slate-500 dark:border-slate-950 dark:bg-slate-400"
                    />
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{period}</p>
                    <p className="mt-1 font-semibold text-slate-900 dark:text-white">{title}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{company}</p>
                  </li>
                ))}
              </ol>
            </article>
          </div>

          <div className="reveal lg:col-span-2">
            <article className="card flex h-full flex-col p-6 sm:p-8">
              <h3 className="mb-6 text-lg font-semibold text-slate-900 dark:text-white">Core Skills</h3>
              <ul className="mb-8 flex flex-wrap gap-2">
                {coreSkills.map((skill) => (
                  <li key={skill} className="chip">
                    {skill}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-3">
                <Link href="/about" className="btn-primary group">
                  More about me
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <a href={site.cvPath} download className="btn-secondary">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  CV
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
