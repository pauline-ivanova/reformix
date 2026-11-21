import { GEO_PAGE_CONTENT_BARCELONA } from './geo-content-barcelona';
import { GEO_PAGE_CONTENT_BARCELONA_TECNICOS } from './geo-content-barcelona-tecnicos';
import { GEO_PAGE_CONTENT_BARCELONA_COMERCIALES } from './geo-content-barcelona-comerciales';
import { GEO_PAGE_CONTENT_SABADELL } from './geo-content-sabadell';
import { GEO_PAGE_CONTENT_SABADELL_TECNICOS } from './geo-content-sabadell-tecnicos';
import { GEO_PAGE_CONTENT_SABADELL_COMERCIALES } from './geo-content-sabadell-comerciales';
import type { GeoPageContent } from './types';

/**
 * Unique copy for geo-service landings (phase E).
 * Missing city×service → page uses MVP skeleton only.
 * City packs: barcelona*.ts · sabadell*.ts
 */
export const GEO_PAGE_CONTENT: GeoPageContent[] = [
  ...GEO_PAGE_CONTENT_BARCELONA,
  ...GEO_PAGE_CONTENT_BARCELONA_TECNICOS,
  ...GEO_PAGE_CONTENT_BARCELONA_COMERCIALES,
  ...GEO_PAGE_CONTENT_SABADELL,
  ...GEO_PAGE_CONTENT_SABADELL_TECNICOS,
  ...GEO_PAGE_CONTENT_SABADELL_COMERCIALES,
];

export function getGeoPageContent(
  citySlug: string,
  serviceSlug: string,
): GeoPageContent | undefined {
  return GEO_PAGE_CONTENT.find(
    (c) => c.citySlug === citySlug && c.serviceSlug === serviceSlug,
  );
}
