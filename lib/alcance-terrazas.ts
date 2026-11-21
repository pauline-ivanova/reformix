/**
 * Body + summary for leaf `reformas-terrazas-balcones`.
 * Spec: docs/alcance-proyecto/reformas-terrazas-balcones.md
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

export const TERRAZAS_SLUG = 'reformas-terrazas-balcones' as const;
export const TERRAZAS_SERVICE_LABEL = 'Reformas de terrazas y balcones';

export const TERRAZAS_SERVICE_META: AlcanceServiceMeta = {
  slug: TERRAZAS_SLUG,
  label: TERRAZAS_SERVICE_LABEL,
  path: `/alcance-proyecto/${TERRAZAS_SLUG}`,
};

export type TerrazasExtra =
  | 'barandilla'
  | 'cerramiento'
  | 'punto-agua'
  | 'punto-luz'
  | 'toldo'
  | 'ninguno';

export type TerrazasTamanoModo = 'm2-aprox' | 'adjunto' | 'medir-visita' | '';

export interface AlcanceTerrazasPayload {
  tipoEspacio: 'terraza' | 'balcon' | 'ambos' | 'no-lo-se' | '';
  alcanceTipo:
    | 'integral'
    | 'solo-impermeab'
    | 'solo-suelo'
    | 'cerramiento-foco'
    | 'no-lo-se'
    | '';
  impermeab:
    | 'necesaria'
    | 'dudas-filtraciones'
    | 'ya-hecha'
    | 'no-necesaria'
    | 'no-lo-se'
    | '';
  suelo:
    | 'ceramica'
    | 'composite'
    | 'cesped'
    | 'mantener'
    | 'no-lo-se'
    | '';
  extras: TerrazasExtra[];
  materiales: 'reformix' | 'cliente' | 'mixto' | 'no-lo-se' | '';
  tamanoModo: TerrazasTamanoModo;
  tamanoValor?: string;
  acceso: 'ascensor' | 'solo-escalera' | 'grua-fachada' | 'no-lo-se' | '';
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

export const EMPTY_TERRAZAS_PAYLOAD: AlcanceTerrazasPayload = {
  tipoEspacio: '',
  alcanceTipo: '',
  impermeab: '',
  suelo: '',
  extras: [],
  materiales: '',
  tamanoModo: '',
  acceso: '',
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

export type TerrazasDraftAnswers = Omit<
  AlcanceTerrazasPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  terraza: 'Terraza',
  balcon: 'Balcón',
  ambos: 'Ambos',
  'no-lo-se': 'No lo sé',
  integral: 'Integral (impermeab. + suelo ± extras)',
  'solo-impermeab': 'Solo impermeabilización',
  'solo-suelo': 'Solo suelo',
  'cerramiento-foco': 'Cerramiento como foco',
  necesaria: 'Necesaria',
  'dudas-filtraciones': 'Dudas / filtraciones',
  'ya-hecha': 'Ya hecha',
  'no-necesaria': 'No necesaria',
  ceramica: 'Cerámica',
  composite: 'Composite',
  cesped: 'Césped artificial',
  mantener: 'Mantener',
  barandilla: 'Barandilla',
  cerramiento: 'Cerramiento',
  'punto-agua': 'Punto de agua',
  'punto-luz': 'Punto de luz',
  toldo: 'Toldo',
  ninguno: 'Ninguno',
  reformix: 'Reformix',
  cliente: 'Cliente',
  mixto: 'Mixto',
  'm2-aprox': 'm² aproximados',
  adjunto: 'Adjunto plano / croquis',
  'medir-visita': 'Medir en visita',
  ascensor: 'Ascensor',
  'solo-escalera': 'Solo escalera',
  'grua-fachada': 'Grúa / fachada',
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

export function needsTamanoValor(tamanoModo: TerrazasTamanoModo): boolean {
  return tamanoModo === 'm2-aprox';
}

export function validateTerrazasAlcancePayload(
  data: AlcanceTerrazasPayload,
): string | null {
  if (
    !data.tipoEspacio ||
    !data.alcanceTipo ||
    !data.impermeab ||
    !data.suelo ||
    !data.materiales
  ) {
    return 'Completa el alcance de la terraza o balcón.';
  }
  if (!data.tamanoModo || !data.acceso) {
    return 'Completa medidas y acceso.';
  }
  if (needsTamanoValor(data.tamanoModo) && !data.tamanoValor?.trim()) {
    return 'Indica los m² aproximados.';
  }

  const obraError = validateAlcanceObraCore(data);
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildTerrazasPendiente(
  data: AlcanceTerrazasPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const pushIfNoSe = (value: string, text: string) => {
    if (value === 'no-lo-se') pending.push(`${text}: no lo sé`);
  };

  pushIfNoSe(data.impermeab, 'Impermeabilización');
  pushIfNoSe(data.alcanceTipo, 'Tipo de reforma');

  if (data.impermeab === 'dudas-filtraciones') {
    pending.push('Filtraciones: visita — no cerrar a ciegas');
  }
  if (data.alcanceTipo === 'solo-impermeab') {
    pending.push('Solo impermeab.: posible handoff impermeabilizaciones');
  }
  if (
    data.extras.includes('punto-agua') ||
    data.extras.includes('punto-luz')
  ) {
    pending.push('Extras agua/luz: coordinar oficios');
  }
  if (data.tamanoModo === 'adjunto' && fileNames.length === 0) {
    pending.push('Indicó adjunto, pero no hay archivos');
  }
  if (data.tamanoModo === 'medir-visita' && fileNames.length === 0) {
    pending.push('Medir en visita y sin fotos adjuntas');
  }

  return pending;
}

export function buildTerrazasReviewSections(
  data: AlcanceTerrazasPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const tamano =
    needsTamanoValor(data.tamanoModo) && data.tamanoValor?.trim()
      ? `${label(data.tamanoModo)}: ${data.tamanoValor.trim()}`
      : label(data.tamanoModo);
  const extras =
    data.extras.length > 0
      ? data.extras.map((e) => label(e)).join(', ')
      : '—';

  const alcanceRows: AlcanceReviewRow[] = [
    { label: 'Terraza o balcón', value: label(data.tipoEspacio) },
    { label: 'Tipo de reforma', value: label(data.alcanceTipo) },
    { label: 'Impermeabilización', value: label(data.impermeab) },
    { label: 'Suelo exterior', value: label(data.suelo) },
    { label: 'Extras', value: extras },
    { label: 'Materiales', value: label(data.materiales) },
  ];

  const obra = formatAlcanceObraAddress(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const medidasRows: AlcanceReviewRow[] = [
    { label: 'Tamaño', value: tamano },
    { label: 'Acceso material', value: label(data.acceso) },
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
    { id: 'alcance', title: 'Alcance terraza', step: 0, rows: alcanceRows },
    { id: 'medidas', title: 'Medidas y obra', step: 1, rows: medidasRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildTerrazasSummaryHtml(
  data: AlcanceTerrazasPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = TERRAZAS_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildTerrazasReviewSections(data, fileNames),
    pendiente: buildTerrazasPendiente(data, fileNames),
    meta,
  });
}

export function buildTerrazasSummaryTelegramHtml(
  data: AlcanceTerrazasPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = TERRAZAS_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildTerrazasReviewSections(data, fileNames),
    pendiente: buildTerrazasPendiente(data, fileNames),
    meta,
  });
}

export function buildTerrazasVCard(
  data: AlcanceTerrazasPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = TERRAZAS_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toTerrazasDraftAnswers(
  data: AlcanceTerrazasPayload,
): TerrazasDraftAnswers {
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

export function mergeTerrazasDraftAnswers(
  answers: Partial<TerrazasDraftAnswers>,
): AlcanceTerrazasPayload {
  return {
    ...EMPTY_TERRAZAS_PAYLOAD,
    ...answers,
    extras: Array.isArray(answers.extras) ? answers.extras : [],
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}