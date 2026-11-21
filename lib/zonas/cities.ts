import type { City, CityGroup, CityGroupId } from './types';

export const CITY_GROUPS: CityGroup[] = [
  {
    id: 'barcelona-amb',
    title: 'Barcelona y Área Metropolitana',
  },
  {
    id: 'valles-occidental',
    title: 'Vallès Occidental',
  },
];

/**
 * Canonical service-area municipalities (Áreas de Servicio).
 * Display order matches homepage / ServiceAreas within each group.
 */
export const CITIES: City[] = [
  // Barcelona y Área Metropolitana
  {
    slug: 'barcelona',
    name: 'Barcelona',
    groupId: 'barcelona-amb',
    comarca: 'Barcelonès',
  },
  {
    slug: 'hospitalet-de-llobregat',
    name: "L'Hospitalet de Llobregat",
    groupId: 'barcelona-amb',
    comarca: 'Barcelonès',
  },
  {
    slug: 'badalona',
    name: 'Badalona',
    groupId: 'barcelona-amb',
    comarca: 'Barcelonès',
  },
  {
    slug: 'santa-coloma-de-gramenet',
    name: 'Santa Coloma de Gramenet',
    groupId: 'barcelona-amb',
    comarca: 'Barcelonès',
  },
  {
    slug: 'cornella-de-llobregat',
    name: 'Cornellà de Llobregat',
    groupId: 'barcelona-amb',
    comarca: 'Baix Llobregat',
  },
  {
    slug: 'esplugues-de-llobregat',
    name: 'Esplugues de Llobregat',
    groupId: 'barcelona-amb',
    comarca: 'Baix Llobregat',
  },
  {
    slug: 'sant-just-desvern',
    name: 'Sant Just Desvern',
    groupId: 'barcelona-amb',
    comarca: 'Baix Llobregat',
  },
  {
    slug: 'sant-joan-despi',
    name: 'Sant Joan Despí',
    groupId: 'barcelona-amb',
    comarca: 'Baix Llobregat',
  },
  {
    slug: 'sant-boi-de-llobregat',
    name: 'Sant Boi de Llobregat',
    groupId: 'barcelona-amb',
    comarca: 'Baix Llobregat',
  },
  {
    slug: 'el-prat-de-llobregat',
    name: 'El Prat de Llobregat',
    groupId: 'barcelona-amb',
    comarca: 'Baix Llobregat',
  },
  {
    slug: 'viladecans',
    name: 'Viladecans',
    groupId: 'barcelona-amb',
    comarca: 'Baix Llobregat',
  },
  {
    slug: 'castelldefels',
    name: 'Castelldefels',
    groupId: 'barcelona-amb',
    comarca: 'Baix Llobregat',
  },
  {
    slug: 'gava',
    name: 'Gavà',
    groupId: 'barcelona-amb',
    comarca: 'Baix Llobregat',
  },
  {
    slug: 'sant-adria-de-besos',
    name: 'Sant Adrià de Besòs',
    groupId: 'barcelona-amb',
    comarca: 'Barcelonès',
  },
  {
    slug: 'montcada-i-reixac',
    name: 'Montcada i Reixac',
    groupId: 'barcelona-amb',
    comarca: 'Vallès Occidental',
  },
  // Vallès Occidental
  {
    slug: 'sabadell',
    name: 'Sabadell',
    groupId: 'valles-occidental',
    comarca: 'Vallès Occidental',
  },
  {
    slug: 'terrassa',
    name: 'Terrassa',
    groupId: 'valles-occidental',
    comarca: 'Vallès Occidental',
  },
  {
    slug: 'sant-cugat-del-valles',
    name: 'Sant Cugat del Vallès',
    groupId: 'valles-occidental',
    comarca: 'Vallès Occidental',
  },
  {
    slug: 'cerdanyola-del-valles',
    name: 'Cerdanyola del Vallès',
    groupId: 'valles-occidental',
    comarca: 'Vallès Occidental',
  },
  {
    slug: 'ripollet',
    name: 'Ripollet',
    groupId: 'valles-occidental',
    comarca: 'Vallès Occidental',
  },
  {
    slug: 'barbera-del-valles',
    name: 'Barberà del Vallès',
    groupId: 'valles-occidental',
    comarca: 'Vallès Occidental',
  },
  {
    slug: 'sant-quirze-del-valles',
    name: 'Sant Quirze del Vallès',
    groupId: 'valles-occidental',
    comarca: 'Vallès Occidental',
  },
  {
    slug: 'badia-del-valles',
    name: 'Badia del Vallès',
    groupId: 'valles-occidental',
    comarca: 'Vallès Occidental',
  },
  {
    slug: 'castellar-del-valles',
    name: 'Castellar del Vallès',
    groupId: 'valles-occidental',
    comarca: 'Vallès Occidental',
  },
  {
    slug: 'sentmenat',
    name: 'Sentmenat',
    groupId: 'valles-occidental',
    comarca: 'Vallès Occidental',
  },
  {
    slug: 'santa-perpetua-de-mogoda',
    name: 'Santa Perpètua de Mogoda',
    groupId: 'valles-occidental',
    comarca: 'Vallès Occidental',
  },
  {
    slug: 'polinya',
    name: 'Polinyà',
    groupId: 'valles-occidental',
    comarca: 'Vallès Occidental',
  },
  {
    slug: 'palau-solita-i-plegamans',
    name: 'Palau-solità i Plegamans',
    groupId: 'valles-occidental',
    comarca: 'Vallès Occidental',
  },
  {
    slug: 'rellinars',
    name: 'Rellinars',
    groupId: 'valles-occidental',
    comarca: 'Vallès Occidental',
  },
  {
    slug: 'ullastrell',
    name: 'Ullastrell',
    groupId: 'valles-occidental',
    comarca: 'Vallès Occidental',
  },
  {
    slug: 'matadepera',
    name: 'Matadepera',
    groupId: 'valles-occidental',
    comarca: 'Vallès Occidental',
  },
  {
    slug: 'gallifa',
    name: 'Gallifa',
    groupId: 'valles-occidental',
    comarca: 'Vallès Occidental',
  },
];

const BY_SLUG = new Map(CITIES.map((c) => [c.slug, c]));
const BY_NAME = new Map(CITIES.map((c) => [c.name, c]));

/** Cities with full geo-service landings in phase 1. */
export const GEO_LANDING_CITY_SLUGS = ['barcelona', 'sabadell'] as const;

export function getCityBySlug(slug: string): City | undefined {
  return BY_SLUG.get(slug);
}

export function getCityByName(name: string): City | undefined {
  return BY_NAME.get(name);
}

export function getCitySlugs(): string[] {
  return CITIES.map((c) => c.slug);
}

export function getCitiesByGroup(groupId: CityGroupId): City[] {
  return CITIES.filter((c) => c.groupId === groupId);
}

export function cityHubPath(slug: string): string {
  return `/zonas/${slug}`;
}

/** Display names sorted for alcance `<datalist>` (locale es). */
export function getMunicipioSuggestionNames(): string[] {
  return [...CITIES]
    .map((c) => c.name)
    .sort((a, b) => a.localeCompare(b, 'es'));
}
