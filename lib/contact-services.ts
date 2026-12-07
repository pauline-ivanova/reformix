/** Contact form service catalog (optgroups) + landing → service donor map. */

import {
  ALCANCE_MONTAJE_URL,
  getLiveAlcanceEntry,
} from './alcance-registry.ts';

export { ALCANCE_MONTAJE_URL, getLiveAlcanceEntry };

export const MONTAJE_SERVICE = 'montaje-muebles-cocinas' as const;

export type ContactServiceGroup = {
  label: string;
  options: { value: string; label: string }[];
};

/** Full Tipo de servicio tree (aligned with site navigation). */
export const CONTACT_SERVICE_GROUPS: ContactServiceGroup[] = [
  {
    label: 'Montaje',
    options: [
      {
        value: MONTAJE_SERVICE,
        label: 'Montaje de muebles y cocinas',
      },
    ],
  },
  {
    label: 'Reformas integrales',
    options: [
      {
        value: 'reformas-integrales-pisos',
        label: 'Reformas integrales de pisos',
      },
      { value: 'rehabilitacion-casas', label: 'Rehabilitación de casas' },
      {
        value: 'interiorismo-colaboracion',
        label: 'Interiorismo en colaboración',
      },
      { value: 'reformas-integrales', label: 'Reformas integrales (general)' },
    ],
  },
  {
    label: 'Reformas por estancia',
    options: [
      { value: 'reformas-cocinas', label: 'Reformas de cocinas' },
      { value: 'reformas-banos', label: 'Reformas de baños' },
      { value: 'reformas-salones', label: 'Reformas de salones' },
      { value: 'reformas-habitaciones', label: 'Reformas de habitaciones' },
      {
        value: 'reformas-terrazas-balcones',
        label: 'Reformas de terrazas y balcones',
      },
      { value: 'reformas-recibidores', label: 'Reformas de recibidores' },
      {
        value: 'reformas-por-estancia',
        label: 'Reformas por estancia (general)',
      },
    ],
  },
  {
    label: 'Servicios técnicos',
    options: [
      { value: 'alicatado', label: 'Alicatado y solados' },
      { value: 'pladur', label: 'Pladur y falsos techos' },
      { value: 'ventanas', label: 'Ventanas y aluminio' },
      { value: 'pintura-interior', label: 'Pintura interior' },
      {
        value: 'instalacion-papel-pintado',
        label: 'Instalación de papel pintado',
      },
      {
        value: 'aislamiento-termico-acustico',
        label: 'Aislamiento térmico y acústico',
      },
      { value: 'fontaneria', label: 'Fontanería' },
      { value: 'electricidad', label: 'Electricidad' },
      {
        value: 'calefaccion-climatizacion',
        label: 'Calefacción y climatización',
      },
      { value: 'carpinteria', label: 'Carpintería' },
      { value: 'albanileria', label: 'Albañilería' },
      { value: 'impermeabilizaciones', label: 'Impermeabilizaciones' },
      {
        value: 'servicios-tecnicos',
        label: 'Servicios técnicos (general)',
      },
    ],
  },
  {
    label: 'Reformas comerciales',
    options: [
      { value: 'reformas-oficinas', label: 'Reformas de oficinas' },
      {
        value: 'locales-comerciales-retail',
        label: 'Locales comerciales y retail',
      },
      { value: 'restaurantes-bares', label: 'Restaurantes y bares' },
      {
        value: 'clinicas-centros-sanitarios',
        label: 'Clínicas y centros sanitarios',
      },
      {
        value: 'gimnasios-centros-deportivos',
        label: 'Gimnasios y centros deportivos',
      },
      { value: 'hoteles-alojamientos', label: 'Hoteles y alojamientos' },
      {
        value: 'reformas-comerciales',
        label: 'Reformas comerciales (general)',
      },
    ],
  },
  {
    label: 'Otro',
    options: [{ value: 'otro', label: 'Otro / no lo tengo claro' }],
  },
];

/** Legacy form values → current slugs (old submissions / bookmarks). */
const LEGACY_SERVICE_MAP: Record<string, string> = {
  'reforma-integral': 'reformas-integrales',
  'reforma-cocina': 'reformas-cocinas',
  'reforma-bano': 'reformas-banos',
};

const LABEL_BY_VALUE: Record<string, string> = Object.fromEntries(
  CONTACT_SERVICE_GROUPS.flatMap((g) =>
    g.options.map((o) => [o.value, o.label] as const),
  ),
);

export function normalizeContactService(service?: string | null): string {
  const raw = service?.trim() || '';
  if (!raw) return '';
  return LEGACY_SERVICE_MAP[raw] ?? raw;
}

export function resolveServiceLabel(service?: string): string | null {
  const normalized = normalizeContactService(service);
  if (!normalized) return null;
  return LABEL_BY_VALUE[normalized] ?? normalized;
}

export function isMontajeService(service?: string | null): boolean {
  return normalizeContactService(service) === MONTAJE_SERVICE;
}

/** True when this leaf already has a live alcance questionnaire CTA. */
export function hasLiveAlcanceQuestionnaire(
  service?: string | null,
): boolean {
  return getLiveAlcanceEntry(normalizeContactService(service)) != null;
}

/** First token for «Hola Juliana». */
export function firstNameFromFullName(fullName: string): string {
  const first = fullName.trim().split(/\s+/)[0] || '';
  return first;
}

/**
 * Map landing path → contact service (donor).
 * Hub pages map to their «general» option.
 */
export function serviceFromPathname(pathname: string): string {
  const clean = pathname.split('?')[0]?.split('#')[0] ?? '';
  const parts = clean.replace(/\/+$/, '').replace(/^\//, '').split('/');
  const root = parts[0] ?? '';
  if (!root || root === 'contacto' || root === 'proyectos') return '';
  // Geo-service: /zonas/{city}/{service-slug}
  if (root === 'zonas' && parts[2] && LABEL_BY_VALUE[parts[2]]) {
    return parts[2];
  }
  if (LABEL_BY_VALUE[root]) return root;
  return '';
}

/** Append ?service= from donor path when linking to /contacto. */
export function withContactServiceDonor(
  href: string,
  pathname: string,
): string {
  if (!href.startsWith('/contacto')) return href;
  if (/[?&]service=/.test(href)) return href;

  const service = serviceFromPathname(pathname);
  if (!service) return href;

  const hashIndex = href.indexOf('#');
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : '';
  const base = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const sep = base.includes('?') ? '&' : '?';
  return `${base}${sep}service=${encodeURIComponent(service)}${hash}`;
}

/** Suggested reply text with live alcance questionnaire link. */
export function buildAlcanceEmailReplyText(
  fullName: string,
  service?: string | null,
): string {
  const entry = getLiveAlcanceEntry(normalizeContactService(service));
  const first = firstNameFromFullName(fullName) || 'hola';
  if (!entry) {
    return [
      `Hola ${first},`,
      '',
      'Gracias por escribirnos. Te respondemos en breve.',
      '',
      'Un saludo,',
      'Irina',
      'Reformix Barcelona',
    ].join('\n');
  }
  return [
    `Hola ${first},`,
    '',
    `Gracias por escribirnos. Para preparar un presupuesto cerrado de ${entry.label.toLowerCase()}, necesitamos unos datos del proyecto.`,
    '',
    'Puedes completar este breve cuestionario (unos minutos):',
    entry.url,
    '',
    'Un saludo,',
    'Irina',
    'Reformix Barcelona',
  ].join('\n');
}

export function buildAlcanceWhatsAppPrefill(
  fullName: string,
  service?: string | null,
): string {
  const entry = getLiveAlcanceEntry(normalizeContactService(service));
  const first = firstNameFromFullName(fullName) || 'hola';
  if (!entry) {
    return `Hola ${first}, soy Irina de Reformix. Gracias por tu consulta — te respondemos en breve.`;
  }
  return `Hola ${first}, soy Irina de Reformix. Para el presupuesto de ${entry.label.toLowerCase()}, ¿puedes completar este cuestionario? ${entry.url} ¡Gracias!`;
}

/** wa.me to the lead's phone with prefilled questionnaire ask. */
export function buildAlcanceWhatsAppUrl(
  phone: string,
  fullName: string,
  service?: string | null,
): string | null {
  const cleaned = phone.trim().replace(/[\s\-().]/g, '');
  let digits = cleaned.startsWith('+') ? cleaned.slice(1) : cleaned;
  digits = digits.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) return null;
  if (!cleaned.startsWith('+') && digits.length === 9 && /^[679]/.test(digits)) {
    digits = `34${digits}`;
  }
  const text = buildAlcanceWhatsAppPrefill(fullName, service);
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

/** @deprecated Prefer buildAlcanceEmailReplyText */
export function buildMontajeEmailReplyText(fullName: string): string {
  return buildAlcanceEmailReplyText(fullName, MONTAJE_SERVICE);
}

/** @deprecated Prefer buildAlcanceWhatsAppUrl */
export function buildMontajeWhatsAppUrl(
  phone: string,
  fullName: string,
): string | null {
  return buildAlcanceWhatsAppUrl(phone, fullName, MONTAJE_SERVICE);
}

/** Client-friendly subject so Reply keeps a natural thread for the lead. */
export function buildContactEmailSubject(name: string, service?: string): string {
  const serviceLabel = resolveServiceLabel(service);
  return serviceLabel
    ? `${serviceLabel} — ${name}`
    : `Consulta Reformix — ${name}`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Client-safe HTML block for admin contact email (may be quoted on Reply). */
export function buildAlcanceContactEmailBlock(input: {
  name: string;
  phone: string;
  service?: string | null;
}): string {
  const entry = getLiveAlcanceEntry(normalizeContactService(input.service));
  if (!entry) return '';

  const replyText = buildAlcanceEmailReplyText(input.name, entry.slug);
  const waUrl = buildAlcanceWhatsAppUrl(input.phone, input.name, entry.slug);
  const waButton = waUrl
    ? `<p style="margin:16px 0 8px;">
        <a href="${escapeHtml(waUrl)}"
           style="display:inline-block;background:#25D366;color:#fff;text-decoration:none;padding:10px 16px;border-radius:8px;font-weight:600;">
          Pedir detalles por WhatsApp
        </a>
      </p>`
    : '';

  return `
    <div style="margin-top:24px;border:1px solid #d1fae5;border-radius:8px;background:#ecfdf5;padding:16px;">
      <p style="margin:0 0 8px;font-weight:700;color:#065f46;">
        ${escapeHtml(entry.label)} — siguiente paso
      </p>
      <p style="margin:0 0 12px;font-size:13px;color:#047857;">
        Cuestionario:
        <a href="${escapeHtml(entry.url)}" style="color:#047857;font-weight:600;">
          ${escapeHtml(entry.url)}
        </a>
      </p>
      ${waButton}
      <p style="margin:12px 0 6px;font-size:12px;color:#065f46;font-weight:600;">
        Texto sugerido para tu respuesta (mismo hilo — Responder):
      </p>
      <pre style="white-space:pre-wrap;margin:0;padding:12px;background:#fff;border:1px solid #a7f3d0;border-radius:6px;font-size:13px;line-height:1.45;color:#111827;font-family:Arial,sans-serif;">${escapeHtml(replyText)}</pre>
    </div>
  `.trim();
}

/** Telegram HTML follow-up for leads with a live alcance questionnaire. */
export function buildAlcanceContactTelegramHtml(input: {
  name: string;
  phone: string;
  service?: string | null;
}): string {
  const entry = getLiveAlcanceEntry(normalizeContactService(input.service));
  if (!entry) return '';

  const replyText = escapeHtml(buildAlcanceEmailReplyText(input.name, entry.slug));
  const waUrl = buildAlcanceWhatsAppUrl(input.phone, input.name, entry.slug);
  const parts = [
    `<b>${escapeHtml(entry.label)} — siguiente paso</b>`,
    `Cuestionario: <a href="${escapeHtml(entry.url)}">abrir cuestionario</a>`,
  ];
  if (waUrl) {
    parts.push(
      `<a href="${escapeHtml(waUrl)}">Pedir detalles por WhatsApp</a>`,
    );
  }
  parts.push('');
  parts.push('<b>Texto sugerido (email, mismo hilo)</b>');
  parts.push(replyText);
  return parts.join('\n');
}

/** @deprecated Prefer buildAlcanceContactEmailBlock */
export function buildMontajeContactEmailBlock(input: {
  name: string;
  phone: string;
  service?: string | null;
}): string {
  return buildAlcanceContactEmailBlock({
    ...input,
    service: input.service ?? MONTAJE_SERVICE,
  });
}

/** @deprecated Prefer buildAlcanceContactTelegramHtml */
export function buildMontajeContactTelegramHtml(input: {
  name: string;
  phone: string;
  service?: string | null;
}): string {
  return buildAlcanceContactTelegramHtml({
    ...input,
    service: input.service ?? MONTAJE_SERVICE,
  });
}
