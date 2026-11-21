/**
 * Body + summary for leaf `clinicas-centros-sanitarios`.
 * Spec: docs/alcance-proyecto/clinicas-centros-sanitarios.md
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

export const CLINICAS_SLUG = 'clinicas-centros-sanitarios' as const;
export const CLINICAS_SERVICE_LABEL = 'Clínicas y centros sanitarios';

export const CLINICAS_SERVICE_META: AlcanceServiceMeta = {
  slug: CLINICAS_SLUG,
  label: CLINICAS_SERVICE_LABEL,
  path: `/alcance-proyecto/${CLINICAS_SLUG}`,
};

export interface AlcanceClinicasPayload {
  zonas:
    | 'consultas'
    | 'espera'
    | 'aseos'
    | 'consultas-y-espera'
    | 'integral'
    | 'no-lo-se'
    | '';
  cierre: 'pocos-dias' | '1-2-semanas' | 'mas' | 'por-fases' | 'no-lo-se' | '';
  horario:
    | 'solo-fuera-atencion'
    | 'con-cierre'
    | 'mixto'
    | 'no-lo-se'
    | '';
  acabadosHigienicos:
    | 'estandar'
    | 'lavables'
    | 'humeda-clinica'
    | 'mixto'
    | 'no-lo-se'
    | '';
  instalaciones:
    | 'no-tocar'
    | 'agua-desagues'
    | 'elec-especial'
    | 'ambos'
    | 'no-lo-se'
    | '';
  materiales: 'reformix' | 'cliente' | 'mixto' | 'no-lo-se' | '';
  metros: 'hasta-80' | '80-150' | '150-300' | 'mas-300' | 'no-lo-se' | '';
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

export const EMPTY_CLINICAS_PAYLOAD: AlcanceClinicasPayload = {
  zonas: '',
  cierre: '',
  horario: '',
  acabadosHigienicos: '',
  instalaciones: '',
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

export type ClinicasDraftAnswers = Omit<
  AlcanceClinicasPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  consultas: 'Consultas',
  espera: 'Sala de espera',
  aseos: 'Aseos',
  'consultas-y-espera': 'Consultas y espera',
  integral: 'Integral',
  'no-lo-se': 'No lo sé',
  'pocos-dias': 'Pocos días',
  '1-2-semanas': '1–2 semanas',
  mas: 'Más tiempo',
  'por-fases': 'Por fases',
  'solo-fuera-atencion': 'Solo fuera de atención',
  'con-cierre': 'Con cierre',
  mixto: 'Mixto',
  estandar: 'Estándar',
  lavables: 'Lavables',
  'humeda-clinica': 'Zona húmeda clínica',
  'no-tocar': 'No tocar',
  'agua-desagues': 'Agua y desagües',
  'elec-especial': 'Electricidad especial',
  ambos: 'Ambos',
  reformix: 'Reformix',
  cliente: 'Cliente',
  'hasta-80': 'Hasta 80 m²',
  '80-150': '80–150 m²',
  '150-300': '150–300 m²',
  'mas-300': 'Más de 300 m²',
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

function obraFields(data: AlcanceClinicasPayload): AlcanceObraFields {
  return {
    direccion: data.direccion,
    codigoPostal: data.codigoPostal,
    municipio: data.municipio,
    urgencia: data.urgencia,
    horario: data.horario as AlcanceObraFields['horario'],
    habitada: data.habitada,
  };
}

export function validateClinicasAlcancePayload(
  data: AlcanceClinicasPayload,
): string | null {
  if (
    !data.zonas ||
    !data.cierre ||
    !data.horario ||
    !data.acabadosHigienicos ||
    !data.instalaciones ||
    !data.materiales
  ) {
    return 'Completa el alcance sanitario.';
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

export function buildClinicasPendiente(
  data: AlcanceClinicasPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  if (data.instalaciones !== 'no-tocar' && data.instalaciones !== '') {
    pending.push('Instalaciones clínicas: visita / oficios');
  }
  if (data.acabadosHigienicos === 'humeda-clinica') {
    pending.push('Zona húmeda clínica: materiales específicos');
  }
  if (data.cierre === 'por-fases') {
    pending.push('Por fases: operar por zonas');
  }
  if (data.plano === 'si-adjunto' && fileNames.length === 0) {
    pending.push('Indicó plano adjunto, pero no hay archivos');
  }
  return pending;
}

export function buildClinicasReviewSections(
  data: AlcanceClinicasPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const alcanceRows: AlcanceReviewRow[] = [
    { label: 'Zonas de obra', value: label(data.zonas) },
    { label: 'Cierre aceptable', value: label(data.cierre) },
    { label: 'Respecto a atención', value: label(data.horario) },
    { label: 'Acabados clínicos', value: label(data.acabadosHigienicos) },
    { label: 'Instalaciones', value: label(data.instalaciones) },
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
    { id: 'alcance', title: 'Alcance sanitario', step: 0, rows: alcanceRows },
    { id: 'escala', title: 'Escala y obra', step: 1, rows: escalaRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildClinicasSummaryHtml(
  data: AlcanceClinicasPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = CLINICAS_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildClinicasReviewSections(data, fileNames),
    pendiente: buildClinicasPendiente(data, fileNames),
    meta,
  });
}

export function buildClinicasSummaryTelegramHtml(
  data: AlcanceClinicasPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = CLINICAS_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildClinicasReviewSections(data, fileNames),
    pendiente: buildClinicasPendiente(data, fileNames),
    meta,
  });
}

export function buildClinicasVCard(
  data: AlcanceClinicasPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = CLINICAS_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toClinicasDraftAnswers(
  data: AlcanceClinicasPayload,
): ClinicasDraftAnswers {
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

export function mergeClinicasDraftAnswers(
  answers: Partial<ClinicasDraftAnswers>,
): AlcanceClinicasPayload {
  return {
    ...EMPTY_CLINICAS_PAYLOAD,
    ...answers,
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}