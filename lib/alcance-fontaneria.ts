/**
 * Body + summary for leaf `fontaneria`.
 * Spec: docs/alcance-proyecto/fontaneria.md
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

export const FONTANERIA_SLUG = 'fontaneria' as const;
export const FONTANERIA_SERVICE_LABEL = 'Fontanería';

export const FONTANERIA_SERVICE_META: AlcanceServiceMeta = {
  slug: FONTANERIA_SLUG,
  label: FONTANERIA_SERVICE_LABEL,
  path: `/alcance-proyecto/${FONTANERIA_SLUG}`,
};

export type FontaneriaTrabajoTipo =
  | 'averia'
  | 'renovar-parcial'
  | 'renovar-completa'
  | 'nueva-instalacion'
  | 'no-lo-se'
  | '';

export type FontaneriaZona =
  | 'bano'
  | 'cocina'
  | 'vivienda'
  | 'varios'
  | 'no-lo-se'
  | '';

export type FontaneriaAlcanceDetalle =
  | 'un-punto'
  | 'desagues'
  | 'agua-fria-caliente'
  | 'todo-circuito'
  | 'no-lo-se'
  | '';

export type FontaneriaUrgenciaAgua =
  | 'fuga-activa'
  | 'sin-agua'
  | 'baja-presion'
  | 'ok-sin-urgencia'
  | 'no-lo-se'
  | '';

export type FontaneriaCalefaccion =
  | 'no'
  | 'radiadores'
  | 'suelo-radiante'
  | 'solo-caldera'
  | 'no-lo-se'
  | '';

export type FontaneriaViviendaHabitada =
  | 'si'
  | 'no'
  | 'parcial'
  | 'no-lo-se'
  | '';

export type FontaneriaTipoInmueble =
  | 'piso'
  | 'casa'
  | 'local'
  | 'no-lo-se'
  | '';

export type FontaneriaAcceso =
  | 'facil'
  | 'dificil'
  | 'desconocido'
  | 'no-lo-se'
  | '';

export interface AlcanceFontaneriaPayload {
  trabajoTipo: FontaneriaTrabajoTipo;
  zona: FontaneriaZona;
  alcanceDetalle: FontaneriaAlcanceDetalle;
  urgenciaAgua: FontaneriaUrgenciaAgua;
  calefaccion: FontaneriaCalefaccion;
  viviendaHabitada: FontaneriaViviendaHabitada;
  tipoInmueble: FontaneriaTipoInmueble;
  acceso: FontaneriaAcceso;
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

export const EMPTY_FONTANERIA_PAYLOAD: AlcanceFontaneriaPayload = {
  trabajoTipo: '',
  zona: '',
  alcanceDetalle: '',
  urgenciaAgua: '',
  calefaccion: '',
  viviendaHabitada: '',
  tipoInmueble: '',
  acceso: '',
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

export type FontaneriaDraftAnswers = Omit<
  AlcanceFontaneriaPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  averia: 'Avería puntual',
  'renovar-parcial': 'Renovación parcial',
  'renovar-completa': 'Renovación completa',
  'nueva-instalacion': 'Nueva instalación',
  bano: 'Baño',
  cocina: 'Cocina',
  vivienda: 'Vivienda',
  varios: 'Varias zonas',
  'un-punto': 'Un punto',
  desagues: 'Desagües',
  'agua-fria-caliente': 'Agua fría y caliente',
  'todo-circuito': 'Todo el circuito',
  'fuga-activa': 'Fuga activa',
  'sin-agua': 'Sin agua',
  'baja-presion': 'Baja presión',
  'ok-sin-urgencia': 'OK, sin urgencia',
  radiadores: 'Radiadores',
  'suelo-radiante': 'Suelo radiante',
  'solo-caldera': 'Solo caldera',
  parcial: 'Parcial',
  piso: 'Piso',
  casa: 'Casa',
  local: 'Local',
  facil: 'Fácil',
  dificil: 'Difícil',
  desconocido: 'Desconocido',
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

export function habitadaFromViviendaFontaneria(
  value: FontaneriaViviendaHabitada,
): AlcanceFontaneriaPayload['habitada'] {
  if (value === 'si') return 'si';
  if (value === 'no') return 'no';
  if (value === 'parcial') return 'a-ratos';
  return '';
}

export function validateFontaneriaAlcancePayload(
  data: AlcanceFontaneriaPayload,
): string | null {
  if (
    !data.trabajoTipo ||
    !data.zona ||
    !data.alcanceDetalle ||
    !data.urgenciaAgua ||
    !data.calefaccion
  ) {
    return 'Completa el alcance de fontanería.';
  }
  if (
    !data.viviendaHabitada ||
    !data.tipoInmueble ||
    !data.acceso ||
    !data.ascensor
  ) {
    return 'Completa obra y acceso.';
  }

  const withHabitada: AlcanceFontaneriaPayload = {
    ...data,
    habitada:
      data.habitada || habitadaFromViviendaFontaneria(data.viviendaHabitada),
  };
  const obraError = validateAlcanceObraCore(withHabitada);
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildFontaneriaPendiente(
  data: AlcanceFontaneriaPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const pushIfNoSe = (value: string, text: string) => {
    if (value === 'no-lo-se') pending.push(`${text}: no lo sé`);
  };

  pushIfNoSe(data.trabajoTipo, 'Tipo de trabajo');
  pushIfNoSe(data.urgenciaAgua, 'Estado del agua');

  if (data.urgenciaAgua === 'fuga-activa' || data.urgenciaAgua === 'sin-agua') {
    pending.push('Urgencia agua: prioridad WA');
  }
  if (data.zona === 'bano' && data.trabajoTipo === 'renovar-completa') {
    pending.push('Baño renovación completa: posible handoff baños');
  }
  if (data.calefaccion !== 'no' && data.calefaccion !== '') {
    pending.push('Calefacción: sync leaf clima');
  }
  if (fileNames.length === 0) {
    pending.push('Sin fotos: pedir fuga/punto si aplica');
  }

  return pending;
}

export function buildFontaneriaReviewSections(
  data: AlcanceFontaneriaPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';

  const alcanceRows: AlcanceReviewRow[] = [
    { label: '¿Qué necesitáis?', value: label(data.trabajoTipo) },
    { label: 'Zona principal', value: label(data.zona) },
    { label: 'Alcance técnico', value: label(data.alcanceDetalle) },
    { label: 'Estado del agua', value: label(data.urgenciaAgua) },
    { label: 'Circuito calefacción', value: label(data.calefaccion) },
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

  const obraStepRows: AlcanceReviewRow[] = [
    { label: '¿Se vive en casa?', value: label(data.viviendaHabitada) },
    { label: 'Tipo de inmueble', value: label(data.tipoInmueble) },
    { label: 'Acceso bajantes', value: label(data.acceso) },
    { label: 'Ascensor', value: label(data.ascensor) },
  ];
  if (data.notas?.trim()) {
    obraStepRows.push({ label: 'Nota crítica', value: data.notas.trim() });
  }

  return [
    {
      id: 'alcance',
      title: 'Alcance',
      step: 0,
      rows: [...alcanceRows, ...obraRows],
    },
    { id: 'obra', title: 'Obra', step: 1, rows: obraStepRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildFontaneriaSummaryHtml(
  data: AlcanceFontaneriaPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = FONTANERIA_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildFontaneriaReviewSections(data, fileNames),
    pendiente: buildFontaneriaPendiente(data, fileNames),
    meta,
  });
}

export function buildFontaneriaSummaryTelegramHtml(
  data: AlcanceFontaneriaPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = FONTANERIA_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildFontaneriaReviewSections(data, fileNames),
    pendiente: buildFontaneriaPendiente(data, fileNames),
    meta,
  });
}

export function buildFontaneriaVCard(
  data: AlcanceFontaneriaPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = FONTANERIA_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toFontaneriaDraftAnswers(
  data: AlcanceFontaneriaPayload,
): FontaneriaDraftAnswers {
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

export function mergeFontaneriaDraftAnswers(
  answers: Partial<FontaneriaDraftAnswers>,
): AlcanceFontaneriaPayload {
  return {
    ...EMPTY_FONTANERIA_PAYLOAD,
    ...answers,
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}