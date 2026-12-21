import type { LucideIcon } from 'lucide-react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  icon?: LucideIcon;
  /** Use 'h1' when the heading is the page title. */
  as?: 'h1' | 'h2';
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  icon: Icon,
  as: Heading = 'h2',
}: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <p className="mb-4 inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white/80 px-4 py-1.5 text-sm font-semibold text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200">
        {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
        {eyebrow}
      </p>
      <Heading className="mb-4 text-4xl font-bold tracking-tight text-slate-900 dark:text-white md:text-5xl">
        {title}
      </Heading>
      {description && <p className="text-lg text-slate-600 dark:text-slate-300">{description}</p>}
    </div>
  );
}
