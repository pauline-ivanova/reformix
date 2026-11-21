import {
  ALCANCE_SLUG,
  EMPTY_ALCANCE_PAYLOAD,
  type AlcanceDraftAnswers,
  type AlcanceMontajePayload,
} from './alcance-summary';

const DRAFT_TTL_MS = 14 * 24 * 60 * 60 * 1000;

type StoredDraft = {
  draftId: string;
  savedAt: number;
  answers: Record<string, unknown>;
};

function storageKey(slug: string, draftId: string): string {
  return `alcance:${slug}:${draftId}`;
}

function latestKey(slug: string): string {
  return `alcance:${slug}:latest`;
}

export function createDraftId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `d-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function toDraftAnswers(
  data: AlcanceMontajePayload,
): AlcanceDraftAnswers {
  const {
    nombre: _nombre,
    apellidos: _apellidos,
    phone: _p,
    email: _e,
    privacyConsent: _c,
    ...rest
  } = data;
  return rest;
}

/** Persist body answers (no contact PII) keyed by service slug. */
export function saveAlcanceDraftAnswers(
  draftId: string,
  answers: Record<string, unknown>,
  slug: string,
): void {
  if (typeof window === 'undefined') return;
  const payload: StoredDraft = {
    draftId,
    savedAt: Date.now(),
    answers,
  };
  try {
    localStorage.setItem(storageKey(slug, draftId), JSON.stringify(payload));
    localStorage.setItem(latestKey(slug), draftId);
  } catch {
    // quota / private mode
  }
}

export function saveAlcanceDraft(
  draftId: string,
  data: AlcanceMontajePayload,
  slug: string = ALCANCE_SLUG,
): void {
  saveAlcanceDraftAnswers(draftId, toDraftAnswers(data), slug);
}

export function loadLatestAlcanceDraft(
  slug: string = ALCANCE_SLUG,
): {
  draftId: string;
  answers: Record<string, unknown>;
} | null {
  if (typeof window === 'undefined') return null;
  try {
    const latest = localStorage.getItem(latestKey(slug));
    if (!latest) return null;
    const raw = localStorage.getItem(storageKey(slug, latest));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredDraft;
    if (!parsed?.savedAt || Date.now() - parsed.savedAt > DRAFT_TTL_MS) {
      localStorage.removeItem(storageKey(slug, latest));
      return null;
    }
    return { draftId: parsed.draftId, answers: parsed.answers ?? {} };
  } catch {
    return null;
  }
}

export function clearAlcanceDraft(
  draftId: string,
  slug: string = ALCANCE_SLUG,
): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(storageKey(slug, draftId));
    const latest = localStorage.getItem(latestKey(slug));
    if (latest === draftId) {
      localStorage.removeItem(latestKey(slug));
    }
  } catch {
    // ignore
  }
}

export function mergeDraftAnswers(
  answers: Record<string, unknown>,
): AlcanceMontajePayload {
  return {
    ...EMPTY_ALCANCE_PAYLOAD,
    ...(answers as AlcanceDraftAnswers),
    nombre: '',
    apellidos: '',
    phone: '',
    email: '',
    privacyConsent: false,
  };
}
