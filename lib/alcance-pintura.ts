/**
 * Body + summary for leaf `pintura-interior`.
 * Spec: docs/alcance-proyecto/pintura-interior.md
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

export const PINTURA_SLUG = 'pintura-interior' as const;
export const PINTURA_SERVICE_LABEL = 'Pintura interior';

export const PINTURA_SERVICE_META: AlcanceServiceMeta = {
  slug: PINTURA_SLUG,
  label: PINTURA_SERVICE_LABEL,
  path: `/alcance-proyecto/${PINTURA_SLUG}`,
};

export type PinturaAlcanceTipo =
  | 'vivienda-completa'
  | 'varias-estancias'
  | 'una-estancia'
  | 'solo-techos'
  | 'solo-carpinteria'
  | 'no-lo-se'
  | '';

export type PinturaEstancia =
  | 'salon'
  | 'dormitorios'
  | 'pasillo'
  | 'cocina'
  | 'bano'
  | 'otro';

export type PinturaEstadoSoporte =
  | 'listo'
  | 'grietas-masilla'
  | 'post-obra'
  | 'manchas-humedad'
  | 'papel-o-temple'
  | 'no-lo-se'
  | '';

export type PinturaPreparacion =
  | 'completa'
  | 'ligera'
  | 'solo-pintar'
  | 'no-lo-se'
  | '';

export type PinturaCarpinteria =
  | 'no'
  | 'puertas-y-marcos'
  | 'solo-puertas'
  | 'radiadores'
  | 'puertas-y-radiadores'
  | 'no-lo-se'
  | '';

export type PinturaMaterial =
  | 'reformix'
  | 'cliente'
  | 'cliente-color-elegido'
  | 'no-lo-se'
  | '';

export type PinturaTamanoModo =
  | 'm2-aprox'
  | 'num-estancias'
  | 'adjunto'
  | 'medir-visita'
  | '';

export type PinturaViviendaHabitada =
  | 'si-proteccion'
  | 'vacio'
  | 'por-estancias'
  | 'no-lo-se'
  | '';

export interface AlcancePinturaPayload {
  alcanceTipo: PinturaAlcanceTipo;
  estancias: PinturaEstancia[];
  estadoSoporte: PinturaEstadoSoporte;
  preparacion: PinturaPreparacion;
  carpinteria: PinturaCarpinteria;
  materialPintura: PinturaMaterial;
  tamanoModo: PinturaTamanoModo;
  tamanoValor?: string;
  viviendaHabitada: PinturaViviendaHabitada;
  ascensor: 'si' | 'no' | 'no-lo-se' | '';
  notas?: string;
  direccion: string;
  codigoPostal: string;
  municipio: string;
  urgencia: 'sin-prisa' | '2-4-semanas' | 'urgente' | '';
  horario: 'laboral' | 'tardes-fds' | 'a-convenir' | 'no-lo-se' | '';
  /** Derived / synced from viviendaHabitada for shared obra validate. */
  habitada: 'si' | 'no' | 'a-ratos' | '';
  nombre: string;
  apellidos: string;
  phone: string;
  email?: string;
  privacyConsent: boolean;
}

export const EMPTY_PINTURA_PAYLOAD: AlcancePinturaPayload = {
  alcanceTipo: '',
  estancias: [],
  estadoSoporte: '',
  preparacion: '',
  carpinteria: '',
  materialPintura: '',
  tamanoModo: '',
  viviendaHabitada: '',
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

export type PinturaDraftAnswers = Omit<
  AlcancePinturaPayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

const LABELS: Record<string, string> = {
  'vivienda-completa': 'Vivienda completa',
  'varias-estancias': 'Varias estancias',
  'una-estancia': 'Una estancia',
  'solo-techos': 'Solo techos',
  'solo-carpinteria': 'Solo carpintería',
  'no-lo-se': 'No lo sé',
  salon: 'Salón',
  dormitorios: 'Dormitorios',
  pasillo: 'Pasillo',
  cocina: 'Cocina',
  bano: 'Baño',
  otro: 'Otro',
  listo: 'Listo (lisas, sin obra reciente)',
  'grietas-masilla': 'Grietas / necesita masilla',
  'post-obra': 'Post-obra (pladur/alisado reciente)',
  'manchas-humedad': 'Manchas / humedad',
  'papel-o-temple': 'Papel o temple',
  completa: 'Preparación completa',
  ligera: 'Preparación ligera',
  'solo-pintar': 'Solo pintar',
  no: 'No',
  'puertas-y-marcos': 'Puertas y marcos',
  'solo-puertas': 'Solo puertas',
  radiadores: 'Radiadores',
  'puertas-y-radiadores': 'Puertas y radiadores',
  reformix: 'Aporta Reformix',
  cliente: 'Aporta el cliente',
  'cliente-color-elegido': 'Cliente (color ya elegido)',
  'm2-aprox': 'm² aproximados',
  'num-estancias': 'Nº de estancias',
  adjunto: 'Adjunto plano / croquis',
  'medir-visita': 'Medir en visita',
  'si-proteccion': 'Sí, con protección de muebles/suelos',
  vacio: 'Vivienda vacía',
  'por-estancias': 'Por estancias / turnos',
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

export function habitadaFromVivienda(
  value: PinturaViviendaHabitada,
): AlcancePinturaPayload['habitada'] {
  if (value === 'si-proteccion') return 'si';
  if (value === 'vacio') return 'no';
  if (value === 'por-estancias') return 'a-ratos';
  return '';
}

export function needsEstancias(alcanceTipo: PinturaAlcanceTipo): boolean {
  return (
    alcanceTipo === 'varias-estancias' ||
    alcanceTipo === 'una-estancia' ||
    alcanceTipo === 'solo-techos'
  );
}

export function validatePinturaAlcancePayload(
  data: AlcancePinturaPayload,
): string | null {
  if (
    !data.alcanceTipo ||
    !data.estadoSoporte ||
    !data.preparacion ||
    !data.carpinteria ||
    !data.materialPintura
  ) {
    return 'Completa el alcance y el soporte de pintura.';
  }
  if (needsEstancias(data.alcanceTipo) && data.estancias.length === 0) {
    return 'Indica las estancias a pintar.';
  }
  if (!data.tamanoModo || !data.viviendaHabitada || !data.ascensor) {
    return 'Completa medidas y condiciones de obra.';
  }
  if (
    (data.tamanoModo === 'm2-aprox' || data.tamanoModo === 'num-estancias') &&
    !data.tamanoValor?.trim()
  ) {
    return 'Indica el valor aproximado (m² o nº de estancias).';
  }

  const withHabitada: AlcancePinturaPayload = {
    ...data,
    habitada: data.habitada || habitadaFromVivienda(data.viviendaHabitada),
  };
  const obraError = validateAlcanceObraCore(withHabitada);
  if (obraError) return obraError;

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  return null;
}

export function buildPinturaPendiente(
  data: AlcancePinturaPayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const pushIfNoSe = (value: string, text: string) => {
    if (value === 'no-lo-se') pending.push(`${text}: no lo sé`);
  };

  pushIfNoSe(data.alcanceTipo, 'Qué pintar');
  pushIfNoSe(data.estadoSoporte, 'Estado del soporte');
  pushIfNoSe(data.preparacion, 'Preparación');
  pushIfNoSe(data.carpinteria, 'Carpintería');

  if (data.estadoSoporte === 'manchas-humedad') {
    pending.push('Manchas/humedad: visita — no pintar a ciegas');
  }
  if (data.estadoSoporte === 'post-obra') {
    pending.push('Post-obra: coordinar pladur/alisado');
  }
  if (data.preparacion === 'completa' && fileNames.length === 0) {
    pending.push('Preparación completa sin fotos: pedir fotos');
  }
  if (data.alcanceTipo === 'solo-carpinteria') {
    pending.push('Solo carpintería: otro ritmo / material');
  }
  if (data.tamanoModo === 'adjunto' && fileNames.length === 0) {
    pending.push('Indicó adjunto, pero no hay archivos');
  }
  if (data.tamanoModo === 'medir-visita' && fileNames.length === 0) {
    pending.push('Medir en visita y sin fotos adjuntas');
  }

  return pending;
}

export function buildPinturaReviewSections(
  data: AlcancePinturaPayload,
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
    { label: 'Qué pintar', value: label(data.alcanceTipo) },
  ];
  if (needsEstancias(data.alcanceTipo)) {
    alcanceRows.push({ label: 'Estancias', value: estancias });
  }
  alcanceRows.push(
    { label: 'Estado soporte', value: label(data.estadoSoporte) },
    { label: 'Preparación', value: label(data.preparacion) },
    { label: 'Carpintería', value: label(data.carpinteria) },
    { label: 'Quién aporta pintura', value: label(data.materialPintura) },
  );

  const obra = formatAlcanceObraAddress(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const medidasRows: AlcanceReviewRow[] = [
    { label: 'Superficie', value: tamano },
    { label: 'Durante la pintura', value: label(data.viviendaHabitada) },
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
    { id: 'alcance', title: 'Alcance y soporte', step: 0, rows: alcanceRows },
    { id: 'medidas', title: 'Medidas y obra', step: 1, rows: medidasRows },
    {
      id: 'docs',
      title: 'Documentos',
      step: 2,
      rows: [{ label: 'Documentación', value: docs }],
    },
  ];
}

export function buildPinturaSummaryHtml(
  data: AlcancePinturaPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = PINTURA_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildPinturaReviewSections(data, fileNames),
    pendiente: buildPinturaPendiente(data, fileNames),
    meta,
  });
}

export function buildPinturaSummaryTelegramHtml(
  data: AlcancePinturaPayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = PINTURA_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildPinturaReviewSections(data, fileNames),
    pendiente: buildPinturaPendiente(data, fileNames),
    meta,
  });
}

export function buildPinturaVCard(
  data: AlcancePinturaPayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = PINTURA_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export function toPinturaDraftAnswers(
  data: AlcancePinturaPayload,
): PinturaDraftAnswers {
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

export function mergePinturaDraftAnswers(
  answers: Partial<PinturaDraftAnswers>,
): AlcancePinturaPayload {
  return {
    ...EMPTY_PINTURA_PAYLOAD,
    ...answers,
    estancias: Array.isArray(answers.estancias) ? answers.estancias : [],
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}
