import type { Metadata } from 'next';
import AboutTeaser from '@/components/AboutTeaser';
import Contact from '@/components/Contact';
import FeaturedProjects from '@/components/FeaturedProjects';
import Hero from '@/components/Hero';
import { site, socialLinks } from '@/data/site';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

// Structured data so search engines can show a richer profile result.
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  address: { '@type': 'PostalAddress', addressCountry: 'MA' },
  affiliation: {
    '@type': 'EducationalOrganization',
    name: site.education.school,
    parentOrganization: { '@type': 'Organization', name: site.education.network },
  },
  sameAs: socialLinks.filter(({ href }) => href.startsWith('http')).map(({ href }) => href),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <main className="min-h-screen overflow-x-hidden">
        <Hero />
        <FeaturedProjects />
        <AboutTeaser />
        <Contact />
      </main>
    </>
  );
}
