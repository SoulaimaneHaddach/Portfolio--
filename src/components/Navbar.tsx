'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { navItems, site } from '@/data/site';

export default function Navbar() {
  const isHome = usePathname() === '/';
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>(navItems[0].id);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Highlight whichever section crosses the vertical middle of the viewport.
  useEffect(() => {
    if (!isHome) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -55% 0px' },
    );

    navItems.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);
  const isActive = (id: string) => isHome && activeSection === id;

  return (
    <nav
      aria-label="Main"
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-200 ${
        isScrolled || isOpen
          ? 'border-slate-200 bg-white/95 dark:border-slate-800 dark:bg-slate-950/95'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between transition-all duration-300 ${
            isScrolled ? 'py-4' : 'py-6'
          }`}
        >
          <a
            href="/#home"
            onClick={closeMenu}
            className="text-xl font-semibold tracking-tight text-slate-900 transition-colors hover:text-slate-600 dark:text-slate-100 dark:hover:text-white"
          >
            {site.name}
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navItems.map(({ name, id }) => (
              <a
                key={id}
                href={`/#${id}`}
                aria-current={isActive(id) ? 'location' : undefined}
                className={`relative font-medium transition-colors ${
                  isActive(id)
                    ? 'text-slate-900 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {name}
                {isActive(id) && (
                  <span className="absolute -bottom-1 left-0 h-px w-full bg-slate-900 dark:bg-slate-200" />
                )}
              </a>
            ))}
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              className="icon-button"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div id="mobile-menu" className="pb-4 md:hidden">
            <ul className="overflow-hidden rounded-lg border border-slate-200 bg-white py-2 dark:border-slate-800 dark:bg-slate-900">
              {navItems.map(({ name, id }) => (
                <li key={id}>
                  <a
                    href={`/#${id}`}
                    onClick={closeMenu}
                    aria-current={isActive(id) ? 'location' : undefined}
                    className={`block border-l-2 px-4 py-3 font-medium transition-colors ${
                      isActive(id)
                        ? 'border-slate-900 bg-slate-100 text-slate-900 dark:border-slate-100 dark:bg-slate-800 dark:text-white'
                        : 'border-transparent text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}
