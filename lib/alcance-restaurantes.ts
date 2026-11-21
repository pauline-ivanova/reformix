/**
 * Body + summary for leaf `restaurantes-bares`.
 * Spec: docs/alcance-proyecto/restaurantes-bares.md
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

export const RESTAURANTES_SLUG = 'restaurantes-bares' as const;
export const RESTAURANTES_SERVICE_LABEL = 'Restaurantes y bares';

export const RESTAURANTES_SERVICE_META: AlcanceServiceMeta = {
  slug: RESTAURANTES_SLUG,
  label: RESTAURANTES_SERVICE_LABEL,
  path: `/alcance-proyecto/${RESTAURANTES_SLUG}`,
};

export interface AlcanceRestaurantesPayload {
  zonas:
    | 'cocina'
    | 'sala'
    | 'barra'
    | 'cocina-y-sala'
    | 'integral'
    | 'no-lo-se'
    | '';
  cierre: 'pocos-dias' | '1-2-semanas' | 'mas' | 'por-fases' | 'no-lo-se' | '';
  horario:
    | 'solo-fuera-servicio'
    | 'con-cierre'
    | 'mixto'
    | 'no-lo-se'
    | '';
  extraccion:
    | 'no-tocar'
    | 'revisar'
    | 'nuevo-conducto'
    | 'no-aplica'
    | 'no-lo-se'
    | '';
  zonaAlimentos:
    | 'no'
    | 'acabados-higienicos'
    | 'instalaciones-agua'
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

export const EMPTY_RESTAURANTES_PAYLOAD: AlcanceRestaurantesPayload = {
  zonas: '',
  cierre: '',
  horario: '',
  extraccion: '',
  zonaAlimentos: '',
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

export type RestaurantesDraftAnswers = Omit<
  AlcanceRestaurantesPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  cocina: 'Cocina',
  sala: 'Sala',
  barra: 'Barra',
  'cocina-y-sala': 'Cocina y sala',
  integral: 'Integral',
  'no-lo-se': 'No lo sé',
  'pocos-dias': 'Pocos días',
  '1-2-semanas': '1–2 semanas',
  mas: 'Más tiempo',
  'por-fases': 'Por fases',
  'solo-fuera-servicio': 'Solo fuera de servicio',
  'con-cierre': 'Con cierre',
  mixto: 'Mixto',
  'no-tocar': 'No tocar',
  revisar: 'Revisar',
  'nuevo-conducto': 'Nuevo conducto',
  'no-aplica': 'No aplica',
  no: 'No',
  'acabados-higienicos': 'Acabados higiénicos',
  'instalaciones-agua': 'Instalaciones de agua',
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
  'a-ratos': 'A ratos',
  'sin-prisa': 'Sin prisa',
  '2-4-semanas': '2–4 semanas',
  urgente: 'Urgente',
};

function label(value: string | undefined | null): string {
  if (!value) return '—';
  return LABELS[value] ?? value;
}

function obraFields(data: AlcanceRestaurantesPayload): AlcanceObraFields {
  return {
    direccion: data.direccion,
    codigoPostal: data.codigoPostal,
    municipio: data.municipio,
    urgencia: data.urgencia,
    horario: data.horario as AlcanceObraFields['horario'],
    habitada: data.habitada,
  };
}

export function validateRestaurantesAlcancePayload(
  data: AlcanceRestaurantesPayload,
): string | null {
  if (
    !data.zonas ||
    !data.cierre ||
    !data.horario ||
    !data.extraccion ||
    !data.zonaAlimentos ||
    !data.materiales
  ) {
    return 'Completa el alcance HORECA.';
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

export function buildRestaurantesPendiente(
  data: AlcanceRestaurantesPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  if (data.extraccion === 'nuevo-conducto') {
    pending.push('Nuevo conducto extracción: visita / oficios');
  }
  if (data.zonaAlimentos !== 'no' && data.zonaAlimentos !== '') {
    pending.push('Zona manipulación: materiales específicos');
  }
  if (data.cierre === 'pocos-dias') {
    pending.push('Cierre corto: obra intensiva');
  }
  if (data.plano === 'si-adjunto' && fileNames.length === 0) {
    pending.push('Indicó plano adjunto, pero no hay archivos');
  }
  return pending;
}

export function buildRestaurantesReviewSections(
  data: AlcanceRestaurantesPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const alcanceRows: AlcanceReviewRow[] = [
    { label: 'Zonas de obra', value: label(data.zonas) },
    { label: 'Cierre aceptable', value: label(data.cierre) },
    { label: 'Respecto al servicio', value: label(data.horario) },
    { label: 'Extracción cocina', value: label(data.extraccion) },
    { label: 'Zona manipulación', value: label(data.zonaAlimentos) },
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
    { id: 'alcance', title: 'Alcance HORECA', step: 0, rows: alcanceRows },
    { id: 'escala', title: 'Escala y obra', step: 1, rows: escalaRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildRestaurantesSummaryHtml(
  data: AlcanceRestaurantesPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = RESTAURANTES_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildRestaurantesReviewSections(data, fileNames),
    pendiente: buildRestaurantesPendiente(data, fileNames),
    meta,
  });
}

export function buildRestaurantesSummaryTelegramHtml(
  data: AlcanceRestaurantesPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = RESTAURANTES_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildRestaurantesReviewSections(data, fileNames),
    pendiente: buildRestaurantesPendiente(data, fileNames),
    meta,
  });
}

export function buildRestaurantesVCard(
  data: AlcanceRestaurantesPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = RESTAURANTES_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toRestaurantesDraftAnswers(
  data: AlcanceRestaurantesPayload,
): RestaurantesDraftAnswers {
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

export function mergeRestaurantesDraftAnswers(
  answers: Partial<RestaurantesDraftAnswers>,
): AlcanceRestaurantesPayload {
  return {
    ...EMPTY_RESTAURANTES_PAYLOAD,
    ...answers,
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}