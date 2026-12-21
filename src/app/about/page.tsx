import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Download, GraduationCap, MapPin } from 'lucide-react';
import ContactCTA from '@/components/ContactCTA';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import { site } from '@/data/site';
import { pageMetadata } from '@/lib/metadata';

const { education } = site;

export const metadata: Metadata = pageMetadata({ title: 'About', description: site.description, path: '/about' });

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <section className="px-4 pb-8 pt-32 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[auto,1fr]">
          <div className="relative mx-auto h-40 w-40 overflow-hidden rounded-lg border border-slate-200 motion-safe:animate-enter-scale dark:border-slate-700 md:mx-0 md:h-48 md:w-48">
            <Image src={site.avatar.src} alt={site.avatar.alt} fill priority sizes="192px" className="object-cover" />
          </div>

          <div className="text-center motion-safe:animate-enter-up md:text-left">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">About me</p>
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-slate-900 dark:text-white md:text-5xl">
              {site.name}
            </h1>
            <p className="mb-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              {site.role} building modern web and mobile applications with React, Node.js, Express, and MySQL,
              backed by {site.stats.yearsExperience}+ years of hands-on IT experience. Currently studying software
              engineering at {education.school} ({education.network}).
            </p>

            <ul className="mb-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-300 md:justify-start">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {site.location}
              </li>
              <li className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                {education.shortName} · {education.network}
              </li>
            </ul>

            <div className="flex flex-wrap justify-center gap-3 md:justify-start">
              <a href={site.cvPath} download className="btn-primary">
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV
              </a>
              <Link href="/projects" className="btn-secondary group">
                See my projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Experience />
      <Skills />
      <ContactCTA />
    </main>
  );
}
