/**
 * Body + summary for leaf `locales-comerciales-retail`.
 * Spec: docs/alcance-proyecto/locales-comerciales-retail.md
 */

import {
  buildAlcanceMapsSearchUrl,
  formatAlcanceObraAddress,
  validateAlcanceContact,
  validateAlcanceObraCore,
  type AlcanceObraFields,
  type AlcanceServiceMeta,
} from './alcance-shared';
import {
  buildAlcanceOpsEmailHtml,
  buildAlcanceOpsTelegramHtml,
  buildAlcanceOpsVCard,
  type AlcanceReviewRow,
  type AlcanceReviewSection,
} from './alcance-ops-summary';

export const LOCALES_SLUG = 'locales-comerciales-retail' as const;
export const LOCALES_SERVICE_LABEL = 'Locales comerciales y retail';

export const LOCALES_SERVICE_META: AlcanceServiceMeta = {
  slug: LOCALES_SLUG,
  label: LOCALES_SERVICE_LABEL,
  path: `/alcance-proyecto/${LOCALES_SLUG}`,
};

export interface AlcanceLocalesPayload {
  alcanceTipo:
    | 'integral'
    | 'imagen'
    | 'instalaciones'
    | 'solo-acabados'
    | 'no-lo-se'
    | '';
  cierre: 'pocos-dias' | '1-2-semanas' | 'mas' | 'por-fases' | 'no-lo-se' | '';
  focoImagen:
    | 'no-aplica'
    | 'escaparate'
    | 'mobiliario'
    | 'acabados-sala'
    | 'varios'
    | 'no-lo-se'
    | '';
  horario: 'dia' | 'noche-fds' | 'mixto' | 'no-lo-se' | '';
  diseno: 'externo' | 'reformix' | 'sin' | 'no-lo-se' | '';
  materiales: 'reformix' | 'cliente' | 'mixto' | 'no-lo-se' | '';
  metros: 'hasta-50' | '50-100' | '100-200' | 'mas-200' | 'no-lo-se' | '';
  plano: 'si-adjunto' | 'visita' | 'no-lo-se' | '';
  acceso: 'facil' | 'dificil' | 'horario-restringido' | 'no-lo-se' | '';
  notas?: string;
  direccion: string;
  codigoPostal: string;
  municipio: string;
  urgencia: 'sin-prisa' | '2-4-semanas' | 'urgente' | '';
  habitada: 'si' | 'no' | 'a-ratos' | '';
  nombre: string;
  apellidos: string;
  phone: string;
  email?: string;
  privacyConsent: boolean;
}

export const EMPTY_LOCALES_PAYLOAD: AlcanceLocalesPayload = {
  alcanceTipo: '',
  cierre: '',
  focoImagen: '',
  horario: '',
  diseno: '',
  materiales: '',
  metros: '',
  plano: '',
  acceso: '',
  direccion: '',
  codigoPostal: '',
  municipio: '',
  urgencia: '',
  habitada: '',
  nombre: '',
  apellidos: '',
  phone: '',
  email: '',
  privacyConsent: false,
};

export type LocalesDraftAnswers = Omit<
  AlcanceLocalesPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  integral: 'Integral',
  imagen: 'Imagen (escaparate / mobiliario / acabados)',
  instalaciones: 'Instalaciones',
  'solo-acabados': 'Solo acabados',
  'no-lo-se': 'No lo sé',
  'pocos-dias': 'Pocos días',
  '1-2-semanas': '1–2 semanas',
  mas: 'Más tiempo',
  'por-fases': 'Por fases',
  'no-aplica': 'No aplica',
  escaparate: 'Escaparate',
  mobiliario: 'Mobiliario',
  'acabados-sala': 'Acabados de sala',
  varios: 'Varios',
  dia: 'Horario diurno',
  'noche-fds': 'Noche / fines de semana',
  mixto: 'Mixto',
  externo: 'Estudio externo',
  reformix: 'Reformix',
  sin: 'Sin diseño',
  cliente: 'Cliente',
  'hasta-50': 'Hasta 50 m²',
  '50-100': '50–100 m²',
  '100-200': '100–200 m²',
  'mas-200': 'Más de 200 m²',
  'si-adjunto': 'Sí (adjunto)',
  visita: 'Medir en visita',
  facil: 'Fácil',
  dificil: 'Difícil',
  'horario-restringido': 'Horario restringido',
  si: 'Sí',
  no: 'No',
  'a-ratos': 'A ratos',
  'sin-prisa': 'Sin prisa',
  '2-4-semanas': '2–4 semanas',
  urgente: 'Urgente',
};

function label(value: string | undefined | null): string {
  if (!value) return '—';
  return LABELS[value] ?? value;
}

function obraFields(data: AlcanceLocalesPayload): AlcanceObraFields {
  return {
    direccion: data.direccion,
    codigoPostal: data.codigoPostal,
    municipio: data.municipio,
    urgencia: data.urgencia,
    horario: data.horario as AlcanceObraFields['horario'],
    habitada: data.habitada,
  };
}

export function validateLocalesAlcancePayload(
  data: AlcanceLocalesPayload,
): string | null {
  if (
    !data.alcanceTipo ||
    !data.cierre ||
    !data.focoImagen ||
    !data.horario ||
    !data.diseno ||
    !data.materiales
  ) {
    return 'Completa el alcance del local.';
  }
  if (!data.metros || !data.plano || !data.acceso) {
    return 'Completa escala y acceso.';
  }

  const obraError = validateAlcanceObraCore(obraFields(data));
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildLocalesPendiente(
  data: AlcanceLocalesPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  if (data.cierre === 'pocos-dias') {
    pending.push('Cierre corto: obra intensiva / noche');
  }
  if (data.focoImagen === 'escaparate') {
    pending.push('Escaparate: carpintería / vidrio');
  }
  if (data.alcanceTipo === 'instalaciones') {
    pending.push('Solo instalaciones: coordinar oficios');
  }
  if (data.plano === 'si-adjunto' && fileNames.length === 0) {
    pending.push('Indicó plano adjunto, pero no hay archivos');
  }
  return pending;
}

export function buildLocalesReviewSections(
  data: AlcanceLocalesPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const alcanceRows: AlcanceReviewRow[] = [
    { label: 'Tipo de reforma', value: label(data.alcanceTipo) },
    { label: 'Cierre aceptable', value: label(data.cierre) },
    { label: 'Foco de imagen', value: label(data.focoImagen) },
    { label: 'Horario obra', value: label(data.horario) },
    { label: 'Diseño', value: label(data.diseno) },
    { label: 'Materiales', value: label(data.materiales) },
  ];

  const obra = formatAlcanceObraAddress(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const escalaRows: AlcanceReviewRow[] = [
    { label: 'm² aprox.', value: label(data.metros) },
    { label: 'Plano', value: label(data.plano) },
    { label: 'Acceso carga', value: label(data.acceso) },
    { label: 'Dirección obra', value: obra || '—' },
  ];
  if (mapsUrl) {
    escalaRows.push({
      label: 'Google Maps',
      value: 'Abrir en Maps',
      href: mapsUrl,
    });
  }
  escalaRows.push(
    { label: 'Urgencia', value: label(data.urgencia) },
    { label: '¿Espacio en uso?', value: label(data.habitada) },
  );
  if (data.notas?.trim()) {
    escalaRows.push({ label: 'Notas', value: data.notas.trim() });
  }

  return [
    { id: 'alcance', title: 'Alcance retail', step: 0, rows: alcanceRows },
    { id: 'escala', title: 'Escala y obra', step: 1, rows: escalaRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildLocalesSummaryHtml(
  data: AlcanceLocalesPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = LOCALES_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildLocalesReviewSections(data, fileNames),
    pendiente: buildLocalesPendiente(data, fileNames),
    meta,
  });
}

export function buildLocalesSummaryTelegramHtml(
  data: AlcanceLocalesPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = LOCALES_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildLocalesReviewSections(data, fileNames),
    pendiente: buildLocalesPendiente(data, fileNames),
    meta,
  });
}

export function buildLocalesVCard(
  data: AlcanceLocalesPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = LOCALES_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toLocalesDraftAnswers(
  data: AlcanceLocalesPayload,
): LocalesDraftAnswers {
  const {
    nombre: _n,
    apellidos: _a,
    phone: _p,
    email: _e,
    privacyConsent: _c,
    ...rest
  } = data;
  return rest;
}

export function mergeLocalesDraftAnswers(
  answers: Partial<LocalesDraftAnswers>,
): AlcanceLocalesPayload {
  return {
    ...EMPTY_LOCALES_PAYLOAD,
    ...answers,
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}