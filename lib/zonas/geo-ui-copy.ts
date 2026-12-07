/** Buyer-facing UI copy shared by geo-service landings (kept testable). */

import {
  WORK_AREAS_H2_TECNICOS,
  COMMERCIAL_H2_TECNICOS,
  LOCAL_CUES_H2_TECNICOS,
} from './geo-content-barcelona-tecnicos';
import {
  WORK_AREAS_H2_COMERCIALES,
  COMMERCIAL_H2_COMERCIALES,
  LOCAL_CUES_H2_COMERCIALES,
} from './geo-content-barcelona-comerciales';
import { getLeafServiceBySlug } from './leaf-services';

export function geoTrustFeatures(cityName: string) {
  return [
    {
      title: 'Presupuesto cerrado',
      description: `Precio fijado sobre el alcance acordado para este servicio en ${cityName}.`,
    },
    {
      title: 'Alcance por escrito',
      description:
        'Partidas, exclusiones y secuencia de obra documentadas antes de empezar.',
    },
    {
      title: `Plan en ${cityName}`,
      description:
        'Acceso, finca y trámite entran en el calendario desde el inicio — no a mitad de obra.',
    },
    {
      title: 'Garantía por escrito',
      description:
        'Entrega con limpieza de obra y garantía sobre lo ejecutado en el alcance.',
    },
  ];
}

/** City hub trust strip — city-wide, not one leaf service. */
export function hubTrustFeatures(cityName: string) {
  return [
    {
      title: 'Presupuesto cerrado',
      description: `Precio fijado sobre el alcance acordado para tu obra en ${cityName}.`,
    },
    {
      title: 'Alcance por escrito',
      description:
        'Partidas, exclusiones y secuencia de obra documentadas antes de empezar.',
    },
    {
      title: 'Planificación local',
      description: `Acceso, finca y trámite en ${cityName} entran en el calendario desde el inicio — no a mitad de obra.`,
    },
    {
      title: 'Garantía por escrito',
      description:
        'Entrega con limpieza de obra y garantía sobre lo ejecutado en el alcance.',
    },
  ];
}

/**
 * Strong service×city H2 — Spanish grammar per leaf (not raw label dump).
 * Fallback only for leaves without an editorial map entry.
 */
const WORK_AREAS_H2: Record<string, (city: string) => string> = {
  'montaje-muebles-cocinas': (c) =>
    `Qué incluye el montaje de muebles y cocinas en ${c}`,
  'reformas-integrales-pisos': (c) =>
    `Qué incluye la reforma integral de pisos en ${c}`,
  'rehabilitacion-casas': (c) =>
    `Qué incluye la rehabilitación de casas en ${c}`,
  'interiorismo-colaboracion': (c) =>
    `Qué incluye la ejecución de interiorismo en ${c}`,
  'reformas-cocinas': (c) => `Qué incluye la reforma de cocina en ${c}`,
  'reformas-banos': (c) => `Qué incluye la reforma de baño en ${c}`,
  'reformas-salones': (c) => `Qué incluye la reforma de salón en ${c}`,
  'reformas-habitaciones': (c) =>
    `Qué incluye la reforma de habitaciones en ${c}`,
  'reformas-terrazas-balcones': (c) =>
    `Qué incluye la reforma de terrazas y balcones en ${c}`,
  'reformas-recibidores': (c) =>
    `Qué incluye la reforma de recibidor en ${c}`,
  ...WORK_AREAS_H2_TECNICOS,
  ...WORK_AREAS_H2_COMERCIALES,
};

/**
 * Price-factors H2 — leaf-tint only (no city).
 * Strong service×city lives in workAreas; commercial must not repeat it.
 */
const COMMERCIAL_H2: Record<string, (city: string) => string> = {
  'montaje-muebles-cocinas': () => `De qué depende el precio del montaje`,
  'reformas-integrales-pisos': () =>
    `Qué cambia el coste de una reforma integral`,
  'rehabilitacion-casas': () =>
    `Factores que mueven el precio de rehabilitar una casa`,
  'interiorismo-colaboracion': () =>
    `Qué pesa en el presupuesto al ejecutar interiorismo`,
  'reformas-cocinas': () => `De qué depende el precio de una cocina`,
  'reformas-banos': () => `Qué mueve el presupuesto de un baño`,
  'reformas-salones': () => `Qué cambia el coste de reformar un salón`,
  'reformas-habitaciones': () =>
    `De qué depende el precio de una habitación`,
  'reformas-terrazas-balcones': () =>
    `Qué pesa en el presupuesto de una terraza`,
  'reformas-recibidores': () =>
    `Cuándo sube el precio de un recibidor`,
  ...COMMERCIAL_H2_TECNICOS,
  ...COMMERCIAL_H2_COMERCIALES,
};

/** Entities strip H2 — leaf-tint (+ soft city); no barrio/licencia promises. */
const LOCAL_CUES_H2: Record<string, (city: string) => string> = {
  'montaje-muebles-cocinas': (c) => `Entrega y residuos en ${c}`,
  'reformas-integrales-pisos': (c) => `Trámite y tipología en ${c}`,
  'rehabilitacion-casas': (c) => `Trámite y solar en ${c}`,
  'interiorismo-colaboracion': (c) => `Coordinación con el estudio en ${c}`,
  'reformas-cocinas': (c) => `Trámite y materiales en ${c}`,
  'reformas-banos': (c) => `Ruido, tipología y materiales en ${c}`,
  'reformas-salones': (c) => `Tipología y horarios en ${c}`,
  'reformas-habitaciones': (c) => `Acabados y tipología en ${c}`,
  'reformas-terrazas-balcones': (c) => `Fachada y régimen en ${c}`,
  'reformas-recibidores': (c) => `Entrada, portal y polvo en ${c}`,
  ...LOCAL_CUES_H2_TECNICOS,
  ...LOCAL_CUES_H2_COMERCIALES,
};

export function geoWorkAreasTitle(serviceSlug: string, cityName: string): string {
  const mapped = WORK_AREAS_H2[serviceSlug];
  if (mapped) return mapped(cityName);
  return `Qué incluye este servicio en ${cityName}`;
}

/** Fallback when a page has no `workAreasIntro` — keep generic (any leaf). */
export function geoWorkAreasSubtitle(): string {
  return 'Las partidas centrales que suelen entrar en el alcance de este servicio.';
}

export function geoWorkAreasPillarCta(_serviceLabel: string): string {
  return 'Ver página del servicio';
}

export function geoCommercialSectionTitle(
  serviceSlug: string,
  cityName: string,
): string {
  const mapped = COMMERCIAL_H2[serviceSlug];
  if (mapped) return mapped(cityName);
  return `Alcance y finca en ${cityName}`;
}

export function geoCommercialSectionSubtitle(): string {
  return 'Cuándo encaja este tipo de obra y qué condiciona la ejecución en el edificio concreto.';
}

export function geoLocalCuesTitle(serviceSlug: string, cityName: string): string {
  const mapped = LOCAL_CUES_H2[serviceSlug];
  if (mapped) return mapped(cityName);
  return `Condiciones de obra en ${cityName}`;
}

/**
 * Local-cues strip subtitle. Comerciales talk about locales/actividad, not vivienda.
 * Buyer prose — not a checklist of editorial factors.
 */
export function geoLocalCuesSubtitle(serviceSlug?: string): string {
  const groupId = serviceSlug
    ? getLeafServiceBySlug(serviceSlug)?.groupId
    : undefined;
  if (groupId === 'comerciales') {
    return 'Qué cambia el plan: el trámite, el tipo de local y cómo entra y sale el material.';
  }
  return 'Qué cambia el plan: el trámite, la tipología de vivienda y cómo entra y sale el material.';
}

export function geoProjectsSubtitle(cityName: string): string {
  return `Obras documentadas en ${cityName} para este servicio.`;
}

/** City hub proyectos teaser — municipio-wide, not one leaf. */
export function hubProjectsSubtitle(cityName: string): string {
  return `Obras documentadas en ${cityName}. Más casos en el archivo de proyectos.`;
}

export function geoDistrictsTitle(_serviceLabel: string, cityName: string): string {
  return `Cobertura por distritos en ${cityName}`;
}

export function geoDistrictsIntro(cityName: string): string {
  return `Trabajamos en los distritos de ${cityName}. Cada zona tiene un ritmo de finca y tipología distintos.`;
}

/** Awkward raw-label H2: "Qué incluye reformas de…" (plural dump). */
export function isAwkwardWorkAreasTitle(title: string): boolean {
  return /^qu[eé] incluye reformas\b/i.test(title.trim());
}
