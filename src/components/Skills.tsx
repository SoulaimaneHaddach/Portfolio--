import { Layers } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { skillGroups } from '@/data/skills';

export default function Skills() {
  return (
    <section id="skills" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="reveal">
          <SectionHeading
            eyebrow="Skills"
            icon={Layers}
            title="Skills & Technologies"
            description="Tools and technologies I use to bring ideas to life."
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map(({ title, icon: Icon, skills }) => (
            <div key={title} className="reveal">
              <article className="card h-full p-6">
                <h3 className="mb-5 flex items-center gap-3 border-b border-slate-200 pb-4 text-lg font-semibold text-slate-900 dark:border-slate-700 dark:text-white">
                  <span className="rounded-md bg-slate-100 p-2.5 dark:bg-slate-800">
                    <Icon className="h-5 w-5 text-slate-700 dark:text-slate-200" aria-hidden="true" />
                  </span>
                  {title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
