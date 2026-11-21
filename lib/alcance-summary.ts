/** Montaje body types + Irina summary helpers. Shared shell: `alcance-shared.ts`. */

import {
  ALCANCE_ALLOWED_MIME,
  ALCANCE_MUNICIPIO_SUGGESTIONS,
  MAX_ALCANCE_FILE_BYTES,
  MAX_ALCANCE_FILES,
  alcanceFullName,
  alcanceVCardFilename,
  buildAlcanceEmailSubject as buildAlcanceEmailSubjectShared,
  buildAlcanceMapsSearchUrl,
  buildAlcanceTelHref,
  filterMunicipioSuggestions,
  formatAlcanceObraAddress,
  formatAlcancePhoneE164,
  isAlcanceMimeAllowed,
  isValidCodigoPostalES,
  validateAlcanceContact,
  validateAlcanceObraCore,
  type AlcanceServiceMeta,
} from './alcance-shared';
import {
  buildAlcanceOpsEmailHtml,
  buildAlcanceOpsTelegramHtml,
  buildAlcanceOpsVCard,
  buildAlcanceReviewTextFromSections,
  type AlcanceReviewRow,
  type AlcanceReviewSection,
} from './alcance-ops-summary';

export type { AlcanceReviewRow, AlcanceReviewSection };

export const ALCANCE_SLUG = 'montaje-muebles-cocinas' as const;
export const ALCANCE_SERVICE_LABEL = 'Montaje de muebles y cocinas';

export const MONTAJE_SERVICE_META: AlcanceServiceMeta = {
  slug: ALCANCE_SLUG,
  label: ALCANCE_SERVICE_LABEL,
  path: `/alcance-proyecto/${ALCANCE_SLUG}`,
};

export {
  ALCANCE_ALLOWED_MIME,
  ALCANCE_MUNICIPIO_SUGGESTIONS,
  MAX_ALCANCE_FILE_BYTES,
  MAX_ALCANCE_FILES,
  alcanceFullName,
  alcanceVCardFilename,
  buildAlcanceMapsSearchUrl,
  buildAlcanceTelHref,
  filterMunicipioSuggestions,
  formatAlcanceObraAddress,
  formatAlcancePhoneE164,
  isAlcanceMimeAllowed,
  isValidCodigoPostalES,
};

export type AlcanceTipo =
  | 'cocina'
  | 'armarios-vestidor'
  | 'bano'
  | 'salon-otros';

export type AlcanceMarca = 'ikea' | 'leroy' | 'obramat' | 'otra';

export type AlcanceSistema =
  | 'metod'
  | 'pax'
  | 'delinia'
  | 'otro'
  | 'no-lo-se';

export interface AlcanceMontajePayload {
  tipos: AlcanceTipo[];
  marca: AlcanceMarca | '';
  marcaOtra?: string;
  sistema: AlcanceSistema | '';
  sistemaOtro?: string;
  materialEstado:
    | 'en-vivienda'
    | 'en-tienda'
    | 'por-comprar'
    | 'mixto'
    | 'no-lo-se'
    | '';
  desmontar: 'si' | 'no' | 'parcial' | '';
  retiradaResiduos: 'si' | 'no' | 'no-aplica' | '';
  retiradaEmbalajes: 'si' | 'no' | '';
  integracionEspecial: 'no' | 'si' | '';
  integracionCual?: string;
  tipoMontaje: 'completa' | 'parcial' | 'sustitucion' | '';
  distribucion: 'lineal' | 'en-l' | 'en-u' | 'isla' | 'otra' | '';
  encimera: 'no' | 'laminada' | 'piedra' | 'no-lo-se' | '';
  cortes: 'si' | 'no' | 'no-aplica' | '';
  tomas: 'si' | 'no' | 'parcial' | 'no-lo-se' | '';
  fregadero: 'solo-colocar' | 'conexion-tomas' | 'no' | '';
  electrodomesticos: 'solo-encajar' | 'conexion-tomas' | 'no' | '';
  campana: 'si' | 'no' | 'no-hay' | 'no-lo-se' | '';
  armariosCuerpos?: string;
  armariosCorrederas: 'si' | 'no' | '';
  armariosAnclaje: 'si' | 'no' | '';
  armariosRemateTecho: 'si' | 'no' | 'no-lo-se' | '';
  otrosDetalle?: string;
  direccion: string;
  codigoPostal: string;
  municipio: string;
  urgencia: 'sin-prisa' | '2-4-semanas' | 'urgente' | '';
  horario: 'laboral' | 'tardes-fds' | 'a-convenir' | 'no-lo-se' | '';
  habitada: 'si' | 'no' | 'a-ratos' | '';
  medidasModo: 'approx' | 'no-se' | 'adjuntare' | '';
  medidasValor?: string;
  planta?: string;
  ascensor: 'si' | 'no' | '';
  descarga: 'si' | 'no' | '';
  comentarios?: string;
  nombre: string;
  apellidos: string;
  phone: string;
  email?: string;
  privacyConsent: boolean;
}

export const EMPTY_ALCANCE_PAYLOAD: AlcanceMontajePayload = {
  tipos: [],
  marca: '',
  sistema: '',
  materialEstado: '',
  desmontar: '',
  retiradaResiduos: '',
  retiradaEmbalajes: '',
  integracionEspecial: '',
  tipoMontaje: '',
  distribucion: '',
  encimera: '',
  cortes: '',
  tomas: '',
  fregadero: '',
  electrodomesticos: '',
  campana: '',
  armariosCorrederas: '',
  armariosAnclaje: '',
  armariosRemateTecho: '',
  direccion: '',
  codigoPostal: '',
  municipio: '',
  urgencia: '',
  horario: '',
  habitada: '',
  medidasModo: '',
  ascensor: '',
  descarga: '',
  nombre: '',
  apellidos: '',
  phone: '',
  email: '',
  privacyConsent: false,
};

export type AlcanceDraftAnswers = Omit<
  AlcanceMontajePayload,
  'nombre' | 'apellidos' | 'phone' | 'email' | 'privacyConsent'
>;

export function sistemasForMarca(marca: AlcanceMarca | ''): AlcanceSistema[] {
  if (marca === 'ikea') return ['metod', 'pax', 'otro', 'no-lo-se'];
  if (marca === 'leroy') return ['delinia', 'otro', 'no-lo-se'];
  if (marca === 'obramat' || marca === 'otra') return ['otro', 'no-lo-se'];
  return ['metod', 'pax', 'delinia', 'otro', 'no-lo-se'];
}

/** Full server-side validation for montaje alcance (contact + obra + body). */
export function validateMontajeAlcancePayload(
  data: AlcanceMontajePayload,
): string | null {
  if (!Array.isArray(data.tipos) || data.tipos.length === 0) {
    return 'Selecciona al menos un tipo de montaje.';
  }
  if (!data.marca || !data.sistema || !data.materialEstado) {
    return 'Completa marca, sistema y estado del material.';
  }
  if (!data.desmontar || !data.retiradaResiduos || !data.retiradaEmbalajes) {
    return 'Completa desmontaje y retiradas.';
  }

  const obraError = validateAlcanceObraCore(data);
  if (obraError) return obraError;

  if (!data.medidasModo) {
    return 'Completa urgencia, horario, ocupación y medidas.';
  }
  if (data.medidasModo === 'approx' && !data.medidasValor?.trim()) {
    return 'Indica la medida aproximada.';
  }

  const contactError = validateAlcanceContact(data);
  if (contactError) return contactError;

  if (data.tipos.includes('cocina')) {
    if (
      !data.tipoMontaje ||
      !data.distribucion ||
      !data.encimera ||
      !data.cortes ||
      !data.tomas ||
      !data.fregadero ||
      !data.electrodomesticos ||
      !data.campana
    ) {
      return 'Completa los detalles técnicos de la cocina.';
    }
  }

  return null;
}

const TIPO_LABELS: Record<AlcanceTipo, string> = {
  cocina: 'Cocina',
  'armarios-vestidor': 'Armarios / vestidor',
  bano: 'Baño',
  'salon-otros': 'Salón / otros',
};

const LABELS: Record<string, string> = {
  ikea: 'IKEA',
  leroy: 'Leroy Merlin',
  obramat: 'Obramat',
  otra: 'Otra',
  metod: 'METOD',
  pax: 'PAX',
  delinia: 'DELINIA',
  otro: 'Otro',
  'no-lo-se': 'No lo sé',
  'en-vivienda': 'Ya en la vivienda',
  'en-tienda': 'En tienda (pendiente entrega)',
  'por-comprar': 'Por comprar',
  mixto: 'Mixto',
  si: 'Sí',
  no: 'No',
  parcial: 'Parcial',
  'no-aplica': 'No aplica',
  completa: 'Cocina completa',
  sustitucion: 'Sustitución de módulos',
  lineal: 'Lineal',
  'en-l': 'En L',
  'en-u': 'En U',
  isla: 'Isla / península',
  laminada: 'Laminada/madera (montamos)',
  piedra: 'Piedra/cuarzo (marmolistas)',
  'solo-colocar': 'Solo colocar',
  'conexion-tomas': 'Conexión a tomas',
  'solo-encajar': 'Solo encajar',
  'no-hay': 'Sin campana',
  'sin-prisa': 'Sin prisa',
  '2-4-semanas': '2–4 semanas',
  urgente: 'Urgente',
  laboral: 'Horario laboral (L–V diurno)',
  'tardes-fds': 'Solo tardes / fines de semana',
  'a-convenir': 'A convenir',
  'a-ratos': 'A ratos',
  approx: 'Medida aproximada',
  'no-se': 'No sé medidas exactas',
  adjuntare: 'Adjuntaré plano o fotos',
};

function label(value: string | undefined | null): string {
  if (!value) return '—';
  return LABELS[value] ?? value;
}

/** Defaults to montaje label for existing callers/tests. */
export function buildAlcanceEmailSubject(
  fullName: string,
  serviceLabel: string = ALCANCE_SERVICE_LABEL,
): string {
  return buildAlcanceEmailSubjectShared(fullName, serviceLabel);
}

export function buildAlcancePendiente(
  data: AlcanceMontajePayload,
  fileNames: string[],
): string[] {
  const pending: string[] = [];
  const hasCocina = data.tipos.includes('cocina');
  const hasArmarios = data.tipos.includes('armarios-vestidor');

  const pushIfNoSe = (value: string, labelText: string) => {
    if (value === 'no-lo-se') pending.push(`${labelText}: no lo sé`);
  };

  pushIfNoSe(data.materialEstado, 'Estado del material');
  if (hasCocina) {
    pushIfNoSe(data.encimera, 'Encimera');
    pushIfNoSe(data.tomas, 'Tomas agua/electricidad');
    pushIfNoSe(data.campana, 'Campana / conducto');
  }
  if (hasArmarios) {
    pushIfNoSe(data.armariosRemateTecho, 'Remate a techo');
  }

  if (data.medidasModo === 'adjuntare' && fileNames.length === 0) {
    pending.push('Indicó que adjuntaría plano/fotos, pero no hay archivos');
  }

  if (hasCocina && data.tipoMontaje === 'completa' && fileNames.length === 0) {
    pending.push('Cocina completa sin documentación adjunta');
  }

  const pideConexion =
    data.fregadero === 'conexion-tomas' ||
    data.electrodomesticos === 'conexion-tomas';
  if (pideConexion && (data.tomas === 'no' || data.tomas === 'parcial')) {
    pending.push('Pide conexión pero las tomas no están (del todo) preparadas');
  }

  if (data.encimera === 'piedra') {
    pending.push('Encimera de piedra/cuarzo: confirmar marmolistas');
  }

  if (
    data.urgencia === 'urgente' &&
    data.materialEstado &&
    data.materialEstado !== 'en-vivienda'
  ) {
    pending.push('Urgente y el material aún no está en la vivienda');
  }

  if (data.urgencia === 'urgente' && data.horario === 'tardes-fds') {
    pending.push('Urgente con horario solo tardes/fines de semana');
  }

  if (
    data.integracionEspecial === 'si' &&
    !data.integracionCual?.trim() &&
    fileNames.length === 0
  ) {
    pending.push('Integración especial sin modelo ni foto');
  }

  return pending;
}

function campanaLabel(value: string): string {
  if (value === 'si') return 'Sí, conexión al conducto';
  if (value === 'no') return 'No necesita conducto';
  if (value === 'no-hay') return 'Sin campana';
  if (value === 'no-lo-se') return 'No lo sé';
  return label(value);
}

/** Structured review blocks for the confirmation UI (and flat text for ops). */
export function buildAlcanceReviewSections(
  data: AlcanceMontajePayload,
  fileNames: string[],
): AlcanceReviewSection[] {
  const tipos = data.tipos.map((t) => TIPO_LABELS[t]).join(', ') || '—';
  const marca =
    data.marca === 'otra' && data.marcaOtra?.trim()
      ? `Otra (${data.marcaOtra.trim()})`
      : label(data.marca);
  const sistema =
    data.sistema === 'otro' && data.sistemaOtro?.trim()
      ? `Otro (${data.sistemaOtro.trim()})`
      : label(data.sistema);
  const docs =
    fileNames.length > 0 ? fileNames.join(', ') : 'Ningún archivo';

  const sections: AlcanceReviewSection[] = [
    {
      id: 'montar',
      title: 'Qué montar',
      step: 0,
      rows: [
        { label: 'Qué montar', value: tipos },
        { label: 'Marca', value: marca },
        { label: 'Sistema / modelo', value: sistema },
        { label: 'Material', value: label(data.materialEstado) },
        { label: 'Desmontar lo viejo', value: label(data.desmontar) },
        {
          label: 'Retirada residuos desmontaje',
          value: label(data.retiradaResiduos),
        },
        {
          label: 'Retirada embalajes nuevos',
          value: label(data.retiradaEmbalajes),
        },
      ],
    },
  ];

  const detalleRows: AlcanceReviewRow[] = [];
  if (data.integracionEspecial) {
    detalleRows.push({
      label: 'Integración especial',
      value: `${label(data.integracionEspecial)}${
        data.integracionCual?.trim() ? ` — ${data.integracionCual.trim()}` : ''
      }`,
    });
  }
  if (data.tipos.includes('cocina')) {
    detalleRows.push(
      { label: 'Tipo de montaje', value: label(data.tipoMontaje) },
      { label: 'Distribución', value: label(data.distribucion) },
      { label: 'Encimera', value: label(data.encimera) },
      { label: 'Cortes fregadero/placa', value: label(data.cortes) },
      { label: 'Tomas agua/luz', value: label(data.tomas) },
      { label: 'Fregadero + grifo', value: label(data.fregadero) },
      { label: 'Electrodomésticos', value: label(data.electrodomesticos) },
      { label: 'Campana', value: campanaLabel(data.campana) },
    );
  }
  if (data.tipos.includes('armarios-vestidor')) {
    detalleRows.push(
      { label: 'Armarios — cuerpos', value: data.armariosCuerpos?.trim() || '—' },
      { label: 'Armarios — correderas', value: label(data.armariosCorrederas) },
      { label: 'Armarios — anclaje', value: label(data.armariosAnclaje) },
      {
        label: 'Armarios — remate a techo',
        value: label(data.armariosRemateTecho),
      },
    );
  }
  if (
    (data.tipos.includes('bano') || data.tipos.includes('salon-otros')) &&
    data.otrosDetalle?.trim()
  ) {
    detalleRows.push({
      label: 'Detalle baño/otros',
      value: data.otrosDetalle.trim(),
    });
  }
  if (detalleRows.length > 0) {
    sections.push({
      id: 'detalles',
      title: 'Detalles del montaje',
      step: 1,
      rows: detalleRows,
    });
  }

  const medidas =
    data.medidasModo === 'approx' && data.medidasValor?.trim()
      ? data.medidasValor.trim()
      : label(data.medidasModo);
  const obra = formatAlcanceObraAddress(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const ubicacionRows: AlcanceReviewRow[] = [
    { label: 'Dirección obra', value: obra || '—' },
  ];
  if (mapsUrl) {
    ubicacionRows.push({
      label: 'Google Maps',
      value: 'Abrir en Maps',
      href: mapsUrl,
    });
  }
  ubicacionRows.push(
    { label: 'Urgencia', value: label(data.urgencia) },
    { label: 'Horario', value: label(data.horario) },
    { label: '¿Vives durante el montaje?', value: label(data.habitada) },
    { label: 'Medidas', value: medidas },
    { label: 'Planta', value: data.planta?.trim() || '—' },
    { label: 'Ascensor', value: label(data.ascensor) },
    { label: 'Descarga cerca', value: label(data.descarga) },
  );
  sections.push({
    id: 'ubicacion',
    title: 'Medidas y ubicación',
    step: 2,
    rows: ubicacionRows,
  });

  const docRows: AlcanceReviewRow[] = [
    { label: 'Documentación', value: docs },
  ];
  if (data.comentarios?.trim()) {
    docRows.push({ label: 'Comentarios', value: data.comentarios.trim() });
  }
  sections.push({
    id: 'docs',
    title: 'Documentos',
    step: 3,
    rows: docRows,
  });

  return sections;
}

/** Flat text review for Telegram/email (no ops pendiente block). */
export function buildAlcanceReviewText(
  data: AlcanceMontajePayload,
  fileNames: string[],
): string {
  return buildAlcanceReviewTextFromSections(
    buildAlcanceReviewSections(data, fileNames),
  );
}

export function buildAlcanceSummaryText(
  data: AlcanceMontajePayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = MONTAJE_SERVICE_META,
): string {
  const pendiente = buildAlcancePendiente(data, fileNames);
  const fullName = alcanceFullName(data);
  const review = buildAlcanceReviewText(data, fileNames);

  const phoneE164 = formatAlcancePhoneE164(data.phone);
  const telHref = buildAlcanceTelHref(data.phone);
  const lines = [
    'Nuevo alcance de proyecto',
    `${meta.label} — ${fullName}`,
    `Nombre: ${data.nombre.trim()} · Apellidos: ${data.apellidos.trim()}`,
    `Tel: ${phoneE164 || data.phone.trim()}${data.email?.trim() ? ` · Email: ${data.email.trim()}` : ''}`,
  ];
  if (telHref) {
    lines.push(`Llamar: ${telHref}`);
  }
  lines.push('', review, '', 'Pendiente de aclarar:');

  if (pendiente.length === 0) {
    lines.push('- (nada crítico detectado)');
  } else {
    for (const item of pendiente) lines.push(`- ${item}`);
  }

  lines.push(
    '',
    `Fecha: ${new Date().toLocaleString('es-ES', { timeZone: 'Europe/Madrid' })}`,
  );

  return lines.join('\n');
}

/** Email HTML: section cards (same blocks as the form Resumen). */
export function buildAlcanceSummaryHtml(
  data: AlcanceMontajePayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = MONTAJE_SERVICE_META,
): string {
  return buildAlcanceOpsEmailHtml({
    data,
    sections: buildAlcanceReviewSections(data, fileNames),
    pendiente: buildAlcancePendiente(data, fileNames),
    meta,
  });
}

/**
 * Telegram HTML (subset of tags only: b, a, … — no div/style).
 * Split-friendly: returns one message body under ~4k when possible.
 */
export function buildAlcanceSummaryTelegramHtml(
  data: AlcanceMontajePayload,
  fileNames: string[],
  meta: AlcanceServiceMeta = MONTAJE_SERVICE_META,
): string {
  return buildAlcanceOpsTelegramHtml({
    data,
    sections: buildAlcanceReviewSections(data, fileNames),
    pendiente: buildAlcancePendiente(data, fileNames),
    meta,
  });
}

/** Lead vCard for Irina (Google Contacts / iPhone / Outlook) — same UX as RUSO. */
export function buildAlcanceVCard(
  data: AlcanceMontajePayload,
  submittedAt: Date = new Date(),
  meta: AlcanceServiceMeta = MONTAJE_SERVICE_META,
): string {
  return buildAlcanceOpsVCard(data, submittedAt, meta);
}

export { TIPO_LABELS, LABELS as ALCANCE_VALUE_LABELS };
