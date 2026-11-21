/**
 * Shared ops summary (email / Telegram / vCard) for any alcance service.
 * Body review sections come from per-service modules.
 */

import {
  alcanceFullName,
  buildAlcanceMapsSearchUrl,
  buildAlcanceTelHref,
  formatAlcanceObraAddress,
  formatAlcancePhoneE164,
  type AlcanceContactFields,
  type AlcanceObraFields,
  type AlcanceServiceMeta,
} from './alcance-shared';

/** Obra fields with string horario — B2B questionnaires use wider option sets. */
export type AlcanceOpsContact = AlcanceContactFields &
  Omit<AlcanceObraFields, 'horario'> & {
    horario: string;
  };

export type AlcanceReviewRow = {
  label: string;
  value: string;
  href?: string;
};

export type AlcanceReviewSection = {
  id: string;
  title: string;
  /** Wizard step to jump to when editing. */
  step: 0 | 1 | 2 | 3;
  rows: AlcanceReviewRow[];
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeVCard(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function foldVCardLine(line: string): string {
  if (line.length <= 75) return line;
  const chunks: string[] = [];
  let remaining = line;
  chunks.push(remaining.slice(0, 75));
  remaining = remaining.slice(75);
  while (remaining.length) {
    chunks.push(` ${remaining.slice(0, 74)}`);
    remaining = remaining.slice(74);
  }
  return chunks.join('\r\n');
}

export function buildAlcanceReviewTextFromSections(
  sections: AlcanceReviewSection[],
): string {
  return sections
    .flatMap((section) =>
      section.rows.map((row) =>
        row.href ? `${row.label}: ${row.href}` : `${row.label}: ${row.value}`,
      ),
    )
    .join('\n');
}

export function buildAlcanceOpsEmailHtml(opts: {
  data: AlcanceOpsContact;
  sections: AlcanceReviewSection[];
  pendiente: string[];
  meta: AlcanceServiceMeta;
}): string {
  const { data, sections, meta } = opts;
  const pendiente =
    opts.pendiente.length > 0
      ? opts.pendiente
      : ['(nada crítico detectado)'];
  const fullName = alcanceFullName(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const obra = formatAlcanceObraAddress(data);
  const telHref = buildAlcanceTelHref(data.phone);
  const phoneE164 = formatAlcancePhoneE164(data.phone);
  const when = new Date().toLocaleString('es-ES', {
    timeZone: 'Europe/Madrid',
  });

  const callBlock = telHref
    ? `<a href="${escapeHtml(telHref)}" style="display:inline-block;background:#1f2937;color:#fff;text-decoration:none;padding:10px 16px;border-radius:8px;font-weight:600;margin:0 8px 8px 0;">Llamar ${escapeHtml(phoneE164 || data.phone.trim())}</a>`
    : '';
  const mapsBlock = mapsUrl
    ? `<a href="${escapeHtml(mapsUrl)}" style="display:inline-block;background:#d97706;color:#fff;text-decoration:none;padding:10px 16px;border-radius:8px;font-weight:600;margin:0 8px 8px 0;">Ver obra en Google Maps</a>`
    : '';

  const sectionHtml = sections
    .map((section) => {
      const rows = section.rows
        .map((row) => {
          const value = row.href
            ? `<a href="${escapeHtml(row.href)}" style="color:#d97706;font-weight:600;">${escapeHtml(row.value)}</a>`
            : escapeHtml(row.value);
          return `<tr>
            <td style="padding:8px 12px;border-top:1px solid #f3f4f6;color:#6b7280;font-size:13px;width:42%;vertical-align:top;">${escapeHtml(row.label)}</td>
            <td style="padding:8px 12px;border-top:1px solid #f3f4f6;color:#111827;font-size:13px;font-weight:600;vertical-align:top;">${value}</td>
          </tr>`;
        })
        .join('');
      return `
        <div style="margin:16px 0;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">
          <div style="background:#f9fafb;padding:10px 12px;border-bottom:1px solid #e5e7eb;font-weight:700;color:#111827;font-size:14px;">
            ${escapeHtml(section.title)}
          </div>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">${rows}</table>
        </div>`;
    })
    .join('');

  const pendienteHtml = pendiente
    .map(
      (item) =>
        `<li style="margin:0 0 6px;color:#92400e;">${escapeHtml(item)}</li>`,
    )
    .join('');

  return `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto;">
      <p style="background:#fef3c7;border:1px solid #f59e0b;padding:12px;border-radius:8px;color:#92400e;">
        <strong>No responder a este correo.</strong> Contestar al cliente en el hilo de la solicitud (o WhatsApp).
      </p>
      <h2 style="color:#1a1a1a;border-bottom:2px solid #d97706;padding-bottom:10px;">
        Alcance de proyecto — ${escapeHtml(meta.label)}
      </h2>
      <p style="margin:12px 0 4px;font-size:15px;color:#111827;">
        <strong>${escapeHtml(fullName)}</strong><br />
        <span style="color:#4b5563;font-size:13px;">
          ${escapeHtml(data.nombre.trim())} · ${escapeHtml(data.apellidos.trim())}<br />
          Tel: ${escapeHtml(phoneE164 || data.phone.trim())}${
            data.email?.trim()
              ? `<br />Email: ${escapeHtml(data.email.trim())}`
              : ''
          }
        </span>
      </p>
      <p style="margin:16px 0 4px;">
        ${callBlock}${mapsBlock}
        ${obra ? `<br /><span style="font-size:12px;color:#6b7280;">${escapeHtml(obra)}</span>` : ''}
      </p>
      <p style="font-size:12px;color:#6b7280;margin:0 0 8px;">
        Adjunto: archivo .vcf para guardar el contacto (Google / iPhone / Outlook).
      </p>
      ${sectionHtml}
      <div style="margin:16px 0;border:1px solid #f59e0b;border-radius:8px;background:#fffbeb;padding:12px;">
        <div style="font-weight:700;color:#92400e;margin-bottom:8px;">Pendiente de aclarar</div>
        <ul style="margin:0;padding-left:18px;">${pendienteHtml}</ul>
      </div>
      <p style="font-size:12px;color:#9ca3af;">Fecha: ${escapeHtml(when)}</p>
    </div>
  `.trim();
}

export function buildAlcanceOpsTelegramHtml(opts: {
  data: AlcanceOpsContact;
  sections: AlcanceReviewSection[];
  pendiente: string[];
  meta: AlcanceServiceMeta;
}): string {
  const { data, sections, meta } = opts;
  const pendiente =
    opts.pendiente.length > 0
      ? opts.pendiente
      : ['(nada crítico detectado)'];
  const fullName = escapeHtml(alcanceFullName(data));
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const telHref = buildAlcanceTelHref(data.phone);
  const phoneE164 = formatAlcancePhoneE164(data.phone);
  const when = escapeHtml(
    new Date().toLocaleString('es-ES', { timeZone: 'Europe/Madrid' }),
  );

  const parts: string[] = [
    '<b>📋 Alcance proyecto</b>',
    `<b>${escapeHtml(meta.label)}</b> — ${fullName}`,
    `Nombre: ${escapeHtml(data.nombre.trim())} · Apellidos: ${escapeHtml(data.apellidos.trim())}`,
  ];

  parts.push(`Tel: ${escapeHtml(phoneE164 || data.phone.trim())}`);
  if (telHref) {
    parts.push(`Llamar: ${escapeHtml(telHref)}`);
  }
  if (data.email?.trim()) {
    parts.push(`Email: ${escapeHtml(data.email.trim())}`);
  }
  if (mapsUrl) {
    parts.push(`📍 <a href="${escapeHtml(mapsUrl)}">Google Maps</a>`);
  }

  for (const section of sections) {
    parts.push('');
    parts.push(`<b>${escapeHtml(section.title)}</b>`);
    for (const row of section.rows) {
      if (row.href) {
        parts.push(
          `${escapeHtml(row.label)}: <a href="${escapeHtml(row.href)}">${escapeHtml(row.value)}</a>`,
        );
      } else {
        parts.push(`${escapeHtml(row.label)}: ${escapeHtml(row.value)}`);
      }
    }
  }

  parts.push('');
  parts.push('<b>Pendiente de aclarar</b>');
  for (const item of pendiente) {
    parts.push(`• ${escapeHtml(item)}`);
  }
  parts.push('');
  parts.push(`Fecha: ${when}`);

  return parts.join('\n');
}

export function buildAlcanceOpsVCard(
  data: AlcanceOpsContact,
  submittedAt: Date,
  meta: AlcanceServiceMeta,
): string {
  const fullName = alcanceFullName(data);
  const when = submittedAt.toLocaleString('es-ES', {
    timeZone: 'Europe/Madrid',
  });
  const obra = formatAlcanceObraAddress(data);
  const mapsUrl = buildAlcanceMapsSearchUrl(data);
  const sourcePath = meta.path.replace(/^\//, '');
  const noteLines = [
    `Alcance proyecto — ${meta.label}`,
    `Enviado: ${when} (Europe/Madrid)`,
    obra ? `Obra: ${obra}` : null,
    mapsUrl ? `Mapa: ${mapsUrl}` : null,
    `Fuente: reformix.barcelona/${sourcePath}`,
  ].filter(Boolean) as string[];

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${escapeVCard(fullName)}`,
    `N:${escapeVCard(data.apellidos.trim())};${escapeVCard(data.nombre.trim())};;;`,
    `TEL;TYPE=CELL:${escapeVCard(data.phone.trim())}`,
  ];

  if (data.email?.trim()) {
    lines.push(`EMAIL;TYPE=INTERNET:${escapeVCard(data.email.trim())}`);
  }

  if (obra) {
    lines.push(
      `ADR;TYPE=WORK:;;${escapeVCard(data.direccion.trim())};${escapeVCard(data.municipio.trim())};;${escapeVCard(data.codigoPostal.trim())};España`,
    );
  }

  if (mapsUrl) {
    lines.push(`URL:${escapeVCard(mapsUrl)}`);
  }

  lines.push(
    `NOTE:${escapeVCard(noteLines.join('\n'))}`,
    `CATEGORIES:Reformix,Alcance ${meta.slug}`,
    'END:VCARD',
  );

  return lines.map(foldVCardLine).join('\r\n');
}
