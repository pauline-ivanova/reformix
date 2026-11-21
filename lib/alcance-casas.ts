/**
 * Body + summary for leaf `rehabilitacion-casas`.
 * Spec: docs/alcance-proyecto/rehabilitacion-casas.md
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

export const CASAS_SLUG = 'rehabilitacion-casas' as const;
export const CASAS_SERVICE_LABEL = 'Rehabilitación de casas';

export const CASAS_SERVICE_META: AlcanceServiceMeta = {
  slug: CASAS_SLUG,
  label: CASAS_SERVICE_LABEL,
  path: `/alcance-proyecto/${CASAS_SLUG}`,
};

export type CasasEnvolvente =
  | 'sate'
  | 'fachada'
  | 'cubierta'
  | 'ventanas'
  | 'ninguno';

export type CasasHabitar = 'no' | 'si' | 'parcial' | 'no-lo-se' | '';

export interface AlcanceCasasPayload {
  alcanceTipo:
    | 'integral'
    | 'envolvente'
    | 'interior'
    | 'parcial'
    | 'no-lo-se'
    | '';
  envolvente: CasasEnvolvente[];
  interior:
    | 'no'
    | 'acabados'
    | 'parcial-estancias'
    | 'integral'
    | 'no-lo-se'
    | '';
  humedades:
    | 'no'
    | 'cubierta'
    | 'fachada'
    | 'interior'
    | 'varios'
    | 'no-lo-se'
    | '';
  estructura:
    | 'sin-sospecha'
    | 'dudas'
    | 'informe-tecnico'
    | 'no-lo-se'
    | '';
  materiales: 'reformix' | 'mixto' | 'no-lo-se' | '';
  metrosCasa:
    | 'hasta-100'
    | '100-150'
    | '150-200'
    | 'mas-200'
    | 'no-lo-se'
    | '';
  plantas: '1' | '2' | '3+' | 'no-lo-se' | '';
  habitar: CasasHabitar;
  plano: 'si-adjunto' | 'fotos' | 'visita' | 'no-lo-se' | '';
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

export const EMPTY_CASAS_PAYLOAD: AlcanceCasasPayload = {
  alcanceTipo: '',
  envolvente: [],
  interior: '',
  humedades: '',
  estructura: '',
  materiales: '',
  metrosCasa: '',
  plantas: '',
  habitar: '',
  plano: '',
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

export type CasasDraftAnswers = Omit<
  AlcanceCasasPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  integral: 'Integral',
  envolvente: 'Envolvente (fachada/SATE/cubierta)',
  interior: 'Interior',
  parcial: 'Parcial',
  'no-lo-se': 'No lo sé',
  sate: 'SATE',
  fachada: 'Fachada',
  cubierta: 'Cubierta',
  ventanas: 'Ventanas',
  ninguno: 'Ninguno',
  no: 'No',
  acabados: 'Acabados',
  'parcial-estancias': 'Parcial por estancias',
  varios: 'Varios',
  'sin-sospecha': 'Sin sospecha',
  dudas: 'Dudas',
  'informe-tecnico': 'Informe técnico',
  reformix: 'Reformix',
  mixto: 'Mixto',
  'hasta-100': 'Hasta 100 m²',
  '100-150': '100–150 m²',
  '150-200': '150–200 m²',
  'mas-200': 'Más de 200 m²',
  '1': '1 planta',
  '2': '2 plantas',
  '3+': '3+ plantas',
  si: 'Sí',
  'si-adjunto': 'Sí, adjunto',
  fotos: 'Fotos',
  visita: 'Visita',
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

export function habitadaFromHabitar(
  value: CasasHabitar,
): AlcanceCasasPayload['habitada'] {
  if (value === 'si') return 'si';
  if (value === 'no') return 'no';
  if (value === 'parcial' || value === 'no-lo-se') return 'a-ratos';
  return '';
}

export function validateCasasAlcancePayload(
  data: AlcanceCasasPayload,
): string | null {
  if (
    !data.alcanceTipo ||
    !data.interior ||
    !data.humedades ||
    !data.estructura ||
    !data.materiales
  ) {
    return 'Completa el alcance de la rehabilitación.';
  }
  if (
    !data.metrosCasa ||
    !data.plantas ||
    !data.habitar ||
    !data.plano
  ) {
    return 'Completa escala y condiciones de obra.';
  }

  const withHabitada: AlcanceCasasPayload = {
    ...data,
    habitada: data.habitada || habitadaFromHabitar(data.habitar),
  };
  const obraError = validateAlcanceObraCore(withHabitada);
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildCasasPendiente(
  data: AlcanceCasasPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const pushIfNoSe = (value: string, text: string) => {
    if (value === 'no-lo-se') pending.push(`${text}: no lo sé`);
  };

  pushIfNoSe(data.estructura, 'Estructura');
  pushIfNoSe(data.humedades, 'Humedades');

  if (data.estructura === 'dudas' || data.estructura === 'informe-tecnico') {
    pending.push('Estructura: visita / técnico');
  }
  if (data.humedades !== 'no' && data.humedades !== '') {
    pending.push('Humedades: no cerrar a ciegas');
  }
  if (data.envolvente.includes('sate')) {
    pending.push('SATE: FAQ eficiencia energética');
  }
  if (data.plano === 'si-adjunto' && fileNames.length === 0) {
    pending.push('Plano adjunto indicado sin archivos');
  }

  return pending;
}

export function buildCasasReviewSections(
  data: AlcanceCasasPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const env =
    data.envolvente.length > 0
      ? data.envolvente.map((e) => label(e)).join(', ')
      : '—';

  const alcanceRows: AlcanceReviewRow[] = [
    { label: 'Tipo rehabilitación', value: label(data.alcanceTipo) },
    { label: 'Envolvente', value: env },
    { label: 'Obra interior', value: label(data.interior) },
    { label: 'Humedades', value: label(data.humedades) },
    { label: 'Estructura', value: label(data.estructura) },
    { label: 'Materiales', value: label(data.materiales) },
  ];

  const obra = formatAlcanceObraAddress(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const obraRows: AlcanceReviewRow[] = [
    { label: 'm² aprox.', value: label(data.metrosCasa) },
    { label: 'Plantas', value: label(data.plantas) },
    { label: 'Habitar durante obra', value: label(data.habitar) },
    { label: 'Plano / croquis', value: label(data.plano) },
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
    {
      label: '¿Se vive en la vivienda?',
      value: label(data.habitada || habitadaFromHabitar(data.habitar)),
    },
  );
  if (data.notas?.trim()) {
    obraRows.push({ label: 'Nota crítica', value: data.notas.trim() });
  }

  return [
    { id: 'alcance', title: 'Alcance rehabilitación', step: 0, rows: alcanceRows },
    { id: 'obra', title: 'Obra y escala', step: 1, rows: obraRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildCasasSummaryHtml(
  data: AlcanceCasasPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = CASAS_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildCasasReviewSections(data, fileNames),
    pendiente: buildCasasPendiente(data, fileNames),
    meta,
  });
}

export function buildCasasSummaryTelegramHtml(
  data: AlcanceCasasPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = CASAS_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildCasasReviewSections(data, fileNames),
    pendiente: buildCasasPendiente(data, fileNames),
    meta,
  });
}

export function buildCasasVCard(
  data: AlcanceCasasPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = CASAS_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toCasasDraftAnswers(data: AlcanceCasasPayload): CasasDraftAnswers {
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

export function mergeCasasDraftAnswers(
  answers: Partial<CasasDraftAnswers>,
): AlcanceCasasPayload {
  return {
    ...EMPTY_CASAS_PAYLOAD,
    ...answers,
    envolvente: Array.isArray(answers.envolvente) ? answers.envolvente : [],
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}