/**
 * Body + summary for leaf `gimnasios-centros-deportivos`.
 * Spec: docs/alcance-proyecto/gimnasios-centros-deportivos.md
 */

import {
  buildAlcanceMapsSearchUrl,
  formatAlcanceObraAddress,
  validateAlcanceContact,
  validateAlcanceObraCore,
  type AlcanceObraFields,
  type AlcanceServiceMeta,
} from './alcance-shared';
import {
  buildAlcanceOpsEmailHtml,
  buildAlcanceOpsTelegramHtml,
  buildAlcanceOpsVCard,
  type AlcanceReviewRow,
  type AlcanceReviewSection,
} from './alcance-ops-summary';

export const GIMNASIOS_SLUG = 'gimnasios-centros-deportivos' as const;
export const GIMNASIOS_SERVICE_LABEL = 'Gimnasios y centros deportivos';

export const GIMNASIOS_SERVICE_META: AlcanceServiceMeta = {
  slug: GIMNASIOS_SLUG,
  label: GIMNASIOS_SERVICE_LABEL,
  path: `/alcance-proyecto/${GIMNASIOS_SLUG}`,
};

export interface AlcanceGimnasiosPayload {
  zonas:
    | 'sala'
    | 'vestuarios'
    | 'sala-y-vestuarios'
    | 'integral'
    | 'parcial'
    | 'no-lo-se'
    | '';
  suelo:
    | 'mantener'
    | 'tecnico-impacto'
    | 'ceramica'
    | 'mixto'
    | 'no-lo-se'
    | '';
  ventilacion:
    | 'no-tocar'
    | 'revisar'
    | 'nuevo-sistema'
    | 'solo-extraccion'
    | 'no-lo-se'
    | '';
  cierre: 'pocos-dias' | '1-2-semanas' | 'mas' | 'por-fases' | 'no-lo-se' | '';
  horario:
    | 'solo-fuera-apertura'
    | 'con-cierre'
    | 'mixto'
    | 'no-lo-se'
    | '';
  materiales: 'reformix' | 'cliente' | 'mixto' | 'no-lo-se' | '';
  metros: 'hasta-150' | '150-400' | 'mas-400' | 'no-lo-se' | '';
  plano: 'si-adjunto' | 'visita' | 'no-lo-se' | '';
  acceso: 'facil' | 'dificil' | 'horario-restringido' | 'no-lo-se' | '';
  notas?: string;
  direccion: string;
  codigoPostal: string;
  municipio: string;
  urgencia: 'sin-prisa' | '2-4-semanas' | 'urgente' | '';
  habitada: 'si' | 'no' | 'a-ratos' | '';
  nombre: string;
  apellidos: string;
  phone: string;
  email?: string;
  privacyConsent: boolean;
}

export const EMPTY_GIMNASIOS_PAYLOAD: AlcanceGimnasiosPayload = {
  zonas: '',
  suelo: '',
  ventilacion: '',
  cierre: '',
  horario: '',
  materiales: '',
  metros: '',
  plano: '',
  acceso: '',
  direccion: '',
  codigoPostal: '',
  municipio: '',
  urgencia: '',
  habitada: '',
  nombre: '',
  apellidos: '',
  phone: '',
  email: '',
  privacyConsent: false,
};

export type GimnasiosDraftAnswers = Omit<
  AlcanceGimnasiosPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  sala: 'Sala',
  vestuarios: 'Vestuarios',
  'sala-y-vestuarios': 'Sala y vestuarios',
  integral: 'Integral',
  parcial: 'Parcial',
  'no-lo-se': 'No lo sé',
  mantener: 'Mantener actual',
  'tecnico-impacto': 'Suelo técnico / impacto',
  ceramica: 'Cerámica',
  mixto: 'Mixto',
  'no-tocar': 'No tocar',
  revisar: 'Revisar',
  'nuevo-sistema': 'Nuevo sistema',
  'solo-extraccion': 'Solo extracción',
  'pocos-dias': 'Pocos días',
  '1-2-semanas': '1–2 semanas',
  mas: 'Más tiempo',
  'por-fases': 'Por fases',
  'solo-fuera-apertura': 'Solo fuera de apertura',
  'con-cierre': 'Con cierre',
  reformix: 'Reformix',
  cliente: 'Cliente',
  'hasta-150': 'Hasta 150 m²',
  '150-400': '150–400 m²',
  'mas-400': 'Más de 400 m²',
  'si-adjunto': 'Sí (adjunto)',
  visita: 'Medir en visita',
  facil: 'Fácil',
  dificil: 'Difícil',
  'horario-restringido': 'Horario restringido',
  si: 'Sí',
  no: 'No',
  'a-ratos': 'A ratos',
  'sin-prisa': 'Sin prisa',
  '2-4-semanas': '2–4 semanas',
  urgente: 'Urgente',
};

function label(value: string | undefined | null): string {
  if (!value) return '—';
  return LABELS[value] ?? value;
}

function obraFields(data: AlcanceGimnasiosPayload): AlcanceObraFields {
  return {
    direccion: data.direccion,
    codigoPostal: data.codigoPostal,
    municipio: data.municipio,
    urgencia: data.urgencia,
    horario: data.horario as AlcanceObraFields['horario'],
    habitada: data.habitada,
  };
}

export function validateGimnasiosAlcancePayload(
  data: AlcanceGimnasiosPayload,
): string | null {
  if (
    !data.zonas ||
    !data.suelo ||
    !data.ventilacion ||
    !data.cierre ||
    !data.horario ||
    !data.materiales
  ) {
    return 'Completa el alcance del gimnasio.';
  }
  if (!data.metros || !data.plano || !data.acceso) {
    return 'Completa escala y acceso.';
  }

  const obraError = validateAlcanceObraCore(obraFields(data));
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildGimnasiosPendiente(
  data: AlcanceGimnasiosPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  if (data.suelo === 'tecnico-impacto') {
    pending.push('Suelo técnico: material específico');
  }
  if (data.ventilacion === 'nuevo-sistema') {
    pending.push('Nuevo sistema clima: visita');
  }
  if (data.cierre === 'por-fases') {
    pending.push('Por fases: operar por zonas');
  }
  if (data.plano === 'si-adjunto' && fileNames.length === 0) {
    pending.push('Indicó plano adjunto, pero no hay archivos');
  }
  return pending;
}

export function buildGimnasiosReviewSections(
  data: AlcanceGimnasiosPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const alcanceRows: AlcanceReviewRow[] = [
    { label: 'Zonas de obra', value: label(data.zonas) },
    { label: 'Suelo', value: label(data.suelo) },
    { label: 'Ventilación / clima', value: label(data.ventilacion) },
    { label: 'Cierre', value: label(data.cierre) },
    { label: 'Respecto a apertura', value: label(data.horario) },
    { label: 'Materiales', value: label(data.materiales) },
  ];

  const obra = formatAlcanceObraAddress(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const escalaRows: AlcanceReviewRow[] = [
    { label: 'm² aprox.', value: label(data.metros) },
    { label: 'Plano', value: label(data.plano) },
    { label: 'Acceso carga', value: label(data.acceso) },
    { label: 'Dirección obra', value: obra || '—' },
  ];
  if (mapsUrl) {
    escalaRows.push({
      label: 'Google Maps',
      value: 'Abrir en Maps',
      href: mapsUrl,
    });
  }
  escalaRows.push(
    { label: 'Urgencia', value: label(data.urgencia) },
    { label: '¿Espacio en uso?', value: label(data.habitada) },
  );
  if (data.notas?.trim()) {
    escalaRows.push({ label: 'Notas', value: data.notas.trim() });
  }

  return [
    { id: 'alcance', title: 'Alcance gym', step: 0, rows: alcanceRows },
    { id: 'escala', title: 'Escala y obra', step: 1, rows: escalaRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildGimnasiosSummaryHtml(
  data: AlcanceGimnasiosPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = GIMNASIOS_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildGimnasiosReviewSections(data, fileNames),
    pendiente: buildGimnasiosPendiente(data, fileNames),
    meta,
  });
}

export function buildGimnasiosSummaryTelegramHtml(
  data: AlcanceGimnasiosPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = GIMNASIOS_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildGimnasiosReviewSections(data, fileNames),
    pendiente: buildGimnasiosPendiente(data, fileNames),
    meta,
  });
}

export function buildGimnasiosVCard(
  data: AlcanceGimnasiosPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = GIMNASIOS_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toGimnasiosDraftAnswers(
  data: AlcanceGimnasiosPayload,
): GimnasiosDraftAnswers {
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

export function mergeGimnasiosDraftAnswers(
  answers: Partial<GimnasiosDraftAnswers>,
): AlcanceGimnasiosPayload {
  return {
    ...EMPTY_GIMNASIOS_PAYLOAD,
    ...answers,
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}