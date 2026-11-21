/**
 * Dispatch alcance body validate + summary builders by service slug.
 */

import {
  buildAislamientoSummaryHtml,
  buildAislamientoSummaryTelegramHtml,
  buildAislamientoVCard,
  validateAislamientoAlcancePayload,
} from './alcance-aislamiento';
import {
  buildAlbanileriaSummaryHtml,
  buildAlbanileriaSummaryTelegramHtml,
  buildAlbanileriaVCard,
  validateAlbanileriaAlcancePayload,
} from './alcance-albanileria';
import {
  buildAlicatadoSummaryHtml,
  buildAlicatadoSummaryTelegramHtml,
  buildAlicatadoVCard,
  validateAlicatadoAlcancePayload,
} from './alcance-alicatado';
import {
  buildBanosSummaryHtml,
  buildBanosSummaryTelegramHtml,
  buildBanosVCard,
  validateBanosAlcancePayload,
} from './alcance-banos';
import {
  buildCalefaccionSummaryHtml,
  buildCalefaccionSummaryTelegramHtml,
  buildCalefaccionVCard,
  validateCalefaccionAlcancePayload,
} from './alcance-calefaccion';
import {
  buildCarpinteriaSummaryHtml,
  buildCarpinteriaSummaryTelegramHtml,
  buildCarpinteriaVCard,
  validateCarpinteriaAlcancePayload,
} from './alcance-carpinteria';
import {
  buildCasasSummaryHtml,
  buildCasasSummaryTelegramHtml,
  buildCasasVCard,
  validateCasasAlcancePayload,
} from './alcance-casas';
import {
  buildClinicasSummaryHtml,
  buildClinicasSummaryTelegramHtml,
  buildClinicasVCard,
  validateClinicasAlcancePayload,
} from './alcance-clinicas';
import {
  buildCocinasSummaryHtml,
  buildCocinasSummaryTelegramHtml,
  buildCocinasVCard,
  validateCocinasAlcancePayload,
} from './alcance-cocinas';
import {
  buildElectricidadSummaryHtml,
  buildElectricidadSummaryTelegramHtml,
  buildElectricidadVCard,
  validateElectricidadAlcancePayload,
} from './alcance-electricidad';
import {
  buildFontaneriaSummaryHtml,
  buildFontaneriaSummaryTelegramHtml,
  buildFontaneriaVCard,
  validateFontaneriaAlcancePayload,
} from './alcance-fontaneria';
import {
  buildGimnasiosSummaryHtml,
  buildGimnasiosSummaryTelegramHtml,
  buildGimnasiosVCard,
  validateGimnasiosAlcancePayload,
} from './alcance-gimnasios';
import {
  buildHabitacionesSummaryHtml,
  buildHabitacionesSummaryTelegramHtml,
  buildHabitacionesVCard,
  validateHabitacionesAlcancePayload,
} from './alcance-habitaciones';
import {
  buildHotelesSummaryHtml,
  buildHotelesSummaryTelegramHtml,
  buildHotelesVCard,
  validateHotelesAlcancePayload,
} from './alcance-hoteles';
import {
  buildImpermeabilizacionesSummaryHtml,
  buildImpermeabilizacionesSummaryTelegramHtml,
  buildImpermeabilizacionesVCard,
  validateImpermeabilizacionesAlcancePayload,
} from './alcance-impermeabilizaciones';
import {
  buildIntegralesSummaryHtml,
  buildIntegralesSummaryTelegramHtml,
  buildIntegralesVCard,
  validateIntegralesAlcancePayload,
} from './alcance-integrales';
import {
  buildInteriorismoSummaryHtml,
  buildInteriorismoSummaryTelegramHtml,
  buildInteriorismoVCard,
  validateInteriorismoAlcancePayload,
} from './alcance-interiorismo';
import {
  buildLocalesSummaryHtml,
  buildLocalesSummaryTelegramHtml,
  buildLocalesVCard,
  validateLocalesAlcancePayload,
} from './alcance-locales';
import {
  buildOficinasSummaryHtml,
  buildOficinasSummaryTelegramHtml,
  buildOficinasVCard,
  validateOficinasAlcancePayload,
} from './alcance-oficinas';
import {
  buildPapelSummaryHtml,
  buildPapelSummaryTelegramHtml,
  buildPapelVCard,
  validatePapelAlcancePayload,
} from './alcance-papel';
import {
  buildPinturaSummaryHtml,
  buildPinturaSummaryTelegramHtml,
  buildPinturaVCard,
  validatePinturaAlcancePayload,
} from './alcance-pintura';
import {
  buildPladurSummaryHtml,
  buildPladurSummaryTelegramHtml,
  buildPladurVCard,
  validatePladurAlcancePayload,
} from './alcance-pladur';
import {
  buildRecibidoresSummaryHtml,
  buildRecibidoresSummaryTelegramHtml,
  buildRecibidoresVCard,
  validateRecibidoresAlcancePayload,
} from './alcance-recibidores';
import {
  buildRestaurantesSummaryHtml,
  buildRestaurantesSummaryTelegramHtml,
  buildRestaurantesVCard,
  validateRestaurantesAlcancePayload,
} from './alcance-restaurantes';
import {
  buildSalonesSummaryHtml,
  buildSalonesSummaryTelegramHtml,
  buildSalonesVCard,
  validateSalonesAlcancePayload,
} from './alcance-salones';
import type { AlcanceServiceMeta } from './alcance-shared';
import {
  alcanceFullName,
  buildAlcanceSummaryHtml,
  buildAlcanceSummaryTelegramHtml,
  buildAlcanceVCard,
  validateMontajeAlcancePayload,
} from './alcance-summary';
import {
  buildTerrazasSummaryHtml,
  buildTerrazasSummaryTelegramHtml,
  buildTerrazasVCard,
  validateTerrazasAlcancePayload,
} from './alcance-terrazas';
import {
  buildVentanasSummaryHtml,
  buildVentanasSummaryTelegramHtml,
  buildVentanasVCard,
  validateVentanasAlcancePayload,
} from './alcance-ventanas';

export type AlcanceBuiltSummary = {
  telegramHtml: string;
  emailHtml: string;
  vcard: string;
  fullName: string;
  nombre: string;
  apellidos: string;
};

type Contactish = {
  nombre: string;
  apellidos: string;
};

type Handler = (
  payload: Record<string, unknown>,
  fileNames: string[],
  meta: AlcanceServiceMeta,
) => { ok: true; summary: AlcanceBuiltSummary } | { ok: false; error: string };

function wrap<T extends Contactish>(
  validate: (data: T) => string | null,
  telegram: (data: T, files: string[], meta: AlcanceServiceMeta) => string,
  email: (data: T, files: string[], meta: AlcanceServiceMeta) => string,
  vcard: (data: T, at: Date, meta: AlcanceServiceMeta) => string,
): Handler {
  return (payload, fileNames, meta) => {
    const data = payload as unknown as T;
    const validationError = validate(data);
    if (validationError) return { ok: false, error: validationError };
    return {
      ok: true,
      summary: {
        telegramHtml: telegram(data, fileNames, meta),
        emailHtml: email(data, fileNames, meta),
        vcard: vcard(data, new Date(), meta),
        fullName: alcanceFullName(data),
        nombre: data.nombre,
        apellidos: data.apellidos,
      },
    };
  };
}

const HANDLERS: Record<string, Handler> = {
  'montaje-muebles-cocinas': wrap(
    validateMontajeAlcancePayload,
    buildAlcanceSummaryTelegramHtml,
    buildAlcanceSummaryHtml,
    buildAlcanceVCard,
  ),
  'reformas-cocinas': wrap(
    validateCocinasAlcancePayload,
    buildCocinasSummaryTelegramHtml,
    buildCocinasSummaryHtml,
    buildCocinasVCard,
  ),
  'reformas-banos': wrap(
    validateBanosAlcancePayload,
    buildBanosSummaryTelegramHtml,
    buildBanosSummaryHtml,
    buildBanosVCard,
  ),
  'pintura-interior': wrap(
    validatePinturaAlcancePayload,
    buildPinturaSummaryTelegramHtml,
    buildPinturaSummaryHtml,
    buildPinturaVCard,
  ),
  'instalacion-papel-pintado': wrap(
    validatePapelAlcancePayload,
    buildPapelSummaryTelegramHtml,
    buildPapelSummaryHtml,
    buildPapelVCard,
  ),
  pladur: wrap(
    validatePladurAlcancePayload,
    buildPladurSummaryTelegramHtml,
    buildPladurSummaryHtml,
    buildPladurVCard,
  ),
  alicatado: wrap(
    validateAlicatadoAlcancePayload,
    buildAlicatadoSummaryTelegramHtml,
    buildAlicatadoSummaryHtml,
    buildAlicatadoVCard,
  ),
  'reformas-integrales-pisos': wrap(
    validateIntegralesAlcancePayload,
    buildIntegralesSummaryTelegramHtml,
    buildIntegralesSummaryHtml,
    buildIntegralesVCard,
  ),
  'reformas-salones': wrap(
    validateSalonesAlcancePayload,
    buildSalonesSummaryTelegramHtml,
    buildSalonesSummaryHtml,
    buildSalonesVCard,
  ),
  'reformas-habitaciones': wrap(
    validateHabitacionesAlcancePayload,
    buildHabitacionesSummaryTelegramHtml,
    buildHabitacionesSummaryHtml,
    buildHabitacionesVCard,
  ),
  'reformas-terrazas-balcones': wrap(
    validateTerrazasAlcancePayload,
    buildTerrazasSummaryTelegramHtml,
    buildTerrazasSummaryHtml,
    buildTerrazasVCard,
  ),
  'reformas-recibidores': wrap(
    validateRecibidoresAlcancePayload,
    buildRecibidoresSummaryTelegramHtml,
    buildRecibidoresSummaryHtml,
    buildRecibidoresVCard,
  ),
  'rehabilitacion-casas': wrap(
    validateCasasAlcancePayload,
    buildCasasSummaryTelegramHtml,
    buildCasasSummaryHtml,
    buildCasasVCard,
  ),
  'interiorismo-colaboracion': wrap(
    validateInteriorismoAlcancePayload,
    buildInteriorismoSummaryTelegramHtml,
    buildInteriorismoSummaryHtml,
    buildInteriorismoVCard,
  ),
  ventanas: wrap(
    validateVentanasAlcancePayload,
    buildVentanasSummaryTelegramHtml,
    buildVentanasSummaryHtml,
    buildVentanasVCard,
  ),
  'aislamiento-termico-acustico': wrap(
    validateAislamientoAlcancePayload,
    buildAislamientoSummaryTelegramHtml,
    buildAislamientoSummaryHtml,
    buildAislamientoVCard,
  ),
  fontaneria: wrap(
    validateFontaneriaAlcancePayload,
    buildFontaneriaSummaryTelegramHtml,
    buildFontaneriaSummaryHtml,
    buildFontaneriaVCard,
  ),
  electricidad: wrap(
    validateElectricidadAlcancePayload,
    buildElectricidadSummaryTelegramHtml,
    buildElectricidadSummaryHtml,
    buildElectricidadVCard,
  ),
  'calefaccion-climatizacion': wrap(
    validateCalefaccionAlcancePayload,
    buildCalefaccionSummaryTelegramHtml,
    buildCalefaccionSummaryHtml,
    buildCalefaccionVCard,
  ),
  carpinteria: wrap(
    validateCarpinteriaAlcancePayload,
    buildCarpinteriaSummaryTelegramHtml,
    buildCarpinteriaSummaryHtml,
    buildCarpinteriaVCard,
  ),
  albanileria: wrap(
    validateAlbanileriaAlcancePayload,
    buildAlbanileriaSummaryTelegramHtml,
    buildAlbanileriaSummaryHtml,
    buildAlbanileriaVCard,
  ),
  impermeabilizaciones: wrap(
    validateImpermeabilizacionesAlcancePayload,
    buildImpermeabilizacionesSummaryTelegramHtml,
    buildImpermeabilizacionesSummaryHtml,
    buildImpermeabilizacionesVCard,
  ),
  'reformas-oficinas': wrap(
    validateOficinasAlcancePayload,
    buildOficinasSummaryTelegramHtml,
    buildOficinasSummaryHtml,
    buildOficinasVCard,
  ),
  'locales-comerciales-retail': wrap(
    validateLocalesAlcancePayload,
    buildLocalesSummaryTelegramHtml,
    buildLocalesSummaryHtml,
    buildLocalesVCard,
  ),
  'restaurantes-bares': wrap(
    validateRestaurantesAlcancePayload,
    buildRestaurantesSummaryTelegramHtml,
    buildRestaurantesSummaryHtml,
    buildRestaurantesVCard,
  ),
  'clinicas-centros-sanitarios': wrap(
    validateClinicasAlcancePayload,
    buildClinicasSummaryTelegramHtml,
    buildClinicasSummaryHtml,
    buildClinicasVCard,
  ),
  'gimnasios-centros-deportivos': wrap(
    validateGimnasiosAlcancePayload,
    buildGimnasiosSummaryTelegramHtml,
    buildGimnasiosSummaryHtml,
    buildGimnasiosVCard,
  ),
  'hoteles-alojamientos': wrap(
    validateHotelesAlcancePayload,
    buildHotelesSummaryTelegramHtml,
    buildHotelesSummaryHtml,
    buildHotelesVCard,
  ),
};

export function isAlcanceBodySlugImplemented(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(HANDLERS, slug);
}

export function listImplementedAlcanceBodySlugs(): string[] {
  return Object.keys(HANDLERS);
}

export function dispatchAlcanceBody(
  slug: string,
  payload: Record<string, unknown>,
  fileNames: string[],
  meta: AlcanceServiceMeta,
): { ok: true; summary: AlcanceBuiltSummary } | { ok: false; error: string } {
  const handler = HANDLERS[slug];
  if (!handler) {
    return {
      ok: false,
      error:
        'Este cuestionario aún no está disponible. Usa el enlace de la solicitud o WhatsApp.',
    };
  }
  return handler(payload, fileNames, meta);
}
