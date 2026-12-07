/**
 * Short service teasers for city-hub catalog cards.
 *
 * Rules (hub editorial raise):
 * - Leaf base = buyer phrase with natural LSI — not «A: B, C y D» inventory.
 * - No city toponym in every card (H1/H2/about already own the place).
 * - Priority overrides = local *angle* (finca, trámite, landmark); toponym only
 *   when it is a real entity (Gran Via, Montigalà), not a spam suffix.
 */

import type { HubCopyCity } from './hub-ui-copy';
import { LEAF_SERVICES } from './leaf-services';

/** Shared leaf teasers — used for BCN/SAB landing + MVP hubs without override. */
const LEAF_BASE: Record<string, string> = {
  'montaje-muebles-cocinas':
    'Anclaje, nivelación y remates tras la compra — listo para usar sin sorpresas de hueco.',
  'reformas-integrales-pisos':
    'Redistribución, instalaciones y acabados en un solo plan con precio cerrado.',
  'rehabilitacion-casas':
    'Envolvente, estructura y espacios habitables cuando el encargo va más allá del piso.',
  'interiorismo-colaboracion':
    'Ejecutamos el proyecto del estudio con oficios coordinados y plazos de finca.',
  'reformas-cocinas':
    'De la demolición al mobiliario: agua, luz y revestimientos en el mismo alcance.',
  'reformas-banos':
    'Fontanería, impermeabilizado y alicatado pensados para zona húmeda duradera.',
  'reformas-salones':
    'Suelo, paredes e iluminación para un estar que se use a diario, no solo de foto.',
  'reformas-habitaciones':
    'Armarios, acabados y puntos eléctricos sin alargar la obra al resto de la casa.',
  'reformas-terrazas-balcones':
    'Solado e impermeabilización con remates que aguanten sol, lluvia y uso real.',
  'reformas-recibidores':
    'Entrada ordenada: almacenamiento, luz y acabados de paso intenso.',
  alicatado:
    'Soporte estable, juntas limpias y piezas asentadas para baño, cocina o suelo.',
  pladur:
    'Tabiques y falsos techos con remates listos para pintar o empapelar.',
  ventanas:
    'Medida, sellado y montaje para ganar confort sin filtraciones en el hueco.',
  'pintura-interior':
    'Preparación de paredes y acabado uniforme, con el piso habitado o vacío.',
  'instalacion-papel-pintado':
    'Soporte preparado y remates limpios en esquinas, marcos y encuentros.',
  'aislamiento-termico-acustico':
    'Según el origen del problema: ruido de vecinos, pérdida térmica o ambos.',
  fontaneria:
    'Circuitos, puntos de agua y encaje al bajante — sin dejar fugas a medias.',
  electricidad:
    'Cuadro, circuitos y puntos de luz; certificado si el alcance lo pide.',
  'calefaccion-climatizacion':
    'Equipos y unidad exterior con la obra asociada ya prevista en el plan.',
  carpinteria:
    'Puertas, armarios y remates a medida del hueco real, no del catálogo.',
  albanileria:
    'Derribos, tabiques y cerramientos con la runa planificada desde el inicio.',
  impermeabilizaciones:
    'Sistema según soporte húmedo — terraza, cubierta o zona técnica.',
  'reformas-oficinas':
    'Tabiquería e instalaciones por fases si el equipo sigue trabajando.',
  'locales-comerciales-retail':
    'Interior y fachada con descarga y plazos pensados para no parar el local.',
  'restaurantes-bares':
    'Cocina, extracción y sala con el trámite de actividad encajado al plan.',
  'clinicas-centros-sanitarios':
    'Circuitos y revestimientos técnicos con segregación clara de zonas.',
  'gimnasios-centros-deportivos':
    'Pavimento, ventilación y vestuarios según lo que aguanta el forjado.',
  'hoteles-alojamientos':
    'Habitaciones y comunes con fases que respetan el servicio al huésped.',
};

/**
 * Local angles for raised hubs — differentiate cities without city-name spam.
 * Prefer landmarks / tipología / trámite over «…en {ciudad}».
 */
const OVERRIDES: Record<string, Record<string, string>> = {
  'hospitalet-de-llobregat': {
    'montaje-muebles-cocinas':
      'Tras compra en Gran Via u otra tienda: subida por portal estrecho, anclaje y remates.',
    'reformas-integrales-pisos':
      'En bloque denso: redistribución e instalaciones con vecinos y franjas de ruido en cuenta.',
    'rehabilitacion-casas':
      'Casa o unifamiliar: envolvente y residuos con acceso real al solar, no solo al portal.',
    'interiorismo-colaboracion':
      'Oficios alineados al proyecto del estudio, con plazos que admite la comunidad.',
    'reformas-cocinas':
      'Demolición e instalaciones con logística de portal estrecho y descarga corta.',
    'reformas-banos':
      'Zona húmeda en bloque: impermeabilizado y horarios de obra que no alargan molestias.',
    'reformas-salones':
      'Estar en trama densa: suelo y luz sin convertir el portal en almacén permanente.',
    'reformas-habitaciones':
      'Armarios y acabados con el acceso real al piso medido antes de cortar tablero.',
    'reformas-terrazas-balcones':
      'Impermeabilización y solado mirando el régimen de fachada de la finca.',
    'reformas-recibidores':
      'Entrada con polvo controlado: remates listos para el día a día del bloque.',
    alicatado:
      'Soporte y juntas con retirada de runa acordada — no al final «como se pueda».',
    pladur:
      'Tabiquería limpia en piso de bloque, con remates listos para pintar.',
    ventanas:
      'Medida y sellado con franja de carga en calle densa, no a mitad de montaje.',
    'pintura-interior':
      'Acabado uniforme con el piso habitado o vacío, sin olores eternizados.',
    'instalacion-papel-pintado':
      'Soporte estable y residuos de obra controlados en comunidad activa.',
    'aislamiento-termico-acustico':
      'Ruido de vecinos o pérdida térmica según lo que diga el forjado real.',
    fontaneria:
      'Circuitos y bajante con el régimen de la finca claro antes de abrir solado.',
    electricidad:
      'Cuadro y circuitos con alcance cerrado; certificado si hace falta.',
    'calefaccion-climatizacion':
      'Unidad exterior y paso de tuberías con acuerdo de comunidad si aplica.',
    carpinteria:
      'Piezas que caben por el portal — cotas reales antes de fabricar.',
    albanileria:
      'Derribo y runa con franjas de carga acordadas en calle densa.',
    impermeabilizaciones:
      'Terraza o cubierta: sistema según soporte, no un producto genérico.',
    'reformas-oficinas':
      'Tabiquería e instalaciones por fases si el negocio sigue abierto.',
    'locales-comerciales-retail':
      'Fachada e interior con descarga corta tipo Gran Via o calle densa.',
    'restaurantes-bares':
      'Cocina y extracción con trámite de actividad encajado al calendario.',
    'clinicas-centros-sanitarios':
      'Circuitos técnicos y revestimientos con segregación clara de zonas.',
    'gimnasios-centros-deportivos':
      'Pavimento y vestuarios mirando lo que aguanta el forjado del local.',
    'hoteles-alojamientos':
      'Habitaciones y comunes con obra compatible con el servicio al huésped.',
  },
  badalona: {
    'montaje-muebles-cocinas':
      'Tras compra en Montigalà u otra tienda: anclaje, nivelación y remates en el piso.',
    'reformas-integrales-pisos':
      'Redistribución e instalaciones con el trámite municipal que encaje al alcance real.',
    'rehabilitacion-casas':
      'Casa o ladera: acceso de furgoneta y residuos entran en el plan desde la visita.',
    'interiorismo-colaboracion':
      'Oficios alineados al proyecto del estudio, sin improvisar partidas a mitad de obra.',
    'reformas-cocinas':
      'Agua, luz y mobiliario con visita previa al piso — huecos reales, no croquis.',
    'reformas-banos':
      'Impermeabilizado y alicatado con plazos de finca claros antes de demoler.',
    'reformas-salones':
      'Suelo y luz según tipología del piso: trama compacta o vivienda en pendiente.',
    'reformas-habitaciones':
      'Armarios y electricidad sin sorpresas de acceso al subir el material.',
    'reformas-terrazas-balcones':
      'Solado e impermeabilización con mirada a fachada y normas de comunidad.',
    'reformas-recibidores':
      'Entrada ordenada: almacenamiento y acabados que aguanten paso diario.',
    alicatado:
      'Formato de pieza y juntas según uso — baño, cocina o solado de paso.',
    pladur:
      'Tabiques y techos con remates listos para pintura o papel.',
    ventanas:
      'Carpintería medida y sellado con acceso real a cada hueco.',
    'pintura-interior':
      'Preparación y acabado uniforme, piso a piso, sin dejar capas a medias.',
    'instalacion-papel-pintado':
      'Soporte preparado y remates limpios en esquinas y marcos.',
    'aislamiento-termico-acustico':
      'Confort térmico o acústico según el origen del problema, no un pack fijo.',
    fontaneria:
      'Reparación o renovación con encaje al bajante de la finca.',
    electricidad:
      'Actualización de cuadro y circuitos con el alcance por escrito.',
    'calefaccion-climatizacion':
      'Unidades exteriores con acuerdo de comunidad si la fachada lo exige.',
    carpinteria:
      'Puertas y armarios a medida del hueco real, no del catálogo.',
    albanileria:
      'Derribos y cerramientos con la runa ya prevista en el plan.',
    impermeabilizaciones:
      'Sistema según soporte húmedo — terraza o cubierta, sin improvisar.',
    'reformas-oficinas':
      'Distribución e instalaciones compatibles con el uso diario del espacio.',
    'locales-comerciales-retail':
      'Interior y fachada con logística de descarga en zona Besòs o centro.',
    'restaurantes-bares':
      'Cocina, sala y extracción con el trámite municipal ya encajado.',
    'clinicas-centros-sanitarios':
      'Revestimientos técnicos y circuitos según el uso sanitario real.',
    'gimnasios-centros-deportivos':
      'Pavimento técnico y vestuarios húmedos con ventilación prevista.',
    'hoteles-alojamientos':
      'Fases que respetan el servicio: habitaciones y comunes sin parar del todo.',
  },
  terrassa: {
    'montaje-muebles-cocinas':
      'Anclaje y nivelación con retirada de embalaje el mismo día de montaje.',
    'reformas-integrales-pisos':
      'Redistribución e instalaciones con comunicación previa municipal cuando el alcance lo admite.',
    'rehabilitacion-casas':
      'Casa o urbanización: envolvente y acceso mixto — no solo portal de bloque.',
    'interiorismo-colaboracion':
      'Ejecución fiel al proyecto con oficios propios coordinados en el Vallès.',
    'reformas-cocinas':
      'Demolición, instalaciones y mobiliario con presupuesto desglosado por partidas.',
    'reformas-banos':
      'Impermeabilizado y alicatado con los plazos del trámite municipal ya en el calendario.',
    'reformas-salones':
      'Suelo y luz distintos si es piso de bloque o estar de casa.',
    'reformas-habitaciones':
      'Armarios y electricidad puntual al alcance escrito — sin ampliar obra al pasillo.',
    'reformas-terrazas-balcones':
      'Impermeabilización y remates de barandilla o fachada según el soporte.',
    'reformas-recibidores':
      'Entrada de paso intenso: zapatero o armario y acabados que aguanten.',
    alicatado:
      'Soporte y juntas pensados para baño, cocina o suelo de uso diario.',
    pladur:
      'Tabiquería y techos con remates listos para pintar sin segunda visita.',
    ventanas:
      'Medida y sellado en visita al municipio — huecos reales antes de pedir carpintería.',
    'pintura-interior':
      'Preparación y acabado en vivienda habitada o vacía, según tu ritmo.',
    'instalacion-papel-pintado':
      'Soporte estable y colocación con remates limpios en encuentros.',
    'aislamiento-termico-acustico':
      'Diagnóstico primero: bloque o casa no se aíslan igual.',
    fontaneria:
      'Circuitos y puntos de agua encajados al plan de obra, no a posteriori.',
    electricidad:
      'Cuadro y circuitos con certificado si el alcance lo requiere.',
    'calefaccion-climatizacion':
      'Calefacción o aire con ubicación exterior y obra asociada ya prevista.',
    carpinteria:
      'Puertas y armarios a medida del hueco — cotas en visita, no por foto.',
    albanileria:
      'Derribos y tabiques con la runa planificada antes de empezar.',
    impermeabilizaciones:
      'Cubierta o terraza: sistema según soporte, sin producto genérico.',
    'reformas-oficinas':
      'Fases si el equipo sigue trabajando — tabiquería e instalaciones sin parón total.',
    'locales-comerciales-retail':
      'Interior comercial y fachada con logística de calle o polígono.',
    'restaurantes-bares':
      'Cocina y extracción con documentación de actividad en el mismo plan.',
    'clinicas-centros-sanitarios':
      'Acabados técnicos y circuitos segregados según el uso del centro.',
    'gimnasios-centros-deportivos':
      'Pavimento y vestuarios mirando capacidad de forjado y ventilación.',
    'hoteles-alojamientos':
      'Obra compatible con el servicio: habitaciones y comunes por fases.',
  },
  'sant-cugat-del-valles': {
    'montaje-muebles-cocinas':
      'Montaje en piso, casa o adosado — el acceso al inmueble manda sobre el plazo.',
    'reformas-integrales-pisos':
      'Redistribución distinta en trama compacta o vivienda de urbanización.',
    'rehabilitacion-casas':
      'Envolvente y jardín de obra en tipología de urbanización, no solo portal.',
    'interiorismo-colaboracion':
      'Ejecución fiel al proyecto con oficios coordinados en el Vallès.',
    'reformas-cocinas':
      'Demolición e instalaciones tras visita a la vivienda — huecos y desagües reales.',
    'reformas-banos':
      'Fontanería e impermeabilizado con el trámite municipal encajado al plan.',
    'reformas-salones':
      'Estar de piso o de casa unifamiliar: suelo y luz no se presupuestan igual.',
    'reformas-habitaciones':
      'Armarios y acabados a medida del encargo, sin hinchar partidas vecinas.',
    'reformas-terrazas-balcones':
      'Solado e impermeabilización con remates de fachada o encuentro con jardín.',
    'reformas-recibidores':
      'Primer impacto: almacenamiento y acabados de entrada que aguanten visitas.',
    alicatado:
      'Piezas y juntas para baño, cocina o solados de paso en vivienda o casa.',
    pladur:
      'Tabiquería y techos con remates listos para pintura o papel.',
    ventanas:
      'Carpintería medida y sellado en vivienda o unifamiliar — cada tipología, un acceso.',
    'pintura-interior':
      'Preparación y acabado según tipología: piso compacto o casa con más metros.',
    'instalacion-papel-pintado':
      'Soporte preparado y colocación con remates limpios en marcos y rincones.',
    'aislamiento-termico-acustico':
      'Casa o piso: el origen del problema marca el sistema, no un pack único.',
    fontaneria:
      'Circuitos con plan de acceso a la vivienda — a veces más jardín que portal.',
    electricidad:
      'Cuadro y circuitos con alcance cerrado por escrito desde la visita.',
    'calefaccion-climatizacion':
      'Equipos y unidad exterior con la obra asociada al tipo de inmueble.',
    carpinteria:
      'Puertas y armarios a medida del hueco real tras cotas en visita.',
    albanileria:
      'Derribos y cerramientos con gestión de runa ya en el plan.',
    impermeabilizaciones:
      'Terrazas y cubiertas según soporte y uso — solarium, cubierta o balcón.',
    'reformas-oficinas':
      'Distribución e instalaciones por fases si el espacio sigue activo.',
    'locales-comerciales-retail':
      'Interior y fachada con logística acorde al entorno comercial del municipio.',
    'restaurantes-bares':
      'Cocina y extracción con documentación de actividad en el mismo calendario.',
    'clinicas-centros-sanitarios':
      'Acabados técnicos y circuitos según el uso sanitario del centro.',
    'gimnasios-centros-deportivos':
      'Pavimento técnico, ventilación y vestuarios en un solo alcance.',
    'hoteles-alojamientos':
      'Habitaciones y comunes con obra respetuosa con el servicio al huésped.',
  },
  'vilanova-i-la-geltru': {
    'montaje-muebles-cocinas':
      'Anclaje y remates con subida por portal de trama — cotas reales antes de abrir el pack.',
    'reformas-integrales-pisos':
      'Redistribución e instalaciones en piso de Vilanova: vecinos, ruido y escombro en el plan desde la visita.',
    'rehabilitacion-casas':
      'Si es casa o envolvente, no solo piso: acceso de parcela y residuos aparte del portal.',
    'reformas-cocinas':
      'Demolición, agua/luz y mobiliario con franjas de obra que aguanta el bloque.',
    'reformas-banos':
      'Zona húmeda en trama: impermeabilizado y horarios de ruido acordados antes de demoler.',
    'reformas-terrazas-balcones':
      'Solado e impermeabilización mirando el régimen de fachada de la finca.',
    alicatado:
      'Soporte y juntas con retirada de runa planificada en piso de bloque.',
    'pintura-interior':
      'Acabado uniforme con el piso habitado o vacío — olores y polvo acotados al plan.',
    albanileria:
      'Derribo y tabiques con salida de escombro ya prevista en el calendario.',
    fontaneria:
      'Circuitos y bajante con el acceso real del bloque medido en visita.',
    electricidad:
      'Cuadro y puntos de luz en piso de trama: alcance cerrado tras ver el cuadro y el acceso del bloque.',
  },
  sitges: {
    'montaje-muebles-cocinas':
      'Montaje según tipología: portal de casco o acceso de urbanización — el hueco manda.',
    'reformas-integrales-pisos':
      'Integral distinta en piso de casco/eixample o vivienda de urbanización: acceso y residuos no son intercambiables.',
    'rehabilitacion-casas':
      'Casa o parcela en urbanización / Les Botigues: envolvente y logística de solar, no solo portal.',
    'reformas-cocinas':
      'Cocina con descarga y residuos previstos: el escombro no espera a media obra.',
    'reformas-banos':
      'Impermeabilizado y horarios de ruido acordados; comunicación previa si el baño cabe en pequeña entidad.',
    'reformas-terrazas-balcones':
      'Solado e impermeabilización con remates de fachada — el régimen de la finca manda más que el catálogo de piezas.',
    alicatado:
      'Piezas y juntas en baño o cocina con retirada de runa ya prevista en el calendario.',
    'pintura-interior':
      'Acabado con el piso habitado o vacío: olores y polvo acotados al plan, sin improvisar a mitad.',
    albanileria:
      'Derribos con runa y acceso acordados antes de abrir tabiques.',
    fontaneria:
      'Circuitos al desagüe real medido en visita — sin asumir bajantes “tipo”.',
    electricidad:
      'Cuadro y puntos de luz con alcance cerrado tras ver la instalación existente.',
  },
  'montcada-i-reixac': {
    'reformas-banos':
      'Zona húmeda con código municipal claro: impermeabilizado, alicatado y días sin baño acotados.',
    'reformas-cocinas':
      'Derribo e instalaciones con mobiliario propio o nuestro — huecos y desagües medidos in situ.',
    'reformas-integrales-pisos':
      'Redistribución e instalaciones según tipología: núcleo compacto o borde con mejor acceso.',
    'locales-comerciales-retail':
      'Layout y fachada de tienda: no es una reforma de vivienda; papeles de uso antes de demoler.',
  },
  'barbera-del-valles': {
    'reformas-banos':
      'Baño en trama plurifamiliar: picado a franjas de comunidad e impermeabilizado medido en visita.',
    'locales-comerciales-retail':
      'Local en trama consolidada: fachada e interior con descarga y papeles técnicos encajados al plan.',
  },
  'cerdanyola-del-valles': {
    'reformas-banos':
      'Zona húmeda con trámite municipal claro: impermeabilizado, alicatado y días sin baño acotados.',
    'reformas-cocinas':
      'Derribo e instalaciones con mobiliario propio o nuestro — huecos y desagües medidos in situ.',
    'reformas-integrales-pisos':
      'Redistribución e instalaciones según tipología: núcleo compacto o casa/adosado del Vallès.',
    'reformas-oficinas':
      'Distribución e instalaciones por fases si el equipo sigue — régimen municipal contrastado con la planta.',
  },
};

export function hubServiceTeaser(
  serviceSlug: string,
  city: HubCopyCity,
): string {
  const override = OVERRIDES[city.slug]?.[serviceSlug];
  if (override) return override;

  return (
    LEAF_BASE[serviceSlug] ??
    'Alcance por escrito y presupuesto cerrado para este tipo de obra.'
  );
}

/** Guard: every leaf has a base teaser (used in tests). */
export function hubServiceTeaserLeafCoverage(): string[] {
  return LEAF_SERVICES.map((s) => s.slug).filter((slug) => !LEAF_BASE[slug]);
}

/**
 * City-name spam in catalog cards — toponym belongs to page chrome, not every teaser.
 * Allow rare landmark tokens; flag repeated «en {City}» / bare city dumps.
 */
export function hubTeaserCitySpamIssues(
  city: HubCopyCity,
  teasers: string[],
): string[] {
  const issues: string[] = [];
  const name = city.name.trim();
  if (name.length < 3) return issues;

  const enCity = new RegExp(
    `\\ben\\s+${escapeRegExp(name)}\\b`,
    'i',
  );
  // Short / informal forms that still spam (Hospitalet, Sant Cugat…).
  const shortForms = shortCityForms(city.slug);
  let hits = 0;
  for (const teaser of teasers) {
    if (enCity.test(teaser)) hits += 1;
    for (const form of shortForms) {
      if (new RegExp(`\\ben\\s+${escapeRegExp(form)}\\b`, 'i').test(teaser)) {
        hits += 1;
      }
    }
  }
  // One accidental mention max across the whole catalog; zero is the target.
  if (hits > 1) {
    issues.push(`catalog city spam ×${hits} for ${city.slug}`);
  }
  return issues;
}

function shortCityForms(slug: string): string[] {
  switch (slug) {
    case 'hospitalet-de-llobregat':
      return ['L’Hospitalet', "L'Hospitalet", 'Hospitalet'];
    case 'sant-cugat-del-valles':
      return ['Sant Cugat'];
    case 'cerdanyola-del-valles':
      return ['Cerdanyola'];
    case 'santa-coloma-de-gramenet':
      return ['Santa Coloma'];
    case 'sant-adria-de-besos':
      return ['Sant Adrià', "Sant Adria"];
    default:
      return [];
  }
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
