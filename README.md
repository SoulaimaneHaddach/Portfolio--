# Portfolio Website

Personal portfolio website for Soulaimane Haddach, built with Next.js, React,
TypeScript, and Tailwind CSS. It presents selected projects, technical skills,
professional experience, and contact details in a responsive single-page site.

## Live Demo

[soulaimane-haddach.netlify.app](https://soulaimane-haddach.netlify.app)

## Features

- Responsive layout for desktop and mobile, with light and dark themes.
- Separate Home, Projects, About, and per-project pages, all statically generated.
- Project cards with screenshot carousels, and project pages with a gallery.
- Contact form with client-side validation, spam honeypot, and Formspree delivery.
- SEO basics: per-page metadata, generated Open Graph image, `robots.txt`,
  `sitemap.xml`, and JSON-LD structured data.
- Respects `prefers-reduced-motion` for all animations.
- Separate privacy and terms pages, plus a custom 404 page.

## Tech Stack

- **Framework:** Next.js 14 with the App Router
- **Language:** TypeScript
- **UI:** React, Tailwind CSS, Lucide React
- **Deployment:** Netlify

## Getting Started

### Prerequisites

- Node.js 18.17 or newer
- npm

### Installation

```bash
git clone https://github.com/SoulaimaneHaddach/Portfolio--.git
cd Portfolio--
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production build

```bash
npm run build
npm start
```

## Available Scripts

| Command             | Description                           |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Start the development server          |
| `npm run build`     | Create an optimized production build  |
| `npm start`         | Start the production server           |
| `npm run lint`      | Run ESLint                            |
| `npm run typecheck` | Type-check the project with TypeScript |

## Project Structure

```text
src/
├── app/              # Pages, layout, metadata routes (OG image, robots, sitemap)
├── components/       # Page sections and shared UI components
├── data/             # Site content: personal details, projects, skills, experience
├── hooks/            # Shared React hooks
└── lib/              # Small framework-agnostic helpers
public/               # Static files served from the site root
└── projects/         # Project screenshots (JPEG, 1280px wide)
```

## Editing Content

All content lives in `src/data/`, so most updates don't touch components:

- `site.ts` – name, contact details, social links, navigation, CV path, avatar,
  and the headline stats shown in the hero and on the About page.
- `projects.ts` – projects. Each entry gets its own page at
  `/projects/<slug>`; `featured: true` also shows it on the home page.
  `longDescription` and `highlights` fill the Overview and Key Features
  sections. Add screenshots to `public/projects/` and reference them as
  `/projects/<file>.jpg`. Keep images around 1280px wide.
- `skills.ts` – skill groups for the About page, plus the short `coreSkills`
  list on the home page.
- `experience.ts` – work history and education.

The contact form posts to the Formspree endpoint defined in
`src/components/Contact.tsx`.

## Pages

- `/` – Home: hero, featured projects, a short about section, and the contact form
- `/projects` – All projects, with category filters
- `/projects/<slug>` – One page per project, generated from `projects.ts`
- `/about` – Experience, education, skills, and the CV
- `/privacy` – Privacy policy
- `/terms` – Terms of service

## Deployment

The site is deployed on Netlify using the settings in `netlify.toml`.
