/**
 * Body + summary for leaf `impermeabilizaciones`.
 * Spec: docs/alcance-proyecto/impermeabilizaciones.md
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

export const IMPERMEABILIZACIONES_SLUG = 'impermeabilizaciones' as const;
export const IMPERMEABILIZACIONES_SERVICE_LABEL = 'Impermeabilizaciones';

export const IMPERMEABILIZACIONES_SERVICE_META: AlcanceServiceMeta = {
  slug: IMPERMEABILIZACIONES_SLUG,
  label: IMPERMEABILIZACIONES_SERVICE_LABEL,
  path: `/alcance-proyecto/${IMPERMEABILIZACIONES_SLUG}`,
};

export type ImpermeabilizacionesZona =
  | 'terraza'
  | 'cubierta'
  | 'muro'
  | 'interior'
  | 'varios'
  | 'no-lo-se'
  | '';

export type ImpermeabilizacionesMotivo =
  | 'filtracion-activa'
  | 'prevencion'
  | 'antes-de-suelo'
  | 'no-lo-se'
  | '';

export type ImpermeabilizacionesSobreAntigua =
  | 'no-hay'
  | 'dejar-sobre'
  | 'retirar'
  | 'parcial'
  | 'no-lo-se'
  | '';

export type ImpermeabilizacionesAcabado =
  | 'sin-pavimento'
  | 'con-pavimento'
  | 'solo-proteccion'
  | 'no-lo-se'
  | '';

export type ImpermeabilizacionesSistema =
  | 'lamina'
  | 'liquida'
  | 'asesorar'
  | 'no-lo-se'
  | '';

export type ImpermeabilizacionesTamanoModo =
  | 'm2-aprox'
  | 'adjunto'
  | 'medir-visita'
  | '';

export type ImpermeabilizacionesAcceso =
  | 'facil'
  | 'dificil'
  | 'altura-andamio'
  | 'no-lo-se'
  | '';

export type ImpermeabilizacionesTipoInmueble =
  | 'piso'
  | 'casa'
  | 'comunidad'
  | 'no-lo-se'
  | '';

export interface AlcanceImpermeabilizacionesPayload {
  zona: ImpermeabilizacionesZona;
  motivo: ImpermeabilizacionesMotivo;
  sobreAntigua: ImpermeabilizacionesSobreAntigua;
  acabado: ImpermeabilizacionesAcabado;
  sistema: ImpermeabilizacionesSistema;
  tamanoModo: ImpermeabilizacionesTamanoModo;
  tamanoValor?: string;
  acceso: ImpermeabilizacionesAcceso;
  tipoInmueble: ImpermeabilizacionesTipoInmueble;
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

export const EMPTY_IMPERMEABILIZACIONES_PAYLOAD: AlcanceImpermeabilizacionesPayload =
  {
    zona: '',
    motivo: '',
    sobreAntigua: '',
    acabado: '',
    sistema: '',
    tamanoModo: '',
    acceso: '',
    tipoInmueble: '',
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

export type ImpermeabilizacionesDraftAnswers = Omit<
  AlcanceImpermeabilizacionesPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  terraza: 'Terraza',
  cubierta: 'Cubierta',
  muro: 'Muro',
  interior: 'Interior',
  varios: 'Varios',
  'filtracion-activa': 'Filtración activa',
  prevencion: 'Prevención',
  'antes-de-suelo': 'Antes de poner suelo nuevo',
  'no-hay': 'No hay sistema antiguo',
  'dejar-sobre': 'Dejar sobre el antiguo',
  retirar: 'Retirar antiguo',
  parcial: 'Parcial',
  'sin-pavimento': 'Sin pavimento nuevo',
  'con-pavimento': 'Con pavimento nuevo',
  'solo-proteccion': 'Solo protección',
  lamina: 'Lámina',
  liquida: 'Líquida',
  asesorar: 'Asesorarme',
  'm2-aprox': 'm² aproximados',
  adjunto: 'Adjunto plano / croquis',
  'medir-visita': 'Medir en visita',
  facil: 'Fácil',
  dificil: 'Difícil',
  'altura-andamio': 'Altura (andamio)',
  piso: 'Piso',
  casa: 'Casa',
  comunidad: 'Comunidad',
  'no-lo-se': 'No lo sé',
  no: 'No',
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

export function needsImpermeabilizacionesTamanoValor(
  tamanoModo: ImpermeabilizacionesTamanoModo,
): boolean {
  return tamanoModo === 'm2-aprox';
}

export function validateImpermeabilizacionesAlcancePayload(
  data: AlcanceImpermeabilizacionesPayload,
): string | null {
  if (
    !data.zona ||
    !data.motivo ||
    !data.sobreAntigua ||
    !data.acabado
  ) {
    return 'Completa la zona y el motivo.';
  }
  if (!data.tamanoModo || !data.acceso || !data.tipoInmueble) {
    return 'Completa escala y acceso.';
  }
  if (
    needsImpermeabilizacionesTamanoValor(data.tamanoModo) &&
    !data.tamanoValor?.trim()
  ) {
    return 'Indica los m² aproximados.';
  }

  const obraError = validateAlcanceObraCore(data);
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildImpermeabilizacionesPendiente(
  data: AlcanceImpermeabilizacionesPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const pushIfNoSe = (value: string, text: string) => {
    if (value === 'no-lo-se') pending.push(`${text}: no lo sé`);
  };

  pushIfNoSe(data.zona, 'Zona');
  pushIfNoSe(data.motivo, 'Motivo');

  if (data.motivo === 'filtracion-activa') {
    pending.push('Filtración activa: visita prioritaria');
  }
  if (data.acabado === 'con-pavimento') {
    pending.push('Con pavimento: sync terrazas si suelo nuevo');
  }
  if (data.sobreAntigua === 'retirar') {
    pending.push('Retirar impermeabilización antigua: más obra / residuos');
  }
  if (data.tamanoModo === 'adjunto' && fileNames.length === 0) {
    pending.push('Indicó adjunto, pero no hay archivos');
  }
  if (data.tamanoModo === 'medir-visita' && fileNames.length === 0) {
    pending.push('Medir en visita y sin fotos adjuntas');
  }

  return pending;
}

export function buildImpermeabilizacionesReviewSections(
  data: AlcanceImpermeabilizacionesPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const tamano =
    needsImpermeabilizacionesTamanoValor(data.tamanoModo) &&
    data.tamanoValor?.trim()
      ? `${label(data.tamanoModo)}: ${data.tamanoValor.trim()}`
      : label(data.tamanoModo);

  const zonaRows: AlcanceReviewRow[] = [
    { label: '¿Dónde impermeabilizar?', value: label(data.zona) },
    { label: 'Motivo', value: label(data.motivo) },
    { label: 'Sistema antiguo', value: label(data.sobreAntigua) },
    { label: 'Acabado después', value: label(data.acabado) },
  ];
  if (data.sistema) {
    zonaRows.push({ label: 'Sistema preferido', value: label(data.sistema) });
  }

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

  const escalaRows: AlcanceReviewRow[] = [
    { label: 'Superficie', value: tamano },
    { label: 'Acceso a la zona', value: label(data.acceso) },
    { label: 'Inmueble', value: label(data.tipoInmueble) },
  ];
  if (data.notas?.trim()) {
    escalaRows.push({ label: 'Nota crítica', value: data.notas.trim() });
  }

  return [
    {
      id: 'zona',
      title: 'Zona',
      step: 0,
      rows: [...zonaRows, ...obraRows],
    },
    { id: 'escala', title: 'Escala', step: 1, rows: escalaRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildImpermeabilizacionesSummaryHtml(
  data: AlcanceImpermeabilizacionesPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = IMPERMEABILIZACIONES_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildImpermeabilizacionesReviewSections(data, fileNames),
    pendiente: buildImpermeabilizacionesPendiente(data, fileNames),
    meta,
  });
}

export function buildImpermeabilizacionesSummaryTelegramHtml(
  data: AlcanceImpermeabilizacionesPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = IMPERMEABILIZACIONES_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildImpermeabilizacionesReviewSections(data, fileNames),
    pendiente: buildImpermeabilizacionesPendiente(data, fileNames),
    meta,
  });
}

export function buildImpermeabilizacionesVCard(
  data: AlcanceImpermeabilizacionesPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = IMPERMEABILIZACIONES_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toImpermeabilizacionesDraftAnswers(
  data: AlcanceImpermeabilizacionesPayload,
): ImpermeabilizacionesDraftAnswers {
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

export function mergeImpermeabilizacionesDraftAnswers(
  answers: Partial<ImpermeabilizacionesDraftAnswers>,
): AlcanceImpermeabilizacionesPayload {
  return {
    ...EMPTY_IMPERMEABILIZACIONES_PAYLOAD,
    ...answers,
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}