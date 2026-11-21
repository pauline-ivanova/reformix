/**
 * Body + summary for leaf `reformas-habitaciones`.
 * Spec: docs/alcance-proyecto/reformas-habitaciones.md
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

export const HABITACIONES_SLUG = 'reformas-habitaciones' as const;
export const HABITACIONES_SERVICE_LABEL = 'Reformas de habitaciones';

export const HABITACIONES_SERVICE_META: AlcanceServiceMeta = {
  slug: HABITACIONES_SLUG,
  label: HABITACIONES_SERVICE_LABEL,
  path: `/alcance-proyecto/${HABITACIONES_SLUG}`,
};

export type HabitacionesTamanoModo = 'm2-aprox' | 'adjunto' | 'medir-visita' | '';

export type HabitacionesViviendaHabitada =
  | 'si'
  | 'no'
  | 'por-habitaciones'
  | 'no-lo-se'
  | '';

export interface AlcanceHabitacionesPayload {
  numHab: '1' | '2' | '3+' | 'no-lo-se' | '';
  alcanceTipo:
    | 'acabados'
    | 'armario-foco'
    | 'acabados-y-armario'
    | 'solo-suelo'
    | 'no-lo-se'
    | '';
  armario:
    | 'no'
    | 'a-medida'
    | 'pladur-nicho'
    | 'kit-cliente'
    | 'no-lo-se'
    | '';
  suelo: 'mantener' | 'cambiar' | 'nivelar-y-cambiar' | 'no-lo-se' | '';
  aislamiento:
    | 'no'
    | 'trasdosado-acustico'
    | 'trasdosado-termico'
    | 'solo-juntas-ventana'
    | 'no-lo-se'
    | '';
  materiales: 'reformix' | 'cliente' | 'mixto' | 'no-lo-se' | '';
  tamanoModo: HabitacionesTamanoModo;
  tamanoValor?: string;
  ilum: 'mantener' | 'mas-puntos' | 'cambiar-completo' | 'no-lo-se' | '';
  viviendaHabitada: HabitacionesViviendaHabitada;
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

export const EMPTY_HABITACIONES_PAYLOAD: AlcanceHabitacionesPayload = {
  numHab: '',
  alcanceTipo: '',
  armario: '',
  suelo: '',
  aislamiento: '',
  materiales: '',
  tamanoModo: '',
  ilum: '',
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

export type HabitacionesDraftAnswers = Omit<
  AlcanceHabitacionesPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  '1': '1',
  '2': '2',
  '3+': '3 o más',
  'no-lo-se': 'No lo sé',
  acabados: 'Acabados (pintura/suelo/luz)',
  'armario-foco': 'Armario empotrado como foco',
  'acabados-y-armario': 'Acabados y armario',
  'solo-suelo': 'Solo suelo',
  no: 'No',
  'a-medida': 'A medida',
  'pladur-nicho': 'Nicho pladur',
  'kit-cliente': 'Kit cliente (montar)',
  mantener: 'Mantener',
  cambiar: 'Cambiar',
  'nivelar-y-cambiar': 'Nivelar y cambiar',
  'trasdosado-acustico': 'Trasdosado acústico',
  'trasdosado-termico': 'Trasdosado térmico',
  'solo-juntas-ventana': 'Solo juntas de ventana',
  reformix: 'Reformix',
  cliente: 'Cliente',
  mixto: 'Mixto',
  'm2-aprox': 'm² aproximados',
  adjunto: 'Adjunto plano / croquis',
  'medir-visita': 'Medir en visita',
  'mas-puntos': 'Más puntos de luz',
  'cambiar-completo': 'Cambiar iluminación completa',
  si: 'Sí',
  'por-habitaciones': 'Por habitaciones',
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

export function habitadaFromVivienda(
  value: HabitacionesViviendaHabitada,
): AlcanceHabitacionesPayload['habitada'] {
  if (value === 'si') return 'si';
  if (value === 'no') return 'no';
  if (value === 'por-habitaciones' || value === 'no-lo-se') return 'a-ratos';
  return '';
}

export function needsTamanoValor(tamanoModo: HabitacionesTamanoModo): boolean {
  return tamanoModo === 'm2-aprox';
}

export function validateHabitacionesAlcancePayload(
  data: AlcanceHabitacionesPayload,
): string | null {
  if (
    !data.numHab ||
    !data.alcanceTipo ||
    !data.armario ||
    !data.suelo ||
    !data.aislamiento ||
    !data.materiales
  ) {
    return 'Completa el alcance de las habitaciones.';
  }
  if (
    !data.tamanoModo ||
    !data.ilum ||
    !data.viviendaHabitada ||
    !data.ascensor
  ) {
    return 'Completa medidas y condiciones de obra.';
  }
  if (needsTamanoValor(data.tamanoModo) && !data.tamanoValor?.trim()) {
    return 'Indica los m² aproximados.';
  }

  const withHabitada: AlcanceHabitacionesPayload = {
    ...data,
    habitada: data.habitada || habitadaFromVivienda(data.viviendaHabitada),
  };
  const obraError = validateAlcanceObraCore(withHabitada);
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildHabitacionesPendiente(
  data: AlcanceHabitacionesPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const pushIfNoSe = (value: string, text: string) => {
    if (value === 'no-lo-se') pending.push(`${text}: no lo sé`);
  };

  pushIfNoSe(data.armario, 'Armario');
  pushIfNoSe(data.aislamiento, 'Aislamiento');

  if (data.armario === 'kit-cliente') {
    pending.push('Kit cliente: posible handoff montaje muebles');
  }
  if (
    data.aislamiento === 'trasdosado-acustico' ||
    data.aislamiento === 'trasdosado-termico'
  ) {
    pending.push('Trasdosado: sync pladur / aislamiento');
  }
  if (data.armario === 'a-medida') {
    pending.push('Armario a medida: carpintería');
  }
  if (data.tamanoModo === 'adjunto' && fileNames.length === 0) {
    pending.push('Indicó adjunto, pero no hay archivos');
  }
  if (data.tamanoModo === 'medir-visita' && fileNames.length === 0) {
    pending.push('Medir en visita y sin fotos adjuntas');
  }

  return pending;
}

export function buildHabitacionesReviewSections(
  data: AlcanceHabitacionesPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const tamano =
    needsTamanoValor(data.tamanoModo) && data.tamanoValor?.trim()
      ? `${label(data.tamanoModo)}: ${data.tamanoValor.trim()}`
      : label(data.tamanoModo);

  const alcanceRows: AlcanceReviewRow[] = [
    { label: 'Nº habitaciones', value: label(data.numHab) },
    { label: 'Tipo de reforma', value: label(data.alcanceTipo) },
    { label: 'Armario empotrado', value: label(data.armario) },
    { label: 'Suelo', value: label(data.suelo) },
    { label: 'Aislamiento', value: label(data.aislamiento) },
    { label: 'Materiales', value: label(data.materiales) },
  ];

  const obra = formatAlcanceObraAddress(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const medidasRows: AlcanceReviewRow[] = [
    { label: 'Tamaño', value: tamano },
    { label: 'Iluminación', value: label(data.ilum) },
    { label: 'Durante la obra', value: label(data.viviendaHabitada) },
    { label: 'Ascensor', value: label(data.ascensor) },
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
    {
      label: '¿Se vive en la vivienda?',
      value: label(data.habitada || habitadaFromVivienda(data.viviendaHabitada)),
    },
  );
  if (data.notas?.trim()) {
    medidasRows.push({ label: 'Nota crítica', value: data.notas.trim() });
  }

  return [
    {
      id: 'alcance',
      title: 'Alcance habitaciones',
      step: 0,
      rows: alcanceRows,
    },
    { id: 'medidas', title: 'Medidas y obra', step: 1, rows: medidasRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildHabitacionesSummaryHtml(
  data: AlcanceHabitacionesPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = HABITACIONES_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildHabitacionesReviewSections(data, fileNames),
    pendiente: buildHabitacionesPendiente(data, fileNames),
    meta,
  });
}

export function buildHabitacionesSummaryTelegramHtml(
  data: AlcanceHabitacionesPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = HABITACIONES_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildHabitacionesReviewSections(data, fileNames),
    pendiente: buildHabitacionesPendiente(data, fileNames),
    meta,
  });
}

export function buildHabitacionesVCard(
  data: AlcanceHabitacionesPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = HABITACIONES_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toHabitacionesDraftAnswers(
  data: AlcanceHabitacionesPayload,
): HabitacionesDraftAnswers {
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

export function mergeHabitacionesDraftAnswers(
  answers: Partial<HabitacionesDraftAnswers>,
): AlcanceHabitacionesPayload {
  return {
    ...EMPTY_HABITACIONES_PAYLOAD,
    ...answers,
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}