/**
 * Body + summary for leaf `electricidad`.
 * Spec: docs/alcance-proyecto/electricidad.md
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

export const ELECTRICIDAD_SLUG = 'electricidad' as const;
export const ELECTRICIDAD_SERVICE_LABEL = 'Electricidad';

export const ELECTRICIDAD_SERVICE_META: AlcanceServiceMeta = {
  slug: ELECTRICIDAD_SLUG,
  label: ELECTRICIDAD_SERVICE_LABEL,
  path: `/alcance-proyecto/${ELECTRICIDAD_SLUG}`,
};

export type ElectricidadTrabajoTipo =
  | 'mas-puntos'
  | 'renovar-parcial'
  | 'renovar-completa'
  | 'cuadro'
  | 'boletin-cie'
  | 'boletin-y-obra'
  | 'no-lo-se'
  | '';

export type ElectricidadZona =
  | 'estancia'
  | 'cocina'
  | 'piso'
  | 'local'
  | 'no-lo-se'
  | '';

export type ElectricidadCarga =
  | 'induccion'
  | 'carga-vehiculo'
  | 'aire'
  | 'ninguna'
  | 'no-lo-se';

export type ElectricidadRetirada =
  | 'dejar'
  | 'retirar-parcial'
  | 'retirar-completa'
  | 'no-lo-se'
  | '';

export type ElectricidadMetrosOEstancias =
  | '1-estancia'
  | 'varias'
  | 'piso-completo'
  | 'no-lo-se'
  | '';

export type ElectricidadViviendaHabitada =
  | 'si'
  | 'no'
  | 'parcial'
  | 'no-lo-se'
  | '';

export type ElectricidadObraParalela =
  | 'si-integral'
  | 'si-parcial'
  | 'no'
  | 'no-lo-se'
  | '';

export interface AlcanceElectricidadPayload {
  trabajoTipo: ElectricidadTrabajoTipo;
  zona: ElectricidadZona;
  cargas: ElectricidadCarga[];
  retirada: ElectricidadRetirada;
  metrosOEstancias: ElectricidadMetrosOEstancias;
  viviendaHabitada: ElectricidadViviendaHabitada;
  obraParalela: ElectricidadObraParalela;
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

export const EMPTY_ELECTRICIDAD_PAYLOAD: AlcanceElectricidadPayload = {
  trabajoTipo: '',
  zona: '',
  cargas: [],
  retirada: '',
  metrosOEstancias: '',
  viviendaHabitada: '',
  obraParalela: '',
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

export type ElectricidadDraftAnswers = Omit<
  AlcanceElectricidadPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  'mas-puntos': 'Más puntos / enchufes',
  'renovar-parcial': 'Renovación parcial',
  'renovar-completa': 'Renovación completa',
  cuadro: 'Cuadro eléctrico',
  'boletin-cie': 'Boletín (CIE)',
  'boletin-y-obra': 'Boletín + obra',
  estancia: 'Una estancia',
  cocina: 'Cocina',
  piso: 'Piso completo',
  local: 'Local',
  induccion: 'Cocina inducción',
  'carga-vehiculo': 'Carga vehículo (VE)',
  aire: 'Aire acondicionado',
  ninguna: 'Ninguna',
  dejar: 'Dejar instalación antigua',
  'retirar-parcial': 'Retirar parcial',
  'retirar-completa': 'Retirar completa',
  '1-estancia': '1 estancia',
  varias: 'Varias estancias',
  'piso-completo': 'Piso completo',
  'si-integral': 'Sí, reforma integral',
  'si-parcial': 'Sí, reforma parcial',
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

export function habitadaFromViviendaElectricidad(
  value: ElectricidadViviendaHabitada,
): AlcanceElectricidadPayload['habitada'] {
  if (value === 'si') return 'si';
  if (value === 'no') return 'no';
  if (value === 'parcial') return 'a-ratos';
  return '';
}

export function validateElectricidadAlcancePayload(
  data: AlcanceElectricidadPayload,
): string | null {
  if (!data.trabajoTipo || !data.zona || !data.retirada) {
    return 'Completa el alcance eléctrico.';
  }
  if (
    !data.metrosOEstancias ||
    !data.viviendaHabitada ||
    !data.obraParalela ||
    !data.ascensor
  ) {
    return 'Completa escala y condiciones de obra.';
  }

  const withHabitada: AlcanceElectricidadPayload = {
    ...data,
    habitada:
      data.habitada || habitadaFromViviendaElectricidad(data.viviendaHabitada),
  };
  const obraError = validateAlcanceObraCore(withHabitada);
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildElectricidadPendiente(
  data: AlcanceElectricidadPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const pushIfNoSe = (value: string, text: string) => {
    if (value === 'no-lo-se') pending.push(`${text}: no lo sé`);
  };

  pushIfNoSe(data.trabajoTipo, 'Tipo de trabajo');

  if (
    data.trabajoTipo === 'boletin-cie' ||
    data.trabajoTipo === 'boletin-y-obra'
  ) {
    pending.push('CIE: trámite boletín');
  }
  const cargasEspeciales = data.cargas.filter(
    (c) => c === 'induccion' || c === 'carga-vehiculo',
  );
  if (cargasEspeciales.length > 0) {
    pending.push('Cargas especiales: revisar potencia');
  }
  if (data.obraParalela === 'si-integral') {
    pending.push('Reforma integral en curso: sync integral');
  }
  if (fileNames.length === 0) {
    pending.push('Sin fotos: pedir cuadro / puntos');
  }

  return pending;
}

export function buildElectricidadReviewSections(
  data: AlcanceElectricidadPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const cargas =
    data.cargas.length > 0
      ? data.cargas.map((c) => label(c)).join(', ')
      : '—';

  const alcanceRows: AlcanceReviewRow[] = [
    { label: '¿Qué necesitáis?', value: label(data.trabajoTipo) },
    { label: 'Zona', value: label(data.zona) },
    { label: 'Cargas especiales', value: cargas },
    { label: 'Instalación antigua', value: label(data.retirada) },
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
    { label: 'Escala de obra', value: label(data.metrosOEstancias) },
    { label: '¿Se vive en casa?', value: label(data.viviendaHabitada) },
    { label: 'Reforma en curso', value: label(data.obraParalela) },
    { label: 'Ascensor', value: label(data.ascensor) },
  ];
  if (data.notas?.trim()) {
    escalaRows.push({ label: 'Nota crítica', value: data.notas.trim() });
  }

  return [
    {
      id: 'alcance',
      title: 'Alcance',
      step: 0,
      rows: [...alcanceRows, ...obraRows],
    },
    { id: 'obra', title: 'Obra', step: 1, rows: escalaRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildElectricidadSummaryHtml(
  data: AlcanceElectricidadPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = ELECTRICIDAD_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildElectricidadReviewSections(data, fileNames),
    pendiente: buildElectricidadPendiente(data, fileNames),
    meta,
  });
}

export function buildElectricidadSummaryTelegramHtml(
  data: AlcanceElectricidadPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = ELECTRICIDAD_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildElectricidadReviewSections(data, fileNames),
    pendiente: buildElectricidadPendiente(data, fileNames),
    meta,
  });
}

export function buildElectricidadVCard(
  data: AlcanceElectricidadPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = ELECTRICIDAD_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toElectricidadDraftAnswers(
  data: AlcanceElectricidadPayload,
): ElectricidadDraftAnswers {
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

export function mergeElectricidadDraftAnswers(
  answers: Partial<ElectricidadDraftAnswers>,
): AlcanceElectricidadPayload {
  return {
    ...EMPTY_ELECTRICIDAD_PAYLOAD,
    ...answers,
    cargas: Array.isArray(answers.cargas) ? answers.cargas : [],
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}