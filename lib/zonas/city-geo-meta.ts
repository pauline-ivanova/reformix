/**
 * City-aware geo meta tags for `/zonas/**` (placename / ICBM).
 * Coordinates only where we have a stable public reference (BCN centro / SAB HQ).
 * Other municipios: placename only — do not inherit Barcelona lat/lng.
 */

export type CityGeoInput = {
  slug: string;
  name: string;
  comarca: string;
};

export type CityGeoMetaTags = {
  region: string;
  placename: string;
  /** `lat;lng` for geo.position — omit when unknown */
  position?: string;
  /** `lat, lng` for ICBM — omit when unknown */
  icbm?: string;
};

/** Stable public coords (BCN city centre · Sabadell HQ / LocalBusiness). */
const CITY_COORDS: Record<string, { lat: number; lng: number }> = {
  barcelona: { lat: 41.3851, lng: 2.1734 },
  sabadell: { lat: 41.5433, lng: 2.1094 },
};

export function cityGeoMeta(city: CityGeoInput): CityGeoMetaTags {
  const coords = CITY_COORDS[city.slug];
  const tags: CityGeoMetaTags = {
    region: 'ES-CT',
    placename: `${city.name}, ${city.comarca}`,
  };
  if (coords) {
    tags.position = `${coords.lat};${coords.lng}`;
    tags.icbm = `${coords.lat}, ${coords.lng}`;
  }
  // Callers always pass this object into generateStandardMetadata({ geo })
  // so layout Barcelona lat/lng is overridden (empty when coords unknown).
  return tags;
}
