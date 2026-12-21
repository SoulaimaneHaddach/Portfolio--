import { ArrowRight, Github } from 'lucide-react';
import { site } from '@/data/site';

export default function GithubCTA() {
  return (
    <div className="mt-16 text-center">
      <div className="inline-flex flex-col items-center gap-6 rounded-lg border border-slate-200 bg-slate-50 p-8 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-center gap-4">
          <div className="rounded-md bg-slate-900 p-3 dark:bg-slate-100">
            <Github className="h-6 w-6 text-white dark:text-slate-900" aria-hidden="true" />
          </div>
          <div className="text-left">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">More on GitHub</h2>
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
  );
}
