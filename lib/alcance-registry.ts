/**
 * Registry of post-lead alcance questionnaires.
 * Spec/status canon: docs/alcance-proyecto/PLAN.md
 */

import { DEFAULT_SITE_URL } from './site-url';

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
  entry('reformas-integrales-pisos', 'Reformas integrales de pisos', 'integrales', 'draft'),
  entry('rehabilitacion-casas', 'Rehabilitación de casas', 'integrales', 'draft'),
  entry('interiorismo-colaboracion', 'Interiorismo en colaboración', 'integrales', 'draft'),
  // Por estancia
  entry('reformas-cocinas', 'Reformas de cocinas', 'por-estancia', 'draft'),
  entry('reformas-banos', 'Reformas de baños', 'por-estancia', 'draft'),
  entry('reformas-salones', 'Reformas de salones', 'por-estancia', 'draft'),
  entry('reformas-habitaciones', 'Reformas de habitaciones', 'por-estancia', 'draft'),
  entry('reformas-terrazas-balcones', 'Reformas de terrazas y balcones', 'por-estancia', 'draft'),
  entry('reformas-recibidores', 'Reformas de recibidores', 'por-estancia', 'draft'),
  // Técnicos (montaje lives here, same as header)
  entry('alicatado', 'Alicatado y solados', 'tecnicos', 'draft'),
  entry('pladur', 'Pladur y falsos techos', 'tecnicos', 'draft'),
  entry('ventanas', 'Ventanas y aluminio', 'tecnicos', 'draft'),
  entry('pintura-interior', 'Pintura interior', 'tecnicos', 'draft'),
  entry('instalacion-papel-pintado', 'Instalación de papel pintado', 'tecnicos', 'draft'),
  entry('aislamiento-termico-acustico', 'Aislamiento térmico y acústico', 'tecnicos', 'draft'),
  entry('fontaneria', 'Fontanería', 'tecnicos', 'draft'),
  entry('electricidad', 'Electricidad', 'tecnicos', 'draft'),
  entry('calefaccion-climatizacion', 'Calefacción y climatización', 'tecnicos', 'draft'),
  entry('carpinteria', 'Carpintería', 'tecnicos', 'draft'),
  entry('albanileria', 'Albañilería', 'tecnicos', 'draft'),
  entry('impermeabilizaciones', 'Impermeabilizaciones', 'tecnicos', 'draft'),
  entry('montaje-muebles-cocinas', 'Montaje de muebles y cocinas', 'tecnicos', 'live'),
  // Comerciales
  entry('reformas-oficinas', 'Reformas de oficinas', 'comerciales', 'draft'),
  entry('locales-comerciales-retail', 'Locales comerciales y retail', 'comerciales', 'draft'),
  entry('restaurantes-bares', 'Restaurantes y bares', 'comerciales', 'draft'),
  entry('clinicas-centros-sanitarios', 'Clínicas y centros sanitarios', 'comerciales', 'draft'),
  entry('gimnasios-centros-deportivos', 'Gimnasios y centros deportivos', 'comerciales', 'draft'),
  entry('hoteles-alojamientos', 'Hoteles y alojamientos', 'comerciales', 'draft'),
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
