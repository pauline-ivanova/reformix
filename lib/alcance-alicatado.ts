/**
 * Body + summary for leaf `alicatado`.
 * Spec: docs/alcance-proyecto/alicatado.md
 */

import {
  buildAlcanceMapsSearchUrl,
  formatAlcanceObraAddress,
  validateAlcanceContact,
  validateAlcanceObraCore,
  type AlcanceServiceMeta,
} from './alcance-shared';
import {
  buildAlcanceOpsEmailHtml,
  buildAlcanceOpsTelegramHtml,
  buildAlcanceOpsVCard,
  type AlcanceReviewRow,
  type AlcanceReviewSection,
} from './alcance-ops-summary';

export const ALICATADO_SLUG = 'alicatado' as const;
export const ALICATADO_SERVICE_LABEL = 'Alicatado y solados';

export const ALICATADO_SERVICE_META: AlcanceServiceMeta = {
  slug: ALICATADO_SLUG,
  label: ALICATADO_SERVICE_LABEL,
  path: `/alcance-proyecto/${ALICATADO_SLUG}`,
};

export type AlicatadoSuperficie =
  | 'paredes'
  | 'suelo'
  | 'paredes-y-suelo'
  | 'no-lo-se'
  | '';

export type AlicatadoZona =
  | 'bano'
  | 'cocina'
  | 'ambas'
  | 'otra-seca'
  | 'no-lo-se'
  | '';

export type AlicatadoSoporte =
  | 'derribo-reformix'
  | 'derribo-cliente'
  | 'sobre-antiguo'
  | 'soporte-nuevo'
  | 'ya-retirado'
  | 'no-lo-se'
  | '';

export type AlicatadoImpermeab =
  | 'plato-ducha'
  | 'dudas-humedad'
  | 'no-necesaria'
  | 'no-aplica'
  | 'no-lo-se'
  | '';

export type AlicatadoFormato =
  | 'estandar'
  | 'gran-formato'
  | 'rectificado'
  | 'mosaico'
  | 'no-lo-se'
  | '';

export type AlicatadoAporte =
  | 'reformix'
  | 'cliente'
  | 'mixto'
  | 'no-lo-se'
  | '';

export type AlicatadoTamanoModo =
  | 'm2-aprox'
  | 'adjunto'
  | 'medir-visita'
  | '';

export interface AlcanceAlicatadoPayload {
  superficie: AlicatadoSuperficie;
  zona: AlicatadoZona;
  soporte: AlicatadoSoporte;
  impermeabilizacion: AlicatadoImpermeab;
  formato: AlicatadoFormato;
  aporteMaterial: AlicatadoAporte;
  tamanoModo: AlicatadoTamanoModo;
  tamanoValor?: string;
  ascensor: 'si' | 'no' | 'no-lo-se' | '';
  descarga: 'si' | 'no' | 'no-lo-se' | '';
  notas?: string;
  direccion: string;
  codigoPostal: string;
  municipio: string;
  urgencia: 'sin-prisa' | '2-4-semanas' | 'urgente' | '';
  horario: 'laboral' | 'tardes-fds' | 'a-convenir' | 'no-lo-se' | '';
  habitada: 'si' | 'no' | 'a-ratos' | '';
  nombre: string;
  apellidos: string;
  phone: string;
  email?: string;
  privacyConsent: boolean;
}

export const EMPTY_ALICATADO_PAYLOAD: AlcanceAlicatadoPayload = {
  superficie: '',
  zona: '',
  soporte: '',
  impermeabilizacion: '',
  formato: '',
  aporteMaterial: '',
  tamanoModo: '',
  ascensor: '',
  descarga: '',
  direccion: '',
  codigoPostal: '',
  municipio: '',
  urgencia: '',
  horario: '',
  habitada: '',
  nombre: '',
  apellidos: '',
  phone: '',
  email: '',
  privacyConsent: false,
};

export type AlicatadoDraftAnswers = Omit<
  AlcanceAlicatadoPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  paredes: 'Paredes',
  suelo: 'Suelo',
  'paredes-y-suelo': 'Paredes y suelo',
  'no-lo-se': 'No lo sé',
  bano: 'Baño',
  cocina: 'Cocina',
  ambas: 'Baño y cocina',
  'otra-seca': 'Otra zona seca',
  'derribo-reformix': 'Derribo Reformix (+ escombros)',
  'derribo-cliente': 'Derribo cliente',
  'sobre-antiguo': 'Sobre azulejo / suelo antiguo',
  'soporte-nuevo': 'Soporte nuevo (obra reciente)',
  'ya-retirado': 'Ya retirado',
  'plato-ducha': 'Plato de ducha / pendientes',
  'dudas-humedad': 'Dudas de humedad',
  'no-necesaria': 'No necesaria',
  'no-aplica': 'No aplica',
  estandar: 'Estándar',
  'gran-formato': 'Gran formato',
  rectificado: 'Rectificado',
  mosaico: 'Mosaico',
  reformix: 'Aporta Reformix',
  cliente: 'Aporta el cliente',
  mixto: 'Mixto',
  'm2-aprox': 'm² aproximados',
  adjunto: 'Adjunto plano / croquis',
  'medir-visita': 'Medir en visita',
  si: 'Sí',
  no: 'No',
  'a-ratos': 'A ratos',
  'sin-prisa': 'Sin prisa',
  '2-4-semanas': '2–4 semanas',
  urgente: 'Urgente',
  laboral: 'Horario laboral (L–V diurno)',
  'tardes-fds': 'Solo tardes / fines de semana',
  'a-convenir': 'A convenir',
};

function label(value: string | undefined | null): string {
  if (!value) return '—';
  return LABELS[value] ?? value;
}

export function validateAlicatadoAlcancePayload(
  data: AlcanceAlicatadoPayload,
): string | null {
  if (
    !data.superficie ||
    !data.zona ||
    !data.soporte ||
    !data.impermeabilizacion
  ) {
    return 'Completa el alcance y el soporte.';
  }
  if (
    !data.formato ||
    !data.aporteMaterial ||
    !data.tamanoModo ||
    !data.ascensor ||
    !data.descarga
  ) {
    return 'Completa material y medidas.';
  }
  if (data.tamanoModo === 'm2-aprox' && !data.tamanoValor?.trim()) {
    return 'Indica los m² aproximados.';
  }

  const obraError = validateAlcanceObraCore(data);
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildAlicatadoPendiente(
  data: AlcanceAlicatadoPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const pushIfNoSe = (value: string, text: string) => {
    if (value === 'no-lo-se') pending.push(`${text}: no lo sé`);
  };

  pushIfNoSe(data.superficie, 'Superficie');
  pushIfNoSe(data.zona, 'Zona');
  pushIfNoSe(data.soporte, 'Soporte');
  pushIfNoSe(data.formato, 'Formato');
  pushIfNoSe(data.aporteMaterial, 'Quién aporta material');

  if (data.soporte === 'sobre-antiguo') {
    pending.push('Sobre antiguo: validar adherencia / visita');
  }
  if (data.formato === 'gran-formato' || data.formato === 'rectificado') {
    pending.push('Gran formato / rectificado: más horas / nivelación');
  }
  if (data.zona === 'bano' && data.impermeabilizacion === 'plato-ducha') {
    pending.push('Baño + plato: sync leaf reformas-baños si hay obra');
  }
  if (
    data.tamanoModo !== 'm2-aprox' &&
    fileNames.length === 0
  ) {
    pending.push('Sin m² + sin fotos: pedir Documentos');
  }
  if (data.tamanoModo === 'adjunto' && fileNames.length === 0) {
    pending.push('Indicó adjunto, pero no hay archivos');
  }
  if (data.tamanoModo === 'medir-visita' && fileNames.length === 0) {
    pending.push('Medir en visita y sin fotos adjuntas');
  }

  return pending;
}

export function buildAlicatadoReviewSections(
  data: AlcanceAlicatadoPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const tamano =
    data.tamanoModo === 'm2-aprox' && data.tamanoValor?.trim()
      ? `${label(data.tamanoModo)}: ${data.tamanoValor.trim()}`
      : label(data.tamanoModo);

  const alcanceRows: AlcanceReviewRow[] = [
    { label: 'Qué alicatar', value: label(data.superficie) },
    { label: 'Zona', value: label(data.zona) },
    { label: 'Soporte actual', value: label(data.soporte) },
    { label: 'Impermeabilización', value: label(data.impermeabilizacion) },
  ];

  const obra = formatAlcanceObraAddress(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const medidasRows: AlcanceReviewRow[] = [
    { label: 'Formato', value: label(data.formato) },
    { label: 'Quién aporta material', value: label(data.aporteMaterial) },
    { label: 'Superficie', value: tamano },
    { label: 'Ascensor', value: label(data.ascensor) },
    { label: 'Descarga', value: label(data.descarga) },
    { label: 'Dirección obra', value: obra || '—' },
  ];
  if (mapsUrl) {
    medidasRows.push({
      label: 'Google Maps',
      value: 'Abrir en Maps',
      href: mapsUrl,
    });
  }
  medidasRows.push(
    { label: 'Urgencia', value: label(data.urgencia) },
    { label: 'Horario', value: label(data.horario) },
    { label: '¿Se vive en la vivienda?', value: label(data.habitada) },
  );
  if (data.notas?.trim()) {
    medidasRows.push({ label: 'Nota crítica', value: data.notas.trim() });
  }

  return [
    { id: 'alcance', title: 'Alcance y soporte', step: 0, rows: alcanceRows },
    { id: 'medidas', title: 'Material y medidas', step: 1, rows: medidasRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildAlicatadoSummaryHtml(
  data: AlcanceAlicatadoPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = ALICATADO_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildAlicatadoReviewSections(data, fileNames),
    pendiente: buildAlicatadoPendiente(data, fileNames),
    meta,
  });
}

export function buildAlicatadoSummaryTelegramHtml(
  data: AlcanceAlicatadoPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = ALICATADO_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildAlicatadoReviewSections(data, fileNames),
    pendiente: buildAlicatadoPendiente(data, fileNames),
    meta,
  });
}

export function buildAlicatadoVCard(
  data: AlcanceAlicatadoPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = ALICATADO_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toAlicatadoDraftAnswers(
  data: AlcanceAlicatadoPayload,
): AlicatadoDraftAnswers {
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

export function mergeAlicatadoDraftAnswers(
  answers: Partial<AlicatadoDraftAnswers>,
): AlcanceAlicatadoPayload {
  return {
    ...EMPTY_ALICATADO_PAYLOAD,
    ...answers,
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}
