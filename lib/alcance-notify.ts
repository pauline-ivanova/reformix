/**
 * Telegram + Resend delivery for alcance submissions (shared across services).
 */

import { Resend } from 'resend';

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

export type AlcanceNotifyFile = {
  filename: string;
  content: Buffer;
  contentType: string;
};

export function chunkTelegramHtml(html: string, maxLen = 3900): string[] {
  if (html.length <= maxLen) return [html];
  const chunks: string[] = [];
  const blocks = html.split('\n\n');
  let current = '';
  for (const block of blocks) {
    const next = current ? `${current}\n\n${block}` : block;
    if (next.length > maxLen && current) {
      chunks.push(current);
      current = block.length > maxLen ? block.slice(0, maxLen) : block;
    } else if (block.length > maxLen) {
      if (current) chunks.push(current);
      for (let i = 0; i < block.length; i += maxLen) {
        chunks.push(block.slice(i, i + maxLen));
      }
      current = '';
    } else {
      current = next;
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

export async function sendAlcanceTelegramText(
  html: string,
  parseMode: 'HTML' | undefined = 'HTML',
): Promise<void> {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    console.warn('Telegram credentials not configured.');
    return;
  }

  const chunks = chunkTelegramHtml(html);

  for (const chunk of chunks) {
    const response = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: chunk,
          ...(parseMode ? { parse_mode: parseMode } : {}),
          disable_web_page_preview: true,
        }),
      },
    );
    if (!response.ok) {
      const body = await response.text();
      console.error('Telegram sendMessage error:', response.status, body);
    }
  }
}

export async function sendAlcanceTelegramDocument(
  file: AlcanceNotifyFile,
  caption?: string,
): Promise<{ ok: boolean; error?: string }> {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    return { ok: false, error: 'Telegram not configured' };
  }

  try {
    const form = new FormData();
    form.append('chat_id', TELEGRAM_CHAT_ID);
    form.append(
      'document',
      new Blob([new Uint8Array(file.content)], { type: file.contentType }),
      file.filename,
    );
    form.append('caption', caption || `Alcance · ${file.filename}`);

    const response = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendDocument`,
      { method: 'POST', body: form },
    );

    if (!response.ok) {
      const body = await response.text();
      console.error('Telegram sendDocument error:', response.status, body);
      return { ok: false, error: body };
    }
    return { ok: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error('Telegram sendDocument exception:', message);
    return { ok: false, error: message };
  }
}

export async function sendAlcanceAdminEmail(opts: {
  subject: string;
  html: string;
  attachments: AlcanceNotifyFile[];
}): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn('RESEND_API_KEY not configured. Alcance email not sent.');
    return;
  }

  const resend = new Resend(apiKey);
  const fromEmail = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev';
  const recipients = ['reformix.barcelona@gmail.com'];

  try {
    await resend.emails.send({
      from: fromEmail,
      to: recipients,
      subject: opts.subject,
      html: opts.html,
      // No replyTo — avoid opening a second client thread
      attachments: opts.attachments.map((f) => ({
        filename: f.filename,
        content: f.content,
        contentType: f.contentType,
      })),
    });
  } catch (emailError) {
    console.error('Error sending alcance admin email:', emailError);
  }
}
