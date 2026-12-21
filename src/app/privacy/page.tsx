import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${site.name}'s portfolio website handles personal information.`,
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This website is operated by {site.name}. I respect your privacy and only collect personal information that
        you voluntarily provide through the contact form or other direct communication methods.
      </p>
      <p>
        The information you provide may include your name, email address, message content, and any other details you
        choose to share. This information is used to respond to your inquiries, discuss potential projects, and
        communicate with prospective clients or collaborators.
      </p>
      <p>
        I do not sell or rent personal information. I do not use personal information for marketing purposes without
        your consent. Where applicable, third-party services such as Formspree may process information submitted
        through the contact form as part of the communication workflow.
      </p>
      <p>
        This website may use basic analytics and hosting or server logs for purposes such as monitoring website
        performance, detecting errors, and maintaining security. Such information is used for operational purposes and
        is not intentionally used to create marketing profiles.
      </p>
      <p>
        You may contact me to request access to, correction of, or deletion of personal information you have
        voluntarily provided, subject to applicable laws and any necessary legal or operational requirements.
      </p>
    </LegalPage>
  );
}
