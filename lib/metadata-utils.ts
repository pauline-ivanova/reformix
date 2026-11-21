/**
 * Utility functions for generating SEO-optimized metadata for Reformix Barcelona
 */

import type { Metadata } from 'next';
import { getSiteUrl } from '@/lib/site-url';
import { resolveServiceShareImage } from '@/lib/zonas/pillar-heroes';

/**
 * Truncates text to a maximum length, ensuring it ends at a word boundary.
 * Length includes all spaces between words.
 */
export function truncateText(text: string, maxLength: number, suffix: string = '...'): string {
  if (!text || text.length <= maxLength) {
    return text;
  }

  const truncated = text.substring(0, maxLength - suffix.length);
  const lastSpace = truncated.lastIndexOf(' ');

  if (lastSpace > 0) {
    return truncated.substring(0, lastSpace) + suffix;
  }

  return truncated + suffix;
}

/**
 * SEO-optimized title truncation.
 * Recommended length: 45-55 characters (including spaces).
 * Truncates to 55 characters max, ensuring it ends at a word boundary.
 */
export function truncateTitle(title: string, maxLength: number = 55): string {
  return truncateText(title, maxLength);
}

/**
 * SEO-optimized description truncation.
 * Recommended length: up to 150 characters (including spaces).
 * Truncates to 150 characters max, ensuring it ends at a word boundary.
 */
export function truncateDescription(description: string, maxLength: number = 150): string {
  return truncateText(description, maxLength);
}

/**
 * Generates standard metadata fields including robots, keywords, publisher, Open Graph, and Twitter Card.
 * 
 * Note: Title should be 45-55 characters (including spaces), Description should be up to 150 characters (including spaces).
 * Use truncateTitle() and truncateDescription() helpers if needed.
 */
export interface PageGeoMeta {
  /** ISO region, e.g. ES-CT */
  region?: string;
  /** Human placename, e.g. "Sabadell, Vallès Occidental" */
  placename?: string;
  /** `lat;lng` — omit when city coords are unknown (do not inherit Barcelona) */
  position?: string;
  /** `lat, lng` ICBM — omit with position */
  icbm?: string;
}

export interface StandardMetadataOptions {
  description: string; // Recommended: up to 150 characters (including spaces)
  url: string;
  pagePath?: string;
  title?: string; // Optional title for Open Graph (if different from page title). Recommended: 45-55 characters (including spaces)
  image?: string; // Optional image URL for Open Graph (defaults to reformas-barcelona-salon-hero.webp)
  robots?: {
    index?: boolean;
    follow?: boolean;
    noarchive?: boolean;
    nosnippet?: boolean;
    noimageindex?: boolean;
  };
  keywords?: string[];
  language?: string;
  /** Override default Barcelona/Vallès geo meta (use on /zonas/** pages). */
  geo?: PageGeoMeta;
}

export function generateStandardMetadata(options: StandardMetadataOptions): Partial<Metadata> {
  const {
    description,
    url,
    pagePath = '/',
    title,
    image,
    robots = { index: true, follow: true },
    keywords = [],
    language = 'es-ES',
    geo,
  } = options;

  const keywordsString = keywords.length > 0 ? keywords.join(', ') : '';
  const baseUrl = getSiteUrl();

  // Explicit image → leaf pillar/geo hero from pagePath → brand default
  const resolvedImage =
    image || resolveServiceShareImage(pagePath) || '/images/reformas-barcelona-salon-hero.webp';
  const ogImageUrl = resolvedImage.startsWith('http')
    ? resolvedImage
    : `${baseUrl}${resolvedImage.startsWith('/') ? '' : '/'}${resolvedImage}`;

  // Build robots string
  const robotsParts: string[] = [];
  if (robots.index === false) {
    robotsParts.push('noindex');
  } else {
    robotsParts.push('index');
  }
  if (robots.follow === false) {
    robotsParts.push('nofollow');
  } else {
    robotsParts.push('follow');
  }
  if (robots.noarchive) robotsParts.push('noarchive');
  if (robots.nosnippet) robotsParts.push('nosnippet');
  if (robots.noimageindex) robotsParts.push('noimageindex');

  const geoRegion = geo?.region ?? 'ES-CT';
  const geoPlacename = geo?.placename ?? 'Barcelona, Vallès Occidental';
  const geoOther: Record<string, string> = {
    keywords: keywordsString,
    publisher: 'Reformix Barcelona',
    'geo.region': geoRegion,
    'geo.placename': geoPlacename,
  };
  // Lat/lng only when explicitly provided (homepage / BCN+SAB zonas).
  // Do not invent a site-wide Barcelona pin — Next merges layout `other` into
  // child pages, so a layout pin would leak onto every municipio hub.
  if (geo?.position) {
    geoOther['geo.position'] = geo.position;
    geoOther.ICBM = geo.icbm ?? geo.position.replace(';', ', ');
  }

  const metadata: Partial<Metadata> = {
    description,
    robots: robotsParts.join(', '),
    other: geoOther,
    alternates: {
      canonical: url,
      languages: {
        [language]: url,
        'x-default': url,
      },
    },
    // Open Graph metadata for social media sharing (Facebook, WhatsApp, Telegram, etc.)
    openGraph: {
      type: 'website',
      url: url,
      title: title || 'Reformix Barcelona | Empresa de Reformas en Barcelona y Vallès Occidental',
      description: description,
      siteName: 'Reformix Barcelona',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title || 'Reformix Barcelona - Empresa de Reformas',
        },
      ],
      locale: language,
    },
    // Twitter Card metadata
    twitter: {
      card: 'summary_large_image',
      title: title || 'Reformix Barcelona | Empresa de Reformas en Barcelona y Vallès Occidental',
      description: description,
      images: [ogImageUrl],
    },
  };

  return metadata;
}

