import type { LeafService, LeafServiceGroupId } from './types';

/**
 * Leaf services eligible for geo-service pages.
 * Aligned with Header children + CONTACT_SERVICE_GROUPS, excluding category hubs and `otro`.
 */
export const LEAF_SERVICES: LeafService[] = [
  {
    slug: 'montaje-muebles-cocinas',
    label: 'Montaje de muebles y cocinas',
    groupId: 'montaje',
  },
  {
    slug: 'reformas-integrales-pisos',
    label: 'Reformas integrales de pisos',
    groupId: 'integrales',
  },
  {
    slug: 'rehabilitacion-casas',
    label: 'Rehabilitación de casas',
    groupId: 'integrales',
  },
  {
    slug: 'interiorismo-colaboracion',
    label: 'Interiorismo en colaboración',
    groupId: 'integrales',
  },
  {
    slug: 'reformas-cocinas',
    label: 'Reformas de cocinas',
    groupId: 'estancia',
  },
  {
    slug: 'reformas-banos',
    label: 'Reformas de baños',
    groupId: 'estancia',
  },
  {
    slug: 'reformas-salones',
    label: 'Reformas de salones',
    groupId: 'estancia',
  },
  {
    slug: 'reformas-habitaciones',
    label: 'Reformas de habitaciones',
    groupId: 'estancia',
  },
  {
    slug: 'reformas-terrazas-balcones',
    label: 'Reformas de terrazas y balcones',
    groupId: 'estancia',
  },
  {
    slug: 'reformas-recibidores',
    label: 'Reformas de recibidores',
    groupId: 'estancia',
  },
  {
    slug: 'alicatado',
    label: 'Alicatado y solados',
    groupId: 'tecnicos',
  },
  {
    slug: 'pladur',
    label: 'Pladur y falsos techos',
    groupId: 'tecnicos',
  },
  {
    slug: 'ventanas',
    label: 'Ventanas y aluminio',
    groupId: 'tecnicos',
  },
  {
    slug: 'pintura-interior',
    label: 'Pintura interior',
    groupId: 'tecnicos',
  },
  {
    slug: 'instalacion-papel-pintado',
    label: 'Instalación de papel pintado',
    groupId: 'tecnicos',
  },
  {
    slug: 'aislamiento-termico-acustico',
    label: 'Aislamiento térmico y acústico',
    groupId: 'tecnicos',
  },
  {
    slug: 'fontaneria',
    label: 'Fontanería',
    groupId: 'tecnicos',
  },
  {
    slug: 'electricidad',
    label: 'Electricidad',
    groupId: 'tecnicos',
  },
  {
    slug: 'calefaccion-climatizacion',
    label: 'Calefacción y climatización',
    groupId: 'tecnicos',
  },
  {
    slug: 'carpinteria',
    label: 'Carpintería',
    groupId: 'tecnicos',
  },
  {
    slug: 'albanileria',
    label: 'Albañilería',
    groupId: 'tecnicos',
  },
  {
    slug: 'impermeabilizaciones',
    label: 'Impermeabilizaciones',
    groupId: 'tecnicos',
  },
  {
    slug: 'reformas-oficinas',
    label: 'Reformas de oficinas',
    groupId: 'comerciales',
  },
  {
    slug: 'locales-comerciales-retail',
    label: 'Locales comerciales y retail',
    groupId: 'comerciales',
  },
  {
    slug: 'restaurantes-bares',
    label: 'Restaurantes y bares',
    groupId: 'comerciales',
  },
  {
    slug: 'clinicas-centros-sanitarios',
    label: 'Clínicas y centros sanitarios',
    groupId: 'comerciales',
  },
  {
    slug: 'gimnasios-centros-deportivos',
    label: 'Gimnasios y centros deportivos',
    groupId: 'comerciales',
  },
  {
    slug: 'hoteles-alojamientos',
    label: 'Hoteles y alojamientos',
    groupId: 'comerciales',
  },
];

/** Category hubs — never geo-service landings. */
export const CATEGORY_HUB_SLUGS = [
  'reformas-integrales',
  'reformas-por-estancia',
  'servicios-tecnicos',
  'reformas-comerciales',
] as const;

const BY_SLUG = new Map(LEAF_SERVICES.map((s) => [s.slug, s]));

/**
 * Hub catalog H3 groups — aligned with Header.
 * `montaje` stays a registry/contact groupId, but on hubs it folds into
 * `tecnicos` (same as Header submenu), so it is not a standalone H3.
 */
export const LEAF_SERVICE_GROUP_ORDER: LeafServiceGroupId[] = [
  'integrales',
  'estancia',
  'tecnicos',
  'comerciales',
];

/** Where hub UI shows a leaf whose registry groupId is not a catalog H3. */
export function hubCatalogGroupId(
  groupId: LeafServiceGroupId,
): LeafServiceGroupId {
  return groupId === 'montaje' ? 'tecnicos' : groupId;
}

export const LEAF_SERVICE_GROUP_LABELS: Record<LeafServiceGroupId, string> = {
  integrales: 'Reformas integrales',
  estancia: 'Reformas por estancia',
  tecnicos: 'Servicios técnicos',
  montaje: 'Montaje',
  comerciales: 'Reformas comerciales',
};

export function getLeafServiceBySlug(slug: string): LeafService | undefined {
  return BY_SLUG.get(slug);
}

export function getLeafServiceSlugs(): string[] {
  return LEAF_SERVICES.map((s) => s.slug);
}

export function isLeafServiceSlug(slug: string): boolean {
  return BY_SLUG.has(slug);
}

export function servicePillarPath(slug: string): string {
  return `/${slug}`;
}

export function geoServicePath(citySlug: string, serviceSlug: string): string {
  return `/zonas/${citySlug}/${serviceSlug}`;
}
