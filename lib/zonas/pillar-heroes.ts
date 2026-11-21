/**
 * Canonical share / hero imagery per leaf service.
 * Used by: service pillars (Hero + OG), geo-service landings (Hero + OG).
 * Missing slug → brand gradient Hero / default OG (reformas-barcelona-salon-hero).
 */
const PILLAR_HERO_BY_SERVICE: Record<string, { src: string; alt: string }> = {
  'montaje-muebles-cocinas': {
    src: '/images/montaje-muebles-cocinas.webp',
    alt: 'Montaje de muebles y cocinas',
  },
  'reformas-integrales-pisos': {
    src: '/images/reformas-integrales-de-pisos-en-barcelona.webp',
    alt: 'Reforma integral de piso en Barcelona',
  },
  'rehabilitacion-casas': {
    src: '/images/rehabilitacion-integral-de-casas-en-barcelona.webp',
    alt: 'Rehabilitación de casas en Barcelona',
  },
  'interiorismo-colaboracion': {
    src: '/images/proyectos-de-interiorismo.webp',
    alt: 'Ejecución de interiorismo',
  },
  'reformas-cocinas': {
    src: '/images/reformas-cocinas.webp',
    alt: 'Reforma de cocinas',
  },
  'reformas-banos': {
    src: '/images/reformas-de-banos-en-barcelona.webp',
    alt: 'Reforma de baños',
  },
  'reformas-salones': {
    src: '/images/reformas-salones.webp',
    alt: 'Reforma de salones',
  },
  'reformas-habitaciones': {
    src: '/images/reformas-de-habitaciones-en-barcelona.webp',
    alt: 'Reforma de habitaciones',
  },
  'reformas-terrazas-balcones': {
    src: '/images/reformas-de-terrazas.webp',
    alt: 'Reforma de terrazas y balcones',
  },
  'reformas-recibidores': {
    src: '/images/reforma-de-recibidores-en-barcelona.webp',
    alt: 'Reforma de recibidores',
  },
  alicatado: {
    src: '/images/alicatado-y-solados.webp',
    alt: 'Alicatado y solados',
  },
  pladur: { src: '/images/pladur-en-barcelona.webp', alt: 'Pladur y falsos techos en Barcelona' },
  ventanas: { src: '/images/ventanas-aluminio.webp', alt: 'Ventanas y aluminio' },
  'pintura-interior': {
    src: '/images/pintura-interior.webp',
    alt: 'Pintura interior',
  },
  'instalacion-papel-pintado': {
    src: '/images/instalacion-papel-pintado.webp',
    alt: 'Instalación de papel pintado',
  },
  'aislamiento-termico-acustico': {
    src: '/images/aislamiento-termico-en-barcelona.webp',
    alt: 'Aislamiento térmico y acústico',
  },
  fontaneria: { src: '/images/fontaneria-en-barcelona.webp', alt: 'Fontanería en Barcelona' },
  electricidad: {
    src: '/images/servicio-de-electricidad.webp',
    alt: 'Electricidad',
  },
  'calefaccion-climatizacion': {
    src: '/images/calefaccion-en-barcelona.webp',
    alt: 'Calefacción y climatización en Barcelona',
  },
  carpinteria: {
    src: '/images/carpinteria-en-barcelona.webp',
    alt: 'Carpintería',
  },
  albanileria: {
    src: '/images/albanileria-en-barcelona.webp',
    alt: 'Albañilería en Barcelona',
  },
  impermeabilizaciones: {
    src: '/images/impermeabilizaciones-en-barcelona.webp',
    alt: 'Impermeabilizaciones en Barcelona',
  },
  'reformas-oficinas': {
    src: '/images/reforma-oficinas.webp',
    alt: 'Reformas de oficinas',
  },
  'locales-comerciales-retail': {
    src: '/images/locales-comerciales-retail-en-barcelona.webp',
    alt: 'Locales comerciales y retail en Barcelona',
  },
  'restaurantes-bares': {
    src: '/images/restaurantes-bares-en-barcelona.webp',
    alt: 'Restaurantes y bares en Barcelona',
  },
  'clinicas-centros-sanitarios': {
    src: '/images/clinicas-centros-sanitarios-en-barcelona.webp',
    alt: 'Clínicas y centros sanitarios en Barcelona',
  },
  'gimnasios-centros-deportivos': {
    src: '/images/centros-deportivos.webp',
    alt: 'Gimnasios y centros deportivos',
  },
  'hoteles-alojamientos': {
    src: '/images/hoteles-alojamientos-en-barcelona.webp',
    alt: 'Hoteles y alojamientos en Barcelona',
  },
};

export function getPillarHero(serviceSlug: string): {
  src: string;
  alt: string;
} | undefined {
  return PILLAR_HERO_BY_SERVICE[serviceSlug];
}

/**
 * Resolve leaf-service share image from a site path.
 * - `/{service}` → pillar
 * - `/zonas/{city}/{service}` → geo-service
 * Explicit `image` in generateStandardMetadata still wins.
 */
export function resolveServiceShareImage(
  pagePath: string | undefined,
): string | undefined {
  if (!pagePath) return undefined;
  const parts = pagePath.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
  if (parts.length === 1) {
    return getPillarHero(parts[0])?.src;
  }
  if (parts.length === 3 && parts[0] === 'zonas') {
    return getPillarHero(parts[2])?.src;
  }
  return undefined;
}
