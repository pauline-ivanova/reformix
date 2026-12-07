import { GEO_PAGE_CONTENT_BARCELONA } from './geo-content-barcelona';
import { GEO_PAGE_CONTENT_BARCELONA_TECNICOS } from './geo-content-barcelona-tecnicos';
import { GEO_PAGE_CONTENT_BARCELONA_COMERCIALES } from './geo-content-barcelona-comerciales';
import { GEO_PAGE_CONTENT_BARBERA } from './geo-content-barbera';
import { GEO_PAGE_CONTENT_MONTCADA } from './geo-content-montcada';
import { GEO_PAGE_CONTENT_SABADELL } from './geo-content-sabadell';
import { GEO_PAGE_CONTENT_SABADELL_TECNICOS } from './geo-content-sabadell-tecnicos';
import { GEO_PAGE_CONTENT_SABADELL_COMERCIALES } from './geo-content-sabadell-comerciales';
import { GEO_PAGE_CONTENT_TERRASSA } from './geo-content-terrassa';
import { GEO_PAGE_CONTENT_BADALONA } from './geo-content-badalona';
import { GEO_PAGE_CONTENT_CERDANYOLA } from './geo-content-cerdanyola';
import { GEO_PAGE_CONTENT_SANT_CUGAT } from './geo-content-sant-cugat';
import type { GeoPageContent } from './types';

/**
 * Unique copy for geo-service landings (phase E + G5 Wave 1–3).
 * Missing city×service → page uses MVP skeleton only.
 * City packs: barcelona*.ts · sabadell*.ts · montcada.ts · barbera.ts · terrassa.ts · badalona.ts · cerdanyola.ts · sant-cugat.ts
 */
export const GEO_PAGE_CONTENT: GeoPageContent[] = [
  ...GEO_PAGE_CONTENT_BARCELONA,
  ...GEO_PAGE_CONTENT_BARCELONA_TECNICOS,
  ...GEO_PAGE_CONTENT_BARCELONA_COMERCIALES,
  ...GEO_PAGE_CONTENT_SABADELL,
  ...GEO_PAGE_CONTENT_SABADELL_TECNICOS,
  ...GEO_PAGE_CONTENT_SABADELL_COMERCIALES,
  ...GEO_PAGE_CONTENT_MONTCADA,
  ...GEO_PAGE_CONTENT_BARBERA,
  ...GEO_PAGE_CONTENT_TERRASSA,
  ...GEO_PAGE_CONTENT_BADALONA,
  ...GEO_PAGE_CONTENT_CERDANYOLA,
  ...GEO_PAGE_CONTENT_SANT_CUGAT,
];

export function getGeoPageContent(
  citySlug: string,
  serviceSlug: string,
): GeoPageContent | undefined {
  return GEO_PAGE_CONTENT.find(
    (c) => c.citySlug === citySlug && c.serviceSlug === serviceSlug,
  );
}
