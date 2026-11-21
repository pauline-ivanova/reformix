/**
 * Barcelona geo-service district notes (scenario mode: 4 keys per leaf).
 * Shared hub structure via withBarcelonaDistrictNotes — notes are leaf-specific.
 */
import { withBarcelonaDistrictNotes } from './barcelona-districts';
import type { GeoPageContent } from './types';

type DistrictNotes = Record<string, string>;

const MONTAJE: DistrictNotes = {
  'Ciutat Vella':
    'Calles estrechas y fincas antiguas: módulos de cocina y armarios se dimensionan al ascensor o se suben a mano. Carga en Born y Gòtic se reserva con franja corta.',
  "l'Eixample":
    'Pisos con patio de luces: el montaje suele chocar con hueco de escalera estrecho. Medimos tableros y nevera americana antes de fijar el día de instalación.',
  Gràcia:
    'Vila y calles peatonales: furgoneta y horarios de descarga se cierran en la visita. Sin eso el montaje se alarga por logística, no por herrajes.',
  'Sant Martí':
    'Del Clot a Poblenou y Diagonal Mar: stock antiguo vs promo nueva cambia el soporte de anclaje. Lo miramos antes de taladrar.',
};

const INTEGRALES_PISOS: DistrictNotes = {
  'Ciutat Vella':
    'Casco histórico y el Born: fincas antiguas, a menudo con protección. Qué se puede abrir y cómo circular materiales se decide con el régimen real del inmueble.',
  "l'Eixample":
    'Manzana Cerdà y patios de luces: redistribuir suele ser unir estancias a patio o a fachada. Tabiques vs estructura se mira antes del primer derribo.',
  'Nou Barris':
    'Muchos bloques de segunda mitad del XX: instalaciones originales al límite y redistribuciones completas de 70–90 m² son encargos habituales.',
  'Sant Martí':
    'Del Clot consolidado al Poblenou y Diagonal Mar: stock antiguo vs promociones nuevas. El 22@ es más productivo que tipología de piso residencial.',
};

const REHABILITACION_CASAS: DistrictNotes = {
  'Ciutat Vella':
    'Unifamiliares y plantas bajas con patio: envolvente y cubierta chocan con protección y vecinos. Andamio y residuos se planifican con el régimen del inmueble.',
  'Sarrià-Sant Gervasi':
    'Pendientes, jardines y fincas mixtas: andamios y grúa puntual son habituales. La visita fija acceso de obra antes del alcance de cubierta.',
  'Horta-Guinardó':
    'Desniveles y casas de tipología mixta: patologías de humedad y acceso en pendiente mandan el orden de partidas (envolvente vs interior).',
  'Sant Martí':
    'Del tejido antiguo al frente marítimo: casa vs promo nueva no se planifican igual. Diagnóstico de cubierta y fachada antes de acabados.',
};

const INTERIORISMO: DistrictNotes = {
  "l'Eixample":
    'Proyectos de unir estancias a patio: contrastamos mediciones del estudio con forjado real antes de demoler según el layout.',
  Gràcia:
    'Calles estrechas: entregas de acabados finos se reservan con franja. Protegemos la intención del plano frente a la logística de barrio.',
  'Sarrià-Sant Gervasi':
    'Accesos irregulares afectan plazos de materiales especiales. Lo integramos en el planning para no romper la secuencia del diseño.',
  'Sant Martí':
    'Poblenou y promos nuevas vs stock antiguo: el mismo plano no se construye igual. Lo explicitamos con el estudio antes de gremios.',
};

const COCINAS: DistrictNotes = {
  'Ciutat Vella':
    'Cocinas en finca antigua: bajantes y huecos irregulares mandan el replanteo. Materiales y runa salen con franjas cortas de carga.',
  "l'Eixample":
    'Abrir cocina a estar o patio es el encargo tipo. Tabique vs estructura y régimen de obras se cierran antes del primer derribo.',
  Gràcia:
    'Calles estrechas: alicatado y mobiliario llegan con ventana de descarga. Sin logística cerrada, la obra de cocina se estira.',
  'Nou Barris':
    'Cocinas en bloques de décadas centrales: instalaciones al límite son habituales. Presupuesto separa obra húmeda de montaje.',
};

const BANOS: DistrictNotes = {
  'Ciutat Vella':
    'Baños en finca antigua: bajantes compartidos y espesores irregulares. Replanteo de desagües antes de romper alicatado.',
  "l'Eixample":
    'Reformas de baño sin tocar el resto del piso son habituales. Aun así confirmamos régimen municipal si movemos inodoro o ducha.',
  'Sants-Montjuïc':
    'Comunidades densas: ruido de demoliciones de baño se concentra en franjas cortas. Runa no queda en portal ni vía.',
  'Nou Barris':
    'Baños de bloques de décadas centrales: fontanería original suele ir en el mismo alcance que el alicatado. Lo separamos en partidas.',
};

const SALONES: DistrictNotes = {
  "l'Eixample":
    'Unir salón a cocina o a patio de luces es el patrón. Estructura y trámite se cierran antes de hablar solo de acabados.',
  Gràcia:
    'Calles estrechas: entregas de suelos y cristaleras con franja. Protegemos portal mientras dura la reforma del salón.',
  'Sarrià-Sant Gervasi':
    'Acceso de tarimas y tableros por pendiente. La logística del material define jornadas tanto como el diseño del estar.',
  'Sant Andreu':
    'Salón-comedor hacia cocina abierta es pedido habitual. Si hay derribo, el alcance ya no es “solo salón”: lo dejamos escrito.',
};

const HABITACIONES: DistrictNotes = {
  "l'Eixample":
    'Habitaciones a patio o a calle: electricidad y armarios empotrados son el núcleo. Redistribuir varios dormitorios puede subir de régimen.',
  'Sarrià-Sant Gervasi':
    'Hemos ejecutado empapelado y pladur en este distrito: prueba real de barrio, no plantilla automática para todo el municipio.',
  Gràcia:
    'Acceso estrecho para tableros de armario. Medimos huecos reales; el montaje no improvisa cortes en el portal.',
  'Nou Barris':
    'Encargos de pintar/empapelar varias habitaciones en el mismo bloque de obra. Unificamos logística y dejamos perímetro claro.',
};

const TERRAZAS: DistrictNotes = {
  'Ciutat Vella':
    'Balcones y terrazas en finca histórica: fachada y comunidad limitan cerramientos. Primero viabilidad, luego solado.',
  "l'Eixample":
    'Balcones de manzana Cerdà y patios: impermeabilización y pendiente hacia el piso inferior mandan antes del gres nuevo.',
  'Nou Barris':
    'Terrazas de bloques de décadas centrales: filtraciones habituales. No cambiamos solado sin mirar la lámina.',
  'Sant Martí':
    'Frente marítimo y Diagonal Mar: exposición y viento pesan en anclajes. Poblenou antiguo se diagnostica aparte.',
};

const RECIBIDORES: DistrictNotes = {
  "l'Eixample":
    'Recibidores hacia pasillo largo: suelo y pintura unificados son el encargo tipo. Abrir al salón ya cambia el alcance.',
  Gràcia:
    'Calles peatonales: entrega de mueble de hall con franja corta. Polvo de obra acotado para no ensuciar escalera comunitaria.',
  'Sant Andreu':
    'Hall + pasillo en el mismo bloque de suelos/pintura es habitual. El presupuesto deja el perímetro de entrada explícito.',
  'Sant Martí':
    'Promos vs stock antiguo: el recibidor cambia de altura y carpintería. Medimos antes de pedir mueble a medida o de tienda.',
};

const NOTES_BY_SERVICE: Record<string, DistrictNotes> = {
  'montaje-muebles-cocinas': MONTAJE,
  'reformas-integrales-pisos': INTEGRALES_PISOS,
  'rehabilitacion-casas': REHABILITACION_CASAS,
  'interiorismo-colaboracion': INTERIORISMO,
  'reformas-cocinas': COCINAS,
  'reformas-banos': BANOS,
  'reformas-salones': SALONES,
  'reformas-habitaciones': HABITACIONES,
  'reformas-terrazas-balcones': TERRAZAS,
  'reformas-recibidores': RECIBIDORES,
};

/**
 * Packs (técnicos / comerciales) register notes here before calling
 * `barcelonaGeoDistricts` — avoids circular imports with content modules.
 */
export function registerBarcelonaDistrictNotes(
  notesByService: Record<string, DistrictNotes>,
): void {
  Object.assign(NOTES_BY_SERVICE, notesByService);
}

export function barcelonaGeoDistricts(
  serviceSlug: string,
  meta: { title: string; intro: string; includeBarrios?: boolean },
): NonNullable<GeoPageContent['districts']> {
  const notes = NOTES_BY_SERVICE[serviceSlug];
  if (!notes) {
    throw new Error(`Missing Barcelona geo district notes for ${serviceSlug}`);
  }
  return {
    title: meta.title,
    intro: meta.intro,
    items: withBarcelonaDistrictNotes(notes, {
      includeBarrios: meta.includeBarrios,
    }),
  };
}

export function barcelonaGeoDistrictServiceSlugs(): string[] {
  return Object.keys(NOTES_BY_SERVICE);
}
