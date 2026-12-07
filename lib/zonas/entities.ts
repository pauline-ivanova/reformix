import { LOCAL_ENTITIES } from './entities-data';
import type {
  LocalEntity,
  LocalEntitySurface,
  LocalEntityType,
} from './types';

export { LOCAL_ENTITIES };

const ENTITY_TYPES: LocalEntityType[] = [
  'furniture-retail',
  'diy-hypermarket',
  'specialty-supplier',
  'showroom',
  'workshop',
  'municipal',
  'permits-rules',
  'housing-stock',
  'neighborhood',
  'logistics',
  'waste-reuse',
  'pro-ecosystem',
  'first-party',
];

export function isLocalEntityType(value: string): value is LocalEntityType {
  return (ENTITY_TYPES as string[]).includes(value);
}

/** Entities ready for editorial use (required fields present). */
export function isPublishableEntity(entity: LocalEntity): boolean {
  return Boolean(
    entity.id &&
      entity.name &&
      entity.type &&
      entity.relatedServices.length > 0 &&
      entity.relationship.trim() &&
      entity.source.trim() &&
      /^\d{4}-\d{2}-\d{2}$/.test(entity.verifiedAt),
  );
}

/** Buyer-facing card title (Spanish gloss when official name stays Catalan). */
export function entityDisplayName(entity: LocalEntity): string {
  return entity.displayName?.trim() || entity.name;
}

/** D5: omit surfaces → geo only (keeps hubs free of retail catalogs). */
export function entitySurfaces(entity: LocalEntity): LocalEntitySurface[] {
  return entity.surfaces?.length ? entity.surfaces : ['geo'];
}

export function entityAppearsOn(
  entity: LocalEntity,
  surface: LocalEntitySurface,
): boolean {
  return entitySurfaces(entity).includes(surface);
}

/**
 * Public blurb on a geo-service page: leaf angle if authored, else canonical.
 * Hub keeps using `entity.relationship`.
 */
export function entityRelationshipForService(
  entity: LocalEntity,
  serviceSlug: string,
): string {
  const angled = entity.relationshipByService?.[serviceSlug]?.trim();
  return angled || entity.relationship;
}

/** True when a geo leaf has an explicit angle (not just canonical fallback). */
export function hasEntityAngleForService(
  entity: LocalEntity,
  serviceSlug: string,
): boolean {
  return Boolean(entity.relationshipByService?.[serviceSlug]?.trim());
}

/**
 * Prefer type diversity (avoid 4× trámite).
 * Within permits-rules, if municipal is already picked, prefer noise/schedule over régimen.
 */
const ENTITY_TYPE_ORDER: LocalEntityType[] = [
  'municipal',
  'first-party',
  'housing-stock',
  'logistics',
  'waste-reuse',
  'permits-rules',
  'neighborhood',
  'showroom',
  'diy-hypermarket',
  'furniture-retail',
  'specialty-supplier',
  'workshop',
  'pro-ecosystem',
];

function diversifyEntities(
  candidates: LocalEntity[],
  limit: number,
): LocalEntity[] {
  const selected: LocalEntity[] = [];
  for (const type of ENTITY_TYPE_ORDER) {
    if (selected.length >= limit) break;
    const next = pickEntityOfType(candidates, type, selected);
    if (next) selected.push(next);
  }
  for (const entity of candidates) {
    if (selected.length >= limit) break;
    if (!selected.some((e) => e.id === entity.id)) selected.push(entity);
  }
  return selected;
}

/** All publishable hub entities for a city (no limit). */
export function getEntitiesForCity(citySlug: string): LocalEntity[] {
  return LOCAL_ENTITIES.filter(
    (e) =>
      e.citySlug === citySlug &&
      isPublishableEntity(e) &&
      entityAppearsOn(e, 'hub'),
  );
}

/**
 * Hub cues: prefer municipal + first-party (L3 proof) before logistics/waste.
 * Keeps type diversity; still skips retail catalogs (those stay geo-only).
 */
const HUB_ENTITY_TYPE_ORDER: LocalEntityType[] = [
  'municipal',
  'first-party',
  'housing-stock',
  'permits-rules',
  'logistics',
  'waste-reuse',
  'neighborhood',
  'diy-hypermarket',
  'furniture-retail',
  'specialty-supplier',
  'showroom',
  'workshop',
  'pro-ecosystem',
];

function diversifyEntitiesForHub(
  candidates: LocalEntity[],
  limit: number,
): LocalEntity[] {
  const selected: LocalEntity[] = [];
  for (const type of HUB_ENTITY_TYPE_ORDER) {
    if (selected.length >= limit) break;
    const next = pickEntityOfType(candidates, type, selected);
    if (next) selected.push(next);
  }
  for (const entity of candidates) {
    if (selected.length >= limit) break;
    if (!selected.some((e) => e.id === entity.id)) selected.push(entity);
  }
  return selected;
}

/** Hub page block: diverse types, capped (default 4). */
export function getHubEntitiesForCity(
  citySlug: string,
  limit = 4,
): LocalEntity[] {
  return diversifyEntitiesForHub(getEntitiesForCity(citySlug), limit);
}

function pickEntityOfType(
  pool: LocalEntity[],
  type: LocalEntityType,
  selected: LocalEntity[],
): LocalEntity | undefined {
  const ofType = pool.filter((e) => e.type === type);
  if (ofType.length === 0) return undefined;

  if (
    type === 'permits-rules' &&
    selected.some((e) => e.type === 'municipal')
  ) {
    const schedule = ofType.find(
      (e) =>
        /horario|ruido|noise/i.test(e.id) ||
        /horario|ruido/i.test(e.name),
    );
    if (schedule) return schedule;
  }

  return ofType[0];
}

/**
 * Montaje: buyer job = dónde compró + logística.
 * Prefer 2× furniture-retail, then logistics / waste (not 1 IKEA + 3 city facts).
 */
function diversifyEntitiesForMontaje(
  candidates: LocalEntity[],
  limit: number,
): LocalEntity[] {
  const selected: LocalEntity[] = [];
  const furniture = candidates.filter((e) => e.type === 'furniture-retail');
  for (const entity of furniture) {
    if (selected.length >= Math.min(2, limit)) break;
    selected.push(entity);
  }
  const restOrder: LocalEntityType[] = [
    'first-party',
    'logistics',
    'waste-reuse',
    'housing-stock',
    'municipal',
    'permits-rules',
    'diy-hypermarket',
    'neighborhood',
  ];
  for (const type of restOrder) {
    if (selected.length >= limit) break;
    const next = pickEntityOfType(
      candidates.filter((e) => !selected.some((s) => s.id === e.id)),
      type,
      selected,
    );
    if (next) selected.push(next);
  }
  for (const entity of candidates) {
    if (selected.length >= limit) break;
    if (!selected.some((e) => e.id === entity.id)) selected.push(entity);
  }
  return selected;
}

/** Comerciales: activity / permits / logistics before housing-style bank. */
const COMERCIALES_ENTITY_TYPE_ORDER: LocalEntityType[] = [
  'municipal',
  'permits-rules',
  'logistics',
  'waste-reuse',
  'diy-hypermarket',
  'specialty-supplier',
  'showroom',
  'first-party',
  'pro-ecosystem',
  'housing-stock',
  'neighborhood',
  'furniture-retail',
  'workshop',
];

const COMERCIALES_SLUGS = new Set([
  'reformas-oficinas',
  'locales-comerciales-retail',
  'restaurantes-bares',
  'clinicas-centros-sanitarios',
  'gimnasios-centros-deportivos',
  'hoteles-alojamientos',
]);

function diversifyEntitiesForComerciales(
  candidates: LocalEntity[],
  limit: number,
): LocalEntity[] {
  const selected: LocalEntity[] = [];
  for (const type of COMERCIALES_ENTITY_TYPE_ORDER) {
    if (selected.length >= limit) break;
    const next = pickEntityOfType(candidates, type, selected);
    if (next) selected.push(next);
  }
  for (const entity of candidates) {
    if (selected.length >= limit) break;
    if (!selected.some((e) => e.id === entity.id)) selected.push(entity);
  }
  return selected;
}

export function getEntitiesForCityService(
  citySlug: string,
  serviceSlug: string,
  limit = 4,
): LocalEntity[] {
  const candidates = LOCAL_ENTITIES.filter(
    (e) =>
      e.citySlug === citySlug &&
      isPublishableEntity(e) &&
      entityAppearsOn(e, 'geo') &&
      e.relatedServices.includes(serviceSlug),
  );
  if (serviceSlug === 'montaje-muebles-cocinas') {
    return diversifyEntitiesForMontaje(candidates, limit);
  }
  // Cocinas: buyer often bought modules at retail — surface IKEA/Leroy before
  // filling all 4 slots with municipal/housing/logistics/waste.
  if (serviceSlug === 'reformas-cocinas') {
    return diversifyEntitiesForMontaje(candidates, limit);
  }
  if (COMERCIALES_SLUGS.has(serviceSlug)) {
    return diversifyEntitiesForComerciales(candidates, limit);
  }
  return diversifyEntities(candidates, limit);
}
