/**
 * Body + summary for leaf `reformas-cocinas`.
 * Spec: docs/alcance-proyecto/reformas-cocinas.md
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

export const COCINAS_SLUG = 'reformas-cocinas' as const;
export const COCINAS_SERVICE_LABEL = 'Reformas de cocinas';

export const COCINAS_SERVICE_META: AlcanceServiceMeta = {
  slug: COCINAS_SLUG,
  label: COCINAS_SERVICE_LABEL,
  path: `/alcance-proyecto/${COCINAS_SLUG}`,
};

export type CocinasAlcanceTipo =
  | 'integral'
  | 'parcial-acabados'
  | 'muebles-encimera'
  | 'solo-instalaciones'
  | 'no-lo-se'
  | '';

export type CocinasCambioLayout =
  | 'igual'
  | 'mover-agua'
  | 'abrir-salon'
  | 'redistribuir'
  | 'no-lo-se'
  | '';

export type CocinasMueblesPlan =
  | 'nuevos-reformix'
  | 'nuevos-cliente'
  | 'reutilizar'
  | 'no-aplica'
  | 'no-lo-se'
  | '';

export type CocinasMateriales =
  | 'reformix'
  | 'cliente'
  | 'mixto'
  | 'no-lo-se'
  | '';

export type CocinasEncimera =
  | 'no-cambia'
  | 'laminada'
  | 'piedra-cuarzo'
  | 'porcelanico'
  | 'no-lo-se'
  | 'no-aplica'
  | '';

export type CocinasFontaneria =
  | 'no-tocar'
  | 'mismas-tomas'
  | 'mover-tomas'
  | 'rehacer'
  | 'no-lo-se'
  | '';

export type CocinasElectricidad =
  | 'no-tocar'
  | 'mas-tomas'
  | 'adaptar-placa-horno'
  | 'rehacer-zona'
  | 'no-lo-se'
  | '';

export type CocinasGas =
  | 'gas'
  | 'induccion-vitro'
  | 'mixto'
  | 'no-lo-se'
  | 'no-aplica'
  | '';

export type CocinasExtraccion =
  | 'conducto-ok'
  | 'nuevo-conducto'
  | 'recirculacion'
  | 'sin-campana'
  | 'no-lo-se'
  | '';

export type CocinasAcabado =
  | 'alicatado'
  | 'suelo'
  | 'pintura'
  | 'pladur'
  | 'ninguno';

export type CocinasTamanoModo =
  | 'm2-aprox'
  | 'metros-lineales'
  | 'adjunto'
  | 'medir-visita'
  | '';

export type CocinasDuranteObra =
  | 'sin-cocina-ok'
  | 'provisional'
  | 'otra-vivienda'
  | 'no-lo-se'
  | '';

export interface AlcanceCocinasPayload {
  alcanceTipo: CocinasAlcanceTipo;
  cambioLayout: CocinasCambioLayout;
  mueblesPlan: CocinasMueblesPlan;
  marcaMuebles?: string;
  materialesCliente: CocinasMateriales;
  encimera: CocinasEncimera;
  fontaneriaAlcance: CocinasFontaneria;
  electricidadAlcance: CocinasElectricidad;
  cocinaGas: CocinasGas;
  extraccion: CocinasExtraccion;
  acabados: CocinasAcabado[];
  tamanoModo: CocinasTamanoModo;
  tamanoValor?: string;
  cocinaDuranteObra: CocinasDuranteObra;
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

export const EMPTY_COCINAS_PAYLOAD: AlcanceCocinasPayload = {
  alcanceTipo: '',
  cambioLayout: '',
  mueblesPlan: '',
  materialesCliente: '',
  encimera: '',
  fontaneriaAlcance: '',
  electricidadAlcance: '',
  cocinaGas: '',
  extraccion: '',
  acabados: [],
  tamanoModo: '',
  cocinaDuranteObra: '',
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

export type CocinasDraftAnswers = Omit<
  AlcanceCocinasPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  integral: 'Integral (vaciar + instalaciones + muebles/acabados)',
  'parcial-acabados': 'Parcial acabados (muebles se quedan)',
  'muebles-encimera': 'Cambio de muebles ± encimera',
  'solo-instalaciones': 'Solo instalaciones (sin muebles nuevos)',
  'no-lo-se': 'No lo sé',
  igual: 'Se mantiene la distribución',
  'mover-agua': 'Mover agua (fregadero / lavavajillas / tomas)',
  'abrir-salon': 'Abrir al salón / derribo',
  redistribuir: 'Redistribuir layout completo',
  'nuevos-reformix': 'Muebles nuevos con Reformix',
  'nuevos-cliente': 'Muebles nuevos del cliente',
  reutilizar: 'Reutilizar los actuales',
  'no-aplica': 'No aplica',
  reformix: 'Aporta Reformix',
  cliente: 'Aporta el cliente',
  mixto: 'Mixto',
  'no-cambia': 'No cambia',
  laminada: 'Laminada (con muebles)',
  'piedra-cuarzo': 'Piedra / cuarzo (marmolista)',
  porcelanico: 'Porcelánico',
  'no-tocar': 'No tocar',
  'mismas-tomas': 'Mismas tomas (solo conectar)',
  'mover-tomas': 'Mover tomas',
  rehacer: 'Rehacer fontanería',
  'mas-tomas': 'Más tomas',
  'adaptar-placa-horno': 'Adaptar placa / horno',
  'rehacer-zona': 'Rehacer zona eléctrica',
  gas: 'Gas',
  'induccion-vitro': 'Inducción / vitro',
  'conducto-ok': 'Conducto existente OK',
  'nuevo-conducto': 'Nuevo conducto',
  recirculacion: 'Recirculación',
  'sin-campana': 'Sin campana',
  alicatado: 'Alicatado',
  suelo: 'Suelo',
  pintura: 'Pintura',
  pladur: 'Pladur',
  ninguno: 'Ninguno',
  'm2-aprox': 'm² aproximados',
  'metros-lineales': 'Metros lineales de frente',
  adjunto: 'Adjunto plano / croquis',
  'medir-visita': 'Medir en visita',
  'sin-cocina-ok': 'Sin cocina OK durante la obra',
  provisional: 'Cocina provisional en otro sitio',
  'otra-vivienda': 'Otra vivienda',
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

export function validateCocinasAlcancePayload(
  data: AlcanceCocinasPayload,
): string | null {
  if (!data.alcanceTipo || !data.cambioLayout || !data.mueblesPlan) {
    return 'Completa el alcance de la reforma de cocina.';
  }
  if (data.mueblesPlan === 'nuevos-cliente' && !data.marcaMuebles?.trim()) {
    return 'Indica la marca o tienda de los muebles.';
  }
  if (!data.materialesCliente) {
    return 'Indica quién aporta encimera, electrodomésticos y acabados.';
  }
  if (
    !data.encimera ||
    !data.fontaneriaAlcance ||
    !data.electricidadAlcance ||
    !data.cocinaGas ||
    !data.extraccion
  ) {
    return 'Completa la técnica de cocina.';
  }
  if (!Array.isArray(data.acabados) || data.acabados.length === 0) {
    return 'Indica los acabados (o «ninguno»).';
  }
  if (data.acabados.includes('ninguno') && data.acabados.length > 1) {
    return 'Si eliges «ninguno», no combines con otros acabados.';
  }
  if (!data.tamanoModo || !data.cocinaDuranteObra) {
    return 'Completa tamaño y uso de la cocina durante la obra.';
  }
  if (
    (data.tamanoModo === 'm2-aprox' || data.tamanoModo === 'metros-lineales') &&
    !data.tamanoValor?.trim()
  ) {
    return 'Indica el valor aproximado del tamaño.';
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

export function buildCocinasPendiente(
  data: AlcanceCocinasPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const pushIfNoSe = (value: string, text: string) => {
    if (value === 'no-lo-se') pending.push(`${text}: no lo sé`);
  };

  pushIfNoSe(data.alcanceTipo, 'Tipo de reforma');
  pushIfNoSe(data.cambioLayout, 'Distribución');
  pushIfNoSe(data.mueblesPlan, 'Plan de muebles');
  pushIfNoSe(data.encimera, 'Encimera');
  pushIfNoSe(data.fontaneriaAlcance, 'Fontanería');
  pushIfNoSe(data.electricidadAlcance, 'Electricidad');
  pushIfNoSe(data.extraccion, 'Extracción');

  if (
    data.cambioLayout === 'abrir-salon' ||
    data.cambioLayout === 'redistribuir' ||
    data.cambioLayout === 'mover-agua'
  ) {
    pending.push('Cambio de layout: visita casi segura');
  }
  if (data.encimera === 'piedra-cuarzo') {
    pending.push('Encimera piedra/cuarzo: pendiente marmolistas');
  }
  if (data.mueblesPlan === 'nuevos-cliente') {
    pending.push(
      `Muebles cliente${data.marcaMuebles?.trim() ? ` (${data.marcaMuebles.trim()})` : ''}: cruzar con montaje / WA`,
    );
  }
  if (data.extraccion === 'nuevo-conducto' && data.cocinaGas === 'gas') {
    pending.push('Nuevo conducto + gas: riesgo oficios');
  }
  if (data.tamanoModo === 'medir-visita' && fileNames.length === 0) {
    pending.push('Medir en visita y sin fotos adjuntas');
  }
  if (data.tamanoModo === 'adjunto' && fileNames.length === 0) {
    pending.push('Indicó adjunto de plano/croquis, pero no hay archivos');
  }
  if (
    data.alcanceTipo === 'muebles-encimera' &&
    data.fontaneriaAlcance === 'no-tocar' &&
    data.electricidadAlcance === 'no-tocar'
  ) {
    pending.push('Posible handoff a montaje (muebles sin instalaciones)');
  }

  return pending;
}

export function buildCocinasReviewSections(
  data: AlcanceCocinasPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const acabados =
    data.acabados.length > 0
      ? data.acabados.map((a) => label(a)).join(', ')
      : '—';
  const tamano =
    (data.tamanoModo === 'm2-aprox' || data.tamanoModo === 'metros-lineales') &&
    data.tamanoValor?.trim()
      ? `${label(data.tamanoModo)}: ${data.tamanoValor.trim()}`
      : label(data.tamanoModo);

  const alcanceRows: AlcanceReviewRow[] = [
    { label: 'Tipo de reforma', value: label(data.alcanceTipo) },
    { label: 'Distribución', value: label(data.cambioLayout) },
    { label: 'Muebles', value: label(data.mueblesPlan) },
  ];
  if (data.mueblesPlan === 'nuevos-cliente') {
    alcanceRows.push({
      label: 'Marca / tienda muebles',
      value: data.marcaMuebles?.trim() || '—',
    });
  }
  alcanceRows.push({
    label: 'Quién aporta materiales',
    value: label(data.materialesCliente),
  });

  const sections: AlcanceReviewSection[] = [
    { id: 'alcance', title: 'Alcance', step: 0, rows: alcanceRows },
    {
      id: 'tecnica',
      title: 'Técnica de cocina',
      step: 1,
      rows: [
        { label: 'Encimera', value: label(data.encimera) },
        { label: 'Fontanería', value: label(data.fontaneriaAlcance) },
        { label: 'Electricidad', value: label(data.electricidadAlcance) },
        { label: 'Gas / inducción', value: label(data.cocinaGas) },
        { label: 'Extracción', value: label(data.extraccion) },
        { label: 'Acabados', value: acabados },
      ],
    },
  ];

  const obra = formatAlcanceObraAddress(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const medidasRows: AlcanceReviewRow[] = [
    { label: 'Tamaño', value: tamano },
    { label: 'Durante la obra', value: label(data.cocinaDuranteObra) },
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

export function buildCocinasSummaryHtml(
  data: AlcanceCocinasPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = COCINAS_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildCocinasReviewSections(data, fileNames),
    pendiente: buildCocinasPendiente(data, fileNames),
    meta,
  });
}

export function buildCocinasSummaryTelegramHtml(
  data: AlcanceCocinasPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = COCINAS_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildCocinasReviewSections(data, fileNames),
    pendiente: buildCocinasPendiente(data, fileNames),
    meta,
  });
}

export function buildCocinasVCard(
  data: AlcanceCocinasPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = COCINAS_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toCocinasDraftAnswers(
  data: AlcanceCocinasPayload,
): CocinasDraftAnswers {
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

export function mergeCocinasDraftAnswers(
  answers: Partial<CocinasDraftAnswers>,
): AlcanceCocinasPayload {
  return {
    ...EMPTY_COCINAS_PAYLOAD,
    ...answers,
    acabados: Array.isArray(answers.acabados) ? answers.acabados : [],
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}
