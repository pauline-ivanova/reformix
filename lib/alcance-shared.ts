/**
 * Shared alcance shell: contact/obra fields, files, Maps/tel helpers.
 * Per-service body lives in alcance-summary (montaje) and future modules.
 * Canon: docs/alcance-proyecto/notes.md
 */

import { getMunicipioSuggestionNames } from './zonas/cities';
import { getAlcanceEntry } from './alcance-registry';

export const MAX_ALCANCE_FILES = 5;
export const MAX_ALCANCE_FILE_BYTES = 10 * 1024 * 1024;

export const ALCANCE_ALLOWED_MIME = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
  'image/heic',
  'image/heif',
] as const;

/** Service-area towns for native `<datalist>` — from `lib/zonas` city registry. */
export const ALCANCE_MUNICIPIO_SUGGESTIONS = getMunicipioSuggestionNames();

export type AlcanceContactFields = {
  nombre: string;
  apellidos: string;
  phone: string;
  email?: string;
  privacyConsent: boolean;
};

export type AlcanceObraFields = {
  direccion: string;
  codigoPostal: string;
  municipio: string;
  urgencia: 'sin-prisa' | '2-4-semanas' | 'urgente' | '';
  horario: 'laboral' | 'tardes-fds' | 'a-convenir' | 'no-lo-se' | '';
  habitada: 'si' | 'no' | 'a-ratos' | '';
};

/** Meta for subject / vCard / Telegram headers. */
export type AlcanceServiceMeta = {
  slug: string;
  label: string;
  path: string;
};

export function isAlcanceMimeAllowed(mime: string): boolean {
  const normalized = mime.toLowerCase().trim();
  return (ALCANCE_ALLOWED_MIME as readonly string[]).includes(normalized);
}

export function isValidCodigoPostalES(cp: string): boolean {
  return /^\d{5}$/.test(cp.trim());
}

/** Prefix match for native typeahead — empty / short query → no dropdown. */
export function filterMunicipioSuggestions(
  query: string,
  limit = 6,
): string[] {
  const q = query.trim().toLocaleLowerCase('es');
  if (q.length < 2) return [];
  const matches: string[] = [];
  for (const city of ALCANCE_MUNICIPIO_SUGGESTIONS) {
    if (city.toLocaleLowerCase('es').startsWith(q)) {
      matches.push(city);
      if (matches.length >= limit) break;
    }
  }
  return matches;
}

export function alcanceFullName(
  data: Pick<AlcanceContactFields, 'nombre' | 'apellidos'>,
): string {
  return `${data.nombre.trim()} ${data.apellidos.trim()}`.trim();
}

/**
 * Build a `tel:` href for ops (email / clients that link URIs).
 * ES mobiles without country code → +34.
 */
export function buildAlcanceTelHref(phone: string): string | null {
  const raw = phone.trim();
  if (!raw) return null;
  const cleaned = raw.replace(/[\s\-().]/g, '');
  let digits = cleaned.startsWith('+') ? cleaned.slice(1) : cleaned;
  digits = digits.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) return null;
  if (!cleaned.startsWith('+') && digits.length === 9 && /^[679]/.test(digits)) {
    digits = `34${digits}`;
  }
  return `tel:+${digits}`;
}

/** E.164-ish display for Telegram auto-link (+346… / international). */
export function formatAlcancePhoneE164(phone: string): string | null {
  const href = buildAlcanceTelHref(phone);
  if (!href) return null;
  return href.slice('tel:'.length);
}

export function formatAlcanceObraAddress(
  data: Pick<AlcanceObraFields, 'direccion' | 'codigoPostal' | 'municipio'>,
): string {
  const street = data.direccion.trim();
  const cp = data.codigoPostal.trim();
  const city = data.municipio.trim();
  const locality = [cp, city].filter(Boolean).join(' ');
  return [street, locality].filter(Boolean).join(', ');
}

/** Search URL so ops can open the obra in Google Maps in one tap. */
export function buildAlcanceMapsSearchUrl(
  data: Pick<AlcanceObraFields, 'direccion' | 'codigoPostal' | 'municipio'>,
): string | null {
  const query = [formatAlcanceObraAddress(data), 'España']
    .filter(Boolean)
    .join(', ');
  if (!query.replace(/España|,|\s/g, '')) return null;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function buildAlcanceEmailSubject(
  fullName: string,
  serviceLabel: string,
): string {
  const safe = fullName.trim() || 'Cliente';
  return `Alcance proyecto — ${serviceLabel} — ${safe}`;
}

export function alcanceVCardFilename(
  nombre: string,
  apellidos: string,
): string {
  const slug = alcanceFullName({ nombre, apellidos })
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase()
    .slice(0, 40);
  return `contacto-${slug || 'lead'}.vcf`;
}

/** Shared Contacto step validation (ES copy). */
export function validateAlcanceContact(
  data: AlcanceContactFields,
): string | null {
  if (!data.nombre?.trim() || data.nombre.trim().length < 2 || data.nombre.length > 80) {
    return 'El nombre debe tener entre 2 y 80 caracteres.';
  }
  if (
    !data.apellidos?.trim() ||
    data.apellidos.trim().length < 2 ||
    data.apellidos.length > 120
  ) {
    return 'Los apellidos deben tener entre 2 y 120 caracteres.';
  }
  if (!data.phone?.trim()) {
    return 'El teléfono es obligatorio.';
  }
  const cleanedPhone = data.phone.replace(/[\s\-()]/g, '');
  if (cleanedPhone.startsWith('+')) {
    if (cleanedPhone.length < 8 || cleanedPhone.length > 18) {
      return 'Por favor, introduce un número de teléfono válido.';
    }
    if (!/^\d{7,15}$/.test(cleanedPhone.slice(1))) {
      return 'Por favor, introduce un número de teléfono válido.';
    }
  } else if (!/^\d{7,15}$/.test(cleanedPhone)) {
    return 'Por favor, introduce un número de teléfono válido.';
  }

  if (!data.email?.trim()) {
    return 'El email es obligatorio.';
  }
  if (data.email.length > 255 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return 'Por favor, introduce un email válido.';
  }

  if (!data.privacyConsent) {
    return 'Debes aceptar el tratamiento de datos para continuar.';
  }

  return null;
}

/** Shared obra address + schedule fields (not medidas / ascensor). */
export function validateAlcanceObraCore(data: AlcanceObraFields): string | null {
  if (!data.direccion?.trim() || data.direccion.trim().length < 5) {
    return 'Indica la dirección de la obra (calle y número).';
  }
  if (!isValidCodigoPostalES(data.codigoPostal || '')) {
    return 'Introduce un código postal válido (5 dígitos).';
  }
  if (!data.municipio?.trim()) {
    return 'El municipio es obligatorio.';
  }
  if (!data.urgencia || !data.horario || !data.habitada) {
    return 'Completa urgencia, horario y ocupación.';
  }
  return null;
}

/**
 * Resolve questionnaire service from payload.
 * Missing `service` → montaje (backward compatible with live form).
 * Unknown slug → error message for API 400.
 */
export function resolveAlcanceServiceMeta(
  service?: string | null,
): { ok: true; meta: AlcanceServiceMeta } | { ok: false; error: string } {
  const slug = (service || 'montaje-muebles-cocinas').trim();
  const entry = getAlcanceEntry(slug);
  if (!entry) {
    return {
      ok: false,
      error: 'Servicio de cuestionario no reconocido.',
    };
  }
  return {
    ok: true,
    meta: {
      slug: entry.slug,
      label: entry.label,
      path: entry.path,
    },
  };
}

/** All 28 leaf bodies are wired in `alcance-body-dispatch.ts`. */
const IMPLEMENTED_ALCANCE_BODIES = new Set([
  'montaje-muebles-cocinas',
  'reformas-cocinas',
  'reformas-banos',
  'pintura-interior',
  'instalacion-papel-pintado',
  'pladur',
  'alicatado',
  'reformas-integrales-pisos',
  'reformas-salones',
  'reformas-habitaciones',
  'reformas-terrazas-balcones',
  'reformas-recibidores',
  'rehabilitacion-casas',
  'interiorismo-colaboracion',
  'ventanas',
  'aislamiento-termico-acustico',
  'fontaneria',
  'electricidad',
  'calefaccion-climatizacion',
  'carpinteria',
  'albanileria',
  'impermeabilizaciones',
  'reformas-oficinas',
  'locales-comerciales-retail',
  'restaurantes-bares',
  'clinicas-centros-sanitarios',
  'gimnasios-centros-deportivos',
  'hoteles-alojamientos',
]);

export function isAlcanceBodyImplemented(slug: string): boolean {
  return IMPLEMENTED_ALCANCE_BODIES.has(slug);
}
