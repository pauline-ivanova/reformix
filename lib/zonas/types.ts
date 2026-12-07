/** Shared types for local landings registry (`/zonas/**`). */

export type CityGroupId = 'barcelona-amb' | 'valles-occidental' | 'garraf';

export type City = {
  slug: string;
  name: string;
  /** Display group for ServiceAreas /zonas index. */
  groupId: CityGroupId;
  /** Comarca / informal zone label (editorial). */
  comarca: string;
};

export type CityGroup = {
  id: CityGroupId;
  title: string;
};

/** Cell status in city × leaf-service matrix. */
export type GeoServiceStatus = 'landing' | 'covered' | 'unavailable';

export type LeafServiceGroupId =
  | 'montaje'
  | 'integrales'
  | 'estancia'
  | 'tecnicos'
  | 'comerciales';

export type LeafService = {
  slug: string;
  label: string;
  groupId: LeafServiceGroupId;
};

/**
 * Local Entity taxonomy (PLAN §2 / notes).
 * 13 = first-party Reformix proof.
 */
export type LocalEntityType =
  | 'furniture-retail'
  | 'diy-hypermarket'
  | 'specialty-supplier'
  | 'showroom'
  | 'workshop'
  | 'municipal'
  | 'permits-rules'
  | 'housing-stock'
  | 'neighborhood'
  | 'logistics'
  | 'waste-reuse'
  | 'pro-ecosystem'
  | 'first-party';

/** Where an entity may appear after editorial selection (D5). */
export type LocalEntitySurface = 'hub' | 'geo';

export type LocalEntity = {
  id: string;
  name: string;
  /**
   * Buyer-facing card title when `name` keeps the official municipal wording
   * (often Catalan). UI should prefer this over `name`.
   */
  displayName?: string;
  type: LocalEntityType;
  /** City slug from registry; omit only for region-wide entities. */
  citySlug?: string;
  relatedServices: string[];
  /**
   * Canonical / hub-facing blurb (city-wide).
   * Geo-service pages should use `relationshipByService[leaf]` when present.
   */
  relationship: string;
  /**
   * Leaf-specific angle for geo landings (service slug → buyer blurb).
   * Required for every leaf where this entity is shown on a geo page with unique copy.
   */
  relationshipByService?: Record<string, string>;
  source: string;
  verifiedAt: string; // YYYY-MM-DD
  /**
   * Editorial surfaces (D5). Omit = geo only.
   * Hub pages never list pure retail catalogs — prefer municipal / rules / housing / logistics / first-party.
   */
  surfaces?: LocalEntitySurface[];
  /** Optional public URL of the entity (not a Reformix page). */
  url?: string;
  notes?: string;
};

/** Optional unique copy for a geo-service landing (phase E). */
export type GeoPageContent = {
  citySlug: string;
  serviceSlug: string;
  /** Overrides default document title when set (include brand suffix if desired). */
  metaTitle?: string;
  /** Overrides default meta description when set. */
  metaDescription?: string;
  intro: string[];
  /**
   * Core work pillars adapted from the service page (qué hacemos).
   * Prefer 3 balanced items; not a dump of the whole pillar.
   */
  workAreas?: Array<{ heading: string; body: string }>;
  /** Section intro under the workAreas H2; should name/bridge the cards below. */
  workAreasIntro?: string;
  /** Local execution nuances (service × city), typically 1–2. */
  sections?: Array<{ heading: string; body: string }>;
  /** Section intro under the sections H2; should bridge the cards below. */
  sectionsIntro?: string;
  /**
   * City coverage by official district hubs + selected barrios (no barrio URLs).
   * Barcelona: 10 districtes; ~5–6 barrios each (or all if fewer), official names.
   */
  districts?: {
    title?: string;
    intro?: string;
    items: Array<{
      /** Official districte name (hub). */
      name: string;
      /** Official barrio names under the hub (not all 73). */
      barrios?: string[];
      note: string;
    }>;
  };
  faq?: Array<{ question: string; answer: string }>;
};
