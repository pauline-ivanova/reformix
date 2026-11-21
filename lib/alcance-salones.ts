/**
 * Body + summary for leaf `reformas-salones`.
 * Spec: docs/alcance-proyecto/reformas-salones.md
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

export const SALONES_SLUG = 'reformas-salones' as const;
export const SALONES_SERVICE_LABEL = 'Reformas de salones';

export const SALONES_SERVICE_META: AlcanceServiceMeta = {
  slug: SALONES_SLUG,
  label: SALONES_SERVICE_LABEL,
  path: `/alcance-proyecto/${SALONES_SLUG}`,
};

export type SalonesTamanoModo = 'm2-aprox' | 'adjunto' | 'medir-visita' | '';

export type SalonesViviendaHabitada =
  | 'si'
  | 'no'
  | 'parcial'
  | 'no-lo-se'
  | '';

export interface AlcanceSalonesPayload {
  alcanceTipo:
    | 'acabados'
    | 'abrir-cocina'
    | 'redistribuir'
    | 'solo-suelo'
    | 'solo-iluminacion'
    | 'no-lo-se'
    | '';
  tabiques:
    | 'igual'
    | 'abrir-parcial'
    | 'tirar-a-cocina'
    | 'nuevos-pladur'
    | 'no-lo-se'
    | '';
  suelo: 'mantener' | 'cambiar' | 'nivelar-y-cambiar' | 'no-lo-se' | '';
  techoIlum:
    | 'solo-pintura'
    | 'falso-techo'
    | 'nueva-ilum-sin-techo'
    | 'falso-techo-y-ilum'
    | 'no-tocar'
    | 'no-lo-se'
    | '';
  paredes:
    | 'pintura'
    | 'papel'
    | 'pladur-alinear'
    | 'mantener'
    | 'no-lo-se'
    | '';
  materiales: 'reformix' | 'cliente' | 'mixto' | 'no-lo-se' | '';
  tamanoModo: SalonesTamanoModo;
  tamanoValor?: string;
  viviendaHabitada: SalonesViviendaHabitada;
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

export const EMPTY_SALONES_PAYLOAD: AlcanceSalonesPayload = {
  alcanceTipo: '',
  tabiques: '',
  suelo: '',
  techoIlum: '',
  paredes: '',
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

export type SalonesDraftAnswers = Omit<
  AlcanceSalonesPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  acabados: 'Acabados (pintura/suelo/luz; tabiques quedan)',
  'abrir-cocina': 'Abrir cocina (derribo hacia cocina)',
  redistribuir: 'Redistribuir layout del salón',
  'solo-suelo': 'Solo suelo',
  'solo-iluminacion': 'Solo iluminación',
  'no-lo-se': 'No lo sé',
  igual: 'Igual',
  'abrir-parcial': 'Abrir parcial (pasillo/arco)',
  'tirar-a-cocina': 'Tirar hacia cocina',
  'nuevos-pladur': 'Nuevos tabiques pladur',
  mantener: 'Mantener',
  cambiar: 'Cambiar',
  'nivelar-y-cambiar': 'Nivelar y cambiar',
  'solo-pintura': 'Solo pintura',
  'falso-techo': 'Falso techo',
  'nueva-ilum-sin-techo': 'Nueva iluminación sin falso techo',
  'falso-techo-y-ilum': 'Falso techo y nueva iluminación',
  'no-tocar': 'No tocar',
  pintura: 'Pintura',
  papel: 'Papel',
  'pladur-alinear': 'Pladur / alinear',
  reformix: 'Reformix',
  cliente: 'Cliente',
  mixto: 'Mixto',
  'm2-aprox': 'm² aproximados',
  adjunto: 'Adjunto plano / croquis',
  'medir-visita': 'Medir en visita',
  si: 'Sí',
  no: 'No',
  parcial: 'Parcial',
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
  value: SalonesViviendaHabitada,
): AlcanceSalonesPayload['habitada'] {
  if (value === 'si') return 'si';
  if (value === 'no') return 'no';
  if (value === 'parcial' || value === 'no-lo-se') return 'a-ratos';
  return '';
}

export function needsTamanoValor(tamanoModo: SalonesTamanoModo): boolean {
  return tamanoModo === 'm2-aprox';
}

export function validateSalonesAlcancePayload(
  data: AlcanceSalonesPayload,
): string | null {
  if (
    !data.alcanceTipo ||
    !data.tabiques ||
    !data.suelo ||
    !data.techoIlum ||
    !data.paredes ||
    !data.materiales
  ) {
    return 'Completa el alcance del salón.';
  }
  if (!data.tamanoModo || !data.viviendaHabitada || !data.ascensor) {
    return 'Completa medidas y condiciones de obra.';
  }
  if (needsTamanoValor(data.tamanoModo) && !data.tamanoValor?.trim()) {
    return 'Indica los m² aproximados.';
  }

  const withHabitada: AlcanceSalonesPayload = {
    ...data,
    habitada: data.habitada || habitadaFromVivienda(data.viviendaHabitada),
  };
  const obraError = validateAlcanceObraCore(withHabitada);
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildSalonesPendiente(
  data: AlcanceSalonesPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const pushIfNoSe = (value: string, text: string) => {
    if (value === 'no-lo-se') pending.push(`${text}: no lo sé`);
  };

  pushIfNoSe(data.alcanceTipo, 'Tipo de reforma');
  pushIfNoSe(data.tabiques, 'Tabiques');
  pushIfNoSe(data.techoIlum, 'Techo / iluminación');

  if (
    data.alcanceTipo === 'abrir-cocina' ||
    data.tabiques === 'tirar-a-cocina'
  ) {
    pending.push('Abrir cocina: visita + leaf reformas-cocinas tras triage');
  }
  if (
    data.techoIlum === 'falso-techo' ||
    data.techoIlum === 'falso-techo-y-ilum'
  ) {
    pending.push('Falso techo: sync pladur / electricidad');
  }
  if (data.paredes === 'papel') {
    pending.push('Papel: posible handoff instalacion-papel-pintado');
  }
  if (data.tamanoModo === 'adjunto' && fileNames.length === 0) {
    pending.push('Indicó adjunto, pero no hay archivos');
  }
  if (data.tamanoModo === 'medir-visita' && fileNames.length === 0) {
    pending.push('Medir en visita y sin fotos adjuntas');
  }

  return pending;
}

export function buildSalonesReviewSections(
  data: AlcanceSalonesPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const tamano =
    needsTamanoValor(data.tamanoModo) && data.tamanoValor?.trim()
      ? `${label(data.tamanoModo)}: ${data.tamanoValor.trim()}`
      : label(data.tamanoModo);

  const alcanceRows: AlcanceReviewRow[] = [
    { label: 'Tipo de reforma', value: label(data.alcanceTipo) },
    { label: 'Tabiques / aberturas', value: label(data.tabiques) },
    { label: 'Suelo', value: label(data.suelo) },
    { label: 'Techo / iluminación', value: label(data.techoIlum) },
    { label: 'Paredes', value: label(data.paredes) },
    { label: 'Materiales', value: label(data.materiales) },
  ];

  const obra = formatAlcanceObraAddress(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const medidasRows: AlcanceReviewRow[] = [
    { label: 'Tamaño', value: tamano },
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
    { label: '¿Se vive en la vivienda?', value: label(data.habitada || habitadaFromVivienda(data.viviendaHabitada)) },
  );
  if (data.notas?.trim()) {
    medidasRows.push({ label: 'Nota crítica', value: data.notas.trim() });
  }

  return [
    { id: 'alcance', title: 'Alcance del salón', step: 0, rows: alcanceRows },
    { id: 'medidas', title: 'Medidas y obra', step: 1, rows: medidasRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildSalonesSummaryHtml(
  data: AlcanceSalonesPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = SALONES_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildSalonesReviewSections(data, fileNames),
    pendiente: buildSalonesPendiente(data, fileNames),
    meta,
  });
}

export function buildSalonesSummaryTelegramHtml(
  data: AlcanceSalonesPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = SALONES_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildSalonesReviewSections(data, fileNames),
    pendiente: buildSalonesPendiente(data, fileNames),
    meta,
  });
}

export function buildSalonesVCard(
  data: AlcanceSalonesPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = SALONES_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toSalonesDraftAnswers(
  data: AlcanceSalonesPayload,
): SalonesDraftAnswers {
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

export function mergeSalonesDraftAnswers(
  answers: Partial<SalonesDraftAnswers>,
): AlcanceSalonesPayload {
  return {
    ...EMPTY_SALONES_PAYLOAD,
    ...answers,
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}