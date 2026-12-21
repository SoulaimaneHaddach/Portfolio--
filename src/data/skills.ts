import { Bot, Code2, GitBranch, Globe, Server, Wrench, type LucideIcon } from 'lucide-react';

export interface SkillGroup {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    icon: Code2,
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'React Native',
      'Tailwind CSS',
      'UX Design',
      'Registration & Payment Systems',
    ],
  },
  {
    title: 'Backend',
    icon: Server,
    skills: ['Node.js', 'Express', 'Java', 'Spring Boot', 'PHP', 'REST APIs', 'MySQL', 'MongoDB'],
  },
  {
    title: 'CMS & Web Management',
    icon: Globe,
    skills: ['WordPress', 'Kirby CMS'],
  },
  {
    title: 'Tools & Workflow',
    icon: GitBranch,
    skills: [
      'Git',
      'GitHub',
      'VS Code',
      'Linux',
      'PowerShell',
      'Figma',
      'Microsoft Office',
      'Google Docs/Sheets',
    ],
  },
  {
    title: 'AI & Python',
    icon: Bot,
    skills: ['Python', 'AI Fundamentals'],
  },
  {
    title: 'IT Support & Systems',
    icon: Wrench,
    skills: [
      'PC Maintenance',
      'System Installation & Configuration',
      'Networking Basics',
      'Troubleshooting',
    ],
  },
];

/** Short list shown in the home page summary; the About page shows every group. */
export const coreSkills = [
  'TypeScript',
  'React',
  'Next.js',
  'React Native',
  'Tailwind CSS',
  'Node.js',
  'Express',
  'Spring Boot',
  'MySQL',
  'MongoDB',
  'Git',
  'Linux',
];
