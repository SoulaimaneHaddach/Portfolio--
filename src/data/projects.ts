export type ProjectCategory = 'fullstack' | 'frontend' | 'ai' | 'desktop' | 'systems';

export interface ProjectDemo {
  video: string;
  poster: string;
  description: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription?: string;
  highlights?: string[];
  demo?: ProjectDemo;
  images: string[];
  imageLabel?: 'screenshot' | 'preview';
  techStack: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  download?: { url: string; note: string };
  category: ProjectCategory;
  featured: boolean;
}

export const categoryLabels: Record<ProjectCategory, string> = {
  fullstack: 'Full-Stack',
  frontend: 'Frontend',
  ai: 'AI & ML',
  desktop: 'Desktop',
  systems: 'Systems',
};

export const projects: Project[] = [
  {
    slug: 'doctor-finder',
    title: 'Doctor Finder',
    description:
      'A healthcare platform that helps patients find doctors by location and specialty, explore doctor profiles, and book appointments easily.',
    longDescription:
      'DoctorFinder helps patients find a doctor near them, on a map or in a list, filter by specialty, and book an appointment from their phone. I built it with a teammate in three parts: a React Native mobile app for patients and doctors, a Next.js admin panel, and a Spring Boot + MySQL backend. Doctors get new bookings in real time through WebSockets and push notifications, and the app works in English, French, and Arabic.',
    highlights: [
      "Patients find doctors on a map or in a list, filter by specialty, and book from a doctor's profile",
      'Doctors accept or reject bookings and manage their profile and working hours',
      'New bookings arrive in real time over WebSockets and as push notifications',
      'Admin panel to manage doctors (including CSV import and verification), users, specialties, and appointments',
      'Available in English, French, and Arabic',
    ],
    images: [
      '/projects/doctor-finder-1.jpg',
      '/projects/doctor-finder-2.jpg',
      '/projects/doctor-finder-3.jpg',
    ],
    techStack: ['React Native', 'Next.js', 'Spring Boot', 'MySQL', 'Expo', 'TypeScript', 'Java', 'WebSockets'],
    liveUrl: null,
    githubUrl: 'https://github.com/SoulaimaneHaddach/DoctorFinder_project',
    category: 'fullstack',
    featured: true,
  },
  {
    slug: 'weather-dashboard',
    title: 'Weather Dashboard',
    description: 'A responsive weather app with real-time forecasts and a clean, modern UI.',
    longDescription:
      'The Weather Dashboard is a responsive web application that provides real-time weather data and a detailed 5-day forecast for any city worldwide. Built with React, TypeScript, Tailwind CSS, and Webpack, it offers a clean interface, smooth performance, and accurate data powered by the OpenWeatherMap API.',
    highlights: [
      'Real-time weather for any city worldwide',
      'Detailed 5-day forecast',
      'Live data from the OpenWeatherMap API',
      'Responsive interface built with React, TypeScript, and Tailwind CSS',
    ],
    images: [
      '/projects/weather-dashboard-1.jpg',
      '/projects/weather-dashboard-2.jpg',
      '/projects/weather-dashboard-3.jpg',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Webpack', 'OpenWeatherMap API'],
    liveUrl: 'https://weather-oha.netlify.app/',
    githubUrl: 'https://github.com/SoulaimaneHaddach/Weather-dashboard',
    category: 'frontend',
    featured: false,
  },
  {
    slug: 'tic-tac-toe',
    title: 'Tic-Tac-Toe Game',
    description:
      'A real-time Tic-Tac-Toe game with AI opponents, ranked matches, and online multiplayer.',
    longDescription:
      'Play against an AI opponent on Easy, Medium, or Hard without creating an account. Signing in unlocks ranked play, a personal dashboard, and real-time multiplayer over WebSockets (STOMP and SockJS). The React frontend manages state with the Context API and is tested with Jest and React Testing Library; the Java backend is built with Maven and stores data in MySQL.',
    highlights: [
      'Play an AI opponent on Easy, Medium, or Hard, no account needed',
      'Ranked matches and a personal dashboard after signing in',
      'Real-time online multiplayer over WebSockets (STOMP and SockJS)',
      'State managed with the Context API, tested with Jest and React Testing Library',
      'Java backend built with Maven, with data stored in MySQL',
    ],
    images: [
      '/projects/tic-tac-toe-1.jpg',
      '/projects/tic-tac-toe-2.jpg',
      '/projects/tic-tac-toe-3.jpg',
    ],
    techStack: ['React', 'Tailwind CSS', 'Java', 'MySQL', 'WebSockets', 'Axios', 'Jest'],
    liveUrl: 'https://takigame.netlify.app',
    githubUrl: 'https://github.com/SoulaimaneHaddach/Tic-Tac-Toe-Game',
    category: 'fullstack',
    featured: false,
  },
  {
    slug: 'notchlet',
    title: 'notchlet',
    description:
      'A Dynamic Island for the MacBook notch, with music, a focus timer, a file shelf, and two little friends in the menu bar.',
    longDescription:
      'notchlet is a native macOS app that turns the MacBook notch into a small live space, inspired by the Dynamic Island on iPhone. Move the mouse over the notch and the island grows; move away and it shrinks back. It is built in Swift with no third-party libraries, using SwiftUI to draw and AppKit for the windows above the menu bar. It collects no data and runs in the macOS App Sandbox.',
    highlights: [
      'Shows and controls music from Spotify and Apple Music, with colors that follow the album cover',
      'Focus timer with a countdown next to the notch',
      'File shelf: drag files onto the notch, then out into another app',
      'Calendar page with the whole month and the events of each day',
      'Countdown before a meeting, with a Join button for Zoom, Google Meet, Teams, Webex, and FaceTime',
      'GitHub squares that show your activity and how many days in a row you were active',
      'List of the last 20 texts you copied',
      'Camera mirror, keep-awake button, and charging animation',
      'Two friends, each a cat or a robot, that walk, sleep, and play in the menu bar',
      'Follows the Reduce Motion accessibility setting',
    ],
    demo: {
      video: '/projects/notchlet-demo.mp4',
      poster: '/projects/notchlet-demo.jpg',
      description:
        'Animated demo of notchlet, not a screen recording: the island opens to show the song, the focus timer, copied texts, GitHub squares, the calendar, the mirror, and the file shelf, and two friends dance next to it',
    },
    images: [
      '/projects/notchlet-1.jpg',
      '/projects/notchlet-2.jpg',
      '/projects/notchlet-3.jpg',
      '/projects/notchlet-4.jpg',
    ],
    techStack: ['Swift', 'SwiftUI', 'AppKit', 'macOS'],
    liveUrl: null,
    githubUrl: 'https://github.com/SoulaimaneHaddach/islandOS_notch',
    download: {
      url: 'https://github.com/SoulaimaneHaddach/islandOS_notch/releases/latest',
      note: 'Free, for macOS 14 or later. macOS blocks it the first time: go to System Settings > Privacy & Security and click Open Anyway.',
    },
    category: 'desktop',
    featured: true,
  },
  {
    slug: 'clipboard-manager',
    title: 'Clipboard Manager',
    description:
      'A Windows clipboard manager that saves the text you copy, so you can search it, pin it, and use it again.',
    longDescription:
      'Clipboard Manager is a Windows desktop app that keeps a history of the text you copy. It checks the clipboard every half second, saves new text in a local SQLite database, and lists it in a dark interface where you can search, copy again, pin, or delete each item. It is one of my old projects, brought back to life with a better design, a cleaner structure, and more features. It is built with C# and WPF on .NET 10.',
    highlights: [
      'Saves the text you copy automatically and skips text that is already in the list',
      'Keeps the history in a local SQLite database, so it is still there after a restart',
      'Search that filters the list while you type',
      'Pin important items, which come first when the app opens',
      'Copy an old item back to the clipboard or delete it with one click',
      'Dark interface built with WPF',
    ],
    images: [
      '/projects/clipboard-manager-1.jpg',
      '/projects/clipboard-manager-2.jpg',
      '/projects/clipboard-manager-3.jpg',
    ],
    imageLabel: 'preview',
    techStack: ['C#', '.NET 10', 'WPF', 'SQLite'],
    liveUrl: null,
    githubUrl: 'https://github.com/SoulaimaneHaddach/Clipboard-Monitoring',
    category: 'desktop',
    featured: false,
  },
  {
    slug: 'nomi',
    title: 'Nomi',
    description: 'A full-stack digital menu platform for cafés and restaurants.',
    longDescription:
      'Nomi modernizes the dining experience by bringing digital menus to café and restaurant tables. Business owners manage products, categories, prices, descriptions, images, and translations from a private dashboard. Customers browse responsive menus through public links or QR codes, with support for multiple languages including Arabic (RTL). A dedicated administrator dashboard handles business activation, suspension, and menu view tracking, alongside secure authentication and account recovery.',
    highlights: [
      'Owners manage products, categories, prices, descriptions, images, and translations',
      'Customers open menus from a public link or QR code',
      'Multi-language menus, including Arabic (RTL)',
      'Admin dashboard for business activation, suspension, and menu view tracking',
      'Secure authentication and account recovery',
    ],
    images: ['/projects/nomi-1.jpg', '/projects/nomi-2.jpg', '/projects/nomi-3.jpg'],
    techStack: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express.js', 'Prisma', 'MySQL'],
    liveUrl: 'https://nomisoul.netlify.app/',
    githubUrl: 'https://github.com/SoulaimaneHaddach/Nomi',
    category: 'fullstack',
    featured: true,
  },
  {
    slug: 'mini-shell',
    title: 'Mini-Shell',
    description: 'A minimal Unix shell written in C.',
    longDescription:
      'A small Unix shell built in C to understand what happens behind the terminal when a command is executed.',
    highlights: [
      'Runs programs from $PATH (like ls, cat, and echo) with arguments',
      'Built-in commands: cd, pwd, and exit',
      'Expands environment variables such as $HOME, $USER, and $PATH',
      'Output redirection to a file with >',
      'Runs each command in its own process with fork(), execve(), and waitpid()',
      'Written in C from scratch and compiled with strict warnings (-Wall -Wextra -Werror)',
    ],
    images: ['/projects/mini-shell-1.jpg'],
    techStack: ['C', 'Unix'],
    liveUrl: null,
    githubUrl: 'https://github.com/SoulaimaneHaddach/Mini-Shell',
    category: 'systems',
    featured: true,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
