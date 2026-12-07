/** Paths that are not a service landing (home, legal, contact hub). */
const NON_SERVICE_SLUGS = new Set([
  '',
  'contacto',
  'cookies',
  'privacidad',
  'aviso-legal',
  'sitemap',
  'api',
  'alcance-proyecto',
])

/** Click-to-call / WhatsApp outbound channels for GA4 events. */
export type ContactChannel = 'phone' | 'whatsapp'

/** Derive GA4 `service` dim from a URL path (no query/hash). */
export function inferServiceFromPath(pathname: string): string {
  const clean = pathname.split('?')[0]?.split('#')[0] ?? ''
  const slug = clean.replace(/\/+$/, '').replace(/^\//, '').split('/')[0] ?? ''
  if (!slug || NON_SERVICE_SLUGS.has(slug)) return ''
  return slug
}

/**
 * Detect phone / WhatsApp hrefs for dedicated GA4 events.
 * Internal paths and other externals return null (use `cta_click`).
 */
export function inferContactChannel(href: string): ContactChannel | null {
  const raw = href.trim().toLowerCase()
  if (!raw) return null
  if (raw.startsWith('tel:')) return 'phone'
  if (
    raw.includes('wa.me/') ||
    raw.includes('api.whatsapp.com') ||
    raw.includes('whatsapp.com/send')
  ) {
    return 'whatsapp'
  }
  return null
}
