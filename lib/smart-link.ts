/** Match `getSiteUrl()` without importing — keeps Node strip-types tests extension-safe. */
function siteOrigin(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.reformix.barcelona';
  return raw.trim().replace(/\/$/, '');
}

/** True for off-site http(s) URLs. Same-origin absolute URLs count as internal. */
export function isExternalHref(href: string): boolean {
  if (href.startsWith('//')) {
    try {
      return new URL(`https:${href}`).hostname !== new URL(siteOrigin()).hostname;
    } catch {
      return true;
    }
  }
  if (!/^https?:\/\//i.test(href)) return false;
  try {
    return new URL(href).hostname !== new URL(siteOrigin()).hostname;
  } catch {
    return true;
  }
}

/** Absolute same-origin → path+search+hash for Next.js Link. */
export function toInternalHref(href: string): string {
  if (!/^https?:\/\//i.test(href) && !href.startsWith('//')) return href;
  try {
    const site = new URL(siteOrigin());
    const absolute = href.startsWith('//') ? new URL(`https:${href}`) : new URL(href);
    if (absolute.hostname !== site.hostname) return href;
    return `${absolute.pathname}${absolute.search}${absolute.hash}` || '/';
  } catch {
    return href;
  }
}
