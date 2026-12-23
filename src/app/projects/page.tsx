import type { Metadata } from 'next';
import { Folder } from 'lucide-react';
import ContactCTA from '@/components/ContactCTA';
import GithubCTA from '@/components/GithubCTA';
import ProjectGrid from '@/components/ProjectGrid';
import SectionHeading from '@/components/SectionHeading';
import { pageMetadata } from '@/lib/metadata';

const description = 'Web, mobile, desktop, AI, and systems projects, from full-stack platforms to a Unix shell written in C.';

export const metadata: Metadata = pageMetadata({ title: 'Projects', description, path: '/projects' });

export default function ProjectsPage() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <section className="px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1400px]">
          <SectionHeading as="h1" eyebrow="Work" icon={Folder} title="Projects" description={description} />
          <ProjectGrid />
          <GithubCTA />
        </div>
      </section>
      <ContactCTA />
    </main>
  );
}
