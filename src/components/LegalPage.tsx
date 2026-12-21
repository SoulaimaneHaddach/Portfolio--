import type { ReactNode } from 'react';
import Link from 'next/link';
import Footer from './Footer';
import Navbar from './Navbar';

interface LegalPageProps {
  title: string;
  children: ReactNode;
}

export default function LegalPage({ title, children }: LegalPageProps) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen px-4 pb-20 pt-32 sm:px-6">
        <article className="card mx-auto max-w-3xl space-y-8 p-8">
          <header className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Legal</p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{title}</h1>
          </header>
          <div className="space-y-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{children}</div>
        </article>

        <div className="mx-auto mt-8 max-w-3xl">
          <Link
            href="/"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
          >
            ← Back to home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
