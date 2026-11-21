/**
 * Body + summary for leaf `hoteles-alojamientos`.
 * Spec: docs/alcance-proyecto/hoteles-alojamientos.md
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

export const HOTELES_SLUG = 'hoteles-alojamientos' as const;
export const HOTELES_SERVICE_LABEL = 'Hoteles y alojamientos';

export const HOTELES_SERVICE_META: AlcanceServiceMeta = {
  slug: HOTELES_SLUG,
  label: HOTELES_SERVICE_LABEL,
  path: `/alcance-proyecto/${HOTELES_SLUG}`,
};

export interface AlcanceHotelesPayload {
  zonas:
    | 'habitaciones'
    | 'comunes'
    | 'habitaciones-y-comunes'
    | 'integral'
    | 'parcial'
    | 'no-lo-se'
    | '';
  operacion: 'por-plantas' | 'cierre-parcial' | 'cierre-total' | 'no-lo-se' | '';
  numHab: '1-10' | '11-30' | '31-80' | 'mas-80' | 'no-aplica' | 'no-lo-se' | '';
  banosHab:
    | 'no-tocar'
    | 'solo-acabados'
    | 'sanitarios'
    | 'integral-bano'
    | 'no-aplica'
    | 'no-lo-se'
    | '';
  materiales: 'reformix' | 'cliente' | 'mixto' | 'no-lo-se' | '';
  plazo: 'si-cerrada' | 'flexible' | 'no-lo-se' | '';
  plano: 'si-adjunto' | 'visita' | 'no-lo-se' | '';
  horario:
    | 'dia'
    | 'noche'
    | 'mixto'
    | 'sin-huespedes'
    | 'no-lo-se'
    | '';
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

export const EMPTY_HOTELES_PAYLOAD: AlcanceHotelesPayload = {
  zonas: '',
  operacion: '',
  numHab: '',
  banosHab: '',
  materiales: '',
  plazo: '',
  plano: '',
  horario: '',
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

export type HotelesDraftAnswers = Omit<
  AlcanceHotelesPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  habitaciones: 'Habitaciones',
  comunes: 'Zonas comunes',
  'habitaciones-y-comunes': 'Habitaciones y comunes',
  integral: 'Integral',
  parcial: 'Parcial',
  'no-lo-se': 'No lo sé',
  'por-plantas': 'Por plantas',
  'cierre-parcial': 'Cierre parcial',
  'cierre-total': 'Cierre total',
  '1-10': '1–10',
  '11-30': '11–30',
  '31-80': '31–80',
  'mas-80': 'Más de 80',
  'no-aplica': 'No aplica',
  'no-tocar': 'No tocar',
  'solo-acabados': 'Solo acabados',
  sanitarios: 'Sanitarios',
  'integral-bano': 'Baño integral',
  reformix: 'Reformix',
  cliente: 'Cliente',
  mixto: 'Mixto',
  'si-cerrada': 'Temporada cerrada',
  flexible: 'Flexible',
  'si-adjunto': 'Sí (adjunto)',
  visita: 'Medir en visita',
  dia: 'Horario diurno',
  noche: 'Noche',
  'sin-huespedes': 'Sin huéspedes',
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

function obraFields(data: AlcanceHotelesPayload): AlcanceObraFields {
  return {
    direccion: data.direccion,
    codigoPostal: data.codigoPostal,
    municipio: data.municipio,
    urgencia: data.urgencia,
    horario: data.horario as AlcanceObraFields['horario'],
    habitada: data.habitada,
  };
}

export function validateHotelesAlcancePayload(
  data: AlcanceHotelesPayload,
): string | null {
  if (
    !data.zonas ||
    !data.operacion ||
    !data.numHab ||
    !data.banosHab ||
    !data.materiales
  ) {
    return 'Completa el alcance del hotel.';
  }
  if (!data.plazo || !data.plano || !data.horario) {
    return 'Completa plazos y horario.';
  }

  const obraError = validateAlcanceObraCore(obraFields(data));
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildHotelesPendiente(
  data: AlcanceHotelesPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  if (data.banosHab === 'integral-bano') {
    pending.push('Baños habitación integral: oficios húmedos / visita');
  }
  if (data.operacion === 'por-plantas') {
    pending.push('Por plantas: logística hotel');
  }
  if (data.plazo === 'si-cerrada') {
    pending.push('Temporada cerrada: criticidad calendario');
  }
  if (data.plano === 'si-adjunto' && fileNames.length === 0) {
    pending.push('Indicó plano adjunto, pero no hay archivos');
  }
  return pending;
}

export function buildHotelesReviewSections(
  data: AlcanceHotelesPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const alcanceRows: AlcanceReviewRow[] = [
    { label: 'Zonas de obra', value: label(data.zonas) },
    { label: 'Operación durante obra', value: label(data.operacion) },
    { label: 'Nº habitaciones', value: label(data.numHab) },
    { label: 'Baños habitación', value: label(data.banosHab) },
    { label: 'Materiales', value: label(data.materiales) },
  ];

  const obra = formatAlcanceObraAddress(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const escalaRows: AlcanceReviewRow[] = [
    { label: 'Ventana temporada', value: label(data.plazo) },
    { label: 'Plano', value: label(data.plano) },
    { label: 'Horario con huéspedes', value: label(data.horario) },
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
    { id: 'alcance', title: 'Alcance hotel', step: 0, rows: alcanceRows },
    { id: 'escala', title: 'Plazos y obra', step: 1, rows: escalaRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildHotelesSummaryHtml(
  data: AlcanceHotelesPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = HOTELES_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildHotelesReviewSections(data, fileNames),
    pendiente: buildHotelesPendiente(data, fileNames),
    meta,
  });
}

export function buildHotelesSummaryTelegramHtml(
  data: AlcanceHotelesPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = HOTELES_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildHotelesReviewSections(data, fileNames),
    pendiente: buildHotelesPendiente(data, fileNames),
    meta,
  });
}

export function buildHotelesVCard(
  data: AlcanceHotelesPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = HOTELES_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toHotelesDraftAnswers(
  data: AlcanceHotelesPayload,
): HotelesDraftAnswers {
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

export function mergeHotelesDraftAnswers(
  answers: Partial<HotelesDraftAnswers>,
): AlcanceHotelesPayload {
  return {
    ...EMPTY_HOTELES_PAYLOAD,
    ...answers,
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}