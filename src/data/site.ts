import { Github, Instagram, Linkedin, Mail, type LucideIcon } from 'lucide-react';

/**
 * Single source of truth for personal details shown across the site.
 * Update contact info, links, and headline numbers here only.
 */
export const site = {
  name: 'Haddach Soulaimane',
  role: 'Full-Stack Developer',
  url: 'https://soulaimane-haddach.netlify.app',
  description:
    'Full-Stack Developer and 1337 (42 Network) student building web and mobile apps with React, Node.js, Express, and MySQL, backed by 5+ years of IT support experience.',
  email: 'soulaimanok@gmail.com',
  githubUrl: 'https://github.com/SoulaimaneHaddach',
  phone: {
    display: '+212 773 171 275',
    whatsappUrl: 'https://wa.me/212773171275',
  },
  location: 'Morocco',
  education: {
    school: '1337 Coding School',
    shortName: '1337',
    network: '42 Network',
  },
  cvPath: '/Haddach_Soulaimane_CV.pdf',
  avatar: {
    src: '/avatar.jpg',
    alt: 'Portrait of Haddach Soulaimane',
  },
  stats: {
    yearsExperience: 5,
    projectsCompleted: 25,
    teamCollaborationMonths: 7,
  },
} as const;

export interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: site.githubUrl, icon: Github },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/soulaiman-haddash-06a15b387/',
    icon: Linkedin,
  },
  { label: 'Email', href: `mailto:${site.email}`, icon: Mail },
  { label: 'Instagram', href: 'https://instagram.com/soulaimane_hdx', icon: Instagram },
];

/** Main navigation. Contact points at the form on the home page. */
export const navItems = [
  { name: 'Home', href: '/' },
  { name: 'Projects', href: '/projects' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/#contact' },
] as const;

/** Opens external links in a new tab; leaves mailto/tel links alone. */
export function externalLinkProps(href: string) {
  return href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}
