/**
 * Body + summary for leaf `aislamiento-termico-acustico`.
 * Spec: docs/alcance-proyecto/aislamiento-termico-acustico.md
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

export const AISLAMIENTO_SLUG = 'aislamiento-termico-acustico' as const;
export const AISLAMIENTO_SERVICE_LABEL = 'Aislamiento térmico y acústico';

export const AISLAMIENTO_SERVICE_META: AlcanceServiceMeta = {
  slug: AISLAMIENTO_SLUG,
  label: AISLAMIENTO_SERVICE_LABEL,
  path: `/alcance-proyecto/${AISLAMIENTO_SLUG}`,
};

export type AislamientoObjetivo =
  | 'termico'
  | 'acustico'
  | 'ambos'
  | 'no-lo-se'
  | '';

export type AislamientoMetodo =
  | 'trasdosado-interior'
  | 'sate-exterior'
  | 'asesorar'
  | 'no-lo-se'
  | '';

export type AislamientoCondensacion =
  | 'no'
  | 'manchas-actuales'
  | 'dudas'
  | 'ya-tratado'
  | 'no-lo-se'
  | '';

export type AislamientoZona =
  | 'fachada'
  | 'medianera'
  | 'techo'
  | 'suelo'
  | 'estancias';

export type AislamientoPerdidaEspacio =
  | 'si'
  | 'poco'
  | 'no'
  | 'no-lo-se'
  | '';

export type AislamientoTamanoModo =
  | 'm2-aprox'
  | 'num-estancias'
  | 'adjunto'
  | 'medir-visita'
  | '';

export type AislamientoViviendaHabitada =
  | 'si'
  | 'no'
  | 'parcial'
  | 'no-lo-se'
  | '';

export type AislamientoTipoInmueble =
  | 'piso'
  | 'casa'
  | 'local'
  | 'no-lo-se'
  | '';

export interface AlcanceAislamientoPayload {
  objetivo: AislamientoObjetivo;
  metodo: AislamientoMetodo;
  condensacion: AislamientoCondensacion;
  zonas: AislamientoZona[];
  perdidaEspacio: AislamientoPerdidaEspacio;
  tamanoModo: AislamientoTamanoModo;
  tamanoValor?: string;
  viviendaHabitada: AislamientoViviendaHabitada;
  tipoInmueble: AislamientoTipoInmueble;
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

export const EMPTY_AISLAMIENTO_PAYLOAD: AlcanceAislamientoPayload = {
  objetivo: '',
  metodo: '',
  condensacion: '',
  zonas: [],
  perdidaEspacio: '',
  tamanoModo: '',
  viviendaHabitada: '',
  tipoInmueble: '',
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

export type AislamientoDraftAnswers = Omit<
  AlcanceAislamientoPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  termico: 'Térmico',
  acustico: 'Acústico',
  ambos: 'Térmico y acústico',
  'trasdosado-interior': 'Trasdosado interior',
  'sate-exterior': 'SATE exterior',
  asesorar: 'Asesorarme',
  'manchas-actuales': 'Manchas actuales',
  dudas: 'Dudas',
  'ya-tratado': 'Ya tratado',
  fachada: 'Fachada',
  medianera: 'Medianera',
  techo: 'Techo',
  suelo: 'Suelo',
  estancias: 'Estancias',
  poco: 'Poco',
  'm2-aprox': 'm² aproximados',
  'num-estancias': 'Nº de estancias',
  adjunto: 'Adjunto plano / croquis',
  'medir-visita': 'Medir en visita',
  parcial: 'Parcial',
  piso: 'Piso',
  casa: 'Casa',
  local: 'Local',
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

export function habitadaFromViviendaAislamiento(
  value: AislamientoViviendaHabitada,
): AlcanceAislamientoPayload['habitada'] {
  if (value === 'si') return 'si';
  if (value === 'no') return 'no';
  if (value === 'parcial') return 'a-ratos';
  return '';
}

export function needsAislamientoTamanoValor(
  tamanoModo: AislamientoTamanoModo,
): boolean {
  return tamanoModo === 'm2-aprox' || tamanoModo === 'num-estancias';
}

export function validateAislamientoAlcancePayload(
  data: AlcanceAislamientoPayload,
): string | null {
  if (
    !data.objetivo ||
    !data.metodo ||
    !data.condensacion ||
    !data.perdidaEspacio
  ) {
    return 'Completa el objetivo y el método.';
  }
  if (!data.tamanoModo || !data.viviendaHabitada || !data.tipoInmueble) {
    return 'Completa medidas y el inmueble.';
  }
  if (
    needsAislamientoTamanoValor(data.tamanoModo) &&
    !data.tamanoValor?.trim()
  ) {
    return 'Indica el valor aproximado (m² o nº estancias).';
  }

  const withHabitada: AlcanceAislamientoPayload = {
    ...data,
    habitada:
      data.habitada || habitadaFromViviendaAislamiento(data.viviendaHabitada),
  };
  const obraError = validateAlcanceObraCore(withHabitada);
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildAislamientoPendiente(
  data: AlcanceAislamientoPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const pushIfNoSe = (value: string, text: string) => {
    if (value === 'no-lo-se') pending.push(`${text}: no lo sé`);
  };

  pushIfNoSe(data.objetivo, 'Objetivo');
  pushIfNoSe(data.metodo, 'Método');
  pushIfNoSe(data.condensacion, 'Condensación');

  if (data.condensacion === 'manchas-actuales') {
    pending.push('Manchas: visita — no cerrar a ciegas');
  }
  if (data.metodo === 'sate-exterior' && data.tipoInmueble === 'casa') {
    pending.push('SATE + casa: sync rehabilitación');
  }
  if (data.metodo === 'trasdosado-interior' && data.perdidaEspacio === 'no') {
    pending.push('Trasdosado + no perder espacio: alinear expectativa');
  }
  if (data.tamanoModo === 'adjunto' && fileNames.length === 0) {
    pending.push('Indicó adjunto, pero no hay archivos');
  }
  if (data.tamanoModo === 'medir-visita' && fileNames.length === 0) {
    pending.push('Medir en visita y sin fotos adjuntas');
  }

  return pending;
}

export function buildAislamientoReviewSections(
  data: AlcanceAislamientoPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const zonas =
    data.zonas.length > 0 ? data.zonas.map((z) => label(z)).join(', ') : '—';
  const tamano =
    needsAislamientoTamanoValor(data.tamanoModo) && data.tamanoValor?.trim()
      ? `${label(data.tamanoModo)}: ${data.tamanoValor.trim()}`
      : label(data.tamanoModo);

  const objetivoRows: AlcanceReviewRow[] = [
    { label: '¿Qué buscáis mejorar?', value: label(data.objetivo) },
    { label: 'Método preferido', value: label(data.metodo) },
    { label: 'Condensación / moho', value: label(data.condensacion) },
    { label: 'Zonas a tratar', value: zonas },
    {
      label: '¿Aceptáis perder cm al interior?',
      value: label(data.perdidaEspacio),
    },
  ];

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

  const medidasRows: AlcanceReviewRow[] = [
    { label: 'Superficie', value: tamano },
    { label: '¿Se vive en casa?', value: label(data.viviendaHabitada) },
    { label: 'Inmueble', value: label(data.tipoInmueble) },
  ];
  if (data.notas?.trim()) {
    medidasRows.push({ label: 'Nota crítica', value: data.notas.trim() });
  }

  return [
    {
      id: 'objetivo',
      title: 'Objetivo',
      step: 0,
      rows: [...objetivoRows, ...obraRows],
    },
    { id: 'medidas', title: 'Medidas', step: 1, rows: medidasRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildAislamientoSummaryHtml(
  data: AlcanceAislamientoPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = AISLAMIENTO_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildAislamientoReviewSections(data, fileNames),
    pendiente: buildAislamientoPendiente(data, fileNames),
    meta,
  });
}

export function buildAislamientoSummaryTelegramHtml(
  data: AlcanceAislamientoPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = AISLAMIENTO_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildAislamientoReviewSections(data, fileNames),
    pendiente: buildAislamientoPendiente(data, fileNames),
    meta,
  });
}

export function buildAislamientoVCard(
  data: AlcanceAislamientoPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = AISLAMIENTO_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toAislamientoDraftAnswers(
  data: AlcanceAislamientoPayload,
): AislamientoDraftAnswers {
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

export function mergeAislamientoDraftAnswers(
  answers: Partial<AislamientoDraftAnswers>,
): AlcanceAislamientoPayload {
  return {
    ...EMPTY_AISLAMIENTO_PAYLOAD,
    ...answers,
    zonas: Array.isArray(answers.zonas) ? answers.zonas : [],
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}