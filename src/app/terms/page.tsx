import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: `Terms for using ${site.name}'s portfolio website.`,
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <p>
        By accessing and using this portfolio website, you agree to use it lawfully and respectfully. The content of
        this website is provided for informational and professional purposes.
      </p>
      <p>
        The project descriptions, portfolio content, and written materials on this website represent the work and
        professional profile of {site.name}.
      </p>
      <p>
        External links and third-party services are provided for convenience and are subject to their respective
        terms, policies, and conditions.
      </p>
      <p>
        This website is a personal portfolio and is not intended for product sales, reservations, or other commercial
        services. Project inquiries, freelance opportunities, and collaboration requests should be submitted through
        the available contact methods.
      </p>
      <p>
        The content of this website and its legal pages may be updated from time to time to keep the information
        accurate and relevant.
      </p>
      <p>
        When using the contact form or other contact methods, please provide accurate information and communicate
        respectfully.
      </p>
    </LegalPage>
  );
}
