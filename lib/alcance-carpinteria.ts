/**
 * Body + summary for leaf `carpinteria`.
 * Spec: docs/alcance-proyecto/carpinteria.md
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

export const CARPINTERIA_SLUG = 'carpinteria' as const;
export const CARPINTERIA_SERVICE_LABEL = 'Carpintería';

export const CARPINTERIA_SERVICE_META: AlcanceServiceMeta = {
  slug: CARPINTERIA_SLUG,
  label: CARPINTERIA_SERVICE_LABEL,
  path: `/alcance-proyecto/${CARPINTERIA_SLUG}`,
};

export type CarpinteriaTrabajoTipo =
  | 'puertas'
  | 'parquet'
  | 'armarios'
  | 'a-medida'
  | 'varios'
  | 'no-lo-se'
  | '';

export type CarpinteriaAporte =
  | 'cliente'
  | 'reformix'
  | 'mixto'
  | 'no-lo-se'
  | '';

export type CarpinteriaRetirada =
  | 'no-aplica'
  | 'retirar'
  | 'retirar-y-desescombro'
  | 'dejar'
  | 'no-lo-se'
  | '';

export type CarpinteriaParquetDetalle =
  | 'laminado'
  | 'madera'
  | 'con-rodapie'
  | 'no-aplica'
  | 'no-lo-se'
  | '';

export type CarpinteriaNumPuertas =
  | '1-3'
  | '4-8'
  | 'mas-8'
  | 'no-aplica'
  | 'no-lo-se'
  | '';

export type CarpinteriaTamanoModo =
  | 'm2-aprox'
  | 'no-aplica'
  | 'adjunto'
  | 'medir-visita'
  | '';

export type CarpinteriaViviendaHabitada =
  | 'si'
  | 'no'
  | 'parcial'
  | 'no-lo-se'
  | '';

export interface AlcanceCarpinteriaPayload {
  trabajoTipo: CarpinteriaTrabajoTipo;
  aporte: CarpinteriaAporte;
  retirada: CarpinteriaRetirada;
  parquetDetalle: CarpinteriaParquetDetalle;
  numPuertas: CarpinteriaNumPuertas;
  tamanoModo: CarpinteriaTamanoModo;
  tamanoValor?: string;
  viviendaHabitada: CarpinteriaViviendaHabitada;
  ascensor: 'si' | 'no' | 'no-lo-se' | '';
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

export const EMPTY_CARPINTERIA_PAYLOAD: AlcanceCarpinteriaPayload = {
  trabajoTipo: '',
  aporte: '',
  retirada: '',
  parquetDetalle: '',
  numPuertas: '',
  tamanoModo: '',
  viviendaHabitada: '',
  ascensor: '',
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

export type CarpinteriaDraftAnswers = Omit<
  AlcanceCarpinteriaPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  puertas: 'Puertas',
  parquet: 'Parquet / suelo',
  armarios: 'Armarios',
  'a-medida': 'A medida',
  varios: 'Varios',
  cliente: 'Cliente',
  reformix: 'Reformix',
  mixto: 'Mixto',
  'no-aplica': 'No aplica',
  retirar: 'Retirar',
  'retirar-y-desescombro': 'Retirar + desescombro',
  dejar: 'Dejar',
  laminado: 'Laminado',
  madera: 'Madera',
  'con-rodapie': 'Con rodapié',
  '1-3': '1–3',
  '4-8': '4–8',
  'mas-8': 'Más de 8',
  'm2-aprox': 'm² aproximados',
  adjunto: 'Adjunto plano / croquis',
  'medir-visita': 'Medir en visita',
  parcial: 'Parcial',
  'no-lo-se': 'No lo sé',
  no: 'No',
  si: 'Sí',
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

export function showsCarpinteriaParquetDetalle(
  trabajoTipo: CarpinteriaTrabajoTipo,
): boolean {
  return trabajoTipo === 'parquet' || trabajoTipo === 'varios';
}

export function showsCarpinteriaNumPuertas(
  trabajoTipo: CarpinteriaTrabajoTipo,
): boolean {
  return trabajoTipo === 'puertas' || trabajoTipo === 'varios';
}

export function needsCarpinteriaTamanoValor(
  tamanoModo: CarpinteriaTamanoModo,
): boolean {
  return tamanoModo === 'm2-aprox';
}

export function habitadaFromViviendaCarpinteria(
  value: CarpinteriaViviendaHabitada,
): AlcanceCarpinteriaPayload['habitada'] {
  if (value === 'si') return 'si';
  if (value === 'no') return 'no';
  if (value === 'parcial') return 'a-ratos';
  return '';
}

export function validateCarpinteriaAlcancePayload(
  data: AlcanceCarpinteriaPayload,
): string | null {
  if (!data.trabajoTipo || !data.aporte || !data.retirada) {
    return 'Completa el tipo de carpintería.';
  }
  if (!data.tamanoModo || !data.viviendaHabitada || !data.ascensor) {
    return 'Completa escala y condiciones de obra.';
  }
  if (
    needsCarpinteriaTamanoValor(data.tamanoModo) &&
    !data.tamanoValor?.trim()
  ) {
    return 'Indica los m² aproximados.';
  }

  const withHabitada: AlcanceCarpinteriaPayload = {
    ...data,
    habitada:
      data.habitada || habitadaFromViviendaCarpinteria(data.viviendaHabitada),
  };
  const obraError = validateAlcanceObraCore(withHabitada);
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildCarpinteriaPendiente(
  data: AlcanceCarpinteriaPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const pushIfNoSe = (value: string, text: string) => {
    if (value === 'no-lo-se') pending.push(`${text}: no lo sé`);
  };

  pushIfNoSe(data.trabajoTipo, 'Tipo de carpintería');
  pushIfNoSe(data.aporte, 'Aporte material');

  if (data.aporte === 'cliente') {
    pending.push('Material cliente: pedir packing list');
  }
  if (data.trabajoTipo === 'armarios') {
    pending.push('Armarios: valorar montaje kit');
  }
  if (data.retirada === 'retirar-y-desescombro') {
    pending.push('Retirada + desescombro: contenedor');
  }
  if (data.tamanoModo === 'adjunto' && fileNames.length === 0) {
    pending.push('Indicó adjunto, pero no hay archivos');
  }
  if (data.tamanoModo === 'medir-visita' && fileNames.length === 0) {
    pending.push('Medir en visita y sin fotos adjuntas');
  }

  return pending;
}

export function buildCarpinteriaReviewSections(
  data: AlcanceCarpinteriaPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const tamano =
    needsCarpinteriaTamanoValor(data.tamanoModo) && data.tamanoValor?.trim()
      ? `${label(data.tamanoModo)}: ${data.tamanoValor.trim()}`
      : label(data.tamanoModo);

  const trabajoRows: AlcanceReviewRow[] = [
    { label: '¿Qué carpintería?', value: label(data.trabajoTipo) },
    { label: '¿Quién aporta el material?', value: label(data.aporte) },
    { label: 'Lo antiguo', value: label(data.retirada) },
  ];
  if (showsCarpinteriaParquetDetalle(data.trabajoTipo) && data.parquetDetalle) {
    trabajoRows.push({
      label: 'Detalle parquet / suelo',
      value: label(data.parquetDetalle),
    });
  }
  if (showsCarpinteriaNumPuertas(data.trabajoTipo) && data.numPuertas) {
    trabajoRows.push({
      label: 'Nº puertas aprox.',
      value: label(data.numPuertas),
    });
  }

  const obra = formatAlcanceObraAddress(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const obraRows: AlcanceReviewRow[] = [
    { label: 'Dirección obra', value: obra || '—' },
  ];
  if (mapsUrl) {
    obraRows.push({
      label: 'Google Maps',
      value: 'Abrir en Maps',
      href: mapsUrl,
    });
  }
  obraRows.push(
    { label: 'Urgencia', value: label(data.urgencia) },
    { label: 'Horario', value: label(data.horario) },
    { label: '¿Se vive en la vivienda?', value: label(data.habitada) },
  );

  const escalaRows: AlcanceReviewRow[] = [
    { label: 'Escala de suelo', value: tamano },
    { label: '¿Se vive en casa?', value: label(data.viviendaHabitada) },
    { label: 'Ascensor', value: label(data.ascensor) },
  ];
  if (data.notas?.trim()) {
    escalaRows.push({ label: 'Nota crítica', value: data.notas.trim() });
  }

  return [
    {
      id: 'trabajo',
      title: 'Trabajo',
      step: 0,
      rows: [...trabajoRows, ...obraRows],
    },
    { id: 'escala', title: 'Escala', step: 1, rows: escalaRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildCarpinteriaSummaryHtml(
  data: AlcanceCarpinteriaPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = CARPINTERIA_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildCarpinteriaReviewSections(data, fileNames),
    pendiente: buildCarpinteriaPendiente(data, fileNames),
    meta,
  });
}

export function buildCarpinteriaSummaryTelegramHtml(
  data: AlcanceCarpinteriaPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = CARPINTERIA_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildCarpinteriaReviewSections(data, fileNames),
    pendiente: buildCarpinteriaPendiente(data, fileNames),
    meta,
  });
}

export function buildCarpinteriaVCard(
  data: AlcanceCarpinteriaPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = CARPINTERIA_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toCarpinteriaDraftAnswers(
  data: AlcanceCarpinteriaPayload,
): CarpinteriaDraftAnswers {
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

export function mergeCarpinteriaDraftAnswers(
  answers: Partial<CarpinteriaDraftAnswers>,
): AlcanceCarpinteriaPayload {
  return {
    ...EMPTY_CARPINTERIA_PAYLOAD,
    ...answers,
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}