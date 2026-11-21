/**
 * Shared SEO / Open Graph metadata for alcance pages (hub + leaf).
 * Canon lengths: title 45–55, description ≤150 (see metadata-utils / alcance-seo-copy).
 */

import type { Metadata } from 'next';
import { generateStandardMetadata } from './metadata-utils';
import { getAlcanceEntry, type AlcanceRegistryEntry } from './alcance-registry';
import { DEFAULT_SITE_URL } from './site-url';
import {
  ALCANCE_OG_IMAGE,
  buildAlcanceHubDescription,
  buildAlcanceHubTitle,
  buildAlcanceLeafDescription,
  buildAlcanceLeafTitle,
} from './alcance-seo-copy';

export {
  ALCANCE_OG_IMAGE,
  buildAlcanceHubDescription,
  buildAlcanceHubTitle,
  buildAlcanceLeafDescription,
  buildAlcanceLeafTitle,
} from './alcance-seo-copy';

const NOINDEX = { index: false, follow: false } as const;

function absoluteUrl(path: string): string {
  return `${DEFAULT_SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

function leafKeywords(entry: AlcanceRegistryEntry): string[] {
  return [
    `cuestionario de obra ${entry.label.toLowerCase()}`,
    `presupuesto ${entry.label.toLowerCase()} Barcelona`,
    'cuestionario de obra Reformix',
  ];
}

function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  keywords: string[];
}): Metadata {
  const url = absoluteUrl(opts.path);
  return {
    title: opts.title,
    ...generateStandardMetadata({
      title: opts.title,
      description: opts.description,
      url,
      pagePath: opts.path,
      image: ALCANCE_OG_IMAGE,
      robots: NOINDEX,
      keywords: opts.keywords,
    }),
    robots: { index: false, follow: false, nocache: true },
  };
}

/** Metadata for `/alcance-proyecto/{slug}`. */
export function buildAlcanceLeafMetadata(slug: string): Metadata {
  const entry = getAlcanceEntry(slug);
  if (!entry) {
    throw new Error(`Unknown alcance slug for metadata: ${slug}`);
  }

  return pageMetadata({
    title: buildAlcanceLeafTitle(entry.label),
    description: buildAlcanceLeafDescription(entry.label),
    path: entry.path,
    keywords: leafKeywords(entry),
  });
}

/** Metadata for `/alcance-proyecto` hub. */
export function buildAlcanceHubMetadata(): Metadata {
  return pageMetadata({
    title: buildAlcanceHubTitle(),
    description: buildAlcanceHubDescription(),
    path: '/alcance-proyecto',
    keywords: [
      'cuestionario de obra',
      'cuestionarios Reformix',
      'presupuesto reforma Barcelona',
    ],
  });
}
