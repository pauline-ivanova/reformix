/**
 * Registry of post-lead alcance questionnaires.
 * Spec/status canon: docs/alcance-proyecto/PLAN.md
 */

import { DEFAULT_SITE_URL } from './site-url.ts';

/** Same buckets as the site header menu. */
export type AlcanceGroupId =
  | 'integrales'
  | 'por-estancia'
  | 'tecnicos'
  | 'comerciales';

export type AlcanceRegistryEntry = {
  slug: string;
  label: string;
  group: AlcanceGroupId;
  /** Relative path under the site, with leading slash. */
  path: string;
  /** Absolute canonical URL for email / WhatsApp CTAs. */
  url: string;
  /**
   * `live` — page + contact «siguiente paso» wired.
   * `spec` / `draft` — documented or coded but not offered from leads yet.
   */
  status: 'spec' | 'draft' | 'live';
};

export type AlcanceHubSection = {
  id: AlcanceGroupId;
  title: string;
  items: readonly AlcanceRegistryEntry[];
};

const GROUPS: { id: AlcanceGroupId; title: string }[] = [
  { id: 'integrales', title: 'Reformas Integrales' },
  { id: 'por-estancia', title: 'Reformas por Estancia' },
  { id: 'tecnicos', title: 'Servicios Técnicos' },
  { id: 'comerciales', title: 'Reformas Comerciales' },
];

function entry(
  slug: string,
  label: string,
  group: AlcanceGroupId,
  status: AlcanceRegistryEntry['status'],
): AlcanceRegistryEntry {
  const path = `/alcance-proyecto/${slug}`;
  return {
    slug,
    label,
    group,
    path,
    url: `${DEFAULT_SITE_URL}${path}`,
    status,
  };
}

const entries: AlcanceRegistryEntry[] = [
  // Integrales
  entry('reformas-integrales-pisos', 'Reformas integrales de pisos', 'integrales', 'live'),
  entry('rehabilitacion-casas', 'Rehabilitación de casas', 'integrales', 'live'),
  entry('interiorismo-colaboracion', 'Interiorismo en colaboración', 'integrales', 'live'),
  // Por estancia
  entry('reformas-cocinas', 'Reformas de cocinas', 'por-estancia', 'live'),
  entry('reformas-banos', 'Reformas de baños', 'por-estancia', 'live'),
  entry('reformas-salones', 'Reformas de salones', 'por-estancia', 'live'),
  entry('reformas-habitaciones', 'Reformas de habitaciones', 'por-estancia', 'live'),
  entry('reformas-terrazas-balcones', 'Reformas de terrazas y balcones', 'por-estancia', 'live'),
  entry('reformas-recibidores', 'Reformas de recibidores', 'por-estancia', 'live'),
  // Técnicos (montaje lives here, same as header)
  entry('alicatado', 'Alicatado y solados', 'tecnicos', 'live'),
  entry('pladur', 'Pladur y falsos techos', 'tecnicos', 'live'),
  entry('ventanas', 'Ventanas y aluminio', 'tecnicos', 'live'),
  entry('pintura-interior', 'Pintura interior', 'tecnicos', 'live'),
  entry('instalacion-papel-pintado', 'Instalación de papel pintado', 'tecnicos', 'live'),
  entry('aislamiento-termico-acustico', 'Aislamiento térmico y acústico', 'tecnicos', 'live'),
  entry('fontaneria', 'Fontanería', 'tecnicos', 'live'),
  entry('electricidad', 'Electricidad', 'tecnicos', 'live'),
  entry('calefaccion-climatizacion', 'Calefacción y climatización', 'tecnicos', 'live'),
  entry('carpinteria', 'Carpintería', 'tecnicos', 'live'),
  entry('albanileria', 'Albañilería', 'tecnicos', 'live'),
  entry('impermeabilizaciones', 'Impermeabilizaciones', 'tecnicos', 'live'),
  entry('montaje-muebles-cocinas', 'Montaje de muebles y cocinas', 'tecnicos', 'live'),
  // Comerciales
  entry('reformas-oficinas', 'Reformas de oficinas', 'comerciales', 'live'),
  entry('locales-comerciales-retail', 'Locales comerciales y retail', 'comerciales', 'live'),
  entry('restaurantes-bares', 'Restaurantes y bares', 'comerciales', 'live'),
  entry('clinicas-centros-sanitarios', 'Clínicas y centros sanitarios', 'comerciales', 'live'),
  entry('gimnasios-centros-deportivos', 'Gimnasios y centros deportivos', 'comerciales', 'live'),
  entry('hoteles-alojamientos', 'Hoteles y alojamientos', 'comerciales', 'live'),
];

const BY_SLUG: Record<string, AlcanceRegistryEntry> = Object.fromEntries(
  entries.map((e) => [e.slug, e]),
);

export function getAlcanceEntry(
  slug?: string | null,
): AlcanceRegistryEntry | null {
  if (!slug) return null;
  return BY_SLUG[slug] ?? null;
}

/** Questionnaire offered automatically from a contact lead. */
export function getLiveAlcanceEntry(
  slug?: string | null,
): AlcanceRegistryEntry | null {
  const entry = getAlcanceEntry(slug);
  return entry?.status === 'live' ? entry : null;
}

export function listAlcanceEntries(): readonly AlcanceRegistryEntry[] {
  return entries;
}

/**
 * Entries with a real page on the site (live + draft).
 * Hub index — not for contact CTA (use getLiveAlcanceEntry).
 */
export function listBrowsableAlcanceEntries(): readonly AlcanceRegistryEntry[] {
  return entries.filter((e) => e.status === 'live' || e.status === 'draft');
}

/** Hub sections in header order; empty groups omitted. */
export function listAlcanceHubSections(): AlcanceHubSection[] {
  const browsable = listBrowsableAlcanceEntries();
  return GROUPS.map((g) => ({
    id: g.id,
    title: g.title,
    items: browsable.filter((e) => e.group === g.id),
  })).filter((section) => section.items.length > 0);
}

/** Canonical montaje questionnaire URL (email / WA CTAs). */
export const ALCANCE_MONTAJE_URL = BY_SLUG['montaje-muebles-cocinas'].url;
