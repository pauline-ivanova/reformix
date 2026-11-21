import * as Sentry from '@sentry/nextjs';
import { NextRequest, NextResponse } from 'next/server';
import { dispatchAlcanceBody } from '@/lib/alcance-body-dispatch';
import {
  sendAlcanceAdminEmail,
  sendAlcanceTelegramDocument,
  sendAlcanceTelegramText,
} from '@/lib/alcance-notify';
import {
  isAlcanceBodyImplemented,
  isAlcanceMimeAllowed,
  MAX_ALCANCE_FILE_BYTES,
  MAX_ALCANCE_FILES,
  resolveAlcanceServiceMeta,
} from '@/lib/alcance-shared';
import {
  alcanceVCardFilename,
  buildAlcanceEmailSubject,
} from '@/lib/alcance-summary';
import {
  escapeHtml,
  formatVisitTrailHtml,
  formatVisitTrailText,
  normalizeVisitTrail,
} from '@/lib/visit-trail';

export const runtime = 'nodejs';

async function verifyTurnstile(
  token: string | undefined,
  request: NextRequest,
): Promise<{ ok: true } | { ok: false; response: NextResponse }> {
  const turnstileSecretKey = process.env.TURNSTILE_SECRET_KEY;
  if (!turnstileSecretKey) {
    console.warn('TURNSTILE_SECRET_KEY not configured. Skipping Turnstile verification.');
    return { ok: true };
  }

  if (!token) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: 'La verificación de seguridad ha fallado. Por favor, inténtalo de nuevo.' },
        { status: 400 },
      ),
    };
  }

  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || undefined;

    const verifyResponse = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          secret: turnstileSecretKey,
          response: token,
          ...(ip ? { remoteip: ip } : {}),
        }).toString(),
      },
    );

    const verifyData: { success?: boolean } = await verifyResponse.json();
    if (!verifyData.success) {
      return {
        ok: false,
        response: NextResponse.json(
          {
            error:
              'La verificación de seguridad ha fallado. Por favor, inténtalo de nuevo.',
          },
          { status: 400 },
        ),
      };
    }
    return { ok: true };
  } catch (error) {
    console.error('Error verifying Turnstile token:', error);
    return {
      ok: false,
      response: NextResponse.json(
        {
          error:
            'Hubo un problema con la verificación de seguridad. Por favor, inténtalo de nuevo.',
        },
        { status: 400 },
      ),
    };
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const payloadRaw = formData.get('payload');
    const turnstileToken = formData.get('turnstileToken');

    if (typeof payloadRaw !== 'string') {
      return NextResponse.json(
        { error: 'Faltan los datos del cuestionario.' },
        { status: 400 },
      );
    }

    let payload: Record<string, unknown>;
    let serviceSlug: string | undefined;
    let visitTrail = normalizeVisitTrail(undefined);
    try {
      const parsed = JSON.parse(payloadRaw) as Record<string, unknown> & {
        service?: string;
        visitTrail?: unknown;
      };
      visitTrail = normalizeVisitTrail(parsed.visitTrail);
      serviceSlug =
        typeof parsed.service === 'string' ? parsed.service : undefined;
      const { visitTrail: _ignored, service: _service, ...rest } = parsed;
      payload = rest;
    } catch {
      return NextResponse.json(
        { error: 'No se pudieron leer los datos del cuestionario.' },
        { status: 400 },
      );
    }

    const resolved = resolveAlcanceServiceMeta(serviceSlug);
    if (!resolved.ok) {
      return NextResponse.json({ error: resolved.error }, { status: 400 });
    }
    const serviceMeta = resolved.meta;

    if (!isAlcanceBodyImplemented(serviceMeta.slug)) {
      return NextResponse.json(
        {
          error:
            'Este cuestionario aún no está disponible. Usa el enlace de la solicitud o WhatsApp.',
        },
        { status: 400 },
      );
    }

    const turnstile = await verifyTurnstile(
      typeof turnstileToken === 'string' ? turnstileToken : undefined,
      request,
    );
    if (!turnstile.ok) return turnstile.response;

    const files: { filename: string; content: Buffer; contentType: string }[] =
      [];
    const fileEntries = formData.getAll('files');

    if (fileEntries.length > MAX_ALCANCE_FILES) {
      return NextResponse.json(
        { error: `Máximo ${MAX_ALCANCE_FILES} archivos.` },
        { status: 400 },
      );
    }

    for (const entry of fileEntries) {
      if (!(entry instanceof File)) continue;
      if (entry.size <= 0) continue;
      if (entry.size > MAX_ALCANCE_FILE_BYTES) {
        return NextResponse.json(
          { error: `El archivo ${entry.name} supera 10 MB.` },
          { status: 400 },
        );
      }
      const mime = entry.type || 'application/octet-stream';
      if (!isAlcanceMimeAllowed(mime)) {
        return NextResponse.json(
          {
            error: `Tipo no permitido: ${entry.name}. Usa JPG, PNG, WebP o PDF.`,
          },
          { status: 400 },
        );
      }
      const buffer = Buffer.from(await entry.arrayBuffer());
      files.push({
        filename: entry.name.slice(0, 180) || 'adjunto',
        content: buffer,
        contentType: mime,
      });
    }

    const fileNames = files.map((f) => f.filename);
    const built = dispatchAlcanceBody(
      serviceMeta.slug,
      payload,
      fileNames,
      serviceMeta,
    );
    if (!built.ok) {
      return NextResponse.json({ error: built.error }, { status: 400 });
    }

    const trailText = formatVisitTrailText(visitTrail);
    const summaryTelegramHtml = [
      built.summary.telegramHtml,
      '',
      '<b>Ruta visita</b>',
      escapeHtml(trailText),
    ].join('\n');
    const summaryHtml = `${built.summary.emailHtml}
      <div style="margin-top:16px;padding:12px;background:#f3f4f6;border-radius:8px;font-size:12px;color:#6b7280;">
        <strong>Ruta visita:</strong><br />${formatVisitTrailHtml(visitTrail)}
      </div>`;
    const subject = buildAlcanceEmailSubject(
      built.summary.fullName,
      serviceMeta.label,
    );
    const vcardFilename = alcanceVCardFilename(
      built.summary.nombre,
      built.summary.apellidos,
    );
    const vcardAttachment = {
      filename: vcardFilename,
      content: Buffer.from(built.summary.vcard, 'utf8'),
      contentType: 'text/vcard',
    };

    const fileErrors: string[] = [];

    try {
      await sendAlcanceTelegramText(summaryTelegramHtml, 'HTML');
    } catch (error) {
      console.error('Failed to send Telegram summary:', error);
    }

    const vcardTg = await sendAlcanceTelegramDocument(
      {
        ...vcardAttachment,
        contentType: 'text/vcard;charset=utf-8',
      },
      '📇 Tarjeta de contacto (.vcf) — tocar para guardar',
    );
    if (!vcardTg.ok) {
      console.error('Failed to send alcance vCard to Telegram:', vcardTg.error);
    }

    for (const file of files) {
      const result = await sendAlcanceTelegramDocument(file);
      if (!result.ok) {
        fileErrors.push(file.filename);
      }
    }

    await sendAlcanceAdminEmail({
      subject,
      html: summaryHtml,
      attachments: [vcardAttachment, ...files],
    });

    return NextResponse.json({
      success: true,
      message:
        'Gracias. Hemos recibido el alcance. Te responderemos en el hilo de la solicitud o por WhatsApp.',
      fileWarnings: fileErrors.length
        ? `Algunos archivos no se enviaron a Telegram: ${fileErrors.join(', ')}`
        : undefined,
    });
  } catch (error) {
    console.error('Alcance API error:', error);
    Sentry.captureException(error);
    return NextResponse.json(
      { error: 'Hubo un error al enviar el cuestionario. Inténtalo de nuevo.' },
      { status: 500 },
    );
  }
}
