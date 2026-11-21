/**
 * Body + summary for leaf `reformas-banos`.
 * Spec: docs/alcance-proyecto/reformas-banos.md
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

export const BANOS_SLUG = 'reformas-banos' as const;
export const BANOS_SERVICE_LABEL = 'Reformas de baños';

export const BANOS_SERVICE_META: AlcanceServiceMeta = {
  slug: BANOS_SLUG,
  label: BANOS_SERVICE_LABEL,
  path: `/alcance-proyecto/${BANOS_SLUG}`,
};

export type BanosTipoEstancia =
  | 'bano'
  | 'aseo'
  | 'bano-y-aseo'
  | 'varios-banos'
  | 'no-lo-se'
  | '';

export type BanosNumEstancias = '1' | '2' | '3+' | '';

export type BanosAlcanceTipo =
  | 'integral'
  | 'parcial-acabados'
  | 'cambio-plato-banera'
  | 'solo-sanitarios'
  | 'no-lo-se'
  | '';

export type BanosCambioLayout =
  | 'igual'
  | 'mover-sanitarios'
  | 'redistribuir'
  | 'no-lo-se'
  | '';

export type BanosMateriales =
  | 'reformix'
  | 'cliente'
  | 'mixto'
  | 'no-lo-se'
  | '';

export type BanosZonaDucha =
  | 'plato-se-queda'
  | 'plato-nuevo'
  | 'banera-a-plato'
  | 'banera-se-queda'
  | 'banera-nueva'
  | 'no-aplica'
  | 'no-lo-se'
  | '';

export type BanosImpermeab =
  | 'plato-obra'
  | 'dudas-filtraciones'
  | 'no-necesario'
  | 'no-lo-se'
  | '';

export type BanosFontaneria =
  | 'no-tocar'
  | 'mismas-tomas'
  | 'mover-tomas'
  | 'rehacer-desagues'
  | 'no-lo-se'
  | '';

export type BanosElectricidad =
  | 'no-tocar'
  | 'mas-puntos-luz'
  | 'extractor'
  | 'rehacer-zona'
  | 'no-lo-se'
  | '';

export type BanosSanitario =
  | 'inodoro'
  | 'lavabo-mueble'
  | 'griferia'
  | 'mampara'
  | 'ninguno';

export type BanosAcabado =
  | 'alicatado'
  | 'suelo'
  | 'pintura-techo'
  | 'pladur'
  | 'ninguno';

export type BanosTamanoModo = 'm2-aprox' | 'adjunto' | 'medir-visita' | '';

export type BanosHabitabilidad =
  | 'otro-bano-ok'
  | 'unico-bano'
  | 'provisional'
  | 'no-lo-se'
  | '';

export interface AlcanceBanosPayload {
  tipoEstancia: BanosTipoEstancia;
  numEstancias: BanosNumEstancias;
  alcanceTipo: BanosAlcanceTipo;
  cambioLayout: BanosCambioLayout;
  materialesCliente: BanosMateriales;
  zonaDucha: BanosZonaDucha;
  impermeabilizacion: BanosImpermeab;
  fontaneriaAlcance: BanosFontaneria;
  electricidadAlcance: BanosElectricidad;
  sanitarios: BanosSanitario[];
  acabados: BanosAcabado[];
  tamanoModo: BanosTamanoModo;
  tamanoValor?: string;
  habitabilidad: BanosHabitabilidad;
  ascensor: 'si' | 'no' | 'no-lo-se' | '';
  descarga: 'si' | 'no' | 'no-lo-se' | '';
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

export const EMPTY_BANOS_PAYLOAD: AlcanceBanosPayload = {
  tipoEstancia: '',
  numEstancias: '',
  alcanceTipo: '',
  cambioLayout: '',
  materialesCliente: '',
  zonaDucha: '',
  impermeabilizacion: '',
  fontaneriaAlcance: '',
  electricidadAlcance: '',
  sanitarios: [],
  acabados: [],
  tamanoModo: '',
  habitabilidad: '',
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

export type BanosDraftAnswers = Omit<
  AlcanceBanosPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  bano: 'Baño',
  aseo: 'Aseo',
  'bano-y-aseo': 'Baño y aseo',
  'varios-banos': 'Varios baños',
  'no-lo-se': 'No lo sé',
  '1': '1',
  '2': '2',
  '3+': '3 o más',
  integral: 'Integral (vaciar + instalaciones + acabados + sanitarios)',
  'parcial-acabados': 'Parcial acabados (sanitarios se quedan)',
  'cambio-plato-banera': 'Cambio plato / bañera ± obra húmeda',
  'solo-sanitarios': 'Solo sanitarios (obra mínima)',
  igual: 'Se mantiene la distribución',
  'mover-sanitarios': 'Mover sanitarios / desagües',
  redistribuir: 'Redistribuir',
  reformix: 'Aporta Reformix',
  cliente: 'Aporta el cliente',
  mixto: 'Mixto',
  'plato-se-queda': 'Plato se queda',
  'plato-nuevo': 'Plato nuevo',
  'banera-a-plato': 'Bañera → plato',
  'banera-se-queda': 'Bañera se queda',
  'banera-nueva': 'Bañera nueva',
  'no-aplica': 'No aplica',
  'plato-obra': 'Plato de obra / extraplano',
  'dudas-filtraciones': 'Dudas filtraciones / humedad',
  'no-necesario': 'No necesario',
  'no-tocar': 'No tocar',
  'mismas-tomas': 'Mismas tomas',
  'mover-tomas': 'Mover tomas',
  'rehacer-desagues': 'Rehacer desagües',
  'mas-puntos-luz': 'Más puntos de luz',
  extractor: 'Extractor',
  'rehacer-zona': 'Rehacer zona eléctrica',
  inodoro: 'Inodoro',
  'lavabo-mueble': 'Lavabo / mueble',
  griferia: 'Grifería',
  mampara: 'Mampara',
  ninguno: 'Ninguno',
  alicatado: 'Alicatado',
  suelo: 'Suelo',
  'pintura-techo': 'Pintura / techo',
  pladur: 'Pladur',
  'm2-aprox': 'm² aproximados',
  adjunto: 'Adjunto croquis / medidas',
  'medir-visita': 'Medir en visita',
  'otro-bano-ok': 'Hay otro baño usable',
  'unico-bano': 'Único baño en la vivienda',
  provisional: 'Solución provisional',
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

function validateExclusiveNinguno(
  values: string[],
  fieldLabel: string,
): string | null {
  if (!values.length) return `Indica ${fieldLabel} (o «ninguno»).`;
  if (values.includes('ninguno') && values.length > 1) {
    return `Si eliges «ninguno» en ${fieldLabel}, no combines con otras opciones.`;
  }
  return null;
}

export function validateBanosAlcancePayload(
  data: AlcanceBanosPayload,
): string | null {
  if (
    !data.tipoEstancia ||
    !data.numEstancias ||
    !data.alcanceTipo ||
    !data.cambioLayout ||
    !data.materialesCliente
  ) {
    return 'Completa el alcance de la reforma de baño.';
  }
  if (
    !data.zonaDucha ||
    !data.impermeabilizacion ||
    !data.fontaneriaAlcance ||
    !data.electricidadAlcance
  ) {
    return 'Completa la zona húmeda.';
  }
  const sanitariosErr = validateExclusiveNinguno(
    data.sanitarios,
    'los sanitarios',
  );
  if (sanitariosErr) return sanitariosErr;
  const acabadosErr = validateExclusiveNinguno(data.acabados, 'los acabados');
  if (acabadosErr) return acabadosErr;

  if (!data.tamanoModo || !data.habitabilidad) {
    return 'Completa tamaño y habitabilidad durante la obra.';
  }
  if (data.tamanoModo === 'm2-aprox' && !data.tamanoValor?.trim()) {
    return 'Indica los m² aproximados.';
  }
  if (!data.ascensor || !data.descarga) {
    return 'Indica ascensor y descarga.';
  }

  const obraError = validateAlcanceObraCore(data);
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildBanosPendiente(
  data: AlcanceBanosPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const pushIfNoSe = (value: string, text: string) => {
    if (value === 'no-lo-se') pending.push(`${text}: no lo sé`);
  };

  pushIfNoSe(data.alcanceTipo, 'Tipo de reforma');
  pushIfNoSe(data.cambioLayout, 'Distribución');
  pushIfNoSe(data.zonaDucha, 'Ducha / bañera');
  pushIfNoSe(data.impermeabilizacion, 'Impermeabilización');
  pushIfNoSe(data.fontaneriaAlcance, 'Fontanería');

  if (data.zonaDucha === 'banera-a-plato') {
    pending.push('Bañera → plato: obra húmeda típica');
  }
  if (
    data.impermeabilizacion === 'plato-obra' ||
    data.impermeabilizacion === 'dudas-filtraciones'
  ) {
    pending.push('Impermeabilización / filtraciones: visita o pendiente técnico');
  }
  if (
    data.cambioLayout === 'mover-sanitarios' ||
    data.cambioLayout === 'redistribuir'
  ) {
    pending.push('Cambio de layout: visita casi segura');
  }
  if (data.habitabilidad === 'unico-bano') {
    pending.push('Único baño: plazos / fases en reply');
  }
  if (
    data.alcanceTipo === 'parcial-acabados' &&
    data.sanitarios.length === 1 &&
    data.sanitarios[0] === 'ninguno' &&
    data.fontaneriaAlcance === 'no-tocar'
  ) {
    pending.push('Posible handoff a leaf alicatado');
  }
  if (
    data.impermeabilizacion === 'dudas-filtraciones' &&
    fileNames.length === 0
  ) {
    pending.push('Dudas filtraciones sin fotos: pedir en WA');
  }
  if (data.tamanoModo === 'adjunto' && fileNames.length === 0) {
    pending.push('Indicó adjunto de croquis, pero no hay archivos');
  }
  if (data.tamanoModo === 'medir-visita' && fileNames.length === 0) {
    pending.push('Medir en visita y sin fotos adjuntas');
  }

  return pending;
}

export function buildBanosReviewSections(
  data: AlcanceBanosPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const sanitarios =
    data.sanitarios.length > 0
      ? data.sanitarios.map((s) => label(s)).join(', ')
      : '—';
  const acabados =
    data.acabados.length > 0
      ? data.acabados.map((a) => label(a)).join(', ')
      : '—';
  const tamano =
    data.tamanoModo === 'm2-aprox' && data.tamanoValor?.trim()
      ? `${label(data.tamanoModo)}: ${data.tamanoValor.trim()}`
      : label(data.tamanoModo);

  const sections: AlcanceReviewSection[] = [
    {
      id: 'alcance',
      title: 'Alcance',
      step: 0,
      rows: [
        { label: 'Espacios', value: label(data.tipoEstancia) },
        { label: 'Nº baños / aseos', value: label(data.numEstancias) },
        { label: 'Tipo de reforma', value: label(data.alcanceTipo) },
        { label: 'Distribución', value: label(data.cambioLayout) },
        {
          label: 'Quién aporta materiales',
          value: label(data.materialesCliente),
        },
      ],
    },
    {
      id: 'humeda',
      title: 'Zona húmeda',
      step: 1,
      rows: [
        { label: 'Ducha / bañera', value: label(data.zonaDucha) },
        {
          label: 'Impermeabilización',
          value: label(data.impermeabilizacion),
        },
        { label: 'Fontanería', value: label(data.fontaneriaAlcance) },
        { label: 'Electricidad', value: label(data.electricidadAlcance) },
        { label: 'Sanitarios', value: sanitarios },
        { label: 'Acabados', value: acabados },
      ],
    },
  ];

  const obra = formatAlcanceObraAddress(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const medidasRows: AlcanceReviewRow[] = [
    { label: 'Tamaño', value: tamano },
    { label: 'Durante la obra', value: label(data.habitabilidad) },
    { label: 'Ascensor', value: label(data.ascensor) },
    { label: 'Descarga cerca', value: label(data.descarga) },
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
  sections.push({
    id: 'medidas',
    title: 'Medidas y obra',
    step: 2,
    rows: medidasRows,
  });
  sections.push({
    id: 'docs',
    title: 'Documentos',
    step: 3,
    rows: [{ label: 'Documentación', value: docs }],
  });

  return sections;
}

export function buildBanosSummaryHtml(
  data: AlcanceBanosPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = BANOS_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildBanosReviewSections(data, fileNames),
    pendiente: buildBanosPendiente(data, fileNames),
    meta,
  });
}

export function buildBanosSummaryTelegramHtml(
  data: AlcanceBanosPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = BANOS_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildBanosReviewSections(data, fileNames),
    pendiente: buildBanosPendiente(data, fileNames),
    meta,
  });
}

export function buildBanosVCard(
  data: AlcanceBanosPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = BANOS_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toBanosDraftAnswers(
  data: AlcanceBanosPayload,
): BanosDraftAnswers {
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

export function mergeBanosDraftAnswers(
  answers: Partial<BanosDraftAnswers>,
): AlcanceBanosPayload {
  return {
    ...EMPTY_BANOS_PAYLOAD,
    ...answers,
    sanitarios: Array.isArray(answers.sanitarios) ? answers.sanitarios : [],
    acabados: Array.isArray(answers.acabados) ? answers.acabados : [],
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}
