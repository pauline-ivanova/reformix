/**
 * Body + summary for leaf `calefaccion-climatizacion`.
 * Spec: docs/alcance-proyecto/calefaccion-climatizacion.md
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

export const CALEFACCION_SLUG = 'calefaccion-climatizacion' as const;
export const CALEFACCION_SERVICE_LABEL = 'Calefacción y climatización';

export const CALEFACCION_SERVICE_META: AlcanceServiceMeta = {
  slug: CALEFACCION_SLUG,
  label: CALEFACCION_SERVICE_LABEL,
  path: `/alcance-proyecto/${CALEFACCION_SLUG}`,
};

export type CalefaccionSistema =
  | 'radiadores'
  | 'suelo-radiante'
  | 'aerotermia'
  | 'splits'
  | 'combinado'
  | 'asesorar'
  | 'no-lo-se'
  | '';

export type CalefaccionUso =
  | 'solo-calor'
  | 'calor-frio'
  | 'solo-frio'
  | 'no-lo-se'
  | '';

export type CalefaccionInstalacionPrevia =
  | 'no'
  | 'radiadores'
  | 'splits'
  | 'mixta'
  | 'no-lo-se'
  | '';

export type CalefaccionRetiradaPrevia =
  | 'no-aplica'
  | 'dejar'
  | 'retirar'
  | 'reutilizar-parcial'
  | 'no-lo-se'
  | '';

export type CalefaccionAlcance =
  | 'vivienda'
  | 'varias-estancias'
  | 'una-zona'
  | 'no-lo-se'
  | '';

export type CalefaccionMateriales =
  | 'reformix'
  | 'cliente'
  | 'mixto'
  | 'no-lo-se'
  | '';

export type CalefaccionMetros =
  | 'hasta-70'
  | '70-100'
  | '100-140'
  | 'mas-140'
  | 'no-lo-se'
  | '';

export type CalefaccionViviendaHabitada =
  | 'si'
  | 'no'
  | 'parcial'
  | 'no-lo-se'
  | '';

export type CalefaccionTipoInmueble =
  | 'piso'
  | 'casa'
  | 'local'
  | 'no-lo-se'
  | '';

export type CalefaccionUeFachada =
  | 'ya-hay'
  | 'nueva-ok'
  | 'dudas-comunidad'
  | 'no-aplica'
  | 'no-lo-se'
  | '';

export interface AlcanceCalefaccionPayload {
  sistema: CalefaccionSistema;
  uso: CalefaccionUso;
  instalacionPrevia: CalefaccionInstalacionPrevia;
  retiradaPrevia: CalefaccionRetiradaPrevia;
  alcance: CalefaccionAlcance;
  materiales: CalefaccionMateriales;
  metros: CalefaccionMetros;
  viviendaHabitada: CalefaccionViviendaHabitada;
  tipoInmueble: CalefaccionTipoInmueble;
  ueFachada: CalefaccionUeFachada;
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

export const EMPTY_CALEFACCION_PAYLOAD: AlcanceCalefaccionPayload = {
  sistema: '',
  uso: '',
  instalacionPrevia: '',
  retiradaPrevia: '',
  alcance: '',
  materiales: '',
  metros: '',
  viviendaHabitada: '',
  tipoInmueble: '',
  ueFachada: '',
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

export type CalefaccionDraftAnswers = Omit<
  AlcanceCalefaccionPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  radiadores: 'Radiadores',
  'suelo-radiante': 'Suelo radiante',
  aerotermia: 'Aerotermia',
  splits: 'Splits',
  combinado: 'Combinado',
  asesorar: 'Asesorarme',
  'solo-calor': 'Solo calor',
  'calor-frio': 'Calor y frío',
  'solo-frio': 'Solo frío',
  mixta: 'Mixta',
  'no-aplica': 'No aplica',
  dejar: 'Dejar',
  retirar: 'Retirar',
  'reutilizar-parcial': 'Reutilizar parcial',
  vivienda: 'Vivienda completa',
  'varias-estancias': 'Varias estancias',
  'una-zona': 'Una zona',
  reformix: 'Reformix',
  cliente: 'Cliente',
  mixto: 'Mixto',
  'hasta-70': 'Hasta 70 m²',
  '70-100': '70–100 m²',
  '100-140': '100–140 m²',
  'mas-140': 'Más de 140 m²',
  'ya-hay': 'Ya hay unidad exterior',
  'nueva-ok': 'Nueva, OK comunidad',
  'dudas-comunidad': 'Dudas con comunidad',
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

export function habitadaFromViviendaCalefaccion(
  value: CalefaccionViviendaHabitada,
): AlcanceCalefaccionPayload['habitada'] {
  if (value === 'si') return 'si';
  if (value === 'no') return 'no';
  if (value === 'parcial') return 'a-ratos';
  return '';
}

export function validateCalefaccionAlcancePayload(
  data: AlcanceCalefaccionPayload,
): string | null {
  if (
    !data.sistema ||
    !data.uso ||
    !data.instalacionPrevia ||
    !data.retiradaPrevia ||
    !data.alcance ||
    !data.materiales
  ) {
    return 'Completa el sistema y el alcance.';
  }
  if (
    !data.metros ||
    !data.viviendaHabitada ||
    !data.tipoInmueble ||
    !data.ueFachada
  ) {
    return 'Completa escala y acceso UE.';
  }

  const withHabitada: AlcanceCalefaccionPayload = {
    ...data,
    habitada:
      data.habitada || habitadaFromViviendaCalefaccion(data.viviendaHabitada),
  };
  const obraError = validateAlcanceObraCore(withHabitada);
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildCalefaccionPendiente(
  data: AlcanceCalefaccionPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const pushIfNoSe = (value: string, text: string) => {
    if (value === 'no-lo-se') pending.push(`${text}: no lo sé`);
  };

  pushIfNoSe(data.sistema, 'Sistema');

  if (data.ueFachada === 'dudas-comunidad') {
    pending.push('UE fachada: dudas comunidad — visita / WA');
  }
  if (data.sistema === 'aerotermia') {
    pending.push('Aerotermia: casi siempre visita');
  }
  if (data.retiradaPrevia === 'retirar') {
    pending.push('Retirada instalación previa: residuos');
  }
  if (fileNames.length === 0) {
    pending.push('Sin fotos: pedir caldera/UE');
  }

  return pending;
}

export function buildCalefaccionReviewSections(
  data: AlcanceCalefaccionPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';

  const sistemaRows: AlcanceReviewRow[] = [
    { label: 'Sistema', value: label(data.sistema) },
    { label: 'Uso', value: label(data.uso) },
    { label: 'Instalación actual', value: label(data.instalacionPrevia) },
    { label: '¿Qué hacer con lo actual?', value: label(data.retiradaPrevia) },
    { label: 'Alcance', value: label(data.alcance) },
    { label: '¿Quién aporta equipos?', value: label(data.materiales) },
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
    { label: 'm² aprox.', value: label(data.metros) },
    { label: '¿Se vive en casa?', value: label(data.viviendaHabitada) },
    { label: 'Inmueble', value: label(data.tipoInmueble) },
    { label: 'Unidad exterior', value: label(data.ueFachada) },
  ];
  if (data.notas?.trim()) {
    escalaRows.push({ label: 'Nota crítica', value: data.notas.trim() });
  }

  return [
    {
      id: 'sistema',
      title: 'Sistema',
      step: 0,
      rows: [...sistemaRows, ...obraRows],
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

export function buildCalefaccionSummaryHtml(
  data: AlcanceCalefaccionPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = CALEFACCION_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildCalefaccionReviewSections(data, fileNames),
    pendiente: buildCalefaccionPendiente(data, fileNames),
    meta,
  });
}

export function buildCalefaccionSummaryTelegramHtml(
  data: AlcanceCalefaccionPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = CALEFACCION_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildCalefaccionReviewSections(data, fileNames),
    pendiente: buildCalefaccionPendiente(data, fileNames),
    meta,
  });
}

export function buildCalefaccionVCard(
  data: AlcanceCalefaccionPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = CALEFACCION_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toCalefaccionDraftAnswers(
  data: AlcanceCalefaccionPayload,
): CalefaccionDraftAnswers {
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

export function mergeCalefaccionDraftAnswers(
  answers: Partial<CalefaccionDraftAnswers>,
): AlcanceCalefaccionPayload {
  return {
    ...EMPTY_CALEFACCION_PAYLOAD,
    ...answers,
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}