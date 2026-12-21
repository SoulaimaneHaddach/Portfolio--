import { Briefcase, Cpu, GraduationCap, type LucideIcon } from 'lucide-react';
import { site } from './site';

const { education } = site;

export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  type: string;
  description: string;
  stack: string[];
  icon: LucideIcon;
}

export const experiences: ExperienceItem[] = [
  {
    title: 'Software Engineering Student',
    company: `${education.school} · ${education.network}`,
    period: 'Current',
    type: 'Education',
    description:
      'Peer-to-peer, project-based software engineering program with no lectures or teachers: students learn by building projects and reviewing each other\'s code, starting with C, Unix, and algorithms.',
    stack: ['C', 'Unix', 'Algorithms', 'Git', 'Peer Review'],
    icon: GraduationCap,
  },
  {
    title: 'Full-Stack Developer & Project Coordinator',
    company: 'HealthMap',
    period: '2024 – 2025',
    type: 'Team Collaboration',
    description:
      'Collaborated with a development team for 7 months to design and build a large-scale application. Contributed across frontend, backend, and database development while supporting project coordination and team workflows.',
    stack: ['React', 'Node.js', 'Express', 'MySQL', 'Git', 'GitHub'],
    icon: Briefcase,
  },
  {
    title: 'Freelance IT Support Technician',
    company: 'Self-Employed',
    period: '2020 – Present',
    type: 'Freelance',
    description:
      'Provided hardware maintenance, system troubleshooting, operating system installation, performance optimization, networking setup, and technical support for home and business clients.',
    stack: ['Windows', 'Linux', 'Networking', 'Hardware', 'System Administration', 'Troubleshooting'],
    icon: Cpu,
  },
];
