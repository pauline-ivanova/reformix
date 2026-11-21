/**
 * Body + summary for leaf `albanileria`.
 * Spec: docs/alcance-proyecto/albanileria.md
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

export const ALBANILERIA_SLUG = 'albanileria' as const;
export const ALBANILERIA_SERVICE_LABEL = 'Albañilería';

export const ALBANILERIA_SERVICE_META: AlcanceServiceMeta = {
  slug: ALBANILERIA_SLUG,
  label: ALBANILERIA_SERVICE_LABEL,
  path: `/alcance-proyecto/${ALBANILERIA_SLUG}`,
};

export type AlbanileriaTrabajoTipo =
  | 'tabiques'
  | 'abrir-hueco'
  | 'derribo'
  | 'nivelacion'
  | 'revestir'
  | 'varios'
  | 'no-lo-se'
  | '';

export type AlbanileriaResiduos =
  | 'con-desescombro'
  | 'cliente-gestiona'
  | 'ya-retirado'
  | 'no-aplica'
  | 'no-lo-se'
  | '';

export type AlbanileriaOficios =
  | 'ninguno'
  | 'fontaneria'
  | 'electricidad'
  | 'ambos'
  | 'no-lo-se'
  | '';

export type AlbanileriaEstructura =
  | 'no'
  | 'posible'
  | 'si-confirmado'
  | 'no-lo-se'
  | '';

export type AlbanileriaMateriales =
  | 'reformix'
  | 'cliente'
  | 'mixto'
  | 'no-lo-se'
  | '';

export type AlbanileriaTamanoModo =
  | 'm2-aprox'
  | 'metros-lineales'
  | 'adjunto'
  | 'medir-visita'
  | '';

export type AlbanileriaViviendaHabitada =
  | 'si'
  | 'no'
  | 'parcial'
  | 'no-lo-se'
  | '';

export interface AlcanceAlbanileriaPayload {
  trabajoTipo: AlbanileriaTrabajoTipo;
  residuos: AlbanileriaResiduos;
  oficios: AlbanileriaOficios;
  estructura: AlbanileriaEstructura;
  materiales: AlbanileriaMateriales;
  tamanoModo: AlbanileriaTamanoModo;
  tamanoValor?: string;
  viviendaHabitada: AlbanileriaViviendaHabitada;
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

export const EMPTY_ALBANILERIA_PAYLOAD: AlcanceAlbanileriaPayload = {
  trabajoTipo: '',
  residuos: '',
  oficios: '',
  estructura: '',
  materiales: '',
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

export type AlbanileriaDraftAnswers = Omit<
  AlcanceAlbanileriaPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  tabiques: 'Tabiques',
  'abrir-hueco': 'Abrir hueco',
  derribo: 'Derribo',
  nivelacion: 'Nivelación',
  revestir: 'Revestir',
  varios: 'Varios',
  'con-desescombro': 'Con desescombro',
  'cliente-gestiona': 'Cliente gestiona',
  'ya-retirado': 'Ya retirado',
  'no-aplica': 'No aplica',
  ninguno: 'Ninguno',
  fontaneria: 'Fontanería',
  electricidad: 'Electricidad',
  ambos: 'Ambos',
  posible: 'Posible muro de carga',
  'si-confirmado': 'Sí, confirmado',
  reformix: 'Reformix',
  cliente: 'Cliente',
  mixto: 'Mixto',
  'm2-aprox': 'm² aproximados',
  'metros-lineales': 'Metros lineales',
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

export function needsAlbanileriaTamanoValor(
  tamanoModo: AlbanileriaTamanoModo,
): boolean {
  return tamanoModo === 'm2-aprox' || tamanoModo === 'metros-lineales';
}

export function habitadaFromViviendaAlbanileria(
  value: AlbanileriaViviendaHabitada,
): AlcanceAlbanileriaPayload['habitada'] {
  if (value === 'si') return 'si';
  if (value === 'no') return 'no';
  if (value === 'parcial') return 'a-ratos';
  return '';
}

export function validateAlbanileriaAlcancePayload(
  data: AlcanceAlbanileriaPayload,
): string | null {
  if (
    !data.trabajoTipo ||
    !data.residuos ||
    !data.oficios ||
    !data.estructura ||
    !data.materiales
  ) {
    return 'Completa el trabajo de albañilería.';
  }
  if (!data.tamanoModo || !data.viviendaHabitada || !data.ascensor) {
    return 'Completa escala y condiciones de obra.';
  }
  if (
    needsAlbanileriaTamanoValor(data.tamanoModo) &&
    !data.tamanoValor?.trim()
  ) {
    return 'Indica el valor aproximado.';
  }

  const withHabitada: AlcanceAlbanileriaPayload = {
    ...data,
    habitada:
      data.habitada || habitadaFromViviendaAlbanileria(data.viviendaHabitada),
  };
  const obraError = validateAlcanceObraCore(withHabitada);
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildAlbanileriaPendiente(
  data: AlcanceAlbanileriaPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const pushIfNoSe = (value: string, text: string) => {
    if (value === 'no-lo-se') pending.push(`${text}: no lo sé`);
  };

  pushIfNoSe(data.trabajoTipo, 'Tipo de albañilería');
  pushIfNoSe(data.estructura, 'Estructura');

  if (data.estructura === 'posible' || data.estructura === 'si-confirmado') {
    pending.push('Estructura: visita / técnico');
  }
  if (data.trabajoTipo === 'abrir-hueco') {
    pending.push('Abrir hueco: casi siempre visita');
  }
  if (data.oficios !== 'ninguno' && data.oficios !== '') {
    pending.push('Coordinación: sync fontanería/elec');
  }
  if (data.tamanoModo === 'adjunto' && fileNames.length === 0) {
    pending.push('Indicó adjunto, pero no hay archivos');
  }
  if (data.tamanoModo === 'medir-visita' && fileNames.length === 0) {
    pending.push('Medir en visita y sin fotos adjuntas');
  }

  return pending;
}

export function buildAlbanileriaReviewSections(
  data: AlcanceAlbanileriaPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const tamano =
    needsAlbanileriaTamanoValor(data.tamanoModo) && data.tamanoValor?.trim()
      ? `${label(data.tamanoModo)}: ${data.tamanoValor.trim()}`
      : label(data.tamanoModo);

  const trabajoRows: AlcanceReviewRow[] = [
    { label: '¿Qué albañilería?', value: label(data.trabajoTipo) },
    { label: 'Residuos / desescombro', value: label(data.residuos) },
    { label: 'Coordinación oficios', value: label(data.oficios) },
    { label: 'Muro de carga / estructura', value: label(data.estructura) },
    { label: '¿Quién aporta materiales?', value: label(data.materiales) },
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

  const escalaRows: AlcanceReviewRow[] = [
    { label: 'Tamaño', value: tamano },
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

export function buildAlbanileriaSummaryHtml(
  data: AlcanceAlbanileriaPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = ALBANILERIA_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildAlbanileriaReviewSections(data, fileNames),
    pendiente: buildAlbanileriaPendiente(data, fileNames),
    meta,
  });
}

export function buildAlbanileriaSummaryTelegramHtml(
  data: AlcanceAlbanileriaPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = ALBANILERIA_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildAlbanileriaReviewSections(data, fileNames),
    pendiente: buildAlbanileriaPendiente(data, fileNames),
    meta,
  });
}

export function buildAlbanileriaVCard(
  data: AlcanceAlbanileriaPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = ALBANILERIA_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toAlbanileriaDraftAnswers(
  data: AlcanceAlbanileriaPayload,
): AlbanileriaDraftAnswers {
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

export function mergeAlbanileriaDraftAnswers(
  answers: Partial<AlbanileriaDraftAnswers>,
): AlcanceAlbanileriaPayload {
  return {
    ...EMPTY_ALBANILERIA_PAYLOAD,
    ...answers,
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}