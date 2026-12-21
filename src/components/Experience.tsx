import { Briefcase } from 'lucide-react';
import CounterAnimation from './CounterAnimation';
import SectionHeading from './SectionHeading';
import { experiences } from '@/data/experience';
import { site } from '@/data/site';

const stats = [
  { value: site.stats.yearsExperience, suffix: '+', label: 'Years of hands-on experience' },
  { value: site.stats.projectsCompleted, suffix: '+', label: 'Projects completed' },
  { value: site.stats.teamCollaborationMonths, suffix: '', label: 'Months in a development team' },
];

export default function Experience() {
  return (
    <section id="experience" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="reveal">
          <SectionHeading
            eyebrow="Experience"
            icon={Briefcase}
            title="Experience & Education"
            description="Professional background and learning journey."
          />
        </div>

        <dl className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
          {stats.map(({ value, suffix, label }) => (
            // A <div> may group each <dt>/<dd> pair inside a <dl>.
            <div key={label} className="reveal card flex flex-col-reverse p-6">
              <dt className="text-sm text-slate-600 dark:text-slate-300">{label}</dt>
              <dd className="mb-1 text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">
                <CounterAnimation end={value} suffix={suffix} />
              </dd>
            </div>
          ))}
        </dl>

        <ol className="space-y-6">
          {experiences.map(({ title, company, period, type, description, stack, icon: Icon }) => (
            <li key={title}>
              <div className="reveal">
                <div className="card relative overflow-hidden p-5 transition-colors hover:border-slate-300 dark:hover:border-slate-700 sm:p-6">
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-1 bg-slate-300 dark:bg-slate-700"
                  />

                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800">
                      <Icon className="h-6 w-6 text-slate-900 dark:text-slate-100" aria-hidden="true" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="mb-2 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h3 className="mb-1 text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
                          <p className="text-sm text-slate-600 dark:text-slate-300">{company}</p>
                        </div>
                        <div className="flex flex-shrink-0 flex-wrap gap-2 text-xs font-semibold">
                          <span className="rounded bg-slate-900 px-3 py-1.5 text-white dark:bg-slate-100 dark:text-slate-900">
                            {type}
                          </span>
                          <span className="rounded bg-slate-100 px-3 py-1.5 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                            {period}
                          </span>
                        </div>
                      </div>

                      <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{description}</p>

                      <ul className="flex flex-wrap gap-2" aria-label="Technologies and skills">
                        {stack.map((tech) => (
                          <li key={tech} className="chip">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
