import { CITIES, getAllLandingCells } from '@/lib/zonas';
import { getSiteUrl } from '@/lib/site-url';
import {
  buildUrlsetXml,
  SITEMAP_XML_HEADERS,
  type SitemapUrlEntry,
} from '@/lib/sitemap-xml';

export async function GET() {
  const baseUrl = getSiteUrl();
  const now = new Date();

  const urls: SitemapUrlEntry[] = [
    {
      loc: `${baseUrl}/zonas`,
      lastmod: now,
      changefreq: 'weekly',
      priority: 0.7,
    },
    ...CITIES.map((city) => ({
      loc: `${baseUrl}/zonas/${city.slug}`,
      lastmod: now,
      changefreq: 'weekly' as const,
      priority: 0.75,
    })),
    ...getAllLandingCells().map((cell) => ({
      loc: `${baseUrl}/zonas/${cell.citySlug}/${cell.serviceSlug}`,
      lastmod: now,
      changefreq: 'weekly' as const,
      priority: 0.8,
    })),
  ];

  return new Response(buildUrlsetXml(urls), { headers: SITEMAP_XML_HEADERS });
}
