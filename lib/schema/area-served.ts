/**
 * Shared areaServed builders for Service / geo Schema.
 * Canon: docs/schema-contracts.md
 */

export type SchemaCity = { '@type': 'City'; name: string }

export type SchemaPlace =
  | SchemaCity
  | { '@type': 'AdministrativeArea'; name: string }

/** Primary markets — always first on geo / Service areaServed. */
export const PRIMARY_CITY_NAMES = ['Barcelona', 'Sabadell'] as const

/** Deduped City nodes: Barcelona, Sabadell, then any extra page/market cities. */
export function areaServedCities(...extraCityNames: string[]): SchemaCity[] {
  const seen = new Set<string>()
  const out: SchemaCity[] = []
  for (const name of [...PRIMARY_CITY_NAMES, ...extraCityNames]) {
    const trimmed = name?.trim()
    if (!trimmed || seen.has(trimmed)) continue
    seen.add(trimmed)
    out.push({ '@type': 'City', name: trimmed })
  }
  return out
}

/**
 * Geo-service / city-hub page: primary markets + city of this page.
 * If the page city is Barcelona or Sabadell, result is just those two.
 */
export function areaServedForGeoPage(pageCityName: string): SchemaCity[] {
  return areaServedCities(pageCityName)
}

/** Spoke Service default when no page city: primaries + Vallès Occidental. */
export function areaServedDefaultSpoke(): SchemaPlace[] {
  return [
    ...areaServedCities(),
    { '@type': 'AdministrativeArea', name: 'Vallès Occidental' },
  ]
}
