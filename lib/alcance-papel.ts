/**
 * Body + summary for leaf `instalacion-papel-pintado`.
 * Spec: docs/alcance-proyecto/instalacion-papel-pintado.md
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

export const PAPEL_SLUG = 'instalacion-papel-pintado' as const;
export const PAPEL_SERVICE_LABEL = 'Instalación de papel pintado';

export const PAPEL_SERVICE_META: AlcanceServiceMeta = {
  slug: PAPEL_SLUG,
  label: PAPEL_SERVICE_LABEL,
  path: `/alcance-proyecto/${PAPEL_SLUG}`,
};

export type PapelAlcanceTipo =
  | 'colocacion-nueva'
  | 'retirada-y-colocacion'
  | 'solo-retirada'
  | 'reparacion-parcial'
  | 'no-lo-se'
  | '';

export type PapelEstadoBase =
  | 'pladur-listo'
  | 'pintura-lisa'
  | 'papel-antiguo'
  | 'irregular'
  | 'no-lo-se'
  | '';

export type PapelCorreccionBase =
  | 'no-necesaria'
  | 'imprimacion'
  | 'alisar-parcial'
  | 'alisar-completo'
  | 'no-lo-se'
  | '';

export type PapelAporte =
  | 'cliente-ya-tiene'
  | 'cliente-por-elegir'
  | 'reformix'
  | 'no-lo-se'
  | '';

export type PapelTipo =
  | 'rollo-53cm'
  | 'rollo-1m'
  | 'vinilico'
  | 'textil-fibra'
  | 'no-lo-se'
  | '';

export type PapelZonaHumeda =
  | 'no'
  | 'si-aviso'
  | 'solo-aseo-seco'
  | 'no-lo-se'
  | '';

export type PapelTamanoModo =
  | 'm2-aprox'
  | 'num-estancias'
  | 'adjunto'
  | 'medir-visita'
  | '';

export type PapelEstancia =
  | 'dormitorios'
  | 'salon'
  | 'pasillo'
  | 'recibidor'
  | 'otro';

export type PapelUsoDuranteObra =
  | 'vacio'
  | 'viviendo-por-estancias'
  | 'proteccion-muebles'
  | 'no-lo-se'
  | '';

export interface AlcancePapelPayload {
  alcanceTipo: PapelAlcanceTipo;
  estadoBase: PapelEstadoBase;
  correccionBase: PapelCorreccionBase;
  aportePapel: PapelAporte;
  tipoPapel: PapelTipo;
  zonaHumeda: PapelZonaHumeda;
  tamanoModo: PapelTamanoModo;
  tamanoValor?: string;
  estancias: PapelEstancia[];
  usoDuranteObra: PapelUsoDuranteObra;
  ascensor: 'si' | 'no' | 'no-lo-se' | '';
  notas?: string;
  direccion: string;
  codigoPostal: string;
  municipio: string;
  urgencia: 'sin-prisa' | '2-4-semanas' | 'urgente' | '';
  horario: 'laboral' | 'tardes-fds' | 'a-convenir' | 'no-lo-se' | '';
  /** Derived / synced from usoDuranteObra for shared obra validate. */
  habitada: 'si' | 'no' | 'a-ratos' | '';
  nombre: string;
  apellidos: string;
  phone: string;
  email?: string;
  privacyConsent: boolean;
}

export const EMPTY_PAPEL_PAYLOAD: AlcancePapelPayload = {
  alcanceTipo: '',
  estadoBase: '',
  correccionBase: '',
  aportePapel: '',
  tipoPapel: '',
  zonaHumeda: '',
  tamanoModo: '',
  estancias: [],
  usoDuranteObra: '',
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

export type PapelDraftAnswers = Omit<
  AlcancePapelPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  'colocacion-nueva': 'Colocación nueva',
  'retirada-y-colocacion': 'Retirada + colocación',
  'solo-retirada': 'Solo retirada',
  'reparacion-parcial': 'Reparación parcial',
  'no-lo-se': 'No lo sé',
  'pladur-listo': 'Pladur listo',
  'pintura-lisa': 'Pintura lisa',
  'papel-antiguo': 'Papel antiguo',
  irregular: 'Irregular (gotelé, grietas, parches)',
  'no-necesaria': 'No necesaria',
  imprimacion: 'Imprimación',
  'alisar-parcial': 'Alisar parcial',
  'alisar-completo': 'Alisar completo',
  'cliente-ya-tiene': 'Cliente (ya tiene)',
  'cliente-por-elegir': 'Cliente (por elegir)',
  reformix: 'Aporta Reformix',
  'rollo-53cm': 'Rollo 53 cm',
  'rollo-1m': 'Rollo 1 m',
  vinilico: 'Vinílico',
  'textil-fibra': 'Textil / fibra',
  no: 'No',
  'si-aviso': 'Sí (aviso: zona salpicadura)',
  'solo-aseo-seco': 'Solo aseo seco',
  'm2-aprox': 'm² aproximados',
  'num-estancias': 'Nº de estancias',
  adjunto: 'Adjunto plano / croquis',
  'medir-visita': 'Medir en visita',
  dormitorios: 'Dormitorios',
  salon: 'Salón',
  pasillo: 'Pasillo',
  recibidor: 'Recibidor',
  otro: 'Otro',
  vacio: 'Vivienda vacía',
  'viviendo-por-estancias': 'Viviendo por estancias',
  'proteccion-muebles': 'Con protección de muebles',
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

export function habitadaFromUso(
  value: PapelUsoDuranteObra,
): AlcancePapelPayload['habitada'] {
  if (value === 'proteccion-muebles') return 'si';
  if (value === 'vacio') return 'no';
  if (value === 'viviendo-por-estancias') return 'a-ratos';
  return '';
}

export function showsTipoPapel(alcanceTipo: PapelAlcanceTipo): boolean {
  return alcanceTipo !== '' && alcanceTipo !== 'solo-retirada';
}

export function validatePapelAlcancePayload(
  data: AlcancePapelPayload,
): string | null {
  if (
    !data.alcanceTipo ||
    !data.estadoBase ||
    !data.correccionBase ||
    !data.aportePapel ||
    !data.zonaHumeda
  ) {
    return 'Completa el alcance y la base del papel.';
  }
  if (!data.tamanoModo || !data.usoDuranteObra || !data.ascensor) {
    return 'Completa medidas y condiciones de obra.';
  }
  if (
    (data.tamanoModo === 'm2-aprox' || data.tamanoModo === 'num-estancias') &&
    !data.tamanoValor?.trim()
  ) {
    return 'Indica el valor aproximado (m² o nº de estancias).';
  }

  const withHabitada: AlcancePapelPayload = {
    ...data,
    habitada: data.habitada || habitadaFromUso(data.usoDuranteObra),
  };
  const obraError = validateAlcanceObraCore(withHabitada);
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildPapelPendiente(
  data: AlcancePapelPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const pushIfNoSe = (value: string, text: string) => {
    if (value === 'no-lo-se') pending.push(`${text}: no lo sé`);
  };

  pushIfNoSe(data.alcanceTipo, 'Tipo de trabajo');
  pushIfNoSe(data.estadoBase, 'Estado de la base');
  pushIfNoSe(data.correccionBase, 'Preparación de la base');
  pushIfNoSe(data.aportePapel, 'Quién aporta el papel');
  pushIfNoSe(data.zonaHumeda, 'Zona húmeda');

  if (
    data.estadoBase === 'irregular' ||
    data.correccionBase === 'alisar-parcial' ||
    data.correccionBase === 'alisar-completo'
  ) {
    pending.push('Base irregular / alisar: visita — no €/m² a ciegas');
  }
  if (data.zonaHumeda === 'si-aviso') {
    pending.push('Zona húmeda: validar ficha / alternativa pintura');
  }
  if (data.aportePapel === 'cliente-por-elegir') {
    pending.push('Papel por elegir: no cerrar fecha hasta material');
  }
  if (data.estadoBase === 'pladur-listo') {
    pending.push('Pladur listo: sync con obra pladur');
  }
  if (data.tamanoModo === 'adjunto' && fileNames.length === 0) {
    pending.push('Indicó adjunto, pero no hay archivos');
  }
  if (data.tamanoModo === 'medir-visita' && fileNames.length === 0) {
    pending.push('Medir en visita y sin fotos adjuntas');
  }

  return pending;
}

export function buildPapelReviewSections(
  data: AlcancePapelPayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const docs = fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';
  const estancias =
    data.estancias.length > 0
      ? data.estancias.map((e) => label(e)).join(', ')
      : '—';
  const tamano =
    (data.tamanoModo === 'm2-aprox' || data.tamanoModo === 'num-estancias') &&
    data.tamanoValor?.trim()
      ? `${label(data.tamanoModo)}: ${data.tamanoValor.trim()}`
      : label(data.tamanoModo);

  const alcanceRows: AlcanceReviewRow[] = [
    { label: 'Tipo de trabajo', value: label(data.alcanceTipo) },
    { label: 'Estado base', value: label(data.estadoBase) },
    { label: 'Preparación base', value: label(data.correccionBase) },
    { label: 'Quién aporta papel', value: label(data.aportePapel) },
  ];
  if (showsTipoPapel(data.alcanceTipo) && data.tipoPapel) {
    alcanceRows.push({ label: 'Formato / tipo', value: label(data.tipoPapel) });
  }
  alcanceRows.push({ label: 'Zona húmeda', value: label(data.zonaHumeda) });

  const obra = formatAlcanceObraAddress(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const medidasRows: AlcanceReviewRow[] = [
    { label: 'Superficie', value: tamano },
    { label: 'Estancias', value: estancias },
    { label: 'Durante el trabajo', value: label(data.usoDuranteObra) },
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
  );
  if (data.notas?.trim()) {
    medidasRows.push({ label: 'Nota crítica', value: data.notas.trim() });
  }

  return [
    { id: 'alcance', title: 'Alcance y base', step: 0, rows: alcanceRows },
    { id: 'medidas', title: 'Medidas y obra', step: 1, rows: medidasRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildPapelSummaryHtml(
  data: AlcancePapelPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = PAPEL_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildPapelReviewSections(data, fileNames),
    pendiente: buildPapelPendiente(data, fileNames),
    meta,
  });
}

export function buildPapelSummaryTelegramHtml(
  data: AlcancePapelPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = PAPEL_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildPapelReviewSections(data, fileNames),
    pendiente: buildPapelPendiente(data, fileNames),
    meta,
  });
}

export function buildPapelVCard(
  data: AlcancePapelPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = PAPEL_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toPapelDraftAnswers(
  data: AlcancePapelPayload,
): PapelDraftAnswers {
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

export function mergePapelDraftAnswers(
  answers: Partial<PapelDraftAnswers>,
): AlcancePapelPayload {
  return {
    ...EMPTY_PAPEL_PAYLOAD,
    ...answers,
    estancias: Array.isArray(answers.estancias) ? answers.estancias : [],
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}
