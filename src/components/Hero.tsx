import type { CSSProperties } from 'react';
import Image from 'next/image';
import { Download, MessageCircle, Rocket } from 'lucide-react';
import TypingEffect from './TypingEffect';
import { externalLinkProps, site, socialLinks } from '@/data/site';

// Output of the `whoami` prompt in the hero terminal.
const terminalLines = [
  'full-stack developer',
  `student @ ${site.education.shortName} · ${site.education.network.toLowerCase()}`,
  'react · next.js · node.js',
  'web & mobile apps',
  'it systems & support',
  'problem solver',
] as const;

const terminalTitle = `~/${site.name.split(' ')[0].toLowerCase()} — zsh`;

// Headline numbers shown in a row under the portrait.
const stats = [
  { value: `${site.stats.projectsCompleted}+`, label: 'Projects' },
  { value: `${site.stats.yearsExperience}+`, label: 'Years exp.' },
  { value: null, label: 'Self-taught' },
];

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center pb-16 pt-28 lg:pb-24">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-slate-100/80 to-transparent dark:from-slate-900/80"
      />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-20">
        <div className="mx-auto grid max-w-[1600px] items-center gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <p className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900/80 motion-safe:animate-enter-up dark:text-slate-200">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              just be happy...
            </p>

            <div className="space-y-4">
              <p
                className="text-2xl font-medium text-slate-600 motion-safe:animate-enter-up dark:text-slate-400 md:text-3xl"
                style={delay(80)}
              >
                Hi, I&apos;m
              </p>
              <h1
                className="text-5xl font-bold tracking-tight text-slate-900 motion-safe:animate-enter-up dark:text-white md:text-6xl lg:text-7xl"
                style={delay(160)}
              >
                {site.name}
              </h1>
              <p
                className="text-2xl font-medium text-slate-700 motion-safe:animate-enter-up dark:text-slate-300 md:text-3xl"
                style={delay(240)}
              >
                {site.role}
              </p>
            </div>

            <p
              className="text-lg leading-relaxed text-slate-600 motion-safe:animate-enter-up dark:text-slate-300 md:text-xl"
              style={delay(320)}
            >
              I build modern web and mobile applications with{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                React, Node.js, Express, and MySQL
              </strong>
              , backed by a strong background in{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                IT systems, troubleshooting, and problem-solving
              </strong>
              . Currently studying software engineering at{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                {site.education.shortName} ({site.education.network})
              </strong>
              .
            </p>

            <div className="flex flex-wrap gap-4 motion-safe:animate-enter-up" style={delay(400)}>
              <a href="#contact" className="btn-primary">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Let&apos;s Talk
              </a>
              <a href={site.cvPath} download className="btn-secondary group">
                <Download
                  className="h-5 w-5 transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
                Download CV
              </a>
            </div>

            <ul className="flex gap-4 pt-4 motion-safe:animate-fade-in" style={delay(480)}>
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...externalLinkProps(href)}
                    aria-label={label}
                    className="block rounded-md border border-slate-200 bg-white p-4 text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-400 hover:text-slate-950 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:text-white"
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Portrait in a terminal window: below the intro on phones, top right on large screens. */}
          <div
            className="flex justify-center motion-safe:animate-enter-scale lg:justify-end lg:self-start lg:pr-6 lg:pt-2 xl:pr-12"
            style={delay(100)}
          >
            <div className="flex flex-col items-center gap-6">
              <div className="group relative">
                {/* Faint neutral halo behind the window. */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-16 bg-[radial-gradient(closest-side,rgba(148,163,184,0.35),transparent)] dark:bg-[radial-gradient(closest-side,rgba(148,163,184,0.14),transparent)]"
                />

                <div className="relative w-64 overflow-hidden rounded-lg border border-slate-700 bg-slate-950 font-mono shadow-2xl shadow-slate-900/25 transition-transform duration-300 group-hover:-translate-y-1 dark:shadow-black/50 sm:w-72 xl:w-80">
                  {/* Title bar: the dots take their macOS colors on hover. */}
                  <div className="relative flex items-center gap-1.5 border-b border-slate-800 bg-slate-900 px-3 py-2.5">
                    <span className="h-3 w-3 rounded-full bg-slate-700 transition-colors duration-300 group-hover:bg-[#ff5f57]" />
                    <span className="h-3 w-3 rounded-full bg-slate-700 transition-colors duration-300 group-hover:bg-[#febc2e]" />
                    <span className="h-3 w-3 rounded-full bg-slate-700 transition-colors duration-300 group-hover:bg-[#28c840]" />
                    <span className="pointer-events-none absolute inset-x-0 text-center text-xs text-slate-400">
                      {terminalTitle}
                    </span>
                  </div>

                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={site.avatar.src}
                      alt={site.avatar.alt}
                      fill
                      priority
                      sizes="(min-width: 1280px) 320px, (min-width: 640px) 288px, 256px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    {/* Blends the bottom of the photo into the terminal. */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-950/80 to-transparent"
                    />
                  </div>

                  <div className="space-y-1 px-4 pb-4 pt-2 text-[13px] leading-5">
                    <p className="text-slate-400">
                      <span className="text-emerald-400">➜</span> <span className="text-sky-400">~</span> whoami
                    </p>
                    <p className="min-h-5 text-slate-100">
                      <TypingEffect texts={terminalLines} typeSpeed={60} pause={2200} />
                    </p>
                  </div>
                </div>
              </div>

              {/* Hidden on phones to keep the name near the top; the Experience section repeats these. */}
              <ul className="hidden divide-x divide-slate-200 rounded-lg border border-slate-200 bg-white/70 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/70 sm:flex">
                {stats.map(({ value, label }) => (
                  <li key={label} className="flex min-w-[6.5rem] flex-col items-center px-5 py-3">
                    <span className="flex h-7 items-center text-xl font-bold text-slate-900 dark:text-white">
                      {value ?? <Rocket className="h-5 w-5" aria-hidden="true" />}
                    </span>
                    <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                      {label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#projects"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-slate-600 motion-safe:animate-fade-in dark:hover:text-slate-200 lg:flex"
        style={delay(900)}
      >
        Explore my work
        <span className="flex h-10 w-6 justify-center rounded-full border-2 border-current p-2" aria-hidden="true">
          <span className="h-2 w-1 rounded-full bg-current" />
        </span>
      </a>
    </section>
  );
}
