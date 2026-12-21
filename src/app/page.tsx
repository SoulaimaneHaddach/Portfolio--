import type { Metadata } from 'next';
import BackToTop from '@/components/BackToTop';
import Contact from '@/components/Contact';
import Experience from '@/components/Experience';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Navbar from '@/components/Navbar';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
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
      <Navbar />
      <main className="min-h-screen overflow-x-hidden">
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
