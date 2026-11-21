/**
 * Body + summary for leaf `ventanas`.
 * Spec: docs/alcance-proyecto/ventanas.md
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

export const VENTANAS_SLUG = 'ventanas' as const;
export const VENTANAS_SERVICE_LABEL = 'Ventanas y aluminio';

export const VENTANAS_SERVICE_META: AlcanceServiceMeta = {
  slug: VENTANAS_SLUG,
  label: VENTANAS_SERVICE_LABEL,
  path: `/alcance-proyecto/${VENTANAS_SLUG}`,
};

export type VentanasNumHuecos =
  | '1-2'
  | '3-5'
  | '6-10'
  | 'mas-10'
  | 'no-lo-se'
  | '';

export type VentanasTipoHueco = 'ventana' | 'balconera' | 'puerta' | 'fijo';

export type VentanasMaterial =
  | 'pvc'
  | 'aluminio-rpt'
  | 'asesorar'
  | 'no-lo-se'
  | '';

export type VentanasHuecoObra =
  | 'misma-medida'
  | 'agrandar'
  | 'reducir'
  | 'no-lo-se'
  | '';

export type VentanasExtra =
  | 'persiana'
  | 'mosquitera'
  | 'vidrio-acustico'
  | 'ninguno';

export type VentanasRetirada =
  | 'retirar-y-desescombro'
  | 'retirar-sin-desescombro'
  | 'cliente-gestiona'
  | 'no-lo-se'
  | '';

export type VentanasMedidasModo = 'aprox' | 'adjunto' | 'medir-visita' | '';

export type VentanasPlanta =
  | 'baja'
  | 'media'
  | 'alta-andamio'
  | 'no-lo-se'
  | '';

export type VentanasSubvencion = 'si' | 'no' | '';

export interface AlcanceVentanasPayload {
  numHuecos: VentanasNumHuecos;
  tipos: VentanasTipoHueco[];
  material: VentanasMaterial;
  huecoObra: VentanasHuecoObra;
  extras: VentanasExtra[];
  retirada: VentanasRetirada;
  medidasModo: VentanasMedidasModo;
  planta: VentanasPlanta;
  ascensor: 'si' | 'no' | 'no-lo-se' | '';
  subvencion: VentanasSubvencion;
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

export const EMPTY_VENTANAS_PAYLOAD: AlcanceVentanasPayload = {
  numHuecos: '',
  tipos: [],
  material: '',
  huecoObra: '',
  extras: [],
  retirada: '',
  medidasModo: '',
  planta: '',
  ascensor: '',
  subvencion: '',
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

export type VentanasDraftAnswers = Omit<
  AlcanceVentanasPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  '1-2': '1–2',
  '3-5': '3–5',
  '6-10': '6–10',
  'mas-10': 'Más de 10',
  ventana: 'Ventana',
  balconera: 'Balconera',
  puerta: 'Puerta',
  fijo: 'Fijo',
  pvc: 'PVC',
  'aluminio-rpt': 'Aluminio RPT',
  asesorar: 'Asesorarme',
  'misma-medida': 'Misma medida',
  agrandar: 'Agrandar hueco',
  reducir: 'Reducir hueco',
  persiana: 'Persiana',
  mosquitera: 'Mosquitera',
  'vidrio-acustico': 'Vidrio acústico',
  ninguno: 'Ninguno',
  'retirar-y-desescombro': 'Retirar + desescombro',
  'retirar-sin-desescombro': 'Retirar sin desescombro',
  'cliente-gestiona': 'Cliente gestiona',
  aprox: 'Medidas aproximadas',
  adjunto: 'Adjunto plano / croquis',
  'medir-visita': 'Medir en visita',
  baja: 'Planta baja',
  media: 'Planta media',
  'alta-andamio': 'Alta (andamio)',
  'no-lo-se': 'No lo sé',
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

export function validateVentanasAlcancePayload(
  data: AlcanceVentanasPayload,
): string | null {
  if (!data.numHuecos || !data.material || !data.huecoObra || !data.retirada) {
    return 'Completa huecos y material.';
  }
  if (!data.medidasModo || !data.planta || !data.ascensor) {
    return 'Completa medidas y acceso.';
  }

  const obraError = validateAlcanceObraCore(data);
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildVentanasPendiente(
  data: AlcanceVentanasPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const pushIfNoSe = (value: string, text: string) => {
    if (value === 'no-lo-se') pending.push(`${text}: no lo sé`);
  };

  pushIfNoSe(data.numHuecos, 'Nº huecos');
  pushIfNoSe(data.material, 'Material');
  pushIfNoSe(data.huecoObra, 'Tamaño del hueco');
  pushIfNoSe(data.retirada, 'Retirada');

  if (data.huecoObra === 'agrandar' || data.huecoObra === 'reducir') {
    pending.push('Cambio de hueco: visita / albañilería');
  }
  if (data.planta === 'alta-andamio') {
    pending.push('Planta alta: coste andamio');
  }
  if (data.retirada === 'retirar-y-desescombro') {
    pending.push('Retirada + desescombro: contenedor');
  }
  if (data.medidasModo === 'adjunto' && fileNames.length === 0) {
    pending.push('Indicó adjunto, pero no hay archivos');
  }
  if (data.medidasModo === 'medir-visita' && fileNames.length === 0) {
    pending.push('Medir en visita y sin fotos adjuntas');
  }

  return pending;
}

export function buildVentanasReviewSections(
  data: AlcanceVentanasPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const tipos =
    data.tipos.length > 0
      ? data.tipos.map((e) => label(e)).join(', ')
      : '—';
  const extras =
    data.extras.length > 0
      ? data.extras.map((e) => label(e)).join(', ')
      : '—';

  const huecosRows: AlcanceReviewRow[] = [
    { label: 'Nº de huecos', value: label(data.numHuecos) },
    { label: 'Tipos de hueco', value: tipos },
    { label: 'Material preferido', value: label(data.material) },
    { label: 'Tamaño del hueco', value: label(data.huecoObra) },
    { label: 'Extras', value: extras },
    { label: 'Ventanas actuales', value: label(data.retirada) },
  ];

  const obra = formatAlcanceObraAddress(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const obraRows: AlcanceReviewRow[] = [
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
    { label: '¿Se vive en la vivienda?', value: label(data.habitada) },
  );

  const accesoRows: AlcanceReviewRow[] = [
    { label: 'Medidas de huecos', value: label(data.medidasModo) },
    { label: 'Acceso / altura', value: label(data.planta) },
    { label: 'Ascensor', value: label(data.ascensor) },
  ];
  if (data.subvencion) {
    accesoRows.push({
      label: 'Info subvenciones',
      value: label(data.subvencion),
    });
  }
  if (data.notas?.trim()) {
    accesoRows.push({ label: 'Nota crítica', value: data.notas.trim() });
  }

  return [
    {
      id: 'huecos',
      title: 'Huecos',
      step: 0,
      rows: [...huecosRows, ...obraRows],
    },
    { id: 'obra', title: 'Obra', step: 1, rows: accesoRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildVentanasSummaryHtml(
  data: AlcanceVentanasPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = VENTANAS_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildVentanasReviewSections(data, fileNames),
    pendiente: buildVentanasPendiente(data, fileNames),
    meta,
  });
}

export function buildVentanasSummaryTelegramHtml(
  data: AlcanceVentanasPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = VENTANAS_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildVentanasReviewSections(data, fileNames),
    pendiente: buildVentanasPendiente(data, fileNames),
    meta,
  });
}

export function buildVentanasVCard(
  data: AlcanceVentanasPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = VENTANAS_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toVentanasDraftAnswers(
  data: AlcanceVentanasPayload,
): VentanasDraftAnswers {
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

export function mergeVentanasDraftAnswers(
  answers: Partial<VentanasDraftAnswers>,
): AlcanceVentanasPayload {
  return {
    ...EMPTY_VENTANAS_PAYLOAD,
    ...answers,
    tipos: Array.isArray(answers.tipos) ? answers.tipos : [],
    extras: Array.isArray(answers.extras) ? answers.extras : [],
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}