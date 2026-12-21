import Link from 'next/link';
import { Code2, Mail, MapPin, Phone } from 'lucide-react';
import { externalLinkProps, navItems, site, socialLinks } from '@/data/site';

const legalLinks = [
  { name: 'Privacy Policy', href: '/privacy' },
  { name: 'Terms of Service', href: '/terms' },
];

const linkClassName =
  'group inline-flex items-center gap-2 text-slate-600 transition-colors duration-200 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white';

const linkAccent = (
  <span
    aria-hidden="true"
    className="h-0.5 w-0 rounded-full bg-slate-700 transition-all duration-200 group-hover:w-4 dark:bg-slate-300"
  />
);

export default function Footer() {
  return (
    <footer className="bg-slate-100/80 text-slate-700 dark:bg-slate-950/85 dark:text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 py-12 md:grid-cols-3">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{site.name}</h2>
            <p className="leading-relaxed text-slate-600 dark:text-slate-400">
              Full-Stack Developer building modern web and mobile applications with a focus on performance,
              usability, and clean code.
            </p>
            <ul className="flex gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...externalLinkProps(href)}
                    aria-label={label}
                    className="block rounded-md border border-slate-300 bg-white p-3 text-slate-900 transition-colors duration-200 hover:border-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:border-slate-500 dark:hover:bg-slate-800"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <h2 className="mb-6 text-lg font-bold text-slate-900 dark:text-white">Quick Links</h2>
            <ul className="space-y-3">
              {navItems.map(({ name, href }) => (
                <li key={href}>
                  <Link href={href} className={linkClassName}>
                    {linkAccent}
                    {name}
                  </Link>
                </li>
              ))}
              {legalLinks.map(({ name, href }) => (
                <li key={href}>
                  <Link href={href} className={linkClassName}>
                    {linkAccent}
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-6 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
              <Mail className="h-5 w-5 text-slate-700 dark:text-slate-300" aria-hidden="true" />
              Contact Info
            </h2>
            <dl className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-slate-500" aria-hidden="true" />
                <div>
                  <dt className="mb-1 text-xs text-slate-500">Email</dt>
                  <dd>
                    <a
                      href={`mailto:${site.email}`}
                      className="break-all text-slate-800 transition-colors hover:text-slate-950 dark:text-slate-200 dark:hover:text-white"
                    >
                      {site.email}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-slate-500" aria-hidden="true" />
                <div>
                  <dt className="mb-1 text-xs text-slate-500">Phone / WhatsApp</dt>
                  <dd>
                    <a
                      href={site.phone.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-800 transition-colors hover:text-emerald-600 dark:text-slate-200 dark:hover:text-emerald-400"
                    >
                      {site.phone.display}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-slate-500" aria-hidden="true" />
                <div>
                  <dt className="mb-1 text-xs text-slate-500">Location</dt>
                  <dd className="text-slate-800 dark:text-slate-200">{site.location}</dd>
                </div>
              </div>
            </dl>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-300 py-6 text-sm text-slate-500 dark:border-slate-800 md:flex-row">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            <Code2 className="h-4 w-4" aria-hidden="true" />
            Built with Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
