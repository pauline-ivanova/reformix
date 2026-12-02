/**
 * Public-facing content QA for geo landings.
 * Catches editorial / internal voice that must not ship to customers.
 */

/** Phrases that belong in docs/notes, not on the live page. */
export const GEO_PUBLIC_BANNED_PATTERNS: RegExp[] = [
  /matices locales/i,
  /sin repetir/i,
  /no relleno gen[eé]rico/i,
  /first-party/i,
  /\bhub de\b/i,
  /contexto local/i,
  /plantilla gen[eé]rica/i,
  /ficha general/i,
  /relleno gen[eé]rico/i,
  /base de conocimientos/i,
  /** Editorial leftovers that point the reader “elsewhere” instead of selling. */
  /el detalle de .+ está en la p[aá]gina del servicio/i,
  /** Discussion / meta tails that leak author voice into buyer copy. */
  /whatsapp gen[eé]rico/i,
  /listado gen[eé]rico/i,
  /media de cat[aá]logo/i,
  /cat[aá]logo de esta p[aá]gina/i,
  /plazos [“"«]?tipo[”"»]?/i,
  /no usamos plazos/i,
  /sin gu[ií]a tur[ií]stica/i,
  /no gu[ií]a tur[ií]stica/i,
  /\bno al gen[eé]rico\b/i,
  /** Legalistic / editorial hedges that belong in notes, not buyer copy. */
  /no afirmamos que/i,
  /sin afirmar que/i,
  /no ofrezca (?:su )?montaje propio/i,
  /no ofrezca el suyo/i,
  /** Meta-voice about “not inventing checklists” — rewrite as buyer facts. */
  /no inventamos (?:un )?checklist/i,
  /sin checklist inventado/i,
  /checklist (?:oficial )?gen[eé]rico/i,
];

/**
 * AI / telegraph stamps banned on geo after the pladur editorial raise.
 * Enforced for every leaf in `EDITORIAL_RAISE_ALLOWLIST` (full BCN matrix).
 */
export const GEO_EDITORIAL_STAMP_PATTERNS: RegExp[] = [
  /tres ejes/i,
  /tres pilares/i,
  /cuellos? de botella/i,
  /dos cortes/i,
  /dos [aá]ngulos/i,
];

/**
 * Geo leaves raised to pladur editorial roles.
 * Same slug set for BCN (2026-11-18) and Sabadell E3 (2026-11-20).
 */
export const EDITORIAL_RAISE_ALLOWLIST: ReadonlySet<string> = new Set([
  'pladur',
  'instalacion-papel-pintado',
  'impermeabilizaciones',
  'calefaccion-climatizacion',
  'albanileria',
  'ventanas',
  'aislamiento-termico-acustico',
  'carpinteria',
  'alicatado',
  'fontaneria',
  'electricidad',
  'pintura-interior',
  'montaje-muebles-cocinas',
  'reformas-integrales-pisos',
  'rehabilitacion-casas',
  'interiorismo-colaboracion',
  'reformas-cocinas',
  'reformas-banos',
  'reformas-salones',
  'reformas-habitaciones',
  'reformas-terrazas-balcones',
  'reformas-recibidores',
  'reformas-oficinas',
  'locales-comerciales-retail',
  'restaurantes-bares',
  'clinicas-centros-sanitarios',
  'gimnasios-centros-deportivos',
  'hoteles-alojamientos',
]);

export function findEditorialStampHits(text: string): string[] {
  const hits: string[] = [];
  for (const pattern of GEO_EDITORIAL_STAMP_PATTERNS) {
    const match = text.match(pattern);
    if (match) hits.push(match[0]);
  }
  return hits;
}

export function collectEditorialStampHits(
  parts: Array<string | undefined>,
): string[] {
  const hits = new Set<string>();
  for (const part of parts) {
    if (!part) continue;
    for (const hit of findEditorialStampHits(part)) hits.add(hit);
  }
  return [...hits];
}

export type CopyItem = { title: string; description: string };

/**
 * Titles and bodies in the same grid should feel even.
 * Allows short absolute deltas; rejects large relative skew.
 */
export function copyBalanceIssues(
  items: CopyItem[],
  options?: { maxTitleRatio?: number; maxDescriptionRatio?: number },
): string[] {
  if (items.length < 2) return [];
  const maxTitleRatio = options?.maxTitleRatio ?? 1.55;
  const maxDescriptionRatio = options?.maxDescriptionRatio ?? 1.65;
  const issues: string[] = [];

  const titleLens = items.map((i) => i.title.trim().length);
  const descLens = items.map((i) => i.description.trim().length);
  const minT = Math.min(...titleLens);
  const maxT = Math.max(...titleLens);
  const minD = Math.min(...descLens);
  const maxD = Math.max(...descLens);

  if (minT > 0 && maxT / minT > maxTitleRatio) {
    issues.push(
      `title length skew ${minT}–${maxT} (ratio ${(maxT / minT).toFixed(2)} > ${maxTitleRatio})`,
    );
  }
  if (minD > 0 && maxD / minD > maxDescriptionRatio) {
    issues.push(
      `description length skew ${minD}–${maxD} (ratio ${(maxD / minD).toFixed(2)} > ${maxDescriptionRatio})`,
    );
  }
  return issues;
}

export function findBannedPhrases(text: string): string[] {
  const hits: string[] = [];
  for (const pattern of GEO_PUBLIC_BANNED_PATTERNS) {
    const match = text.match(pattern);
    if (match) hits.push(match[0]);
  }
  return hits;
}

export function collectBannedInStrings(parts: Array<string | undefined>): string[] {
  const hits = new Set<string>();
  for (const part of parts) {
    if (!part) continue;
    for (const hit of findBannedPhrases(part)) hits.add(hit);
  }
  return [...hits];
}

function qaTokens(s: string): Set<string> {
  return new Set(
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{M}/gu, '')
      .split(/[^a-z0-9]+/i)
      .filter((w) => w.length > 3),
  );
}

/** Jaccard overlap on content words (>3 chars). */
export function tokenJaccard(a: string, b: string): number {
  const A = qaTokens(a);
  const B = qaTokens(b);
  if (A.size === 0 || B.size === 0) return 0;
  let inter = 0;
  for (const w of A) if (B.has(w)) inter += 1;
  return inter / (A.size + B.size - inter);
}

export type RoleBlock = { heading: string; body: string };

/**
 * workAreas = qué hacemos; sections = cuándo/cómo en ciudad.
 * High lexical overlap → same idea twice.
 */
export function workAreaSectionOverlapIssues(
  workAreas: RoleBlock[] | undefined,
  sections: RoleBlock[] | undefined,
  maxJaccard = 0.42,
): string[] {
  if (!workAreas?.length || !sections?.length) return [];
  const issues: string[] = [];
  for (const wa of workAreas) {
    for (const sec of sections) {
      const score = tokenJaccard(
        `${wa.heading}. ${wa.body}`,
        `${sec.heading}. ${sec.body}`,
      );
      if (score >= maxJaccard) {
        issues.push(
          `WA«${wa.heading}»↔sec«${sec.heading}» jaccard ${score.toFixed(2)}`,
        );
      }
    }
  }
  return issues;
}

/**
 * Non-Sabadell surfaces must not pitch HQ origin («Desde Sabadell»).
 * Sabadell hub/geo may mention the base city as local fact.
 */
export function originCityLeakIssues(
  citySlug: string,
  parts: Array<string | undefined>,
): string[] {
  if (citySlug === 'sabadell') return [];
  const issues: string[] = [];
  for (const part of parts) {
    if (!part) continue;
    if (/desde sabadell/i.test(part)) issues.push('Desde Sabadell');
  }
  return [...new Set(issues)];
}

/** Hub FAQ / about must not invent an origin-GPS question. */
export function hubOriginFaqIssues(
  parts: Array<string | undefined>,
): string[] {
  const issues: string[] = [];
  for (const part of parts) {
    if (!part) continue;
    if (/desde d[oó]nde ven[ií]s/i.test(part)) {
      issues.push('FAQ ¿Desde dónde venís?');
    }
  }
  return [...new Set(issues)];
}

/** CTA description must not repeat the «Sin compromiso» features chip. */
export function ctaSinCompromisoDedupeIssues(
  description: string | undefined,
): string[] {
  if (!description) return [];
  if (/sin compromiso/i.test(description)) {
    return ['CTA description repeats sin compromiso'];
  }
  return [];
}

/**
 * FAQ answers should not be near-clones across different leaf pages.
 */
export function crossPageFaqOverlapIssues(
  pages: Array<{
    citySlug: string;
    serviceSlug: string;
    faq?: Array<{ question: string; answer: string }>;
  }>,
  maxJaccard = 0.48,
): string[] {
  const issues: string[] = [];
  const flat: Array<{ key: string; text: string }> = [];
  for (const page of pages) {
    for (const f of page.faq ?? []) {
      flat.push({
        key: `${page.citySlug}/${page.serviceSlug}`,
        text: `${f.question} ${f.answer}`,
      });
    }
  }
  for (let i = 0; i < flat.length; i++) {
    for (let j = i + 1; j < flat.length; j++) {
      if (flat[i].key === flat[j].key) continue;
      const score = tokenJaccard(flat[i].text, flat[j].text);
      if (score >= maxJaccard) {
        issues.push(
          `${flat[i].key} ↔ ${flat[j].key} FAQ jaccard ${score.toFixed(2)}`,
        );
      }
    }
  }
  return issues;
}

/** Prefer SERP title length ~50–60; soft floor/ceiling for geo. */
export function metaTitleLengthIssues(
  title: string,
  options?: { min?: number; max?: number },
): string[] {
  const min = options?.min ?? 45;
  const max = options?.max ?? 60;
  const len = title.trim().length;
  if (len < min) return [`title too short (${len} < ${min})`];
  if (len > max) return [`title too long (${len} > ${max})`];
  return [];
}

/** Prefer meta description ~120–160 (SERP soft band). */
export function metaDescriptionLengthIssues(
  description: string,
  options?: { min?: number; max?: number },
): string[] {
  const min = options?.min ?? 120;
  const max = options?.max ?? 160;
  const len = description.trim().length;
  if (len < min) return [`description too short (${len} < ${min})`];
  if (len > max) return [`description too long (${len} > ${max})`];
  return [];
}

/**
 * Geo cues must use a leaf angle, not the hub/canonical blurb alone.
 * `hasAngle(id, slug)` comes from hasEntityAngleForService.
 */
export function missingEntityAngleIssues(
  serviceSlug: string,
  entities: Array<{ id: string }>,
  hasAngle: (entityId: string, serviceSlug: string) => boolean,
): string[] {
  return entities
    .filter((e) => !hasAngle(e.id, serviceSlug))
    .map((e) => `${e.id} missing relationshipByService[${serviceSlug}]`);
}

/**
 * Strong service×city belongs in workAreas only.
 * Commercial / cues titles may soft-mention city, but commercial H2 must not
 * repeat «… en {City}» after the Wave 1 leaf-tint cleanup.
 */
export function commercialH2CitySpamIssues(
  commercialTitle: string,
  cityName: string,
): string[] {
  const city = cityName.trim();
  if (!city) return [];
  const re = new RegExp(`\\ben\\s+${escapeRegExp(city)}\\b`, 'i');
  if (re.test(commercialTitle)) {
    return [`commercial H2 repeats city (${city})`];
  }
  return [];
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** First-party “Aquí documentamos…” claims in district notes need proyecto tags. */
export function documentamosClaimIssues(
  parts: Array<string | undefined>,
): string[] {
  const issues: string[] = [];
  for (const part of parts) {
    if (!part) continue;
    if (/aqu[ií]\s+documentamos/i.test(part)) {
      issues.push('Aquí documentamos');
    }
  }
  return [...new Set(issues)];
}

/**
 * Same leaf across cities should not be a thin city-swap.
 * Compare concatenated public blocks (intro + WA + sections + FAQ answers).
 */
export function crossCityLeafOverlapIssues(
  pairs: Array<{
    serviceSlug: string;
    cityA: string;
    textA: string;
    cityB: string;
    textB: string;
  }>,
  maxJaccard = 0.55,
): string[] {
  const issues: string[] = [];
  for (const p of pairs) {
    const score = tokenJaccard(p.textA, p.textB);
    if (score >= maxJaccard) {
      issues.push(
        `${p.serviceSlug} ${p.cityA}↔${p.cityB} jaccard ${score.toFixed(2)}`,
      );
    }
  }
  return issues;
}

/** Sabadell copy must not leak Barcelona-only labels. */
export function sabadellBarcelonaLeakIssues(
  parts: Array<string | undefined>,
): string[] {
  const patterns: Array<[RegExp, string]> = [
    [/\bZBE\b/, 'ZBE'],
    [/\bZona Alta\b/i, 'Zona Alta'],
    [/\b22@\b/, '22@'],
    [/\bPoblenou\b/i, 'Poblenou'],
    [/\bDiagonal Mar\b/i, 'Diagonal Mar'],
  ];
  const issues = new Set<string>();
  for (const part of parts) {
    if (!part) continue;
    for (const [re, label] of patterns) {
      if (re.test(part)) issues.add(label);
    }
  }
  return [...issues];
}

/**
 * District notes for the same district name should not be near-clones across leaves.
 */
export function districtNoteCloneIssues(
  pages: Array<{
    serviceSlug: string;
    districts?: { items: Array<{ name: string; note: string }> };
  }>,
  maxJaccard = 0.72,
): string[] {
  const byDistrict = new Map<string, Array<{ leaf: string; note: string }>>();
  for (const page of pages) {
    for (const item of page.districts?.items ?? []) {
      const key = item.name.trim().toLowerCase();
      if (!key || !item.note.trim()) continue;
      const list = byDistrict.get(key) ?? [];
      list.push({ leaf: page.serviceSlug, note: item.note });
      byDistrict.set(key, list);
    }
  }
  const issues: string[] = [];
  for (const [district, notes] of byDistrict) {
    for (let i = 0; i < notes.length; i++) {
      for (let j = i + 1; j < notes.length; j++) {
        const score = tokenJaccard(notes[i].note, notes[j].note);
        if (score >= maxJaccard) {
          issues.push(
            `${district}: ${notes[i].leaf}↔${notes[j].leaf} jaccard ${score.toFixed(2)}`,
          );
        }
      }
    }
  }
  return issues;
}
