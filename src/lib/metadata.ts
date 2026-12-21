import type { Metadata } from 'next';
import { site } from '@/data/site';

const shareImage = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: `${site.name} – ${site.role}`,
};

/**
 * Metadata for a sub-page. Setting `openGraph` on a page replaces the one
 * inherited from the layout, so the shared preview image is added back here.
 */
interface PageMetadataInput {
  title: string;
  description: string;
  /** Path of the page, e.g. '/projects'. */
  path: string;
}

export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: site.name,
      title: `${title} | ${site.name}`,
      description,
      url: path,
      images: [shareImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${site.name}`,
      description,
      images: [shareImage],
    },
  };
}
