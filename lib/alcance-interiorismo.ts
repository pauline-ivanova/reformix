/**
 * Body + summary for leaf `interiorismo-colaboracion`.
 * Spec: docs/alcance-proyecto/interiorismo-colaboracion.md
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

export const INTERIORISMO_SLUG = 'interiorismo-colaboracion' as const;
export const INTERIORISMO_SERVICE_LABEL = 'Interiorismo en colaboración';

export const INTERIORISMO_SERVICE_META: AlcanceServiceMeta = {
  slug: INTERIORISMO_SLUG,
  label: INTERIORISMO_SERVICE_LABEL,
  path: `/alcance-proyecto/${INTERIORISMO_SLUG}`,
};

export type InteriorismoTipoLocal =
  | 'vivienda'
  | 'oficina'
  | 'comercial'
  | 'otro'
  | 'no-lo-se'
  | '';

export interface AlcanceInteriorismoPayload {
  rol:
    | 'ejecucion-fiel'
    | 'coordinacion-obra'
    | 'llave-en-mano'
    | 'otro'
    | 'no-lo-se'
    | '';
  alcanceObra:
    | 'integral'
    | 'parcial'
    | 'solo-acabados'
    | 'solo-oficios'
    | 'no-lo-se'
    | '';
  marcaBlanca: 'si-total' | 'parcial' | 'no' | 'no-lo-se' | '';
  materiales:
    | 'estudio-define'
    | 'reformix-propone'
    | 'mixto'
    | 'no-lo-se'
    | '';
  comunidad:
    | 'gestiona-reformix'
    | 'gestiona-estudio'
    | 'gestiona-cliente'
    | 'no-lo-se'
    | '';
  metros:
    | 'hasta-80'
    | '80-120'
    | '120-200'
    | 'mas-200'
    | 'no-lo-se'
    | '';
  docs: 'si-adjunto' | 'en-curso' | 'no' | 'no-lo-se' | '';
  plazo:
    | 'cerrado-con-penalizacion'
    | 'cerrado-flexible'
    | 'abierto'
    | 'no-lo-se'
    | '';
  tipoLocal: InteriorismoTipoLocal;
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

export const EMPTY_INTERIORISMO_PAYLOAD: AlcanceInteriorismoPayload = {
  rol: '',
  alcanceObra: '',
  marcaBlanca: '',
  materiales: '',
  comunidad: '',
  metros: '',
  docs: '',
  plazo: '',
  tipoLocal: '',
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

export type InteriorismoDraftAnswers = Omit<
  AlcanceInteriorismoPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  'ejecucion-fiel': 'Ejecución fiel de proyecto',
  'coordinacion-obra': 'Coordinación de obra',
  'llave-en-mano': 'Llave en mano',
  otro: 'Otro',
  'no-lo-se': 'No lo sé',
  integral: 'Integral',
  parcial: 'Parcial',
  'solo-acabados': 'Solo acabados',
  'solo-oficios': 'Solo oficios',
  'si-total': 'Sí, total',
  no: 'No',
  'estudio-define': 'Define el estudio',
  'reformix-propone': 'Reformix propone',
  mixto: 'Mixto',
  'gestiona-reformix': 'Gestiona Reformix',
  'gestiona-estudio': 'Gestiona el estudio',
  'gestiona-cliente': 'Gestiona el cliente final',
  'hasta-80': 'Hasta 80 m²',
  '80-120': '80–120 m²',
  '120-200': '120–200 m²',
  'mas-200': 'Más de 200 m²',
  'si-adjunto': 'Sí, adjunto',
  'en-curso': 'En curso',
  'cerrado-con-penalizacion': 'Cerrado con penalización',
  'cerrado-flexible': 'Cerrado flexible',
  abierto: 'Abierto',
  vivienda: 'Vivienda',
  oficina: 'Oficina',
  comercial: 'Comercial',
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

/** Default habitada for obra validate when form does not set it explicitly. */
export function habitadaForInteriorismo(
  data: Pick<AlcanceInteriorismoPayload, 'habitada' | 'tipoLocal'>,
): AlcanceInteriorismoPayload['habitada'] {
  if (data.habitada) return data.habitada;
  if (data.tipoLocal === 'vivienda') return 'a-ratos';
  if (
    data.tipoLocal === 'oficina' ||
    data.tipoLocal === 'comercial' ||
    data.tipoLocal === 'otro'
  ) {
    return 'no';
  }
  return '';
}

export function validateInteriorismoAlcancePayload(
  data: AlcanceInteriorismoPayload,
): string | null {
  if (
    !data.rol ||
    !data.alcanceObra ||
    !data.marcaBlanca ||
    !data.materiales ||
    !data.comunidad
  ) {
    return 'Completa el modelo de colaboración.';
  }
  if (!data.metros || !data.docs || !data.plazo || !data.tipoLocal) {
    return 'Completa escala y proyecto.';
  }

  const withHabitada: AlcanceInteriorismoPayload = {
    ...data,
    habitada: habitadaForInteriorismo(data),
  };
  const obraError = validateAlcanceObraCore(withHabitada);
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildInteriorismoPendiente(
  data: AlcanceInteriorismoPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const pushIfNoSe = (value: string, text: string) => {
    if (value === 'no-lo-se') pending.push(`${text}: no lo sé`);
  };

  pushIfNoSe(data.docs, 'Documentación');
  pushIfNoSe(data.plazo, 'Plazo');

  if (data.docs === 'no') {
    pending.push('Sin proyecto: no cerrar precio fino');
  }
  if (data.marcaBlanca === 'si-total') {
    pending.push('Marca blanca total: proceso comercial');
  }
  if (data.plazo === 'cerrado-con-penalizacion') {
    pending.push('Plazo con penalización: revisar contrato');
  }
  if (data.docs === 'si-adjunto' && fileNames.length === 0) {
    pending.push('Proyecto adjunto indicado sin archivos');
  }

  return pending;
}

export function buildInteriorismoReviewSections(
  data: AlcanceInteriorismoPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';

  const colaboracionRows: AlcanceReviewRow[] = [
    { label: 'Rol', value: label(data.rol) },
    { label: 'Alcance de obra', value: label(data.alcanceObra) },
    { label: 'Marca blanca', value: label(data.marcaBlanca) },
    { label: 'Materiales', value: label(data.materiales) },
    { label: 'Comunidad / permisos', value: label(data.comunidad) },
  ];

  const obra = formatAlcanceObraAddress(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const proyectoRows: AlcanceReviewRow[] = [
    { label: 'm² aprox.', value: label(data.metros) },
    { label: 'Proyecto / mediciones', value: label(data.docs) },
    { label: 'Plazo', value: label(data.plazo) },
    { label: 'Tipo de espacio', value: label(data.tipoLocal) },
    { label: 'Dirección obra', value: obra || '—' },
  ];
  if (mapsUrl) {
    proyectoRows.push({
      label: 'Google Maps',
      value: 'Abrir en Maps',
      href: mapsUrl,
    });
  }
  proyectoRows.push(
    { label: 'Urgencia', value: label(data.urgencia) },
    { label: 'Horario', value: label(data.horario) },
    {
      label: 'Ocupación (obra)',
      value: label(habitadaForInteriorismo(data)),
    },
  );
  if (data.notas?.trim()) {
    proyectoRows.push({ label: 'Brief operativo', value: data.notas.trim() });
  }

  return [
    {
      id: 'colaboracion',
      title: 'Colaboración',
      step: 0,
      rows: colaboracionRows,
    },
    { id: 'proyecto', title: 'Proyecto y obra', step: 1, rows: proyectoRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildInteriorismoSummaryHtml(
  data: AlcanceInteriorismoPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = INTERIORISMO_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildInteriorismoReviewSections(data, fileNames),
    pendiente: buildInteriorismoPendiente(data, fileNames),
    meta,
  });
}

export function buildInteriorismoSummaryTelegramHtml(
  data: AlcanceInteriorismoPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = INTERIORISMO_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildInteriorismoReviewSections(data, fileNames),
    pendiente: buildInteriorismoPendiente(data, fileNames),
    meta,
  });
}

export function buildInteriorismoVCard(
  data: AlcanceInteriorismoPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = INTERIORISMO_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toInteriorismoDraftAnswers(
  data: AlcanceInteriorismoPayload,
): InteriorismoDraftAnswers {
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

export function mergeInteriorismoDraftAnswers(
  answers: Partial<InteriorismoDraftAnswers>,
): AlcanceInteriorismoPayload {
  return {
    ...EMPTY_INTERIORISMO_PAYLOAD,
    ...answers,
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}