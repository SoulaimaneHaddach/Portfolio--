import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';
import { site } from '@/data/site';

/** Closing call to action on pages without the full contact form. */
export default function ContactCTA() {
  return (
    <section aria-labelledby="contact-cta-title" className="px-4 pb-20 sm:px-6 lg:px-8">
      <div className="reveal mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-6 rounded-lg border border-slate-800 bg-slate-950 p-8 text-white dark:border-slate-700 dark:bg-slate-900 sm:p-10 md:flex-row md:items-center">
          <div>
            <h2 id="contact-cta-title" className="mb-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Have a project in mind?
            </h2>
            <p className="text-slate-300">Let&apos;s work together to bring your ideas to life.</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 font-semibold text-slate-950 transition-colors hover:bg-slate-200"
            >
              Get in touch
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-md border border-slate-600 px-5 py-3 font-semibold text-white transition-colors hover:border-slate-400 hover:bg-white/5"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
