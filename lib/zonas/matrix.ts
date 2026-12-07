import {
  CITIES,
  GEO_LANDING_CITY_SLUGS,
  GEO_SELECTIVE_LANDINGS,
} from './cities';
import { LEAF_SERVICES } from './leaf-services';
import type { GeoServiceStatus } from './types';

export type MatrixCell = {
  citySlug: string;
  serviceSlug: string;
  status: GeoServiceStatus;
};

const LANDING_CITIES = new Set<string>(GEO_LANDING_CITY_SLUGS);

const SELECTIVE_LANDING_KEYS = new Set(
  GEO_SELECTIVE_LANDINGS.map((c) => `${c.citySlug}::${c.serviceSlug}`),
);

function cellStatus(citySlug: string, serviceSlug: string): GeoServiceStatus {
  if (LANDING_CITIES.has(citySlug)) return 'landing';
  if (SELECTIVE_LANDING_KEYS.has(`${citySlug}::${serviceSlug}`)) return 'landing';
  return 'covered';
}

/**
 * Build city × leaf-service matrix.
 * Full-city landings: Barcelona + Sabadell.
 * Selective landings: GEO_SELECTIVE_LANDINGS (Montcada / Barberà Wave 1).
 * Everything else → `covered`.
 */
function buildMatrix(): MatrixCell[] {
  const cells: MatrixCell[] = [];
  for (const city of CITIES) {
    for (const service of LEAF_SERVICES) {
      cells.push({
        citySlug: city.slug,
        serviceSlug: service.slug,
        status: cellStatus(city.slug, service.slug),
      });
    }
  }
  return cells;
}

export const GEO_MATRIX: MatrixCell[] = buildMatrix();

const CELL_KEY = (city: string, service: string) => `${city}::${service}`;
const BY_KEY = new Map(
  GEO_MATRIX.map((c) => [CELL_KEY(c.citySlug, c.serviceSlug), c]),
);

export function getMatrixCell(
  citySlug: string,
  serviceSlug: string,
): MatrixCell | undefined {
  return BY_KEY.get(CELL_KEY(citySlug, serviceSlug));
}

export function getGeoStatus(
  citySlug: string,
  serviceSlug: string,
): GeoServiceStatus | undefined {
  return getMatrixCell(citySlug, serviceSlug)?.status;
}

export function getLandingsForCity(citySlug: string): MatrixCell[] {
  return GEO_MATRIX.filter(
    (c) => c.citySlug === citySlug && c.status === 'landing',
  );
}

export function getCoveredForCity(citySlug: string): MatrixCell[] {
  return GEO_MATRIX.filter(
    (c) => c.citySlug === citySlug && c.status === 'covered',
  );
}

export function getLandingsForService(serviceSlug: string): MatrixCell[] {
  return GEO_MATRIX.filter(
    (c) => c.serviceSlug === serviceSlug && c.status === 'landing',
  );
}

export function getAllLandingCells(): MatrixCell[] {
  return GEO_MATRIX.filter((c) => c.status === 'landing');
}
