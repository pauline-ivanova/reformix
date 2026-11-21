/**
 * Session page trail for lead attribution (RUSO-style).
 * Stores last N paths + first external referrer in sessionStorage.
 */

export const VISIT_TRAIL_MAX = 3;
export const VISIT_TRAIL_STORAGE_KEY = 'reformix_visit_trail';
export const VISIT_TRAIL_PATH_MAX_LEN = 500;
export const VISIT_TRAIL_REFERRER_MAX_LEN = 1000;

export type VisitTrail = {
  externalReferrer: string | null;
  paths: string[];
};

function emptyTrail(): VisitTrail {
  return { externalReferrer: null, paths: [] };
}

function canUseStorage(): boolean {
  return typeof window !== 'undefined' && typeof sessionStorage !== 'undefined';
}

function truncate(value: string, max: number): string {
  return value.length > max ? value.slice(0, max) : value;
}

/** Server-safe normalize of client-submitted trail. */
export function normalizeVisitTrail(value: unknown): VisitTrail {
  if (!value || typeof value !== 'object') return emptyTrail();
  const raw = value as Partial<VisitTrail>;
  return {
    externalReferrer:
      typeof raw.externalReferrer === 'string'
        ? truncate(raw.externalReferrer, VISIT_TRAIL_REFERRER_MAX_LEN)
        : null,
    paths: Array.isArray(raw.paths)
      ? raw.paths
          .filter((p): p is string => typeof p === 'string' && p.length > 0)
          .map((p) => truncate(p, VISIT_TRAIL_PATH_MAX_LEN))
          .slice(-VISIT_TRAIL_MAX)
      : [],
  };
}

export function formatVisitTrailText(trail: VisitTrail): string {
  const parts: string[] = [];
  if (trail.externalReferrer) {
    parts.push(`Externo: ${trail.externalReferrer}`);
  }
  if (trail.paths.length) {
    parts.push(`Sitio: ${trail.paths.join(' → ')}`);
  }
  return parts.length ? parts.join('\n') : 'No disponible';
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** HTML snippet for admin email (escaped, newlines → &lt;br /&gt;). */
export function formatVisitTrailHtml(trail: VisitTrail): string {
  return escapeHtml(formatVisitTrailText(trail)).replace(/\n/g, '<br />');
}

export function readVisitTrail(): VisitTrail {
  if (!canUseStorage()) return emptyTrail();
  try {
    const raw = sessionStorage.getItem(VISIT_TRAIL_STORAGE_KEY);
    if (!raw) return emptyTrail();
    return normalizeVisitTrail(JSON.parse(raw) as unknown);
  } catch {
    return emptyTrail();
  }
}

function writeVisitTrail(trail: VisitTrail): void {
  if (!canUseStorage()) return;
  try {
    sessionStorage.setItem(VISIT_TRAIL_STORAGE_KEY, JSON.stringify(trail));
  } catch {
    // ignore quota / private mode
  }
}

function isExternalReferrer(referrer: string, origin: string): boolean {
  try {
    return new URL(referrer).origin !== origin;
  } catch {
    return false;
  }
}

/** Record current page in the session trail (max N paths + external referrer). */
export function trackPageVisit(pathnameWithSearch?: string): VisitTrail {
  if (!canUseStorage()) return emptyTrail();

  const path = truncate(
    pathnameWithSearch ??
      `${window.location.pathname}${window.location.search || ''}`,
    VISIT_TRAIL_PATH_MAX_LEN,
  );

  const current = readVisitTrail();
  const next: VisitTrail = {
    externalReferrer: current.externalReferrer,
    paths: [...current.paths],
  };

  if (!next.externalReferrer && document.referrer) {
    if (isExternalReferrer(document.referrer, window.location.origin)) {
      next.externalReferrer = truncate(
        document.referrer,
        VISIT_TRAIL_REFERRER_MAX_LEN,
      );
    }
  }

  const last = next.paths[next.paths.length - 1];
  if (last !== path) {
    next.paths.push(path);
    next.paths = next.paths.slice(-VISIT_TRAIL_MAX);
  }

  writeVisitTrail(next);
  return next;
}
