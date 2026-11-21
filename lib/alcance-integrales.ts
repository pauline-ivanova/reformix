/**
 * Body + summary for leaf `reformas-integrales-pisos`.
 * Spec: docs/alcance-proyecto/reformas-integrales-pisos.md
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

export const INTEGRALES_SLUG = 'reformas-integrales-pisos' as const;
export const INTEGRALES_SERVICE_LABEL = 'Reformas integrales de pisos';

export const INTEGRALES_SERVICE_META: AlcanceServiceMeta = {
  slug: INTEGRALES_SLUG,
  label: INTEGRALES_SERVICE_LABEL,
  path: `/alcance-proyecto/${INTEGRALES_SLUG}`,
};

export type IntegralesAlcanceTipo =
  | 'integral-completa'
  | 'parcial-varias-estancias'
  | 'redistribucion-foco'
  | 'acabados-sin-tirar'
  | 'no-lo-se'
  | '';

export type IntegralesMetros =
  | 'hasta-60'
  | '60-80'
  | '80-100'
  | '100-120'
  | 'mas-120'
  | 'no-lo-se'
  | '';

export type IntegralesRedistribucion =
  | 'no'
  | 'abrir-cocina'
  | 'tirar-tabiques'
  | 'cambiar-mucho'
  | 'no-lo-se'
  | '';

export type IntegralesHumedas =
  | 'cocina-y-banos'
  | 'solo-cocina'
  | 'solo-banos'
  | 'ninguna'
  | 'no-lo-se'
  | '';

export type IntegralesNumBanos = '0' | '1' | '2' | '3+' | 'no-lo-se' | '';

export type IntegralesEstancia =
  | 'cocina'
  | 'banos'
  | 'salon'
  | 'dormitorios'
  | 'pasillo'
  | 'otro';

export type IntegralesMateriales =
  | 'reformix-llave'
  | 'cliente-mixto'
  | 'cliente-casi-todo'
  | 'no-lo-se'
  | '';

export type IntegralesEstado =
  | 'vacio'
  | 'habitado'
  | 'obra-empezada'
  | 'no-lo-se'
  | '';

export type IntegralesVivir =
  | 'no'
  | 'si'
  | 'parcial-fases'
  | 'no-lo-se'
  | '';

export type IntegralesPlano =
  | 'si-adjunto'
  | 'solo-fotos'
  | 'medir-visita'
  | 'no-lo-se'
  | '';

export interface AlcanceIntegralesPayload {
  alcanceTipo: IntegralesAlcanceTipo;
  metrosPiso: IntegralesMetros;
  redistribucion: IntegralesRedistribucion;
  incluyeHumedas: IntegralesHumedas;
  numBanos: IntegralesNumBanos;
  estanciasTocadas: IntegralesEstancia[];
  materiales: IntegralesMateriales;
  estadoVivienda: IntegralesEstado;
  vivirDuranteObra: IntegralesVivir;
  plano: IntegralesPlano;
  ascensor: 'si' | 'no' | 'no-lo-se' | '';
  descarga: 'si' | 'no' | 'no-lo-se' | '';
  notas?: string;
  direccion: string;
  codigoPostal: string;
  municipio: string;
  urgencia: 'sin-prisa' | '2-4-semanas' | 'urgente' | '';
  horario: 'laboral' | 'tardes-fds' | 'a-convenir' | 'no-lo-se' | '';
  /** Derived from vivirDuranteObra for shared obra validate. */
  habitada: 'si' | 'no' | 'a-ratos' | '';
  nombre: string;
  apellidos: string;
  phone: string;
  email?: string;
  privacyConsent: boolean;
}

export const EMPTY_INTEGRALES_PAYLOAD: AlcanceIntegralesPayload = {
  alcanceTipo: '',
  metrosPiso: '',
  redistribucion: '',
  incluyeHumedas: '',
  numBanos: '',
  estanciasTocadas: [],
  materiales: '',
  estadoVivienda: '',
  vivirDuranteObra: '',
  plano: '',
  ascensor: '',
  descarga: '',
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

export type IntegralesDraftAnswers = Omit<
  AlcanceIntegralesPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  'integral-completa': 'Integral completa',
  'parcial-varias-estancias': 'Parcial (varias estancias)',
  'redistribucion-foco': 'Redistribución (tirar/abrir)',
  'acabados-sin-tirar': 'Acabados sin tirar tabiques',
  'no-lo-se': 'No lo sé',
  'hasta-60': 'Hasta 60 m²',
  '60-80': '60–80 m²',
  '80-100': '80–100 m²',
  '100-120': '100–120 m²',
  'mas-120': 'Más de 120 m²',
  no: 'No',
  'abrir-cocina': 'Abrir cocina',
  'tirar-tabiques': 'Tirar tabiques',
  'cambiar-mucho': 'Cambiar mucho',
  'cocina-y-banos': 'Cocina y baños',
  'solo-cocina': 'Solo cocina',
  'solo-banos': 'Solo baños',
  ninguna: 'Ninguna',
  '0': '0',
  '1': '1',
  '2': '2',
  '3+': '3+',
  cocina: 'Cocina',
  banos: 'Baños',
  salon: 'Salón',
  dormitorios: 'Dormitorios',
  pasillo: 'Pasillo',
  otro: 'Otro',
  'reformix-llave': 'Reformix llave en mano',
  'cliente-mixto': 'Cliente mixto',
  'cliente-casi-todo': 'Cliente casi todo',
  vacio: 'Vacío',
  habitado: 'Habitado',
  'obra-empezada': 'Obra empezada',
  si: 'Sí',
  'parcial-fases': 'Parcial / por fases',
  'si-adjunto': 'Sí (adjunto)',
  'solo-fotos': 'Solo fotos',
  'medir-visita': 'Medir en visita',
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

export function habitadaFromVivir(
  value: IntegralesVivir,
): AlcanceIntegralesPayload['habitada'] {
  if (value === 'si') return 'si';
  if (value === 'no') return 'no';
  if (value === 'parcial-fases' || value === 'no-lo-se') return 'a-ratos';
  return '';
}

export function showsNumBanos(incluye: IntegralesHumedas): boolean {
  return (
    incluye === 'cocina-y-banos' ||
    incluye === 'solo-banos'
  );
}

export function showsEstanciasTocadas(
  alcanceTipo: IntegralesAlcanceTipo,
): boolean {
  return (
    alcanceTipo === 'parcial-varias-estancias' ||
    alcanceTipo === 'acabados-sin-tirar' ||
    alcanceTipo === 'no-lo-se'
  );
}

export function validateIntegralesAlcancePayload(
  data: AlcanceIntegralesPayload,
): string | null {
  if (
    !data.alcanceTipo ||
    !data.metrosPiso ||
    !data.redistribucion ||
    !data.incluyeHumedas ||
    !data.materiales
  ) {
    return 'Completa el alcance del piso.';
  }
  if (
    showsEstanciasTocadas(data.alcanceTipo) &&
    data.estanciasTocadas.length === 0
  ) {
    return 'Indica las estancias que entran en la reforma.';
  }
  if (
    !data.estadoVivienda ||
    !data.vivirDuranteObra ||
    !data.plano ||
    !data.ascensor ||
    !data.descarga
  ) {
    return 'Completa obra y convivencia.';
  }

  const withHabitada: AlcanceIntegralesPayload = {
    ...data,
    habitada: data.habitada || habitadaFromVivir(data.vivirDuranteObra),
  };
  const obraError = validateAlcanceObraCore(withHabitada);
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildIntegralesPendiente(
  data: AlcanceIntegralesPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const pushIfNoSe = (value: string, text: string) => {
    if (value === 'no-lo-se') pending.push(`${text}: no lo sé`);
  };

  pushIfNoSe(data.alcanceTipo, 'Tipo de reforma');
  pushIfNoSe(data.metrosPiso, 'm² del piso');
  pushIfNoSe(data.redistribucion, 'Redistribución');
  pushIfNoSe(data.incluyeHumedas, 'Cocina/baños');
  pushIfNoSe(data.vivirDuranteObra, 'Vivir durante obra');

  if (
    data.redistribucion === 'tirar-tabiques' ||
    data.redistribucion === 'cambiar-mucho' ||
    data.redistribucion === 'abrir-cocina'
  ) {
    pending.push('Redistribución: visita recomendada');
  }
  if (
    data.vivirDuranteObra === 'si' &&
    data.alcanceTipo === 'integral-completa'
  ) {
    pending.push('Vivir en integral completa: alinear expectativa (FAQ)');
  }
  if (data.incluyeHumedas !== 'ninguna' && data.incluyeHumedas !== '') {
    pending.push(
      'Cocina/baños en alcance: sugerir cuestionarios leaf tras 1ª respuesta',
    );
  }
  if (data.metrosPiso === 'no-lo-se' && data.plano !== 'si-adjunto') {
    pending.push('Sin m² + sin plano: pedir fotos/m² en WA');
  }
  if (data.plano === 'si-adjunto' && fileNames.length === 0) {
    pending.push('Indicó plano adjunto, pero no hay archivos');
  }
  if (data.plano === 'medir-visita' && fileNames.length === 0) {
    pending.push('Medir en visita y sin fotos adjuntas');
  }

  return pending;
}

export function buildIntegralesReviewSections(
  data: AlcanceIntegralesPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const estancias =
    data.estanciasTocadas.length > 0
      ? data.estanciasTocadas.map((e) => label(e)).join(', ')
      : '—';

  const alcanceRows: AlcanceReviewRow[] = [
    { label: 'Tipo de reforma', value: label(data.alcanceTipo) },
    { label: 'm² del piso', value: label(data.metrosPiso) },
    { label: 'Redistribución', value: label(data.redistribucion) },
    { label: 'Cocina / baños', value: label(data.incluyeHumedas) },
  ];
  if (showsNumBanos(data.incluyeHumedas) && data.numBanos) {
    alcanceRows.push({ label: 'Baños tocados', value: label(data.numBanos) });
  }
  if (showsEstanciasTocadas(data.alcanceTipo)) {
    alcanceRows.push({ label: 'Estancias', value: estancias });
  }
  alcanceRows.push({
    label: 'Materiales',
    value: label(data.materiales),
  });

  const obra = formatAlcanceObraAddress(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const obraRows: AlcanceReviewRow[] = [
    { label: 'Estado vivienda', value: label(data.estadoVivienda) },
    { label: 'Vivir durante obra', value: label(data.vivirDuranteObra) },
    { label: 'Plano / croquis', value: label(data.plano) },
    { label: 'Ascensor', value: label(data.ascensor) },
    { label: 'Descarga', value: label(data.descarga) },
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
  );
  if (data.notas?.trim()) {
    obraRows.push({ label: 'Nota crítica', value: data.notas.trim() });
  }

  return [
    { id: 'alcance', title: 'Alcance del piso', step: 0, rows: alcanceRows },
    { id: 'obra', title: 'Obra y convivencia', step: 1, rows: obraRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildIntegralesSummaryHtml(
  data: AlcanceIntegralesPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = INTEGRALES_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildIntegralesReviewSections(data, fileNames),
    pendiente: buildIntegralesPendiente(data, fileNames),
    meta,
  });
}

export function buildIntegralesSummaryTelegramHtml(
  data: AlcanceIntegralesPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = INTEGRALES_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildIntegralesReviewSections(data, fileNames),
    pendiente: buildIntegralesPendiente(data, fileNames),
    meta,
  });
}

export function buildIntegralesVCard(
  data: AlcanceIntegralesPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = INTEGRALES_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toIntegralesDraftAnswers(
  data: AlcanceIntegralesPayload,
): IntegralesDraftAnswers {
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

export function mergeIntegralesDraftAnswers(
  answers: Partial<IntegralesDraftAnswers>,
): AlcanceIntegralesPayload {
  return {
    ...EMPTY_INTEGRALES_PAYLOAD,
    ...answers,
    estanciasTocadas: Array.isArray(answers.estanciasTocadas)
      ? answers.estanciasTocadas
      : [],
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}
