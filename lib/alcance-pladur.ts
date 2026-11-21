/**
 * Body + summary for leaf `pladur`.
 * Spec: docs/alcance-proyecto/pladur.md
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

export const PLADUR_SLUG = 'pladur' as const;
export const PLADUR_SERVICE_LABEL = 'Pladur y falsos techos';

export const PLADUR_SERVICE_META: AlcanceServiceMeta = {
  slug: PLADUR_SLUG,
  label: PLADUR_SERVICE_LABEL,
  path: `/alcance-proyecto/${PLADUR_SLUG}`,
};

export type PladurTrabajoTipo =
  | 'tabique'
  | 'falso-techo-continuo'
  | 'falso-techo-desmontable'
  | 'trasdosado'
  | 'varios'
  | 'no-lo-se'
  | '';

export type PladurDetalleVarios =
  | 'tabique'
  | 'falso-techo'
  | 'trasdosado'
  | 'no-lo-se';

export type PladurAislamiento =
  | 'si-acustico'
  | 'si-termico'
  | 'ambos'
  | 'no'
  | 'no-lo-se'
  | '';

export type PladurZonaHumeda =
  | 'seca'
  | 'bano'
  | 'cocina'
  | 'ambas'
  | 'no-lo-se'
  | '';

export type PladurHuecos =
  | 'ninguno'
  | 'puerta'
  | 'ventana'
  | 'cristal'
  | 'varios'
  | 'no-aplica'
  | 'no-lo-se'
  | '';

export type PladurTamanoModo =
  | 'm2-aprox'
  | 'metros-lineales'
  | 'adjunto'
  | 'medir-visita'
  | '';

export type PladurAltura =
  | 'estandar'
  | 'alta'
  | 'doble-altura'
  | 'no-lo-se'
  | '';

export type PladurInstalaciones =
  | 'ya-pasadas'
  | 'pasar-electricidad'
  | 'pasar-otras'
  | 'sin-instalaciones'
  | 'no-lo-se'
  | '';

export type PladurAcabado =
  | 'solo-montaje'
  | 'juntas-y-alisado'
  | 'listo-pintura'
  | 'no-lo-se'
  | '';

export interface AlcancePladurPayload {
  trabajoTipo: PladurTrabajoTipo;
  detalleVarios: PladurDetalleVarios[];
  aislamiento: PladurAislamiento;
  zonaHumeda: PladurZonaHumeda;
  huecos: PladurHuecos;
  tamanoModo: PladurTamanoModo;
  tamanoValor?: string;
  alturaEspecial: PladurAltura;
  instalaciones: PladurInstalaciones;
  acabado: PladurAcabado;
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

export const EMPTY_PLADUR_PAYLOAD: AlcancePladurPayload = {
  trabajoTipo: '',
  detalleVarios: [],
  aislamiento: '',
  zonaHumeda: '',
  huecos: '',
  tamanoModo: '',
  alturaEspecial: '',
  instalaciones: '',
  acabado: '',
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

export type PladurDraftAnswers = Omit<
  AlcancePladurPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  tabique: 'Tabique',
  'falso-techo-continuo': 'Falso techo continuo',
  'falso-techo-desmontable': 'Falso techo desmontable',
  trasdosado: 'Trasdosado',
  varios: 'Varios',
  'no-lo-se': 'No lo sé',
  'falso-techo': 'Falso techo',
  'si-acustico': 'Sí, acústico',
  'si-termico': 'Sí, térmico',
  ambos: 'Ambos',
  no: 'No',
  seca: 'Seca',
  bano: 'Baño',
  cocina: 'Cocina',
  ninguno: 'Ninguno',
  puerta: 'Puerta',
  ventana: 'Ventana',
  cristal: 'Cristal',
  'no-aplica': 'No aplica',
  'm2-aprox': 'm² aproximados',
  'metros-lineales': 'Metros lineales',
  adjunto: 'Adjunto plano / croquis',
  'medir-visita': 'Medir en visita',
  estandar: 'Estándar',
  alta: 'Alta',
  'doble-altura': 'Doble altura',
  'ya-pasadas': 'Ya pasadas',
  'pasar-electricidad': 'Pasar electricidad',
  'pasar-otras': 'Pasar otras instalaciones',
  'sin-instalaciones': 'Sin instalaciones',
  'solo-montaje': 'Solo montaje',
  'juntas-y-alisado': 'Juntas y alisado',
  'listo-pintura': 'Listo para pintar',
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

export function showsDetalleVarios(trabajoTipo: PladurTrabajoTipo): boolean {
  return trabajoTipo === 'varios';
}

export function needsTamanoValor(tamanoModo: PladurTamanoModo): boolean {
  return tamanoModo === 'm2-aprox' || tamanoModo === 'metros-lineales';
}

export function validatePladurAlcancePayload(
  data: AlcancePladurPayload,
): string | null {
  if (
    !data.trabajoTipo ||
    !data.aislamiento ||
    !data.zonaHumeda ||
    !data.huecos
  ) {
    return 'Completa el tipo de pladur y la zona.';
  }
  if (
    !data.tamanoModo ||
    !data.alturaEspecial ||
    !data.instalaciones ||
    !data.acabado ||
    !data.ascensor
  ) {
    return 'Completa medidas y acabado.';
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

export function buildPladurPendiente(
  data: AlcancePladurPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const pushIfNoSe = (value: string, text: string) => {
    if (value === 'no-lo-se') pending.push(`${text}: no lo sé`);
  };

  pushIfNoSe(data.trabajoTipo, 'Tipo de trabajo');
  pushIfNoSe(data.aislamiento, 'Aislamiento');
  pushIfNoSe(data.zonaHumeda, 'Zona húmeda');
  pushIfNoSe(data.huecos, 'Huecos');
  pushIfNoSe(data.acabado, 'Acabado');
  pushIfNoSe(data.instalaciones, 'Instalaciones');

  if (
    data.zonaHumeda === 'bano' ||
    data.zonaHumeda === 'cocina' ||
    data.zonaHumeda === 'ambas'
  ) {
    pending.push('Zona húmeda: placa hidrófuga');
  }
  if (data.acabado === 'listo-pintura') {
    pending.push('Listo pintura: sync con leaf pintura');
  }
  if (data.instalaciones === 'pasar-electricidad') {
    pending.push('Pasar electricidad: aviso electricista');
  }
  if (data.trabajoTipo === 'falso-techo-desmontable') {
    pending.push('Falso techo desmontable: otro sistema (local)');
  }
  if (data.trabajoTipo === 'varios' && data.detalleVarios.length === 0) {
    pending.push('Varios sin detalle: pedir en WA');
  }
  if (data.tamanoModo === 'adjunto' && fileNames.length === 0) {
    pending.push('Indicó adjunto, pero no hay archivos');
  }
  if (data.tamanoModo === 'medir-visita' && fileNames.length === 0) {
    pending.push('Medir en visita y sin fotos adjuntas');
  }

  return pending;
}

export function buildPladurReviewSections(
  data: AlcancePladurPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const detalle =
    data.detalleVarios.length > 0
      ? data.detalleVarios.map((e) => label(e)).join(', ')
      : '—';
  const tamano =
    needsTamanoValor(data.tamanoModo) && data.tamanoValor?.trim()
      ? `${label(data.tamanoModo)}: ${data.tamanoValor.trim()}`
      : label(data.tamanoModo);

  const tipoRows: AlcanceReviewRow[] = [
    { label: 'Tipo de trabajo', value: label(data.trabajoTipo) },
  ];
  if (showsDetalleVarios(data.trabajoTipo)) {
    tipoRows.push({ label: 'Qué combináis', value: detalle });
  }
  tipoRows.push(
    { label: 'Aislamiento', value: label(data.aislamiento) },
    { label: 'Zona húmeda', value: label(data.zonaHumeda) },
    { label: 'Huecos', value: label(data.huecos) },
  );

  const obra = formatAlcanceObraAddress(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const medidasRows: AlcanceReviewRow[] = [
    { label: 'Tamaño', value: tamano },
    { label: 'Altura', value: label(data.alturaEspecial) },
    { label: 'Instalaciones', value: label(data.instalaciones) },
    { label: 'Acabado', value: label(data.acabado) },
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
    { id: 'tipo', title: 'Tipo de pladur', step: 0, rows: tipoRows },
    { id: 'medidas', title: 'Medidas y acabado', step: 1, rows: medidasRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildPladurSummaryHtml(
  data: AlcancePladurPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = PLADUR_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildPladurReviewSections(data, fileNames),
    pendiente: buildPladurPendiente(data, fileNames),
    meta,
  });
}

export function buildPladurSummaryTelegramHtml(
  data: AlcancePladurPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = PLADUR_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildPladurReviewSections(data, fileNames),
    pendiente: buildPladurPendiente(data, fileNames),
    meta,
  });
}

export function buildPladurVCard(
  data: AlcancePladurPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = PLADUR_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toPladurDraftAnswers(
  data: AlcancePladurPayload,
): PladurDraftAnswers {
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

export function mergePladurDraftAnswers(
  answers: Partial<PladurDraftAnswers>,
): AlcancePladurPayload {
  return {
    ...EMPTY_PLADUR_PAYLOAD,
    ...answers,
    detalleVarios: Array.isArray(answers.detalleVarios)
      ? answers.detalleVarios
      : [],
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}
