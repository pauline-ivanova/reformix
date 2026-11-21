/**
 * Body + summary for leaf `reformas-recibidores`.
 * Spec: docs/alcance-proyecto/reformas-recibidores.md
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

export const RECIBIDORES_SLUG = 'reformas-recibidores' as const;
export const RECIBIDORES_SERVICE_LABEL = 'Reformas de recibidores';

export const RECIBIDORES_SERVICE_META: AlcanceServiceMeta = {
  slug: RECIBIDORES_SLUG,
  label: RECIBIDORES_SERVICE_LABEL,
  path: `/alcance-proyecto/${RECIBIDORES_SLUG}`,
};

export type RecibidoresTamanoModo =
  | 'm2-aprox'
  | 'metros-lineales'
  | 'adjunto'
  | 'medir-visita'
  | '';

export interface AlcanceRecibidoresPayload {
  zona: 'recibidor' | 'pasillo' | 'ambos' | 'no-lo-se' | '';
  alcanceTipo:
    | 'acabados'
    | 'almacenaje-foco'
    | 'acabados-y-almacenaje'
    | 'solo-suelo'
    | 'solo-luz'
    | 'no-lo-se'
    | '';
  almacenaje:
    | 'no'
    | 'armario-estrecho'
    | 'pladur-nicho'
    | 'banco-zapatero'
    | 'no-lo-se'
    | '';
  suelo: 'mantener' | 'cambiar' | 'nivelar-y-cambiar' | 'no-lo-se' | '';
  ilum:
    | 'mantener'
    | 'nueva-general'
    | 'espejo-con-luz'
    | 'nueva-y-espejo'
    | 'no-lo-se'
    | '';
  cuadro:
    | 'no-hay'
    | 'dejar'
    | 'ocultar-pladur'
    | 'rematar-puerta'
    | 'no-lo-se'
    | '';
  materiales: 'reformix' | 'cliente' | 'mixto' | 'no-lo-se' | '';
  tamanoModo: RecibidoresTamanoModo;
  tamanoValor?: string;
  anchoPasillo: 'menos-90' | '90-110' | 'mas-110' | 'no-lo-se' | '';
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

export const EMPTY_RECIBIDORES_PAYLOAD: AlcanceRecibidoresPayload = {
  zona: '',
  alcanceTipo: '',
  almacenaje: '',
  suelo: '',
  ilum: '',
  cuadro: '',
  materiales: '',
  tamanoModo: '',
  anchoPasillo: '',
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

export type RecibidoresDraftAnswers = Omit<
  AlcanceRecibidoresPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  recibidor: 'Recibidor',
  pasillo: 'Pasillo',
  ambos: 'Ambos',
  'no-lo-se': 'No lo sé',
  acabados: 'Acabados',
  'almacenaje-foco': 'Almacenaje como foco',
  'acabados-y-almacenaje': 'Acabados y almacenaje',
  'solo-suelo': 'Solo suelo',
  'solo-luz': 'Solo iluminación',
  no: 'No',
  'armario-estrecho': 'Armario estrecho',
  'pladur-nicho': 'Nicho pladur',
  'banco-zapatero': 'Banco / zapatero',
  mantener: 'Mantener',
  cambiar: 'Cambiar',
  'nivelar-y-cambiar': 'Nivelar y cambiar',
  'nueva-general': 'Nueva iluminación general',
  'espejo-con-luz': 'Espejo con luz',
  'nueva-y-espejo': 'Nueva iluminación y espejo',
  'no-hay': 'No hay cuadro visible',
  dejar: 'Dejar visible',
  'ocultar-pladur': 'Ocultar con pladur',
  'rematar-puerta': 'Rematar con puerta',
  reformix: 'Reformix',
  cliente: 'Cliente',
  mixto: 'Mixto',
  'm2-aprox': 'm² aproximados',
  'metros-lineales': 'Metros lineales',
  adjunto: 'Adjunto plano / croquis',
  'medir-visita': 'Medir en visita',
  'menos-90': 'Menos de 90 cm',
  '90-110': '90–110 cm',
  'mas-110': 'Más de 110 cm',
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

export function needsTamanoValor(tamanoModo: RecibidoresTamanoModo): boolean {
  return tamanoModo === 'm2-aprox' || tamanoModo === 'metros-lineales';
}

export function validateRecibidoresAlcancePayload(
  data: AlcanceRecibidoresPayload,
): string | null {
  if (
    !data.zona ||
    !data.alcanceTipo ||
    !data.almacenaje ||
    !data.suelo ||
    !data.ilum ||
    !data.cuadro ||
    !data.materiales
  ) {
    return 'Completa el alcance del recibidor.';
  }
  if (!data.tamanoModo || !data.anchoPasillo || !data.ascensor) {
    return 'Completa medidas y acceso.';
  }
  if (needsTamanoValor(data.tamanoModo) && !data.tamanoValor?.trim()) {
    return 'Indica el valor aproximado (m² o metros lineales).';
  }

  const obraError = validateAlcanceObraCore(data);
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildRecibidoresPendiente(
  data: AlcanceRecibidoresPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const pushIfNoSe = (value: string, text: string) => {
    if (value === 'no-lo-se') pending.push(`${text}: no lo sé`);
  };

  pushIfNoSe(data.anchoPasillo, 'Ancho pasillo');
  pushIfNoSe(data.almacenaje, 'Almacenaje');

  if (
    data.anchoPasillo === 'menos-90' &&
    data.almacenaje === 'armario-estrecho'
  ) {
    pending.push('Ancho <90 cm + armario: validar viabilidad');
  }
  if (data.cuadro === 'ocultar-pladur') {
    pending.push('Cuadro oculto pladur: sync pladur/elec');
  }
  if (data.almacenaje === 'pladur-nicho') {
    pending.push('Nicho pladur: leaf pladur si solo eso');
  }
  if (data.tamanoModo === 'adjunto' && fileNames.length === 0) {
    pending.push('Indicó adjunto, pero no hay archivos');
  }
  if (data.tamanoModo === 'medir-visita' && fileNames.length === 0) {
    pending.push('Medir en visita y sin fotos adjuntas');
  }

  return pending;
}

export function buildRecibidoresReviewSections(
  data: AlcanceRecibidoresPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const tamano =
    needsTamanoValor(data.tamanoModo) && data.tamanoValor?.trim()
      ? `${label(data.tamanoModo)}: ${data.tamanoValor.trim()}`
      : label(data.tamanoModo);

  const alcanceRows: AlcanceReviewRow[] = [
    { label: 'Zona', value: label(data.zona) },
    { label: 'Tipo de obra', value: label(data.alcanceTipo) },
    { label: 'Almacenaje', value: label(data.almacenaje) },
    { label: 'Suelo', value: label(data.suelo) },
    { label: 'Iluminación', value: label(data.ilum) },
    { label: 'Cuadro eléctrico', value: label(data.cuadro) },
    { label: 'Materiales', value: label(data.materiales) },
  ];

  const obra = formatAlcanceObraAddress(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const medidasRows: AlcanceReviewRow[] = [
    { label: 'Tamaño', value: tamano },
    { label: 'Ancho pasillo', value: label(data.anchoPasillo) },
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
    { label: '¿Se vive en la vivienda?', value: label(data.habitada) },
  );
  if (data.notas?.trim()) {
    medidasRows.push({ label: 'Nota crítica', value: data.notas.trim() });
  }

  return [
    { id: 'alcance', title: 'Alcance recibidor', step: 0, rows: alcanceRows },
    { id: 'medidas', title: 'Medidas y obra', step: 1, rows: medidasRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildRecibidoresSummaryHtml(
  data: AlcanceRecibidoresPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = RECIBIDORES_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildRecibidoresReviewSections(data, fileNames),
    pendiente: buildRecibidoresPendiente(data, fileNames),
    meta,
  });
}

export function buildRecibidoresSummaryTelegramHtml(
  data: AlcanceRecibidoresPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = RECIBIDORES_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildRecibidoresReviewSections(data, fileNames),
    pendiente: buildRecibidoresPendiente(data, fileNames),
    meta,
  });
}

export function buildRecibidoresVCard(
  data: AlcanceRecibidoresPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = RECIBIDORES_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toRecibidoresDraftAnswers(
  data: AlcanceRecibidoresPayload,
): RecibidoresDraftAnswers {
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

export function mergeRecibidoresDraftAnswers(
  answers: Partial<RecibidoresDraftAnswers>,
): AlcanceRecibidoresPayload {
  return {
    ...EMPTY_RECIBIDORES_PAYLOAD,
    ...answers,
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}