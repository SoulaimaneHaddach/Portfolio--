import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { site } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: 'monthly', priority: 1 },
    { url: `${site.url}/projects`, changeFrequency: 'monthly', priority: 0.9 },
    ...projects.map(({ slug }) => ({
      url: `${site.url}/projects/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    { url: `${site.url}/about`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${site.url}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${site.url}/terms`, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
