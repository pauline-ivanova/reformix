/**
 * Body + summary for leaf `reformas-oficinas`.
 * Spec: docs/alcance-proyecto/reformas-oficinas.md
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

export const OFICINAS_SLUG = 'reformas-oficinas' as const;
export const OFICINAS_SERVICE_LABEL = 'Reformas de oficinas';

export const OFICINAS_SERVICE_META: AlcanceServiceMeta = {
  slug: OFICINAS_SLUG,
  label: OFICINAS_SERVICE_LABEL,
  path: `/alcance-proyecto/${OFICINAS_SLUG}`,
};

export interface AlcanceOficinasPayload {
  alcanceTipo:
    | 'integral'
    | 'acabados'
    | 'distribucion-pladur'
    | 'solo-instalaciones'
    | 'no-lo-se'
    | '';
  operar: 'cerrado' | 'operar-parcial' | 'operar-total' | 'no-lo-se' | '';
  distribucion:
    | 'igual'
    | 'mover-pladur'
    | 'open-a-despachos'
    | 'despachos-a-open'
    | 'no-lo-se'
    | '';
  cableado:
    | 'no-tocar'
    | 'mas-puntos'
    | 'rehacer-canalizaciones'
    | 'no-lo-se'
    | '';
  diseno: 'estudio-externo' | 'reformix' | 'sin-proyecto' | 'no-lo-se' | '';
  materiales: 'reformix' | 'cliente' | 'mixto' | 'no-lo-se' | '';
  metros: 'hasta-80' | '80-150' | '150-300' | 'mas-300' | 'no-lo-se' | '';
  horario: 'laboral' | 'noche-fds' | 'mixto' | 'no-lo-se' | '';
  plano: 'si-adjunto' | 'visita' | 'no-lo-se' | '';
  acceso:
    | 'ascensor-carga'
    | 'ascensor-normal'
    | 'solo-escalera'
    | 'no-lo-se'
    | '';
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

export const EMPTY_OFICINAS_PAYLOAD: AlcanceOficinasPayload = {
  alcanceTipo: '',
  operar: '',
  distribucion: '',
  cableado: '',
  diseno: '',
  materiales: '',
  metros: '',
  horario: '',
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

export type OficinasDraftAnswers = Omit<
  AlcanceOficinasPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  integral: 'Integral',
  acabados: 'Acabados',
  'distribucion-pladur': 'Distribución (pladur)',
  'solo-instalaciones': 'Solo instalaciones',
  'no-lo-se': 'No lo sé',
  cerrado: 'Cerrado',
  'operar-parcial': 'Operar parcialmente',
  'operar-total': 'Seguir operando al 100%',
  igual: 'Igual que ahora',
  'mover-pladur': 'Mover tabiques (pladur)',
  'open-a-despachos': 'Open space → despachos',
  'despachos-a-open': 'Despachos → open space',
  'no-tocar': 'No tocar',
  'mas-puntos': 'Más puntos',
  'rehacer-canalizaciones': 'Rehacer canalizaciones',
  'estudio-externo': 'Estudio externo',
  reformix: 'Reformix',
  'sin-proyecto': 'Sin proyecto',
  cliente: 'Cliente',
  mixto: 'Mixto',
  'hasta-80': 'Hasta 80 m²',
  '80-150': '80–150 m²',
  '150-300': '150–300 m²',
  'mas-300': 'Más de 300 m²',
  laboral: 'Horario laboral (L–V diurno)',
  'noche-fds': 'Noche / fines de semana',
  'si-adjunto': 'Sí (adjunto)',
  visita: 'Medir en visita',
  'ascensor-carga': 'Ascensor de carga',
  'ascensor-normal': 'Ascensor normal',
  'solo-escalera': 'Solo escalera',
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

function obraFields(data: AlcanceOficinasPayload): AlcanceObraFields {
  return {
    direccion: data.direccion,
    codigoPostal: data.codigoPostal,
    municipio: data.municipio,
    urgencia: data.urgencia,
    horario: data.horario as AlcanceObraFields['horario'],
    habitada: data.habitada,
  };
}

export function validateOficinasAlcancePayload(
  data: AlcanceOficinasPayload,
): string | null {
  if (
    !data.alcanceTipo ||
    !data.operar ||
    !data.distribucion ||
    !data.cableado ||
    !data.diseno ||
    !data.materiales
  ) {
    return 'Completa el alcance de la oficina.';
  }
  if (!data.metros || !data.horario || !data.plano || !data.acceso) {
    return 'Completa escala y acceso.';
  }

  const obraError = validateAlcanceObraCore(obraFields(data));
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildOficinasPendiente(
  data: AlcanceOficinasPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const pushIfNoSe = (value: string, text: string) => {
    if (value === 'no-lo-se') pending.push(`${text}: no lo sé`);
  };

  pushIfNoSe(data.alcanceTipo, 'Tipo reforma');
  pushIfNoSe(data.operar, 'Operar durante obra');
  pushIfNoSe(data.distribucion, 'Distribución');
  pushIfNoSe(data.cableado, 'Cableado');

  if (data.operar === 'operar-total') {
    pending.push('Operar al 100%: fases estrictas');
  }
  if (data.distribucion !== 'igual' && data.distribucion !== '') {
    pending.push('Distribución: visita recomendada');
  }
  if (data.cableado === 'rehacer-canalizaciones') {
    pending.push('Rehacer canalizaciones: coordinar oficios');
  }
  if (data.plano === 'si-adjunto' && fileNames.length === 0) {
    pending.push('Indicó plano adjunto, pero no hay archivos');
  }

  return pending;
}

export function buildOficinasReviewSections(
  data: AlcanceOficinasPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const alcanceRows: AlcanceReviewRow[] = [
    { label: 'Tipo de reforma', value: label(data.alcanceTipo) },
    { label: 'Durante la obra', value: label(data.operar) },
    { label: 'Distribución', value: label(data.distribucion) },
    { label: 'Datos / electricidad', value: label(data.cableado) },
    { label: 'Proyecto de diseño', value: label(data.diseno) },
    { label: 'Materiales', value: label(data.materiales) },
  ];

  const obra = formatAlcanceObraAddress(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const escalaRows: AlcanceReviewRow[] = [
    { label: 'm² aprox.', value: label(data.metros) },
    { label: 'Horario obra preferido', value: label(data.horario) },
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
    { id: 'alcance', title: 'Alcance oficina', step: 0, rows: alcanceRows },
    { id: 'escala', title: 'Escala y obra', step: 1, rows: escalaRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildOficinasSummaryHtml(
  data: AlcanceOficinasPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = OFICINAS_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildOficinasReviewSections(data, fileNames),
    pendiente: buildOficinasPendiente(data, fileNames),
    meta,
  });
}

export function buildOficinasSummaryTelegramHtml(
  data: AlcanceOficinasPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = OFICINAS_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildOficinasReviewSections(data, fileNames),
    pendiente: buildOficinasPendiente(data, fileNames),
    meta,
  });
}

export function buildOficinasVCard(
  data: AlcanceOficinasPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = OFICINAS_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toOficinasDraftAnswers(
  data: AlcanceOficinasPayload,
): OficinasDraftAnswers {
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

export function mergeOficinasDraftAnswers(
  answers: Partial<OficinasDraftAnswers>,
): AlcanceOficinasPayload {
  return {
    ...EMPTY_OFICINAS_PAYLOAD,
    ...answers,
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}